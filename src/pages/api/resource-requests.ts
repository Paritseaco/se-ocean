import type { APIRoute } from 'astro';
import { getRuntimeEnv } from '../../lib/booking-service';
import { ensureInquiryStorage, getInquiryDb, inquiryRef } from '../../lib/inquiry-service';
import { notifyOwner } from '../../lib/owner-email';
const reply=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
export const POST:APIRoute=async({request,locals})=>{
 const origin=request.headers.get('origin');
 if(origin && origin!==new URL(request.url).origin)return reply({error:'invalid_origin'},403);
 let body:Record<string,unknown>;
 try{body=await request.json();}catch{return reply({error:'invalid_json'},400);}
 if(!body || typeof body!=='object' || Array.isArray(body))return reply({error:'invalid_json'},400);
 const email=String(body.email??'').trim().toLowerCase();
 if(email.length>320||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return reply({error:'invalid_email'},400);
 if(body.resource!=='business-next-step')return reply({error:'invalid_resource'},400);
 if(body.marketing_opt_in!==undefined&&typeof body.marketing_opt_in!=='boolean')return reply({error:'invalid_consent'},400);
 const lang=body.language==='th'?'th':'en',time=new Date().toISOString(),optedIn=body.marketing_opt_in===true;
 const source=String(body.source??'').slice(0,500);
 const sourcePath=source.startsWith('/')&&!source.startsWith('//')?source.split(/[?#]/)[0]:'unknown';
 const env=getRuntimeEnv(locals)??{};
 const kv=env.SESSION as {get(k:string):Promise<string|null>;put(k:string,v:string,o:{expirationTtl:number}):Promise<void>}|undefined;
 if(kv){const key='resource_rate_'+(request.headers.get('cf-connecting-ip')??'local');const n=Number(await kv.get(key)??0);if(n>=8)return reply({error:'rate_limited'},429);await kv.put(key,String(n+1),{expirationTtl:3600});}
 const db=getInquiryDb(locals);if(!db)return reply({error:'storage_unavailable'},503);
 const ref=inquiryRef(),situation='Free guide request: Business next step';
 let download:string;
 try{
  const asset=await db.prepare(`SELECT m.storage_key FROM ec_site_media AS s JOIN media AS m ON m.id=json_extract(s.file,'$.id') WHERE s.source_path=? AND s.status='published' AND s.deleted_at IS NULL AND m.status='ready' LIMIT 1`).bind(`/downloads/se-ocean-business-next-step-${lang}.pdf`).first<{storage_key:string}>();
  if(!asset?.storage_key)return reply({error:'resource_unavailable'},503);
  download='/_emdash/api/media/file/'+asset.storage_key.split('/').map(encodeURIComponent).join('/');
 }catch{return reply({error:'resource_unavailable'},503);}
 try{
  await ensureInquiryStorage(db);
  const atomic=db as typeof db & {batch(statements:unknown[]):Promise<unknown>};
  await atomic.batch([
   db.prepare(`INSERT INTO engagement_inquiries (ref,name,email,interest,situation,desired_outcome,language,status,notification_status,created_at,contact_type,resource_slug,source_path,marketing_opt_in,marketing_consent_at,consent_version) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(ref,'',email,'resource-guide',situation,'Download the requested guide',lang,'new','not_requested',time,'resource','business-next-step',sourcePath,optedIn?'yes':'no',optedIn?time:null,'resource-consent-2026-10-23'),
   db.prepare(`INSERT OR IGNORE INTO ec_engagement_inquiries (id,slug,status,created_at,updated_at,locale,ref,name,email,interest,situation,desired_outcome,language,inquiry_status,notification_status,submitted_at,contact_type,resource_slug,source_path,marketing_opt_in,marketing_consent_at,consent_version) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(ref,ref,'draft',time,time,lang,ref,'',email,'resource-guide',situation,'Download the requested guide',lang,'new','not_requested',time,'resource','business-next-step',sourcePath,optedIn?'yes':'no',optedIn?time:null,'resource-consent-2026-10-23'),
   db.prepare(`UPDATE ec_engagement_inquiries SET status='draft',published_at=NULL,contact_type='resource',resource_slug='business-next-step',source_path=?,marketing_opt_in=?,marketing_consent_at=?,consent_version='resource-consent-2026-10-23' WHERE ref=?`).bind(sourcePath,optedIn?'yes':'no',optedIn?time:null,ref)
  ]);
 }catch(error){console.error('Resource request storage failed',error);return reply({error:'storage_unavailable'},503);}
 await notifyOwner(db,env,ref,request.url,locals.cfContext).catch(()=>console.error('Owner resource email queue error',{ref}));
 return reply({ok:true,download},201);
};
