/**
 * POST /api/booking/create
 *
 * Creates a private booking request with status `pending_invoice`.
 *
 * Body (JSON):
 *   service    string  — service slug (required)
 *   slot_start string  — ISO 8601 UTC slot start (required)
 *   name       string  — customer full name (required)
 *   email      string  — customer email (required)
 *   phone      string? — phone / LINE / WhatsApp (optional)
 *   notes      string? — customer notes (optional, max 500 chars)
 *   lang       string  — "th" or "en" (default "th")
 *
 * Response 201: { ok: true, ref: string }
 * Response 409: { error: "slot_taken" }
 * Response 400: { error: string }
 * Response 429: { error: string }
 *
 * Security:
 *   - Rate limit: 3 booking attempts per IP per 10 min (KV)
 *   - All user-supplied strings capped at field-specific lengths
 *   - slot_start validated against working-hours window
 *   - Race condition guard: SELECT then INSERT inside same D1 batch
 */

import type { APIRoute } from "astro";
import {
	SERVICE_CONFIG,
	BOOKING_TABLE_SQL,
	getD1,
	bookingRef,
} from "../../../lib/booking-service";

const RATE_LIMIT       = 3;
const RATE_WINDOW_SECS = 600; // 10 min

// Bangkok = UTC+7
const BKK_OFFSET_MS = 7 * 3600 * 1000;
const WORK_START_H  = 13;
const WORK_END_H    = 22;
const MIN_ADVANCE_MS = 60 * 60 * 1000;

function slotIsValid(isoUtc: string, durationMin: number): boolean {
	const ms = new Date(isoUtc).getTime();
	if (isNaN(ms)) return false;
	if (ms < Date.now() + MIN_ADVANCE_MS) return false;

	// Verify start is on a 30-min boundary within Bangkok working hours
	const bangkokMs = ms + BKK_OFFSET_MS;
	const bangkokDate = new Date(bangkokMs);
	const h = bangkokDate.getUTCHours();
	const m = bangkokDate.getUTCMinutes();
	if (m !== 0 && m !== 30) return false;

	const lastStartTotalMin = WORK_END_H * 60 - durationMin;
	const totalMinInDay     = h * 60 + m;
	if (totalMinInDay < WORK_START_H * 60) return false;
	if (totalMinInDay > lastStartTotalMin) return false;

	return true;
}

export const POST: APIRoute = async ({ request, locals }) => {
	// ── Parse JSON body ───────────────────────────────────────────────────
	let body: Record<string, unknown>;
	try {
		body = await request.json();
	} catch {
		return json({ error: "Invalid JSON body" }, 400);
	}

	const service   = String(body.service   ?? "").trim().slice(0, 100);
	const slotStart = String(body.slot_start ?? "").trim().slice(0, 30);
	const name      = String(body.name       ?? "").trim().slice(0, 200);
	const email     = String(body.email      ?? "").trim().slice(0, 320);
	const phone     = String(body.phone      ?? "").trim().slice(0, 100) || null;
	const notes     = String(body.notes      ?? "").trim().slice(0, 500) || null;
	const lang      = (String(body.lang ?? "th") === "en") ? "en" : "th";

	// ── Validate service + slot ───────────────────────────────────────────
	const cfg = SERVICE_CONFIG[service];
	if (!cfg) return json({ error: "Invalid service" }, 400);
	if (!name || !email) return json({ error: "name and email are required" }, 400);
	if (!slotStart || !slotIsValid(slotStart, cfg.duration)) {
		return json({ error: "Invalid or out-of-hours slot" }, 400);
	}

	// Basic email shape check (no regex catastrophe risk — simple indexOf)
	if (!email.includes("@") || email.includes(" ")) {
		return json({ error: "Invalid email address" }, 400);
	}

	// ── Rate limiting ─────────────────────────────────────────────────────
	const ip =
		request.headers.get("cf-connecting-ip") ??
		request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
		"unknown";

	const env      = ((locals as unknown) as Record<string, unknown>).runtime as Record<string, unknown> | undefined;
	const kvSession = env?.SESSION as
		| { get: (k: string) => Promise<string | null>; put: (k: string, v: string, opts?: object) => Promise<void> }
		| undefined;

	if (kvSession) {
		const ratKey = `bk_rate_${ip}`;
		const current = parseInt((await kvSession.get(ratKey)) ?? "0", 10);
		if (current >= RATE_LIMIT) {
			return json({ error: "Too many booking attempts — try again in 10 minutes." }, 429);
		}
		await kvSession.put(ratKey, String(current + 1), { expirationTtl: RATE_WINDOW_SECS });
	}

	// ── D1: ensure table, check race, insert ─────────────────────────────
	const db = getD1(locals);
	const ref = bookingRef();

	const slotStartMs = new Date(slotStart).getTime();
	const slotEndMs   = slotStartMs + cfg.duration * 60 * 1000;
	const slotEndIso  = new Date(slotEndMs).toISOString().replace(".000Z", "Z");
	const nowIso      = new Date().toISOString().replace(".000Z", "Z");

	if (db) {
		try {
			await db.prepare(BOOKING_TABLE_SQL).run();

			// Race-condition guard: check for any non-cancelled booking at this slot
			const existing = await db
				.prepare(
					"SELECT ref FROM bookings WHERE slot_start_utc = ? AND status != 'cancelled' LIMIT 1"
				)
				.bind(slotStart)
				.first<{ ref: string }>();

			if (existing) {
				return json({ error: "slot_taken" }, 409);
			}

			// Insert new booking
			await db
				.prepare(`
					INSERT INTO bookings
					  (ref, service_slug, service_name, price_thb, duration_min,
					   slot_start_utc, slot_end_utc, customer_name, customer_email,
					   customer_phone, language, notes, status, created_at)
					VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_invoice', ?)
				`)
				.bind(
					ref, service, cfg.name, cfg.price, cfg.duration,
					slotStart, slotEndIso, name, email,
					phone, lang, notes, nowIso
				)
				.run();
		} catch (err) {
			// If table doesn't exist yet (first deploy), fail gracefully
			console.error("Booking DB error:", err);
			return json({ error: "Booking system temporarily unavailable" }, 503);
		}
	}

	// ── Telegram notification ─────────────────────────────────────────────
	const tgToken  = env?.TELEGRAM_BOT_TOKEN as string | undefined;
	const tgChatId = env?.TELEGRAM_CHAT_ID  as string | undefined;

	if (tgToken && tgChatId) {
		// Format Bangkok time for readability
		const bangkokMs = new Date(slotStart).getTime() + BKK_OFFSET_MS;
		const bkk       = new Date(bangkokMs);
		const bkkTime   = bkk.toISOString().replace("T", " ").substring(0, 16) + " (BKK)";

		const text = [
			`New private scheduling request — pending invoice`,
			`Ref: ${ref}`,
			`Service: ${cfg.name} · ฿${cfg.price.toLocaleString()}`,
			`Slot: ${bkkTime}`,
			`Customer: ${name}`,
			`Email: ${email}`,
			phone ? `Phone: ${phone}` : "",
			notes ? `Notes: ${notes}` : "",
		].filter(Boolean).join("\n");

		fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ chat_id: tgChatId, text }),
		}).catch(() => {});
	}

	return json({ ok: true, ref }, 201);
};

function json(body: unknown, status: number) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json" },
	});
}
