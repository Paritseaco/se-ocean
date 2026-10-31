export const EXCLUDED_MEASUREMENT_QUERY_KEYS=['preview','_preview','_edit','measurement_test','no_tracking'] as const;
export const COMPANY_EVENTS=new Set(['page_view','service_view','case_study_view','company_profile_download','contact_click','generate_lead']);
const serviceIds=new Set(['strategy','new-work','operating-design','systems']);
export function cleanCompanyEvent(value:unknown){
 if(!value||typeof value!=='object'||Array.isArray(value))return null;
 const v=value as Record<string,unknown>;
 if(v.analytics_consent!==true||!COMPANY_EVENTS.has(String(v.event)))return null;
 if(typeof v.path!=='string'||!/^\/(?:en(?:\/|$))?(?:[a-z0-9-]+\/?)*$/.test(v.path)||/^\/(?:en\/)?(?:api|_emdash|admin|booking)(?:\/|$)/.test(v.path)||v.path.length>200)return null;
 const p=v.parameters&&typeof v.parameters==='object'?v.parameters as Record<string,unknown>:{};
 const parameters:Record<string,string>={};
 if(p.campaign_id==='company-profile-2026')parameters.campaign_id='company-profile-2026';
 if(serviceIds.has(String(p.service_id)))parameters.service_id=String(p.service_id);
 if(typeof p.case_slug==='string'&&['trust-under-constraints','agensea','search-growth-systems'].includes(p.case_slug))parameters.case_slug=p.case_slug;
 if(['th','en'].includes(String(p.document_language)))parameters.document_language=String(p.document_language);
 if(['email','form'].includes(String(p.channel)))parameters.channel=String(p.channel);
 if(['navigation','content'].includes(String(p.placement)))parameters.placement=String(p.placement);
 return {event:String(v.event),path:v.path,language:v.path==='/en'||v.path.startsWith('/en/')?'en':'th',parameters};
}
export function measurementRequestAllowed(request:Request){
 const u=new URL(request.url);const excluded=(url:URL)=>EXCLUDED_MEASUREMENT_QUERY_KEYS.some(k=>url.searchParams.has(k));
 if(u.origin!=='https://seocean.co.th'||request.headers.get('origin')!==u.origin||request.headers.get('dnt')==='1'||request.headers.get('sec-gpc')==='1'||excluded(u)||/(?:^|;\s*)emdash-edit-mode=true(?:;|$)/.test(request.headers.get('cookie')||''))return false;
 const ref=request.headers.get('referer');if(ref){try{const source=new URL(ref);if(source.origin!==u.origin||excluded(source))return false;}catch{return false;}}
 return true;
}
