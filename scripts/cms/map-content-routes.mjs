import{readFileSync,writeFileSync,readdirSync,existsSync}from'node:fs';import path from'node:path';import ts from'typescript';
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const cache=new Map();
function dependencies(file,seen=new Set()){
 if(seen.has(file))return new Set();seen.add(file);if(cache.has(file))return new Set(cache.get(file));
 const source=readFileSync(file,'utf8'),code=file.endsWith('.astro')?source.split('---')[1]||'':source,sf=ts.createSourceFile(file,code,ts.ScriptTarget.Latest,true),keys=new Set();
 const visit=n=>{if(ts.isCallExpression(n)&&ts.isIdentifier(n.expression)&&['cmsCopy','cmsData'].includes(n.expression.text)&&ts.isStringLiteral(n.arguments[0]))keys.add(`${n.expression.text==='cmsCopy'?'copy':'data'}-${n.arguments[0].text}`);ts.forEachChild(n,visit);};visit(sf);
 for(const n of sf.statements)if((ts.isImportDeclaration(n)||ts.isExportDeclaration(n))&&n.moduleSpecifier&&ts.isStringLiteral(n.moduleSpecifier)&&n.moduleSpecifier.text.startsWith('.')&&!n.importClause?.isTypeOnly){const base=path.resolve(path.dirname(file),n.moduleSpecifier.text);const candidate=[base,base+'.ts',base+'.astro',path.join(base,'index.ts')].find(f=>existsSync(f)&&/\.(?:astro|ts)$/.test(f));if(candidate)for(const key of dependencies(candidate,new Set(seen)))keys.add(key);}
 cache.set(file,[...keys]);return keys;
}
const map={};for(const file of walk('src/pages').filter(f=>f.endsWith('.astro')&&!f.includes('/en/'))){const route='/'+path.relative('src/pages',file).replace(/(?:\/index|^index)?\.astro$/,'').replace(/\/$/,'');map[route||'/']=[...dependencies(path.resolve(file))].sort();}
for(const route of ['/llms.txt','/ai.txt','/sitemap.xml'])map[route]=[...dependencies(path.resolve(`src/pages/${route.slice(1)}.ts`))].sort();
writeFileSync('src/lib/website-content-map.json',JSON.stringify(map,null,2)+'\n');console.log({mappedPagePatterns:Object.keys(map).length,homeSources:map['/'].length});
