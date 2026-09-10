import type { APIRoute } from 'astro';
import { getRuntimeEnv } from '../../lib/booking-service';
import { saveJourneyEvent } from '../../lib/journey-analytics';
export const POST:APIRoute=async({request,locals})=>{
 const reply=(status:number)=>new Response(null,{status,headers:{'Cache-Control':'no-store'}});
 if(request.headers.get('origin')!==new URL(request.url).origin)return reply(403);
 if(Number(request.headers.get('content-length')||0)>2048)return reply(413);
 if(request.headers.get('dnt')==='1'||request.headers.get('sec-gpc')==='1')return reply(204);
 let value;try {const raw=await request.text();if(raw.length>2048)return reply(413);value=JSON.parse(raw);}catch{return reply(400);}
 if(!value||typeof value!=='object'||Array.isArray(value)||value.event==='contact_submit')return reply(400);
 const kv=getRuntimeEnv(locals)?.SESSION as {get(k:string):Promise<string|null>;put(k:string,v:string,o:{expirationTtl:number}):Promise<void>}|undefined;
 if(kv){const ip=request.headers.get('cf-connecting-ip')||'local';const key=`journey_rate_${ip}`;const count=Number(await kv.get(key)||0);if(count>=180)return reply(429);await kv.put(key,String(count+1),{expirationTtl:60});}
 try{return reply(await saveJourneyEvent(locals,value)?204:400);}catch{return reply(503);}
};
