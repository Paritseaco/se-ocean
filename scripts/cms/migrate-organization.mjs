/** Additive native taxonomy/section migration; never overwrite current editorial work. */
import{build}from'esbuild';import{Kysely,sql}from'kysely';import{createDialect}from'emdash/db/sqlite';
import{mkdirSync,chmodSync,readFileSync,writeFileSync}from'node:fs';import{execFileSync}from'node:child_process';import path from'node:path';
import{taxonomySeed,sectionsFromRecords,assignments,termSlug}from'./organization-model.mjs';
const dir='tmp/emdash-organization-2026-10-26';mkdirSync(dir,{recursive:true});chmodSync(dir,0o700);
await build({stdin:{contents:'export {ContentRepository} from "./node_modules/emdash/src/database/repositories/content.ts";export {handleSectionCreate} from "./node_modules/emdash/src/api/handlers/sections.ts";export {TaxonomyRepository} from "./node_modules/emdash/src/database/repositories/taxonomy.ts";export {saveTaxonomyStructure,findTaxonomyStructure} from "./node_modules/emdash/src/database/repositories/taxonomy-def.ts";export {D1RestDialect} from "./node_modules/@emdash-cms/cloudflare/src/db/d1-rest-dialect.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',define:{'import.meta.env':'undefined'},outfile:`${dir}/native.mjs`});
const{handleSectionCreate,TaxonomyRepository,saveTaxonomyStructure,findTaxonomyStructure,D1RestDialect,ContentRepository}=await import(path.resolve(`${dir}/native.mjs`));
const local=process.argv.find(a=>a.startsWith('--local='))?.slice(8),remote=process.argv.includes('--remote');if(Boolean(local)===remote)throw Error('Choose --local=<database> or --remote');
if(remote&&!readFileSync(`${dir}/production.sql`,'utf8').includes('CREATE TABLE'))throw Error('Fresh backup required');
const token=remote?JSON.parse(execFileSync('./node_modules/.bin/wrangler',['auth','token','--json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']})).token:null;
const db=new Kysely({dialect:local?createDialect({url:`file:${path.resolve(local)}`}):new D1RestDialect({accountId:'216d45a130dea4ce4bf8ca967623dcff',databaseId:'574684dd-33d8-4fed-833a-ef51b7f94234',token})});
try{
 const before={};for(const name of ['_emdash_taxonomy_defs','_emdash_taxonomy_def_groups','taxonomies','content_taxonomies','_emdash_sections'])before[name]=await db.selectFrom(name).selectAll().execute();
 writeFileSync(`${dir}/${remote?'production':'local'}-before-${Date.now()}.json`,JSON.stringify(before,null,2),{mode:0o600});
 const rows=await db.selectFrom('ec_website_content').select(['slug','content']).where('status','=','published').where('deleted_at','is',null).execute();
 const records=Object.fromEntries(rows.map(r=>[r.slug,typeof r.content==='string'?JSON.parse(r.content):r.content]));
 const contentRepo=new ContentRepository(db),siteEntry=await contentRepo.findBySlug('website_content','data-site');
 const blogMetadata=JSON.parse(readFileSync('seed/website/library.json')).site.SEO_PAGES.filter(p=>['/blog','/th/blog'].includes(p.path));
 const missingBlog=blogMetadata.filter(p=>!siteEntry.data.content.SEO_PAGES.some(existing=>existing.path===p.path));
 if(missingBlog.length){if(siteEntry.draftRevisionId)throw Error('Pending site metadata draft');writeFileSync(`${dir}/${remote?'production':'local'}-site-metadata-before-${Date.now()}.json`,JSON.stringify(siteEntry.data),{mode:0o600});await contentRepo.updateDraftAware('website_content',siteEntry.id,{data:{content:{...siteEntry.data.content,SEO_PAGES:[...siteEntry.data.content.SEO_PAGES,...missingBlog]}}});await contentRepo.publish('website_content',siteEntry.id,siteEntry.publishedAt);}
 const seed={version:'1',taxonomies:taxonomySeed(),sections:sectionsFromRecords(records)};
 // A narrow seed, never the full site's content/settings. Existing sections/terms are preserved.
 const result={sections:{created:0,skipped:0},taxonomies:{created:0,skipped:0}};
 for(const section of seed.sections){if(before._emdash_sections.some(s=>s.slug===section.slug)){result.sections.skipped++;continue;}const created=await handleSectionCreate(db,section);if(!created.success)throw Error(JSON.stringify(created.error));result.sections.created++;}
 const termRepo=new TaxonomyRepository(db);for(const taxonomy of seed.taxonomies)for(const term of taxonomy.terms){if(before.taxonomies.some(t=>t.name===taxonomy.name&&t.slug===term.slug)){result.taxonomies.skipped++;continue;}await termRepo.create({name:taxonomy.name,...term,locale:'en'});result.taxonomies.created++;}
 for(const taxonomy of seed.taxonomies){const structure=await findTaxonomyStructure(db,taxonomy.name);await saveTaxonomyStructure(db,taxonomy.name,structure.id,{hierarchical:taxonomy.hierarchical,collections:[...new Set([...structure.collections,...taxonomy.collections])]});}
 const repo=new TaxonomyRepository(db),terms=await db.selectFrom('taxonomies').selectAll().execute();let attached=0;
 const articles=await db.selectFrom('ec_articles').select(['id','slug','language']).where('deleted_at','is',null).execute();
 for(const article of articles){const selected=assignments[article.slug];if(!selected)continue;const slugs=selected.map(slug=>termSlug(slug,article.language));const groups=slugs.map(slug=>{const t=terms.find(t=>t.slug===slug);if(!t)throw Error(`Missing term ${slug}`);return t.translation_group||t.id;});attached+=await repo.attachGroupsToEntry('articles',article.id,groups);}
 const cases=await db.selectFrom('ec_case_studies').select(['id','slug','language','status']).where('deleted_at','is',null).execute();
 for(const entry of cases.filter(c=>c.status==='published')){const cat=entry.slug==='agensea'?'new-work':entry.slug==='search-growth-systems'?'systems':entry.slug==='trust-under-constraints'?'strategy':null;if(!cat)continue;const t=terms.find(t=>t.name==='category'&&t.slug===termSlug(cat,entry.language));attached+=await repo.attachGroupsToEntry('case_studies',entry.id,[t.translation_group||t.id]);}
 if((await sql.raw('PRAGMA foreign_key_check').execute(db)).rows.length)throw Error('Foreign key check failed');
 console.log({target:remote?'production':local,sections:result.sections,taxonomies:result.taxonomies,assignmentsAdded:attached,foreignKeyIssues:0});
}finally{await db.destroy();}
