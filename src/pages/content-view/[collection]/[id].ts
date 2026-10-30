import type {APIRoute} from 'astro';
import {getEmDashEntry} from 'emdash';
import {articlePath,localizedPath} from '../../../lib/locale-paths';
/** Stable CMS Live View: edition IDs are unambiguous even when slugs match. */
export const GET:APIRoute=async({params,url,cache})=>{
 const collection=params.collection||'';
 if(!['articles','case_studies','site_pages','pages'].includes(collection))return new Response('Not found',{status:404});
 const {entry,cacheHint}=await getEmDashEntry(collection,params.id||'');cache?.set(cacheHint);
 const data=entry?.data as Record<string,unknown>|undefined;
 if(!entry||!data||data.visibility==='private')return new Response('Not found',{status:404});
 const language=data.language==='en'?'en':'th',slug=String(data.slug||entry.id);
 const path=collection==='articles'?articlePath({language,slug}):collection==='case_studies'?String(data.canonical_path||localizedPath(language,`/case-studies/${slug}`)):localizedPath(language,String(data.route_path||'/'+slug));
 if(!path.startsWith('/')||path.startsWith('//'))return new Response('Invalid URL',{status:404});
 return new Response(null,{status:302,headers:{Location:path+url.search,'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
};
