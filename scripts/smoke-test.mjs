import {articlePath} from '../src/lib/locale-paths.ts';
import { spawn } from "node:child_process";
import {readFileSync} from 'node:fs';
import {parse} from 'parse5';

const articleHeadlineContracts=new Map(JSON.parse(readFileSync('seed/seed.json','utf8')).content.articles.map(article=>[articlePath({language:article.data.language,slug:article.slug}),article.data.title]));
const htmlText=node=>node.nodeName==='#text'?node.value:(node.childNodes||[]).map(htmlText).join('');

const host = "127.0.0.1";
const port = Number(process.env.SMOKE_PORT ?? 4399);
const origin = process.env.SMOKE_ORIGIN || `http://${host}:${port}`;
if(!['localhost','127.0.0.1'].includes(new URL(origin).hostname))throw new Error('Smoke submissions are restricted to localhost');
const server = process.env.SMOKE_ORIGIN ? undefined : spawn("./node_modules/.bin/astro", ["preview", "--host", host, "--port", String(port)], {
	cwd: process.cwd(),
	stdio: ["ignore", "pipe", "pipe"],
	env: { ...process.env },
});

let serverOutput = "";
server?.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
server?.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServer() {
	for (let attempt = 0; attempt < 60; attempt += 1) {
		if (server && server.exitCode !== null) throw new Error(`Preview exited early.\n${serverOutput}`);
		try {
			const response = await fetch(`${origin}/`, { redirect: "manual" });
			if (response.status === 200) return;
		} catch {
			// Preview is still starting.
		}
		await delay(250);
	}
	throw new Error(`Preview did not become ready.\n${serverOutput}`);
}

async function read(path, init = {}) {
	const response = await fetch(`${origin}${path}`, { redirect: "manual", ...init });
	const body = await response.text();
	return { response, body };
}

