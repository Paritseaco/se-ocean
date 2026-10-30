import type {UnifiedArticle} from './articles';
import type {ContentLanguage} from './locale-paths';
export type CatalogArticle = UnifiedArticle & {availableLanguages: ContentLanguage[]};
/** A language surface contains only its authored editions; never substitute another language. */
export function articleCatalog(articles: UnifiedArticle[], preferred: ContentLanguage): CatalogArticle[] {
 return articles.filter(a=>a.language===preferred).map(a=>({
  ...a,
  availableLanguages:[...new Set([a.language,...articles.filter(other=>other.language!==a.language&&(a.translationSlug===other.slug||other.translationSlug===a.slug)).map(other=>other.language)])].sort() as ContentLanguage[],
 })).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
}
