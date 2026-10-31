/** Published website content, scoped to one render (never shared between requests). */
import type {D1DB} from './booking-service';
import { AsyncLocalStorage } from 'node:async_hooks';
import { getEmDashCollection, type CacheHint, type ImageValue } from 'emdash';
import type librarySeed from '../../seed/website/library.json';
import contentMap from './website-content-map.json';

type ContentContext = { records: Map<string, Record<string, unknown>>; cacheHints: CacheHint[] };
const contextKey = Symbol.for('seocean.website-content.context');
const globals = globalThis as unknown as Record<symbol, AsyncLocalStorage<ContentContext>>;
const context = globals[contextKey] ??= new AsyncLocalStorage<ContentContext>();

export async function loadWebsiteContent(routePattern?:string,db?:D1DB,preferApi=false): Promise<ContentContext> {
 // These bilingual routes render the same components and CMS records.
 // Reuse the existing dependency map instead of querying the whole library for English.
 const contentRoute=routePattern&&['/en','/en/services','/en/start','/en/apply'].includes(routePattern)?routePattern.replace(/^\/en(?=\/|$)/,'')||'/':routePattern;
 const records = new Map<string, Record<string, unknown>>();
 let cacheHint: CacheHint = {};
 const required=contentRoute&&!['/search','/en/search'].includes(contentRoute)?(contentMap as Record<string,string[]>)[contentRoute]:undefined;
 if(db&&!preferApi){
  // EmDash keeps published materialised fields separate from pending revisions.
  // Copy records contain plain bilingual JSON, so no image/byline hydration is needed.
  const filter=required?.length?` AND slug IN (${required.map(()=>'?').join(',')})`:'';
  const result=await db.prepare(`SELECT id,slug,content,updated_at FROM ec_website_content WHERE status='published' AND deleted_at IS NULL${filter}`).bind(...(required||[])).all<{id:string;slug:string;content:string;updated_at:string}>();
  let newest:Date|undefined;
  for(const row of result.results){if(records.has(row.slug))throw new Error('Ambiguous published website content slug');const value=JSON.parse(row.content);if(value&&typeof value==='object')records.set(row.slug,value);const modified=new Date(row.updated_at);if(!Number.isNaN(modified.getTime())&&(!newest||modified>newest))newest=modified;}
  cacheHint={tags:['website_content',...result.results.map(row=>row.id)],...(newest?{lastModified:newest}:{})};
 }else{
  let cursor: string | undefined;
  do{
   const result=await getEmDashCollection('website_content',{status:'published',limit:200,...(required?.length?{where:{slug:required}}:{}),...(cursor?{cursor}:{})});
   if(result.error)throw new Error('Website content could not be loaded from EmDash');
   for(const entry of result.entries){const data=entry.data as {content?:Record<string,unknown>};if(data.content&&typeof data.content==='object')records.set(entry.id,data.content);}
   cacheHint=result.cacheHint;cursor=result.nextCursor;
  }while(cursor);
 }
 if (!records.size) throw new Error('The website content migration has not been applied');
 // XML uses only published route metadata; it has no images or file widgets.
 if(['/sitemap.xml','/llms.txt','/ai.txt','/knowledge.json'].includes(routePattern||''))return {records,cacheHints:[cacheHint]};
 const media=await getEmDashCollection('site_media',{status:'published',limit:100});
 if(media.error)throw new Error('Website media could not be loaded from EmDash');
 const pendingFiles=media.entries.map(entry=>entry.data.file).filter((file):file is NonNullable<typeof file>=>Boolean(file?.id&&!file.url&&!file.src&&!file.meta?.storageKey));
 const fileKeys=new Map<string,string>();
 if(pendingFiles.length&&db){const ids=[...new Set(pendingFiles.map(file=>file.id))];const result=await db.prepare(`SELECT id,storage_key FROM media WHERE id IN (${ids.map(()=>'?').join(',')}) AND status='ready'`).bind(...ids).all<{id:string;storage_key:string}>();for(const row of result.results)fileKeys.set(row.id,row.storage_key);}
 for(const entry of media.entries){
  const data=entry.data as unknown as Record<string,unknown>;
  const file=data.file as {id?:string;meta?:Record<string,unknown>}|undefined;const key=file?.id?fileKeys.get(file.id):undefined;if(file&&key)data.file={...file,meta:{...file.meta,storageKey:key}};
  records.set(`media-${entry.id}`,data);
  if(typeof data.source_path==='string')records.set(`asset:${data.source_path}`,data);
 }
 const resolve=(value:unknown):unknown=>{
  if(typeof value==='string')return assetUrl(value,records);
  if(Array.isArray(value))return value.map(resolve);
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,v])=>[key,resolve(v)]));
  return value;
 };
 for(const [key,record]of records)if(key.startsWith('data-')||key.startsWith('copy-'))records.set(key,resolve(record) as Record<string,unknown>);
 return { records, cacheHints:[cacheHint,media.cacheHint] };
}

