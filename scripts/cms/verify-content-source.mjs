import{readFileSync,readdirSync}from'node:fs';import assert from'node:assert/strict';import path from'node:path';
const seed=JSON.parse(readFileSync('seed/seed.json')),library=JSON.parse(readFileSync('seed/website/library.json')),copy=JSON.parse(readFileSync('seed/website/copy.json'));
const original=library.articles.articles,stored=seed.content.articles;
assert.equal(stored.length,original.length);
const text=value=>Array.isArray(value)?value.flatMap(text):value&&typeof value==='object'?(value._type==='span'?[value.text]:Object.values(value).flatMap(text)):[];
let paragraphs=0,tableCells=0;
for(const article of original){
 const row=stored.find(x=>x.slug===article.slug&&x.data.language===(article.language||'th'));assert.ok(row,`Missing article ${article.slug}`);
 const spans=text(row.data.rich_body);
 for(const section of article.sections){for(const paragraph of [section.heading,...section.paragraphs,...(section.bullets||[])]){assert.ok(spans.includes(paragraph),`Lost article text: ${article.slug}`);paragraphs++;}if(section.table)for(const cell of [section.table.headers,...section.table.rows].flat()){assert.ok(spans.includes(cell));tableCells++;}}
 assert.deepEqual(row.data.faqs,article.faqs);assert.deepEqual(row.data.sources,article.sources||[]);assert.deepEqual(row.data.related_links,article.relatedLinks||[]);assert.equal(row.publishedAt,article.publishedAt);assert.equal(row.data.language,article.language||'th');
}
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
let references=0;
for(const file of walk('src').filter(f=>/\.(?:astro|ts)$/.test(f)&&!f.includes('/plugins/'))){
 const source=readFileSync(file,'utf8'),record=/cmsCopy\("([^"]+)"\)/.exec(source)?.[1];
 if(!record)continue;
 for(const match of source.matchAll(/(?:__cms|__cmsClient_[\w]+)(?:\.format)?\("([^"]+)"/g)){assert.equal(typeof copy[record]?.[match[1]],'string',`Missing CMS text ${record}.${match[1]}`);references++;}
 if(source.includes('type="application/json" id="cms-'))assert.ok(source.includes(".replace(/</g,'\\\\u003c')"),`Unsafe client copy serialization: ${file}`);
}
assert.ok(!readFileSync('src/lib/articles.ts','utf8').includes('staticArticles'));
assert.ok(!/export const articles\s*[=:]/.test(readFileSync('src/data/articles.ts','utf8')));
console.log(JSON.stringify({articlesVerified:stored.length,narrativeBlocksVerified:paragraphs,tableCellsVerified:tableCells,copyReferencesVerified:references,websiteRecords:seed.content.website_content.length,mediaFiles:JSON.parse(readFileSync('seed/website/media.json')).length}));
