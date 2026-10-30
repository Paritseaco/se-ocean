/** One-time source extraction. Keep the generated seed as bootstrap data only. */
import {build} from 'esbuild';
import ts from 'typescript';
import {parse} from '@astrojs/compiler';
import {decodeHTML} from 'entities';
import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const root=process.cwd(), dir='tmp/emdash-content-2026-10-26';
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
mkdirSync('seed/website',{recursive:true});
const dataFiles=walk('src/data').filter(f=>f.endsWith('.ts')&&!f.endsWith('/countries.ts'));
const source={};
for(const file of dataFiles){
 const name=path.basename(file,'.ts');
 await build({entryPoints:[file],bundle:true,platform:'node',format:'esm',packages:'external',outfile:`${dir}/data-${name}.mjs`});
 const exports=await import(path.resolve(`${dir}/data-${name}.mjs`));
 source[name]=Object.fromEntries(Object.entries(exports).filter(([k,v])=>v&&typeof v==='object'&&!['articlesBySlug','servicesBySlug'].includes(k)));
}
source['company-depth']={default:JSON.parse(readFileSync('src/data/company-depth.json','utf8'))};
writeFileSync('seed/website/library.json',JSON.stringify(source,null,2)+'\n');
const copy={}, report=[];
const natural=s=>/[\u0e00-\u0e7f]/.test(s)||(/[a-zA-Z]{2,}[\s\u00a0][a-zA-Z]{2,}/.test(s)&&!/[{};]|(?:document\.|window\.|SELECT |INSERT |UPDATE |CREATE |DELETE |grid-template|https?:\/\/)/.test(s));
const files=[...walk('src/components'),...walk('src/layouts'),...walk('src/pages')].filter(f=>f.endsWith('.astro'));
for(const file of files){
 const input=readFileSync(file,'utf8');if(input.includes('cmsCopy('))throw Error(`Already migrated: ${file}`);
 const name=path.relative('src',file).replace(/\.astro$/,'').replaceAll(path.sep,'-');
 const buffer=Buffer.from(input);const byteToIndex=n=>buffer.subarray(0,n).toString().length;
 const tree=(await parse(input,{position:true})).ast;
 const changes=[], used=new Map(), entries={};
 const keyFor=(value,context)=>{let key=used.get(value);if(!key){key=`${context.replace(/[^a-zA-Z0-9]+/g,'_').slice(-30)||'text'}_${createHash('sha256').update(value).digest('hex').slice(0,8)}`;used.set(value,key);entries[key]=value;}return key;};
 const replace=(start,end,value,context,braces=false)=>{if(end<=start)return;const key=keyFor(value,context);changes.push({start,end,text:`${braces?'{':''}__cms(${JSON.stringify(key)})${braces?'}':''}`});};
 const scan=(code,base,context,all=false)=>{
  const sf=ts.createSourceFile('copy.tsx',code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  const visit=n=>{
   if(ts.isImportDeclaration(n)||ts.isTypeAliasDeclaration(n)||ts.isInterfaceDeclaration(n)||ts.isTypeNode(n))return;
   if(ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n)){
    const value=n.text, parent=n.parent;
    if(ts.isPropertyAssignment(parent)&&parent.name===n)return;
    if(ts.isElementAccessExpression(parent)&&parent.argumentExpression===n)return;
    if(ts.isBinaryExpression(parent)&&[ts.SyntaxKind.EqualsEqualsEqualsToken,ts.SyntaxKind.ExclamationEqualsEqualsToken,ts.SyntaxKind.EqualsEqualsToken,ts.SyntaxKind.ExclamationEqualsToken].includes(parent.operatorToken.kind))return;
    if(ts.isCallExpression(parent)&&parent.expression.getText(sf).match(/(?:querySelector|querySelectorAll|getElementById|setAttribute|getAttribute|classList\.|console\.|replace|test|match|prepare|query|redirect|\.get|\.set|\.has|\.includes|\.startsWith|\.endsWith)$/))return;
    if(value.trim()&&(natural(value)||(all&&/^(?:[A-Z][a-z]{2,}|[A-Z]{2,})$/.test(value))))replace(base+n.getStart(sf),base+n.end,value,context);
    return;
   }
   ts.forEachChild(n,visit);
  };visit(sf);
 };
 const visit=(n,parent)=>{
  if(n.type==='frontmatter'){const start=input.indexOf(n.value,3);scan(n.value,start,'page');return;}
  if(n.type==='element'&&['script','style'].includes(n.name))return;
  for(const a of n.attributes||[]){
   const editable=/^(?:alt|title|description|placeholder|aria-label|label|eyebrow|headline|body|text|caption|href|src|image|data-open-label|data-close-label)$/.test(a.name);
   if(/^(?:class|class:list|style|id|type|name|value|lang|data-track|data-event)/.test(a.name)||(n.name==='link'&&a.name==='href'))continue;
   const idx=byteToIndex(a.position?.start?.offset??0), eq=input.indexOf('=',idx);
   if(a.kind==='quoted'&&editable&&a.value&&a.name!=='image'){
    const start=eq+1,end=start+a.raw.length;
    if(input.slice(start,end)===a.raw)replace(start,end,decodeHTML(a.value),a.name,true);
   }else if(a.kind==='expression'){
    const start=input.indexOf(a.value,eq+1);if(start>=eq+1&&start<eq+10)scan(a.value,start,a.name,editable&&!['href','src','image'].includes(a.name));
   }
  }
  if(n.type==='text'&&n.value.trim()){
   const start=byteToIndex(n.position.start.offset);
   if(parent?.type==='expression')scan(n.value,start,parent?.name||'copy',true);
   else if(/[\p{L}]/u.test(n.value)&&input.slice(start,start+n.value.length)===n.value)replace(start,start+n.value.length,decodeHTML(n.value),parent?.name||'text',true);
  }
  for(const child of n.children||[])visit(child,n);
 };visit(tree);
 // Compiler spans are byte offsets; verify and reject overlapping source edits.
 changes.sort((a,b)=>a.start-b.start);for(let i=1;i<changes.length;i++)if(changes[i].start<changes[i-1].end)throw Error(`Overlapping extraction in ${file}`);
 if(!changes.length)continue;
 let output=input;for(const c of changes.toReversed())output=output.slice(0,c.start)+c.text+output.slice(c.end);
 const relative=path.relative(path.dirname(file),'src/lib/website-content').replaceAll(path.sep,'/');
 const setup=`\nimport { cmsCopy } from ${JSON.stringify(relative.startsWith('.')?relative:`./${relative}`)};\nconst __cms = cmsCopy(${JSON.stringify(name)});\n`;
 if(output.startsWith('---'))output='---'+setup+output.slice(3);else output='---'+setup+'---\n'+output;
 copy[name]=entries;report.push({file,record:name,texts:Object.keys(entries).length});
 writeFileSync(file,output);
}
writeFileSync('seed/website/copy.json',JSON.stringify(copy,null,2)+'\n');
writeFileSync(`${dir}/extraction-report.json`,JSON.stringify(report,null,2));
console.log(JSON.stringify({dataSources:Object.keys(source).length,components:report.length,texts:report.reduce((n,r)=>n+r.texts,0)}));
