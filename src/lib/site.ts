export const SITE_URL = "https://seocean.co.th";
export const SITE_NAME = "SE Ocean";
export const SITE_DESCRIPTION_EN =
	"SE Ocean is an independent decision and operating systems practice helping leaders align work, authority, data, people, and technology.";
export const SITE_DESCRIPTION_TH =
	"SE Ocean คือที่ปรึกษาอิสระด้านการตัดสินใจและระบบการทำงาน ช่วยผู้นำจัดวางงาน อำนาจ ข้อมูล คน และเทคโนโลยีให้ทำงานร่วมกัน";
export const SITE_DESCRIPTION = SITE_DESCRIPTION_EN;
export const SITE_LOGO_PATH = "/brand/se-ocean-logo.svg";
export const SITE_SOCIAL_IMAGE_PATH = "/og-image.png";
export const CONTACT_EMAIL = "parit.ritchai@gmail.com";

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
	slogan: "Design how work, decisions, and technology move together.",
	founder: {
		"@type": "Person",
		name: "Parit Ritchai",
		alternateName: "ปาริศ ฤทธิ์ชัย",
		jobTitle: "Founder, Executive Director & Strategic Systems Advisor",
	},
	areaServed: "Worldwide",
	knowsAbout: [
		"Decision systems",
		"Operating model design",
		"Workflow architecture",
		"Human-AI collaboration",
		"Search and discovery systems",
		"Implementation stewardship",
		"Executive learning and organizational capability building",
		"Structural diagnosis",
	],
	contactPoint: {
		"@type": "ContactPoint",
		contactType: "sales",
		email: CONTACT_EMAIL,
		availableLanguage: ["en", "th"],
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

const enPages = [
	["/", "SE Ocean — Decision & Operating Systems Practice", SITE_DESCRIPTION_EN, 1],
	["/services", "Services — SE Ocean", "Diagnosis, operating model design, AI workflow architecture, search systems, and implementation stewardship.", .95],
	["/advisory", "Strategic Systems Advisory — SE Ocean", "Public, application-based advisory for founders and leaders making decisions across strategy, operations, people, and technology.", .95],
	["/advisory/strategic-systems", "Strategic Systems Advisory", "Independent senior judgment for complex decisions, organizational bottlenecks, AI adoption, and cross-functional change.", .9],
	["/advisory/founder-pattern", "Founder Pattern & Decision Advisory", "Strategic inquiry and optional symbolic pattern analysis for founders whose personal and business systems are entangled.", .82],
	["/learning", "Learning & Capability Building — SE Ocean", "Executive briefings, applied workshops, and capability programmes for decision systems, operating models, AI workflows, and structural coherence.", .86],
	["/services/system-clarity-review", "System Clarity Review", "A 90-minute structural review with a written System Clarity Note. USD 750; founding rate USD 550.", .95],
	["/services/decision-operating-system-diagnostic", "Decision & Operating System Diagnostic", "A 2-4 week diagnostic across authority, responsibility, workflow, data, human load, and technology.", .9],
	["/services/operating-model-workflow-architecture", "Operating Model & Workflow Architecture", "Implementation-ready operating model, workflow, decision-rights, data, and metric architecture.", .88],
	["/services/ai-workflow-architecture", "AI Adoption & Human-AI Workflow Architecture", "Tool-independent AI workflow architecture with human oversight, permissions, exceptions, audit, and accountability.", .88],
	["/services/search-discovery-systems", "Search & Discovery Systems", "Selective enterprise search, information architecture, AI discovery, content, entity, product, and growth systems work.", .88],
	["/services/implementation-stewardship", "Implementation Architecture & Stewardship", "Independent design authority while vetted specialists build dashboards, automations, AI workflows, and internal tools.", .86],
	["/method", "Method — SE Ocean", "How SE Ocean moves from diagnosis to design, architecture, stewardship, and ongoing advisory.", .82],
	["/work", "Selected Work — SE Ocean", "AgenSea prototype, Farm Fun Village Organic advisory, and selected search and growth systems work.", .82],
	["/insights", "Insights — SE Ocean", "Analysis on decision systems, operating models, AI workflows, search, growth, and structural coherence.", .78],
	["/about", "About Parit Ritchai and SE Ocean", "Parit Ritchai works where systems, decisions, technology, and human experience stop aligning.", .9],
	["/apply", "Share your context with SE Ocean", "Share essential context for fit, scope, and the right starting point. Every submission is reviewed within three business days.", .85],
] as const;

export const SEO_PAGES: SeoPage[] = enPages.flatMap(([path, title, description, priority]) => {
	const thPath = path === "/" ? "/th" : `/th${path}`;
	return [
		{ path, lang: "en", title, description, priority, changefreq: "monthly", alternate: thPath },
		{ path: thPath, lang: "th", title: `${title} ภาษาไทย`, description: SITE_DESCRIPTION_TH, priority: Math.max(.7, priority - .05), changefreq: "monthly", alternate: path },
	] as SeoPage[];
});

export function findSeoPage(pathname: string) {
	const normalized = normalizePathname(pathname);
	return SEO_PAGES.find((page) => normalizePathname(page.path) === normalized);
}
