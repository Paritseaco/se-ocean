import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articleCatalog} from '../src/lib/article-catalog.ts';
import {articlePath,localizedPath,migrateLegacyUrl,canonicalTermSlug} from '../src/lib/locale-paths.ts';
import {homepageLanguage} from '../src/lib/language-preference.ts';
const rows=JSON.parse(readFileSync('seed/seed.json')).content.articles;
const articles=rows.map(row=>({...row.data,slug:row.slug,translationSlug:row.data.translation_slug||undefined,publishedAt:row.publishedAt,categories:row.taxonomies.category.map(slug=>({name:'category',slug})),tags:row.taxonomies.tag.map(slug=>({name:'tag',slug}))}));
for(const lang of ['th','en']){
 const catalog=articleCatalog(articles,lang);assert.equal(catalog.length,lang==='th'?9:8);
 assert.ok(catalog.every(a=>a.language===lang));
 assert.equal(catalog.some(a=>a.slug==='wrong-business-problem'),lang==='th');
 assert.equal(catalog.some(a=>a.slug==='recurring-organizational-problems'),lang==='en');
 const paired=catalog.filter(a=>a.slug==='ai-adoption-vs-transformation');assert.equal(paired.length,1);assert.equal(paired[0].language,lang);assert.deepEqual(paired[0].availableLanguages,['en','th']);
 if(lang==='th')assert.equal(articlePath(catalog.find(a=>a.slug==='wrong-business-problem')),'/blog/wrong-business-problem');
}
const alone=articles.find(a=>a.slug==='wrong-business-problem');assert.deepEqual(articleCatalog([alone],'en'),[]);
const en=articles.find(a=>a.slug==='ai-adoption-vs-transformation'&&a.language==='en');const th=articles.find(a=>a.slug===en.slug&&a.language==='th');
const oneWay=articleCatalog([{...en,translationSlug:undefined},th],'en');assert.equal(oneWay.length,1);
const ambiguousInput=[en,th,{...th,slug:'independent-story'}];assert.equal(articleCatalog(ambiguousInput,'en').length,1);assert.equal(articleCatalog(ambiguousInput,'th').length,2);
assert.equal(localizedPath('th','/en/about'),'/about');assert.equal(localizedPath('en','/about'),'/en/about');
assert.equal(migrateLegacyUrl('/th/blog/ai-adoption-vs-transformation-th?entry=old'),'/blog/ai-adoption-vs-transformation?entry=old');
assert.equal(migrateLegacyUrl('/blog/ai-adoption-vs-transformation'),'/en/blog/ai-adoption-vs-transformation');
assert.equal(migrateLegacyUrl('/_emdash/api/media/file/asset.webp'),'/_emdash/api/media/file/asset.webp');
assert.equal(canonicalTermSlug('category','systems-th'),'systems');assert.equal(canonicalTermSlug('tag','custom-th'),'custom-th');
assert.equal(homepageLanguage(undefined,'TH','Mozilla'),'th');assert.equal(homepageLanguage(undefined,'US','Mozilla'),'en');
assert.equal(homepageLanguage(undefined,undefined,'Mozilla'),'th');assert.equal(homepageLanguage(undefined,'XX','Mozilla'),'th');
assert.equal(homepageLanguage('th','US','Mozilla'),'th');assert.equal(homepageLanguage('en','TH','Mozilla'),'en');assert.equal(homepageLanguage(undefined,'US','Googlebot'),'th');
console.log('Language/catalog contracts passed: 9 Thai editions, 8 English editions, no cross-language fallback, 4 explicit translation pairs, canonical URLs, shared terms, geo and manual preference.');
