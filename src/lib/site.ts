import { CANONICAL_ROUTES } from "./route-registry";

export const SITE_URL = "https://seocean.co.th";
export const SITE_NAME = "SE Ocean";
export const SITE_DESCRIPTION_EN =
	"SE Ocean helps leaders name and test complex organizational problems people can feel but cannot yet explain together, then carry that understanding into responsible system change.";
export const SITE_DESCRIPTION_TH =
	"SE Ocean ช่วยผู้นำตั้งชื่อและตรวจสอบปัญหาองค์กรที่ทุกคนรู้สึกได้ แต่ยังอธิบายร่วมกันไม่ได้ แล้วพาความเข้าใจนั้นไปสู่การเปลี่ยนระบบอย่างรับผิดชอบ";
export const SITE_DESCRIPTION = SITE_DESCRIPTION_EN;
export const SITE_LOGO_PATH = "/brand/se-ocean-logo.svg";
export const SITE_SOCIAL_IMAGE_PATH = "/og-image.png";
export const SITE_SOCIAL_IMAGE_ALT =
	"SE Ocean decision and operating systems map for one difficult organizational problem.";
export const CONTACT_EMAIL = "hello@seocean.co.th";
export const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/parit-ritchai-8b3a80324/";
export const FOUNDER_YOUTUBE_URL = "https://www.youtube.com/@paritsea";
export const PARITSEA_JOURNAL_URL = "https://paritsea.co/journal";

export type SiteLang = "th" | "en";
export const DEFAULT_LANG: SiteLang = "en";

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

export function bookingUrl(serviceSlug: BookingServiceSlug, lang: SiteLang = "en") {
	const prefix = lang === "th" ? "/th" : "";
	return `${prefix}/booking?service=${serviceSlug}`;
}

export function localePath(lang: SiteLang, path: string) {
	const normalized = path.startsWith("/") ? path : `/${path}`;
	if (lang === "th") return normalized === "/" ? "/th" : `/th${normalized}`;
	return normalized.replace(/^\/th(?=\/|$)/, "") || "/";
}

export function altLangPath(lang: SiteLang, path: string) {
	return lang === "th" ? (path.replace(/^\/th(?=\/|$)/, "") || "/") : localePath("th", path);
}

export function inferLangFromPath(pathname: string): SiteLang {
	return pathname === "/th" || pathname.startsWith("/th/") ? "th" : "en";
}

export const ORGANIZATION_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Organization",
	"@id": `${SITE_URL}/#organization`,
	name: SITE_NAME,
	url: SITE_URL,
	logo: new URL(SITE_LOGO_PATH, SITE_URL).toString(),
	description: SITE_DESCRIPTION_EN,
	slogan: "Give language to what the organization is living through. Go as deep as the system requires.",
	founder: {
		"@type": "Person",
		name: "Parit Ritchai",
		alternateName: "ปาริศ ฤทธิ์ชัย",
		jobTitle: "Founder, Executive Director & Strategic Systems Advisor",
		sameAs: [FOUNDER_LINKEDIN_URL, FOUNDER_YOUTUBE_URL],
	},
	areaServed: "Worldwide",
	knowsAbout: [
		"Complex organizational problem diagnosis",
		"Decision systems",
		"Shared organizational reality",
		"Organizational integrity",
		"Operating model design",
		"Workflow architecture",
		"Human-AI collaboration",
		"Search and discovery systems",
		"Implementation stewardship",
		"Executive learning and organizational capability building",
		"Reality mapping",
	],
	contactPoint: {
		"@type": "ContactPoint",
		contactType: "sales",
		email: CONTACT_EMAIL,
		availableLanguage: ["en", "th"],
	},
};

export const WEBSITE_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	"@id": `${SITE_URL}/#website`,
	name: SITE_NAME,
	url: SITE_URL,
	description: SITE_DESCRIPTION_EN,
	inLanguage: ["en", "th"],
	publisher: { "@id": `${SITE_URL}/#organization` },
	potentialAction: {
		"@type": "SearchAction",
		target: `${SITE_URL}/search?q={search_term_string}`,
		"query-input": "required name=search_term_string",
	},
};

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

export const SEO_PAGES: SeoPage[] = CANONICAL_ROUTES
	.filter((route) => route.sitemap && route.robots === "index")
	.flatMap((route) => {
	const { path, title, description, priority, changefreq } = route;
	const thPath = route.thPath;
	return [
		{ path, lang: "en", title, description, priority, changefreq, alternate: thPath },
		{ path: thPath, lang: "th", title: `${title} ภาษาไทย`, description: SITE_DESCRIPTION_TH, priority: Math.max(.7, priority - .05), changefreq, alternate: path },
	] as SeoPage[];
});

export function findSeoPage(pathname: string) {
	const normalized = normalizePathname(pathname);
	return SEO_PAGES.find((page) => normalizePathname(page.path) === normalized);
}
