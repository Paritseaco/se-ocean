import type { APIRoute } from "astro";

import { getRuntimeEnv } from "../../lib/booking-service";
import { ensureInquiryStorage, getInquiryDb, inquiryRef } from "../../lib/inquiry-service";
import { inquiryDecisionStateValues, inquiryInterestValues } from "../../lib/microcopy";
import { notifyOwner } from '../../lib/owner-email';

const RATE_LIMIT = 4;
const RATE_WINDOW = 3600;
const ALLOWED_INTERESTS = inquiryInterestValues;
const WORK_FORMAT_BACKWARD_MAP: Record<string, string> = {
	"problem-first-review": "problem-first-read",
	"decision-bottleneck-review": "decision-bottleneck-review",
	"problem-first-read": "problem-first-read",
	"system-clarity-review": "problem-first-read",
	"decision-readiness-review": "problem-first-read",
	"business-clarity": "problem-first-read",
	"problem-clarity-sprint": "problem-first-read",
	"system-diagnostic": "system-diagnostic",
	"decision-operating-system-diagnostic": "system-diagnostic",
	"systems-diagnosis": "system-diagnostic",
	"reality-mapping": "system-diagnostic",
	"system-architecture": "system-architecture",
	"systems-architecture": "system-architecture",
	"operating-model-workflow-architecture": "system-architecture",
	"workflow-architecture": "system-architecture",
	"ai-workflow-architecture": "system-architecture",
	"ai-decision-readiness": "system-architecture",
	"search-discovery-systems": "system-architecture",
	"technology-adoption-kit": "technology-adoption",
	"applied-adoption-lab": "technology-adoption",
	"implementation-stewardship": "implementation-stewardship",
	"strategic-decisions": "strategic-decisions",
	"strategic-systems": "strategic-decisions",
	"strategic-advisory": "strategic-decisions",
	"founder-pattern": "strategic-decisions",
};

const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);
const json = (body: unknown, status: number) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

async function updateNotificationStatus(db: NonNullable<ReturnType<typeof getInquiryDb>>, ref: string, status: "sent" | "failed", error?: string) {
	const notifiedAt = new Date().toISOString();
	const cleanError = error ? clean(error, 1000) : null;
	await db.prepare(`
		UPDATE engagement_inquiries
		SET notification_status = ?, notified_at = ?, notification_error = ?
		WHERE ref = ?
	`).bind(status, notifiedAt, cleanError, ref).run();
	await db.prepare(`
		UPDATE ec_engagement_inquiries
		SET notification_status = ?, notified_at = ?, notification_error = ?, updated_at = ?
		WHERE ref = ?
	`).bind(status, notifiedAt, cleanError, notifiedAt, ref).run();
}

async function sendTelegramNotification(env: Record<string, unknown>, message: string) {
	const token = env.TELEGRAM_BOT_TOKEN as string | undefined;
	const chatId = env.TELEGRAM_CHAT_ID as string | undefined;
	if (!token || !chatId) return { status: "failed" as const, error: "telegram_not_configured" };

	let lastError = "telegram_error";
	for (let attempt = 1; attempt <= 2; attempt += 1) {
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 10000);
		try {
			const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					chat_id: chatId,
					text: message,
					disable_web_page_preview: true,
				}),
				signal: controller.signal,
			});
			if (!response.ok) {
				const detail = await response.text().catch(() => "");
				return { status: "failed" as const, error: `telegram_${response.status}${detail ? `: ${detail.slice(0, 300)}` : ""}` };
			}
			return { status: "sent" as const };
		} catch (error) {
			lastError = error instanceof Error ? error.message : "telegram_error";
			if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 250));
		} finally {
			clearTimeout(timeout);
		}
	}
	return { status: "failed" as const, error: lastError };
}