const retiredOfferTargets = {
  "/en/services/decision-bottleneck-review": "/en/services#operating-design",
  "/en/services/problem-first-read": "/en/services",
  "/en/services/system-diagnostic": "/en/services#operating-design",
  "/en/services/system-architecture": "/en/services#systems",
  "/en/services/implementation-stewardship": "/en/services#systems",
  "/en/advisory/strategic-decisions": "/en/services#strategy",
  "/en/problem-first-review": "/en/services#operating-design",
  "/en/problems/decision-bottleneck": "/en/services#operating-design",
  "/en/technology-adoption/kit": "/en/services#systems",
  "/en/technology-adoption/lab": "/en/services#systems",
  "/services/decision-bottleneck-review": "/services#operating-design",
  "/services/problem-first-read": "/services",
  "/services/system-diagnostic": "/services#operating-design",
  "/services/system-architecture": "/services#systems",
  "/services/implementation-stewardship": "/services#systems",
  "/advisory/strategic-decisions": "/services#strategy",
  "/problem-first-review": "/services#operating-design",
  "/problems/decision-bottleneck": "/services#operating-design",
  "/technology-adoption/kit": "/services#systems",
  "/technology-adoption/lab": "/services#systems"
};
const experienceContracts = {
  "/en": [
    "When the problem is unclear,",
    "or previous fixes have not helped",
    "/en/services#advisory",
    "/en/services#experience-evidence",
    "your-next-step",
    "data-resource-form"
  ],
  "/": [
    "เมื่อปัญหายังไม่ชัด",
    "หรือลองแก้แล้วก็ยังติดอยู่",
    "/services#advisory",
    "/services#experience-evidence",
    "your-next-step",
    "data-resource-form"
  ],
  "/en/services": [
    "Clarify, design and put the response into practice",
    "Approximately 75 minutes online",
    "strategic-advisory",
    "Strategy the team can act on",
    "strategy",
    "new-work",
    "operating-design",
    "systems"
  ],
  "/services": [
    "คลี่โจทย์ ออกแบบทางแก้ และร่วมลงมือ",
    "สนทนาออนไลน์ประมาณ 75 นาที",
    "strategic-advisory",
    "กลยุทธ์ที่เชื่อมกับการลงมือ",
    "strategy",
    "new-work",
    "operating-design",
    "systems"
  ],
  "/en/about": [
    "Business, people and systems belong in the same conversation",
    "Parit Ritchai’s company",
    "Company Profile"
  ],
  "/about": [
    "ธุรกิจ คน และระบบ เป็นเรื่องที่ต้องคิดไปด้วยกัน",
    "SE Ocean คือบริษัทของปาริศ",
    "Company Profile"
  ],
  "/en/commercial-terms": [
    "Commercial terms",
    "Scope and fees",
    "Technical responsibilities"
  ],
  "/commercial-terms": [
    "เงื่อนไขการร่วมงาน",
    "ขอบเขตและค่าบริการ",
    "ความรับผิดชอบด้านเทคนิค"
  ],
  "/en/start": [
    "Let’s talk about your business",
    "Send to Parit",
    "inquiry-form"
  ],
  "/start": [
    "คุยเรื่องธุรกิจของคุณ",
    "ส่งให้ปาริศอ่าน",
    "inquiry-form"
  ],
  "/en/apply": [
    "Let’s talk about your business",
    "Send to Parit",
    "inquiry-form"
  ],
  "/apply": [
    "คุยเรื่องธุรกิจของคุณ",
    "ส่งให้ปาริศอ่าน",
    "inquiry-form"
  ],
  "/en/learning": [
    "Learn through real work",
    "Discuss team development",
    "data-resource-form"
  ],
  "/learning": [
    "เรียนรู้ไปกับงานจริง",
    "เทรนนิ่ง",
    "data-resource-form"
  ]
};
async function expectPage(path, expected, unexpected = []) {
 const pathname=new URL(path,origin).pathname;
 if(retiredOfferTargets[pathname]){await expectRedirect(path,retiredOfferTargets[pathname]);return;}
 if(experienceContracts[pathname]){expected=experienceContracts[pathname];unexpected=['/','/en'].includes(pathname)?['case-feature-v2','2,500','2,500 บาท']:[];}
 if(/^\/(?:en\/)?blog\//.test(pathname))expected=expected.filter(value=>!['Explore commissionable work','Discuss your project','ดูงานที่จ้างได้','คุยเรื่องที่อยากทำ'].includes(value));
	const { response, body } = await read(path);
	if (response.status !== 200) throw new Error(`${path}: expected 200, received ${response.status}`);
 if(articleHeadlineContracts.has(pathname)){
  let headline;const visit=node=>{if(node.tagName==='h1')headline=htmlText(node);for(const child of node.childNodes||[])visit(child);};visit(parse(body));
  if(headline!==articleHeadlineContracts.get(pathname))throw Error(`${path}: public H1 must match the native CMS article title`);
 }
	if (/^\/(?:en\/)?case-studies\//.test(path) && /<details\b[^>]*\bid="case-full-story"/.test(body)) {
		throw new Error(`${path}: the complete case record must be visible without opening a disclosure`);
	}
	if(pathname==='/sitemap.xml') { unexpected=[...unexpected,...Object.keys(retiredOfferTargets).map(p=>'https://seocean.co.th'+p+'<')]; expected=expected.filter(value=>!retiredOfferTargets[value.replace('https://seocean.co.th','')]); }
	for (const value of expected) {
		if (!body.includes(value)) throw new Error(`${path}: missing ${JSON.stringify(value)}`);
	}
	for (const value of unexpected) {
		if (body.includes(value)) throw new Error(`${path}: unexpectedly included ${JSON.stringify(value)}`);
	}
}

async function expectDiscoveryMetadata(path, { title, description, canonical, alternate }) {
 if(retiredOfferTargets[new URL(path,origin).pathname]){await expectRedirect(path,retiredOfferTargets[new URL(path,origin).pathname]);return;}
	const { response, body } = await read(path);
	if (response.status !== 200) throw new Error(`${path}: expected 200, received ${response.status}`);
	for (const value of [
		`<title>${title} — SE Ocean</title>`,
		`<meta name="description" content="${description}">`,
		`<link rel="canonical" href="${canonical}">`,
		`<meta property="og:url" content="${canonical}">`,
		`<link rel="alternate" hreflang="${alternate.lang}" href="${alternate.href}">`,
	]) {
		if (!body.includes(value)) throw new Error(`${path}: discovery metadata missing ${JSON.stringify(value)}`);
	}
}

async function expectThaiDecisionSurfaceLanguage(path) {
 if(retiredOfferTargets[new URL(path,origin).pathname]){await expectRedirect(path,retiredOfferTargets[new URL(path,origin).pathname]);return;}
	const unexpected = [
		"proof ที่มีอยู่",
		"brief",
		"scenario",
		"cohort",
		"service",
		"proposal",
		"Fit review",
		"Commercial Terms",
		"Decision Risk Self-Assessment",
		"Decision Roundtable",
		"Problem First Read",
		"Cohort fit",
		"Privacy",
		"Invitation",
		"FAQ",
		"automatic",
		"workflow",
		"authority",
		"implementation",
		"Decision-ready",
		"Implementation-ready",
		"Human-Centered Technology Adoption Kit",
		"Applied Adoption Lab",
	];
	const { response, body } = await read(path);
	if (response.status !== 200) throw new Error(`${path}: expected 200, received ${response.status}`);
	const visibleText = body
		.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
		.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
		.replace(/<[^>]+>/g, " ")
		.replace(/&(?:nbsp|amp|quot|#x27);/g, " ");
	for (const value of unexpected) {
		if (visibleText.includes(value)) throw new Error(`${path}: Thai decision surface leaked ${JSON.stringify(value)}`);
	}
}

async function expectRedirect(path, location, status = 301) {
 location=retiredOfferTargets[location]??location;
	const { response } = await read(path);
	if (response.status !== status) throw new Error(`${path}: expected ${status}, received ${response.status}`);
	const actual = response.headers.get("location") ?? "";
	const actualPath = actual.startsWith("http") ? new URL(actual).pathname : actual;
	if (actualPath !== location) throw new Error(`${path}: expected redirect to ${location}, received ${actual}`);
}

async function expectJson(path, validate) {
	const { response, body } = await read(path);
	if (response.status !== 200) throw new Error(`${path}: expected 200, received ${response.status}`);
	const json = JSON.parse(body);
	validate(json, body);
}

let postCounter = 0;

async function expectPost(path, payload, status, expectedError) {
	postCounter += 1;
	const smokeIp = `smoke-${Date.now()}-${process.pid}-${postCounter}`;
	const { response, body } = await read(path, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"cf-connecting-ip": smokeIp,
			"x-forwarded-for": smokeIp,
            "Origin": origin,
		},
		body: JSON.stringify(payload),
	});
	if (response.status !== status) throw new Error(`${path}: expected ${status}, received ${response.status}: ${body}`);
	const json = JSON.parse(body);
	if (expectedError && json.error !== expectedError) {
		throw new Error(`${path}: expected error ${expectedError}, received ${JSON.stringify(json)}`);
	}
	if (!expectedError && !json.ref) {
		throw new Error(`${path}: expected submission ref, received ${JSON.stringify(json)}`);
	}
	return json;
}

const privateLeakPattern = /sprint3-local@example\.com|engagement_inquiries|Context Submissions|_emdash|pending_payment|slip_url/i;

try {
	await waitForServer();

	const pages = [
		["/en", ["Business strategy.", "Business strategy &amp; planning", "New products, services &amp; initiatives", "Organisation &amp; workflow design", "Internal tools &amp; connected systems", "Work at a glance", "A clear direction. A plan to act on.", "data-work-illustration", "Farm Fun Village Organic", "Tell us what you want to work on."]],
		["/", ["ร่วมวางกลยุทธ์", "วางกลยุทธ์และแผนธุรกิจ", "ร่วมพัฒนาผลิตภัณฑ์ บริการ และโครงการใหม่", "ออกแบบองค์กรและการทำงาน", "ออกแบบและสร้างเครื่องมือหรือระบบ", "ภาพของงาน", "ทิศทางชัด แผนพร้อมลงมือ", "data-work-illustration", "ธุรกิจ คน และระบบ", "เล่าสิ่งที่คุณอยากทำ"]],
		["/en/problems", ["One situation we can examine together", "Too many decisions still come back to you.", "Everyone sees the problem", "Eight recurring realities", "Work moves. Decisions do not."]],
		["/problems", ["ตัวอย่างเรื่องที่นำมาทบทวนร่วมกันได้", "มอบหมายงานแล้ว แต่การตัดสินใจยังย้อนกลับมาที่คุณ", "เข้าใจสิ่งที่เกิดขึ้นในองค์กร", "แปดความจริงที่พบบ่อย", "งานเดิน แต่การตัดสินใจไม่เดิน"]],
		["/en/problems/decision-bottleneck", ["Too many decisions still come back to you.", "A better first question", "What you may be seeing", "Work was delegated. Decision safety was not.", "Decision Bottleneck Review", "USD 450 fixed fee", "This is not a company-wide diagnosis"]],
		["/problems/decision-bottleneck", ["เมื่องานยังรอผู้นำตัดสินใจ", "คำถามที่ควรถามก่อน", "สิ่งที่คุณอาจกำลังเห็น", "งานถูกมอบหมายแล้ว แต่ความปลอดภัยในการตัดสินใจยังไม่ถูกมอบตาม", "ทบทวนคอขวดการตัดสินใจ", "15,000 บาท ราคาคงที่", "งานนี้ไม่ใช่การวินิจฉัยทั้งองค์กร"], ["USD 450"]],
		["/en/problems/decisions-do-not-move", ["Work moves. Decisions do not.", "What this does not yet prove", "Evidence worth checking", "The first thing you can buy is not a ready-made answer."]],
		["/problems/decisions-do-not-move", ["งานเดิน แต่การตัดสินใจไม่เดิน", "สิ่งที่ยังพิสูจน์ไม่ได้", "หลักฐานที่ควรตรวจก่อน", "สิ่งที่คุณซื้อได้ก่อน ไม่ใช่คำตอบสำเร็จรูป"]],
		["/en/how-we-think", ["I do not need to know everything at the beginning", "Observation", "Treat constraints as design material", "A responsible answer changes only what the evidence and consequence require", "Help without taking authority", "See how the work proceeds", "Explore cases and evidence", "company-workspace-v2"], ["Farm Fun Village Organic", "Retail-priced input"]],
		["/how-we-think", ["คิดจากธุรกิจ คน และระบบ", "สิ่งที่สังเกตได้", "ใช้ข้อจำกัดเป็นวัสดุในการออกแบบ", "ทางออกที่รับผิดชอบเปลี่ยนเท่าที่จำเป็น", "ช่วยโดยไม่เอาอำนาจการตัดสินใจไป", "ดูว่างานดำเนินต่ออย่างไร", "ดูกรณีจริงและหลักฐาน", "company-workspace-v2"], ["Farm Fun Village Organic", "วัตถุดิบราคาเท่าขายปลีก"]],
		["/en/how-we-work", ["Understand what you want to do.", "Agree the work together", "Hand over work the team can use", "Consider the consequences for people."]],
		["/how-we-work", ["วิธีทำงานร่วมกัน", "ตกลงงานที่จะทำร่วมกัน", "ส่งมอบให้ใช้และพัฒนาต่อ", "คิดถึงผลที่เกิดกับคนด้วย"]],
		["/en/learning", ["Learning &amp; Capability Building", "USD 1,500-3,000"], ["THB"]],
		["/learning", ["Learning &amp; Capability Building", "THB 50,000-100,000"], ["USD"]],
		["/en/decision-risk-self-assessment", ["Decision Risk Self-Assessment", "Show Risk Pattern", "Want to start with this one problem?", "This is an initial pattern, not a diagnosis"]],
		["/decision-risk-self-assessment", ["Decision Risk Self-Assessment", "ดู Risk Pattern", "อยากเริ่มจากปัญหานี้หนึ่งเรื่องหรือไม่", "ผลลัพธ์เป็นเพียง pattern เบื้องต้น"]],
		["/en/problem-naming-tool", ["Name the problem without diagnosing it", "What is happening now?", "What may be producing it", "Nothing is sent from this page."]],
		["/problem-naming-tool", ["เรียกชื่อปัญหาโดยไม่ต้องวินิจฉัย", "ตอนนี้เกิดอะไรขึ้น", "สิ่งที่อาจกำลังสร้างมัน", "ข้อมูลไม่ถูกส่งออกจากหน้านี้"]],
		["/en/one-problem-brief", ["One-Problem Brief", "What has already been tried?", "Which decision is approaching?", "Print / save PDF"]],
		["/one-problem-brief", ["One-Problem Brief", "เคยลองอะไรมาแล้ว", "กำลังจะตัดสินใจเรื่องใด", "พิมพ์ / บันทึก PDF"]],
		["/en/authority", ["Trust the way of seeing", "Real cases", "Problem patterns", "Reasoning artifacts", "private reference"]],
		["/authority", ["เชื่อในวิธีมอง", "กรณีจริง", "Problem patterns", "Reasoning artifacts", "private reference"]],
		["/en/partners/referral-brief", ["Partner Referral Brief", "Sentences worth pausing on", "Refer when", "A permission-safe introduction", "No automatic proposal"]],
		["/partners/referral-brief", ["Partner Referral Brief", "ประโยคที่ควรหยุดฟัง", "ควรแนะนำเมื่อ", "ข้อความแนะนำตัวอย่าง", "ไม่มี automatic proposal"]],
		["/en/decision-roundtable", ["Decision Roundtable", "6–8 people", "90 minutes", "Not recorded", "No room is currently open"]],
		["/decision-roundtable", ["Decision Roundtable", "6–8 คน", "90 นาที", "ไม่บันทึก", "ตอนนี้ยังไม่มีวงที่เปิดรับ"]],
		["/en/decision-gates/before-restructure", ["Synthetic Decision Gate Note", "What is visible", "What may be happening", "What this does not yet prove", "Decision Gate"]],
		["/decision-gates/before-restructure", ["Synthetic Decision Gate Note", "สิ่งที่มองเห็นได้", "สิ่งที่อาจกำลังเกิดขึ้น", "สิ่งนี้ยังไม่ได้พิสูจน์", "Decision Gate"]],
		["/en/authority/synthetic-system-map", ["Synthetic System Map", "What this map may be showing", "What this does not prove", "Before measuring adoption"]],
		["/authority/synthetic-system-map", ["Synthetic System Map", "สิ่งที่แผนผังนี้อาจกำลังบอก", "สิ่งที่ยังสรุปไม่ได้", "ก่อนวัด adoption"]],
		["/en/blog/tools-make-confusion-faster", ["Technology Adoption: Five Boundaries to Clarify Before New Tools Amplify Confusion", "Synthetic Decision Gate", "Speed is not the same as adoption", "View the Synthetic System Map"]],
		["/blog/tools-make-confusion-faster", ["นำเทคโนโลยีมาใช้แล้วงานยิ่งสับสน: 5 ขอบเขตที่ต้องชัดก่อนวัดผลการใช้งาน", "Synthetic Decision Gate", "ความเร็วไม่เท่ากับการนำไปใช้ที่ดี", "ดู Synthetic System Map"]],
		["/en/blog/before-you-adopt-ai", ["AI Adoption at Work: Four Decisions to Make Before Asking Your Team to Use AI", "The tool is not the adoption problem", "review boundary"]],
		["/blog/before-ai-into-work", ["ก่อนนำ AI มาใช้ในองค์กร: กำหนดงาน บทบาท และความรับผิดชอบให้ชัด", "ปัญหาไม่ใช่ตัวเครื่องมืออย่างเดียว", "ความรับผิดชอบ"]],
		["/en/blog/decisions-return-to-leader", ["Founder Bottleneck: Why Decisions Return to the Leader and What to Examine First", "Delegating work is not the same as delegating decision safety", "Explore this with your team", "Discuss your project"]],
		["/blog/founder-bottleneck", ["เจ้าของธุรกิจต้องตัดสินใจทุกเรื่อง: รู้ทันคอขวดและเริ่มกระจายอำนาจให้ทีม", "Founder bottleneck คืออะไร", "ดูงานที่จ้างได้", "คุยเรื่องที่อยากทำ"]],
		["/en/blog/before-costly-change", ["Before Hiring or Restructuring: Test Which Problem", "Ask what the change is expected to relieve", "Start with Problem First Read"]],
		["/blog/before-costly-change", ["ก่อนเพิ่มคนหรือปรับโครงสร้างองค์กร: ตรวจให้ชัดว่าจะแก้ปัญหาอะไร และใครรับภาระเพิ่ม", "ถามให้ชัดว่า การเปลี่ยนนี้ควรช่วยอะไร", "เริ่มจาก Problem First Read"]],
		["/en/blog/ai-adoption-vs-transformation", ["AI Adoption vs AI Transformation: How Much Organizational Change Does Your Business Need?", "Access, adoption, and transformation answer different questions", "Read the primary sources"]],
		["/blog/ai-adoption-vs-transformation", ["AI Adoption กับ AI Transformation ต่างกันอย่างไร: องค์กรควรปรับงานแค่ไหนก่อนลงทุน", "การเข้าถึง การนำมาใช้ และการเปลี่ยนระดับองค์กร ตอบคนละคำถาม", "อ่านต่อจากแหล่งข้อมูลต้นทาง"]],
		["/articles/before-ai-into-work.svg", ["<svg", "Technology earns its place"]],
		["/articles/ai-accountability-undefined.svg", ["<svg", "Accountability still needs a name"]],
		["/articles/decision-path-before-workflow.svg", ["<svg", "The decision path shows where consequence changes"]],
		["/en/technology-adoption", ["Bring technology in without leaving people behind", "Resistance is not always a people problem", "AI adoption in real work", "AI-enabled organizational transformation", "Data platforms, technical build, security, legal work, and enterprise rollout", "Human-Centered Technology Adoption Kit", "Applied Adoption Lab", "30-day operating experiment"], ["A limited number"]],
		["/technology-adoption", ["นำเทคโนโลยีเข้ามา โดยไม่ทำให้คนรู้สึกว่าตัวเองถูกทิ้งไว้ข้างหลัง", "เมื่อการต่อต้านไม่ใช่ปัญหาของคน", "การนำ AI มาใช้กับงานจริง", "การเปลี่ยนระบบองค์กรด้วย AI", "การสร้างระบบข้อมูล แพลตฟอร์ม ความมั่นคงปลอดภัย กฎหมาย", "ชุดเครื่องมือออกแบบการนำเทคโนโลยีไปใช้", "ห้องทดลองการนำเทคโนโลยีไปใช้กับงานจริง", "ชุดทดลองและทบทวน 30 วัน"], ["รับจำนวนจำกัด"]],
		["/en/technology-adoption/kit", ["Human-Centered Technology Adoption Kit", "One purchase, reusable", "Role-impact map", "Request Kit access details"]],
		["/technology-adoption/kit", ["ชุดเครื่องมือออกแบบการนำเทคโนโลยีไปใช้", "ซื้อหนึ่งครั้ง ใช้ซ้ำได้", "แผนที่ผลกระทบต่อบทบาท", "ส่วนนี้คืออะไร", "นำไปใช้อย่างไร", "ช่วยอะไร", "ขอรายละเอียดชุดเครื่องมือ"]],
		["/en/technology-adoption/lab", ["Applied Adoption Lab", "FACILITATED", "30-day operating experiment", "Share the Lab context"]],
		["/technology-adoption/lab", ["ห้องทดลองการนำเทคโนโลยีไปใช้กับงานจริง", "ทำงานร่วมกัน", "ข้อตกลงการนำเทคโนโลยีไปใช้", "แผนทดลองกับงานจริง 30 วัน", "บันทึกการทบทวนและก้าวถัดไป"]],
		["/en/technology-adoption/workbook", ["noindex,follow", "Technology Adoption Working Preview", "Everything stays in your browser", "30-day experiment"]],
		["/technology-adoption/workbook", ["noindex,follow", "ตัวอย่างแบบทำงานสำหรับการนำเทคโนโลยีไปใช้", "ข้อมูลทั้งหมดอยู่ในเบราว์เซอร์", "แผนที่ผลกระทบต่อบทบาท", "พิมพ์ / บันทึก PDF"]],
		["/en/services", ["Choose your project.", "What you receive", "strategy", "new-work", "operating-design", "systems", "Structural Diagnostic Sprint", "AI Workflow Opportunity Scan", "Structural Crisis / Chaos Room"]],
		["/services", ["เลือกงานที่อยากร่วมทำ", "สิ่งที่คุณจะได้รับ", "ไม่มีราคาหรือระยะเวลาตายตัว", "Structural Diagnostic Sprint", "AI Workflow Opportunity Scan"]],
		["/en/services/decision-bottleneck-review", ["Decision Bottleneck Review", "USD 450 fixed fee", "One problem. One decision flow. One responsible next move.", "What you receive", "Not designed for", "This engagement stands alone"]],
		["/services/decision-bottleneck-review", ["ทบทวนคอขวดการตัดสินใจ", "15,000 บาท ราคาคงที่", "หนึ่งปัญหา หนึ่งเส้นทางการตัดสินใจ หนึ่งก้าวถัดไปที่รับผิดชอบ", "สิ่งที่คุณได้รับ", "ไม่เหมาะเมื่อ", "งานนี้จบในตัวเอง"], ["USD 450"]],
		["/en/services/problem-first-read", ["What is a Problem First Read?", "USD 750", "90 minutes", "What you are buying", "See what you receive", "See what this does not include", "What you will hold after the work ends.", "Evidence check plan", "How to use it", "Not a full organizational diagnosis", "Stop, proceed internally, refer elsewhere"]],
		["/services/problem-first-read", ["อ่านปัญหาก่อนตัดสินใจคืออะไร", "25,000 บาท", "90 นาที", "คุณกำลังซื้ออะไร", "ดูสิ่งที่จะได้รับ", "ดูสิ่งที่งานนี้ยังไม่รวม", "หลังจบงาน คุณจะถืออะไรกลับไป", "บันทึกอ่านปัญหา", "รายการหลักฐานที่ควรตรวจต่อ", "นำไปใช้อย่างไร", "ไม่ใช่การวินิจฉัยทั้งองค์กร", "หยุด เดินต่อภายใน ส่งต่อ"]],
		["/en/services/system-diagnostic", ["System Diagnostic", "Focused Diagnostic", "Cross-System Diagnostic", "USD 2,500–5,000", "Current system map", "Evidence-backed problem definition", "Change boundary and action brief"]],
		["/services/system-diagnostic", ["ตรวจระบบเพื่อระบุตำแหน่งของปัญหา", "ตรวจระบบเฉพาะเรื่อง", "ตรวจระบบข้ามหลายฝ่าย", "75,000–150,000 บาท", "แผนภาพระบบที่เกิดขึ้นจริง", "นิยามปัญหาที่มีหลักฐานรองรับ", "ขอบเขตการเปลี่ยนแปลงและข้อสรุปสำหรับลงมือ"]],
		["/en/services/system-architecture", ["System Architecture", "USD 10,000–25,000", "Decision-ready design", "Implementation-ready design", "Priced as a distinct stopping point", "Included in architecture", "Separate capability work when required", "Target system design", "Implementation requirements and sequence", "Acceptance criteria and specialist brief"]],
		["/services/system-architecture", ["ออกแบบระบบที่ต้องเปลี่ยน", "350,000–875,000 บาท", "แบบสำหรับตัดสินใจว่าจะเดินหน้าหรือไม่", "แบบพร้อมให้ทีมอื่นนำไปต่อ", "คิดราคาแยกตามจุดจบนี้", "รวมอยู่ในงานออกแบบ", "แยกเป็นงานเตรียมความพร้อมเมื่อจำเป็น", "แบบระบบการทำงานเป้าหมาย", "ข้อกำหนดและลำดับการนำไปใช้", "เกณฑ์ตรวจรับและโจทย์สำหรับผู้เชี่ยวชาญ"]],
		["/en/services/implementation-stewardship", ["Implementation Stewardship", "15–20% of build budget", "USD 5,000 minimum", "Decision and change record", "Design and acceptance reviews", "Governance handover"]],
		["/services/implementation-stewardship", ["กำกับการนำแบบไปใช้จริง", "ขั้นต่ำ 175,000 บาท", "บันทึกการตัดสินใจและการเปลี่ยนแปลง", "ผลทบทวนแบบและการตรวจรับ", "ชุดส่งต่อการกำกับระบบ"]],
		["/en/advisory/strategic-decisions", ["Strategic Decision Advisory", "USD 3,000–6,000 per month", "Decision memo", "Decision and risk tracker", "Bounded review cadence"]],
		["/advisory/strategic-decisions", ["ที่ปรึกษาการตัดสินใจเชิงกลยุทธ์", "100,000–200,000 บาทต่อเดือน", "บันทึกประกอบการตัดสินใจ", "รายการติดตามการตัดสินใจและความเสี่ยง", "รอบทบทวนที่มีขอบเขต"]],
		["/en/case-studies",["Case studies","Farm Fun Village Organic","Work and reasoning","catalog-feature","evidence boundaries"]],
		["/case-studies",["กรณีศึกษาและบันทึกการทำงาน","Farm Fun Village Organic","catalog-feature","ผลลัพธ์และบทบาทของปาริศ"]],
		["/en/case-studies/agensea", ["AgenSea", "Case study", "Evidence boundary", "What was examined"]],
		["/case-studies/agensea", ["AgenSea", "กรณีศึกษา", "ขอบเขตของหลักฐาน", "สิ่งที่ถูกตรวจ"]],
		["/en/case-studies/trust-under-constraints",["Farm Fun Village Organic","case-workspace-head","Work and deliverables","Outcome and evidence boundary","Founder-reported commercial outcome","not independently audited","Research context","48% of respondents did not know mycotoxins"]],
		["/case-studies/trust-under-constraints",["Farm Fun Village Organic","case-workspace-head","สิ่งที่ลงมือทำและส่งมอบ","ผลลัพธ์กับขอบเขตของหลักฐาน","ยังไม่ได้ตรวจสอบโดยบุคคลที่สาม","สร้างเหตุผลให้ลูกค้าเลือก","บริบทจากงานวิจัย","ผู้ตอบ 48% ไม่รู้จัก mycotoxins"],["ห้ามระบุ","Origin Seed"]],
		["/en/faq", ["Answers should improve the decision", "Before sharing context"]],
		["/faq", ["คำถามก่อนเริ่มร่วมงาน", "ก่อนส่งบริบท"]],
		["/en/about", ["A company for thinking and making together.", "Parit Ritchai’s company", "The client and team", "Specialists involved", "Paritsea"]],
		["/about", ["รู้จัก SE Ocean", "SE Ocean คือบริษัทของปาริศ", "ลูกค้าและทีม", "ผู้เชี่ยวชาญที่ร่วมงาน", "Paritsea"]],
		["/en/apply", ["Parit reviews it personally.", "I am not sure where to begin yet.", "Add more context (optional)", "Send to Parit"]],
		["/apply", ["ปาริศอ่านด้วยตัวเอง", "ฉันยังไม่แน่ใจว่าจะเริ่มตรงไหน", "เพิ่มบริบท (ไม่บังคับ)", "ส่งให้ปาริศอ่าน"]],
		["/en/start", ["What would you like to work on?", "Parit reviews it personally.", "I am not sure where to begin yet.", "Send to Parit"]],
		["/start", ["คุณอยากทำอะไรต่อ?", "ปาริศอ่านด้วยตัวเอง", "ฉันยังไม่แน่ใจว่าจะเริ่มตรงไหน", "ส่งให้ปาริศอ่าน"]],
		["/en/problem-first-review", ["You fixed the problem. Why does it keep coming back?", "Problem First Review", "USD 450", "90-minute review + written direction", "What problem keeps coming back?", "This is not payment."]],
		["/problem-first-review", ["ทบทวนโจทย์ก่อนตัดสินใจ", "ทบทวนปัญหาที่เกิดซ้ำ", "15,000 บาท", "ทบทวน 90 นาที + บันทึกแนวทางเป็นลายลักษณ์อักษร", "ปัญหาอะไรที่กลับมา แม้คุณจะพยายามแก้ไปแล้ว", "การส่งข้อมูลยังไม่ใช่การชำระเงิน"]],
		["/en/apply?interest=decision-roundtable", ["Parit reviews it personally.", "I am not sure where to begin yet."]],
		["/apply?interest=decision-roundtable", ["ปาริศอ่านด้วยตัวเอง", "ฉันยังไม่แน่ใจว่าจะเริ่มตรงไหน"]],
		["/en/apply/thanks?ref=smoke", ["Application received", "SE Ocean", "Parit will read this personally", "within two working days", "not a purchase or a promise that a proposal will follow"], ["smoke"]],
		["/apply/thanks?ref=smoke", ["ได้รับบริบทของคุณแล้ว", "SE Ocean", "ปาริศจะอ่านข้อมูลนี้ด้วยตัวเอง", "ภายใน 2 วันทำการ", "ข้อเสนอว่าจ้าง", "ดูเงื่อนไขการว่าจ้าง"], ["smoke"]],
		["/en/commercial-terms", ["Commercial Terms", "Price architecture", "Problem First Read", "USD 750", "System Diagnostic", "USD 3,000–6,000 per month", "Stopping after one engagement"], ["THB"]],
		["/commercial-terms", ["เงื่อนไขการว่าจ้าง", "โครงสร้างราคาและสิ่งที่จะได้รับ", "อ่านปัญหาก่อนตัดสินใจ", "25,000 บาท", "ตรวจระบบเพื่อระบุตำแหน่งของปัญหา", "100,000–200,000 บาทต่อเดือน", "การหยุดหลังงานหนึ่งระดับ"]],
		["/en/search", ["Find the page you need", "Strategy &amp; plans", "Full problem detail", "Search and orient"]],
		["/search", ["ค้นหาหน้าที่ต้องการ", "กลยุทธ์และแผน", "หน้าปัญหาฉบับเต็ม", "ค้นหาและนำทาง"]],
		["/en/insights", ["Read until the system becomes visible", "Why Organizational Problems Keep Recurring After New Tools and Restructuring"]],
		["/insights", ["บทความและมุมมอง", "แก้ปัญหาธุรกิจไม่ตรงจุด: วิธีแยกอาการออกจากสาเหตุก่อนเลือกทางแก้"]],
		["/en/blog", ["See the system clearly", "Why Organizational Problems Keep Recurring After New Tools and Restructuring", "data-article-language=\"en\""], ["data-article-language=\"th\""]],
		["/blog", ["แก้ปัญหาธุรกิจไม่ตรงจุด: วิธีแยกอาการออกจากสาเหตุก่อนเลือกทางแก้"]],
		["/sitemap.xml", ["https://seocean.co.th/en/start", "https://seocean.co.th/start", "https://seocean.co.th/en/problem-first-review", "https://seocean.co.th/problem-first-review", "https://seocean.co.th/en/problems/decision-bottleneck", "https://seocean.co.th/problems/decision-bottleneck", "https://seocean.co.th/en/services/decision-bottleneck-review", "https://seocean.co.th/services/decision-bottleneck-review", "https://seocean.co.th/en/problems/decisions-do-not-move", "https://seocean.co.th/problems/decisions-do-not-move", "https://seocean.co.th/en/services/problem-first-read", "https://seocean.co.th/services/problem-first-read", "https://seocean.co.th/en/case-studies/trust-under-constraints", "xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\""], ["/en/work-with-us", "/en/booking", "_emdash", "xmlns:xhtml"]],
		["/llms.txt", ["Machine-readable registry", "work clients can commission", "accountable work", "Learning and resources", "Representation guidance"], ["engagement_inquiries", "_emdash", "pending_payment"]],
		["/ai.txt", ["Machine-Readable-Registry", "Client situation -> Value and capabilities", "[Learning]", "Stop, self-handle", "AI Adoption is bounded use in a tool, workflow, use case, or team", "AI Transformation is cross-system operating-model change", "scoped internal-tool implementation", "Technical ownership, acceptance criteria and specialist boundaries", "Structural Diagnostic Sprint", "Private exclusions"], ["engagement_inquiries", "_emdash", "pending_payment"]],
		["/robots.txt", ["Sitemap: https://seocean.co.th/sitemap.xml"], []],
		["/en/booking", ['content="noindex,nofollow"', "Private scheduling"]],
	];

for (const prefix of ['/en', '']) {
        for (const [slug, name] of [
            ['structural-diagnostic-sprint', 'Structural Diagnostic Sprint'],
            ['ai-workflow-opportunity-scan', 'AI Workflow Opportunity Scan'],
            ['structural-crisis-chaos-room', 'Structural Crisis / Chaos Room'],
        ]) pages.push([`${prefix}/services/${slug}`, [name, '"@type":"Service"', `https://seocean.co.th${prefix}/services/${slug}`]]);
        pages.push([`${prefix}/founder`, ['Parit Ritchai', '"@type":"ProfilePage"', 'https://www.linkedin.com/in/parit-ritchai/']]);
        pages.push([`${prefix}/thinking`, ['Farm Fun Village Organic', `https://paritsea.co${prefix==='/en'?'':'/th'}/journal/when-employees-lack-ownership`, `https://paritsea.co${prefix==='/en'?'':'/th'}/journal/room-to-test`]]);
    }
    for (const [path, expected, unexpected = []] of pages) await expectPage(path, expected, unexpected);
 for(const prefix of ['/en', '']) {
  await expectPage(`${prefix}/resources`,['data-resource-form','marketing','business-next-step']);
  await expectPage(`${prefix}/privacy`,['hello@seocean.co.th']);
  await expectPage(`${prefix}/learning`,experienceContracts[`${prefix}/learning`]);
 }
 await expectRedirect("/services/decision-bottleneck-review?entry=legacy","/services?entry=legacy#operating-design");

	await expectDiscoveryMetadata("/en/services/problem-first-read", {
		title: "What is a Problem First Read? A bounded paid first step for one difficult decision.",
		description: "A bounded paid first step for one live problem: pre-read, a 90-minute session, and a 3–5 page decision note within three working days—without claiming a full diagnosis.",
		canonical: "https://seocean.co.th/en/services/problem-first-read",
		alternate: { lang: "th", href: "https://seocean.co.th/services/problem-first-read" },
	});
	await expectDiscoveryMetadata("/en/services/decision-bottleneck-review", {
		title: "Decision Bottleneck Review",
		description: "Bring one area where decisions, approvals, or exceptions keep returning to you. We will help identify why that dependency exists and what is worth changing first.",
		canonical: "https://seocean.co.th/en/services/decision-bottleneck-review",
		alternate: { lang: "th", href: "https://seocean.co.th/services/decision-bottleneck-review" },
	});
	await expectDiscoveryMetadata("/services/decision-bottleneck-review", {
		title: "ทบทวนคอขวดการตัดสินใจ",
		description: "เลือกมาหนึ่งเรื่องที่การตัดสินใจ การอนุมัติ หรือข้อยกเว้นยังย้อนกลับมาที่คุณ เราจะช่วยดูว่าการพึ่งพานี้เกิดจากอะไร และควรทดลองเปลี่ยนตรงไหนก่อน",
		canonical: "https://seocean.co.th/services/decision-bottleneck-review",
		alternate: { lang: "en", href: "https://seocean.co.th/en/services/decision-bottleneck-review" },
	});
	await expectDiscoveryMetadata("/en/start", {
		title: "Discuss your project",
		description: "Share an idea, goal or project with Parit at SE Ocean. Discuss strategy, new initiatives, organisation design or practical systems.",
		canonical: "https://seocean.co.th/en/start",
		alternate: { lang: "th", href: "https://seocean.co.th/start" },
	});
	await expectDiscoveryMetadata("/en/problem-first-review", {
		title: "Problem First Review",
		description: "Bring one recurring organizational problem. We will examine what is actually happening, what may only be a symptom, and what the evidence suggests you should do next.",
		canonical: "https://seocean.co.th/en/problem-first-review",
		alternate: { lang: "th", href: "https://seocean.co.th/problem-first-review" },
	});
	await expectDiscoveryMetadata("/problem-first-review", {
		title: "ทบทวนปัญหาที่เกิดซ้ำ",
		description: "นำปัญหาองค์กรที่กลับมาเกิดซ้ำหนึ่งเรื่องมาให้ดู เราจะช่วยแยกสิ่งที่เกิดขึ้นจริง สิ่งที่อาจเป็นเพียงอาการ และสิ่งที่หลักฐานชี้ว่าควรทำต่อ",
		canonical: "https://seocean.co.th/problem-first-review",
		alternate: { lang: "en", href: "https://seocean.co.th/en/problem-first-review" },
	});
	await expectDiscoveryMetadata("/en/problems/decision-bottleneck", {
		title: "Why do decisions still come back to you?",
		description: "A founder, owner, managing director, or operating leader has a functioning team, yet decisions, approvals, exceptions, and clarifications keep returning to them.",
		canonical: "https://seocean.co.th/en/problems/decision-bottleneck",
		alternate: { lang: "th", href: "https://seocean.co.th/problems/decision-bottleneck" },
	});
	await expectDiscoveryMetadata("/services/problem-first-read", {
		title: "อ่านปัญหาก่อนตัดสินใจคืออะไร: สิ่งที่จะได้รับและสิ่งที่งานนี้ยังไม่อ้าง",
		description: "งานเริ่มต้นแบบมีขอบเขตสำหรับปัญหาจริงหนึ่งเรื่อง: อ่านข้อมูลล่วงหน้า คุย 90 นาที และรับบันทึก 3–5 หน้าภายใน 3 วันทำการ โดยไม่อ้างว่าเป็นการวินิจฉัยเต็มรูปแบบ",
		canonical: "https://seocean.co.th/services/problem-first-read",
		alternate: { lang: "en", href: "https://seocean.co.th/en/services/problem-first-read" },
	});
	await expectDiscoveryMetadata("/problems/leaders-hold-every-exception", {
		title: "มอบหมายงานแล้ว ทำไมเรื่องสำคัญยังกลับมาที่ผู้นำ",
		description: "งานประจำถูกมอบหมายแล้ว แต่เมื่อเคสไม่ตรงกฎ ข้ามทีม หรือมีความเสี่ยงที่มองเห็น ทุกอย่างจะไหลขึ้นมาหาผู้นำคนเดิม ผู้นำจึงเป็นทั้งกลไกความปลอดภัยและจุดที่ทำให้งานรอ",
		canonical: "https://seocean.co.th/problems/leaders-hold-every-exception",
		alternate: { lang: "en", href: "https://seocean.co.th/en/problems/leaders-hold-every-exception" },
	});
	await expectDiscoveryMetadata("/en/blog/decisions-return-to-leader", {
		title: "Founder Bottleneck: Why Decisions Return to the Leader",
		description: "When important decisions keep returning to a founder or leader, the problem may be a missing decision path—not a team that cannot be trusted.",
		canonical: "https://seocean.co.th/en/blog/decisions-return-to-leader",
		alternate: { lang: "th", href: "https://seocean.co.th/blog/founder-bottleneck" },
	});
	await expectDiscoveryMetadata("/en/blog/before-costly-change", {
		title: "Before Hiring or Restructuring: Test the Business Case",
		description: "Before hiring, restructuring, or adding approval, make the expected relief, displaced load, and missing evidence clear enough to test.",
		canonical: "https://seocean.co.th/en/blog/before-costly-change",
		alternate: { lang: "th", href: "https://seocean.co.th/blog/before-costly-change" },
	});
	await expectDiscoveryMetadata("/blog/before-costly-change", {
		title: "ก่อนปรับโครงสร้างองค์กร: ตรวจปัญหาและภาระที่จะเพิ่ม",
		description: "ก่อนเพิ่มคน ปรับโครงสร้าง หรือเพิ่มขั้นอนุมัติ ควรแยกสิ่งที่การเปลี่ยนจะช่วย สิ่งที่อาจย้ายภาระ และหลักฐานที่ยังขาดให้ชัดก่อน.",
		canonical: "https://seocean.co.th/blog/before-costly-change",
		alternate: { lang: "en", href: "https://seocean.co.th/en/blog/before-costly-change" },
	});
	await expectDiscoveryMetadata("/en/blog/ai-adoption-vs-transformation", {
		title: "AI Adoption vs AI Transformation: Choose the Right Scope",
		description: "AI access, adoption, and transformation describe different scopes of change. Learn how to choose a responsible next step without buying a bigger programme than evidence supports.",
		canonical: "https://seocean.co.th/en/blog/ai-adoption-vs-transformation",
		alternate: { lang: "th", href: "https://seocean.co.th/blog/ai-adoption-vs-transformation" },
	});
	await expectDiscoveryMetadata("/blog/ai-adoption-vs-transformation", {
		title: "AI Adoption กับ AI Transformation: องค์กรควรเปลี่ยนแค่ไหน",
		description: "การมี AI ใช้ การนำ AI มาใช้ในงานจริง และการเปลี่ยนระดับองค์กร เป็นการเปลี่ยนคนละขอบเขต เริ่มจากระดับที่หลักฐานรองรับก่อน ไม่จำเป็นต้องซื้อโครงการใหญ่เกินจำเป็น.",
		canonical: "https://seocean.co.th/blog/ai-adoption-vs-transformation",
		alternate: { lang: "en", href: "https://seocean.co.th/en/blog/ai-adoption-vs-transformation" },
	});

	for (const path of [
		"/problem-first-review",
		"/start",
		"/problems/decision-bottleneck",
		"/services/decision-bottleneck-review",
		"/services",
		"/services/problem-first-read",
		"/services/system-diagnostic",
		"/services/system-architecture",
		"/services/implementation-stewardship",
		"/advisory/strategic-decisions",
		"/technology-adoption",
		"/technology-adoption/kit",
		"/technology-adoption/lab",
		"/apply",
		"/apply?interest=decision-roundtable",
		"/apply/thanks?ref=smoke",
	]) await expectThaiDecisionSurfaceLanguage(path);

	await expectJson("/knowledge.json", (json, body) => {
		if (json.canonicalDomain !== "https://seocean.co.th") throw new Error("knowledge.json: canonicalDomain mismatch");
		if (!Array.isArray(json.entities) || json.entities.length < 50) throw new Error("knowledge.json: entity count too low");
		if (!json.entities.some((entity) => entity.url === "https://seocean.co.th/en/search")) {
			throw new Error("knowledge.json: missing search entity");
		}
		if (!json.entities.some((entity) => entity.url === "https://seocean.co.th/en/case-studies/agensea")) {
			throw new Error("knowledge.json: missing case-study detail entity");
		}
		for (const language of ["en", "th"]) {
            const faqs = json.entities.filter(entity => entity.type === "faq" && entity.language === language);
            if (faqs.length < 2) throw new Error(`knowledge.json: FAQ records sharing a URL were lost for ${language}`);
        }
        if (privateLeakPattern.test(body)) throw new Error("knowledge.json: private data leak pattern found");
	});

	await expectRedirect("/en/work-with-us/reality-mapping", "/en/services/system-diagnostic");
	await expectRedirect("/en/work-with-us/systems-architecture", "/en/services/system-architecture");
	await expectRedirect("/en/work-with-us/implementation-stewardship", "/en/services/implementation-stewardship");
	await expectRedirect("/en/work-with-us/strategic-advisory", "/en/advisory/strategic-decisions");
	await expectRedirect("/en/services/system-clarity-review", "/en/services/problem-first-read");
	await expectRedirect("/en/services/ai-workflow-architecture", "/en/services/system-architecture");
	await expectRedirect("/en/services/search-discovery-systems", "/en/services/system-architecture");
	await expectRedirect("/en/case-studies/farm-fun-village-organic", "/en/case-studies/trust-under-constraints");
	await expectRedirect("/case-studies/farm-fun-village-organic", "/case-studies/trust-under-constraints");
	await expectRedirect("/en/advisory/strategic-systems", "/en/advisory/strategic-decisions");
	await expectRedirect("/services/search-discovery-systems", "/services/system-architecture");
	await expectRedirect("/en/contact", "/en/apply");
	await expectRedirect("/en/problems/same-problems-return", "/en/problems/different-explanations-same-problem");
	await expectRedirect("/en/problems/ai-adoption-unclear", "/en/problems/tools-accelerate-confusion");
	await expectRedirect("/problems/workflow-creates-activity", "/problems/decisions-do-not-move");
	await expectRedirect("/problems/leaders-become-bottlenecks", "/problems/leaders-hold-every-exception");
	await expectRedirect("/en/services/life-decision", "/en/advisory/strategic-decisions");
	await expectRedirect("/en/blog/wrong-business-problem", "/blog/wrong-business-problem");
	await expectRedirect("/sitemap-pages.xml", "/sitemap.xml");

	const admin = await fetch(`${origin}/_emdash/admin`, { redirect: "manual" });
	if (admin.status !== 302) throw new Error(`/_emdash/admin: expected auth redirect, received ${admin.status}`);

	await expectPost("/api/inquiries", {}, 400, "required_fields");
	await expectPost("/api/inquiries", {
		name: "Smoke Test",
		email: "smoke@example.test",
		country: "TH",
		interest: "invalid",
		situation: "Smoke test context",
	}, 400, "invalid_interest");
	await expectPost("/api/inquiries", {
		name: "Smoke Test",
		email: "smoke@example.test",
		interest: "not-sure",
		problem_context: "Smoke test context submission for local verification only.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Decision Bottleneck Smoke Test",
		email: "bottleneck-smoke@example.test",
		organization: "SE Ocean QA",
		interest: "decision-bottleneck-review",
		problem_context: "A recurring approval keeps returning to the founder during local verification.",
		tried: "Documented an approval threshold.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Problem First Pilot Smoke Test",
		email: "problem-first-pilot@example.test",
		organization: "SE Ocean QA",
		role: "Managing Director",
		interest: "problem-first-review",
		problem_context: "The same operational issue returned after prior changes during local verification.",
		tried: "Changed a process and replaced a tool.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Adoption Smoke Test",
		email: "adoption-smoke@example.test",
		organization: "SE Ocean QA",
		country: "TH",
		interest: "applied-adoption-lab",
		decision_state: "change-pending",
		problem_context: "Smoke test technology adoption inquiry for local verification only.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Assessment Smoke Test",
		email: "assessment-smoke@example.test",
		organization: "SE Ocean QA",
		country: "TH",
		interest: "decision-risk-self-assessment",
		situation: "Decision Risk Self-Assessment smoke test result for local verification only.",
		desired_outcome: "Verify assessment lead capture interest.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Roundtable Smoke Test",
		email: "roundtable-smoke@example.test",
		organization: "SE Ocean QA",
		country: "TH",
		interest: "decision-roundtable",
		decision_state: "problem-unclear",
		problem_context: "Register interest in a future roundtable without sharing confidential context.",
		language: "en",
	}, 201);

 const guideEmail=`resource-${Date.now()}@example.test`;
 await expectPost('/api/resource-requests',{},400,'invalid_email');
 await expectPost('/api/resource-requests',null,400,'invalid_json');
 await expectPost('/api/resource-requests',{email:guideEmail,resource:'unknown'},400,'invalid_resource');
 await expectPost('/api/resource-requests',{email:guideEmail,resource:'business-next-step',marketing_opt_in:'yes'},400,'invalid_consent');
 for(const [language,marketing_opt_in] of [['th',false],['en',true]]){
  const {response,body}=await read('/api/resource-requests',{method:'POST',headers:{'Content-Type':'application/json',Origin:origin,'cf-connecting-ip':`guide-smoke-${Date.now()}-${language}`},body:JSON.stringify({email:guideEmail,resource:'business-next-step',language,marketing_opt_in,source:"/resources?private=not-stored"})});
  if(response.status!==201)throw new Error(`Guide capture ${response.status}: ${body}`);
  const result=JSON.parse(body);if(!result.download?.startsWith('/_emdash/api/media/file/')||!result.download.endsWith(`se-ocean-business-next-step-${language}.pdf`))throw new Error('Wrong CMS guide language');
 }
 const crossOrigin=await read('/api/resource-requests',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://example.test'},body:JSON.stringify({email:guideEmail,resource:'business-next-step'})});
 if(crossOrigin.response.status!==403)throw new Error('Guide capture must reject cross-origin requests');
 for(const language of ['en','th'])for(const file of ['company-profile','business-next-step']){
  const response=await fetch(`${origin}/downloads/se-ocean-${file}-${language}.pdf`);const body=await response.text();if(response.status!==200||!body.startsWith('%PDF'))throw new Error('Missing PDF download: '+file+' '+language);
 }
 console.log('Resource capture API contracts and bilingual PDF downloads passed. Local test email: '+guideEmail);

	console.log(`Smoke tests passed: ${pages.length} pages/files, 1 knowledge registry, 17 redirects, 1 admin redirect, 8 API contracts.`);
} finally {
	server?.kill("SIGTERM");
}
