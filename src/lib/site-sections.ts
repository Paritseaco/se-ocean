import {getSection,type PortableTextBlock} from 'emdash';
/** Native Sections are the published source for these live shared areas. */
export async function siteSection(slug:string){
 const section=await getSection(slug);
 if(!section?.content.length)throw new Error(`Missing CMS Section: ${slug}`);
 return section;
}
export const blockText=(block:PortableTextBlock)=>Array.isArray(block.children)?block.children.map(span=>'text'in span?String(span.text):'').join(''):'';
export function sectionGroups(content:PortableTextBlock[],style='h3'){
 const groups:Array<{heading:string;blocks:PortableTextBlock[]}>=[];
 for(const block of content){if(block._type==='block'&&block.style===style)groups.push({heading:blockText(block),blocks:[]});else if(groups.length)groups.at(-1)!.blocks.push(block);}
 return groups;
}
