import { build } from 'esbuild';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert/strict';

await mkdir('tmp/release-2026-10-23/contracts', { recursive: true });
const bundled = await build({ entryPoints: ['src/lib/owner-email.ts'], bundle: true, platform: 'node', format: 'esm', write: false,
  plugins: [{ name: 'isolated-email-binding', setup(b) {
    b.onResolve({ filter: /^cloudflare:email$/ }, () => ({ path: 'email', namespace: 'qa' }));
    b.onLoad({ filter: /.*/, namespace: 'qa' }, () => ({ contents: 'export class EmailMessage { constructor(from,to,raw){Object.assign(this,{from,to,raw});} }', loader: 'js' }));
  } }],
});
const file = 'tmp/release-2026-10-23/contracts/owner-email.mjs';
await writeFile(file, bundled.outputFiles[0].text);
const { notifyOwner, retryOwnerEmails, ownerEmailMime } = await import(pathToFileURL(process.cwd() + '/' + file));
const sqlite = new DatabaseSync(':memory:');
sqlite.exec(`CREATE TABLE engagement_inquiries (
 ref TEXT PRIMARY KEY,name TEXT,email TEXT,organization TEXT,role TEXT,interest TEXT,situation TEXT,tried TEXT,
 desired_outcome TEXT,review_notes TEXT,resource_slug TEXT,language TEXT,source_path TEXT,marketing_opt_in TEXT,contact_type TEXT,created_at TEXT
);`);
const db = { prepare(sql) { return { async run() { sqlite.prepare(sql).run(); return { success: true }; }, bind(...values) {
  return { async run() { sqlite.prepare(sql).run(...values); return { success: true }; },
    async first() { return sqlite.prepare(sql).get(...values) ?? null; },
    async all() { return { results: sqlite.prepare(sql).all(...values) }; } };
} }; } };
const sent = [];
const env = { DB: db, OWNER_NOTIFICATION_EMAIL: 'owner@example.test', OWNER_NOTIFICATION_FROM: 'notifications@example.test',
  OWNER_NOTIFICATION_SINCE: '2026-10-23T00:00:00.000Z', OWNER_EMAIL: { async send(message) { sent.push(message); } } };
const create = (ref, type = 'project', created = new Date().toISOString()) => sqlite.prepare(`INSERT INTO engagement_inquiries
 (ref,name,email,situation,language,contact_type,created_at,marketing_opt_in,source_path,resource_slug)
 VALUES (?,?,'visitor@example.test',?,'th',?,?, 'no','/th/resources',?)`).run(ref, type === 'project' ? 'ลูกค้า' : '', 'อยากพัฒนาธุรกิจ', type, created, type === 'resource' ? 'business-next-step' : null);
const job = ref => sqlite.prepare('SELECT * FROM owner_email_notifications WHERE ref=?').get(ref);

create('local');
await notifyOwner(db, env, 'local', 'http://localhost:4321/start');
assert.equal(sent.length, 0);
assert.equal(sqlite.prepare("SELECT count(*) AS n FROM sqlite_master WHERE name='owner_email_notifications'").get().n, 0);
sqlite.prepare('DELETE FROM engagement_inquiries WHERE ref=?').run('local');
create('project');
await notifyOwner(db, env, 'project', 'https://seocean.co.th/start');
assert.equal(sent.length, 1); assert.equal(job('project').status, 'sent');
assert.ok(sent[0].raw.includes('Reply-To: visitor@example.test'));
const decoded = Buffer.from(sent[0].raw.split('\r\n\r\n')[1].replace(/\s/g, ''), 'base64').toString('utf8');
assert.ok(decoded.includes('อยากพัฒนาธุรกิจ'));
await notifyOwner(db, env, 'project', 'https://seocean.co.th/start');
assert.equal(sent.length, 1, 'Repeated notify must not resend a sent record');

create('resource', 'resource');
await notifyOwner(db, env, 'resource', 'https://seocean.co.th/resources');
assert.equal(job('resource').status, 'sent');
assert.ok(!sent[1].raw.includes('Reply-To:'), 'A guide download is not an enquiry');
const resourceText = Buffer.from(sent[1].raw.split('\r\n\r\n')[1].replace(/\s/g, ''), 'base64').toString('utf8');
assert.ok(resourceText.includes('ไม่ยินยอม / ไม่ได้เลือก'));

create('retry'); let attempts = 0;
const transient = { ...env, OWNER_EMAIL: { async send(message) { if (++attempts === 1) throw new Error('temporary_provider_error'); sent.push(message); } } };
await notifyOwner(db, transient, 'retry', 'https://seocean.co.th/start');
assert.equal(job('retry').status, 'pending'); assert.equal(job('retry').attempts, 1);
await retryOwnerEmails(transient); assert.equal(attempts, 1, 'Wait until retry is due');
sqlite.prepare("UPDATE owner_email_notifications SET next_attempt_at='2000-01-01T00:00:00Z' WHERE ref='retry'").run();
await retryOwnerEmails(transient); assert.equal(job('retry').status, 'sent'); assert.equal(attempts, 2);

create('concurrent');
const before = sent.length;
await Promise.all([notifyOwner(db, env, 'concurrent', 'https://seocean.co.th/start'), notifyOwner(db, env, 'concurrent', 'https://seocean.co.th/start')]);
assert.equal(sent.length, before + 1, 'Lease prevents concurrent sends');

create('background');
/** @type {() => void} */
let releaseDelivery;
const slow = new Promise(resolve => { releaseDelivery = () => resolve(undefined); });
/** @type {Promise<unknown> | undefined} */
let background;
await notifyOwner(db, { ...env, OWNER_EMAIL: { async send(message) { await slow; sent.push(message); } } }, 'background', 'https://seocean.co.th/start', { waitUntil(work) { background = work; } });
assert.ok(background, 'Delivery is tracked by the Worker context');
assert.notEqual(job('background').status, 'sent', 'The response does not wait for email delivery');
releaseDelivery(); await background;
assert.equal(job('background').status, 'sent');

create('recovered'); create('old', 'project', '2020-01-01T00:00:00Z');
await retryOwnerEmails(env);
assert.equal(job('recovered').status, 'sent'); assert.equal(job('old'), undefined, 'Do not email historical submissions');
create('not-configured');
await notifyOwner(db, { ...env, OWNER_EMAIL: undefined }, 'not-configured', 'https://seocean.co.th/start');
assert.equal(job('not-configured').status, 'pending'); assert.equal(job('not-configured').attempts, 0);
assert.throws(() => ownerEmailMime({ ref: 'unsafe' }, 'sender@example.test\r\nBcc:other@example.test', 'owner@example.test'));
console.log('Owner email contracts passed: local isolation, Thai content, project/resource notices, consent, deduplication, concurrent lease, retry, recovery and history boundary. No external email sent.');
