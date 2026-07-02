export type PracticeLang = "en" | "th";

export type Practice = {
	slug: string;
	group: "advisory" | "architecture" | "stewardship";
	name: Record<PracticeLang, string>;
	short: Record<PracticeLang, string>;
	summary: Record<PracticeLang, string>;
	duration: Record<PracticeLang, string>;
	price?: Record<PracticeLang, string>;
	foundingPrice?: Record<PracticeLang, string>;
	foundingTerms?: Record<PracticeLang, string[]>;
	fit: Record<PracticeLang, string[]>;
	deliverables: Record<PracticeLang, string[]>;
	principles?: Record<PracticeLang, string[]>;
	indexed?: boolean;
};

export const practices: Practice[] = [
	{
		slug: "system-clarity-review",
		group: "advisory",
		name: { en: "System Clarity Review", th: "System Clarity Review" },
		short: {
			en: "A paid first step for a problem that is real but not yet clearly named.",
			th: "จุดเริ่มต้นแบบมีค่าใช้จ่าย สำหรับปัญหาที่เกิดขึ้นจริงแต่ยังระบุต้นเหตุไม่ได้",
		},
		summary: {
			en: "A focused 90-minute examination that separates the visible symptom from the system producing it, followed by a concise written direction for what to investigate or change next.",
			th: "การตรวจสถานการณ์แบบเจาะจง 90 นาที เพื่อแยกอาการที่มองเห็นออกจากระบบที่สร้างอาการนั้น พร้อมข้อสรุปเป็นลายลักษณ์อักษรว่าควรตรวจหรือเปลี่ยนอะไรต่อ",
		},
		duration: { en: "90 minutes + written note", th: "90 นาที + เอกสารสรุป" },
		price: { en: "USD 750", th: "THB 25,000" },
		foundingPrice: { en: "Founding rate USD 550", th: "Founding rate THB 18,000" },
		foundingTerms: {
			en: [
				"Limited to five clients during the six-month founding programme",
				"Applies to the first engagement only; follow-on work uses standard pricing",
				"Requires structured feedback and permission for an anonymized case study",
				"Partner and third-party costs are not discounted",
			],
			th: [
				"จำกัด 5 clients ภายใน Founding Programme ระยะ 6 เดือน",
				"ใช้กับ engagement แรกเท่านั้น งานต่อเนื่องใช้ราคามาตรฐาน",
				"ต้องให้ structured feedback และอนุญาต anonymized case study",
				"ไม่รวมส่วนลดค่า partner และ third-party",
			],
		},
		fit: {
			en: ["A recurring problem crosses people, process, or technology", "Several explanations seem plausible", "You need the right starting point before commissioning larger work"],
			th: ["ปัญหาเดิมเกิดซ้ำข้ามคน กระบวนการ หรือเทคโนโลยี", "มีคำอธิบายหลายแบบแต่ยังไม่รู้ว่าอะไรเป็นต้นเหตุ", "ต้องการจุดเริ่มต้นที่ถูกก่อนลงทุนกับงานขนาดใหญ่"],
		},
		deliverables: {
			en: ["System Clarity Note (3-5 pages)", "Problem and decision framing", "Likely structural tensions", "Recommended next engagement or referral"],
			th: ["System Clarity Note 3-5 หน้า", "กรอบปัญหาและการตัดสินใจ", "แรงตึงเชิงโครงสร้างที่น่าจะเกี่ยวข้อง", "คำแนะนำงานขั้นถัดไปหรือการส่งต่อ"],
		},
	},
	{
		slug: "strategic-systems",
		group: "advisory",
		name: { en: "Strategic Systems Advisory", th: "Strategic Systems Advisory" },
		short: { en: "Senior judgment for decisions that span strategy, operations, people, and technology.", th: "ที่ปรึกษาระดับผู้นำ สำหรับการตัดสินใจที่เชื่อมกลยุทธ์ งาน คน และเทคโนโลยี" },
		summary: { en: "Ongoing or project-based advisory for founders and leaders navigating organizational bottlenecks, AI adoption, product direction, delegation, and complex change.", th: "งานที่ปรึกษาแบบโครงการหรือต่อเนื่อง สำหรับผู้ก่อตั้งและผู้นำที่กำลังจัดการคอขวดองค์กร การนำ AI มาใช้ ทิศทางผลิตภัณฑ์ การกระจายอำนาจ และการเปลี่ยนแปลงที่ซับซ้อน" },
		duration: { en: "Project or 3-month minimum retainer", th: "แบบโครงการ หรือ retainer ขั้นต่ำ 3 เดือน" },
		price: { en: "USD 3,000-6,000 / month", th: "THB 100,000-200,000 / เดือน" },
		fit: { en: ["A decision has consequences across several functions", "Growth and operations are pulling in different directions", "Leadership needs an independent systems view"], th: ["การตัดสินใจหนึ่งกระทบหลายฝ่าย", "การเติบโตกับการปฏิบัติงานกำลังดึงกันคนละทิศ", "ผู้นำต้องการมุมมองเชิงระบบที่เป็นอิสระ"] },
		deliverables: { en: ["Decision reviews", "System-level recommendations", "Priority and risk tracking", "Bounded asynchronous advisory"], th: ["ทบทวนการตัดสินใจ", "ข้อเสนอแนะระดับระบบ", "ติดตามลำดับความสำคัญและความเสี่ยง", "คำปรึกษา async ภายใต้ขอบเขต"] },
	},
	{
		slug: "founder-pattern",
		group: "advisory",
		name: { en: "Founder Pattern & Decision Advisory", th: "Founder Pattern & Decision Advisory" },
		short: { en: "For founders whose personal patterns and business system cannot be separated cleanly.", th: "สำหรับผู้ก่อตั้งที่รูปแบบส่วนบุคคลกับระบบธุรกิจไม่สามารถแยกออกจากกันได้ง่าย" },
		summary: { en: "Strategic inquiry and pattern analysis for high-stakes personal-business decisions. Astrology may be used only as an optional interpretive lens, never as evidence, certainty, or a substitute for the client's judgment.", th: "การตั้งคำถามเชิงกลยุทธ์และวิเคราะห์รูปแบบสำหรับการตัดสินใจที่ชีวิตกับธุรกิจเกี่ยวพันกัน โหราศาสตร์อาจใช้เป็นเลนส์ตีความเมื่อผู้รับบริการต้องการ แต่ไม่ใช้เป็นหลักฐาน ความแน่นอน หรือแทนการตัดสินใจของลูกค้า" },
		duration: { en: "Application-based engagement", th: "รับงานผ่านการส่งบริบท" },
		price: { en: "USD 1,200", th: "THB 40,000" },
		fit: { en: ["Founder identity and organizational role are entangled", "A transition changes both life and business", "The decision needs human-pattern depth as well as strategy"], th: ["ตัวตนผู้ก่อตั้งกับบทบาทในองค์กรพันกัน", "การเปลี่ยนผ่านกระทบทั้งชีวิตและธุรกิจ", "การตัดสินใจต้องเข้าใจทั้งรูปแบบมนุษย์และกลยุทธ์"] },
		deliverables: { en: ["Pattern & Decision Memo", "Facts separated from interpretation", "Decision hypotheses and boundaries", "Optional symbolic timing themes"], th: ["Pattern & Decision Memo", "แยกข้อเท็จจริงออกจากการตีความ", "สมมติฐานและขอบเขตของการตัดสินใจ", "ธีมด้านจังหวะเวลาเชิงสัญลักษณ์แบบ optional"] },
	},
	{
		slug: "decision-operating-system-diagnostic",
		group: "architecture",
		name: { en: "Decision & Operating System Diagnostic", th: "Decision & Operating System Diagnostic" },
		short: { en: "Find the system producing recurring friction before redesign begins.", th: "ค้นหาระบบที่สร้างแรงเสียดทานซ้ำ ก่อนเริ่มออกแบบใหม่" },
		summary: { en: "A two-to-four-week diagnostic across authority, responsibility, workflow, data, human load, and technology. It produces a shared current-state model and an implementation brief.", th: "งานวินิจฉัย 2-4 สัปดาห์ ครอบคลุมอำนาจ ความรับผิดชอบ workflow ข้อมูล ภาระมนุษย์ และเทคโนโลยี จบด้วยแบบจำลองสภาพจริงและ implementation brief" },
		duration: { en: "2-4 weeks", th: "2-4 สัปดาห์" },
		price: { en: "USD 5,000-10,000", th: "THB 175,000-350,000" },
		fit: { en: ["The same issue survives new hires or new tools", "Formal roles differ from how work actually moves", "Leadership needs evidence before redesign"], th: ["ปัญหาเดิมยังอยู่แม้เปลี่ยนคนหรือเครื่องมือ", "บทบาททางการต่างจากวิธีที่งานเดินจริง", "ผู้นำต้องการหลักฐานก่อนออกแบบใหม่"] },
		deliverables: { en: ["Current-State System Map", "Decision and Authority Map", "Structural Tension Register", "Human Load and Exception Analysis", "Implementation Brief"], th: ["Current-State System Map", "Decision and Authority Map", "Structural Tension Register", "Human Load and Exception Analysis", "Implementation Brief"] },
	},
	{
		slug: "operating-model-workflow-architecture",
		group: "architecture",
		name: { en: "Operating Model & Workflow Architecture", th: "Operating Model & Workflow Architecture" },
		short: { en: "Design roles, decisions, handoffs, information, and metrics as one operating system.", th: "ออกแบบบทบาท การตัดสินใจ การส่งต่องาน ข้อมูล และตัวชี้วัดให้เป็นระบบเดียวกัน" },
		summary: { en: "An implementation-ready redesign of how value moves through the organization, including decision rights, escalation, data ownership, metrics, and human-AI boundaries.", th: "การออกแบบใหม่ที่พร้อมนำไปใช้จริง ครอบคลุมการไหลของคุณค่า สิทธิ์ตัดสินใจ escalation เจ้าของข้อมูล ตัวชี้วัด และขอบเขตระหว่างมนุษย์กับ AI" },
		duration: { en: "4-8 weeks", th: "4-8 สัปดาห์" },
		price: { en: "USD 10,000-25,000", th: "THB 350,000-875,000" },
		fit: { en: ["A diagnostic has established the structural problem", "A team or function is being redesigned", "Technology change requires a new operating model"], th: ["มีผลวินิจฉัยที่ชัดแล้ว", "กำลังออกแบบทีม หน่วยงาน หรือ function ใหม่", "การเปลี่ยนเทคโนโลยีต้องใช้ operating model ใหม่"] },
		deliverables: { en: ["Target operating model", "Role and decision-rights design", "Workflow and escalation architecture", "Data and metric ownership", "Implementation sequence"], th: ["Target operating model", "การออกแบบบทบาทและสิทธิ์ตัดสินใจ", "Workflow และ escalation architecture", "เจ้าของข้อมูลและตัวชี้วัด", "ลำดับ implementation"] },
	},
	{
		slug: "ai-workflow-architecture",
		group: "architecture",
		name: { en: "AI Adoption & Human-AI Workflow Architecture", th: "AI Adoption & Human-AI Workflow Architecture" },
		short: { en: "Redesign work for AI without automating ambiguity or removing accountability.", th: "ออกแบบงานใหม่สำหรับ AI โดยไม่ทำความคลุมเครือให้เป็นอัตโนมัติหรือทำให้ความรับผิดชอบหายไป" },
		summary: { en: "A tool-independent architecture for AI readiness, human oversight, agent permissions, exception handling, audit, and review before specialist implementation.", th: "สถาปัตยกรรมที่ไม่ผูกกับเครื่องมือ สำหรับ AI readiness, human oversight, agent permissions, exception handling, audit และ review ก่อนส่งต่อให้ specialist สร้างระบบ" },
		duration: { en: "Scoped architecture engagement", th: "กำหนดระยะเวลาตามขอบเขต" },
		price: { en: "USD 7,500-25,000", th: "THB 250,000-875,000" },
		fit: { en: ["AI pilots have not changed the operating result", "Teams cannot agree what should remain human", "Agent permissions and accountability are undefined"], th: ["AI pilot ยังไม่เปลี่ยนผลลัพธ์การทำงาน", "ทีมยังไม่ตกลงว่างานใดต้องเป็นของมนุษย์", "สิทธิ์และความรับผิดชอบของ agent ยังไม่ชัด"] },
		deliverables: { en: ["AI readiness assessment", "Human-agent workflow map", "Permission and exception model", "Governance and evaluation requirements", "Specialist implementation brief"], th: ["AI readiness assessment", "Human-agent workflow map", "Permission and exception model", "Governance และ evaluation requirements", "Specialist implementation brief"] },
	},
	{
		slug: "search-discovery-systems",
		group: "architecture",
		name: { en: "Search & Discovery Systems", th: "Search & Discovery Systems" },
		short: { en: "Connect search, information architecture, product, content, and growth as one discovery system.", th: "เชื่อม search, information architecture, product, content และ growth ให้เป็น discovery system เดียวกัน" },
		summary: { en: "Selective systems work for enterprise search, AI-mediated discovery, entity and content architecture, and international-local search structures. This is not an SEO execution package.", th: "งานเชิงระบบแบบ selective สำหรับ enterprise search, AI-mediated discovery, entity/content architecture และโครงสร้าง search ระหว่าง global-local ไม่ใช่แพ็กเกจรับทำ SEO ทั่วไป" },
		duration: { en: "Diagnostic or architecture engagement", th: "แบบ diagnostic หรือ architecture" },
		price: { en: "USD 5,000-20,000", th: "THB 175,000-700,000" },
		fit: { en: ["Search performance is disconnected from product and business structure", "Content and entities are fragmented across markets", "AI discovery requires an architecture, not more isolated content"], th: ["Search performance แยกขาดจาก product และโครงสร้างธุรกิจ", "Content และ entity กระจัดกระจายข้ามตลาด", "AI discovery ต้องการ architecture ไม่ใช่เพิ่ม content แยกชิ้น"] },
		deliverables: { en: ["Search and discovery diagnostic", "Information and entity architecture", "Global-local market structure", "Implementation priorities and governance"], th: ["Search and discovery diagnostic", "Information และ entity architecture", "โครงสร้าง global-local market", "Implementation priorities และ governance"] },
		principles: { en: ["No backlink packages", "No generic monthly content production", "No keyword-volume-only reports", "No execution without a systems dimension"], th: ["ไม่ขาย backlink package", "ไม่รับผลิต content รายเดือนทั่วไป", "ไม่จบที่ keyword-volume report", "ไม่รับ execution ที่ไม่มีมิติของระบบ"] },
	},
	{
		slug: "implementation-stewardship",
		group: "stewardship",
		name: { en: "Implementation Architecture & Stewardship", th: "Implementation Architecture & Stewardship" },
		short: { en: "Hold design integrity while vetted specialists build the system.", th: "รักษาความสอดคล้องของแบบ ระหว่างที่ specialist ที่ผ่านการคัดเลือกสร้างระบบ" },
		summary: { en: "SE Ocean remains design authority while implementation specialists own technical delivery. Every engagement makes authority, data control, acceptance, support, and change requests explicit.", th: "SE Ocean ถือ design authority ส่วน implementation specialist รับผิดชอบ technical delivery ทุกงานกำหนดอำนาจ เจ้าของข้อมูล การตรวจรับ การ support และ change request อย่างชัดเจน" },
		duration: { en: "Runs with the implementation programme", th: "ดำเนินไปพร้อม implementation programme" },
		price: { en: "15-20% of build budget · USD 5,000 minimum", th: "15-20% ของงบ build · ขั้นต่ำ THB 175,000" },
		fit: { en: ["The architecture is clear but multiple specialists must coordinate", "A build must preserve human and governance requirements", "The client needs independent acceptance criteria"], th: ["Architecture ชัดแล้วแต่ต้องประสาน specialist หลายฝ่าย", "งาน build ต้องรักษาเงื่อนไขด้านมนุษย์และ governance", "ลูกค้าต้องการ acceptance criteria ที่เป็นอิสระ"] },
		deliverables: { en: ["Design authority and decision log", "Partner and scope governance", "Architecture reviews", "Acceptance criteria", "Change-control and handover"], th: ["Design authority และ decision log", "Partner และ scope governance", "Architecture reviews", "Acceptance criteria", "Change-control และ handover"] },
	},
];

export function practicePath(slug: string, lang: PracticeLang) {
	const advisory = slug === "strategic-systems" || slug === "founder-pattern";
	const base = advisory ? `/advisory/${slug}` : `/services/${slug}`;
	return lang === "th" ? `/th${base}` : base;
}

export function getPractice(slug: string) {
	const practice = practices.find((item) => item.slug === slug);
	if (!practice) throw new Error(`Unknown practice: ${slug}`);
	return practice;
}
