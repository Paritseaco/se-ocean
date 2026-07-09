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
		["/", ["We help leaders understand what is really happening before they commit to change.", "The site begins by helping visitors organize uncertainty", "The work is buyable, but it is not presented as a catalog.", "Latest thinking", "/problems", "/apply"]],
		["/th", ["ช่วยผู้นำเห็นภาพจริงก่อนลงการเปลี่ยนแปลงที่มีต้นทุนสูง", "เว็บนี้ไม่เริ่มจากการขายบริการ", "งานที่ซื้อได้ยังชัด", "Latest thinking", "/th/problems", "/th/apply"]],
		["/problems", ["Start with what you are seeing", "Problems That Deserve A Decision Pause"]],
		["/th/problems", ["เริ่มจากสิ่งที่คุณกำลังเห็น", "Decision Gates"]],
		["/problems/same-problems-return", ["The Same Problems Keep Returning", "Decision Gate", "Boundary of this page"]],
		["/th/problems/same-problems-return", ["ปัญหาเดิมกลับมาอีก", "Decision Gate"]],
		["/how-we-think", ["shared organizational reality", "Thinking comes before method."]],
		["/th/how-we-think", ["Shared Organizational Reality", "วิธีคิดมาก่อนวิธีทำงาน"]],
		["/how-we-work", ["How We Work", "Decision state"]],
		["/th/how-we-work", ["วิธีทำงาน", "Decision state"]],
		["/learning", ["Learning &amp; Capability Building", "USD 1,500-3,000"], ["THB"]],
		["/th/learning", ["Learning &amp; Capability Building", "THB 50,000-100,000"], ["USD"]],
		["/decision-risk-self-assessment", ["Decision Risk Self-Assessment", "Show Risk Pattern", "Want SE Ocean to review this result?"]],
		["/th/decision-risk-self-assessment", ["Decision Risk Self-Assessment", "ดู Risk Pattern", "อยากให้ SE Ocean review ผลนี้ต่อหรือไม่"]],
		["/work-with-us/reality-mapping", ["Reality Mapping", "Decision Readiness Review", "Commercial options", "Onsite Reality Mapping", "USD 5,000-10,000", "Concrete outputs", "Stopping point"], ["THB"]],
		["/work-with-us/systems-architecture", ["Systems Architecture", "Decision state", "Commercial options", "Focused Systems Architecture", "Focused tracks", "AI Adoption &amp; Human-AI Workflow Architecture", "USD 7,500-25,000", "Search &amp; Discovery Systems", "USD 5,000-20,000"], ["THB"]],
		["/work-with-us/implementation-stewardship", ["Implementation Stewardship", "Commercial options", "15-20% of build budget", "Stopping point"]],
		["/work-with-us/strategic-advisory", ["Strategic Advisory", "Budget signal", "Advisory Day", "USD 1,200", "USD 3,000-6,000 per month", "3-month retainer", "complexity returns"], ["THB"]],
		["/th/work-with-us/reality-mapping", ["Reality Mapping", "Decision Readiness Review", "Commercial options", "Onsite Reality Mapping", "สัญญาณงบประมาณ", "THB 175,000-350,000", "สิ่งที่ลูกค้าควรได้กลับไป"]],
		["/th/work-with-us/systems-architecture", ["Systems Architecture", "Focused tracks", "AI Adoption &amp; Human-AI Workflow Architecture", "THB 250,000-875,000", "Search &amp; Discovery Systems", "THB 175,000-700,000"]],
		["/case-studies", ["proof of judgment", "How to read the proof", "Artifact proof", "Evidence boundary"]],
		["/th/case-studies", ["Proof of Judgment", "อ่านงานผ่านลำดับการตัดสินใจ", "Artifact proof", "หลักฐานที่ควรเห็น", "Evidence boundary"]],
		["/case-studies/agensea", ["AgenSea", "Decision narrative", "Evidence boundary", "What was checked"]],
		["/th/case-studies/agensea", ["AgenSea", "Decision narrative", "ขอบเขตของหลักฐาน", "สิ่งที่ตรวจ"]],
		["/faq", ["Answers should improve judgment", "Before sharing context"]],
		["/th/faq", ["คำตอบควรช่วยให้ตัดสินใจดีขึ้น", "ก่อนส่งบริบท"]],
		["/about", ["Practice identity", "Authority aligned with responsibility"]],
		["/th/about", ["Practice identity", "Founder role"]],
		["/apply", ["Tell us what is happening", "Decision Risk Self-Assessment", "What brings you here?", "not a purchase, proposal request, or commitment"]],
		["/th/apply", ["เราเริ่มจากบริบทจริง", "ยังไม่แน่ใจ"]],
		["/apply/thanks?ref=smoke", ["Application received", "smoke", "not a purchase or a promise that a proposal will follow"]],
		["/commercial-terms", ["Commercial Terms", "Price architecture", "USD 3,600 per advisory day", "Stopping after one engagement"], ["THB"]],
		["/th/commercial-terms", ["Commercial Terms", "Price architecture", "THB 120,000 ต่อ advisory day", "หยุดหลัง engagement เดียว"]],
		["/search", ["Search from the decision", "Problem pattern", "Decision Gate"]],
		["/th/search", ["ค้นหาจากการตัดสินใจที่คุณกำลังเผชิญ", "Decision Gate"]],
		["/insights", ["Read until the system becomes visible", "English insights are in preparation."]],
		["/th/insights", ["อ่านเพื่อเห็นระบบ", "ปัญหาธุรกิจแก้ไม่ตรงจุด"]],
		["/blog", ["See the system clearly", "English insights are in preparation."], ["ปัญหาธุรกิจแก้ไม่ตรงจุด"]],
		["/th/blog", ["ปัญหาธุรกิจแก้ไม่ตรงจุด"]],
		["/sitemap.xml", ["https://seocean.co.th/search", "https://seocean.co.th/decision-risk-self-assessment", "https://seocean.co.th/th/search", "https://seocean.co.th/case-studies/agensea", "hreflang=\"x-default\"", "xmlns:xhtml"], ["/services", "/booking", "_emdash"]],
		["/llms.txt", ["Machine-readable registry", "Shared Organizational Reality", "Representation guidance"], ["engagement_inquiries", "_emdash", "pending_payment"]],
		["/ai.txt", ["Machine-Readable-Registry", "Decision Gates", "Private exclusions"], ["engagement_inquiries", "_emdash", "pending_payment"]],
		["/robots.txt", ["Sitemap: https://seocean.co.th/sitemap.xml"], []],
		["/booking", ['content="noindex,nofollow"', "Private scheduling"]],
	];

	for (const [path, expected, unexpected = []] of pages) await expectPage(path, expected, unexpected);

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

	await expectRedirect("/services", "/how-we-work");
	await expectRedirect("/services/system-clarity-review", "/work-with-us/reality-mapping");
	await expectRedirect("/services/ai-workflow-architecture", "/work-with-us/systems-architecture");
	await expectRedirect("/services/search-discovery-systems", "/work-with-us/systems-architecture");
	await expectRedirect("/advisory/strategic-systems", "/work-with-us/strategic-advisory");
	await expectRedirect("/th/services/search-discovery-systems", "/th/work-with-us/systems-architecture");
	await expectRedirect("/contact", "/apply");
	await expectRedirect("/en/services/life-decision", "/work-with-us/strategic-advisory");
	await expectRedirect("/blog/wrong-business-problem", "/th/blog/wrong-business-problem");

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
		organization: "SE Ocean QA",
		country: "TH",
		interest: "not-sure",
		situation: "Smoke test context submission for local verification only.",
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

	console.log(`Smoke tests passed: ${pages.length} pages/files, 1 knowledge registry, 9 redirects, 1 admin redirect, 4 API contracts.`);
} finally {
	server.kill("SIGTERM");
}
