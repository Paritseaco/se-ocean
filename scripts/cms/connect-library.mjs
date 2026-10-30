import ts from 'typescript';
import {readFileSync,writeFileSync} from 'node:fs';
const library=JSON.parse(readFileSync('seed/website/library.json','utf8'));
for(const [dataset,values] of Object.entries(library)){
 if(dataset==='articles'||dataset==='company-depth')continue;
 const file=`src/data/${dataset}.ts`,input=readFileSync(file,'utf8');
 const sf=ts.createSourceFile(file,input,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS),edits=[];
 for(const statement of sf.statements){
  if(!ts.isVariableStatement(statement)||!statement.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword))continue;
  for(const declaration of statement.declarationList.declarations){
   if(!ts.isIdentifier(declaration.name)||!declaration.initializer)continue;
   const key=declaration.name.text;
   if(!Object.hasOwn(values,key))continue;
   const type=declaration.type?.getText(sf)||`WebsiteLibrary[${JSON.stringify(dataset)}][${JSON.stringify(key)}]`;
   edits.push({start:declaration.initializer.getStart(sf),end:declaration.initializer.end,text:`cmsData<${type}>(${JSON.stringify(dataset)}, ${JSON.stringify(key)}, ${Array.isArray(values[key])})`});
  }
 }
 let output=input;for(const e of edits.sort((a,b)=>b.start-a.start))output=output.slice(0,e.start)+e.text+output.slice(e.end);
 // Slug-indexed legacy lookup must resolve inside the request as well.
 if(dataset==='services')output=output.replace(/export const servicesBySlug = Object\.fromEntries\([\s\S]*?\n\);/,`export const servicesBySlug = new Proxy({} as Record<string, ServiceDetail>, { get: (_target, slug) => services.find(service => service.slug === slug) });`);
 writeFileSync(file,`import { cmsData, type WebsiteLibrary } from '../lib/website-content';\n${output}`);
}
// JSON content has the same CMS authority as typed libraries.
for(const file of ['src/components/CompanyServices.astro','src/components/AboutPage.astro','src/components/CompanyMethod.astro','src/components/CompanyFounderPage.astro','src/components/CompanyReasons.astro']){
 let input=readFileSync(file,'utf8');
 input=input.replace(/import (\w+) from ['"]\.\.\/data\/company-depth\.json['"];?/g,(_,name)=>`import {cmsData, type WebsiteLibrary} from '../lib/website-content';\nconst ${name}=cmsData<WebsiteLibrary['company-depth']['default']>('company-depth','default');`);
 writeFileSync(file,input);
}
console.log('Connected structured website libraries to EmDash.');
