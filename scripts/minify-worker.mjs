/** Compact emitted server modules while preserving public exports and function names. */
import {transform} from 'esbuild';
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(dir+'/'+entry.name):[dir+'/'+entry.name]);
let before=0,after=0,count=0;
for(const file of walk('dist/server').filter(file=>/\.(?:mjs|js)$/.test(file))){
 const source=readFileSync(file,'utf8');
 const result=await transform(source,{format:'esm',target:'es2022',charset:'utf8',minifyWhitespace:true,minifySyntax:true,minifyIdentifiers:true,keepNames:true,legalComments:'eof'});
 before+=Buffer.byteLength(source);after+=Buffer.byteLength(result.code);count++;
 writeFileSync(file,result.code);
}
console.log(JSON.stringify({serverModules:count,beforeBytes:before,afterBytes:after,reductionPercent:Math.round((1-after/before)*100)}));
