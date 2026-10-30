import type {APIRoute} from 'astro';
import contentMap from '../../lib/website-content-map.json';
import {getRedirectTarget} from '../../lib/route-registry';
/** Native CMS Live View resolves a component to a representative public page. */
export const GET:APIRoute=({params,url})=>{
 const candidates=Object.entries(contentMap as Record<string,string[]>).filter(([route,keys])=>!route.includes('[')&&!route.startsWith('/en')&&!getRedirectTarget(route)&&keys.includes(params.slug||''));
 candidates.sort((a,b)=>a[1].length-b[1].length||a[0].length-b[0].length);
 const path=params.slug==='copy-components-CompanyHome'?'/':candidates[0]?.[0];
 if(!path)return new Response('No public preview for this archived component',{status:404});
 return new Response(null,{status:302,headers:{Location:path+url.search,'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
};
