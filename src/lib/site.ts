// NOTE: Articles list is no longer pulled into SEO_PAGES at module load.
// The sitemap route (src/pages/sitemap.xml.ts) merges CMS + static
// articles dynamically via getAllArticles(). Keeping articles out of
// SEO_PAGES means the sitemap can include CMS posts that don't exist
// in src/data/articles.ts.

export const SITE_URL = "https://seocean.co.th";
export const SITE_NAME = "SE Ocean";

export const SITE_DESCRIPTION_TH =
	"SE Ocean ที่ปรึกษาจัดวางโครงสร้างชีวิต ระบบ และการตัดสินใจ — ช่วยดูและจัดโครงสร้างงานให้เห็นภาพชัดขึ้น ทั้ง workflow ระบบการทำงาน ระบบคน และปัญหาที่ยังไม่ชัดให้ค่อยๆเป็นรูปร่างที่จัดการต่อได้";
export const SITE_DESCRIPTION_EN =
	"SE Ocean is a structural advisor for life, systems, and decisions — reading what isn't yet clear and translating it into direction you can act on. Workflow, people systems, and the underlying problems that don't yet have language.";

export const SITE_DESCRIPTION = SITE_DESCRIPTION_TH;

export const SITE_LOGO_PATH = "/brand/se-ocean-logo.svg";
export const SITE_SOCIAL_IMAGE_PATH = "/og-image.png";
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
	slogan: "ที่ปรึกษาจัดวางโครงสร้างชีวิต ระบบ และการตัดสินใจ",
	founder: {
		"@type": "Person",
		name: "Parit Ritchai",
		jobTitle: "Authority Director",
	},
	areaServed: [
		{ "@type": "Country", name: "Thailand" },
		{ "@type": "Place", name: "Global" },
	],
	knowsAbout: [
		"Intuitive pattern reading",
		"Soul Pattern Reading",
		"Personal and business system analysis",
		"Problem diagnosis",
		"Decision authority mapping",
		"Structural intervention",
		"Workflow clarity",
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
	// ── Thai pages ──────────────────────────────────────────────────────────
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
		alternate: "/en/problem-clarity-sprint",
	},
	{
		path: "/diagnosis",
		lang: "th",
		title: "วินิจฉัยระบบและโครงสร้าง",
		description:
			"SE Ocean ตรวจวินิจฉัยระบบ อำนาจ ความรับผิดชอบ และ workflow ขององค์กร ก่อนลงทุนกับการเปลี่ยนแปลง",
		priority: 0.88,
		changefreq: "weekly",
		alternate: "/en/diagnosis",
	},
	{
		path: "/transformation",
		lang: "th",
		title: "เปลี่ยนแปลงองค์กร",
		description:
			"ประเมินความพร้อมเชิงโครงสร้างขององค์กรก่อนเริ่ม transformation programme",
		priority: 0.75,
		changefreq: "monthly",
		alternate: "/en/transformation",
	},
	{
		path: "/automation",
		lang: "th",
		title: "AI และระบบอัตโนมัติ",
		description:
			"จัดวาง workflow และ decision logic ให้ชัดก่อนเพิ่ม automation, AI tooling หรือ system integrations",
		priority: 0.75,
		changefreq: "monthly",
		alternate: "/en/automation",
	},
	{
		path: "/performance",
		lang: "th",
		title: "ระบบวัดผลและการตัดสินใจ",
		description:
			"ออกแบบ operating rhythm, accountability และ measurement loop ให้ performance มองเห็นได้และลงมือได้จริง",
		priority: 0.75,
		changefreq: "monthly",
		alternate: "/en/performance",
	},
	{
		path: "/intervention",
		lang: "th",
		title: "คลี่คลายโครงสร้าง",
		description:
			"การแทรกแซงเชิงโครงสร้างสำหรับองค์กรที่ความรับผิดชอบ อำนาจ workflow หรือคุณภาพการตัดสินใจไม่ชัดเจน",
		priority: 0.75,
		changefreq: "monthly",
		alternate: "/en/intervention",
	},
	{
		path: "/single-decision-authority",
		lang: "th",
		title: "Single-Decision Authority",
		description:
			"หลักการตัดสินใจจุดเดียวของ SE Ocean — รักษาทิศทาง ความชัดเจน และวินัยในการลงมือ",
		priority: 0.8,
		changefreq: "monthly",
		alternate: "/en/single-decision-authority",
	},
	{
		path: "/services",
		lang: "th",
		title: "บริการทั้งหมดของ SE Ocean",
		description:
			"บริการเชิงโครงสร้างของ SE Ocean ครอบคลุมการวินิจฉัย การเปลี่ยนแปลงองค์กร AI automation ระบบวัดผล และการคลี่คลายโครงสร้าง",
		priority: 0.7,
		changefreq: "monthly",
		// No EN services index page
	},
	{
		path: "/start",
		lang: "th",
		title: "เริ่มต้นทำงานกับ SE Ocean",
		description:
			"เลือกวิธีเริ่มต้นทำงานกับ SE Ocean ที่เหมาะกับปัญหาของคุณ — Problem Mapping Session, Problem Clarity Sprint หรือ Custom Engagement",
		priority: 0.92,
		changefreq: "weekly",
		// NOTE: no EN alternate. /en/approach is a different page (working-logic
		// methodology), not the TH /start entry-routing page. Pairing them as
		// hreflang siblings would mislead Google. Add a true /en/start if needed.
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
		path: "/about",
		lang: "th",
		title: "เกี่ยวกับ SE Ocean",
		description:
			"SE Ocean คือสตูดิโอที่ทำงานแบบ Intuition × Analysis × Strategy — จับสัญญาณที่ยังไม่มีภาษา แยก pattern แปลงเป็นทิศทาง · ก่อตั้งโดย Parit Ritchai",
		priority: 0.85,
		changefreq: "monthly",
		alternate: "/en/about",
	},
	{
		path: "/reading",
		lang: "th",
		title: "Soul Pattern Reading — อ่านชีวิตผ่านไพ่และญาณ",
		description:
			"Soul Pattern Reading โดย Parit Ritchai — 3 แพ็กเกจ: Quick Read ฿200, Session 60 นาที ฿590, Deep Soul Pattern ฿700 · จองคิว + โอนเข้าบัญชี + อัปโหลด slip",
		priority: 0.92,
		changefreq: "weekly",
		alternate: "/en/reading",
	},
	{
		path: "/hybrid-coaching",
		lang: "th",
		title: "Life-Business Hybrid Coaching",
		description:
			"งานที่ปรึกษาแบบผสานชีวิตและธุรกิจ — สำหรับเจ้าของธุรกิจ ผู้นำ และคนที่กำลังเจอจุดเปลี่ยนที่เรื่องงานกับชีวิตแยกจากกันไม่ขาด เริ่มจาก intake 60 นาที",
		priority: 0.9,
		changefreq: "monthly",
		alternate: "/en/hybrid-coaching",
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
	// (Blog article entries are added at sitemap render time — see
	//  src/pages/sitemap.xml.ts → getAllArticles())
	{
		path: "/en/",
		lang: "en",
		title: "SE Ocean",
		description: SITE_DESCRIPTION_EN,
		priority: 0.95,
		changefreq: "weekly",
		alternate: "/",
	},
	{
		path: "/en/diagnosis",
		lang: "en",
		title: "Structural Diagnosis",
		description:
			"SE Ocean examines authority, responsibility, workflow, and decision logic before organisations invest in the wrong fix.",
		priority: 0.85,
		changefreq: "weekly",
		alternate: "/diagnosis",
	},
	{
		path: "/en/approach",
		lang: "en",
		title: "How We Work",
		description:
			"How SE Ocean structures engagements across structural diagnosis, redesign, automation readiness, governance, and intervention.",
		priority: 0.75,
		changefreq: "monthly",
		// NOTE: no TH alternate. /start is TH entry-routing page (different
		// purpose). Pair only when a true /th/approach equivalent exists.
	},
	{
		path: "/en/problem-clarity-sprint",
		lang: "en",
		title: "Problem Clarity Sprint",
		description:
			"A 7–14 day structured engagement to map the problem, identify root cause hypotheses, and set a clear direction for the first 30 days. Starting at ฿25,000.",
		priority: 0.9,
		changefreq: "weekly",
		alternate: "/problem-clarity-sprint",
	},
	{
		path: "/en/single-decision-authority",
		lang: "en",
		title: "Single-Decision Authority",
		description:
			"SE Ocean's core working principle: one authoritative decision point in structural diagnosis. Not because other views are excluded — because clarity requires a point that holds.",
		priority: 0.78,
		changefreq: "monthly",
		alternate: "/single-decision-authority",
	},
	{
		path: "/en/contact",
		lang: "en",
		title: "Contact SE Ocean",
		description:
			"Book a diagnostic session with SE Ocean to clarify what is blocking the business before committing to a larger engagement.",
		priority: 0.85,
		changefreq: "weekly",
		alternate: "/contact",
	},
	{
		path: "/en/about",
		lang: "en",
		title: "About SE Ocean",
		description:
			"SE Ocean is a studio working with Intuition × Analysis × Strategy — catching signals, separating patterns, translating into direction. Founded by Parit Ritchai.",
		priority: 0.8,
		changefreq: "monthly",
		alternate: "/about",
	},
	{
		path: "/en/reading",
		lang: "en",
		title: "Soul Pattern Reading — reading life through cards and intuition",
		description:
			"Soul Pattern Reading by Parit Ritchai — three packages: Quick Read ฿200, 60-min Session ฿590, Deep Soul Pattern ฿700. Book slot + Thai bank transfer with slip upload.",
		priority: 0.88,
		changefreq: "weekly",
		alternate: "/reading",
	},
	{
		path: "/en/hybrid-coaching",
		lang: "en",
		title: "Life-Business Hybrid Coaching",
		description:
			"Advisory engagements that hold life and business together — for founders, leaders, and operators at junctions where the two refuse to separate. Begins with a 60-min intake.",
		priority: 0.85,
		changefreq: "monthly",
		alternate: "/hybrid-coaching",
	},
	{
		path: "/en/transformation",
		lang: "en",
		title: "Transformation Readiness",
		description:
			"Assess whether the organisation is structurally ready for change before committing to a transformation programme.",
		priority: 0.72,
		changefreq: "monthly",
		alternate: "/transformation",
	},
	{
		path: "/en/automation",
		lang: "en",
		title: "Automation Architecture",
		description:
			"Clarify workflow and decision logic before adding automation, AI tooling, or system integrations.",
		priority: 0.72,
		changefreq: "monthly",
		alternate: "/automation",
	},
	{
		path: "/en/performance",
		lang: "en",
		title: "Performance Systems",
		description:
			"Design operating rhythms, accountability, and measurement loops that make performance visible and actionable.",
		priority: 0.72,
		changefreq: "monthly",
		alternate: "/performance",
	},
	{
		path: "/en/intervention",
		lang: "en",
		title: "Structural Intervention",
		description:
			"Focused intervention for organisations where responsibility, authority, workflow, or decision quality has become unclear.",
		priority: 0.72,
		changefreq: "monthly",
		alternate: "/intervention",
	},
];

export function findSeoPage(pathname: string) {
	const normalized = normalizePathname(pathname);
	return SEO_PAGES.find((page) => normalizePathname(page.path) === normalized);
}
