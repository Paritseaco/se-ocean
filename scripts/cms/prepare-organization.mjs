import{readFileSync,writeFileSync}from'node:fs';
import{taxonomySeed,sectionsFromRecords,assignments,termSlug}from'./organization-model.mjs';
const seed=JSON.parse(readFileSync('seed/seed.json'));
seed.taxonomies=taxonomySeed();
const records=Object.fromEntries(seed.content.website_content.map(e=>[e.slug,e.data.content]));
seed.sections=sectionsFromRecords(records);
for(const article of seed.content.articles){const [category,...tags]=assignments[article.slug]||[];if(!category)throw Error(`Unclassified article: ${article.slug}`);const lang=article.data.language;article.taxonomies={category:[termSlug(category,lang)],tag:tags.map(tag=>termSlug(tag,lang))};}
for(const entry of seed.content.case_studies){if(entry.status!=='published')continue;const category=entry.slug==='agensea'?'new-work':entry.slug==='search-growth-systems'?'systems':'strategy';entry.taxonomies={category:[termSlug(category,entry.data.language)]};}
writeFileSync('seed/seed.json',JSON.stringify(seed,null,2)+'\n');
console.log({categories:4,tags:5,liveSections:seed.sections.length,articles:Object.keys(assignments).length});
