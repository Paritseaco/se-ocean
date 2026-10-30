import {cmsData} from './website-content';
import type { SiteLang } from "./site";

export type NavigationContext = {
	areaLabel: string;
	areaHref: string;
	roleLabel: string;
	roleDescription: string;
};

type ContextRule = {
	test: (path: string) => boolean;
	area: { en: string; th: string };
	areaPath: string;
	role: (path: string, lang: SiteLang) => string;
	description: (path: string, lang: SiteLang) => string;
};

const t = (lang: SiteLang, en: string, th: string) => cmsData<Record<string,string>>("navigation-copy","phrases")[lang === "th" ? th : en];
const localizedPath = (path: string, lang: SiteLang) => lang === "en" ? `/en${path === "/" ? "" : path}` : path;
const cleanPath = (pathname: string) => {
	const withoutLocale = pathname === "/en" ? "/" : pathname.replace(/^\/en(?=\/)/, "");
	return withoutLocale.length > 1 ? withoutLocale.replace(/\/$/, "") : withoutLocale;
};
const detailRole = (path: string, root: string, lang: SiteLang, detailEn: string, detailTh: string) => (
	path === root ? t(lang, "Overview", "หน้ารวม") : t(lang, detailEn, detailTh)
);
const detailDescription = (path: string, root: string, lang: SiteLang, detailEn: string, detailTh: string) => (
	path === root
		? t(lang, "A starting page that organizes the routes below it.", "หน้าตั้งต้นที่จัดเส้นทางไปยังเนื้อหาย่อย")
		: t(lang, detailEn, detailTh)
);

