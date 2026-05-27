export const SITE_URL = "https://seocean.co.th";
export const SITE_NAME = "SE Ocean";

export const SITE_DESCRIPTION_TH =
	"SE Ocean ช่วยคนและธุรกิจที่กำลังสับสน หรือตัดสินใจในเรื่องสำคัญไม่ได้ — อ่านสถานการณ์จริง แยกอาการออกจากต้นเหตุ และแปลงเป็นทิศทางที่ตัดสินใจได้";
export const SITE_DESCRIPTION_EN =
	"SE Ocean helps people and businesses in complex situations gain clarity — reading the real situation, separating symptoms from root causes, and translating into actionable direction.";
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
	slogan: "ที่ปรึกษาเพื่อความชัดเจน สำหรับคนที่กำลังอยู่ในสถานการณ์ซับซ้อน",
	founder: {
		"@type": "Person",
		name: "Parit Ritchai",
		jobTitle: "Clarity Advisor",
	},
	areaServed: [
		{ "@type": "Country", name: "Thailand" },
		{ "@type": "Place", name: "Global" },
	],
	knowsAbout: [
		"Life Decision Reading",
		"Business Clarity Session",
		"Complex Navigation",
		"Crisis and transition advisory",
		"Problem diagnosis",
		"Decision clarity",
		"Strategic intuition",
		"Workflow and structure analysis",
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
		title: "SE Ocean — ที่ปรึกษาเพื่อความชัดเจน สำหรับคนที่กำลังอยู่ในสถานการณ์ซับซ้อน",
		description: SITE_DESCRIPTION_TH,
		priority: 1,
		changefreq: "weekly",
		alternate: "/en/",
	},
	{
		path: "/services",
		lang: "th",
		title: "บริการ — เลือกตามสถานการณ์ ไม่ใช่ชื่อบริการ | SE Ocean",
		description:
			"3 จุดเริ่มต้นกับ SE Ocean: Life Decisions · Business Clarity · Complex Navigation — plus Problem Clarity Sprint, Systems Diagnosis, Transformation, AI & Automation, Performance & Governance, Structural Intervention",
		priority: 0.95,
		changefreq: "weekly",
		alternate: "/en/services",
	},
	{
		path: "/services/life-decision",
		lang: "th",
		title: "Strategic Life Navigation — ช่วยตัดสินใจเรื่องใหญ่ในชีวิต | SE Ocean",
		description:
			"Strategic Life Navigation — ช่วยให้เห็น phase ที่คุณอยู่ จุดเสี่ยงจริง pattern ที่วนซ้ำ และจังหวะที่ควรเดิน/รอ/แก้ เริ่ม Quick Read ฿200",
		priority: 0.9,
		changefreq: "weekly",
		alternate: "/en/services/life-decision",
	},
	{
		path: "/services/business-clarity",
		lang: "th",
		title: "Business Clarity — แยกอาการออกจากต้นเหตุ ก่อนเสียเงินแก้ผิดจุด | SE Ocean",
		description:
			"สำหรับเจ้าของธุรกิจและฟรีแลนซ์ที่ติด แต่ไม่รู้ root cause — Business Clarity Session 90 นาที ฿4,900 หรือ Problem Clarity Sprint 7-14 วัน เริ่ม ฿25,000",
		priority: 0.9,
		changefreq: "weekly",
		alternate: "/en/services/business-clarity",
	},
	{
		path: "/services/complex-navigation",
		lang: "th",
		title: "Complex Navigation — นำทางสถานการณ์ซับซ้อนหรือวิกฤต | SE Ocean",
		description:
			"สำหรับคนที่ติดในระบบซับซ้อน หลายฝ่าย หนี้ คดี เอกสาร หรือเจอจุดเปลี่ยนที่ชีวิตกับธุรกิจแยกกันไม่ออก — Hybrid Intake ฿4,500 · Crisis Navigation · Systems Diagnosis",
		priority: 0.9,
		changefreq: "weekly",
		alternate: "/en/services/complex-navigation",
	},
	{
		path: "/reading",
		lang: "th",
		title: "Life Decision — Soul Pattern Reading | SE Ocean",
		description:
			"อ่านสถานการณ์ส่วนตัวเพื่อการตัดสินใจ โดย Parit Ritchai — Quick Read ฿200, Life Decision Session 60-min ฿990, Deep Session ฿1,500 · จองคิว + โอนเข้าบัญชี + อัปโหลด slip",
		priority: 0.92,
		changefreq: "weekly",
		alternate: "/en/reading",
	},
	{
		path: "/contact",
		lang: "th",
		title: "Business Clarity Session — จอง Session | SE Ocean",
		description:
			"Business Clarity Session 90 นาที ฿4,900 เพื่ออ่านสถานการณ์ธุรกิจ แยกอาการออกจากสาเหตุ และระบุทิศทางต่อไป ก่อนเสียเงินแก้ผิดจุด",
		priority: 0.92,
		changefreq: "weekly",
		alternate: "/en/contact",
	},
	{
		path: "/hybrid-coaching",
		lang: "th",
		title: "Life-Business Hybrid Coaching — Complex Navigation | SE Ocean",
		description:
			"สำหรับเจ้าของธุรกิจและคนที่ชีวิตกับธุรกิจแยกกันไม่ออก — Hybrid Intake Session ฿4,500 · Crisis Navigation · Strategic Advisory",
		priority: 0.9,
		changefreq: "monthly",
		alternate: "/en/hybrid-coaching",
	},
	{
		path: "/problem-clarity-sprint",
		lang: "th",
		title: "Problem Clarity Sprint — 7-14 วัน root cause + แผน | SE Ocean",
		description:
			"Sprint 7-14 วันเริ่ม ฿25,000 พร้อม Problem Map, Root Cause Summary, Priority List และ 30-Day Action Plan — สำหรับธุรกิจที่ต้องการ root cause และแผน",
		priority: 0.88,
		changefreq: "weekly",
		alternate: "/en/problem-clarity-sprint",
	},
	{
		path: "/diagnosis",
		lang: "th",
		title: "Systems Diagnosis — วินิจฉัยระบบ โครงสร้างและการตัดสินใจ | SE Ocean",
		description:
			"SE Ocean ตรวจวินิจฉัยระบบ อำนาจ ความรับผิดชอบ workflow และ decision flow ขององค์กร ก่อนลงทุนกับการเปลี่ยนแปลง",
		priority: 0.82,
		changefreq: "weekly",
		alternate: "/en/diagnosis",
	},
	{
		path: "/transformation",
		lang: "th",
		title: "Transformation — เปลี่ยนระบบและโครงสร้างองค์กร | SE Ocean",
		description:
			"ปรับ operating model, บทบาท, อำนาจตัดสินใจ และโครงสร้างองค์กร ตามที่ diagnosis ระบุไว้",
		priority: 0.75,
		changefreq: "monthly",
		alternate: "/en/transformation",
	},
	{
		path: "/automation",
		lang: "th",
		title: "AI & Automation Readiness — ออกแบบระบบบนโครงสร้างที่พร้อม | SE Ocean",
		description:
			"จัดวาง workflow และ decision logic ให้ชัดก่อนเพิ่ม automation, AI tooling หรือ system integrations — automation บนโครงสร้างที่ผ่าน diagnosis แล้ว",
		priority: 0.75,
		changefreq: "monthly",
		alternate: "/en/automation",
	},
	{
		path: "/performance",
		lang: "th",
		title: "Performance & Governance — วัดผลและกำกับดูแลอย่างมีโครงสร้าง | SE Ocean",
		description:
			"ออกแบบ operating rhythm, accountability และ measurement loop ให้ performance มองเห็นได้และลงมือได้จริง",
		priority: 0.75,
		changefreq: "monthly",
		alternate: "/en/performance",
	},
	{
		path: "/intervention",
		lang: "th",
		title: "Structural Intervention — คลี่คลายโครงสร้าง Crisis Navigation | SE Ocean",
		description:
			"การแทรกแซงเชิงโครงสร้างสำหรับองค์กรที่ระบบไม่เสถียร Decision ถูก Block Authority โต้แย้ง — Triage และ Stabilise ก่อน redesign",
		priority: 0.75,
		changefreq: "monthly",
		alternate: "/en/intervention",
	},
	{
		path: "/about",
		lang: "th",
		title: "เกี่ยวกับ SE Ocean — ที่ปรึกษาเพื่อความชัดเจน",
		description:
			"SE Ocean ช่วยคนและธุรกิจที่กำลังสับสน หรือตัดสินใจในเรื่องสำคัญไม่ได้ — อ่านสถานการณ์จริง แยกอาการออกจากต้นเหตุ และแปลงเป็นทิศทางที่ตัดสินใจได้",
		priority: 0.85,
		changefreq: "monthly",
		alternate: "/en/about",
	},
	{
		path: "/blog",
		lang: "th",
		title: "บทความ — SE Ocean",
		description:
			"บทความจาก SE Ocean — แนวคิดเรื่องการตัดสินใจ โครงสร้างระบบ การอ่านสถานการณ์ และวิธีคิดที่อยู่เบื้องหลังบริการ",
		priority: 0.8,
		changefreq: "weekly",
	},
	// Legacy /start and /single-decision-authority redirect to /services and
	// /about via public/_redirects.
	// ── EN pages ────────────────────────────────────────────────────────────
	{
		path: "/en/",
		lang: "en",
		title: "SE Ocean — Clarity advisor for people in complex situations",
		description: SITE_DESCRIPTION_EN,
		priority: 0.95,
		changefreq: "weekly",
		alternate: "/",
	},
	{
		path: "/en/services",
		lang: "en",
		title: "Services — Choose by situation | SE Ocean",
		description:
			"3 entry points: Life Decisions · Business Clarity · Complex Navigation — plus Problem Clarity Sprint, Systems Diagnosis, Transformation, AI & Automation, Performance & Governance, Structural Intervention",
		priority: 0.92,
		changefreq: "weekly",
		alternate: "/services",
	},
	{
		path: "/en/services/life-decision",
		lang: "en",
		title: "Life Decisions — Read your situation before deciding | SE Ocean",
		description:
			"For people facing important personal decisions — career, money, relationships, relocation, new beginnings. Combining intuition, pattern analysis, and lived experience. Quick Read from ฿200.",
		priority: 0.88,
		changefreq: "weekly",
		alternate: "/services/life-decision",
	},
	{
		path: "/en/services/business-clarity",
		lang: "en",
		title: "Business Clarity — Separate symptoms from root cause | SE Ocean",
		description:
			"For founders and freelancers stuck without root cause clarity — Business Clarity Session 90-min ฿4,900 or Problem Clarity Sprint 7-14 days from ฿25,000.",
		priority: 0.88,
		changefreq: "weekly",
		alternate: "/services/business-clarity",
	},
	{
		path: "/en/services/complex-navigation",
		lang: "en",
		title: "Complex Navigation — Navigate complex or crisis situations | SE Ocean",
		description:
			"For people stuck in complex systems, multiple stakeholders, debt, legal, paperwork — or facing transitions where life and business won't separate. Hybrid Intake ฿4,500 · Crisis Navigation · Systems Diagnosis.",
		priority: 0.88,
		changefreq: "weekly",
		alternate: "/services/complex-navigation",
	},
	{
		path: "/en/reading",
		lang: "en",
		title: "Life Decision Reading — Soul Pattern Reading | SE Ocean",
		description:
			"Life Decision Reading by Parit Ritchai — Quick Read ฿200, 60-min Session ฿990, Deep Session ฿1,500. Book + Thai bank transfer + slip upload.",
		priority: 0.9,
		changefreq: "weekly",
		alternate: "/reading",
	},
	{
		path: "/en/contact",
		lang: "en",
		title: "Business Clarity Session — Book now | SE Ocean",
		description:
			"90-min Business Clarity Session ฿4,900 — read the business situation, separate symptoms from root causes, and get a clear next step before wasting money on the wrong fix.",
		priority: 0.9,
		changefreq: "weekly",
		alternate: "/contact",
	},
	{
		path: "/en/hybrid-coaching",
		lang: "en",
		title: "Life-Business Hybrid Coaching — Complex Navigation | SE Ocean",
		description:
			"For founders and people whose life and business won't separate — Hybrid Intake Session ฿4,500 · Crisis Navigation · Strategic Advisory",
		priority: 0.85,
		changefreq: "monthly",
		alternate: "/hybrid-coaching",
	},
	{
		path: "/en/problem-clarity-sprint",
		lang: "en",
		title: "Problem Clarity Sprint — 7–14 day root cause + plan | SE Ocean",
		description:
			"A 7–14 day structured engagement to map the problem, identify root cause, and set a clear direction for the first 30 days. Starting at ฿25,000.",
		priority: 0.85,
		changefreq: "weekly",
		alternate: "/problem-clarity-sprint",
	},
	{
		path: "/en/diagnosis",
		lang: "en",
		title: "Systems Diagnosis — authority, responsibility, workflow | SE Ocean",
		description:
			"SE Ocean examines authority, responsibility, workflow, and decision logic before organisations invest in the wrong fix.",
		priority: 0.8,
		changefreq: "weekly",
		alternate: "/diagnosis",
	},
	{
		path: "/en/transformation",
		lang: "en",
		title: "Transformation — operating model redesign | SE Ocean",
		description:
			"Redesign authority, roles, decision structures and operating model based on diagnosis findings.",
		priority: 0.72,
		changefreq: "monthly",
		alternate: "/transformation",
	},
	{
		path: "/en/automation",
		lang: "en",
		title: "AI & Automation Readiness — automate on validated logic | SE Ocean",
		description:
			"Clarify workflow and decision logic before adding automation, AI tooling, or system integrations.",
		priority: 0.72,
		changefreq: "monthly",
		alternate: "/automation",
	},
	{
		path: "/en/performance",
		lang: "en",
		title: "Performance & Governance — measurement with accountability | SE Ocean",
		description:
			"Design operating rhythms, accountability, and measurement loops that make performance visible and actionable.",
		priority: 0.72,
		changefreq: "monthly",
		alternate: "/performance",
	},
	{
		path: "/en/intervention",
		lang: "en",
		title: "Structural Intervention — crisis navigation & stabilisation | SE Ocean",
		description:
			"Focused structural intervention for unstable organisations — triage, stabilise, then redesign.",
		priority: 0.72,
		changefreq: "monthly",
		alternate: "/intervention",
	},
	{
		path: "/en/about",
		lang: "en",
		title: "About SE Ocean — Clarity advisor for complex situations",
		description:
			"SE Ocean helps people and businesses in complex situations gain clarity — reading the real situation, separating symptoms from root causes, and translating into actionable direction.",
		priority: 0.8,
		changefreq: "monthly",
		alternate: "/about",
	},
	{
		path: "/en/approach",
		lang: "en",
		title: "How We Work | SE Ocean",
		description:
			"SE Ocean works with intuition, analysis, and system reading to help people and businesses gain clarity in complex situations.",
		priority: 0.65,
		changefreq: "monthly",
	},
];

export function findSeoPage(pathname: string) {
	const normalized = normalizePathname(pathname);
	return SEO_PAGES.find((page) => normalizePathname(page.path) === normalized);
}