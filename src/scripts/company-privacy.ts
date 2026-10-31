import {EXCLUDED_MEASUREMENT_QUERY_KEYS} from '../lib/company-measurement';
import campaigns from '../data/company-campaigns.json';
/** One consent-gated event path: first-party aggregate events + verified GA4. */
const root=document.querySelector<HTMLElement>('[data-privacy-controls]');
if(root){
 const measurementId='G-8QT728RB52', pagePath=root.dataset.pagePath||'/other';
 const query=new URLSearchParams(location.search);
 const campaign=campaigns.find(c=>[['utm_source',c.source],['utm_medium',c.medium],['utm_campaign',c.campaign]].every(([key,value])=>query.getAll(key).length===1&&query.get(key)===value));
 const win=window as Window & {dataLayer?:unknown[]};
 const disable=(value:boolean)=>{(window as unknown as Record<string,unknown>)[`ga-disable-${measurementId}`]=value;};
 // The existing Google tag also contains an older destination. Never deliver to it.
 (window as unknown as Record<string,unknown>)['ga-disable-G-8BLSHM85PZ']=true;
 disable(true);
 let vendorRunning=false;
 function command(..._args:unknown[]){(win.dataLayer??=[]).push(arguments);}
 const safeReferrer=()=>{try{const u=new URL(document.referrer);if(u.protocol==='https:'&&['www.google.com','www.google.co.th','www.bing.com','www.linkedin.com','linkedin.com','chatgpt.com','www.perplexity.ai'].includes(u.hostname))return u.origin+'/';}catch{}return '';};
 const startVendor=()=>{if(vendorRunning)return;vendorRunning=true;disable(false);command('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});command('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});command('set','ads_data_redaction',true);command('set','url_passthrough',false);command('js',new Date());command('config',measurementId,{send_page_view:false,cookie_expires:5184000,cookie_update:false,allow_google_signals:false,allow_ad_personalization_signals:false,allow_enhanced_conversions:false,linker:{domains:[],accept_incoming:false},page_location:location.origin+pagePath,page_referrer:safeReferrer(),page_title:'SE Ocean',...(campaign?{campaign_source:campaign.source,campaign_medium:campaign.medium,campaign_name:campaign.campaign}:{})});const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;document.head.appendChild(script);};
 const key='seocean-privacy-v1', banner=root.querySelector<HTMLElement>('[data-privacy-banner]')!, dialog=root.querySelector<HTMLDialogElement>('dialog')!, checkbox=root.querySelector<HTMLInputElement>('[data-privacy-analytics]')!;
 const blocked=navigator.doNotTrack==='1'||Boolean((navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl);
 const production=location.protocol==='https:'&&location.hostname==='seocean.co.th'&&!/^\/(?:en\/)?(?:_emdash|admin|api)(?:\/|$)/.test(location.pathname)&&root.dataset.measurementDisabled!=='true'&&!EXCLUDED_MEASUREMENT_QUERY_KEYS.some(k=>new URLSearchParams(location.search).has(k));
 type Consent={version:1;analytics:boolean;marketing:false;updatedAt:string};
 const read=():Consent|null=>{try{const c=JSON.parse(localStorage.getItem(key)||'null');return c?.version===1&&typeof c.analytics==='boolean'&&c.marketing===false?c:null;}catch{return null;}};
 let consent=read(),opener:HTMLElement|null=null,started=false;
 const sent=new Set<string>();
 const clear=()=>{for(const name of document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>/^(_ga(?:_.+)?|_gid|_gat(?:_.+)?|_fbp|_fbc)$/.test(n)))for(const domain of ['', '; domain=seocean.co.th','; domain=.seocean.co.th'])document.cookie=`${name}=; Max-Age=0; path=/${domain}; SameSite=Lax`;for(const k of ['se_ocean_journey','se_ocean_utm_source','se_ocean_utm_medium','se_ocean_utm_campaign'])try{sessionStorage.removeItem(k);}catch{}};
 const serviceIds=['strategy','new-work','operating-design','systems'];
 const track=(event:string,params:Record<string,string>={},once?:string)=>{
  if(!production||blocked||!consent?.analytics)return;
  if(once&&sent.has(once))return;if(once)sent.add(once);
  const payload={event,path:pagePath,language:document.documentElement.lang==='th'?'th':'en',analytics_consent:true,parameters:{campaign_id:campaign?.id||null,service_id:null,case_slug:null,document_language:null,channel:null,placement:null,...params}};
  command('event',event,{send_to:measurementId,page_location:location.origin+pagePath,page_referrer:safeReferrer(),page_title:'SE Ocean',locale:payload.language,page_type:pagePath.replace(/^\/en(?=\/|$)/,'').split('/')[1]||'home',...payload.parameters});
  // No query, hash, free text or pre-consent event queue.
  fetch('/api/journey-events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true}).catch(()=>{});
 };
 const start=()=>{if(started||!production||blocked||!consent?.analytics)return;startVendor();started=true;track('page_view',{},'page');if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){const id=entry.target.parentElement?.id;if(entry.isIntersecting&&id&&serviceIds.includes(id))track('service_view',{service_id:id},`service:${id}`);}},{threshold:.25});document.querySelectorAll('#project-scopes article[id] > header').forEach(header=>observer.observe(header));}const match=location.pathname.match(/^\/(?:en\/)?case-studies\/([a-z0-9-]+)$/);if(match)track('case_study_view',{case_slug:match[1]},'case');if(/^\/(?:en\/)?services\//.test(location.pathname))track('service_view',{},'service-page');};
 const close=()=>{dialog.close();opener?.focus();};
 const save=(analytics:boolean)=>{consent={version:1,analytics:analytics&&!blocked,marketing:false,updatedAt:new Date().toISOString()};try{localStorage.setItem(key,JSON.stringify(consent));}catch{consent=null;return;}if(!consent.analytics){disable(true);clear();}banner.hidden=true;if(dialog.open)close();if(consent.analytics)start();else if(vendorRunning)location.reload();};
 if(!consent)banner.hidden=false;
 root.querySelectorAll<HTMLButtonElement>('[data-privacy-open]').forEach(b=>b.addEventListener('click',()=>{opener=b;checkbox.checked=Boolean(consent?.analytics)&&!blocked;checkbox.disabled=blocked;dialog.showModal();}));
 root.querySelectorAll('[data-privacy-reject]').forEach(b=>b.addEventListener('click',()=>save(false)));
 root.querySelector('[data-privacy-accept]')?.addEventListener('click',()=>save(true));root.querySelector('[data-privacy-save]')?.addEventListener('click',()=>save(checkbox.checked));root.querySelector('[data-privacy-close]')?.addEventListener('click',close);dialog.addEventListener('cancel',()=>opener?.focus());
 window.addEventListener('storage',e=>{if(e.key!==key)return;consent=read();banner.hidden=Boolean(consent);if(consent?.analytics)start();else{disable(true);clear();if(vendorRunning)location.reload();}});
 document.addEventListener('click',e=>{const a=(e.target as Element).closest<HTMLAnchorElement>('a[href]');if(!a)return;const u=new URL(a.href,location.href);const id=u.hash.slice(1);if(u.origin===location.origin&&/^\/(?:en\/)?services$/.test(u.pathname)&&serviceIds.includes(id))track('service_view',{service_id:id},`service:${id}`);if(/company-profile-(th|en)\.pdf$/.test(u.pathname))track('company_profile_download',{document_language:u.pathname.includes('-th.pdf')?'th':'en',placement:a.closest('header,nav')?'navigation':'content'});if(u.protocol==='mailto:')track('contact_click',{channel:'email',placement:'content'});else if(u.origin===location.origin&&/^\/(?:en\/)?start$/.test(u.pathname))track('contact_click',{channel:'form',placement:'content'});});
 const observe=()=>{if(!consent?.analytics)return;const id=location.hash.slice(1);if(/^\/(?:en\/)?services$/.test(location.pathname)&&serviceIds.includes(id))track('service_view',{service_id:id},`service:${id}`);};
 window.addEventListener('hashchange',observe);
 document.addEventListener('se-ocean:contact-submit',()=>track('generate_lead',{},'lead'));
 // References to old analytics storage are removed, never replayed.
 for(const k of ['se_ocean_journey','se_ocean_utm_source','se_ocean_utm_medium','se_ocean_utm_campaign'])try{sessionStorage.removeItem(k);}catch{}
 if(!consent?.analytics)clear();start();observe();
}
