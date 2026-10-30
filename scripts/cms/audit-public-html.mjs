/** Inspect server-rendered semantics using the URLs actually published in the sitemap. */
import{parse}from'parse5';import{mkdirSync,writeFileSync}from'node:fs';
const base=process.env.SITE_BASE||'http://127.0.0.1:4182',out=process.env.QA_OUTPUT||'output/seocean-ui-2026-10-26';mkdirSync(out,{recursive:true});
const sitemap=await(await fetch(base+'/sitemap.xml')).text();
const paths=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const text=node=>node.nodeName==='#text'?node.value:(node.childNodes||[]).map(text).join('');
const report=[];let index=0;
async function inspect(path){
 const res=await fetch(base+path),html=await res.text(),tree=parse(html);const found={path,status:res.status,title:'',main:0,h1:[],headings:[],skips:[],imagesWithoutAlt:0,unnamedLinks:0,placeholderLinks:0,unlabelledSections:0,duplicateIds:[],invalidLabelledBy:[]},ids=new Set(),refs=[];let previous=0;
 function walk(n,main=false){const attrs=Object.fromEntries((n.attrs||[]).map(a=>[a.name,a.value])),tag=n.tagName,inside=main||tag==='main';
  if(tag==='title')found.title=text(n);if(tag==='main')found.main++;
  if(attrs.id){if(ids.has(attrs.id))found.duplicateIds.push(attrs.id);ids.add(attrs.id);}
  if(attrs['aria-labelledby'])refs.push(...attrs['aria-labelledby'].split(/\s+/));
  if(inside&&/^h[1-6]$/.test(tag||'')){const level=Number(tag[1]),label=text(n).trim();found.headings.push({level,label});if(level===1)found.h1.push(label);if(previous&&level>previous+1)found.skips.push({from:previous,to:level,label});previous=level;}
  if(inside&&tag==='section'&&!attrs['aria-labelledby']&&!attrs['aria-label'])found.unlabelledSections++;
  if(tag==='img'&&!('alt'in attrs))found.imagesWithoutAlt++;
  if(tag==='a'&&!('hidden'in attrs)&&(!attrs.href||attrs.href==='#'))found.placeholderLinks++;
  if(tag==='a'&&!text(n).trim()&&!attrs['aria-label']&&!(n.childNodes||[]).some(c=>c.tagName==='img'&&c.attrs?.some(a=>a.name==='alt'&&a.value)))found.unnamedLinks++;
  (n.childNodes||[]).forEach(c=>walk(c,inside));
 }
 walk(tree);found.invalidLabelledBy=refs.filter(id=>!ids.has(id));return found;
}
await Promise.all(Array.from({length:4},async()=>{while(index<paths.length){const path=paths[index++];try{report.push(await inspect(path));}catch(error){report.push({path,error:error.message});}}}));
report.sort((a,b)=>a.path.localeCompare(b.path));
writeFileSync(`${out}/semantic-audit.json`,JSON.stringify(report,null,2));
const errors=report.filter(p=>p.error||p.status!==200||p.main!==1||p.h1.length!==1||p.skips.length||p.imagesWithoutAlt||p.unnamedLinks||p.placeholderLinks||p.duplicateIds.length||p.invalidLabelledBy.length);
console.log(JSON.stringify({base,pages:report.length,issues:errors},null,2));
if(errors.length)process.exitCode=1;
