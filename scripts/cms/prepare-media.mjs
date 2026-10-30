import{readFileSync,writeFileSync,readdirSync}from'node:fs';import path from'node:path';import{createHash}from'node:crypto';import sharp from'sharp';
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const files=[...walk('seed/website/files'),...walk('public').filter(f=>/\.(?:png|jpe?g|webp|svg|pdf)$/.test(f)), 'src/assets/founder/parit-ritchai-original.jpg','src/assets/evidence/chili-evidence-social.png'];
const manifest=[];
for(const file of files){const body=readFileSync(file),extension=path.extname(file),hash=createHash('sha256').update(body).digest('hex');if(extension==='.svg'&&/<script|<foreignObject|javascript:/i.test(body.toString()))throw Error(`Unexpected active SVG: ${file}`);
 const sourcePath=file.startsWith('public/')?'/'+file.slice(7):file.startsWith('seed/website/files/')?'/downloads/'+path.basename(file):file.includes('chili-evidence-social')?'/evidence/chili-evidence-social.png':'/founder/parit-ritchai-original.jpg';const slug=file.includes('parit-ritchai-original')?'founder-portrait':file.includes('chili-evidence-social')?'case-evidence-social':'asset-'+createHash('sha256').update(sourcePath).digest('hex').slice(0,16);
 let dimensions={};if(extension!=='.pdf'){const m=await sharp(body).metadata();dimensions={width:m.width,height:m.height};}
 manifest.push({file,sourcePath,slug,filename:path.basename(file),storageKey:`website/2026-10-26/${hash.slice(0,20)}-${path.basename(file)}`,contentHash:hash,size:body.byteLength,mimeType:({'.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.pdf':'application/pdf'})[extension],...dimensions});
}
writeFileSync('seed/website/media.json',JSON.stringify(manifest,null,2)+'\n');console.log({mediaFiles:manifest.length,totalBytes:manifest.reduce((n,f)=>n+f.size,0)});
