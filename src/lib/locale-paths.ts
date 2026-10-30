/** Public URLs: Thai is unprefixed; English is explicitly /en. */
export type ContentLanguage = 'th' | 'en';
export const languagePrefix = (lang: ContentLanguage) => lang === 'en' ? '/en' : '';
export const languageFromPath = (path: string): ContentLanguage => /^\/en(?:\/|$)/.test(path) ? 'en' : 'th';
export const unprefixedPath = (path: string) => path.replace(/^\/(?:en|th)(?=\/|$)/, '') || '/';
export function localizedPath(lang: ContentLanguage, path: string) {
 const bare = unprefixedPath(path.startsWith('/') ? path : '/' + path);
 return languagePrefix(lang) + (bare === '/' ? '' : bare) || '/';
}
export const cleanThaiArticleSlug = (slug: string) => slug.replace(/-th$/, '');
export const articlePath = (article: {language: ContentLanguage; slug: string}) => `${languagePrefix(article.language)}/blog/${article.language === 'th' ? cleanThaiArticleSlug(article.slug) : article.slug}`;

/** Known historical taxonomy aliases only; custom terms remain untouched. */
export const taxonomyAliases: Record<string, Record<string, string>> = {
 category: Object.fromEntries(['strategy','new-work','operating-design','systems'].map(slug => [slug+'-th',slug])),
 tag: Object.fromEntries(['problem-framing','decision-making','organization-design','ai-at-work','workflow-design'].map(slug => [slug+'-th',slug])),
};
export const canonicalTermSlug = (name: string, slug: string) => taxonomyAliases[name]?.[slug] || slug;

const siteRoutes = new Set(['about','advisory','apply','approach','authority','automation','blog','booking','case-studies','commercial-terms','contact','decision-gates','decision-risk-self-assessment','decision-roundtable','diagnosis','faq','founder','how-we-think','how-we-work','hybrid-coaching','insights','intervention','learning','method','one-problem-brief','partners','performance','privacy','problem-clarity-sprint','problem-first-review','problem-naming-tool','problems','reading','resources','search','services','start','technology-adoption','thinking','transformation','work','work-with-us']);
/** Only for migrating pre-2026-10-26 data. Never run on already migrated data. */
export function migrateLegacyUrl(value: string): string {
 if(/^https:\/\/seocean\.co\.th\/?(?:#.*)?$/.test(value))return value;
 const absolute = value.startsWith('https://seocean.co.th');
 const input = absolute ? value.slice('https://seocean.co.th'.length) || '/' : value;
 if (!input.startsWith('/') || input.startsWith('//') || /^\/\{\d+\}/.test(input)) return value;
 const match = input.match(/^([^?#]*)(.*)$/)!;
 const old = match[1], suffix = match[2];
 const thai = /^\/th(?:\/|$)/.test(old);
 const bare = old.replace(/^\/(?:th|en)(?=\/|$)/, '') || '/';
 if (bare !== '/' && !siteRoutes.has(bare.split('/')[1])) return value;
 const path = thai ? bare.replace(/^(\/blog\/[^/]+)-th$/, '$1') : localizedPath('en',bare);
 return (absolute ? 'https://seocean.co.th' : '') + path + suffix;
}
