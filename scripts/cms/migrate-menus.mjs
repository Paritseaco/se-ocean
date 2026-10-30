/** Reconcile the actual public navigation with native EmDash menus. */
import {build} from 'esbuild';
import {Kysely,sql} from 'kysely';
import {createDialect} from 'emdash/db/sqlite';
import {readFileSync,writeFileSync,mkdirSync,chmodSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir='tmp/emdash-menus-2026-10-26';mkdirSync(dir,{recursive:true});chmodSync(dir,0o700);
const local=process.argv.find(a=>a.startsWith('--local='))?.slice(8),remote=process.argv.includes('--remote');
if(Boolean(local)===remote)throw Error('Select --local=<database> or --remote');
if(remote&&(Date.now()-statSync(`${dir}/production.sql`).mtimeMs>3600000||!readFileSync(`${dir}/production.sql`,'utf8').includes('CREATE TABLE')))throw Error('Fresh production backup required');
await build({stdin:{contents:'export {MenuRepository} from "./node_modules/emdash/src/database/repositories/menu.ts";export {D1RestDialect} from "./node_modules/@emdash-cms/cloudflare/src/db/d1-rest-dialect.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',define:{'import.meta.env':'undefined'},outfile:`${dir}/native.mjs`});
const {MenuRepository,D1RestDialect}=await import(path.resolve(`${dir}/native.mjs`));
const token=remote?JSON.parse(execFileSync('./node_modules/.bin/wrangler',['auth','token','--json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']})).token:null;
const db=new Kysely({dialect:local?createDialect({url:`file:${path.resolve(local)}`}):new D1RestDialect({accountId:'216d45a130dea4ce4bf8ca967623dcff',databaseId:'574684dd-33d8-4fed-833a-ef51b7f94234',token})});
const repo=new MenuRepository(db),plan=JSON.parse(readFileSync('seed/website/menus.json'));
const flatten=items=>{const flat=[];const add=(list,parentIndex)=>{for(const item of list){const index=flat.length;flat.push({type:item.type,label:item.label,customUrl:item.url,...(item.target?{target:item.target}:{}),...(item.titleAttr?{titleAttr:item.titleAttr}:{}),...(item.cssClasses?{cssClasses:item.cssClasses}:{}),...(parentIndex===undefined?{}:{parentIndex})});if(item.children)add(item.children,index);}};add(items);return flat;};
const comparable=items=>items.map(item=>({type:item.type,label:item.label,customUrl:item.customUrl||'#',...(item.target?{target:item.target}:{}),...(item.titleAttr?{titleAttr:item.titleAttr}:{}),...(item.cssClasses?{cssClasses:item.cssClasses}:{}),...(item.parentId?{parentIndex:items.findIndex(p=>p.id===item.parentId)}:{})}));
const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const digestTable=async table=>hash((await db.selectFrom(table).selectAll().execute()).map(r=>JSON.stringify(r)).sort());
try{
 const before={menus:await db.selectFrom('_emdash_menus').selectAll().execute(),items:await db.selectFrom('_emdash_menu_items').selectAll().execute()};
 const protectedTables=['ec_articles','ec_case_studies','ec_website_content','ec_site_media','media','_emdash_sections','taxonomies','content_taxonomies','users','ec_engagement_inquiries','options'];
 const protectedState={};for(const table of protectedTables)protectedState[table]=await digestTable(table);
 const target=remote?'production':path.resolve(local).includes('local-state')?'qa':'local';
 writeFileSync(`${dir}/${target}-before-${Date.now()}.json`,JSON.stringify({...before,protectedState}),{mode:0o600});
 const ids=new Map();let created=0,changed=0,linked=0;
 for(const definition of plan){
  const matches=await repo.findByName(definition.name,{locale:definition.locale});assert.ok(matches.length<=1,'Ambiguous menu');
  let menu=matches[0];
  // Native translation cloning uses one multi-row INSERT. Keep remote D1
  // below its 100-bind limit; larger trees are inserted row-by-row below
  // and linked through the same native translation metadata afterwards.
  const cloneSource=definition.translationOf&&(!remote||flatten(definition.items).length<=5)?ids.get(definition.translationOf):undefined;
  if(!menu){menu=await repo.create({name:definition.name,label:definition.label,locale:definition.locale,...(cloneSource?{translationOf:cloneSource}:{})});created++;}
  if(menu.label!==definition.label){await repo.update(menu.id,{label:definition.label});changed++;}
  const desired=flatten(definition.items),current=await repo.findItems(menu.id),shape=items=>items.map(i=>({type:i.type,parentIndex:i.parentIndex}));
  if(JSON.stringify(shape(comparable(current)))!==JSON.stringify(shape(desired))){await repo.setItems(menu.id,definition.locale,desired);changed++;}
  else for(let index=0;index<current.length;index++)if(JSON.stringify(comparable(current)[index])!==JSON.stringify(desired[index])){
   const item=desired[index];await repo.updateItem(menu.id,current[index].id,{label:item.label,customUrl:item.customUrl,target:item.target||'',titleAttr:item.titleAttr||'',cssClasses:item.cssClasses||''});changed++;
  }
  const items=await repo.findItems(menu.id);assert.deepEqual(comparable(items),desired);
  if(definition.translationOf){
   const sourceId=ids.get(definition.translationOf);assert.ok(sourceId,'Source translation must precede target');
   const sourceMenu=await repo.findById(sourceId),sourceItems=await repo.findItems(sourceId),group=sourceMenu.translationGroup||sourceMenu.id;
   // Native setters do not expose relinking existing translation metadata.
   if(menu.translationGroup!==group){await db.updateTable('_emdash_menus').set({translation_group:group}).where('id','=',menu.id).execute();linked++;}
   assert.equal(sourceItems.length,items.length);
   for(let i=0;i<items.length;i++){const itemGroup=sourceItems[i].translationGroup||sourceItems[i].id;if(items[i].translationGroup!==itemGroup){await db.updateTable('_emdash_menu_items').set({translation_group:itemGroup}).where('id','=',items[i].id).where('menu_id','=',menu.id).execute();linked++;}}
  }
  ids.set(definition.id,menu.id);
 }
 for(const table of protectedTables)assert.equal(await digestTable(table),protectedState[table],`Protected data changed: ${table}`);
 assert.equal((await sql.raw('PRAGMA foreign_key_check').execute(db)).rows.length,0);
 const menus=await db.selectFrom('_emdash_menus').selectAll().where('name','in',['primary','footer']).execute();assert.equal(menus.length,4);
 const result={target,createdMenus:created,changedMenusOrItems:changed,linkedTranslationMetadata:linked,menus:await repo.findMany(),protectedDataUnchanged:true,foreignKeyIssues:0};
 writeFileSync(`${dir}/${target}-result.json`,JSON.stringify(result,null,2),{mode:0o600});console.log({target,createdMenus:created,changedMenusOrItems:changed,linkedTranslationMetadata:linked,menus:result.menus.map(m=>({name:m.name,locale:m.locale,items:m.itemCount})),protectedDataUnchanged:true,foreignKeyIssues:0});
}finally{await db.destroy();}
