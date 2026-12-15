import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import ts from 'typescript';
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const temp=mkdtempSync(join(tmpdir(),'qp-email-test-'));
try{
 const source=readFileSync('src/lib/owner-email.ts','utf8').replace("await import('cloudflare:email')","await import('data:text/javascript,export class EmailMessage { constructor(from,to,raw){ this.from=from;this.to=to;this.raw=raw; } }')");
 const file=join(temp,'owner.mjs');writeFileSync(file,ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText);
 const {notifyOwner,retryOwnerEmails,OWNER_EMAIL_TABLE_SQL}=await import(file);
 const sqlite=new DatabaseSync(':memory:');
 sqlite.exec(readFileSync('migrations/20261207-quotation.sql','utf8'));sqlite.exec(OWNER_EMAIL_TABLE_SQL);
 sqlite.exec('CREATE TABLE engagement_inquiries(ref TEXT,notification_status TEXT,notification_error TEXT);CREATE TABLE ec_engagement_inquiries(ref TEXT,notification_status TEXT,notification_error TEXT);');
 const db={prepare(query){return {async run(){return sqlite.prepare(query).run()},bind(...args){return {async run(){return sqlite.prepare(query).run(...args)},async first(){return sqlite.prepare(query).get(...args)??null},async all(){return {results:sqlite.prepare(query).all(...args)}}}}}},async batch(statements){sqlite.exec('BEGIN');try{const result=[];for(const s of statements)result.push(await s.run());sqlite.exec('COMMIT');return result;}catch(e){sqlite.exec('ROLLBACK');throw e;}}};
 sqlite.prepare('INSERT INTO quotation_waitlist(ref,email,language,created_at) VALUES(?,?,?,?)').run('quotation_emailtest','test@example.invalid','th',new Date().toISOString());
 let attempts=0,fail=true;
 const env={DB:db,INQUIRY_NOTIFICATION_MODE:'email',OWNER_NOTIFICATION_EMAIL:'owner@example.invalid',OWNER_NOTIFICATION_FROM:'notifications@example.invalid',OWNER_EMAIL:{async send(message){attempts++;assert.equal(message.to,'owner@example.invalid');if(fail)throw Error('simulated_provider_failure');}}};
 await notifyOwner(db,env,'quotation_emailtest','https://seocean.co.th');
 let row=sqlite.prepare('SELECT * FROM quotation_waitlist').get();assert.equal(row.notification_status,'pending');assert.equal(row.notification_error,'simulated_provider_failure');assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM quotation_waitlist').get().n,1);
 fail=false;sqlite.exec("UPDATE owner_email_notifications SET next_attempt_at='2000-01-01';");await retryOwnerEmails(env);
 row=sqlite.prepare('SELECT * FROM quotation_waitlist').get();assert.equal(row.notification_status,'sent');assert.equal(row.notification_error,null);assert.equal(attempts,2);
 await notifyOwner(db,env,'quotation_emailtest','https://seocean.co.th');assert.equal(attempts,2);
 console.log('Quotation notification tests passed: provider failure preserves request, scheduled retry succeeds, sent job is not repeated (mock provider, no email sent).');
 sqlite.close();
}finally{rmSync(temp,{recursive:true,force:true});}
