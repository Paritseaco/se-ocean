import { spawn } from "node:child_process";

const host = "127.0.0.1";
const port = Number(process.env.SMOKE_PORT ?? 4399);
const origin = `http://${host}:${port}`;
const server = spawn("./node_modules/.bin/astro", ["preview", "--host", host, "--port", String(port)], {
	cwd: process.cwd(),
	stdio: ["ignore", "pipe", "pipe"],
	env: { ...process.env, PATH: `/opt/homebrew/bin:${process.env.PATH ?? ""}` },
});

let serverOutput = "";
server.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServer() {
	for (let attempt = 0; attempt < 60; attempt += 1) {
		if (server.exitCode !== null) throw new Error(`Preview exited early.\n${serverOutput}`);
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

async function expectPage(path, expected, unexpected = []) {
	const { response, body } = await read(path);
	if (response.status !== 200) throw new Error(`${path}: expected 200, received ${response.status}`);
	for (const value of expected) {
		if (!body.includes(value)) throw new Error(`${path}: missing ${JSON.stringify(value)}`);
	}
	for (const value of unexpected) {
		if (body.includes(value)) throw new Error(`${path}: unexpectedly included ${JSON.stringify(value)}`);
	}
}

async function expectDiscoveryMetadata(path, { title, description, canonical, alternate }) {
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
		["/", ["Too many decisions still come back to you.", "Decision Bottleneck Review", "USD 450 fixed fee", "Same symptom, different causes", "Farm Fun Village Organic", "Not every difficult problem starts with a founder bottleneck", "What keeps coming back to you?"]],
		["/th", ["มอบหมายงานแล้ว แต่การตัดสินใจยังย้อนกลับมาที่คุณ", "ทบทวนคอขวดการตัดสินใจ", "15,000 บาท ราคาคงที่", "อาการเดียวกัน สาเหตุต่างกัน", "Farm Fun Village Organic", "ไม่ใช่ทุกปัญหาจะเริ่มที่ผู้นำ", "เรื่องอะไรที่ไม่ควรต้องย้อนกลับมาหาคุณบ่อยขนาดนี้"], ["USD 450"]],
		["/problems", ["Current commercial focus", "Too many decisions still come back to you.", "Everyone sees the problem", "Eight recurring realities", "Work moves. Decisions do not."]],
		["/th/problems", ["ปัญหาหลักที่กำลังทดสอบกับตลาด", "มอบหมายงานแล้ว แต่การตัดสินใจยังย้อนกลับมาที่คุณ", "ทุกคนเห็นว่ามีปัญหา", "แปดความจริงที่พบบ่อย", "งานเดิน แต่การตัดสินใจไม่เดิน"]],
		["/problems/decision-bottleneck", ["Too many decisions still come back to you.", "A better first question", "What you may be seeing", "Work was delegated. Decision safety was not.", "Decision Bottleneck Review", "USD 450 fixed fee", "This is not a company-wide diagnosis"]],
		["/th/problems/decision-bottleneck", ["มอบหมายงานแล้ว แต่การตัดสินใจยังย้อนกลับมาที่คุณ", "คำถามที่ควรถามก่อน", "สิ่งที่คุณอาจกำลังเห็น", "งานถูกมอบหมายแล้ว แต่ความปลอดภัยในการตัดสินใจยังไม่ถูกมอบตาม", "ทบทวนคอขวดการตัดสินใจ", "15,000 บาท ราคาคงที่", "งานนี้ไม่ใช่การวินิจฉัยทั้งองค์กร"], ["USD 450"]],
		["/problems/decisions-do-not-move", ["Work moves. Decisions do not.", "What this does not yet prove", "Evidence worth checking", "The first thing you can buy is not a ready-made answer."]],
		["/th/problems/decisions-do-not-move", ["งานเดิน แต่การตัดสินใจไม่เดิน", "สิ่งที่ยังพิสูจน์ไม่ได้", "หลักฐานที่ควรตรวจก่อน", "สิ่งที่คุณซื้อได้ก่อน ไม่ใช่คำตอบสำเร็จรูป"]],
		["/how-we-think", ["I do not need to know everything at the beginning", "Observation", "Treat constraints as design material", "A responsible answer changes only what the evidence and consequence require", "Help without taking authority", "See how the work proceeds", "Explore cases and evidence", "Core thinking"], ["Farm Fun Village Organic", "Retail-priced input"]],
		["/th/how-we-think", ["ฉันไม่จำเป็นต้องรู้ทุกอย่างตั้งแต่ต้น", "สิ่งที่สังเกตได้", "ใช้ข้อจำกัดเป็นวัสดุในการออกแบบ", "ทางออกที่รับผิดชอบเปลี่ยนเท่าที่จำเป็น", "ช่วยโดยไม่เอาอำนาจการตัดสินใจไป", "ดูว่างานดำเนินต่ออย่างไร", "ดูกรณีจริงและหลักฐาน", "วิธีคิดฉบับเต็ม"], ["Farm Fun Village Organic", "วัตถุดิบราคาเท่าขายปลีก"]],
		["/how-we-work", ["Begin with what is actually happening", "From an unnamed difficulty", "The reading discipline", "Responsibility without taking agency"]],
		["/th/how-we-work", ["เริ่มจากสิ่งที่เกิดขึ้นจริง", "จากเรื่องที่ยังพูดไม่ออก", "วิธีอ่านปัญหา", "ช่วยตัดสินใจ โดยไม่ดึงอำนาจตัดสินใจไปจากคุณ"]],
		["/learning", ["Learning &amp; Capability Building", "USD 1,500-3,000"], ["THB"]],
		["/th/learning", ["Learning &amp; Capability Building", "THB 50,000-100,000"], ["USD"]],
		["/decision-risk-self-assessment", ["Decision Risk Self-Assessment", "Show Risk Pattern", "Want to start with this one problem?", "This is an initial pattern, not a diagnosis"]],
		["/th/decision-risk-self-assessment", ["Decision Risk Self-Assessment", "ดู Risk Pattern", "อยากเริ่มจากปัญหานี้หนึ่งเรื่องหรือไม่", "ผลลัพธ์เป็นเพียง pattern เบื้องต้น"]],
		["/problem-naming-tool", ["Name the problem without diagnosing it", "What is happening now?", "What may be producing it", "Nothing is sent from this page."]],
		["/th/problem-naming-tool", ["เรียกชื่อปัญหาโดยไม่ต้องวินิจฉัย", "ตอนนี้เกิดอะไรขึ้น", "สิ่งที่อาจกำลังสร้างมัน", "ข้อมูลไม่ถูกส่งออกจากหน้านี้"]],
		["/one-problem-brief", ["One-Problem Brief", "What has already been tried?", "Which decision is approaching?", "Print / save PDF"]],
		["/th/one-problem-brief", ["One-Problem Brief", "เคยลองอะไรมาแล้ว", "กำลังจะตัดสินใจเรื่องใด", "พิมพ์ / บันทึก PDF"]],
		["/authority", ["Trust the way of seeing", "Real cases", "Problem patterns", "Reasoning artifacts", "private reference"]],
		["/th/authority", ["เชื่อในวิธีมอง", "กรณีจริง", "Problem patterns", "Reasoning artifacts", "private reference"]],
		["/partners/referral-brief", ["Partner Referral Brief", "Sentences worth pausing on", "Refer when", "A permission-safe introduction", "No automatic proposal"]],
		["/th/partners/referral-brief", ["Partner Referral Brief", "ประโยคที่ควรหยุดฟัง", "ควรแนะนำเมื่อ", "ข้อความแนะนำตัวอย่าง", "ไม่มี automatic proposal"]],
		["/decision-roundtable", ["Decision Roundtable", "6–8 people", "90 minutes", "Not recorded", "No room is currently open"]],
		["/th/decision-roundtable", ["Decision Roundtable", "6–8 คน", "90 นาที", "ไม่บันทึก", "ตอนนี้ยังไม่มีวงที่เปิดรับ"]],
		["/decision-gates/before-restructure", ["Synthetic Decision Gate Note", "What is visible", "What may be happening", "What this does not yet prove", "Decision Gate"]],
		["/th/decision-gates/before-restructure", ["Synthetic Decision Gate Note", "สิ่งที่มองเห็นได้", "สิ่งที่อาจกำลังเกิดขึ้น", "สิ่งนี้ยังไม่ได้พิสูจน์", "Decision Gate"]],
		["/authority/synthetic-system-map", ["Synthetic System Map", "What this map may be showing", "What this does not prove", "Before measuring adoption"]],
		["/th/authority/synthetic-system-map", ["Synthetic System Map", "สิ่งที่แผนผังนี้อาจกำลังบอก", "สิ่งที่ยังสรุปไม่ได้", "ก่อนวัด adoption"]],
		["/blog/tools-make-confusion-faster", ["When Tools Make Old Confusion Faster", "Synthetic Decision Gate", "Speed is not the same as adoption", "View the Synthetic System Map"]],
		["/th/blog/tools-make-confusion-faster-th", ["เมื่อเครื่องมือทำให้ความสับสนเดิมเร็วขึ้น", "Synthetic Decision Gate", "ความเร็วไม่เท่ากับการนำไปใช้ที่ดี", "ดู Synthetic System Map"]],
		["/blog/before-you-adopt-ai", ["Before You Ask People to Adopt AI", "The tool is not the adoption problem", "review boundary"]],
		["/th/blog/before-ai-into-work", ["ก่อนบังคับให้คนใช้ AI", "ปัญหาไม่ใช่ตัวเครื่องมืออย่างเดียว", "ความรับผิดชอบ"]],
		["/blog/decisions-return-to-leader", ["Why Important Decisions Keep Returning to One Leader", "Delegating work is not the same as delegating decision safety", "Explore problem patterns", "Share a live situation"]],
		["/th/blog/founder-bottleneck", ["เจ้าของธุรกิจต้องตัดสินใจทุกเรื่อง", "Founder bottleneck คืออะไร", "ดูปัญหาที่ SE Ocean ช่วยอ่าน", "มีโจทย์จริงที่อยากเล่า"]],
		["/blog/before-costly-change", ["Before You Hire, Restructure, or Add Approval", "Ask what the change is expected to relieve", "Start with Problem First Read"]],
		["/th/blog/before-costly-change-th", ["ก่อนเพิ่มคน ปรับโครงสร้าง หรือเพิ่มขั้นอนุมัติ", "ถามให้ชัดว่า การเปลี่ยนนี้ควรช่วยอะไร", "เริ่มจาก Problem First Read"]],
		["/blog/ai-adoption-vs-transformation", ["AI Adoption vs AI Transformation: What Actually Changes?", "Access, adoption, and transformation answer different questions", "Read the primary sources"]],
		["/th/blog/ai-adoption-vs-transformation-th", ["AI Adoption กับ AI Transformation ต่างกันอย่างไร", "การเข้าถึง การนำมาใช้ และการเปลี่ยนระดับองค์กร ตอบคนละคำถาม", "อ่านต่อจากแหล่งข้อมูลต้นทาง"]],
		["/articles/before-ai-into-work.svg", ["<svg", "Technology earns its place"]],
		["/articles/ai-accountability-undefined.svg", ["<svg", "Accountability still needs a name"]],
		["/articles/decision-path-before-workflow.svg", ["<svg", "The decision path shows where consequence changes"]],
		["/technology-adoption", ["Bring technology in without leaving people behind", "Resistance is not always a people problem", "AI adoption in real work", "AI-enabled organizational transformation", "Data platforms, technical build, security, legal work, and enterprise rollout", "Human-Centered Technology Adoption Kit", "Applied Adoption Lab", "30-day operating experiment"], ["A limited number"]],
		["/th/technology-adoption", ["นำเทคโนโลยีเข้ามา โดยไม่ทำให้คนรู้สึกว่าตัวเองถูกทิ้งไว้ข้างหลัง", "เมื่อการต่อต้านไม่ใช่ปัญหาของคน", "การนำ AI มาใช้กับงานจริง", "การเปลี่ยนระบบองค์กรด้วย AI", "การสร้างระบบข้อมูล แพลตฟอร์ม ความมั่นคงปลอดภัย กฎหมาย", "ชุดเครื่องมือออกแบบการนำเทคโนโลยีไปใช้", "ห้องทดลองการนำเทคโนโลยีไปใช้กับงานจริง", "ชุดทดลองและทบทวน 30 วัน"], ["รับจำนวนจำกัด"]],
		["/technology-adoption/kit", ["Human-Centered Technology Adoption Kit", "One purchase, reusable", "Role-impact map", "Request Kit access details"]],
		["/th/technology-adoption/kit", ["ชุดเครื่องมือออกแบบการนำเทคโนโลยีไปใช้", "ซื้อหนึ่งครั้ง ใช้ซ้ำได้", "แผนที่ผลกระทบต่อบทบาท", "ส่วนนี้คืออะไร", "นำไปใช้อย่างไร", "ช่วยอะไร", "ขอรายละเอียดชุดเครื่องมือ"]],
		["/technology-adoption/lab", ["Applied Adoption Lab", "FACILITATED", "30-day operating experiment", "Share the Lab context"]],
		["/th/technology-adoption/lab", ["ห้องทดลองการนำเทคโนโลยีไปใช้กับงานจริง", "ทำงานร่วมกัน", "ข้อตกลงการนำเทคโนโลยีไปใช้", "แผนทดลองกับงานจริง 30 วัน", "บันทึกการทบทวนและก้าวถัดไป"]],
		["/technology-adoption/workbook", ["noindex,follow", "Technology Adoption Working Preview", "Everything stays in your browser", "30-day experiment"]],
		["/th/technology-adoption/workbook", ["noindex,follow", "ตัวอย่างแบบทำงานสำหรับการนำเทคโนโลยีไปใช้", "ข้อมูลทั้งหมดอยู่ในเบราว์เซอร์", "แผนที่ผลกระทบต่อบทบาท", "พิมพ์ / บันทึก PDF"]],
		["/services", ["Current commercial experiment", "Decision Bottleneck Review", "USD 450 fixed fee", "Commissionable work", "Problem First Read", "System Diagnostic", "System Architecture", "Implementation Stewardship", "Strategic Decision Advisory", "What you can carry forward"]],
		["/th/services", ["ข้อเสนอที่กำลังทดสอบกับตลาด", "ทบทวนคอขวดการตัดสินใจ", "15,000 บาท ราคาคงที่", "งานที่ว่าจ้างได้", "อ่านปัญหาก่อนตัดสินใจ", "ตรวจระบบเพื่อระบุตำแหน่งของปัญหา", "ออกแบบระบบที่ต้องเปลี่ยน", "กำกับการนำแบบไปใช้จริง", "ที่ปรึกษาการตัดสินใจเชิงกลยุทธ์", "เมื่อจบงาน คุณจะถืออะไรไปใช้ต่อ"], ["USD 450"]],
		["/services/decision-bottleneck-review", ["Decision Bottleneck Review", "USD 450 fixed fee", "One problem. One decision flow. One responsible next move.", "What you receive", "Not designed for", "This engagement stands alone"]],
		["/th/services/decision-bottleneck-review", ["ทบทวนคอขวดการตัดสินใจ", "15,000 บาท ราคาคงที่", "หนึ่งปัญหา หนึ่งเส้นทางการตัดสินใจ หนึ่งก้าวถัดไปที่รับผิดชอบ", "สิ่งที่คุณได้รับ", "ไม่เหมาะเมื่อ", "งานนี้จบในตัวเอง"], ["USD 450"]],
		["/services/problem-first-read", ["What is a Problem First Read?", "USD 750", "90 minutes", "What you are buying", "See what you receive", "See what this does not include", "What you will hold after the work ends.", "Evidence check plan", "How to use it", "Not a full organizational diagnosis", "Stop, proceed internally, refer elsewhere"]],
		["/th/services/problem-first-read", ["อ่านปัญหาก่อนตัดสินใจคืออะไร", "25,000 บาท", "90 นาที", "คุณกำลังซื้ออะไร", "ดูสิ่งที่จะได้รับ", "ดูสิ่งที่งานนี้ยังไม่รวม", "หลังจบงาน คุณจะถืออะไรกลับไป", "บันทึกอ่านปัญหา", "รายการหลักฐานที่ควรตรวจต่อ", "นำไปใช้อย่างไร", "ไม่ใช่การวินิจฉัยทั้งองค์กร", "หยุด เดินต่อภายใน ส่งต่อ"]],
		["/services/system-diagnostic", ["System Diagnostic", "Focused Diagnostic", "Cross-System Diagnostic", "USD 2,500–5,000", "Current system map", "Evidence-backed problem definition", "Change boundary and action brief"]],
		["/th/services/system-diagnostic", ["ตรวจระบบเพื่อระบุตำแหน่งของปัญหา", "ตรวจระบบเฉพาะเรื่อง", "ตรวจระบบข้ามหลายฝ่าย", "75,000–150,000 บาท", "แผนภาพระบบที่เกิดขึ้นจริง", "นิยามปัญหาที่มีหลักฐานรองรับ", "ขอบเขตการเปลี่ยนแปลงและข้อสรุปสำหรับลงมือ"]],
		["/services/system-architecture", ["System Architecture", "USD 10,000–25,000", "Decision-ready design", "Implementation-ready design", "Priced as a distinct stopping point", "Included in architecture", "Separate capability work when required", "Target system design", "Implementation requirements and sequence", "Acceptance criteria and specialist brief"]],
		["/th/services/system-architecture", ["ออกแบบระบบที่ต้องเปลี่ยน", "350,000–875,000 บาท", "แบบสำหรับตัดสินใจว่าจะเดินหน้าหรือไม่", "แบบพร้อมให้ทีมอื่นนำไปต่อ", "คิดราคาแยกตามจุดจบนี้", "รวมอยู่ในงานออกแบบ", "แยกเป็นงานเตรียมความพร้อมเมื่อจำเป็น", "แบบระบบการทำงานเป้าหมาย", "ข้อกำหนดและลำดับการนำไปใช้", "เกณฑ์ตรวจรับและโจทย์สำหรับผู้เชี่ยวชาญ"]],
		["/services/implementation-stewardship", ["Implementation Stewardship", "15–20% of build budget", "USD 5,000 minimum", "Decision and change record", "Design and acceptance reviews", "Governance handover"]],
		["/th/services/implementation-stewardship", ["กำกับการนำแบบไปใช้จริง", "ขั้นต่ำ 175,000 บาท", "บันทึกการตัดสินใจและการเปลี่ยนแปลง", "ผลทบทวนแบบและการตรวจรับ", "ชุดส่งต่อการกำกับระบบ"]],
		["/advisory/strategic-decisions", ["Strategic Decision Advisory", "USD 3,000–6,000 per month", "Decision memo", "Decision and risk tracker", "Bounded review cadence"]],
		["/th/advisory/strategic-decisions", ["ที่ปรึกษาการตัดสินใจเชิงกลยุทธ์", "100,000–200,000 บาทต่อเดือน", "บันทึกประกอบการตัดสินใจ", "รายการติดตามการตัดสินใจและความเสี่ยง", "รอบทบทวนที่มีขอบเขต"]],
		["/case-studies", ["Inside what looks impossible", "Farm Fun Village Organic", "CASE 01", "New value emerges when something customers could not see", "This case does not define all of SE Ocean", "How the case library grows"]],
		["/th/case-studies", ["หลายสิ่งที่ดูเหมือนไม่มีทางออก", "Farm Fun Village Organic", "กรณีจริง 01", "คุณค่าใหม่เกิดขึ้นเมื่อสิ่งที่ลูกค้าเคยมองไม่เห็น", "เคสนี้ไม่ได้อธิบายงานทั้งหมดของ SE Ocean", "คลังกรณีจะเติบโตอย่างไร"]],
		["/case-studies/agensea", ["AgenSea", "Founder practice context", "Evidence boundary", "What was examined"]],
		["/th/case-studies/agensea", ["AgenSea", "Founder practice context", "ขอบเขตของหลักฐาน", "สิ่งที่ถูกตรวจ"]],
		["/case-studies/trust-under-constraints", ["Case 01", "From technology and systems into a dried-chili business", "give people a reason to choose one dried-chili brand", "buyers had little language of differentiation", "Making hidden demand visible", "The task was not to take demand from another brand", "Demand did not begin by asking whether people would pay more", "Research context", "48% of respondents did not know mycotoxins", "What became real"], ["Evidence boundary", "Do not identify", "Origin Seed"]],
		["/th/case-studies/trust-under-constraints", ["กรณีจริง 01", "จากโลกของ Tech และระบบ", "ทำให้คนเห็นเหตุผลในการเลือกพริกแห้งยี่ห้อหนึ่ง", "ผู้บริโภคยังไม่มีภาษาใช้แยกความแตกต่าง", "สร้าง demand ที่ยังไม่มีภาษาเรียก", "โจทย์ไม่ใช่แย่งลูกค้าจากยี่ห้ออื่น", "Demand ไม่ได้เริ่มจากถามว่าลูกค้ายอมจ่ายเพิ่มไหม", "บริบทจากงานวิจัย", "ผู้ตอบ 48% ไม่รู้จัก mycotoxins", "สิ่งที่เกิดขึ้นจริง"], ["ขอบเขตของหลักฐาน", "ห้ามระบุ", "Origin Seed"]],
		["/faq", ["Answers should improve the decision", "Before sharing context"]],
		["/th/faq", ["คำตอบควรช่วยให้ตัดสินใจดีขึ้น", "ก่อนส่งบริบท"]],
		["/about", ["Independent decision &amp; operating systems practice", "Founder-led", "The organization holds", "Explore real cases and practice contexts", "Trust may take time", "within two working days", "YouTube", "Paritsea Journal", "LinkedIn", "https://www.linkedin.com/in/parit-ritchai/"], ["parit-ritchai-8b3a80324"]],
		["/th/about", ["Independent decision &amp; operating systems practice", "Founder-led", "องค์กรถือ", "ดูกรณีจริงและบริบทของงาน", "ความไว้วางใจอาจต้องใช้เวลา", "ภายใน 2 วันทำการ", "YouTube", "Paritsea Journal", "LinkedIn", "https://www.linkedin.com/in/parit-ritchai/"], ["parit-ritchai-8b3a80324"]],
		["/apply", ["Parit reads every message personally", "You do not need to be ready to explain everything today", "one to three sentences", "Add supporting context (optional)", "usually within two working days", "YouTube", "Paritsea Journal", "LinkedIn", "https://www.linkedin.com/in/parit-ritchai/"], ["parit-ritchai-8b3a80324"]],
		["/th/apply", ["ปาริศอ่านทุกข้อความด้วยตัวเอง", "ไม่จำเป็นต้องพร้อมเล่าทุกอย่างในวันนี้", "ไม่ต้องเตรียมข้อมูลตั้งต้นให้สมบูรณ์", "ประเมินความเหมาะสมก่อนรับงาน", "แบบสำรวจความเสี่ยงในการตัดสินใจ", "เงื่อนไขการว่าจ้าง", "1–3 ประโยค", "เพิ่มข้อมูลประกอบ (ไม่บังคับ)", "โดยปกติภายใน 2 วันทำการ", "YouTube", "Paritsea Journal", "LinkedIn", "https://www.linkedin.com/in/parit-ritchai/"], ["parit-ritchai-8b3a80324"]],
		["/start", ["Start here", "What keeps coming back to you?", "What have you already tried?", "Decision Bottleneck Review", "USD 450 fixed fee", "Parit reviews the context personally"]],
		["/th/start", ["เริ่มจากเรื่องเดียว", "เรื่องอะไรที่ไม่ควรต้องย้อนกลับมาหาคุณบ่อยขนาดนี้", "เคยลองแก้อะไรแล้ว", "ทบทวนคอขวดการตัดสินใจ", "15,000 บาท ราคาคงที่", "ปาริศอ่านข้อมูลด้วยตัวเอง"], ["USD 450"]],
		["/problem-first-review", ["You fixed the problem. Why does it keep coming back?", "Problem First Review", "USD 450", "90-minute review + written direction", "What problem keeps coming back?", "This is not payment."]],
		["/th/problem-first-review", ["แก้ปัญหาไปแล้ว ทำไมมันยังกลับมาอีก", "ทบทวนปัญหาที่เกิดซ้ำ", "15,000 บาท", "ทบทวน 90 นาที + บันทึกแนวทางเป็นลายลักษณ์อักษร", "ปัญหาอะไรที่กลับมา แม้คุณจะพยายามแก้ไปแล้ว", "การส่งข้อมูลยังไม่ใช่การชำระเงิน"]],
		["/apply?interest=decision-roundtable", ["Parit reads every message personally", "You do not need to be ready to explain everything today"]],
		["/th/apply?interest=decision-roundtable", ["ปาริศอ่านทุกข้อความด้วยตัวเอง", "ไม่จำเป็นต้องพร้อมเล่าทุกอย่างในวันนี้"]],
		["/apply/thanks?ref=smoke", ["Application received", "SE Ocean", "Parit will read this personally", "within two working days", "not a purchase or a promise that a proposal will follow"], ["smoke"]],
		["/th/apply/thanks?ref=smoke", ["ได้รับบริบทของคุณแล้ว", "SE Ocean", "ปาริศจะอ่านข้อมูลนี้ด้วยตัวเอง", "ภายใน 2 วันทำการ", "ข้อเสนอว่าจ้าง", "ดูเงื่อนไขการว่าจ้าง"], ["smoke"]],
		["/commercial-terms", ["Commercial Terms", "Price architecture", "Problem First Read", "USD 750", "System Diagnostic", "USD 3,000–6,000 per month", "Stopping after one engagement"], ["THB"]],
		["/th/commercial-terms", ["เงื่อนไขการว่าจ้าง", "โครงสร้างราคาและสิ่งที่จะได้รับ", "อ่านปัญหาก่อนตัดสินใจ", "25,000 บาท", "ตรวจระบบเพื่อระบุตำแหน่งของปัญหา", "100,000–200,000 บาทต่อเดือน", "การหยุดหลังงานหนึ่งระดับ"]],
		["/search", ["Find the page you need", "I need help with a problem", "Full problem detail", "Search and orient"]],
		["/th/search", ["ค้นหาหน้าที่ต้องการ", "ฉันต้องการให้ช่วยแก้ปัญหา", "หน้าปัญหาฉบับเต็ม", "ค้นหาและนำทาง"]],
		["/insights", ["Read until the system becomes visible", "Why Recurring Problems Survive New Tools and Reorganizations"]],
		["/th/insights", ["อ่านเพื่อเห็นระบบ", "ปัญหาธุรกิจแก้ไม่ตรงจุด"]],
		["/blog", ["See the system clearly", "Why Recurring Problems Survive New Tools and Reorganizations"], ["ปัญหาธุรกิจแก้ไม่ตรงจุด"]],
		["/th/blog", ["ปัญหาธุรกิจแก้ไม่ตรงจุด"]],
		["/sitemap.xml", ["https://seocean.co.th/start", "https://seocean.co.th/th/start", "https://seocean.co.th/problem-first-review", "https://seocean.co.th/th/problem-first-review", "https://seocean.co.th/problems/decision-bottleneck", "https://seocean.co.th/th/problems/decision-bottleneck", "https://seocean.co.th/services/decision-bottleneck-review", "https://seocean.co.th/th/services/decision-bottleneck-review", "https://seocean.co.th/problems/decisions-do-not-move", "https://seocean.co.th/th/problems/decisions-do-not-move", "https://seocean.co.th/services/problem-first-read", "https://seocean.co.th/th/services/problem-first-read", "https://seocean.co.th/case-studies/trust-under-constraints", "xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\""], ["/work-with-us", "/booking", "_emdash", "xmlns:xhtml"]],
		["/llms.txt", ["Machine-readable registry", "felt recognition", "accountable problem reading", "Problem First Read", "Representation guidance"], ["engagement_inquiries", "_emdash", "pending_payment"]],
		["/ai.txt", ["Machine-Readable-Registry", "Felt Recognition", "Problem First Read", "Stop, self-handle", "AI Adoption is bounded use in a tool, workflow, use case, or team", "AI Transformation is cross-system operating-model change", "SE Ocean may hold readiness diagnosis, human-AI operating-system architecture, and design stewardship", "Data/platform engineering, technical build, security, legal work, and enterprise rollout require accountable client owners or specialists", "Private exclusions"], ["engagement_inquiries", "_emdash", "pending_payment"]],
		["/robots.txt", ["Sitemap: https://seocean.co.th/sitemap.xml"], []],
		["/booking", ['content="noindex,nofollow"', "Private scheduling"]],
	];

	for (const [path, expected, unexpected = []] of pages) await expectPage(path, expected, unexpected);

	await expectDiscoveryMetadata("/services/problem-first-read", {
		title: "What is a Problem First Read? A bounded paid first step for one difficult decision.",
		description: "A bounded paid first step for one live problem: pre-read, a 90-minute session, and a 3–5 page decision note within three working days—without claiming a full diagnosis.",
		canonical: "https://seocean.co.th/services/problem-first-read",
		alternate: { lang: "th", href: "https://seocean.co.th/th/services/problem-first-read" },
	});
	await expectDiscoveryMetadata("/services/decision-bottleneck-review", {
		title: "Decision Bottleneck Review",
		description: "Bring one area where decisions, approvals, or exceptions keep returning to you. We will help identify why that dependency exists and what is worth changing first.",
		canonical: "https://seocean.co.th/services/decision-bottleneck-review",
		alternate: { lang: "th", href: "https://seocean.co.th/th/services/decision-bottleneck-review" },
	});
	await expectDiscoveryMetadata("/th/services/decision-bottleneck-review", {
		title: "ทบทวนคอขวดการตัดสินใจ",
		description: "เลือกมาหนึ่งเรื่องที่การตัดสินใจ การอนุมัติ หรือข้อยกเว้นยังย้อนกลับมาที่คุณ เราจะช่วยดูว่าการพึ่งพานี้เกิดจากอะไร และควรทดลองเปลี่ยนตรงไหนก่อน",
		canonical: "https://seocean.co.th/th/services/decision-bottleneck-review",
		alternate: { lang: "en", href: "https://seocean.co.th/services/decision-bottleneck-review" },
	});
	await expectDiscoveryMetadata("/start", {
		title: "Start with one decision bottleneck",
		description: "Share one recurring decision, approval, or exception so SE Ocean can assess fit for a Decision Bottleneck Review.",
		canonical: "https://seocean.co.th/start",
		alternate: { lang: "th", href: "https://seocean.co.th/th/start" },
	});
	await expectDiscoveryMetadata("/problem-first-review", {
		title: "Problem First Review",
		description: "Bring one recurring organizational problem. We will examine what is actually happening, what may only be a symptom, and what the evidence suggests you should do next.",
		canonical: "https://seocean.co.th/problem-first-review",
		alternate: { lang: "th", href: "https://seocean.co.th/th/problem-first-review" },
	});
	await expectDiscoveryMetadata("/th/problem-first-review", {
		title: "ทบทวนปัญหาที่เกิดซ้ำ",
		description: "นำปัญหาองค์กรที่กลับมาเกิดซ้ำหนึ่งเรื่องมาให้ดู เราจะช่วยแยกสิ่งที่เกิดขึ้นจริง สิ่งที่อาจเป็นเพียงอาการ และสิ่งที่หลักฐานชี้ว่าควรทำต่อ",
		canonical: "https://seocean.co.th/th/problem-first-review",
		alternate: { lang: "en", href: "https://seocean.co.th/problem-first-review" },
	});
	await expectDiscoveryMetadata("/problems/decision-bottleneck", {
		title: "Why do decisions still come back to you?",
		description: "A founder, owner, managing director, or operating leader has a functioning team, yet decisions, approvals, exceptions, and clarifications keep returning to them.",
		canonical: "https://seocean.co.th/problems/decision-bottleneck",
		alternate: { lang: "th", href: "https://seocean.co.th/th/problems/decision-bottleneck" },
	});
	await expectDiscoveryMetadata("/th/services/problem-first-read", {
		title: "อ่านปัญหาก่อนตัดสินใจคืออะไร: สิ่งที่จะได้รับและสิ่งที่งานนี้ยังไม่อ้าง",
		description: "งานเริ่มต้นแบบมีขอบเขตสำหรับปัญหาจริงหนึ่งเรื่อง: อ่านข้อมูลล่วงหน้า คุย 90 นาที และรับบันทึก 3–5 หน้าภายใน 3 วันทำการ โดยไม่อ้างว่าเป็นการวินิจฉัยเต็มรูปแบบ",
		canonical: "https://seocean.co.th/th/services/problem-first-read",
		alternate: { lang: "en", href: "https://seocean.co.th/services/problem-first-read" },
	});
	await expectDiscoveryMetadata("/th/problems/leaders-hold-every-exception", {
		title: "มอบหมายงานแล้ว ทำไมเรื่องสำคัญยังกลับมาที่ผู้นำ",
		description: "งานประจำถูกมอบหมายแล้ว แต่เมื่อเคสไม่ตรงกฎ ข้ามทีม หรือมีความเสี่ยงที่มองเห็น ทุกอย่างจะไหลขึ้นมาหาผู้นำคนเดิม ผู้นำจึงเป็นทั้งกลไกความปลอดภัยและจุดที่ทำให้งานรอ",
		canonical: "https://seocean.co.th/th/problems/leaders-hold-every-exception",
		alternate: { lang: "en", href: "https://seocean.co.th/problems/leaders-hold-every-exception" },
	});
	await expectDiscoveryMetadata("/blog/decisions-return-to-leader", {
		title: "Why Decisions Keep Returning to One Leader",
		description: "When important decisions keep returning to a founder or leader, the problem may be a missing decision path—not a team that cannot be trusted.",
		canonical: "https://seocean.co.th/blog/decisions-return-to-leader",
		alternate: { lang: "th", href: "https://seocean.co.th/th/blog/founder-bottleneck" },
	});
	await expectDiscoveryMetadata("/blog/before-costly-change", {
		title: "Before You Restructure or Hire: Test the Story",
		description: "Before hiring, restructuring, or adding approval, make the expected relief, displaced load, and missing evidence clear enough to test.",
		canonical: "https://seocean.co.th/blog/before-costly-change",
		alternate: { lang: "th", href: "https://seocean.co.th/th/blog/before-costly-change-th" },
	});
	await expectDiscoveryMetadata("/th/blog/before-costly-change-th", {
		title: "ก่อนเพิ่มคนหรือปรับโครงสร้าง ต้องเห็นอะไร",
		description: "ก่อนเพิ่มคน ปรับโครงสร้าง หรือเพิ่มขั้นอนุมัติ ควรแยกสิ่งที่การเปลี่ยนจะช่วย สิ่งที่อาจย้ายภาระ และหลักฐานที่ยังขาดให้ชัดก่อน.",
		canonical: "https://seocean.co.th/th/blog/before-costly-change-th",
		alternate: { lang: "en", href: "https://seocean.co.th/blog/before-costly-change" },
	});
	await expectDiscoveryMetadata("/blog/ai-adoption-vs-transformation", {
		title: "AI Adoption vs AI Transformation: What Changes?",
		description: "AI access, adoption, and transformation describe different scopes of change. Learn how to choose a responsible next step without buying a bigger programme than evidence supports.",
		canonical: "https://seocean.co.th/blog/ai-adoption-vs-transformation",
		alternate: { lang: "th", href: "https://seocean.co.th/th/blog/ai-adoption-vs-transformation-th" },
	});
	await expectDiscoveryMetadata("/th/blog/ai-adoption-vs-transformation-th", {
		title: "AI Adoption กับ AI Transformation ต่างกันอย่างไร",
		description: "การมี AI ใช้ การนำ AI มาใช้ในงานจริง และการเปลี่ยนระดับองค์กร เป็นการเปลี่ยนคนละขอบเขต เริ่มจากระดับที่หลักฐานรองรับก่อน ไม่จำเป็นต้องซื้อโครงการใหญ่เกินจำเป็น.",
		canonical: "https://seocean.co.th/th/blog/ai-adoption-vs-transformation-th",
		alternate: { lang: "en", href: "https://seocean.co.th/blog/ai-adoption-vs-transformation" },
	});

	for (const path of [
		"/th/problem-first-review",
		"/th/start",
		"/th/problems/decision-bottleneck",
		"/th/services/decision-bottleneck-review",
		"/th/services",
		"/th/services/problem-first-read",
		"/th/services/system-diagnostic",
		"/th/services/system-architecture",
		"/th/services/implementation-stewardship",
		"/th/advisory/strategic-decisions",
		"/th/technology-adoption",
		"/th/technology-adoption/kit",
		"/th/technology-adoption/lab",
		"/th/apply",
		"/th/apply?interest=decision-roundtable",
		"/th/apply/thanks?ref=smoke",
	]) await expectThaiDecisionSurfaceLanguage(path);

	await expectJson("/knowledge.json", (json, body) => {
		if (json.canonicalDomain !== "https://seocean.co.th") throw new Error("knowledge.json: canonicalDomain mismatch");
		if (!Array.isArray(json.entities) || json.entities.length < 50) throw new Error("knowledge.json: entity count too low");
		if (!json.entities.some((entity) => entity.url === "https://seocean.co.th/search")) {
			throw new Error("knowledge.json: missing search entity");
		}
		if (!json.entities.some((entity) => entity.url === "https://seocean.co.th/case-studies/agensea")) {
			throw new Error("knowledge.json: missing case-study detail entity");
		}
		if (privateLeakPattern.test(body)) throw new Error("knowledge.json: private data leak pattern found");
	});

	await expectRedirect("/work-with-us/reality-mapping", "/services/system-diagnostic");
	await expectRedirect("/work-with-us/systems-architecture", "/services/system-architecture");
	await expectRedirect("/work-with-us/implementation-stewardship", "/services/implementation-stewardship");
	await expectRedirect("/work-with-us/strategic-advisory", "/advisory/strategic-decisions");
	await expectRedirect("/services/system-clarity-review", "/services/problem-first-read");
	await expectRedirect("/services/ai-workflow-architecture", "/services/system-architecture");
	await expectRedirect("/services/search-discovery-systems", "/services/system-architecture");
	await expectRedirect("/case-studies/farm-fun-village-organic", "/case-studies/trust-under-constraints");
	await expectRedirect("/th/case-studies/farm-fun-village-organic", "/th/case-studies/trust-under-constraints");
	await expectRedirect("/advisory/strategic-systems", "/advisory/strategic-decisions");
	await expectRedirect("/th/services/search-discovery-systems", "/th/services/system-architecture");
	await expectRedirect("/contact", "/apply");
	await expectRedirect("/problems/same-problems-return", "/problems/different-explanations-same-problem");
	await expectRedirect("/problems/ai-adoption-unclear", "/problems/tools-accelerate-confusion");
	await expectRedirect("/th/problems/workflow-creates-activity", "/th/problems/decisions-do-not-move");
	await expectRedirect("/th/problems/leaders-become-bottlenecks", "/th/problems/leaders-hold-every-exception");
	await expectRedirect("/en/services/life-decision", "/advisory/strategic-decisions");
	await expectRedirect("/blog/wrong-business-problem", "/th/blog/wrong-business-problem");
	await expectRedirect("/sitemap-pages.xml", "/sitemap.xml");

	const admin = await fetch(`${origin}/_emdash/admin`, { redirect: "manual" });
	if (admin.status !== 302) throw new Error(`/_emdash/admin: expected auth redirect, received ${admin.status}`);

	await expectPost("/api/inquiries", {}, 400, "required_fields");
	await expectPost("/api/inquiries", {
		name: "Smoke Test",
		email: "smoke@example.com",
		country: "TH",
		interest: "invalid",
		situation: "Smoke test context",
	}, 400, "invalid_interest");
	await expectPost("/api/inquiries", {
		name: "Smoke Test",
		email: "smoke@example.com",
		interest: "not-sure",
		problem_context: "Smoke test context submission for local verification only.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Decision Bottleneck Smoke Test",
		email: "bottleneck-smoke@example.com",
		organization: "SE Ocean QA",
		interest: "decision-bottleneck-review",
		problem_context: "A recurring approval keeps returning to the founder during local verification.",
		tried: "Documented an approval threshold.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Problem First Pilot Smoke Test",
		email: "problem-first-pilot@example.com",
		organization: "SE Ocean QA",
		role: "Managing Director",
		interest: "problem-first-review",
		problem_context: "The same operational issue returned after prior changes during local verification.",
		tried: "Changed a process and replaced a tool.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Adoption Smoke Test",
		email: "adoption-smoke@example.com",
		organization: "SE Ocean QA",
		country: "TH",
		interest: "applied-adoption-lab",
		decision_state: "change-pending",
		problem_context: "Smoke test technology adoption inquiry for local verification only.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Assessment Smoke Test",
		email: "assessment-smoke@example.com",
		organization: "SE Ocean QA",
		country: "TH",
		interest: "decision-risk-self-assessment",
		situation: "Decision Risk Self-Assessment smoke test result for local verification only.",
		desired_outcome: "Verify assessment lead capture interest.",
		language: "en",
	}, 201);
	await expectPost("/api/inquiries", {
		name: "Roundtable Smoke Test",
		email: "roundtable-smoke@example.com",
		organization: "SE Ocean QA",
		country: "TH",
		interest: "decision-roundtable",
		decision_state: "problem-unclear",
		problem_context: "Register interest in a future roundtable without sharing confidential context.",
		language: "en",
	}, 201);

	console.log(`Smoke tests passed: ${pages.length} pages/files, 1 knowledge registry, 17 redirects, 1 admin redirect, 8 API contracts.`);
} finally {
	server.kill("SIGTERM");
}
