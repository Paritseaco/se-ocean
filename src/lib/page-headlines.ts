import {cmsData,type WebsiteLibrary} from './website-content';
/** Edited display headings; formal service names and SEO records stay at their source. */
const thaiPageHeadlines: Record<string,string> = cmsData<Record<string,string>>("page-headlines","thaiPageHeadlines",false);
const thaiSectionHeadlines: Record<string,string> = cmsData<Record<string,string>>("page-headlines","thaiSectionHeadlines",false);
export const editedPageHeadline=(pathname:string)=>thaiPageHeadlines[pathname.replace(/\/$/,'') || '/'];
export const editedSectionHeadline=(heading:string)=>thaiSectionHeadlines[heading.trim().replace(/\s+/g,' ')];
