import type {APIRoute} from 'astro';
import {getEmDashCollection} from 'emdash';
import {getD1} from '../../lib/booking-service';
export const GET:APIRoute=async({params,cache,locals})=>{
 const {entries,cacheHint}=await getEmDashCollection('site_media',{status:'published',where:{source_path:`/downloads/${params.file}`},limit:1});cache?.set(cacheHint);
 const file=entries[0]?.data.file as {id?:string;url?:string;src?:string;meta?:{storageKey?:string}}|undefined;
 const db=getD1(locals);const stored=file?.id&&db?await db.prepare("SELECT storage_key FROM media WHERE id=? AND status='ready'").bind(file.id).first<{storage_key:string}>():null;
 const key=stored?.storage_key||file?.meta?.storageKey,url=typeof key==='string'?`/_emdash/api/media/file/${key.split('/').map(encodeURIComponent).join('/')}`:file?.url||file?.src;
 if(!url)return new Response('File not found',{status:404});
 return new Response(null,{status:302,headers:{Location:url,'Cache-Control':'no-cache'}});
};
