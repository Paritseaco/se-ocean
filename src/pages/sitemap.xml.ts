import {publicSitemap} from '../lib/public-sitemap';
import type {APIRoute} from 'astro';
import {getEmDashCollection} from 'emdash';
import {getAllArticles} from '../lib/articles';
import {SEO_PAGES,SITE_URL} from '../lib/site';
import {localizedPath,articlePath} from '../lib/locale-paths';
import {getD1} from '../lib/booking-service';
const xml=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const GET:APIRoute=async({cache,locals})=>{
 const db=getD1(locals);
 if(db)return publicSitemap(db as unknown as D1Database);
 const [articles,pages,cases,standalone]=await Promise.all([getAllArticles(),getEmDashCollection('pages',{status:'published',limit:200}),getEmDashCollection('case_studies',{status:'published',limit:100}),getEmDashCollection('site_pages',{status:'published',limit:200})]);
 cache?.set(articles.cacheHint);cache?.set(pages.cacheHint);cache?.set(cases.cacheHint);cache?.set(standalone.cacheHint);
 const entries=new Map<string,string|undefined>(SEO_PAGES.map(p=>[p.path,undefined]));
 for(const a of articles.articles)entries.set(articlePath(a),a.updatedAt.slice(0,10));
 for(const p of [...pages.entries,...standalone.entries]){const d=p.data as unknown as Record<string,unknown>;if(d.visibility!=='private'&&Array.isArray(d.rich_body)&&d.rich_body.length ){const route=typeof d.route_path==='string'&&d.route_path?d.route_path:`/${p.id}`;entries.set(localizedPath(d.language==='en'?'en':'th',route),undefined);}}
 for(const c of cases.entries){const d=c.data as unknown as unknown as Record<string,unknown>;if(d.visibility==='private')continue;entries.set(String(d.canonical_path||`${d.language==='th'?'':'/en'}/case-studies/${c.id}`),undefined);}
 for(const prefix of ['', '/en']) entries.set(prefix+'/products/quotation',undefined);
 return sitemapResponse(entries);
};
function sitemapResponse(entries:Map<string,string|undefined>){
 const body=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...entries].map(([path,date])=>`<url><loc>${xml(new URL(path,SITE_URL).href)}</loc>${date?`<lastmod>${xml(date)}</lastmod>`:''}</url>`).join('\n')}\n</urlset>`;
 return new Response(body,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'no-cache'}});
}
