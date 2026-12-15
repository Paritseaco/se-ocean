import {articlePath,localizedPath} from './locale-paths';
/** Read published URL metadata only; no page rendering, media loading or CMS editor runtime. */
export async function publicSitemap(db:Pick<D1Database,'prepare'>):Promise<Response>{
 const [site,articles,pages,cases]=await Promise.all([
  db.prepare("SELECT json_extract(j.value,'$.path') AS path FROM ec_website_content AS w, json_each(w.content,'$.SEO_PAGES') AS j WHERE w.slug='data-site' AND w.status='published' AND w.deleted_at IS NULL").all<{path:string}>(),
  db.prepare("SELECT slug,language,updated_at FROM ec_articles WHERE status='published' AND deleted_at IS NULL AND (visibility IS NULL OR visibility!='private') AND title!='' AND description!='' AND published_at IS NOT NULL").all<{slug:string;language:'th'|'en';updated_at:string}>(),
  db.prepare("SELECT slug,route_path,language FROM ec_pages WHERE status='published' AND deleted_at IS NULL AND (visibility IS NULL OR visibility!='private') AND json_valid(rich_body) AND json_array_length(rich_body)>0 UNION ALL SELECT slug,route_path,language FROM ec_site_pages WHERE status='published' AND deleted_at IS NULL AND json_valid(rich_body) AND json_array_length(rich_body)>0").all<{slug:string;route_path:string;language:'th'|'en'}>(),
  db.prepare("SELECT slug,language,canonical_path FROM ec_case_studies WHERE status='published' AND deleted_at IS NULL AND (visibility IS NULL OR visibility!='private')").all<{slug:string;language:'th'|'en';canonical_path:string}>(),
 ]);
 if(!site.results.length)throw new Error('Published sitemap metadata missing');
 const urls=new Map<string,string|undefined>(site.results.map(p=>[p.path,undefined]));
 for(const a of articles.results)urls.set(articlePath(a),a.updated_at.slice(0,10));
 for(const p of pages.results)urls.set(localizedPath(p.language,p.route_path||'/'+p.slug),undefined);
 for(const c of cases.results)urls.set(c.canonical_path||localizedPath(c.language,'/case-studies/'+c.slug),undefined);
 for(const prefix of ['', '/en']) urls.set(prefix+'/products/quotation',undefined);
 const xml=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const entries=[...urls].filter(([p])=>typeof p==='string'&&p.startsWith('/')&&!p.startsWith('//'));
 return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map(([p,d])=>`<url><loc>${xml(new URL(p,'https://seocean.co.th').href)}</loc>${d?`<lastmod>${xml(d)}</lastmod>`:''}</url>`).join('\n')}\n</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}});
}
