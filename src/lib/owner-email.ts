import type { D1DB } from './booking-service';

export const OWNER_EMAIL_TABLE_SQL = `CREATE TABLE IF NOT EXISTS owner_email_notifications (
  ref TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'pending',
  attempts INTEGER NOT NULL DEFAULT 0,
  next_attempt_at TEXT NOT NULL,
  locked_until TEXT,
  sent_at TEXT,
  last_error TEXT
)`;

type Env = Record<string, unknown>;
type Submission = Record<string, string | null>;
const MAX_ATTEMPTS = 8;
const validEmail = (value: unknown): value is string => typeof value === 'string' && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);
const isLocal = (url: string) => ['localhost', '127.0.0.1', '[::1]'].includes(new URL(url).hostname);
const base64 = (value: string) => btoa(String.fromCharCode(...new TextEncoder().encode(value)));

export function ownerEmailContent(row: Submission) {
  if(row.contact_type==='quotation_waitlist')return {subject:'[SE Ocean Quotation] ขอรับ Invite code',text:`Email: ${row.email}\nLanguage: ${row.language}\nReceived: ${row.created_at}\nReference: ${row.ref}\nReview this request and send an invitation manually. This is not a newsletter subscription.`,replyTo:validEmail(row.email)?row.email:undefined};
  const resource = row.contact_type === 'resource';
  const subject = resource ? '[SE Ocean] มีผู้ขอคู่มือใหม่' : '[SE Ocean] มีผู้ติดต่อเรื่องธุรกิจ';
  const fields: [string, string | null][] = [
    ['เลขอ้างอิง', row.ref], ['วันที่รับข้อมูล (UTC)', row.created_at],
    ['ชื่อ', row.name], ['อีเมลสำหรับติดต่อกลับ', row.email],
    ['องค์กร', row.organization], ['บทบาท', row.role],
    ['เรื่องที่สนใจ', row.interest], ['เรื่องที่อยากคุย', resource ? null : row.situation],
    ['สิ่งที่ทำไว้แล้ว', row.tried], ['สิ่งที่อยากให้เกิดขึ้น', resource ? null : row.desired_outcome],
    ['ข้อมูลติดต่อเพิ่มเติม', resource ? null : row.review_notes],
    ['คู่มือที่ขอ', row.resource_slug], ['ภาษาที่เลือก', row.language], ['หน้าที่มา', row.source_path],
  ];
  if (resource) fields.push(['ยินยอมรับข่าวสาร', row.marketing_opt_in === 'yes' ? 'ยินยอม' : 'ไม่ยินยอม / ไม่ได้เลือก']);
  const text = [
    resource ? 'มีผู้ขอคู่มือจากเว็บไซต์ SE Ocean' : 'มีผู้ติดต่อจากเว็บไซต์ SE Ocean',
    ...fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
    'ข้อมูลถูกบันทึกในระบบแล้ว: https://seocean.co.th/_emdash/admin',
    resource ? 'การขอคู่มือไม่ใช่การขอให้ติดต่อขายบริการ โปรดดูความยินยอมรับข่าวสารที่บันทึกไว้' : 'ตอบกลับอีเมลนี้เพื่อติดต่อผู้ส่งได้',
  ].join('\n\n');
  return { subject, text, replyTo: !resource && validEmail(row.email) ? row.email : undefined };
}

export function ownerEmailMime(row: Submission, from: string, to: string) {
  if (!validEmail(from) || !validEmail(to)) throw new Error('invalid_owner_email_configuration');
  const { subject, text, replyTo } = ownerEmailContent(row);
  const ref = String(row.ref).replace(/[^a-zA-Z0-9_-]/g, '');
  return [
    `From: SE Ocean <${from}>`, `To: ${to}`, `Date: ${new Date().toUTCString()}`,
    `Subject: =?UTF-8?B?${base64(subject)}?=`,
    `Message-ID: <${ref}@seocean.co.th>`,
    ...(replyTo ? [`Reply-To: ${replyTo}`] : []),
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64', '',
    base64(text).match(/.{1,76}/g)?.join('\r\n') || '', '',
  ].join('\r\n');
}

