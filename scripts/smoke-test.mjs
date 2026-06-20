import { spawn } from "node:child_process";

const host = "127.0.0.1";
const port = 4399;
const origin = `http://${host}:${port}`;
const server = spawn("./node_modules/.bin/astro", ["preview", "--host", host, "--port", String(port)], {
	cwd: process.cwd(),
	stdio: ["ignore", "pipe", "pipe"],
});

let serverOutput = "";
server.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServer() {
	for (let attempt = 0; attempt < 40; attempt += 1) {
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

async function expectPage(path, expected) {
	const response = await fetch(`${origin}${path}`, { redirect: "manual" });
	const body = await response.text();
	if (response.status !== 200) throw new Error(`${path}: expected 200, received ${response.status}`);
	for (const value of expected) {
		if (!body.includes(value)) throw new Error(`${path}: missing ${JSON.stringify(value)}`);
	}
}

async function expectRedirect(path, location) {
	const response = await fetch(`${origin}${path}`, { redirect: "manual" });
	if (response.status !== 301) throw new Error(`${path}: expected 301, received ${response.status}`);
	const actual = response.headers.get("location");
	if (actual !== location) throw new Error(`${path}: expected redirect to ${location}, received ${actual}`);
}

try {
	await waitForServer();

	const pages = [
		["/", ["We work where systems,", "What We Solve", "Share your context", "/learning", 'content="index,follow,']],
		["/th", ["เราทำงานในจุดที่ระบบ", "ปัญหาที่เราช่วยแก้", "เล่าบริบท", "/th/learning", 'content="index,follow,']],
		["/services", ["From a problem that cannot be named", "Learning & Capability Building"]],
		["/advisory", ["Independent judgment", "USD 3,000-6,000 / month"]],
		["/advisory/founder-pattern", ["USD 1,200", "optional interpretive lens", 'content="index,follow,']],
		["/services/system-clarity-review", ["USD 750", "Founding rate USD 550"]],
		["/services/decision-operating-system-diagnostic", ["USD 5,000-10,000", "Current-State System Map"]],
		["/services/operating-model-workflow-architecture", ["USD 10,000-25,000", "Target operating model"]],
		["/services/ai-workflow-architecture", ["Human-agent workflow map", "Permission and exception model"]],
		["/services/search-discovery-systems", ["No backlink packages", "No keyword-volume-only reports"]],
		["/services/implementation-stewardship", ["15-20% of build budget", "USD 5,000 minimum"]],
		["/learning", ["USD 1,500-3,000", "USD 3,000-7,500", "USD 10,000-25,000"]],
		["/th/learning", ["THB 50,000-100,000", "THB 100,000-250,000", "THB 350,000-875,000"]],
		["/apply?interest=learning-capability-building", ['value="learning-capability-building" selected', "No referral", "Select country"]],
		["/about", ["AgenSea", "structural-transparency prototype", "Parit Ritchai, Founder"]],
		["/method", ["authorised commercial user", "Dual-licensed intellectual foundation"]],
		["/work", ["AgenSea", "Prototype"]],
		["/sitemap.xml", ["https://seocean.co.th/learning", "https://seocean.co.th/th/learning", 'hreflang="x-default"']],
		["/llms.txt", ["Learning & Capability Building", "authorised commercial user"]],
		["/ai.txt", ["Learning fees", "AgenSea is a prototype"]],
		["/booking", ['content="noindex,nofollow"', "Private scheduling"]],
		["/apply/thanks", ['content="noindex,nofollow"', "Application received"]],
	];

	for (const [path, expected] of pages) await expectPage(path, expected);

	await expectRedirect("/en/services/life-decision", "/advisory/founder-pattern");
	await expectRedirect("/services/life-decision", "/th/advisory/founder-pattern");

	const invalidInquiry = await fetch(`${origin}/api/inquiries`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({}),
	});
	if (invalidInquiry.status !== 400) {
		throw new Error(`/api/inquiries: expected validation status 400, received ${invalidInquiry.status}`);
	}
	const invalidBody = await invalidInquiry.json();
	if (invalidBody.error !== "required_fields") {
		throw new Error(`/api/inquiries: expected required_fields, received ${JSON.stringify(invalidBody)}`);
	}

	console.log(`Smoke tests passed: ${pages.length} pages, 2 redirects, 1 API validation contract.`);
} finally {
	server.kill("SIGTERM");
}
