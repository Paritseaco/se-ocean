import{build}from'esbuild';import ts from'typescript';import{readFileSync,writeFileSync}from'node:fs';import path from'node:path';import{createHash}from'node:crypto';
if(readFileSync('src/layouts/Base.astro','utf8').includes('getMenuWithCacheHint'))throw Error('Historical bootstrap retired: navigation is managed in native EmDash Menus.');
const library=JSON.parse(readFileSync('seed/website/library.json')),copy=JSON.parse(readFileSync('seed/website/copy.json')),root='tmp/emdash-content-2026-10-26/original';
// Store complete navigation structures so labels AND destinations are editable.
const base=readFileSync(`${root}/src/layouts/Base.astro`,'utf8').split('---')[1];
const sf=ts.createSourceFile('base.ts',base,ts.ScriptTarget.Latest,true);const initializers={};
for(const n of sf.statements)if(ts.isVariableStatement(n))for(const d of n.declarationList.declarations)if(ts.isIdentifier(d.name)&&['footerGroups','primaryNav'].includes(d.name.text))initializers[d.name.text]=d.initializer.getText(sf);
library.navigation={};for(const lang of ['en','th'])library.navigation[lang]=Object.fromEntries(Object.entries(initializers).map(([key,code])=>[key,Function('isThai','prefix',`return (${code});`)(lang==='th',lang==='th'?'/th':'')]));
let current=readFileSync('src/layouts/Base.astro','utf8');const code=current.split('---')[1],ast=ts.createSourceFile('base.ts',code,ts.ScriptTarget.Latest,true),edits=[],offset=current.indexOf(code);
for(const n of ast.statements)if(ts.isVariableStatement(n))for(const d of n.declarationList.declarations)if(ts.isIdentifier(d.name)&&['footerGroups','primaryNav'].includes(d.name.text))edits.push({start:offset+d.initializer.getStart(ast),end:offset+d.initializer.end,text:`cmsData<WebsiteLibrary['navigation']['en']>('navigation',lang).${d.name.text}`});
for(const e of edits.sort((a,b)=>b.start-a.start))current=current.slice(0,e.start)+e.text+current.slice(e.end);
current=current.replace('import { cmsCopy }','import { cmsCopy, cmsData, type WebsiteLibrary, resolveWebsiteAsset }');current=current.replace('absoluteUrl(image || (isThai?"/og-company-th.png":SITE_SOCIAL_IMAGE_PATH))','absoluteUrl(resolveWebsiteAsset(image || (isThai?"/og-company-th.png":SITE_SOCIAL_IMAGE_PATH)))');writeFileSync('src/layouts/Base.astro',current);
for(const [file,constants]of [['search-index',['typeLabels']],['knowledge-registry',['representationRules','privateExclusions','conceptEntities']]]){
 const original=`${root}/src/lib/${file}.ts`,input=readFileSync(original,'utf8')+`\nexport {${constants.join(',')}};`;
 const out=`tmp/emdash-content-2026-10-26/shared-${file}.mjs`;
 await build({stdin:{contents:input,resolveDir:path.dirname(path.resolve(original)),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:out});
 const values=await import(path.resolve(out));library[file]=Object.fromEntries(constants.map(key=>[key,values[key]]));
 const target=`src/lib/${file}.ts`;let text=readFileSync(target,'utf8'),s=ts.createSourceFile(target,text,ts.ScriptTarget.Latest,true),changes=[];const record=`lib-${file}`;copy[record]??={};
 for(const n of s.statements)if(ts.isVariableStatement(n))for(const d of n.declarationList.declarations)if(ts.isIdentifier(d.name)&&constants.includes(d.name.text))changes.push({start:d.initializer.getStart(s),end:d.initializer.end,text:`cmsData<${d.type?.getText(s)||`WebsiteLibrary[${JSON.stringify(file)}][${JSON.stringify(d.name.text)}]`}>(${JSON.stringify(file)},${JSON.stringify(d.name.text)},${Array.isArray(values[d.name.text])})`});
 const walk=n=>{
  if(changes.some(e=>n.pos>=e.start&&n.end<=e.end))return;
  if(ts.isImportDeclaration(n)||ts.isTypeNode(n)||ts.isInterfaceDeclaration(n)||ts.isTypeAliasDeclaration(n))return;
  if(ts.isStringLiteral(n)&&(/[\u0e00-\u0e7f]/.test(n.text)||/^[A-Z].*\s/.test(n.text))&&!/^[/#]|^https?:/.test(n.text)){
   if(ts.isPropertyAssignment(n.parent)&&n.parent.name===n)return;
   const key='text_'+createHash('sha256').update(n.text).digest('hex').slice(0,8);copy[record][key]=n.text;changes.push({start:n.getStart(s),end:n.end,text:`__cms(${JSON.stringify(key)})`});return;
  }ts.forEachChild(n,walk);
 };walk(s);
 for(const e of changes.sort((a,b)=>b.start-a.start))text=text.slice(0,e.start)+e.text+text.slice(e.end);
 text=`import {cmsData,cmsCopy,type WebsiteLibrary} from './website-content';\nconst __cms=cmsCopy(${JSON.stringify(record)});\n${text}`;
 writeFileSync(target,text);
}
writeFileSync('seed/website/library.json',JSON.stringify(library,null,2)+'\n');writeFileSync('seed/website/copy.json',JSON.stringify(copy,null,2)+'\n');console.log('Navigation structures and public search/knowledge narratives migrated.');
