import {articlePath,languageFromPath,unprefixedPath} from './locale-paths';
import { CANONICAL_ROUTES } from './route-registry';
import { legacyArticlePaths as articles } from './legacy-article-paths';
import { getInquiryDb } from './inquiry-service';
export const JOURNEY_EVENTS = new Set(['page_viewed','problem_recognition','service_path_viewed','founder_view','thinking_view','case_view','linkedin_click','youtube_click','paritsea_click','primary_cta_click','contact_start','contact_submit','booking_view']);
const paths = new Set([...CANONICAL_ROUTES.flatMap(r=>[r.path,r.thPath]), ...articles.map(a=>articlePath(a)),...['trust-under-constraints','agensea','search-growth-systems'].flatMap(s=>[`/case-studies/${s}`,`/en/case-studies/${s}`])]);
export const publicPath=(value:unknown)=>typeof value==='string'&&paths.has(value)?value:undefined;
const token=(v:unknown)=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v)?v:null;
export function cleanJourney(value:unknown) {
 if(!value||typeof value!=='object')return null;
 const v=value as Record<string,unknown>;
 return {landing:publicPath(v.landing)||'/',referrer:typeof v.referrer==='string'&&/^[a-zA-Z0-9.-]{1,120}$/.test(v.referrer)?v.referrer:null,source:token(v.source),medium:token(v.medium),campaign:token(v.campaign)};
}
export async function saveJourneyEvent(locals:unknown,value:Record<string,unknown>,inquiryRef?:string) {
 const db=getInquiryDb(locals);if(!db)return false;
 const event=String(value.event);let path=publicPath(value.path);
 if(!path&&typeof value.path==='string'&&value.path.startsWith('/')&&!/[?#]/.test(value.path)&&value.path.length<240){const lang=languageFromPath(value.path),route=unprefixedPath(value.path);const page=await db.prepare("SELECT id FROM ec_site_pages WHERE (route_path=? OR ((route_path IS NULL OR route_path='') AND slug=?)) AND language=? AND status='published' AND deleted_at IS NULL LIMIT 1").bind(route,route.slice(1),lang).first();if(page)path=value.path;}
 if(!JOURNEY_EVENTS.has(event)||!path)return false;
 const j=cleanJourney(value.journey);
 await db.prepare(`CREATE TABLE IF NOT EXISTS website_journey_events (id TEXT PRIMARY KEY,event TEXT NOT NULL,path TEXT NOT NULL,language TEXT NOT NULL,landing TEXT,referrer TEXT,source TEXT,medium TEXT,campaign TEXT,inquiry_ref TEXT,created_at TEXT NOT NULL)`).run();
 await db.prepare(`CREATE INDEX IF NOT EXISTS website_journey_created ON website_journey_events(created_at)`).run();
 await db.prepare(`INSERT INTO website_journey_events (id,event,path,language,landing,referrer,source,medium,campaign,inquiry_ref,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)`).bind(crypto.randomUUID(),event,path,languageFromPath(path),j?.landing||null,j?.referrer||null,j?.source||null,j?.medium||null,j?.campaign||null,inquiryRef||null,new Date().toISOString()).run();
 return true;
}
