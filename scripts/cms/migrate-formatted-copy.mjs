import{parse}from'@astrojs/compiler';import ts from'typescript';import{readFileSync,writeFileSync,readdirSync}from'node:fs';import path from'node:path';import{createHash}from'node:crypto';
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const copy=JSON.parse(readFileSync('seed/website/copy.json'));let count=0;
for(const file of [...walk('src/components'),...walk('src/layouts'),...walk('src/pages')].filter(f=>f.endsWith('.astro'))){
 let input=readFileSync(file,'utf8');const record=/const __cms = cmsCopy\("([^"]+)"\)/.exec(input)?.[1];if(!record)continue;
 const entries=copy[record],changes=[],clientKeys=new Set(),bytes=Buffer.from(input),index=b=>bytes.subarray(0,b).toString().length,tree=(await parse(input,{position:true})).ast,identifier=`__cmsClient_${record.replace(/\W/g,'_')}`;
 const register=(value,prefix)=>{const found=Object.entries(entries).find(([,v])=>v===value)?.[0];if(found)return found;const key=`${prefix}_${createHash('sha256').update(value).digest('hex').slice(0,8)}`;entries[key]=value;count++;return key;};
 const human=s=>/[\u0e00-\u0e7f]|[A-Za-z]{2,}\s|^[A-Z][a-z]{2,}[.!…:?]?$/.test(s);
 const scan=(code,base,client,link=false)=>{
  const sf=ts.createSourceFile('copy.tsx',code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  const visit=n=>{
   if(ts.isImportDeclaration(n)||ts.isTypeNode(n)||ts.isInterfaceDeclaration(n)||ts.isTypeAliasDeclaration(n))return;
   if(ts.isTemplateExpression(n)){
    const pieces=[n.head.text,...n.templateSpans.map(s=>s.literal.text)];
    if(link||pieces.some(human)){
     const value=pieces.map((p,i)=>i?`{${i-1}}${p}`:p).join(''),key=register(value,link?'link':'format');if(client)clientKeys.add(key);
     const start=base+n.getStart(sf),end=base+n.end;if(input.slice(start,end)!==n.getText(sf))throw Error(`Span mismatch ${file}`);
     changes.push({start,end,text:`${client?identifier:'__cms'}.format(${JSON.stringify(key)},[${n.templateSpans.map(s=>s.expression.getText(sf)).join(',')}])`});return;
    }
   }
   if(client&&ts.isStringLiteral(n)&&/^[A-Z][a-z]{2,}[.!…:?]$/.test(n.text)){
    const key=register(n.text,'message');clientKeys.add(key);changes.push({start:base+n.getStart(sf),end:base+n.end,text:`${identifier}(${JSON.stringify(key)})`});return;
   }
   ts.forEachChild(n,visit);
  };visit(sf);
 };
 const visit=(n,parent)=>{
  if(n.type==='frontmatter'){scan(n.value,input.indexOf(n.value),false);return;}
  if(n.type==='element'&&n.name==='style')return;
  if(n.type==='element'&&n.name==='script'){
   if(n.attributes?.some(a=>a.name==='src'||a.name==='type'))return;
   const text=n.children?.find(c=>c.type==='text');if(text)scan(text.value,index(text.position.start.offset),true);return;
  }
  if(n.type==='text'&&parent?.type==='expression')scan(n.value,index(n.position.start.offset),false);
  for(const a of n.attributes||[])if(a.kind==='expression'&&!/^(?:class|style|id|name|value|lang|data-track)/.test(a.name)){const start=input.indexOf(a.value,input.indexOf('=',index(a.position.start.offset))+1);if(start>=0)scan(a.value,start,false,['href','src'].includes(a.name));}
  for(const c of n.children||[])visit(c,n);
 };visit(tree);
 changes.sort((a,b)=>b.start-a.start);for(let i=1;i<changes.length;i++)if(changes[i].end>changes[i-1].start)throw Error(`Overlap ${file}`);
 for(const c of changes)input=input.slice(0,c.start)+c.text+input.slice(c.end);
 // Restore implementation-only values mistakenly identified as prose.
 for(const [key,value]of Object.entries(entries))if(/prefers-|max-width:|^\d+px/.test(value)){
  input=input.replaceAll(`__cms(${JSON.stringify(key)})`,JSON.stringify(value)).replaceAll(`${identifier}(${JSON.stringify(key)})`,JSON.stringify(value));delete entries[key];
 }
 const clientUsed=[...new Set([...input.matchAll(new RegExp(`${identifier.replaceAll('$','\\$')}(?:\\.format)?\\("([^"]+)"`,'g'))].map(m=>m[1]))];
 // Replace/inject the one client dictionary and reader for this component.
 input=input.replace(new RegExp(`\\nconst ${identifier} = [^\\n]+\\n`,'g'),'\n');
 input=input.replace(new RegExp(`<script is:inline type="application/json" id="cms-${record}"[\\s\\S]*?/>`),'');
 if(clientUsed.length){
  const pool=`<script is:inline type="application/json" id="cms-${record}" set:html={JSON.stringify(Object.fromEntries(${JSON.stringify(clientUsed)}.map(key=>[key,__cms(key)]))).replace(/</g,'\\\\u003c')}/>`;
  const close=input.indexOf('</Base>'),at=close>=0?close:input.indexOf('<script');input=input.slice(0,at)+pool+input.slice(at);
  const parsed=(await parse(input,{position:true})).ast,b=Buffer.from(input),insertions=[];
  const scripts=n=>{if(n.type==='element'&&n.name==='script'&&!n.attributes?.some(a=>a.name==='type')){const text=n.children?.find(c=>c.type==='text');if(text?.value.includes(identifier)){const at=b.subarray(0,text.position.start.offset).toString().length,typed=!n.attributes?.some(a=>a.name==='is:inline'||a.name==='define:vars');const param=typed?'key:string':'key',params=typed?'key:string,values:unknown[]':'key,values';insertions.push({at,text:`\nconst ${identifier} = Object.assign((${param}) => JSON.parse(document.getElementById(${JSON.stringify(`cms-${record}`)})?.textContent||'{}')[key],{format:(${params})=>JSON.parse(document.getElementById(${JSON.stringify(`cms-${record}`)})?.textContent||'{}')[key].replace(/\\{(\\d+)\\}/g,(${typed?'_match:string,index:string':'_match,index'})=>String(values[Number(index)]??''))});\n`});}return;}for(const c of n.children||[])scripts(c);};scripts(parsed);
  for(const e of insertions.sort((a,b)=>b.at-a.at))input=input.slice(0,e.at)+e.text+input.slice(e.at);
 }
 writeFileSync(file,input);
}
writeFileSync('seed/website/copy.json',JSON.stringify(copy,null,2)+'\n');console.log({formattedTexts:count});