async function deliver(db: D1DB, env: Env, ref: string) {
  const binding = env.OWNER_EMAIL as { send(message: unknown): Promise<unknown> } | undefined;
  const to = env.OWNER_NOTIFICATION_EMAIL;
  const from = env.OWNER_NOTIFICATION_FROM;
  if (!binding || !validEmail(to) || !validEmail(from)) {
    await db.prepare("UPDATE owner_email_notifications SET last_error='email_not_configured' WHERE ref=? AND status='pending'").bind(ref).run();
    return;
  }
  const now = new Date().toISOString();
  const lease = new Date(Date.now() + 10 * 60_000).toISOString();
  const claim = await db.prepare(`UPDATE owner_email_notifications
    SET status='sending', attempts=attempts+1, locked_until=?
    WHERE ref=? AND attempts<? AND ((status='pending' AND next_attempt_at<=?) OR (status='sending' AND locked_until<=?))
    RETURNING attempts`).bind(lease, ref, MAX_ATTEMPTS, now, now).first<{ attempts: number }>();
  if (!claim) return;
  try {
    const row = await db.prepare(ref.startsWith('quotation_')?"SELECT *, 'quotation_waitlist' AS contact_type FROM quotation_waitlist WHERE ref=?":'SELECT * FROM engagement_inquiries WHERE ref=?').bind(ref).first<Submission>();
    if (!row) throw new Error('submission_not_found');
    const { EmailMessage } = await import('cloudflare:email');
    await binding.send(new EmailMessage(from, to, ownerEmailMime(row, from, to)));
    await db.prepare("UPDATE owner_email_notifications SET status='sent', sent_at=?, locked_until=NULL, last_error=NULL WHERE ref=?")
      .bind(new Date().toISOString(), ref).run();
    if(ref.startsWith('quotation_'))await db.prepare("UPDATE quotation_waitlist SET notification_status='sent',notification_error=NULL WHERE ref=?").bind(ref).run();
  } catch (error) {
    const delay = Math.min(60, 5 * 2 ** (claim.attempts - 1)) * 60_000;
    const next = new Date(Date.now() + delay).toISOString();
    const message = error instanceof Error ? error.message.slice(0, 300) : 'email_send_failed';
    await db.prepare('UPDATE owner_email_notifications SET status=?, next_attempt_at=?, locked_until=NULL, last_error=? WHERE ref=?')
      .bind(claim.attempts >= MAX_ATTEMPTS ? 'failed' : 'pending', next, message, ref).run();
    if(ref.startsWith('quotation_'))await db.prepare('UPDATE quotation_waitlist SET notification_status=?,notification_error=? WHERE ref=?').bind(claim.attempts>=MAX_ATTEMPTS?'failed':'pending',message,ref).run();
    console.error('Owner email notification failed', { ref, attempt: claim.attempts });
  }
}

export async function notifyOwner(db: D1DB, env: Env, ref: string, requestUrl: string, context?: { waitUntil(work: Promise<unknown>): void }) {
  if(ref.startsWith('quotation_')&&env.INQUIRY_NOTIFICATION_MODE==='mock'){
    await db.prepare("UPDATE owner_email_notifications SET status='mocked' WHERE ref=?").bind(ref).run();
    await db.prepare("UPDATE quotation_waitlist SET notification_status='mocked' WHERE ref=?").bind(ref).run();return;
  }
  // Local tests never enqueue work that could later reach a real inbox.
  if (isLocal(requestUrl)) return;
  await db.prepare(OWNER_EMAIL_TABLE_SQL).run();
  await db.prepare('INSERT OR IGNORE INTO owner_email_notifications (ref,next_attempt_at) VALUES (?,?)')
    .bind(ref, new Date().toISOString()).run();
  const delivery = deliver(db, env, ref);
  // The visitor can continue as soon as the job is durable. Cloudflare keeps
  // this work alive after the response; the scheduled task recovers failures.
  if (context) context.waitUntil(delivery);
  else await delivery;
}

export async function retryOwnerEmails(env: Env) {
  const db = env.DB as D1DB | undefined;
  if (!db || !env.OWNER_EMAIL || !validEmail(env.OWNER_NOTIFICATION_EMAIL)) return;
  await db.prepare(OWNER_EMAIL_TABLE_SQL).run();
  // Recover a submission if the request ended after saving it but before the
  // notification was queued. The release boundary excludes older enquiries.
  const since = env.OWNER_NOTIFICATION_SINCE;
  const now = new Date().toISOString();
  if (typeof since === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(since)) {
    await db.prepare(`INSERT OR IGNORE INTO owner_email_notifications (ref,next_attempt_at)
      SELECT ref,? FROM engagement_inquiries WHERE created_at>=? AND contact_type IN ('project','resource')`)
      .bind(now, since).run();
  }
  const { results } = await db.prepare(`SELECT ref FROM owner_email_notifications
    WHERE attempts<? AND ((status='pending' AND next_attempt_at<=?) OR (status='sending' AND locked_until<=?))
    ORDER BY next_attempt_at LIMIT 5`).bind(MAX_ATTEMPTS, now, now).all<{ ref: string }>();
  for (const row of results) await deliver(db, env, row.ref);
}
