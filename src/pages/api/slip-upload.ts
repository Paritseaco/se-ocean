/**
 * POST /api/slip-upload
 *
 * Receives multipart form: name, email, contact, tier, amount, slip (image), note?
 * Validates → uploads slip to R2 (env.MEDIA) → notifies Parit via Telegram.
 *
 * Security:
 * - MIME type allowlist: image/jpeg, image/png, image/webp (no SVG / XSS risk)
 * - Size cap: 5 MB hard limit
 * - Filename derived from server-generated ref, never trusts client filename
 * - Rate-limit: 5 uploads per IP per 10 min using KV (env.SESSION)
 * - No PII logged beyond what the customer explicitly provides
 */

import type { APIRoute } from "astro";
import { BOOKING_TABLE_SQL, getD1 } from "../../lib/booking-service";

const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const RATE_LIMIT = 5; // max uploads per window
const RATE_WINDOW_SECS = 600; // 10 minutes

function refId(): string {
	const ts = Date.now().toString(36);
	const rand = Math.random().toString(36).slice(2, 7);
	return `slip_${ts}_${rand}`;
}

function ext(mime: string): string {
	if (mime === "image/png")  return "png";
	if (mime === "image/webp") return "webp";
	return "jpg";
}

export const POST: APIRoute = async ({ request, locals }) => {
	const env = (locals as unknown as Record<string, unknown>).runtime as Record<string, unknown> | undefined;

	// ── Rate limiting via KV ──────────────────────────────────────────────
	const ip =
		request.headers.get("cf-connecting-ip") ??
		request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
		"unknown";

	const kvSession = (env as Record<string, unknown> | undefined)?.SESSION as
		{ get: (k: string) => Promise<string | null>; put: (k: string, v: string, opts?: object) => Promise<void> } | undefined;

	if (kvSession) {
		const ratKey = `slip_rate_${ip}`;
		const current = parseInt((await kvSession.get(ratKey)) ?? "0", 10);
		if (current >= RATE_LIMIT) {
			return new Response(JSON.stringify({ error: "Too many uploads — try again in 10 minutes." }), {
				status: 429,
				headers: { "Content-Type": "application/json" },
			});
		}
		await kvSession.put(ratKey, String(current + 1), { expirationTtl: RATE_WINDOW_SECS });
	}

	// ── Parse multipart ───────────────────────────────────────────────────
	let formData: FormData;
	try {
		formData = await request.formData();
	} catch {
		return new Response(JSON.stringify({ error: "Invalid form data." }), {
			status: 400, headers: { "Content-Type": "application/json" },
		});
	}

	const name       = String(formData.get("name")        ?? "").trim().slice(0, 200);
	const email      = String(formData.get("email")       ?? "").trim().slice(0, 320);
	const contact    = String(formData.get("contact")     ?? "").trim().slice(0, 200);
	const tier       = String(formData.get("tier")        ?? "").trim().slice(0, 100);
	const amount     = String(formData.get("amount")      ?? "");
	const note       = String(formData.get("note")        ?? "").trim().slice(0, 500);
	const bookingRef = String(formData.get("booking_ref") ?? "").trim().slice(0, 50) || null;
	const slip       = formData.get("slip");

	// booking_ref flow allows empty contact (info already stored in booking record)
	if (!name || !email || (!contact && !bookingRef)) {
		return new Response(JSON.stringify({ error: "กรุณากรอกข้อมูลให้ครบ (ชื่อ, อีเมล, เบอร์ติดต่อ)" }), {
			status: 400, headers: { "Content-Type": "application/json" },
		});
	}

	if (!(slip instanceof File)) {
		return new Response(JSON.stringify({ error: "กรุณาอัปโหลดไฟล์ slip" }), {
			status: 400, headers: { "Content-Type": "application/json" },
		});
	}

	// MIME type check (blocks SVG and other XSS vectors)
	if (!ALLOWED_MIME.has(slip.type)) {
		return new Response(JSON.stringify({ error: "ไฟล์ต้องเป็น JPG, PNG หรือ WEBP เท่านั้น" }), {
			status: 400, headers: { "Content-Type": "application/json" },
		});
	}

	// Size check
	if (slip.size > MAX_BYTES) {
		return new Response(JSON.stringify({ error: "ไฟล์ต้องไม่เกิน 5 MB" }), {
			status: 400, headers: { "Content-Type": "application/json" },
		});
	}

	// ── R2 upload ─────────────────────────────────────────────────────────
	const r2 = (env as Record<string, unknown> | undefined)?.MEDIA as
		{ put: (key: string, body: ArrayBuffer, opts: object) => Promise<unknown> } | undefined;

	const ref = refId();
	const fileExt = ext(slip.type);
	const now = new Date();
	const yyyy = now.getUTCFullYear();
	const mm   = String(now.getUTCMonth() + 1).padStart(2, "0");
	const r2Key = `slips/${yyyy}/${mm}/${ref}.${fileExt}`;

	if (r2) {
		const buf = await slip.arrayBuffer();
		await r2.put(r2Key, buf, { httpMetadata: { contentType: slip.type } });
	}

	// ── Telegram notification ─────────────────────────────────────────────
	const tgToken  = (env as Record<string, unknown> | undefined)?.TELEGRAM_BOT_TOKEN as string | undefined;
	const tgChatId = (env as Record<string, unknown> | undefined)?.TELEGRAM_CHAT_ID  as string | undefined;

	// ── Update booking status if booking_ref provided ────────────────────
	if (bookingRef) {
		const db = getD1(locals);
		if (db) {
			try {
				await db.prepare(BOOKING_TABLE_SQL).run();
				await db
					.prepare(
						"UPDATE bookings SET status = 'payment_submitted', slip_ref = ?, slip_url = ? WHERE ref = ? AND status = 'pending_payment'"
					)
					.bind(ref, r2Key, bookingRef)
					.run();
			} catch {
				// Non-fatal — slip is already uploaded
			}
		}
	}

	if (tgToken && tgChatId) {
		// Use sendPhoto when we have the slip bytes; falls back to sendMessage if R2 unavailable.
		const caption = [
			`📋 Slip อัปโหลดใหม่`,
			`Slip ref: ${ref}`,
			bookingRef ? `Booking: ${bookingRef}` : `Tier: ${tier} · ฿${amount}`,
			`ชื่อ: ${name}`,
			`Email: ${email}`,
			contact ? `ติดต่อ: ${contact}` : "",
			note ? `Note: ${note}` : "",
		].filter(Boolean).join("\n");

		if (r2) {
			// Re-fetch from R2 to send as photo (avoids double-reading the stream)
			try {
				const slipBuf = await slip.arrayBuffer();
				const photoForm = new FormData();
				photoForm.set("chat_id", tgChatId);
				photoForm.set("caption", caption);
				photoForm.set("photo", new Blob([slipBuf], { type: slip.type }), `${ref}.${fileExt}`);
				await fetch(`https://api.telegram.org/bot${tgToken}/sendPhoto`, {
					method: "POST", body: photoForm,
				});
			} catch {
				// Non-fatal — slip is already in R2
			}
		} else {
			// No R2 — send text only
			try {
				await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ chat_id: tgChatId, text: caption }),
				});
			} catch {
				// Non-fatal
			}
		}
	}

	return new Response(JSON.stringify({ ok: true, ref }), {
		status: 200,
		headers: { "Content-Type": "application/json" },
	});
};
