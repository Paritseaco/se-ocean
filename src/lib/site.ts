import {cmsData,type WebsiteLibrary} from './website-content';
import { CANONICAL_ROUTES, getRedirectTarget } from "./route-registry";
import {localizedPath, languageFromPath, unprefixedPath} from './locale-paths';


export const SITE_URL = "https://seocean.co.th";
export const SITE_NAME = "SE Ocean";
export const getSiteDescription=(lang:SiteLang)=>cmsData<WebsiteLibrary['site']['descriptions']>('site','descriptions')[lang];
export const SITE_LOGO_PATH = "/brand/se-ocean-logo.svg";
export const SITE_SOCIAL_IMAGE_PATH = "/og-company.png";
export const SITE_SOCIAL_IMAGE_ALT =
	"SE Ocean — Strategy and plans, new initiatives, organisation design, tools and systems.";
export const CONTACT_EMAIL = "hello@seocean.co.th";
export const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/parit-ritchai/";
export const FOUNDER_YOUTUBE_URL = "https://www.youtube.com/@paritsea";
export const PARITSEA_JOURNAL_URL = "https://paritsea.co/journal";

export type SiteLang = "th" | "en";
export const DEFAULT_LANG: SiteLang = "th";

// Legacy slugs remain typed so archived pages compile, but the public booking
// API only accepts services present in SERVICE_CONFIG.
export type BookingServiceSlug =
	| "system-clarity-review"
	| "quick-read"
	| "life-decision-session"
	| "deep-session"
	| "business-clarity"
	| "hybrid-intake"
	| "systems-diagnosis"
	| "crisis-navigation"
	| "problem-clarity-sprint";

export function bookingUrl(serviceSlug: BookingServiceSlug, lang: SiteLang = "th") {
	const prefix = lang === "th" ? '' : '/en';
	return `${prefix}/booking?service=${serviceSlug}`;
}

export function localePath(lang: SiteLang, path: string) {
	return localizedPath(lang,path);
}

export function altLangPath(lang: SiteLang, path: string) {
	return localizedPath(lang === 'th' ? 'en' : 'th',unprefixedPath(path));
}

export function inferLangFromPath(pathname: string): SiteLang {
	return languageFromPath(pathname);
}

export const ORGANIZATION_SCHEMA = cmsData<WebsiteLibrary["site"]["ORGANIZATION_SCHEMA"]>("site","ORGANIZATION_SCHEMA",false);

export const WEBSITE_SCHEMA = cmsData<WebsiteLibrary["site"]["WEBSITE_SCHEMA"]>("site","WEBSITE_SCHEMA",false);

export function absoluteUrl(pathname: string) {
	return new URL(pathname, SITE_URL).toString();
}

export function normalizePathname(pathname: string) {
	return pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export type SeoPage = {
	path: string;
	lang: SiteLang;
	title: string;
	description: string;
	priority: number;
	changefreq: "weekly" | "monthly";
	alternate?: string;
};

export const SEO_PAGES: SeoPage[] = cmsData<SeoPage[]>("site","SEO_PAGES",true);

export function findSeoPage(pathname: string) {
	const normalized = normalizePathname(pathname);
	return SEO_PAGES.find((page) => normalizePathname(page.path) === normalized);
}