export const POST: APIRoute = async ({ request, locals }) => {
	if(request.headers.get("origin")!==new URL(request.url).origin)return json({error:"invalid_origin"},403);
	if(Number(request.headers.get("content-length")||0)>20000)return json({error:"payload_too_large"},413);
	let body: Record<string, unknown>;
	try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }

	if(!body||typeof body!=='object'||Array.isArray(body))return json({error:'invalid_json'},400);
 if(body.contact_website)return json({error:"invalid_submission"},400);
 const source=clean(body.source_path,500);
 const sourcePath=source.startsWith('/')&&!source.startsWith('//')?source.split(/[?#]/)[0]:null;
 const data = {
		name: clean(body.name, 160), email: clean(body.email, 320), organization: clean(body.organization, 200),
		role: clean(body.role, 160), preferred_contact: clean(body.preferred_contact, 300), website: clean(body.website, 300), country: clean(body.country, 100),
		timezone: clean(body.timezone, 100), team_size: clean(body.team_size, 50), interest: clean(body.interest, 100),
		decision_state: clean(body.decision_state, 100),
		situation: clean(body.problem_context ?? body.situation, 3000), tried: clean(body.tried, 2000), decision_owner: clean(body.decision_owner, 1000),
		desired_outcome: clean(body.desired_outcome, 2000), timeline: clean(body.timeline, 100), budget: clean(body.budget, 100),
		language: clean(body.language, 2) === "th" ? "th" : "en",
	};
	if (!data.name || !data.email || !data.interest || !data.situation) return json({ error: "required_fields" }, 400);
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return json({ error: "invalid_email" }, 400);
	if (!ALLOWED_INTERESTS.has(data.interest)) return json({ error: "invalid_interest" }, 400);
	if (data.decision_state && !inquiryDecisionStateValues.has(data.decision_state)) return json({ error: "invalid_decision_state" }, 400);
	const relatedWorkFormat = WORK_FORMAT_BACKWARD_MAP[data.interest] ?? null;
 const contactNote = data.preferred_contact ? `Preferred contact: ${data.preferred_contact}` : null;

	const env = getRuntimeEnv(locals) ?? {};
	const kv = env.SESSION as { get(k: string): Promise<string | null>; put(k: string, v: string, o: { expirationTtl: number }): Promise<void> } | undefined;
	const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
	if (kv) {
		const key = `inq_rate_${ip}`;
		const count = Number.parseInt((await kv.get(key)) ?? "0", 10);
		if (count >= RATE_LIMIT) return json({ error: "rate_limited" }, 429);
		await kv.put(key, String(count + 1), { expirationTtl: RATE_WINDOW });
	}

	const ref = inquiryRef();
	const createdAt = new Date().toISOString();
	const db = getInquiryDb(locals);
	if (!db) return json({ error: "database_unavailable" }, 503);
	try {
		await ensureInquiryStorage(db);
		await db.prepare(`INSERT INTO engagement_inquiries
			(ref,name,email,organization,role,website,country,timezone,team_size,interest,decision_state,related_work_format,situation,tried,decision_owner,desired_outcome,timeline,budget,language,status,notification_status,created_at)
			VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'new','pending',?)`)
			.bind(ref, data.name, data.email, data.organization || null, data.role || null, data.website || null,
				data.country || null, data.timezone || null, data.team_size || null, data.interest, data.decision_state || null, relatedWorkFormat, data.situation,
				data.tried || null, data.decision_owner || null, data.desired_outcome || data.situation, data.timeline || null,
				data.budget || null, data.language, createdAt).run();
		await db.prepare(`INSERT OR IGNORE INTO ec_engagement_inquiries
			(id,slug,status,created_at,updated_at,published_at,locale,ref,name,email,organization,role,website,country,timezone,team_size,interest,decision_state,related_work_format,situation,tried,decision_owner,desired_outcome,timeline,budget,language,inquiry_status,notification_status,submitted_at)
			VALUES (?,?,'draft',?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
			.bind(ref, ref, createdAt, createdAt, null, data.language, ref, data.name, data.email,
				data.organization || null, data.role || null, data.website || null, data.country || null,
				data.timezone || null, data.team_size || null, data.interest, data.decision_state || null, relatedWorkFormat, data.situation,
				data.tried || null, data.decision_owner || null,
				data.desired_outcome || data.situation, data.timeline || null, data.budget || null,
				data.language, "new", "pending", createdAt).run();
		// Older production databases may still have a legacy trigger that creates
		// the EmDash row before the INSERT OR IGNORE above. Explicitly synchronize
		// the new intake fields so the operator view never loses decision context.
		await db.prepare(`UPDATE ec_engagement_inquiries
			SET status='draft', published_at=NULL, contact_type='project', source_path=?, decision_state = ?, related_work_format = ?, updated_at = ?, review_notes = COALESCE(?, review_notes)
			WHERE ref = ?`)
			.bind(sourcePath, data.decision_state || null, relatedWorkFormat, createdAt, contactNote, ref).run();
        await db.prepare("UPDATE engagement_inquiries SET contact_type='project',source_path=? WHERE ref=?").bind(sourcePath,ref).run();
        if(contactNote) await db.prepare("UPDATE engagement_inquiries SET review_notes = ? WHERE ref = ?").bind(contactNote,ref).run();
	} catch (error) {
		console.error("Inquiry DB error", error);
		return json({ error: "database_error" }, 503);
	}

	const message = [`New SE Ocean context submission`, `Ref: ${ref}`, `Name: ${data.name}`, `Email: ${data.email}`,
		data.organization ? `Organization: ${data.organization}` : "", data.role ? `Role: ${data.role}` : "",
		`Interest: ${data.interest}`, data.decision_state ? `Decision state: ${data.decision_state}` : "", `Country: ${data.country}`, `Language: ${data.language}`,
		`Situation: ${data.situation.slice(0, 700)}`].filter(Boolean).join("\n");
	// Local QA must never send test enquiries to the live notification channel.
 const local = ['localhost','127.0.0.1'].includes(new URL(request.url).hostname);
 const notification = local ? {status: 'failed' as const, error: 'local_test_notifications_disabled'} : await sendTelegramNotification(env, message);
	try {
		await updateNotificationStatus(db, ref, notification.status, notification.error);
	} catch (error) {
		console.error("Inquiry notification status update error", error);
	}
	await notifyOwner(db, env, ref, request.url, locals.cfContext).catch(() => {
		// Scheduled recovery finds the durably saved submission if queuing fails.
		console.error('Owner email queue error', { ref });
	});
 return json({ ok: true, ref }, 201);
};
