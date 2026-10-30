import{parse}from'@astrojs/compiler';import ts from'typescript';import{readFileSync,writeFileSync,readdirSync}from'node:fs';import path from'node:path';import{createHash}from'node:crypto';
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const copy=JSON.parse(readFileSync('seed/website/copy.json'));let count=0,scripts=0;
const human=s=>/[\u0e00-\u0e7f]/.test(s)||(/[A-Za-z]{2,}/g.test(s)&&(/[A-Za-z]{2,}/g.test(s)&&s.includes(' ')))||/^[A-Z][a-z]{2,}$/.test(s);
const technical=s=>/^[/#._]|^[a-z]+:/.test(s)||/[{}]/.test(s)||/(?:document\.|window\.|SELECT |INSERT |UPDATE |CREATE |DELETE |grid-template|classList\.)/.test(s);
for(const file of [...walk('src/components'),...walk('src/layouts'),...walk('src/pages')].filter(f=>f.endsWith('.astro'))){
 let input=readFileSync(file,'utf8');const record=/const __cms = cmsCopy\("([^"]+)"\)/.exec(input)?.[1];if(!record)continue;
 const bytes=Buffer.from(input),index=b=>bytes.subarray(0,b).toString().length,tree=(await parse(input,{position:true})).ast;
 const entries=copy[record],changes=[],client=new Set(),identifier=`__cmsClient_${record.replace(/\W/g,'_')}`;
 const register=(value,context)=>{const existing=Object.entries(entries).find(([,v])=>v===value)?.[0];if(existing)return existing;const key=`${context}_${createHash('sha256').update(value).digest('hex').slice(0,8)}`;entries[key]=value;count++;return key;};
 const scan=(code,base,isClient)=>{
  const sf=ts.createSourceFile(file+'.tsx',code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  const visit=n=>{
   if(ts.isImportDeclaration(n)||ts.isInterfaceDeclaration(n)||ts.isTypeAliasDeclaration(n)||ts.isTypeNode(n))return;
   if(ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n)){
    const p=n.parent,value=n.text;if(!human(value)||technical(value))return;
    if(ts.isPropertyAssignment(p)&&(p.name===n||['method','type','display','position','color','style','class','className'].includes(p.name.getText(sf))))return;
    if(ts.isElementAccessExpression(p))return;
    if(ts.isBinaryExpression(p)&&[ts.SyntaxKind.EqualsEqualsEqualsToken,ts.SyntaxKind.ExclamationEqualsEqualsToken,ts.SyntaxKind.EqualsEqualsToken,ts.SyntaxKind.ExclamationEqualsToken].includes(p.operatorToken.kind))return;
    if(ts.isCallExpression(p)&&p.expression.getText(sf).match(/(?:__cms|querySelector|querySelectorAll|getElementById|setAttribute|getAttribute|classList\.|console\.|replace|test|match|prepare|query|redirect|\.get|\.set|\.has|\.includes|\.startsWith|\.endsWith)$/))return;
    const start=base+n.getStart(sf),end=base+n.end;if(input.slice(start,end)!==n.getText(sf))throw Error(`Source span mismatch: ${file}`);
    const key=register(value,isClient?'message':'text');if(isClient)client.add(key);
    changes.push({start,end,text:`${isClient?identifier:'__cms'}(${JSON.stringify(key)})`});return;
   }ts.forEachChild(n,visit);
  };visit(sf);
 };
 const walkAst=(n,parent)=>{
  if(n.type==='frontmatter'){scan(n.value,input.indexOf(n.value),false);return;}
  if(n.type==='element'&&n.name==='style')return;
  if(n.type==='element'&&n.name==='script'){
   if(n.attributes?.some(a=>a.name==='src'||a.name==='type'))return;
   const text=(n.children||[]).find(c=>c.type==='text');if(text){const start=index(text.position.start.offset);const before=changes.length;scan(text.value,start,true);if(changes.length>before&&!input.includes(`const ${identifier} =`)){changes.push({start,end:start,text:`\nconst ${identifier} = (key) => JSON.parse(document.getElementById(${JSON.stringify(`cms-${record}`)}).textContent)[key];\n`});scripts++;}}return;
  }
  if(n.type==='text'&&parent?.type==='expression')scan(n.value,index(n.position.start.offset),false);
  for(const a of n.attributes||[])if(a.kind==='expression'&&!/^(?:class|style|id|value|name|lang|data-track)/.test(a.name)){const idx=index(a.position.start.offset),eq=input.indexOf('=',idx),start=input.indexOf(a.value,eq+1);if(start>eq&&start<eq+10)scan(a.value,start,false);}
  for(const child of n.children||[])walkAst(child,n);
 };walkAst(tree);
 changes.sort((a,b)=>b.start-a.start||b.end-a.end);for(let i=1;i<changes.length;i++)if(changes[i].end>changes[i-1].start)throw Error(`Overlap: ${file}`);
 for(const c of changes)input=input.slice(0,c.start)+c.text+input.slice(c.end);
 if(client.size&&!input.includes(`id="cms-${record}"`)){
  const pool=`<script is:inline type="application/json" id="cms-${record}" set:html={JSON.stringify(Object.fromEntries(${JSON.stringify([...client])}.map(key=>[key,__cms(key)]))).replace(/</g,'\\\\u003c')}/>`;
  const closing=input.indexOf('</Base>');if(closing>=0)input=input.slice(0,closing)+pool+input.slice(closing);else{const at=input.indexOf('<script');input=input.slice(0,at)+pool+input.slice(at);}
 }
 if(changes.length)writeFileSync(file,input);
}
writeFileSync('seed/website/copy.json',JSON.stringify(copy,null,2)+'\n');console.log({additionalTexts:count,clientScripts:scripts});
