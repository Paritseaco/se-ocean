import { articles } from "../data/articles";

export const SITE_URL = "https://seocean.co.th";
export const SITE_NAME = "SE Ocean";

export const SITE_DESCRIPTION_TH =
	"SE Ocean ช่วยเจ้าของธุรกิจและทีมบริหารเห็นปัญหาจริงของคน งาน ระบบ และการตัดสินใจ ก่อนเสียเงินกับทางแก้ที่ผิดจุด";
export const SITE_DESCRIPTION_EN =
	"SE Ocean examines whether authority, responsibility, workflow, and system logic are structurally capable of holding before transformation, automation, or scale.";

export const SITE_DESCRIPTION = SITE_DESCRIPTION_TH;

export const SITE_LOGO_PATH = "/brand/se-ocean-logo.svg";
export const SITE_SOCIAL_IMAGE_PATH = "/hero-visual.svg";
export const BOOKING_URL = "https://cal.com/parit/diagnostic";
export const CONTACT_EMAIL = "parit.ritchai@gmail.com";

export type SiteLang = "th" | "en";

export const DEFAULT_LANG: SiteLang = "th";

export function localePath(lang: SiteLang, path: string) {
	const normalised = path.startsWith("/") ? path : `/${path}`;
	if (lang === "en") {
		return normalised === "/" ? "/en/" : `/en${normalised}`;
	}
	return normalised;
}

export function altLangPath(lang: SiteLang, path: string) {
	if (lang === "th") {
		return localePath("en", path);
	}
	const stripped = path.replace(/^\/en\/?/, "/");
	return stripped.startsWith("/") ? stripped : `/${stripped}`;
}

export const ORGANIZATION_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Organization",
	"@id": `${SITE_URL}/#organization`,
	name: SITE_NAME,
	url: SITE_URL,
	logo: new URL(SITE_LOGO_PATH, SITE_URL).toString(),
	description: SITE_DESCRIPTION_TH,
	slogan: "เห็นปัญหาจริง ก่อนเสียเงินกับทางแก้ที่ผิด",
	areaServed: [
		{
			"@type": "Country",
			name: "Thailand",
		},
		{
			"@type": "Place",
			name: "Global",
		},
	],
	knowsAbout: [
		"Problem diagnosis",
		"Business workflow clarity",
		"Decision authority mapping",
		"Root cause analysis",
		"Operational system design",
		"AI and digital readiness",
	],
	contactPoint: {
		"@type": "ContactPoint",
		contactType: "sales",
		email: CONTACT_EMAIL,
		availableLanguage: ["th", "en"],
	},
};

export function absoluteUrl(pathname: string) {
	return new URL(pathname, SITE_URL).toString();
}

export function normalizePathname(pathname: string) {
	if (pathname !== "/" && pathname.endsWith("/")) {
		return pathname.slice(0, -1);
	}
	return pathname;
}

export function inferLangFromPath(pathname: string): SiteLang {
	return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "th";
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

export const SEO_PAGES: SeoPage[] = [
	{
		path: "/",
		lang: "th",
		title: "เห็นปัญหาจริง ก่อนเสียเงินกับทางแก้ที่ผิด",
		description: SITE_DESCRIPTION_TH,
		priority: 1,
		changefreq: "weekly",
		alternate: "/en/",
	},
	{
		path: "/problem-clarity-sprint",
		lang: "th",
		title: "Problem Clarity Sprint",
		description:
			"เห็นจุดที่ธุรกิจติด ก่อนลงทุนแก้ผิดจุด ด้วย Sprint 7-14 วัน เริ่ม ฿25,000 พร้อมลำดับสิ่งที่ควรแก้ก่อน",
		priority: 0.95,
		changefreq: "weekly",
		alternate: "/en/diagnosis",
	},
	{
		path: "/start",
		lang: "th",
		title: "เริ่มต้นทำงานกับ SE Ocean",
		description:
			"เลือกวิธีเริ่มต้นทำงานกับ SE Ocean ที่เหมาะกับปัญหาของคุณ — Problem Mapping Session, Problem Clarity Sprint หรือ Custom Engagement",
		priority: 0.92,
		changefreq: "weekly",
	},
	{
		path: "/contact",
		lang: "th",
		title: "ติดต่อ SE Ocean",
		description:
			"ติดต่อ SE Ocean ทางอีเมล WhatsApp หรือจอง Problem Mapping Session 90 นาที เพื่ออ่านสถานการณ์ปัญหาร่วมกัน",
		priority: 0.88,
		changefreq: "weekly",
		alternate: "/en/contact",
	},
	{
		path: "/blog",
		lang: "th",
		title: "บทความวิเคราะห์ปัญหาธุรกิจ",
		description:
			"บทความจาก SE Ocean สำหรับเจ้าของธุรกิจที่อยากเห็นปัญหาจริงก่อนลงทุนกับคน ระบบ software automation หรือการเปลี่ยนแปลงองค์กร",
		priority: 0.8,
		changefreq: "weekly",
	},
	...articles.map((article) => ({
		path: `/blog/${article.slug}`,
		lang: "th" as const,
		title: article.seoTitle,
		description: article.description,
		priority: 0.65,
		changefreq: "monthly" as const,
	})),
	{
		path: "/en/",
		lang: "en",
		title: "SE Ocean",
		description: SITE_DESCRIPTION_EN,
		priority: 0.65,
		changefreq: "monthly",
		alternate: "/",
	},
	{
		path: "/en/diagnosis",
		lang: "en",
		title: "Structural Diagnosis",
		description:
			"SE Ocean examines authority, responsibility, workflow, and decision logic before organisations invest in the wrong fix.",
		priority: 0.6,
		changefreq: "monthly",
		alternate: "/problem-clarity-sprint",
	},
	{
		path: "/en/approach",
		lang: "en",
		title: "How We Work",
		description:
			"How SE Ocean turns operational friction into a clear map of causes, priorities, and next steps.",
		priority: 0.5,
		changefreq: "monthly",
	},
	{
		path: "/en/contact",
		lang: "en",
		title: "Contact SE Ocean",
		description:
			"Book a diagnostic session with SE Ocean to clarify what is blocking the business before committing to a larger engagement.",
		priority: 0.5,
		changefreq: "monthly",
		alternate: "/contact",
	},
	{
		path: "/en/transformation",
		lang: "en",
		title: "Transformation Readiness",
		description:
			"Assess whether the organisation is structurally ready for change before committing to a transformation programme.",
		priority: 0.35,
		changefreq: "monthly",
	},
	{
		path: "/en/automation",
		lang: "en",
		title: "Automation Architecture",
		description:
			"Clarify workflow and decision logic before adding automation, AI tooling, or system integrations.",
		priority: 0.35,
		changefreq: "monthly",
	},
	{
		path: "/en/performance",
		lang: "en",
		title: "Performance Systems",
		description:
			"Design operating rhythms, accountability, and measurement loops that make performance visible and actionable.",
		priority: 0.35,
		changefreq: "monthly",
	},
	{
		path: "/en/intervention",
		lang: "en",
		title: "Structural Intervention",
		description:
			"Focused intervention for organisations where responsibility, authority, workflow, or decision quality has become unclear.",
		priority: 0.35,
		changefreq: "monthly",
	},
];

export function findSeoPage(pathname: string) {
	const normalized = normalizePathname(pathname);
	return SEO_PAGES.find((page) => normalizePathname(page.path) === normalized);
}
