import{build}from'esbuild';import{readFileSync}from'node:fs';import{pathToFileURL}from'node:url';import path from'node:path';import assert from'node:assert/strict';
const file='tmp/emdash-organization-2026-10-26/reading-structure-test.mjs';
await build({entryPoints:['src/lib/article-structure.ts'],outfile:file,bundle:true,platform:'node',format:'esm'});
const{readingSections,normalizeBodyHeadings}=await import(pathToFileURL(path.resolve(file)));
const block=(text,style='h2')=>({_type:'block',_key:text,style,markDefs:[],children:[{_type:'span',text,marks:[]}]});
const repeated=readingSections([block('Sources'),block('Sources'),block('การเข้าถึง')],['sources-heading']);
const ids=repeated.flatMap(s=>[s.id,`${s.id}-heading`]);assert.equal(new Set(ids).size,ids.length);assert.ok(!ids.includes('sources-heading'));assert.equal(repeated[2].id,'การเข้าถึง');
assert.deepEqual(normalizeBodyHeadings([block('Title','h1'),block('Subheading','h4')]).map(b=>b.style),['h2','h3']);
const seed=JSON.parse(readFileSync('seed/seed.json'));let count=0;
for(const article of seed.content.articles){const original=structuredClone(article.data.rich_body);assert.deepEqual(readingSections(article.data.rich_body).flatMap(s=>s.blocks),original);count+=original.length;}
console.log({articles:seed.content.articles.length,preservedBlocks:count,thaiCombiningMarks:true,uniqueIds:true,pastedHeadings:true});
