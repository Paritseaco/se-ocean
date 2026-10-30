/** Explicit, draft-safe and revision-aware refresh; no bulk reseed. */
import {build} from 'esbuild';import {Kysely,sql} from 'kysely';import {createDialect} from 'emdash/db/sqlite';import {readFileSync,writeFileSync,mkdirSync,statSync,existsSync} from 'node:fs';import {execFileSync} from 'node:child_process';import path from 'node:path';
const out='output/company-refresh-2026-10-30';const local=process.argv.find(a=>a.startsWith('--local='))?.slice(8),remote=process.argv.includes('--remote'),dry=process.argv.includes('--dry-run');if(Boolean(local)===remote)throw Error('Choose explicit --local= or --remote');
if(remote&&!dry&&Date.now()-statSync(`${out}/baseline/production.sql`).mtimeMs>3600000)throw Error('Refresh production backup before migration');
mkdirSync(`${out}/native`,{recursive:true});await build({stdin:{contents:'export {ContentRepository} from "./node_modules/emdash/src/database/repositories/content.ts";export {D1RestDialect} from "./node_modules/@emdash-cms/cloudflare/src/db/d1-rest-dialect.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',define:{'import.meta.env':'undefined'},outfile:`${out}/native/runtime.mjs`});
const {ContentRepository,D1RestDialect}=await import(path.resolve(`${out}/native/runtime.mjs`));
const token=remote?JSON.parse(execFileSync('./node_modules/.bin/wrangler',['auth','token','--json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']})).token:null;
const db=new Kysely({dialect:local?createDialect({url:`file:${path.resolve(local)}`}):new D1RestDialect({accountId:'216d45a130dea4ce4bf8ca967623dcff',databaseId:'574684dd-33d8-4fed-833a-ef51b7f94234',token})}),repo=new ContentRepository(db);
const seed=JSON.parse(readFileSync('seed/seed.json')),baseline=JSON.parse(readFileSync(`${out}/baseline/files/seed/seed.json`));
const before=new Map(baseline.content.website_content.map(e=>[e.slug,e.data.content]));
const plan=seed.content.website_content.filter(e=>!before.has(e.slug)||JSON.stringify(e.data.content)!==JSON.stringify(before.get(e.slug)));
const report={target:remote?'production':'local',dry,updated:[],created:[],preserved:[]};
try{
 const rows=await db.selectFrom('ec_website_content').selectAll().execute();
 if(!existsSync(`${out}/${remote?'production':'local'}-content-before.json`))writeFileSync(`${out}/${remote?'production':'local'}-content-before.json`,JSON.stringify(rows.filter(r=>plan.some(p=>p.slug===r.slug)),null,2),{mode:0o600});
 // Reject pending drafts and conflicting live edits before any writes.
 for(const p of plan){const row=rows.find(r=>r.slug===p.slug);if(row?.draft_revision_id)throw Error(`Pending draft: ${p.slug}`);if(remote&&row&&JSON.stringify(JSON.parse(row.content))!==JSON.stringify(before.get(p.slug))&&JSON.stringify(JSON.parse(row.content))!==JSON.stringify(p.data.content))throw Error(`Live content drift: ${p.slug}`);}
 for(const p of plan){const row=rows.find(r=>r.slug===p.slug);if(row&&JSON.stringify(JSON.parse(row.content))===JSON.stringify(p.data.content)){report.preserved.push(p.slug);continue;}if(dry){(row?report.updated:report.created).push(p.slug);continue;}if(row){await repo.updateDraftAware('website_content',row.id,{data:{content:p.data.content}});await repo.publish('website_content',row.id,row.published_at);report.updated.push(p.slug);}else{const made=await repo.create({type:'website_content',slug:p.slug,status:'draft',locale:'en',data:p.data});await repo.publish('website_content',made.id);report.created.push(p.slug);}}
 if(!dry){const problems=(await sql.raw('PRAGMA foreign_key_check').execute(db)).rows;if(problems.length)throw Error('Foreign-key integrity failed');}
 writeFileSync(`${out}/${remote?'production':'local'}-content-result.json`,JSON.stringify(report,null,2));console.log(report);
}finally{await db.destroy();}
