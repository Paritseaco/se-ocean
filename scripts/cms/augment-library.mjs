import{build}from'esbuild';import{readFileSync,writeFileSync}from'node:fs';import path from'node:path';import ts from'typescript';
const dir='tmp/emdash-content-2026-10-26',library=JSON.parse(readFileSync('seed/website/library.json'));
for(const name of ['site','microcopy','page-headlines']){
 const original=`${dir}/original/src/lib/${name}.ts`;
 const code=readFileSync(original,'utf8')+(name==='page-headlines'?'\nexport {thaiPageHeadlines,thaiSectionHeadlines};':'');
 await build({stdin:{contents:code,resolveDir:path.dirname(path.resolve(original)),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:`${dir}/lib-${name}.mjs`});
 const values=await import(path.resolve(`${dir}/lib-${name}.mjs`));
 library[name]=Object.fromEntries(Object.entries(values).filter(([k,v])=>v&&typeof v==='object'&&!(v instanceof Set)));
 if(name==='site')library[name].descriptions={en:values.SITE_DESCRIPTION_EN,th:values.SITE_DESCRIPTION_TH};
 if(name==='microcopy'){
  writeFileSync('src/lib/inquiry-option-values.ts',`// Stable server-side validation values; labels are managed in EmDash.\nexport const inquiryInterestValues=new Set(${JSON.stringify([...values.inquiryInterestValues])});\nexport const inquiryDecisionStateValues=new Set(${JSON.stringify([...values.inquiryDecisionStateValues])});\n`);
 }
 const file=`src/lib/${name}.ts`,input=readFileSync(file,'utf8'),sf=ts.createSourceFile(file,input,ts.ScriptTarget.Latest,true),edits=[];
 for(const statement of sf.statements)if(ts.isVariableStatement(statement))for(const d of statement.declarationList.declarations){
  if(!ts.isIdentifier(d.name)||!d.initializer||!Object.hasOwn(library[name],d.name.text))continue;
  const key=d.name.text,type=d.type?.getText(sf)||`WebsiteLibrary[${JSON.stringify(name)}][${JSON.stringify(key)}]`;
  edits.push({start:d.initializer.getStart(sf),end:d.initializer.end,text:`cmsData<${type}>(${JSON.stringify(name)},${JSON.stringify(key)},${Array.isArray(library[name][key])})`});
 }
 let output=input;for(const e of edits.sort((a,b)=>b.start-a.start))output=output.slice(0,e.start)+e.text+output.slice(e.end);
 if(name==='site'){
  output=output.replace(/export const SITE_DESCRIPTION_EN =[\s\S]*?export const SITE_DESCRIPTION = SITE_DESCRIPTION_EN;/,`export const getSiteDescription=(lang:SiteLang)=>cmsData<WebsiteLibrary['site']['descriptions']>('site','descriptions')[lang];`);
  output=output.replace('import { companyDescription } from "../data/company-positioning";','');
 }
 if(name==='microcopy'){
  output=output.replace(/export const inquiryDecisionStateValues = new Set\([^;]*;/,'');
  output=output.replace(/const legacyInquiryInterestValues = \[[\s\S]*?export const inquiryInterestValues = new Set\([\s\S]*?\n\]\);/,`export {inquiryInterestValues,inquiryDecisionStateValues} from './inquiry-option-values';`);
  output=output.replace("import { projectTypes, entryOffers } from '../data/company-positioning';",'');
 }
 writeFileSync(file,`import {cmsData,type WebsiteLibrary} from './website-content';\n${output}`);
}
writeFileSync('seed/website/library.json',JSON.stringify(library,null,2)+'\n');
for(const file of ['src/layouts/Base.astro','src/pages/ai.txt.ts','src/lib/knowledge-registry.ts']){
 let input=readFileSync(file,'utf8');
 input=input.replace(/^\s*SITE_DESCRIPTION_(?:EN|TH),\s*\n/gm,'\n');
 input=input.replace('import { SITE_DESCRIPTION_EN, SITE_DESCRIPTION_TH, SITE_NAME, SITE_URL }','import { getSiteDescription, SITE_NAME, SITE_URL }');
 if(!input.includes('getSiteDescription,')&&!input.includes('getSiteDescription }'))input=`${file.endsWith('.astro')?'':"import {getSiteDescription} from './site';\n"}`+input;
 if(file.endsWith('.astro'))input=input.replace('ORGANIZATION_SCHEMA,','ORGANIZATION_SCHEMA,\n getSiteDescription,');
 input=input.replaceAll('SITE_DESCRIPTION_EN','getSiteDescription("en")').replaceAll('SITE_DESCRIPTION_TH','getSiteDescription("th")');
 writeFileSync(file,input);
}
console.log('Shared metadata, form copy and headline edits now use CMS content.');
