import type {APIRoute} from 'astro';
import {getEmDashEntry} from 'emdash';
export const GET:APIRoute=async({params,url,cache})=>{
 const native=await getEmDashEntry('site_pages',params.slug||'');cache?.set(native.cacheHint);const {entry,cacheHint,isPreview}=native.entry?native:await getEmDashEntry('pages',params.slug||'');cache?.set(cacheHint);
 if(!entry||(entry.data as {visibility?:string}).visibility==='private')return new Response('Page not found',{status:404});
 const lang=entry.data.language==='th'?'th':'en',route=entry.data.route_path||`/${entry.id}`;
 if(!route.startsWith('/')||route.startsWith('//')||route.startsWith('/pages/'))return new Response('Page URL is not configured',{status:404});
 if(isPreview&&url.searchParams.has('_preview'))url.searchParams.set('cms_page',entry.id);
 return new Response(null,{status:302,headers:{Location:(lang==='th'?'':'/en')+route+url.search,'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
};
