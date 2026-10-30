import catalog from './website-page-index.json';
import {websiteRecord} from './website-content';
import {companyDescription} from '../data/company-positioning';
import type {SiteLang} from './site';
/** Search metadata shares the same CMS fields as the actual page templates. */
export function getWebsitePageIndex(lang:SiteLang){
 return catalog.flatMap(page=>{
  const data=websiteRecord('copy-'+page.component),titleKey=page.title[lang];
  const title=titleKey?data[titleKey]:undefined;
  if(typeof title!=='string')return [];
  const key=page.description[lang],description=key?data[key]:companyDescription[lang].summary;
  return [{id:page.component,title,description:typeof description==='string'?description:companyDescription[lang].summary,href:lang==='en'?(page.path==='/'?'/en':'/en'+page.path):page.path}];
 });
}