export const runWithWebsiteContent = <T>(value: ContentContext, render: () => T): T => context.run(value, render);
export function websiteRecord(id: string): Record<string, unknown> {
 const value = context.getStore()?.records.get(id);
 if (!value) throw new Error(`Missing published website content: ${id}`);
 return value;
}
export function cmsCopy(component: string) {
 const read = (key: string): string => {
  const value = websiteRecord(`copy-${component}`)[key];
  if (typeof value !== 'string') throw new Error(`Missing website text: ${component}.${key}`);
  return resolveWebsiteAsset(value);
 };
 return Object.assign(read, {format:(key:string,values:unknown[])=>read(key).replace(/\{(\d+)\}/g,(_match,index)=>String(values[Number(index)]??''))});
}
export function cmsImage(key:string):ImageValue {
 const value=websiteRecord(`media-${key}`).image;
 if(!value||typeof value!=='object')throw new Error(`Missing website image: ${key}`);
 return value as ImageValue;
}
export function resolveWebsiteAsset(source:string):string {
 return assetUrl(source,context.getStore()?.records);
}
function assetUrl(source:string,records?:Map<string,Record<string,unknown>>):string {
 const relative=source.startsWith('https://seocean.co.th/')?source.slice('https://seocean.co.th'.length):source;
 const record=records?.get(`asset:${relative}`);
 if(!record)return source;
 const value=(record.image||record.file) as {src?:string;url?:string;meta?:{storageKey?:string}}|undefined;
 const key=value?.meta?.storageKey;
 const destination=typeof key==='string'?`/_emdash/api/media/file/${key.split('/').map(encodeURIComponent).join('/')}`:value?.src||value?.url||source;
 return source.startsWith('https://seocean.co.th/')&&destination.startsWith('/')?'https://seocean.co.th'+destination:destination;
}

/** Lazily resolve structured content inside the active request. No code fallback. */
export function cmsData<T = unknown>(dataset: string, key: string, array = false): T {
 const read = () => {
  const value = websiteRecord(`data-${dataset}`)[key];
  if (!value || typeof value !== 'object') throw new Error(`Missing website dataset: ${dataset}.${key}`);
  return value as Record<PropertyKey, unknown>;
 };
 return new Proxy(array ? [] : {}, {
  get(_target, property) { const value = read()[property]; return typeof value === 'function' ? value.bind(read()) : value; },
  has(_target, property) { return property in read(); },
  ownKeys() { return Reflect.ownKeys(read()); },
  getOwnPropertyDescriptor(target, property) {
   if (Array.isArray(target) && property === 'length') return Reflect.getOwnPropertyDescriptor(target, property);
   const descriptor = Reflect.getOwnPropertyDescriptor(read(), property);
   return descriptor ? { ...descriptor, configurable: true } : undefined;
  },
  set() { throw new Error('Website content is read-only during rendering'); },
 }) as T;
}
export type WebsiteLibrary = typeof librarySeed;
