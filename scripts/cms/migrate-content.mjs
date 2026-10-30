/** Idempotent, additive import. Existing entries and their drafts are never overwritten. */
import{build}from'esbuild';import{Kysely,sql}from'kysely';import{createDialect}from'emdash/db/sqlite';
import{readFileSync,writeFileSync,mkdirSync}from'node:fs';import{execFileSync}from'node:child_process';import path from'node:path';
import{ulid}from'ulidx';
const dir='tmp/emdash-content-2026-10-26';mkdirSync(dir,{recursive:true});
await build({stdin:{contents:'export {SchemaRegistry} from "./node_modules/emdash/src/schema/registry.ts";export {ContentRepository} from "./node_modules/emdash/src/database/repositories/content.ts";export {D1RestDialect} from "./node_modules/@emdash-cms/cloudflare/src/db/d1-rest-dialect.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',define:{'import.meta.env':'undefined'},outfile:`${dir}/migration-lib.mjs`});
const{SchemaRegistry,ContentRepository,D1RestDialect}=await import(path.resolve(`${dir}/migration-lib.mjs`));
const local=process.argv.find(a=>a.startsWith('--local='))?.slice(8),remote=process.argv.includes('--remote');
if(!local&&!remote)throw Error('Choose an explicit local database or --remote');
if(remote&&!readFileSync(`${dir}/baseline/production.sql`,'utf8').includes('CREATE TABLE'))throw Error('Production backup required');
let dialect;if(local)dialect=createDialect({url:`file:${path.resolve(local)}`});else{
 const auth=JSON.parse(execFileSync('./node_modules/.bin/wrangler',['auth','token','--json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']}));
 dialect=new D1RestDialect({accountId:'216d45a130dea4ce4bf8ca967623dcff',databaseId:'574684dd-33d8-4fed-833a-ef51b7f94234',token:auth.token});
}
const db=new Kysely({dialect}),registry=new SchemaRegistry(db),repo=new ContentRepository(db),seed=JSON.parse(readFileSync('seed/seed.json'));
const collections=process.argv.includes('--skip-articles')?['website_content']:['website_content','articles'];
const report={target:remote?'production':'local',created:[],preserved:[],fields:[]};
try{
 for(const slug of process.argv.includes('--content-only')?[]:seed.collections.map(c=>c.slug)){
  const definition=seed.collections.find(c=>c.slug===slug);let collection=await registry.getCollection(slug);
  if(!collection){const {fields,...input}=definition;collection=await registry.createCollection(input);}
  else await registry.updateCollection(slug,{label:definition.label,group:definition.group,sortOrder:definition.sortOrder,admin:definition.admin,...(slug==='website_content'?{routable:false}:{})});
  const registered=new Map((await registry.listFields(collection.id)).map(field=>[field.slug,field]));
  for(const f of definition.fields){
   const existing=registered.get(f.slug);
   if(!existing){
    const physical=(await sql.raw(`PRAGMA table_info(ec_${slug})`).execute(db)).rows.find(c=>c.name===f.slug);
    if(physical){
     // Earlier releases added these TEXT columns without registering editors.
     // Adopt the columns in place; preserve every stored value and constraint.
     if(!['string','text'].includes(f.type)||String(physical.type).toUpperCase()!=='TEXT')throw Error(`Manual schema adoption required: ${slug}.${f.slug}`);
     await db.insertInto('_emdash_fields').values({id:ulid(),collection_id:collection.id,slug:f.slug,label:f.label,type:f.type,column_type:'TEXT',required:f.required?1:0,unique:0,default_value:null,validation:null,widget:f.widget||null,options:null,sort_order:definition.fields.indexOf(f),searchable:0,indexed:0,translatable:1}).execute();
    }else await registry.createField(slug,f);
    report.fields.push(`${slug}.${f.slug}`);
   }
   else if(existing.type!==f.type)throw Error(`Field type mismatch: ${slug}.${f.slug}`);
   else if(f.widget&&existing.widget!==f.widget)await registry.updateField(slug,f.slug,{widget:f.widget});
  }
 }
 if(remote)console.log(JSON.stringify({phase:'schema-ready',fieldsAdded:report.fields.length}));
 for(const collection of collections){
 const known=new Set((await db.selectFrom(`ec_${collection}`).select('slug').execute()).map(row=>row.slug));
 for(const entry of seed.content[collection]){
  if(known.has(entry.slug)){report.preserved.push(`${collection}:${entry.slug}`);continue;}
  const data={...entry.data};
  if(collection==='articles'){
   const asset=await db.selectFrom('ec_site_media').select('image').where('source_path','=',data.image).where('status','=','published').executeTakeFirst();
   if(asset?.image){const image=typeof asset.image==='string'?JSON.parse(asset.image):asset.image;data.cover_image={...image,alt:data.image_alt};}
  }
  const created=await repo.create({type:collection,slug:entry.slug,status:'draft',locale:'en',data,...(entry.createdAt?{createdAt:entry.createdAt}:{})});
  await repo.publish(collection,created.id,entry.publishedAt||new Date().toISOString());
  if(collection==='articles'&&entry.data.authored_updated_at)await db.updateTable('ec_articles').set({updated_at:entry.data.authored_updated_at}).where('id','=',created.id).execute();
  report.created.push(`${collection}:${entry.slug}`);if(remote&&report.created.length%25===0)console.log(JSON.stringify({phase:'content',created:report.created.length}));
 }}
 const integrity=await sql.raw('PRAGMA foreign_key_check').execute(db);if(integrity.rows.length)throw Error('Foreign key integrity check failed');
 const missing=[];for(const collection of collections){const stored=await db.selectFrom(`ec_${collection}`).select(['slug','status']).where('deleted_at','is',null).execute();for(const entry of seed.content[collection])if(!stored.some(r=>r.slug===entry.slug&&r.status==='published'))missing.push(`${collection}:${entry.slug}`);}
 if(missing.length)throw Error(`Missing published migration entries: ${missing.join(', ')}`);
 writeFileSync(`${dir}/${remote?'remote':'local'}-migration-${Date.now()}.json`,JSON.stringify(report,null,2),{mode:0o600});
 console.log(JSON.stringify({target:report.target,created:report.created.length,preserved:report.preserved.length,fieldsAdded:report.fields.length,foreignKeyIssues:0}));
}finally{await db.destroy();}