const rules: ContextRule[] = [
	{
		test: (path) => path === "/problems" || path.startsWith("/problems/"),
		area: { en: "Problems we help solve", th: "ปัญหาที่ช่วยแก้" },
		areaPath: "/problems",
		role: (path, lang) => detailRole(path, "/problems", lang, "Problem detail", "หน้าปัญหาฉบับเต็ม"),
		description: (path, lang) => detailDescription(path, "/problems", lang, "A full explanation of one problem pattern and what should be examined next.", "คำอธิบายปัญหาหนึ่งรูปแบบ พร้อมสิ่งที่ควรตรวจต่อ"),
	},
	{
		test: (path) => ["/decision-risk-self-assessment", "/problem-naming-tool", "/one-problem-brief"].includes(path),
		area: { en: "Problems we help solve", th: "ปัญหาที่ช่วยแก้" },
		areaPath: "/problems",
		role: (_path, lang) => t(lang, "Working tool", "เครื่องมือช่วยคิด"),
		description: (_path, lang) => t(lang, "An optional tool—not a required step before contacting SE Ocean.", "เครื่องมือเสริม ไม่ใช่ขั้นตอนบังคับก่อนเริ่มคุยกับ SE Ocean"),
	},
	{
		test: (path) => path === "/case-studies" || path.startsWith("/case-studies/"),
		area: { en: "Thinking and real work", th: "วิธีคิดและผลงานจริง" },
		areaPath: "/case-studies",
		role: (path, lang) => detailRole(path, "/case-studies", lang, "Full case", "กรณีจริงฉบับเต็ม"),
		description: (path, lang) => detailDescription(path, "/case-studies", lang, "A complete case narrative, decision logic, evidence boundary, and outcome.", "เรื่องเต็มของกรณีจริง วิธีตัดสินใจ ขอบเขตหลักฐาน และผลที่เกิดขึ้น"),
	},
	{
		test: (path) => path === "/how-we-think",
		area: { en: "Thinking and real work", th: "วิธีคิดและผลงานจริง" },
		areaPath: "/case-studies",
		role: (_path, lang) => t(lang, "Core thinking", "วิธีคิดฉบับเต็ม"),
		description: (_path, lang) => t(lang, "The detailed judgment behind every SE Ocean engagement.", "วิจารณญาณและวิธีอ่านปัญหาที่อยู่เบื้องหลังงานทุกชิ้น"),
	},
	{
		test: (path) => path === "/authority" || path.startsWith("/authority/"),
		area: { en: "Thinking and real work", th: "วิธีคิดและผลงานจริง" },
		areaPath: "/case-studies",
		role: (path, lang) => detailRole(path, "/authority", lang, "Evidence detail", "รายละเอียดหลักฐาน"),
		description: (path, lang) => detailDescription(path, "/authority", lang, "A focused evidence or reasoning artifact.", "หลักฐานหรือชิ้นงานที่เปิดให้เห็นวิธีให้เหตุผล"),
	},
	{
		test: (path) => path.startsWith("/decision-gates/") || path === "/decision-roundtable" || path.startsWith("/partners/"),
		area: { en: "Thinking and real work", th: "วิธีคิดและผลงานจริง" },
		areaPath: "/how-we-think",
		role: (path, lang) => path.startsWith("/decision-gates/")
			? t(lang, "Decision check", "สิ่งที่ควรตรวจก่อนตัดสินใจ")
			: path === "/decision-roundtable"
				? t(lang, "Working format", "รูปแบบการทำงานร่วมกัน")
				: t(lang, "Referral reference", "ข้อมูลสำหรับผู้แนะนำงาน"),
		description: (path, lang) => path.startsWith("/decision-gates/")
			? t(lang, "A focused check before committing people, money, structure, or technology.", "สิ่งที่ควรตรวจให้ชัด ก่อนลงคน เงิน โครงสร้าง หรือเทคโนโลยี")
			: t(lang, "A supporting reference—not another level of core navigation.", "ข้อมูลประกอบ ไม่ใช่หน้าหลักอีกระดับหนึ่งของเว็บไซต์"),
	},
	{
		test: (path) => path === "/technology-adoption" || path.startsWith("/technology-adoption/"),
		area: { en: "Start work with SE Ocean", th: "เริ่มงานกับ SE Ocean" },
		areaPath: "/services",
		role: (path, lang) => path === "/technology-adoption"
			? t(lang, "Technology adoption service", "งานนำเทคโนโลยีไปใช้ในองค์กร")
			: t(lang, "Offer detail", "รายละเอียดรูปแบบงาน"),
		description: (path, lang) => path === "/technology-adoption"
			? t(lang, "Scope AI adoption separately from cross-system transformation before choosing the work.", "แยกการนำ AI มาใช้ในงานหนึ่งเรื่องออกจากการเปลี่ยนระบบองค์กร ก่อนเลือกขอบเขตงาน")
			: t(lang, "What this format provides, how to use it, its boundary, and how to begin.", "สิ่งที่รูปแบบนี้ส่งมอบ วิธีใช้ ขอบเขต และวิธีเริ่มต้น"),
	},
	{
		test: (path) => path === "/services" || path.startsWith("/services/") || path.startsWith("/advisory/"),
		area: { en: "Start work with SE Ocean", th: "เริ่มงานกับ SE Ocean" },
		areaPath: "/services",
		role: (path, lang) => path === "/services" ? t(lang, "Service overview", "หน้ารวมงานที่ว่าจ้างได้") : t(lang, "Full service detail", "รายละเอียดบริการฉบับเต็ม"),
		description: (path, lang) => path === "/services"
			? t(lang, "Compare the available depths of work before opening a service detail.", "เปรียบเทียบระดับงาน ก่อนเปิดรายละเอียดของบริการแต่ละแบบ")
			: t(lang, "Scope, outputs, evidence requirements, boundaries, price, and stopping point.", "ขอบเขต สิ่งส่งมอบ หลักฐานที่ต้องใช้ ราคา และจุดจบของงาน"),
	},
	{
		test: (path) => path === "/how-we-work",
		area: { en: "Start work with SE Ocean", th: "เริ่มงานกับ SE Ocean" },
		areaPath: "/services",
		role: (_path, lang) => t(lang, "Working method", "วิธีทำงานฉบับเต็ม"),
		description: (_path, lang) => t(lang, "How a live problem becomes bounded work and where the work stops.", "วิธีเปลี่ยนปัญหาจริงให้เป็นงานที่มีขอบเขต และงานหยุดตรงไหน"),
	},
	{
		test: (path) => path === "/problem-first-review",
		area: { en: "Start work with SE Ocean", th: "เริ่มงานกับ SE Ocean" },
		areaPath: "/services/problem-first-read",
		role: (_path, lang) => t(lang, "Paid pilot", "งานนำร่องแบบมีขอบเขต"),
		description: (_path, lang) => t(lang, "A 90-minute review of one recurring organizational problem, with written direction afterward.", "ทบทวนปัญหาองค์กรที่เกิดซ้ำหนึ่งเรื่อง 90 นาที พร้อมบันทึกแนวทางหลังจบงาน"),
	},
	{
		test: (path) => path === "/start",
		area: { en: "Start work with SE Ocean", th: "เริ่มงานกับ SE Ocean" },
		areaPath: "/services/decision-bottleneck-review",
		role: (_path, lang) => t(lang, "Share one bottleneck", "เล่าคอขวดหนึ่งเรื่อง"),
		description: (_path, lang) => t(lang, "Share enough context for Parit to assess fit. Submitting this form is not a purchase.", "เล่าบริบทเท่าที่พอประเมินความเหมาะสม การส่งแบบฟอร์มยังไม่ใช่การซื้อบริการ"),
	},
	{
		test: (path) => path === "/apply" || path.startsWith("/apply/"),
		area: { en: "Start work with SE Ocean", th: "เริ่มงานกับ SE Ocean" },
		areaPath: "/services",
		role: (_path, lang) => t(lang, "Share context", "เล่าบริบทเพื่อเริ่มต้น"),
		description: (_path, lang) => t(lang, "A starting point—not a purchase or proposal commitment.", "จุดเริ่มต้น ไม่ใช่การซื้อบริการหรือข้อผูกมัดว่าจะได้รับข้อเสนอ"),
	},
	{
		test: (path) => path === "/insights" || path === "/blog" || path.startsWith("/blog/"),
		area: { en: "Insights", th: "บทความ" },
		areaPath: "/insights",
		role: (path, lang) => ["/insights", "/blog"].includes(path) ? t(lang, "Article index", "หน้ารวมบทความ") : t(lang, "Full article", "บทความฉบับเต็ม"),
		description: (path, lang) => ["/insights", "/blog"].includes(path)
			? t(lang, "A collection page that leads to complete articles.", "หน้ารวมที่พาไปยังบทความฉบับเต็ม")
			: t(lang, "A complete article, not another index page.", "เนื้อหาฉบับเต็ม ไม่ใช่หน้ารวมลิงก์อีกชั้น"),
	},
	{
		test: (path) => path === "/search",
		area: { en: "Site navigation", th: "เส้นทางภายในเว็บไซต์" },
		areaPath: "/search",
		role: (_path, lang) => t(lang, "Search", "ค้นหา"),
		description: (_path, lang) => t(lang, "Find a full page, tool, case, service, or article by its role.", "ค้นหาหน้าฉบับเต็ม เครื่องมือ กรณีจริง บริการ หรือบทความจากบทบาทของหน้า"),
	},
	{
		test: (path) => path === "/about" || path === "/faq" || path === "/commercial-terms",
		area: { en: "About SE Ocean", th: "เกี่ยวกับ SE Ocean" },
		areaPath: "/about",
		role: (path, lang) => path === "/about" ? t(lang, "Organization", "ข้อมูลองค์กร") : path === "/faq" ? "FAQ" : t(lang, "Commercial terms", "เงื่อนไขการว่าจ้าง"),
		description: (_path, lang) => t(lang, "Reference information about the practice and working relationship.", "ข้อมูลอ้างอิงเกี่ยวกับองค์กรและความสัมพันธ์ในการทำงาน"),
	},
];

export function getNavigationContext(pathname: string, lang: SiteLang): NavigationContext | null {
	const path = cleanPath(pathname);
	if (path === "/") return null;
	const rule = rules.find((item) => item.test(path));
	if (!rule) {
		return {
			areaLabel: t(lang, "SE Ocean", "SE Ocean"),
			areaHref: localizedPath("/", lang),
			roleLabel: t(lang, "Reference page", "หน้าอ้างอิง"),
			roleDescription: t(lang, "A supporting page inside the SE Ocean website.", "หน้าข้อมูลประกอบภายในเว็บไซต์ SE Ocean"),
		};
	}
	return {
		areaLabel: t(lang,rule.area.en,rule.area.th),
		areaHref: localizedPath(rule.areaPath, lang),
		roleLabel: rule.role(path, lang),
		roleDescription: rule.description(path, lang),
	};
}
