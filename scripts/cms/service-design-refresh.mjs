/** Scoped content update/rollback with reviewed baselines; no schema or inquiry writes. */
import {build} from 'esbuild';
import {Kysely} from 'kysely';
import {createDialect} from 'emdash/db/sqlite';
import {readFileSync,writeFileSync,mkdirSync,statSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
const out='output/service-design-2026-10-30';
const remote=process.argv.includes('--remote'),local=process.argv.find(x=>x.startsWith('--local='))?.slice(8),dry=process.argv.includes('--dry-run'),rollback=process.argv.includes('--rollback');
if(Boolean(local)===remote)throw Error('Choose --remote or --local=DATABASE');
if(remote&&!dry&&!rollback&&Date.now()-statSync(`${out}/baseline/production.sql`).mtimeMs>3600000)throw Error('Fresh production backup required');
mkdirSync(`${out}/native`,{recursive:true});
await build({stdin:{contents:'export {ContentRepository} from "./node_modules/emdash/src/database/repositories/content.ts";export {D1RestDialect} from "./node_modules/@emdash-cms/cloudflare/src/db/d1-rest-dialect.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',define:{'import.meta.env':'undefined'},outfile:`${out}/native/runtime.mjs`});
const {ContentRepository,D1RestDialect}=await import(path.resolve(`${out}/native/runtime.mjs`));
const token=remote?JSON.parse(execFileSync('./node_modules/.bin/wrangler',['auth','token','--json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']})).token:null;
const db=new Kysely({dialect:remote?new D1RestDialect({accountId:'216d45a130dea4ce4bf8ca967623dcff',databaseId:'574684dd-33d8-4fed-833a-ef51b7f94234',token}):createDialect({url:`file:${path.resolve(local)}`})}),repo=new ContentRepository(db);
const baseline=JSON.parse(readFileSync(`${out}/baseline/seed.json`)).content.website_content;
const desired=JSON.parse(readFileSync('seed/seed.json')).content.website_content;
const plan=desired.filter(e=>JSON.stringify(e.data.content)!==JSON.stringify(baseline.find(b=>b.slug===e.slug)?.data.content));
try{
 const rows=await db.selectFrom('ec_website_content').selectAll().execute();
 const targets=plan.map(e=>{const row=rows.find(r=>r.slug===e.slug);if(!row||row.draft_revision_id)throw Error(`Missing row or pending draft: ${e.slug}`);const before=baseline.find(b=>b.slug===e.slug).data.content,current=JSON.parse(row.content);if(remote&&JSON.stringify(current)!==JSON.stringify(before)&&JSON.stringify(current)!==JSON.stringify(e.data.content))throw Error(`Content drift: ${e.slug}`);return {row,value:rollback?before:e.data.content};});
 if(remote&&!dry&&!rollback&&!existsSync(`${out}/production-content-before.json`))writeFileSync(`${out}/production-content-before.json`,JSON.stringify(targets.map(t=>t.row),null,2),{mode:0o600});
 for(const {row,value}of targets){if(!dry&&JSON.stringify(JSON.parse(row.content))!==JSON.stringify(value)){await repo.updateDraftAware('website_content',row.id,{data:{content:value}});await repo.publish('website_content',row.id,row.published_at);}}
 console.log(JSON.stringify({target:remote?'production':'local',dry,rollback,records:targets.map(t=>t.row.slug)},null,2));
}finally{await db.destroy();}
