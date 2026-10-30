import type { APIRoute } from 'astro';
import {publicPath} from '../../lib/journey-analytics';
import {getRuntimeEnv} from '../../lib/booking-service';
import {getInquiryDb} from '../../lib/inquiry-service';
import {cleanCompanyEvent,measurementRequestAllowed} from '../../lib/company-measurement';
export const POST:APIRoute=async({request,locals})=>{
 const reply=(status:number)=>new Response(null,{status,headers:{'Cache-Control':'no-store'}});
 if(!measurementRequestAllowed(request))return reply(204);
 const kv=getRuntimeEnv(locals)?.SESSION as {get(k:string):Promise<string|null>;put(k:string,v:string,o:{expirationTtl:number}):Promise<void>}|undefined;
 if(kv){const key=`company-measurement-rate:${request.headers.get('cf-connecting-ip')||'unknown'}`;const count=Number(await kv.get(key)||0);if(count>=120)return reply(429);await kv.put(key,String(count+1),{expirationTtl:60});}
 if(Number(request.headers.get('content-length')||0)>2048)return reply(413);
 let raw;try{const text=await request.text();if(text.length>2048)return reply(413);raw=JSON.parse(text);}catch{return reply(400);}
 const value=cleanCompanyEvent(raw);if(!value||!publicPath(value.path))return reply(400);
 const db=getInquiryDb(locals);if(!db)return reply(503);
 try{
  // No contact identifiers, IP addresses, user IDs or session IDs are stored.
  await db.prepare('CREATE TABLE IF NOT EXISTS company_measurement_events (id TEXT PRIMARY KEY,event TEXT NOT NULL,path TEXT NOT NULL,language TEXT NOT NULL,parameters TEXT NOT NULL,created_at TEXT NOT NULL)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS company_measurement_created ON company_measurement_events(created_at)').run();
  await db.prepare('INSERT INTO company_measurement_events (id,event,path,language,parameters,created_at) VALUES (?,?,?,?,?,?)').bind(crypto.randomUUID(),value.event,value.path,value.language,JSON.stringify(value.parameters),new Date().toISOString()).run();
  return reply(204);
 }catch{return reply(503);}
};
