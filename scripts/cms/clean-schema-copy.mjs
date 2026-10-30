import{readFileSync,writeFileSync,readdirSync}from'node:fs';import ts from'typescript';import path from'node:path';
const copy=JSON.parse(readFileSync('seed/website/copy.json'));const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);let restored=0;
for(const file of walk('src').filter(f=>f.endsWith('.astro'))){let source=readFileSync(file,'utf8'),record=/cmsCopy\("([^"]+)"\)/.exec(source)?.[1];if(!record)continue;const code=source.split('---')[1],base=source.indexOf(code),sf=ts.createSourceFile(file+'.ts',code,ts.ScriptTarget.Latest,true),edits=[];
 const visit=n=>{if(ts.isPropertyAssignment(n)&&['@type','@context','@id'].includes(n.name.getText(sf).replace(/['"]/g,''))&&ts.isCallExpression(n.initializer)&&n.initializer.expression.getText(sf)==='__cms'&&ts.isStringLiteral(n.initializer.arguments[0])){const key=n.initializer.arguments[0].text;edits.push({start:base+n.initializer.getStart(sf),end:base+n.initializer.end,text:JSON.stringify(copy[record][key])});restored++;return;}ts.forEachChild(n,visit);};visit(sf);for(const e of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,e.start)+e.text+source.slice(e.end);
 if(edits.length)writeFileSync(file,source);
 for(const key of Object.keys(copy[record]))if(!source.includes(JSON.stringify(key)))delete copy[record][key];
}
writeFileSync('seed/website/copy.json',JSON.stringify(copy,null,2)+'\n');console.log({schemaConstantsRestored:restored});
