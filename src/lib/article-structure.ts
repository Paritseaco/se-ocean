import type {PortableTextBlock} from 'emdash';
const blockText=(block:PortableTextBlock)=>Array.isArray(block.children)?block.children.map(span=>'text'in span?String(span.text):'').join(''):'';
export interface ReadingSection {id:string;title:string;blocks:PortableTextBlock[]}
/** The page already owns H1; preserve the content while normalizing pasted headings. */
export function normalizeBodyHeadings(blocks:PortableTextBlock[]):PortableTextBlock[]{
 let previous=1;
 return blocks.map(block=>{
  if(block._type!=='block'||typeof block.style!=='string'||!/^h[1-6]$/.test(block.style))return block;
  const level=Math.min(Math.max(2,Number(block.style[1])),previous+1);previous=level;
  return block.style===`h${level}`?block:{...block,style:`h${level}`};
 });
}
/** Group native Portable Text without flattening marks, tables or media. */
export function readingSections(blocks:PortableTextBlock[],reserved:string[]=[]):ReadingSection[]{
 const used=new Set(reserved),sections:ReadingSection[]=[];
 for(const block of normalizeBodyHeadings(blocks)){
  if(block._type==='block'&&block.style==='h2'){
   const title=blockText(block),base=title.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu,'-').replace(/^-+|-+$/g,'')||'section';
   let id=base,n=2;while(used.has(id)||used.has(`${id}-heading`))id=`${base}-${n++}`;used.add(id);used.add(`${id}-heading`);
   sections.push({id,title,blocks:[block]});
  }else{if(!sections.length)sections.push({id:'article-introduction',title:'',blocks:[]});sections.at(-1)!.blocks.push(block);}
 }
 return sections;
}
