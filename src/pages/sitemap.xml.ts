import type {APIRoute} from 'astro';
import {getEmDashCollection} from 'emdash';
import {getAllArticles} from '../lib/articles';
import {SEO_PAGES,SITE_URL} from '../lib/site';
import {localizedPath,articlePath} from '../lib/locale-paths';
import {getD1} from '../lib/booking-service';
const xml=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const GET:APIRoute=async({cache,locals})=>{
 const db=getD1(locals);
 if(db){
  // A sitemap needs URLs, not every article body, case narrative or editor field.
  // Read the published CMS rows directly with the same visibility boundaries.
  const [articles,pages,cases]=await Promise.all([
   db.prepare("SELECT slug,language,updated_at FROM ec_articles WHERE status='published' AND deleted_at IS NULL AND (visibility IS NULL OR visibility!='private') AND title!='' AND description!='' AND published_at IS NOT NULL").bind().all<{slug:string;language:'th'|'en';updated_at:string}>(),
   db.prepare("SELECT slug,route_path,language FROM ec_pages WHERE status='published' AND deleted_at IS NULL AND (visibility IS NULL OR visibility!='private') AND json_valid(rich_body) AND json_array_length(rich_body)>0 UNION ALL SELECT slug,route_path,language FROM ec_site_pages WHERE status='published' AND deleted_at IS NULL AND json_valid(rich_body) AND json_array_length(rich_body)>0").bind().all<{slug:string;route_path:string;language:'th'|'en'}>(),
   db.prepare("SELECT slug,language,canonical_path FROM ec_case_studies WHERE status='published' AND deleted_at IS NULL AND (visibility IS NULL OR visibility!='private')").bind().all<{slug:string;language:'th'|'en';canonical_path:string}>(),
  ]);
  cache?.set({maxAge:0,tags:['articles','pages','site_pages','case_studies','website_content']});
  const urls=new Map<string,string|undefined>(SEO_PAGES.map(page=>[page.path,undefined]));
  for(const a of articles.results)urls.set(articlePath(a),a.updated_at.slice(0,10));
  for(const p of pages.results)urls.set(localizedPath(p.language,p.route_path||'/'+p.slug),undefined);
  for(const c of cases.results)urls.set(c.canonical_path||localizedPath(c.language,'/case-studies/'+c.slug),undefined);
  return sitemapResponse(urls);
 }
 const [articles,pages,cases,standalone]=await Promise.all([getAllArticles(),getEmDashCollection('pages',{status:'published',limit:200}),getEmDashCollection('case_studies',{status:'published',limit:100}),getEmDashCollection('site_pages',{status:'published',limit:200})]);
 cache?.set(articles.cacheHint);cache?.set(pages.cacheHint);cache?.set(cases.cacheHint);cache?.set(standalone.cacheHint);
 const entries=new Map<string,string|undefined>(SEO_PAGES.map(p=>[p.path,undefined]));
 for(const a of articles.articles)entries.set(articlePath(a),a.updatedAt.slice(0,10));
 for(const p of [...pages.entries,...standalone.entries]){const d=p.data as unknown as Record<string,unknown>;if(d.visibility!=='private'&&Array.isArray(d.rich_body)&&d.rich_body.length ){const route=typeof d.route_path==='string'&&d.route_path?d.route_path:`/${p.id}`;entries.set(localizedPath(d.language==='en'?'en':'th',route),undefined);}}
 for(const c of cases.entries){const d=c.data as unknown as unknown as Record<string,unknown>;if(d.visibility==='private')continue;entries.set(String(d.canonical_path||`${d.language==='th'?'':'/en'}/case-studies/${c.id}`),undefined);}
 return sitemapResponse(entries);
};
function sitemapResponse(entries:Map<string,string|undefined>){
 const body=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...entries].map(([path,date])=>`<url><loc>${xml(new URL(path,SITE_URL).href)}</loc>${date?`<lastmod>${xml(date)}</lastmod>`:''}</url>`).join('\n')}\n</urlset>`;
 return new Response(body,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'no-cache'}});
}
