import {cleanThaiArticleSlug} from './locale-paths';
import {getEmDashCollection,getEmDashEntry,getTaxonomyTermsWithCacheHint,type CacheHint,type ImageValue,type PortableTextBlock,type TaxonomyTerm} from 'emdash';
import type {Article} from '../data/articles';
import type {SiteLang} from './site';

export type UnifiedArticle=Article&{source:'cms';cmsId?:string;language:SiteLang;translationSlug?:string;richBody?:PortableTextBlock[];coverImage?:ImageValue;seo?:unknown;categories:TaxonomyTerm[];tags:TaxonomyTerm[]};
export interface ArticleCollectionResult{articles:UnifiedArticle[];cacheHint:CacheHint}
const iso=(value:unknown)=>value instanceof Date?value.toISOString():typeof value==='string'?value:undefined;
const lines=(value:unknown)=>typeof value==='string'?value.split('\n').map(line=>line.replace(/^[-*•]\s*/,'').trim()).filter(Boolean):[];
const links=(value:unknown):Array<{label:string;href:string}>=>Array.isArray(value)?value.filter(item=>item&&typeof item.label==='string'&&typeof item.href==='string'):[];
export function mediaUrl(image:ImageValue|undefined):string|undefined{
 if(image?.src)return image.src;
 const key=image?.meta?.storageKey;
 return typeof key==='string'&&key?`/_emdash/api/media/file/${key.split('/').map(encodeURIComponent).join('/')}`:image?.previewUrl;
}
function adaptArticle(entry:{id:string;data:unknown},preview=false):UnifiedArticle|null{
 const data=entry.data as Record<string,any>;
   if(data.visibility==='private'||!data.title||!data.description)return null;
   const publishedAt=iso(data.publishedAt)||iso(data.published_at)||(preview?iso(data.createdAt):undefined);if(!publishedAt)return null;
   const language:SiteLang=data.language==='th'?'th':'en';
   return {categories:data.terms?.category||[],tags:data.terms?.tag||[],slug:language==='th'?cleanThaiArticleSlug(data.slug||entry.id):data.slug||entry.id,cmsId:data.id,title:data.title,seoTitle:data.seo?.title||data.seo_title||data.title,description:data.seo?.description||data.description,excerpt:data.excerpt||data.description,kicker:data.kicker||'',publishedAt,updatedAt:iso(data.updatedAt)||iso(data.authored_updated_at)||publishedAt,readingTime:data.reading_time||'',targetKeyword:data.target_keyword||'',secondaryKeywords:lines(data.secondary_keywords),image:mediaUrl(data.cover_image)||data.image||'/og-company.png',imageAlt:data.cover_image?.alt||data.image_alt||data.title,coverImage:data.cover_image||undefined,richBody:Array.isArray(data.rich_body)&&data.rich_body.length?data.rich_body:undefined,summary:lines(data.summary),sections:data.body?[{heading:data.title,paragraphs:String(data.body).split(/\n{2,}/).filter(Boolean)}]:[],faqs:Array.isArray(data.faqs)?data.faqs.filter(f=>f&&typeof f.question==='string'&&typeof f.answer==='string'):[],relatedLinks:links(data.related_links),sources:links(data.sources),seo:data.seo,source:'cms',language,translationSlug:data.translation_slug?(language==='en'?cleanThaiArticleSlug(data.translation_slug):data.translation_slug):undefined};
}
export async function getAllArticles(lang?:SiteLang):Promise<ArticleCollectionResult>{
 const taxonomyHints=await Promise.all(['category','tag'].map(name=>getTaxonomyTermsWithCacheHint(name,{includeCounts:false})));
 const articles:UnifiedArticle[]=[];let cursor:string|undefined,cacheHint:CacheHint={};
 do{
  const result=await getEmDashCollection('articles',{status:'published',limit:100,orderBy:{published_at:'desc'},...(cursor?{cursor}:{}),...(lang?{where:{language:lang}}:{})});
  if(result.error)throw new Error('Articles could not be loaded from EmDash');
  cacheHint=result.cacheHint;cursor=result.nextCursor;
  for(const entry of result.entries){
   const article=adaptArticle(entry);if(article)articles.push(article);
  }
 }while(cursor);
 return {articles:articles.sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)),cacheHint:{...cacheHint,tags:[...(cacheHint.tags||[]),...taxonomyHints.flatMap(result=>result.cacheHint.tags||[])]}};
}
export async function getArticleBySlug(slug:string,lang:SiteLang){
 const result=await getAllArticles(),same=result.articles.filter(a=>a.language===lang);
 const published=same.find(a=>a.slug===slug);
 const detail=await getEmDashEntry('articles',published?.cmsId||slug,{locale:lang});if(detail.error)throw detail.error;
 let article=detail.entry?adaptArticle(detail.entry,detail.isPreview):null;if(article?.language!==lang)article=null;
 if(article?.translationSlug&&!result.articles.some(a=>a.language!==lang&&a.slug===article?.translationSlug))article={...article,translationSlug:undefined};
 return{article,articles:same,cacheHint:{...result.cacheHint,tags:[...(result.cacheHint.tags||[]),...(detail.cacheHint.tags||[])]}};
}
