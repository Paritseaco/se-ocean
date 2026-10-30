/** Reproducible source assets; this does not overwrite a live CMS. */
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const save=(p,v)=>writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const plan=read('seed/website/article-editorial.json');
const assets=read('seed/website/editorial-covers.json');
const newAlt={
 'recurring-problems-loop':{th:'ภาพประกอบแนวคิด: ทางเดินวนรอบที่กลับมาติดขัด ณ จุดเดิม แม้มีทางออกอยู่ข้าง ๆ',en:'Conceptual illustration of a circular work path returning to the same obstruction beside a disconnected exit'},
 'structural-coherence':{th:'ภาพประกอบแนวคิด: ชั้นโครงสร้างกับเสารองรับและจุดเชื่อมที่ต้องสอดคล้องกัน',en:'Conceptual illustration of architectural slabs, supporting columns, and joints that must align'},
 'decision-path-map':{th:'ภาพประกอบแนวคิด: เส้นทางงานผ่านหลายจุดตัดสินใจ เทียบกับเส้นทางที่มีจุดตัดสินใจชัดเจน',en:'Conceptual illustration comparing work routes through multiple decision gates with a clear decision path'},
 'ai-work-redesign':{th:'ภาพประกอบแนวคิด: การจัดส่วนประกอบของงานใหม่รอบเครื่องมือ AI โดยยังมีจุดตัดสินใจของมนุษย์',en:'Conceptual illustration of work modules rearranged around an AI tool while retaining a human decision point'},
 'ai-human-review':{th:'ภาพประกอบแนวคิด: จุดตรวจผลลัพธ์ก่อนส่งต่องาน และช่องทางแยกสำหรับกรณีที่ต้องพิจารณาเพิ่มเติม',en:'Conceptual illustration of a review gate before outputs continue and a separate route for exceptions'},
 'software-reveals-structure':{th:'ภาพประกอบแนวคิด: แผ่นกระจกโปร่งใสเผยรอยต่อของระบบงานที่เคยถูกบังไว้',en:'Conceptual illustration of transparent glass revealing previously concealed workflow connections'},
 'automation-readiness':{th:'ภาพประกอบแนวคิด: ชุดเฟืองที่ยังเว้นส่วนเชื่อมไว้เพื่อตรวจความพร้อมก่อนเริ่มระบบอัตโนมัติ',en:'Conceptual illustration of gears with a connection left open for a readiness check before automation'}
};
const covers=[];
for(const file of new Set(plan.articles.map(a=>a.cover))){
 const existing=assets.find(a=>a.file===file);
 const metadata=await sharp(`public/editorial/${file}.webp`).metadata();
 covers.push({file,width:metadata.width,height:metadata.height,articles:plan.articles.filter(a=>a.cover===file).map(({slug,language})=>({slug,language})),alt:newAlt[file]||existing.alt});
}
save('seed/website/editorial-covers.json',covers);
const seed=read('seed/seed.json'),library=read('seed/website/library.json');
const replacements=new Map();
for(const p of plan.articles){
 const row=seed.content.articles.find(a=>a.slug===p.slug&&a.data.language===p.language);
 const source=library.articles.articles.find(a=>a.slug===p.slug&&(a.language||'th')===p.language);
 if(!row||!source)throw Error(`Missing source ${p.language}/${p.slug}`);
 replacements.set(row.data.title,p.title);replacements.set(source.title,p.title);
 const alt=covers.find(a=>a.file===p.cover).alt[p.language];
 Object.assign(row.data,{title:p.title,seo_title:p.seoTitle,target_keyword:p.keyword,image:`/editorial/${p.cover}.webp`,image_alt:alt,cover_image:{src:`/editorial/${p.cover}.webp`,alt,width:1536,height:1024,caption:p.language==='th'?'ภาพประกอบแนวคิด สร้างด้วย AI':'Conceptual illustration · AI generated'}});
 Object.assign(source,{title:p.title,seoTitle:p.seoTitle,targetKeyword:p.keyword,image:`/editorial/${p.cover}.webp`,imageAlt:alt});
}
// Exact title references only; do not rewrite article prose or partial phrases.
const replace=v=>typeof v==='string'?(replacements.get(v)||v):Array.isArray(v)?v.map(replace):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,replace(x)])):v;
save('seed/seed.json',replace(seed));save('seed/website/library.json',replace(library));
const media=read('seed/website/media.json');
for(const file of Object.keys(newAlt)){
 const sourcePath=`/editorial/${file}.webp`,bytes=readFileSync(`public${sourcePath}`),hash=createHash('sha256').update(bytes).digest('hex');
 const asset={file:`public${sourcePath}`,sourcePath,slug:`editorial-${file}`,filename:`${file}.webp`,storageKey:`website/editorial/${hash.slice(0,20)}-${file}.webp`,contentHash:hash,size:bytes.length,mimeType:'image/webp',width:1536,height:1024};
 const index=media.findIndex(m=>m.sourcePath===sourcePath);if(index>=0)media[index]=asset;else media.push(asset);
}
save('seed/website/media.json',media);
console.log({articleEditions:plan.articles.length,logicalStoryCovers:covers.length,totalAssets:media.length});
