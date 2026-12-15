import type {D1DB} from './cloudflare-env';
export const hashValue=async(value:string)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),v=>v.toString(16).padStart(2,'0')).join('');
export const normalizeCode=(value:string)=>value.trim().toUpperCase();
export async function joinWaitlist(db:D1DB,email:string,language:string){
 const ref='quotation_'+crypto.randomUUID(),now=new Date().toISOString();
 // A duplicate returns the same public success, and never creates a second email.
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO quotation_waitlist(ref,email,language,created_at) VALUES(?,?,?,?)').bind(ref,email,language,now),
  db.prepare('INSERT OR IGNORE INTO owner_email_notifications(ref,next_attempt_at) SELECT ref,? FROM quotation_waitlist WHERE email=?').bind(now,email),
 ]);
 return db.prepare('SELECT ref,notification_status FROM quotation_waitlist WHERE email=?').bind(email).first<{ref:string;notification_status:string}>();
}
export async function checkInvite(db:D1DB,code:string){
 const row=await db.prepare('SELECT expires_at,revoked_at FROM quotation_invites WHERE code_hash=?').bind(await hashValue(normalizeCode(code))).first<{expires_at:string;revoked_at:string|null}>();
 return !!row&&!row.revoked_at&&Date.parse(row.expires_at)>Date.now();
}
