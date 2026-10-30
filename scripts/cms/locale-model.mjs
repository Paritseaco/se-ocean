import {migrateLegacyUrl,cleanThaiArticleSlug} from '../../src/lib/locale-paths.ts';
export const migrationMarker='seocean:thai-default-urls:v1';
/** Route path is a neutral CMS lookup key, not a public URL. Asset paths stay stable. */
export function migrateContent(value,field=''){
 if(typeof value==='string')return ['route_path','source_path'].includes(field)?value:migrateLegacyUrl(value);
 if(Array.isArray(value))return value.map(v=>migrateContent(v,field));
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,v])=>[key.startsWith('/th')?migrateLegacyUrl(key):key,migrateContent(v,key)]));
 return value;
}
export function migrateWebsiteRecord(slug,content){
 const result=migrateContent(content);
 if(slug==='data-site'){
  for(const name of ['ORGANIZATION_SCHEMA','WEBSITE_SCHEMA'])if(result[name]){
   result[name].url='https://seocean.co.th';
   if(typeof result[name]['@id']==='string')result[name]['@id']=result[name]['@id'].replace('https://seocean.co.th/en','https://seocean.co.th');
  }
  if(result.WEBSITE_SCHEMA)result.WEBSITE_SCHEMA.inLanguage=['th','en'];
  // /apply renders the same conversation form as /start with /start canonical.
  if(Array.isArray(result.SEO_PAGES))result.SEO_PAGES=result.SEO_PAGES.filter(page=>!['/apply','/en/apply'].includes(page.path));
 }
 return result;
}
export const migratedArticleSlug=(article)=>article.data.language==='th'?cleanThaiArticleSlug(article.slug):article.slug;
