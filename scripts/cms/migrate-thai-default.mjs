/** Backed-up, replayable language URL + taxonomy consolidation. Never seeds CRM. */
import {build} from 'esbuild';
import {Kysely,sql} from 'kysely';
import {createDialect} from 'emdash/db/sqlite';
import {mkdirSync,chmodSync,readFileSync,writeFileSync,statSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {migrateContent,migrateWebsiteRecord,migrationMarker} from './locale-model.mjs';
import {cleanThaiArticleSlug,taxonomyAliases} from '../../src/lib/locale-paths.ts';
const dir='tmp/emdash-taxonomy-2026-10-26';mkdirSync(dir,{recursive:true});chmodSync(dir,0o700);
const local=process.argv.find(a=>a.startsWith('--local='))?.slice(8),remote=process.argv.includes('--remote');
if(Boolean(local)===remote)throw Error('Select --local=<database> or --remote');
if(remote&&(Date.now()-statSync(`${dir}/production.sql`).mtimeMs>3600000||!readFileSync(`${dir}/production.sql`,'utf8').includes('CREATE TABLE')))throw Error('Fresh production export required');
await build({stdin:{contents:'export {ContentRepository} from "./node_modules/emdash/src/database/repositories/content.ts";export {SchemaRegistry} from "./node_modules/emdash/src/schema/registry.ts";export {TaxonomyRepository} from "./node_modules/emdash/src/database/repositories/taxonomy.ts";export {D1RestDialect} from "./node_modules/@emdash-cms/cloudflare/src/db/d1-rest-dialect.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',define:{'import.meta.env':'undefined'},outfile:`${dir}/native.mjs`});
const {ContentRepository,TaxonomyRepository,D1RestDialect,SchemaRegistry}=await import(path.resolve(`${dir}/native.mjs`));
const token=remote?JSON.parse(execFileSync('./node_modules/.bin/wrangler',['auth','token','--json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']})).token:null;
const db=new Kysely({dialect:local?createDialect({url:`file:${path.resolve(local)}`}):new D1RestDialect({accountId:'216d45a130dea4ce4bf8ca967623dcff',databaseId:'574684dd-33d8-4fed-833a-ef51b7f94234',token})});
try{
 const stamp=Date.now(),before={};
 for(const table of ['taxonomies','content_taxonomies','_emdash_sections','options','ec_articles'])before[table]=await db.selectFrom(table).selectAll().execute();
 writeFileSync(`${dir}/${remote?'production':path.basename(path.dirname(local))}-before-${stamp}.json`,JSON.stringify(before),{mode:0o600});
 const marker=before.options.some(row=>row.name===migrationMarker);
 const repo=new ContentRepository(db),taxonomy=new TaxonomyRepository(db);
 let merged=0,changed=0,renamed=0;
 // Refuse to overwrite concurrent editorial drafts, before the first mutation.
 const collections=(await db.selectFrom('_emdash_collections').select('slug').execute()).map(r=>r.slug).filter(slug=>!['engagement_inquiries','site_media'].includes(slug));
 const planned=[];
 if(!marker)for(const collection of collections){
  const rows=await db.selectFrom(`ec_${collection}`).selectAll().where('deleted_at','is',null).execute();
  for(const row of rows){
   const item=await repo.findById(collection,row.id);
   const data=collection==='website_content'?{...item.data,content:migrateWebsiteRecord(row.slug,item.data.content)}:migrateContent(item.data);
   if(collection==='articles'&&row.language==='en'&&data.translation_slug)data.translation_slug=cleanThaiArticleSlug(data.translation_slug);
   const slug=collection==='articles'&&row.language==='th'?cleanThaiArticleSlug(row.slug):row.slug;
   const locale=collection==='articles'&&['en','th'].includes(row.language)?row.language:row.locale;
   if(JSON.stringify(data)!==JSON.stringify(item.data)||slug!==row.slug||locale!==row.locale){
    if(row.draft_revision_id)throw Error(`Pending editorial draft: ${collection}/${row.id}`);
    planned.push({collection,row,data,slug,locale});
   }
  }
 }
 // Merge relations before removing the nine known manually duplicated terms.
 for(const [name,aliases]of Object.entries(taxonomyAliases))for(const [oldSlug,newSlug]of Object.entries(aliases)){
  const old=await db.selectFrom('taxonomies').selectAll().where('name','=',name).where('slug','=',oldSlug).executeTakeFirst();if(!old)continue;
  const target=await db.selectFrom('taxonomies').selectAll().where('name','=',name).where('slug','=',newSlug).executeTakeFirst();if(!target)throw Error(`Missing canonical term ${name}/${newSlug}`);
  const oldGroup=old.translation_group||old.id,targetGroup=target.translation_group||target.id;
  const relations=await db.selectFrom('content_taxonomies').selectAll().where('taxonomy_id','=',oldGroup).execute();
  for(const relation of relations)await taxonomy.attachGroupsToEntry(relation.collection,relation.entry_id,[targetGroup]);
  const children=await db.selectFrom('taxonomies').selectAll().where('parent_id','=',oldGroup).execute();
  for(const child of children)await taxonomy.update(child.id,{parentId:targetGroup});
  for(const relation of relations){const retained=await db.selectFrom('content_taxonomies').select('taxonomy_id').where('collection','=',relation.collection).where('entry_id','=',relation.entry_id).where('taxonomy_id','=',targetGroup).executeTakeFirst();if(!retained)throw Error('A taxonomy relation was not retained');}
  await taxonomy.delete(old.id);merged++;
 }
 for(const {collection,row,data,slug,locale}of planned){
  // Locale is a system column, not writable via content data. IDs/groups stay stable.
  if(locale!==row.locale)await db.updateTable(`ec_${collection}`).set({locale}).where('id','=',row.id).execute();
  await repo.updateDraftAware(collection,row.id,{data,...(slug!==row.slug?{slug}:{})});
  if(row.status==='published')await repo.publish(collection,row.id,row.published_at);
  if(slug!==row.slug)renamed++;changed++;
 }
 const site=await repo.findBySlug('website_content','data-site');
 const canonicalPages=site.data.content.SEO_PAGES.filter(page=>!['/apply','/en/apply'].includes(page.path));
 if(canonicalPages.length!==site.data.content.SEO_PAGES.length){
  if(site.draftRevisionId)throw Error('Pending site SEO draft');
  await repo.updateDraftAware('website_content',site.id,{data:{content:{...site.data.content,SEO_PAGES:canonicalPages}}});
  await repo.publish('website_content',site.id,site.publishedAt);
 }
 const schema=new SchemaRegistry(db);
 for(const collection of ['articles','case_studies','site_pages','pages']){
  const pattern=`/content-view/${collection}/{id}`;
  const row=await db.selectFrom('_emdash_collections').select('url_pattern').where('slug','=',collection).executeTakeFirst();
  if(row&&row.url_pattern!==pattern)await schema.updateCollection(collection,{urlPattern:pattern});
 }
 for(const collection of ['articles','site_pages']){
  const field=await db.selectFrom('_emdash_fields as f').innerJoin('_emdash_collections as c','c.id','f.collection_id').select(['f.default_value','f.type']).where('c.slug','=',collection).where('f.slug','=','language').executeTakeFirst();
  if(field&&field.default_value!=='"th"')await schema.updateField(collection,'language',{label:'ภาษาของเนื้อหา (th / en)',defaultValue:'th',...(field.type==='select'?{options:[{value:'th',label:'ภาษาไทย'},{value:'en',label:'English'}]}:{})});
 }
 if(!marker)await db.insertInto('options').values({name:migrationMarker,value:JSON.stringify({completedAt:new Date().toISOString()})}).execute();
 const fk=(await sql.raw('PRAGMA foreign_key_check').execute(db)).rows;if(fk.length)throw Error('Foreign key check failed');
 console.log({target:remote?'production':local,mergedTerms:merged,updatedRecords:changed,cleanedArticleSlugs:renamed,replay:marker,foreignKeyIssues:0});
}finally{await db.destroy();}
