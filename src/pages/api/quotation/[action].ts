import type {APIRoute} from 'astro';
import {getRuntimeEnv,type D1DB} from '../../../lib/cloudflare-env';
import {checkInvite,hashValue,joinWaitlist} from '../../../lib/quotation-access';
import {notifyOwner} from '../../../lib/owner-email';
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
export const POST:APIRoute=async({request,params,locals})=>{
 if(!['waitlist','invite'].includes(params.action??''))return json({error:'not_found'},404);
 if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'invalid_origin'},403);
 if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'invalid_request'},400);
 let body;try{const text=await request.text();if(text.length>2000)return json({error:'invalid_request'},413);body=JSON.parse(text);}catch{return json({error:'invalid_request'},400);}
 if(!body||typeof body!=='object'||Array.isArray(body)||body.website)return json({error:'invalid_request'},400);
 const invite=params.action==='invite';
 const value=invite?body.code:body.email;
 if(typeof value!=='string'||(invite?!/^[A-Za-z0-9-]{8,80}$/.test(value.trim()):value.length>320||!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value.trim())))return json({error:'invalid_fields'},400);
 if(!invite&&!['th','en'].includes(body.language))return json({error:'invalid_fields'},400);
 const env=getRuntimeEnv(locals),db=env.DB as D1DB|undefined;
 const kv=env.SESSION as {get(k:string):Promise<string|null>;put(k:string,v:string,o:{expirationTtl:number}):Promise<void>}|undefined;
 if(!db||!kv)return json({error:'unavailable'},503);
 try{
  const bucket=Math.floor(Date.now()/3600000);const key='quotation-rate:'+params.action+':'+bucket+':'+await hashValue(request.headers.get('cf-connecting-ip')||'local');
  const count=Number(await kv.get(key)||0);if(count>=10)return json({error:'rate_limited'},429);
  await kv.put(key,String(count+1),{expirationTtl:3600});
  if(invite)return await checkInvite(db,value)?json({ok:true}):json({error:'invalid_code'},400);
  const row=await joinWaitlist(db,value.trim().toLowerCase(),body.language);
  if(!row)throw new Error('storage_failed');
  await notifyOwner(db,env,row.ref,request.url,locals.cfContext).catch(()=>{});
  return json({ok:true});
 }catch{return json({error:'unavailable'},503);}
};
