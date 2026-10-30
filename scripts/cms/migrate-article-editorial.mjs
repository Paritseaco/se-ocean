/** Native, ID-based, draft-safe article revision and media migration. */
import {build} from 'esbuild';
import {Kysely,sql} from 'kysely';
import {createDialect} from 'emdash/db/sqlite';
import {Miniflare} from 'miniflare';
import {readFileSync,writeFileSync,mkdirSync,chmodSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir='tmp/emdash-article-editorial-2026-10-26';mkdirSync(dir,{recursive:true});chmodSync(dir,0o700);
const local=process.argv.find(a=>a.startsWith('--local='))?.slice(8),remote=process.argv.includes('--remote'),dry=process.argv.includes('--dry-run');
if(Boolean(local)===remote)throw Error('Select --local=<database> or --remote');
if(remote&&!dry&&(Date.now()-statSync(`${dir}/production.sql`).mtimeMs>3600000||!readFileSync(`${dir}/production.sql`,'utf8').includes('CREATE TABLE')))throw Error('Fresh production export required');
await build({stdin:{contents:'export {MediaRepository} from "./node_modules/emdash/src/database/repositories/media.ts";export {ContentRepository} from "./node_modules/emdash/src/database/repositories/content.ts";export {SeoRepository} from "./node_modules/emdash/src/database/repositories/seo.ts";export {D1RestDialect} from "./node_modules/@emdash-cms/cloudflare/src/db/d1-rest-dialect.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',define:{'import.meta.env':'undefined'},outfile:`${dir}/native.mjs`});
const {MediaRepository,ContentRepository,SeoRepository,D1RestDialect}=await import(path.resolve(`${dir}/native.mjs`));
const token=remote?JSON.parse(execFileSync('./node_modules/.bin/wrangler',['auth','token','--json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']})).token:null;
const db=new Kysely({dialect:local?createDialect({url:`file:${path.resolve(local)}`}):new D1RestDialect({accountId:'216d45a130dea4ce4bf8ca967623dcff',databaseId:'574684dd-33d8-4fed-833a-ef51b7f94234',token})});
const repo=new ContentRepository(db),media=new MediaRepository(db),seo=new SeoRepository(db);
const plan=JSON.parse(readFileSync('seed/website/article-editorial.json')),covers=JSON.parse(readFileSync('seed/website/editorial-covers.json'));
let mf,bucket;
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const permitted=new Set(['title','seo_title','target_keyword','image','image_alt','cover_image','updated_at','version','live_revision_id','draft_revision_id']);
const stable=row=>Object.fromEntries(Object.entries(row).filter(([key])=>!permitted.has(key)));
try{
 const before=await db.selectFrom('ec_articles').selectAll().where('deleted_at','is',null).execute();
 assert.equal(before.length,plan.articles.length,'Unexpected article set');
 const protectedTables=['users','ec_engagement_inquiries','ec_case_studies','ec_website_content','_emdash_sections','taxonomies','content_taxonomies'];
 const protectedRows=async table=>{const rows=await db.selectFrom(table).selectAll().execute();return rows.map(r=>JSON.stringify(r)).sort();};
 const protectedState={};for(const table of protectedTables)protectedState[table]=digest(JSON.stringify(await protectedRows(table)));
 protectedState.siteSettings=digest(JSON.stringify(await db.selectFrom('options').selectAll().where('name','like','site:%').orderBy('name').execute()));
 const work=plan.articles.map(p=>{const matches=before.filter(r=>r.slug===p.slug&&r.language===p.language);assert.equal(matches.length,1,`Ambiguous article ${p.language}/${p.slug}`);const row=matches[0];if(row.draft_revision_id)throw Error(`Pending editorial draft: ${row.id}`);assert.equal(row.status,'published');return{p,row};});
 const stamp=Date.now(),target=remote?'production':path.basename(path.dirname(local));
 writeFileSync(`${dir}/${target}-before-${stamp}.json`,JSON.stringify({articles:before,seo:await db.selectFrom('_emdash_seo').selectAll().where('collection','=','articles').execute(),protectedState}),{mode:0o600});
 if(dry){console.log({target,dryRun:true,articles:work.length,covers:covers.length,pendingDrafts:0});process.exitCode=0;}
 else{
  if(local){mf=new Miniflare({modules:true,script:'export default {fetch(){return new Response("editorial assets")}}',defaultPersistRoot:path.resolve(path.dirname(local),'../..'),r2Buckets:{MEDIA:'se-ocean-media'}});bucket=await mf.getR2Bucket('MEDIA');}
  const images=new Map();let createdMedia=0,createdAssets=0,updatedArticles=0;
  for(const asset of covers){
   const bytes=readFileSync(`public/editorial/${asset.file}.webp`),hash=digest(bytes),storageKey=`website/editorial/${hash.slice(0,20)}-${asset.file}.webp`;
   let item=await media.findByContentHash(hash);
   if(!item){
    if(remote){const response=await fetch(`https://api.cloudflare.com/client/v4/accounts/216d45a130dea4ce4bf8ca967623dcff/r2/buckets/se-ocean-media/objects/${storageKey}`,{method:'PUT',headers:{Authorization:`Bearer ${token}`,'Content-Type':'image/webp','Cache-Control':'public, max-age=31536000, immutable'},body:bytes});if(!response.ok)throw Error(`R2 upload failed ${response.status}`);}
    else await bucket.put(storageKey,bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),{httpMetadata:{contentType:'image/webp',cacheControl:'public, max-age=31536000, immutable'}});
    item=await media.create({filename:asset.file+'.webp',mimeType:'image/webp',size:bytes.length,width:asset.width,height:asset.height,contentHash:hash,storageKey,alt:asset.alt.en,caption:'SE Ocean · AI-generated conceptual illustration',status:'ready'});createdMedia++;
   }
   const image={id:item.id,src:`/_emdash/api/media/file/${item.storageKey}`,alt:asset.alt.en,width:asset.width,height:asset.height,meta:{storageKey:item.storageKey}};
   images.set(asset.file,image);
   const mediaSlug=`editorial-${asset.file}`;
   if(!await repo.findBySlugIncludingTrashed('site_media',mediaSlug)){const created=await repo.create({type:'site_media',slug:mediaSlug,status:'draft',data:{title:`Editorial · ${asset.file}`,source_path:`/editorial/${asset.file}.webp`,image}});await repo.publish('site_media',created.id);createdAssets++;}
  }
  for(const {p,row}of work){
   const current=await db.selectFrom('ec_articles').selectAll().where('id','=',row.id).executeTakeFirstOrThrow();assert.deepEqual(current,row,'Concurrent article edit detected');
   const image=images.get(p.cover),asset=covers.find(c=>c.file===p.cover),alt=asset.alt[p.language];
   const patch={title:p.title,seo_title:p.seoTitle,target_keyword:p.keyword,image:image.src,image_alt:alt,cover_image:{...image,alt,caption:p.language==='th'?'ภาพประกอบแนวคิด สร้างด้วย AI':'Conceptual illustration · AI generated'}};
   const entry=await repo.findById('articles',row.id);
   if(Object.entries(patch).some(([key,value])=>JSON.stringify(entry.data[key])!==JSON.stringify(value))){await repo.updateDraftAware('articles',row.id,{data:patch});await repo.publish('articles',row.id,row.published_at);updatedArticles++;}
   const panel=await seo.get('articles',row.id);if(panel.title!==p.seoTitle||panel.image!==image.id)await seo.upsert('articles',row.id,{title:p.seoTitle,image:image.id});
   const after=await db.selectFrom('ec_articles').selectAll().where('id','=',row.id).executeTakeFirstOrThrow();assert.deepEqual(stable(after),stable(row),'Unrelated article field changed');
  }
  for(const table of protectedTables)assert.equal(digest(JSON.stringify(await protectedRows(table))),protectedState[table],`Protected data changed: ${table}`);
  assert.equal(digest(JSON.stringify(await db.selectFrom('options').selectAll().where('name','like','site:%').orderBy('name').execute())),protectedState.siteSettings);
  const issues=(await sql.raw('PRAGMA foreign_key_check').execute(db)).rows;assert.equal(issues.length,0);
  const result={target,updatedArticles,createdMedia,createdAssets,verifiedArticles:work.length,uniqueStoryCovers:images.size,protectedDataUnchanged:true,foreignKeyIssues:0};
  writeFileSync(`${dir}/${target}-result-${stamp}.json`,JSON.stringify(result,null,2),{mode:0o600});console.log(result);
 }
}finally{await db.destroy();if(mf)await mf.dispose();}
