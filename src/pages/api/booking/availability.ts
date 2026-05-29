/**
 * GET /api/booking/availability
 *
 * Returns slot availability for a service within a Bangkok-local date range.
 *
 * Query params:
 *   service=<slug>    — required
 *   from=YYYY-MM-DD   — required, Bangkok date (inclusive)
 *   to=YYYY-MM-DD     — required, Bangkok date (inclusive, max 14 days ahead)
 *
 * Response: { slots: Array<{ slot_start_utc: string; available: boolean }> }
 *
 * Security: read-only, no auth required. Rate-limiting deferred to the
 * booking/create endpoint where mutation occurs.
 */

import type { APIRoute } from "astro";
import { SERVICE_CONFIG, BOOKING_TABLE_SQL, getD1 } from "../../../lib/booking-service";

// Bangkok = UTC+7
const BKK_OFFSET_MS = 7 * 3600 * 1000;
const WORK_START_H  = 13; // 13:00 Bangkok
const WORK_END_H    = 22; // 22:00 Bangkok
const SLOT_STEP_MIN = 30;
const BUFFER_MIN    = 30;
const MIN_ADVANCE_MS = 60 * 60 * 1000; // 1 h minimum advance booking

function bangkokToUtcMs(bangkokDateStr: string, h: number, m: number): number {
	const [y, mo, d] = bangkokDateStr.split("-").map(Number);
	return Date.UTC(y, mo - 1, d, h, m) - BKK_OFFSET_MS;
}

function isoZ(ms: number): string {
	return new Date(ms).toISOString().replace(".000Z", "Z");
}

export const GET: APIRoute = async ({ request, locals }) => {
	const url  = new URL(request.url);
	const svc  = url.searchParams.get("service") ?? "";
	const from = url.searchParams.get("from")    ?? "";
	const to   = url.searchParams.get("to")      ?? "";

	const cfg = SERVICE_CONFIG[svc];
	if (!cfg) {
		return json({ error: "Invalid service" }, 400);
	}

	const dateRe = /^\d{4}-\d{2}-\d{2}$/;
	if (!dateRe.test(from) || !dateRe.test(to) || from > to) {
		return json({ error: "Invalid date range" }, 400);
	}

	const duration = cfg.duration;
	const nowMs    = Date.now();

	// ── Generate all candidate slots ─────────────────────────────────────
	// Last valid Bangkok start so session ends by 22:00:
	//   60-min → 21:00 Bangkok;  90-min → 20:30 Bangkok
	const lastStartTotalMin = WORK_END_H * 60 - duration;
	const lastStartH = Math.floor(lastStartTotalMin / 60);
	const lastStartM = lastStartTotalMin % 60;

	const slots: { slot_start_utc: string; available: boolean }[] = [];

	const [fy, fm, fd] = from.split("-").map(Number);
	const [ty, tm, td] = to.split("-").map(Number);
	const dayStart = new Date(Date.UTC(fy, fm - 1, fd));
	const dayEnd   = new Date(Date.UTC(ty, tm - 1, td));
	const dayMs    = 86_400_000;

	for (let cur = dayStart; cur <= dayEnd; cur = new Date(cur.getTime() + dayMs)) {
		// Bangkok date (may differ from UTC date across midnight UTC boundary — add offset)
		const bangkokDateStr = new Date(cur.getTime() + BKK_OFFSET_MS).toISOString().split("T")[0];

		let h = WORK_START_H, m = 0;
		while (h < lastStartH || (h === lastStartH && m <= lastStartM)) {
			const startMs = bangkokToUtcMs(bangkokDateStr, h, m);
			if (startMs > nowMs + MIN_ADVANCE_MS) {
				slots.push({ slot_start_utc: isoZ(startMs), available: true });
			}
			m += SLOT_STEP_MIN;
			if (m >= 60) { h++; m -= 60; }
		}
	}

	// ── Query booked slots ────────────────────────────────────────────────
	if (slots.length > 0) {
		const db = getD1(locals);
		if (db) {
			try {
				await db.prepare(BOOKING_TABLE_SQL).run();
				const { results } = await db
					.prepare("SELECT slot_start_utc, slot_end_utc FROM bookings WHERE status != 'cancelled'")
					.bind()
					.all<{ slot_start_utc: string; slot_end_utc: string }>();

				const bufMs = BUFFER_MIN * 60 * 1000;
				const durMs = duration  * 60 * 1000;

				for (const slot of slots) {
					const sStart = new Date(slot.slot_start_utc).getTime();
					const sEnd   = sStart + durMs;
					for (const b of results) {
						const bStart = new Date(b.slot_start_utc).getTime();
						const bEnd   = new Date(b.slot_end_utc).getTime();
						if (sStart < bEnd + bufMs && sEnd > bStart - bufMs) {
							slot.available = false;
							break;
						}
					}
				}
			} catch {
				// DB unavailable — return all available (graceful degradation)
			}
		}
	}

	return json({ slots }, 200, { "Cache-Control": "no-store" });
};

function json(body: unknown, status: number, extra?: Record<string, string>) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json", ...extra },
	});
}
