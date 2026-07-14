export type DecisionLang = "en" | "th";

export type Localized = Record<DecisionLang, string>;

export type DecisionItem = {
	title: Localized;
	body: Localized;
	titleAttrs?: Record<string, unknown>;
	bodyAttrs?: Record<string, unknown>;
};

export type DecisionSection = {
	key?: string;
	kicker: Localized;
	title: Localized;
	body: Localized;
	items?: DecisionItem[];
	kickerAttrs?: Record<string, unknown>;
	titleAttrs?: Record<string, unknown>;
	bodyAttrs?: Record<string, unknown>;
};

export type DecisionPage = {
	slug: string;
	title: Localized;
	description: Localized;
	kicker: Localized;
	headline: Localized;
	lede: Localized;
	decisionState: Localized;
	sections: DecisionSection[];
	ctaLabel: Localized;
	ctaHref: Localized;
	secondaryCtaLabel?: Localized;
	secondaryCtaHref?: Localized;
	kickerAttrs?: Record<string, unknown>;
	headlineAttrs?: Record<string, unknown>;
	ledeAttrs?: Record<string, unknown>;
	decisionStateAttrs?: Record<string, unknown>;
};

export const decisionPrinciples = [
	{
		title: { en: "Recognition before explanation", th: "ให้คนเห็นตัวเองก่อนอธิบาย" },
		body: {
			en: "A visitor should first recognize the organizational pattern they are living inside.",
			th: "ผู้เข้าชมควรรู้สึกก่อนว่า นี่คือสิ่งที่กำลังเกิดขึ้นกับองค์กรของเรา",
		},
	},
	{
		title: { en: "Philosophy before methodology", th: "ปรัชญาก่อนวิธีทำงาน" },
		body: {
			en: "The site must explain why SE Ocean thinks this way before showing the working process.",
			th: "เว็บไซต์ต้องอธิบายก่อนว่า SE Ocean มองปัญหาองค์กรอย่างไร ก่อนอธิบายขั้นตอนการทำงาน",
		},
	},
	{
		title: { en: "Decision before work format", th: "การตัดสินใจก่อนรูปแบบงาน" },
		body: {
			en: "The public pathway begins with one problem and deepens only when the evidence justifies more work.",
			th: "เส้นทางสาธารณะเริ่มจากปัญหาหนึ่งเรื่อง และลงลึกเมื่อหลักฐานรองรับว่าควรมีงานเพิ่มเท่านั้น",
		},
	},
	{
		title: { en: "Trust before conversion", th: "ความไว้วางใจก่อนการติดต่อ" },
		body: {
			en: "Clarity, boundaries, and restraint must be earned before asking for context.",
			th: "ต้องสร้างความชัดเจน ขอบเขต และความน่าเชื่อถือก่อนชวนให้เล่าบริบท",
		},
	},
];

export const decisionGates = [
	{
		title: { en: "Replacing people", th: "เปลี่ยนคน" },
		body: {
			en: "Are people the cause, or are they absorbing a system that makes good work difficult?",
			th: "คนเป็นต้นเหตุจริง หรือกำลังแบกรับระบบที่ทำให้งานดีเกิดขึ้นยาก",
		},
	},
	{
		title: { en: "Restructuring teams", th: "ปรับโครงสร้างทีม" },
		body: {
			en: "Will a new structure change the decision logic, or only redraw reporting lines?",
			th: "โครงสร้างใหม่จะเปลี่ยนตรรกะการตัดสินใจ หรือแค่เปลี่ยนเส้นรายงาน",
		},
	},
	{
		title: { en: "Adopting AI", th: "นำ AI มาใช้" },
		body: {
			en: "Is the work clear enough to automate, govern, and review without hiding accountability?",
			th: "งานชัดพอให้ใช้ AI โดยยังตรวจสอบ กำกับ และถือความรับผิดชอบได้หรือยัง",
		},
	},
	{
		title: { en: "Redesigning workflows", th: "ออกแบบ workflow ใหม่" },
		body: {
			en: "Does the workflow reflect how decisions actually move, or only how the process is supposed to look?",
			th: "workflow สะท้อนวิธีที่การตัดสินใจเดินจริง หรือสะท้อนแค่กระบวนการที่ควรจะเป็น",
		},
	},
	{
		title: { en: "Buying systems", th: "ซื้อระบบใหม่" },
		body: {
			en: "Will a new system clarify work, or hard-code the current confusion?",
			th: "ระบบใหม่จะทำให้งานชัดขึ้น หรือฝังความสับสนเดิมให้แข็งกว่าเดิม",
		},
	},
	{
		title: { en: "Launching transformation", th: "เริ่มโครงการ transformation" },
		body: {
			en: "Is the organization aligned around reality before committing time, money, and authority?",
			th: "องค์กรเห็นความจริงร่วมกันแล้วหรือยัง ก่อนลงเวลา งบประมาณ และอำนาจตัดสินใจ",
		},
	},
];

export const problemPages: DecisionPage[] = [
	{
		slug: "same-problems-return",
		title: { en: "The Same Problems Keep Returning", th: "ปัญหาเดิมกลับมาอีก" },
		description: {
			en: "A decision gate for organizations facing recurring problems after hiring, restructuring, tools, or new initiatives.",
			th: "จุดหยุดคิดสำหรับองค์กรที่เจอปัญหาเดิมซ้ำหลังเปลี่ยนคน ปรับโครงสร้าง ซื้อระบบ หรือเริ่มโครงการใหม่",
		},
		kicker: { en: "Recurring pattern", th: "รูปแบบที่เกิดซ้ำ" },
		headline: {
			en: "The problem may be returning because the organization keeps solving the visible symptom.",
			th: "ปัญหาอาจกลับมา เพราะองค์กรแก้สิ่งที่มองเห็น ไม่ใช่สิ่งที่สร้างปัญหา",
		},
		lede: {
			en: "When the same friction survives new people, tools, meetings, or workflows, the decision risk is no longer execution alone. The organization may not yet share the same understanding of what is actually happening.",
			th: "เมื่อแรงเสียดทานเดิมยังอยู่หลังเปลี่ยนคน เครื่องมือ การประชุม หรือขั้นตอน ความเสี่ยงไม่ได้อยู่ที่การลงมืออย่างเดียว แต่อาจอยู่ที่องค์กรยังไม่เห็นความจริงเดียวกัน",
		},
		decisionState: {
			en: "The visitor is considering whether another visible fix will repeat the same cycle.",
			th: "ผู้เข้าชมกำลังตัดสินใจว่า การแก้แบบเดิมจะพาองค์กรวนกลับที่เดิมหรือไม่",
		},
		sections: [
			{
				kicker: { en: "Common response", th: "การตอบสนองที่พบบ่อย" },
				title: { en: "Organizations often respond by adding more action.", th: "องค์กรจำนวนมากตอบสนองด้วยการเพิ่มการลงมือ" },
				body: {
					en: "They hire, replace, restructure, buy software, adopt AI, add meetings, or tighten reporting. Some of those moves may be useful. The risk is making them before the system-wide cause is understood.",
					th: "องค์กรอาจจ้างคน เปลี่ยนคน ปรับโครงสร้าง ซื้อซอฟต์แวร์ ใช้ AI เพิ่มประชุม หรือคุมรายงานให้แน่นขึ้น บางอย่างอาจจำเป็น แต่ความเสี่ยงคือทำก่อนเข้าใจสาเหตุทั้งระบบ",
				},
			},
			{
				kicker: { en: "Hidden pattern", th: "รูปแบบที่ซ่อนอยู่" },
				title: { en: "A recurring problem is often a signal of misread reality.", th: "ปัญหาที่เกิดซ้ำมักเป็นสัญญาณว่าองค์กรอ่านความจริงคลาดเคลื่อน" },
				body: {
					en: "The visible issue may sit in one team, but the cause may live in authority, incentives, handoffs, data ownership, or unclear decision rights.",
					th: "อาการอาจปรากฏในทีมหนึ่ง แต่ต้นเหตุอาจอยู่ในอำนาจ แรงจูงใจ การส่งต่องาน เจ้าของข้อมูล หรือสิทธิ์ตัดสินใจที่ไม่ชัด",
				},
			},
			{
				kicker: { en: "Decision gate", th: "คำถามก่อนตัดสินใจ" },
				title: { en: "Are we solving the right problem?", th: "เรากำลังแก้ปัญหาถูกจุดหรือไม่" },
				body: {
					en: "Before committing more people, time, money, technology, or organizational change, leaders need confidence that the real problem has been named.",
					th: "ก่อนลงคน เวลา เงิน เทคโนโลยี หรือการเปลี่ยนแปลงองค์กร ผู้นำต้องมั่นใจว่าตั้งชื่อปัญหาจริงได้แล้ว",
				},
			},
		],
		ctaLabel: { en: "Start with one problem", th: "เริ่มจากปัญหาหนึ่งเรื่อง" },
		ctaHref: { en: "/apply?interest=problem-first-read", th: "/th/apply?interest=problem-first-read" },
		secondaryCtaLabel: { en: "How SE Ocean thinks", th: "ดูวิธีคิดของ SE Ocean" },
		secondaryCtaHref: { en: "/how-we-think", th: "/th/how-we-think" },
	},
	{
		slug: "ai-adoption-unclear",
		title: { en: "AI Adoption Is Moving Faster Than Accountability", th: "การใช้ AI เร็วกว่าความรับผิดชอบ" },
		description: {
			en: "A decision gate for organizations adopting AI before work, oversight, permissions, and review are clear.",
			th: "จุดหยุดคิดสำหรับองค์กรที่นำ AI มาใช้ก่อนที่งาน การกำกับ สิทธิ์ และการตรวจสอบจะชัด",
		},
		kicker: { en: "AI decision gate", th: "จุดตัดสินใจก่อนใช้ AI" },
		headline: {
			en: "AI should not automate organizational ambiguity.",
			th: "AI ไม่ควรถูกใช้เพื่อทำความคลุมเครือให้เป็นอัตโนมัติ",
		},
		lede: {
			en: "AI can accelerate work, but it can also hide unclear ownership, weak review, and unresolved judgment. The question is not only which tool to use. It is whether the work is ready to be shared with machines.",
			th: "AI ช่วยเร่งงานได้ แต่ก็อาจซ่อนเจ้าของงานที่ไม่ชัด การตรวจทานที่อ่อน และการตัดสินใจที่ยังไม่ถูกออกแบบ คำถามจึงไม่ใช่แค่ใช้เครื่องมืออะไร แต่คืองานพร้อมให้ระบบอัตโนมัติเข้ามาร่วมรับผิดชอบหรือยัง",
		},
		decisionState: {
			en: "The visitor is deciding whether AI investment is premature.",
			th: "ผู้เข้าชมกำลังตัดสินใจว่าการลงทุน AI เร็วเกินไปหรือไม่",
		},
		sections: [
			{
				kicker: { en: "Common response", th: "การตอบสนองที่พบบ่อย" },
				title: { en: "Teams start pilots before deciding what must remain human.", th: "ทีมเริ่ม pilot ก่อนตกลงว่าอะไรต้องยังเป็นความรับผิดชอบของคน" },
				body: {
					en: "Pilots are useful only when the organization understands permissions, exceptions, evaluation, handoffs, and final accountability.",
					th: "pilot มีประโยชน์เมื่อองค์กรเข้าใจสิทธิ์ กรณียกเว้น การประเมิน การส่งต่องาน และความรับผิดชอบสุดท้าย",
				},
			},
			{
				kicker: { en: "Hidden pattern", th: "รูปแบบที่ซ่อนอยู่" },
				title: { en: "Tool adoption exposes decision architecture.", th: "การใช้เครื่องมือใหม่เผยให้เห็นโครงสร้างการตัดสินใจ" },
				body: {
					en: "If a workflow cannot explain who decides, reviews, escalates, or stops the system, AI will amplify that confusion.",
					th: "ถ้า workflow ยังตอบไม่ได้ว่าใครตัดสินใจ ใครตรวจทาน ใครส่งต่อ และใครหยุดระบบ AI จะขยายความสับสนนั้น",
				},
			},
		],
		ctaLabel: { en: "Start a conversation", th: "เล่าบริบท" },
		ctaHref: { en: "/apply", th: "/th/apply" },
		secondaryCtaLabel: { en: "Explore System Architecture", th: "ดู System Architecture" },
		secondaryCtaHref: { en: "/services/system-architecture", th: "/th/services/system-architecture" },
	},
	{
		slug: "workflow-creates-activity",
		title: { en: "Workflows Create Activity But Not Progress", th: "workflow สร้างกิจกรรม แต่ไม่สร้างความคืบหน้า" },
		description: {
			en: "A decision gate for workflow, dashboard, and operating model redesign before the real decision path is understood.",
			th: "จุดหยุดคิดก่อนออกแบบ workflow, dashboard หรือ operating model โดยยังไม่เข้าใจเส้นทางการตัดสินใจจริง",
		},
		kicker: { en: "Workflow friction", th: "แรงเสียดทานใน workflow" },
		headline: {
			en: "A workflow can look organized while hiding the decisions that actually move the work.",
			th: "workflow อาจดูเป็นระบบ แต่ซ่อนการตัดสินใจที่ทำให้งานเดินจริงไว้",
		},
		lede: {
			en: "When dashboards, meetings, and handoffs multiply without improving decisions, the organization may be documenting activity rather than designing how judgment should move.",
			th: "เมื่อ dashboard การประชุม และการส่งต่องานเพิ่มขึ้นแต่การตัดสินใจไม่ดีขึ้น องค์กรอาจกำลังบันทึกกิจกรรม ไม่ใช่ออกแบบการไหลของ judgment",
		},
		decisionState: {
			en: "The visitor is deciding whether redesign should begin with workflow diagrams or decision reality.",
			th: "ผู้เข้าชมกำลังตัดสินใจว่าควรเริ่มจาก diagram หรือจากความจริงของการตัดสินใจ",
		},
		sections: [
			{
				kicker: { en: "Reality check", th: "Reality check" },
				title: { en: "Process is not the same as progress.", th: "กระบวนการไม่ใช่ความคืบหน้า" },
				body: {
					en: "Progress happens when the right people can make the right decision with the right information at the right moment.",
					th: "ความคืบหน้าเกิดเมื่อคนที่เหมาะสมตัดสินใจได้ถูกเรื่อง ด้วยข้อมูลที่ถูกต้อง ในเวลาที่เหมาะสม",
				},
			},
			{
				kicker: { en: "Decision gate", th: "คำถามก่อนออกแบบใหม่" },
				title: { en: "Do we understand how decisions actually move?", th: "เราเข้าใจหรือยังว่าการตัดสินใจเดินจริงอย่างไร" },
				body: {
					en: "Before redesigning the workflow, understand where authority, information, exceptions, and accountability currently diverge.",
					th: "ก่อนออกแบบ workflow ใหม่ ต้องเห็นก่อนว่าอำนาจ ข้อมูล กรณียกเว้น และความรับผิดชอบแยกออกจากกันตรงไหน",
				},
			},
		],
		ctaLabel: { en: "Start a conversation", th: "เล่าบริบท" },
		ctaHref: { en: "/apply", th: "/th/apply" },
		secondaryCtaLabel: { en: "How We Work", th: "ดูวิธีทำงาน" },
		secondaryCtaHref: { en: "/how-we-work", th: "/th/how-we-work" },
	},
	{
		slug: "leaders-become-bottlenecks",
		title: { en: "Leaders Become Decision Bottlenecks", th: "ผู้นำกลายเป็นคอขวดการตัดสินใจ" },
		description: {
			en: "A decision gate for founder, executive, and leadership bottlenecks that may reflect unclear authority rather than weak teams.",
			th: "จุดหยุดคิดสำหรับ founder ผู้บริหาร และผู้นำที่กลายเป็นคอขวด ซึ่งอาจสะท้อนอำนาจที่ไม่ชัด ไม่ใช่ทีมไม่เก่ง",
		},
		kicker: { en: "Leadership bottleneck", th: "คอขวดของผู้นำ" },
		headline: {
			en: "When every decision returns to leadership, the issue may not be delegation.",
			th: "เมื่อทุกการตัดสินใจไหลกลับมาหาผู้นำ ปัญหาอาจไม่ใช่แค่การ delegate",
		},
		lede: {
			en: "Founders and executives often become bottlenecks when authority, responsibility, information, and risk are not aligned across the organization.",
			th: "Founder และผู้บริหารมักกลายเป็นคอขวดเมื่ออำนาจ ความรับผิดชอบ ข้อมูล และความเสี่ยงในองค์กรไม่สอดคล้องกัน",
		},
		decisionState: {
			en: "The visitor is deciding whether the leader needs coaching, a new hire, or a different decision system.",
			th: "ผู้เข้าชมกำลังตัดสินใจว่าผู้นำต้องการ coaching คนใหม่ หรือระบบการตัดสินใจแบบใหม่",
		},
		sections: [
			{
				kicker: { en: "Hidden pattern", th: "รูปแบบที่ซ่อนอยู่" },
				title: { en: "Teams cannot own decisions they are not structurally allowed to make.", th: "ทีมถือการตัดสินใจไม่ได้ หากโครงสร้างไม่อนุญาตให้ตัดสินใจจริง" },
				body: {
					en: "If responsibility is distributed but authority remains centralized, work will keep returning to the leader.",
					th: "ถ้ากระจายความรับผิดชอบแต่ไม่กระจายอำนาจ งานจะไหลกลับมาหาผู้นำอยู่ดี",
				},
			},
			{
				kicker: { en: "Decision gate", th: "คำถามก่อนแก้" },
				title: { en: "Is this a personal bottleneck or an organizational design issue?", th: "นี่คือปัญหาส่วนบุคคล หรือปัญหาการออกแบบองค์กร" },
				body: {
					en: "The answer changes whether the next move is coaching, hiring, role design, escalation rules, or a deeper reality mapping engagement.",
					th: "คำตอบจะเปลี่ยนว่าควร coaching, hiring, redesign บทบาท, กำหนด escalation หรือเริ่มจากการเข้าใจความจริงทั้งระบบ",
				},
			},
		],
		ctaLabel: { en: "Start a conversation", th: "เล่าบริบท" },
		ctaHref: { en: "/apply", th: "/th/apply" },
		secondaryCtaLabel: { en: "Strategic Advisory", th: "ดู Strategic Advisory" },
		secondaryCtaHref: { en: "/advisory/strategic-decisions", th: "/th/advisory/strategic-decisions" },
	},
];

export const workFormats: DecisionPage[] = [
	{
		slug: "reality-mapping",
		title: { en: "Reality Mapping", th: "Reality Mapping" },
		description: {
			en: "Understand what is actually happening before changing people, workflows, structures, technology, or strategy.",
			th: "เข้าใจสิ่งที่กำลังเกิดขึ้นจริง ก่อนเปลี่ยนคน workflow โครงสร้าง เทคโนโลยี หรือกลยุทธ์",
		},
		kicker: { en: "Work With Us", th: "รูปแบบการทำงานร่วมกัน" },
		headline: {
			en: "Understand what is actually happening before changing anything.",
			th: "เข้าใจสิ่งที่กำลังเกิดขึ้นจริง ก่อนเปลี่ยนอะไร",
		},
		lede: {
			en: "Reality Mapping creates shared organizational reality so leaders can determine whether they are solving the right problem before committing major resources.",
			th: "Reality Mapping สร้างความเข้าใจร่วมขององค์กร เพื่อให้ผู้นำตัดสินใจได้ว่ากำลังแก้ปัญหาถูกจุดหรือไม่ ก่อนลงทรัพยากรสำคัญ",
		},
		decisionState: {
			en: "The organization is not yet confident that the visible problem is the real problem.",
			th: "องค์กรยังไม่มั่นใจว่าสิ่งที่มองเห็นคือปัญหาจริง",
		},
		sections: [
			{
				kicker: { en: "When this becomes necessary", th: "เมื่อไหร่ที่จำเป็น" },
				title: { en: "The cost of being wrong is becoming high.", th: "ต้นทุนของการแก้ผิดจุดเริ่มสูงขึ้น" },
				body: {
					en: "Use this when leaders are considering change but cannot yet explain what is actually causing the pattern.",
					th: "ใช้เมื่อผู้นำกำลังจะเปลี่ยนบางอย่าง แต่ยังอธิบายไม่ได้ว่ารูปแบบที่เกิดขึ้นมีสาเหตุจากอะไรจริง",
				},
			},
			{
				kicker: { en: "What it helps decide", th: "ช่วยตัดสินใจอะไร" },
				title: { en: "What should change, what should wait, and what should remain untouched.", th: "อะไรควรเปลี่ยน อะไรควรรอ และอะไรไม่ควรถูกแตะ" },
				body: {
					en: "The outcome is not a report. It is organizational confidence about the next responsible decision.",
					th: "ผลลัพธ์ไม่ใช่รายงาน แต่คือความมั่นใจขององค์กรต่อการตัดสินใจถัดไปอย่างรับผิดชอบ",
				},
			},
		],
		ctaLabel: { en: "Start a conversation", th: "เล่าบริบท" },
		ctaHref: { en: "/apply?interest=decision-operating-system-diagnostic", th: "/th/apply?interest=decision-operating-system-diagnostic" },
		secondaryCtaLabel: { en: "Explore problems", th: "ดูปัญหาที่พบบ่อย" },
		secondaryCtaHref: { en: "/problems", th: "/th/problems" },
	},
	{
		slug: "systems-architecture",
		title: { en: "Systems Architecture", th: "Systems Architecture" },
		description: {
			en: "Design the right changes once reality becomes clear.",
			th: "ออกแบบการเปลี่ยนแปลงที่ถูกต้อง เมื่อความจริงเริ่มชัด",
		},
		kicker: { en: "Work With Us", th: "รูปแบบการทำงานร่วมกัน" },
		headline: {
			en: "Design the right changes once reality becomes clear.",
			th: "ออกแบบสิ่งที่ควรเปลี่ยน เมื่อความจริงเริ่มชัด",
		},
		lede: {
			en: "Systems Architecture translates shared reality into operating models, workflows, decision rights, AI boundaries, and implementation priorities.",
			th: "Systems Architecture แปลงความเข้าใจร่วมให้เป็น operating model, workflow, สิทธิ์ตัดสินใจ, ขอบเขต AI และลำดับการนำไปใช้",
		},
		decisionState: {
			en: "The organization understands enough to design change but needs to protect the whole system.",
			th: "องค์กรเข้าใจพอจะออกแบบการเปลี่ยนแปลง แต่ต้องปกป้องระบบทั้งภาพรวม",
		},
		sections: [
			{
				kicker: { en: "Organizational integrity", th: "Organizational Integrity" },
				title: { en: "Do not fix one part by damaging another.", th: "อย่าแก้ส่วนหนึ่งจนสร้างปัญหาใหม่ในอีกส่วน" },
				body: {
					en: "The work considers consequences across authority, responsibility, information, technology, human load, and governance.",
					th: "งานนี้พิจารณาผลกระทบข้ามอำนาจ ความรับผิดชอบ ข้อมูล เทคโนโลยี ภาระของคน และการกำกับดูแล",
				},
			},
			{
				kicker: { en: "Architecture decisions", th: "การตัดสินใจด้านแบบ" },
				title: { en: "The design must clarify how decisions move.", th: "แบบที่ดีต้องทำให้การตัดสินใจเดินชัดขึ้น" },
				body: {
					en: "This may include role boundaries, escalation, metric ownership, human-AI workflows, and what not to automate.",
					th: "อาจรวมถึงขอบเขตบทบาท escalation เจ้าของตัวชี้วัด workflow ระหว่างคนกับ AI และสิ่งที่ไม่ควรถูก automate",
				},
			},
		],
		ctaLabel: { en: "Discuss the decision context", th: "เล่าบริบทการตัดสินใจ" },
		ctaHref: { en: "/apply?interest=operating-model-workflow-architecture", th: "/th/apply?interest=operating-model-workflow-architecture" },
		secondaryCtaLabel: { en: "Reality Mapping", th: "Reality Mapping" },
		secondaryCtaHref: { en: "/work-with-us/reality-mapping", th: "/th/work-with-us/reality-mapping" },
	},
	{
		slug: "implementation-stewardship",
		title: { en: "Implementation Stewardship", th: "Implementation Stewardship" },
		description: {
			en: "Protect the integrity of change while it is being built.",
			th: "ปกป้องความสมบูรณ์ของการเปลี่ยนแปลงระหว่างที่กำลังถูกสร้าง",
		},
		kicker: { en: "Work With Us", th: "รูปแบบการทำงานร่วมกัน" },
		headline: {
			en: "Protect the integrity of change while it is being built.",
			th: "ปกป้องความสมบูรณ์ของการเปลี่ยนแปลงระหว่างลงมือสร้าง",
		},
		lede: {
			en: "Implementation Stewardship helps ensure that specialist execution does not distort the original organizational logic, decision boundaries, and governance requirements.",
			th: "Implementation Stewardship ช่วยให้การลงมือของผู้เชี่ยวชาญไม่ทำให้ตรรกะองค์กร ขอบเขตการตัดสินใจ และเงื่อนไขการกำกับดูแลเพี้ยนไป",
		},
		decisionState: {
			en: "The organization has a direction but is wary of implementation drift.",
			th: "องค์กรมีทิศทางแล้ว แต่กังวลงานจะเพี้ยนระหว่าง implement",
		},
		sections: [
			{
				kicker: { en: "Why good designs drift", th: "ทำไมแบบที่ดีถึงเพี้ยน" },
				title: { en: "Every build creates new decisions.", th: "ทุกการสร้างระบบทำให้เกิดการตัดสินใจใหม่" },
				body: {
					en: "Without design stewardship, small implementation choices can quietly change responsibility, control, data meaning, and user behavior.",
					th: "ถ้าไม่มีผู้ดูแลด้านแบบ การตัดสินใจเล็ก ๆ ระหว่างทำจริงอาจเปลี่ยนความรับผิดชอบ การควบคุม ความหมายของข้อมูล และพฤติกรรมผู้ใช้",
				},
			},
			{
				kicker: { en: "Boundary", th: "ขอบเขต" },
				title: { en: "SE Ocean protects design integrity; specialists own delivery.", th: "SE Ocean ดูแลความตรงของแบบ ผู้เชี่ยวชาญรับผิดชอบงานส่งมอบ" },
				body: {
					en: "Leadership keeps authority. Builders keep technical responsibility. SE Ocean keeps the architecture coherent.",
					th: "ผู้นำยังถืออำนาจ ผู้สร้างถือความรับผิดชอบทางเทคนิค SE Ocean ดูแลให้ architecture ไม่แตกกระจาย",
				},
			},
		],
		ctaLabel: { en: "Start a conversation about implementation risk", th: "คุยเรื่องความเสี่ยงระหว่าง implement" },
		ctaHref: { en: "/apply?interest=implementation-stewardship", th: "/th/apply?interest=implementation-stewardship" },
		secondaryCtaLabel: { en: "Systems Architecture", th: "Systems Architecture" },
		secondaryCtaHref: { en: "/work-with-us/systems-architecture", th: "/th/work-with-us/systems-architecture" },
	},
	{
		slug: "strategic-advisory",
		title: { en: "Strategic Advisory", th: "Strategic Advisory" },
		description: {
			en: "Navigate future complexity without creating new organizational dependency.",
			th: "นำทางความซับซ้อนระยะถัดไป โดยไม่สร้างการพึ่งพาใหม่",
		},
		kicker: { en: "Work With Us", th: "รูปแบบการทำงานร่วมกัน" },
		headline: {
			en: "Navigate future complexity without creating new organizational dependency.",
			th: "นำทางความซับซ้อนระยะถัดไป โดยไม่สร้างการพึ่งพาใหม่",
		},
		lede: {
			en: "Strategic Advisory supports judgment when complexity returns. It does not replace leadership authority or become a permanent decision crutch.",
			th: "Strategic Advisory สนับสนุน judgment เมื่อความซับซ้อนกลับมา แต่ไม่แทนอำนาจผู้นำและไม่กลายเป็นไม้ค้ำการตัดสินใจถาวร",
		},
		decisionState: {
			en: "The visitor needs external perspective without surrendering responsibility.",
			th: "ผู้เข้าชมต้องการมุมมองภายนอกโดยไม่ยกความรับผิดชอบออกไป",
		},
		sections: [
			{
				kicker: { en: "What it supports", th: "ช่วยเรื่องอะไร" },
				title: { en: "Complex decisions where strategy, operations, people, and technology collide.", th: "การตัดสินใจซับซ้อนที่กลยุทธ์ งาน คน และเทคโนโลยีชนกัน" },
				body: {
					en: "Founder decisions, executive trade-offs, AI governance, growth choices, and operating-model tensions can sit here as use cases, not standalone products.",
					th: "การตัดสินใจของ founder, trade-off ของผู้บริหาร, governance ของ AI, ทางเลือกด้าน growth และแรงตึงของ operating model อยู่ที่นี่ในฐานะ use case ไม่ใช่สินค้าแยก",
				},
			},
			{
				kicker: { en: "Dependency boundary", th: "ขอบเขตการพึ่งพา" },
				title: { en: "SE Ocean helps leaders think; it does not decide for them.", th: "SE Ocean ช่วยผู้นำคิด แต่ไม่ตัดสินใจแทน" },
				body: {
					en: "Responsibility and authority remain inside the organization.",
					th: "ความรับผิดชอบและอำนาจยังต้องอยู่ในองค์กร",
				},
			},
		],
		ctaLabel: { en: "Share the decision context", th: "เล่าบริบทการตัดสินใจ" },
		ctaHref: { en: "/apply?interest=strategic-systems", th: "/th/apply?interest=strategic-systems" },
		secondaryCtaLabel: { en: "How We Think", th: "ดูวิธีคิด" },
		secondaryCtaHref: { en: "/how-we-think", th: "/th/how-we-think" },
	},
];

export const standalonePages: Record<string, DecisionPage> = {
	"how-we-think": {
		slug: "how-we-think",
		title: { en: "How We Think", th: "วิธีคิด" },
		description: {
			en: "How Parit Ritchai reads uncertainty, systems, human reality, evidence, and constraints before recommending change through SE Ocean.",
			th: "วิธีที่ปาริศ ฤทธิ์ชัย จัดการความไม่รู้ อ่านระบบและความจริงของมนุษย์ ตรวจหลักฐาน และสร้างทางออกผ่าน SE Ocean",
		},
		kicker: { en: "The judgment behind every engagement", th: "วิธีคิดเบื้องหลังงานทุกชิ้น" },
		headline: {
			en: "I do not need to know everything at the beginning. I need to know how to find what is true without breaking what matters.",
			th: "ฉันไม่จำเป็นต้องรู้ทุกอย่างตั้งแต่ต้น แต่ต้องรู้ว่าจะค้นหาความจริงอย่างไร โดยไม่ทำลายสิ่งที่ยังสำคัญ",
		},
		lede: {
			en: "SE Ocean is founder-led work. My advantage is not a framework that claims to know every industry. It is the discipline to organize what is unknown, read the whole system and the humans inside it, find evidence that changes the decision, and design only what the situation can responsibly carry.",
			th: "SE Ocean เป็นงานที่ฉันรับผิดชอบการอ่านปัญหาและคุณภาพสุดท้ายด้วยตัวเอง จุดแข็งจึงไม่ใช่ framework ที่อ้างว่าใช้ตอบได้ทุกอุตสาหกรรม แต่คือการจัดสิ่งที่ยังไม่รู้ มองทั้งระบบและมนุษย์ในนั้น หาหลักฐานที่เปลี่ยนการตัดสินใจ และออกแบบเฉพาะสิ่งที่สถานการณ์รับไหวอย่างรับผิดชอบ",
		},
		decisionState: {
			en: "You are not hiring certainty on day one. You are hiring the judgment to distinguish what is true, what is assumed, and what can responsibly change.",
			th: "สิ่งที่คุณกำลังจ้างไม่ใช่ความมั่นใจตั้งแต่วันแรก แต่คือวิจารณญาณที่แยกได้ว่าอะไรจริง อะไรเป็นเพียงข้อสันนิษฐาน และอะไรเปลี่ยนได้อย่างรับผิดชอบ",
		},
		sections: [
			{
				key: "unknowns",
				kicker: { en: "Do not turn uncertainty into certainty too early", th: "ไม่รีบเปลี่ยนความไม่รู้ให้กลายเป็นความมั่นใจ" },
				title: { en: "The first task is not to answer the problem. It is to organize what is not yet known.", th: "งานแรกไม่ใช่รีบตอบว่าปัญหาคืออะไร แต่คือจัดสิ่งที่ยังไม่รู้ให้ตรวจต่อได้" },
				body: {
					en: "Complex situations usually arrive with several plausible explanations. The most persuasive explanation can quietly become a conclusion before anyone has checked it. I keep five different kinds of knowing separate so language cannot outrun reality.",
					th: "สถานการณ์ซับซ้อนมักมาพร้อมคำอธิบายที่ฟังสมเหตุผลหลายแบบ คำอธิบายที่น่าเชื่อที่สุดอาจกลายเป็นข้อสรุปก่อนมีใครตรวจ ฉันจึงแยกความรู้ห้าชนิดออกจากกัน เพื่อไม่ให้ภาษาวิ่งนำความจริง",
				},
				items: [
					{ title: { en: "Observation", th: "สิ่งที่สังเกตได้" }, body: { en: "What happened, where, when, and through whose work it can be traced.", th: "เกิดอะไรขึ้น ที่ไหน เมื่อไร และตรวจย้อนกลับผ่านงานของใครได้บ้าง" } },
					{ title: { en: "Evidence", th: "หลักฐาน" }, body: { en: "What supports, weakens, or contradicts an explanation.", th: "อะไรสนับสนุน ทำให้อ่อนลง หรือขัดแย้งกับคำอธิบายนั้น" } },
					{ title: { en: "Hypothesis", th: "สมมติฐาน" }, body: { en: "A plausible cause that is worth testing, not a root cause declared too early.", th: "สาเหตุที่เป็นไปได้และควรตรวจ ไม่ใช่ root cause ที่ประกาศเร็วเกินไป" } },
					{ title: { en: "Interpretation", th: "การตีความ" }, body: { en: "The meaning drawn from evidence, with rationale and confidence made visible.", th: "ความหมายที่อ่านจากหลักฐาน พร้อมเปิดให้เห็นเหตุผลและระดับความมั่นใจ" } },
					{ title: { en: "Recommendation", th: "คำแนะนำ" }, body: { en: "The next decision that the available confidence can actually justify.", th: "การตัดสินใจถัดไปที่ระดับความมั่นใจในตอนนั้นรองรับได้จริง" } },
				],
			},
			{
				key: "whole-system",
				kicker: { en: "Read the whole system, not the loudest symptom", th: "มองทั้งระบบ ไม่ใช่ตามเสียงที่ดังที่สุด" },
				title: { en: "A problem is rarely located exactly where it is first felt.", th: "ปัญหามักไม่ได้อยู่ตรงจุดเดียวกับที่คนรู้สึกถึงมันเป็นครั้งแรก" },
				body: {
					en: "A delay may look like a people problem while being produced by authority, information, exceptions, incentives, or an unspoken relationship. I read these layers together because changing only one can move the damage elsewhere.",
					th: "งานล่าช้าอาจดูเหมือนปัญหาของคน ทั้งที่ถูกสร้างจากอำนาจ ข้อมูล ข้อยกเว้น แรงจูงใจ หรือความสัมพันธ์ที่ไม่มีใครพูดถึง ฉันจึงอ่านหลายชั้นพร้อมกัน เพราะการแก้เพียงชั้นเดียวอาจแค่ย้ายความเสียหายไปที่อื่น",
				},
				items: [
					{ title: { en: "Declared authority and real authority", th: "อำนาจที่ประกาศกับอำนาจที่เกิดขึ้นจริง" }, body: { en: "Who is meant to decide, who actually decides, and who absorbs the risk when nobody does.", th: "ใครควรตัดสินใจ ใครเป็นคนตัดสินจริง และใครรับความเสี่ยงเมื่อไม่มีใครตัดสิน" } },
					{ title: { en: "Workflow and exceptions", th: "ขั้นตอนงานและข้อยกเว้น" }, body: { en: "How work is described versus how it survives contact with reality.", th: "งานถูกอธิบายไว้อย่างไร และต้องบิดตัวอย่างไรเมื่อเจอสถานการณ์จริง" } },
					{ title: { en: "Information and workarounds", th: "ข้อมูลและทางลัดที่คนสร้างขึ้น" }, body: { en: "What the system records, what people remember, and what never reaches a formal channel.", th: "ระบบบันทึกอะไร คนต้องจำอะไรเอง และอะไรไม่เคยเข้าสู่ช่องทางทางการ" } },
					{ title: { en: "Human load and relationships", th: "ภาระของคนและความสัมพันธ์" }, body: { en: "Who translates, reassures, repairs, or protects the system without that work being named.", th: "ใครคอยแปล ประคอง ซ่อม หรือปกป้องระบบ ทั้งที่งานเหล่านั้นไม่เคยถูกนับ" } },
					{ title: { en: "Technology and economics", th: "เทคโนโลยีและสมการธุรกิจ" }, body: { en: "What the tool makes faster, what it hides, and whether the business equation still works.", th: "เครื่องมือทำให้อะไรเร็วขึ้น ซ่อนอะไรไว้ และสมการธุรกิจยังเดินต่อได้หรือไม่" } },
				],
			},
			{
				key: "constraints",
				kicker: { en: "Treat constraints as design material", th: "ใช้ข้อจำกัดเป็นวัสดุในการออกแบบ" },
				title: { en: "Not every constraint should be removed. Some must be respected; others can be designed around.", th: "ไม่ใช่ทุกข้อจำกัดควรถูกกำจัด บางอย่างต้องเคารพ และบางอย่างต้องออกแบบทางอ้อม" },
				body: {
					en: "A responsible solution cannot demand that every stakeholder disclose more, surrender authority, accept more risk, or dismantle a structure they still depend on. I distinguish the conditions that cannot change, the things that should not be touched, and the space where a new option can still be built.",
					th: "ทางออกที่รับผิดชอบไม่ควรบังคับให้ทุกฝ่ายเปิดเผยมากขึ้น ยอมเสียอำนาจ รับความเสี่ยงเพิ่ม หรือรื้อโครงสร้างที่ยังต้องพึ่งพา ฉันจึงแยกให้ออกว่าเงื่อนไขใดเปลี่ยนไม่ได้ สิ่งใดไม่ควรถูกแตะ และตรงไหนยังสร้างทางเลือกใหม่ได้",
				},
				items: [
					{ title: { en: "Cannot change now", th: "ตอนนี้เปลี่ยนไม่ได้" }, body: { en: "A real boundary the design must survive, not wish away.", th: "ขอบเขตจริงที่แบบต้องอยู่รอดภายใต้มัน ไม่ใช่แค่หวังให้หายไป" } },
					{ title: { en: "Should remain untouched", th: "ยังไม่ควรถูกแตะ" }, body: { en: "Something still valuable, safe, or necessary to people inside the system.", th: "สิ่งที่ยังมีคุณค่า ปลอดภัย หรือจำเป็นต่อคนในระบบ" } },
					{ title: { en: "Can be redesigned", th: "ออกแบบใหม่ได้" }, body: { en: "The controllable layer where a better rule, boundary, or source of value can be created.", th: "ชั้นที่ควบคุมได้ และยังสร้างกติกา ขอบเขต หรือคุณค่าใหม่ขึ้นมาได้" } },
				],
			},
			{
				key: "reframe",
				kicker: { en: "Change the equation before optimizing it", th: "เปลี่ยนสมการก่อนพยายามทำให้สมการเดิมดีขึ้น" },
				title: { en: "When the original game cannot be won, I look for a different reason to be chosen.", th: "เมื่อชนะในเกมเดิมไม่ได้ ฉันจะมองหาเหตุผลใหม่ที่ทำให้คนเลือก" },
				body: {
					en: "This is where strategy, system design, and human understanding become one piece of work. I look for what cannot be negotiated, what people care about but cannot yet name, what evidence would change their decision, and where value can be added without rebuilding everything.",
					th: "ตรงนี้คือจุดที่กลยุทธ์ การออกแบบระบบ และความเข้าใจมนุษย์กลายเป็นงานชิ้นเดียวกัน ฉันมองหาสิ่งที่ต่อรองไม่ได้ สิ่งที่คนให้ความสำคัญแต่ยังไม่มีภาษาเรียก หลักฐานที่จะเปลี่ยนการตัดสินใจ และจุดที่เพิ่มคุณค่าได้โดยไม่ต้องรื้อทุกอย่าง",
				},
				items: [
					{ title: { en: "What cannot be won on the existing terms?", th: "อะไรที่ไม่มีทางชนะด้วยกติกาเดิม" }, body: { en: "Cost, access, authority, time, or another condition that makes optimization insufficient.", th: "ต้นทุน การเข้าถึง อำนาจ เวลา หรือเงื่อนไขอื่นที่ทำให้การปรับเล็กน้อยไม่เพียงพอ" } },
					{ title: { en: "What does a person care about before they can articulate it?", th: "คนให้ความสำคัญกับอะไร ก่อนจะอธิบายมันออกมาได้" }, body: { en: "Anxiety, trust, dignity, safety, control, or relief can contain an unspoken source of value.", th: "ความกังวล ความไว้วางใจ ศักดิ์ศรี ความปลอดภัย การควบคุม หรือความโล่งใจ อาจซ่อนคุณค่าที่ยังไม่มีภาษาเรียก" } },
					{ title: { en: "What would make that value credible?", th: "อะไรทำให้คุณค่านั้นน่าเชื่อ" }, body: { en: "A process, boundary, test, artifact, or operating rule—not a stronger claim.", th: "กระบวนการ ขอบเขต การตรวจ เอกสาร หรือกติกาการทำงาน ไม่ใช่เพียงคำโฆษณาที่ดังขึ้น" } },
					{ title: { en: "What can change without changing everything?", th: "อะไรเปลี่ยนได้โดยไม่ต้องเปลี่ยนทุกอย่าง" }, body: { en: "The smallest structural move that creates a different outcome without unnecessary cost or risk.", th: "การขยับเชิงโครงสร้างที่เล็กที่สุด แต่สร้างผลลัพธ์ใหม่ได้โดยไม่เพิ่มต้นทุนหรือความเสี่ยงเกินจำเป็น" } },
				],
			},
			{
				key: "evidence",
				kicker: { en: "Evidence earns the right to act", th: "หลักฐานทำให้ความคิดมีสิทธิ์กลายเป็นการลงมือ" },
				title: { en: "A good idea is not yet a responsible recommendation.", th: "ความคิดที่ดี ยังไม่เท่ากับคำแนะนำที่รับผิดชอบ" },
				body: {
					en: "I look for the smallest body of evidence that can materially change the decision. The goal is not to collect everything. It is to know which hypothesis is becoming stronger, which is weakening, what remains unknown, and what level of confidence the consequence requires.",
					th: "ฉันมองหาชุดหลักฐานที่เล็กที่สุด แต่มีน้ำหนักพอจะเปลี่ยนการตัดสินใจ เป้าหมายไม่ใช่เก็บทุกอย่าง แต่คือรู้ว่าสมมติฐานใดแข็งแรงขึ้น สมมติฐานใดอ่อนลง อะไรยังไม่รู้ และผลที่ตามมาต้องการความมั่นใจระดับไหน",
				},
				items: [
					{ title: { en: "What would support this explanation?", th: "อะไรจะสนับสนุนคำอธิบายนี้" }, body: { en: "Define the signal before looking for confirmation.", th: "กำหนดสัญญาณก่อนเริ่มค้นหาสิ่งที่มายืนยัน" } },
					{ title: { en: "What would contradict it?", th: "อะไรจะขัดแย้งกับมัน" }, body: { en: "A hypothesis that cannot be weakened is not being tested.", th: "สมมติฐานที่ไม่มีทางถูกทำให้อ่อนลง แปลว่ายังไม่ได้ถูกตรวจจริง" } },
					{ title: { en: "What remains unknown?", th: "อะไรยังไม่รู้" }, body: { en: "Unknowns stay visible instead of being hidden inside confident language.", th: "สิ่งที่ยังไม่รู้ต้องยังมองเห็น ไม่ถูกซ่อนไว้ใต้ภาษาที่มั่นใจ" } },
					{ title: { en: "What consequence sets the confidence threshold?", th: "ผลกระทบกำหนดระดับความมั่นใจอย่างไร" }, body: { en: "Replacing a person, changing a system, and running a reversible experiment should not require the same standard of proof.", th: "การเปลี่ยนคน เปลี่ยนระบบ และทดลองสิ่งที่ย้อนกลับได้ ไม่ควรใช้มาตรฐานหลักฐานเท่ากัน" } },
				],
			},
			{
				key: "intervention",
				kicker: { en: "Turn understanding into a viable intervention", th: "เปลี่ยนความเข้าใจให้เป็นทางออกที่ระบบรับไหว" },
				title: { en: "A responsible answer changes only what the evidence and consequence require.", th: "ทางออกที่รับผิดชอบเปลี่ยนเท่าที่จำเป็น ไม่ใช่เปลี่ยนทุกอย่างที่แตะได้" },
				body: {
					en: "Once the problem is clear enough, I translate the reasoning into decisions the organization can actually carry: what changes, what remains, who holds authority, how work moves, and what evidence will tell us whether the intervention is helping. The design has to survive real people, handoffs, exceptions, cost, and pressure—not only look coherent on paper.",
					th: "เมื่อเห็นปัญหาชัดพอ ฉันจะแปลงเหตุผลให้เป็นการตัดสินใจที่องค์กรถือไปใช้ได้จริง: อะไรต้องเปลี่ยน อะไรควรคงไว้ ใครถืออำนาจ งานจะไหลอย่างไร และหลักฐานแบบไหนจะบอกว่าทางออกกำลังช่วยอยู่ แบบที่ดีต้องอยู่รอดท่ามกลางคนจริง จุดส่งต่องาน ข้อยกเว้น ต้นทุน และแรงกดดัน ไม่ใช่เพียงดูสมเหตุผลบนกระดาษ",
				},
				items: [
					{ title: { en: "Change the smallest structural layer that matters", th: "เปลี่ยนชั้นโครงสร้างที่เล็กที่สุดแต่มีผลจริง" }, body: { en: "Avoid rebuilding the whole system when one boundary, decision path, or operating rule can change the outcome.", th: "ไม่รื้อทั้งระบบ หากการขยับขอบเขต เส้นทางตัดสินใจ หรือกติกาการทำงานเพียงจุดเดียวเปลี่ยนผลลัพธ์ได้" } },
					{ title: { en: "Protect what still works", th: "รักษาสิ่งที่ยังทำงานได้ดี" }, body: { en: "A new design should not destroy useful capability, trust, or informal coordination without a stronger replacement.", th: "แบบใหม่ไม่ควรทำลายความสามารถ ความไว้วางใจ หรือการประสานงานที่ยังมีคุณค่า หากยังไม่มีสิ่งที่ดีกว่ามารองรับ" } },
					{ title: { en: "Make authority and handoffs explicit", th: "ทำให้อำนาจและจุดส่งต่องานชัดเจน" }, body: { en: "People need to know who decides, who acts, who reviews, and where an exception goes.", th: "ทุกคนต้องรู้ว่าใครตัดสินใจ ใครลงมือ ใครทบทวน และเมื่อเกิดข้อยกเว้นต้องส่งไปที่ใด" } },
					{ title: { en: "Define review and reversal before rollout", th: "กำหนดจุดทบทวนและทางถอยก่อนนำไปใช้" }, body: { en: "Acceptance criteria, warning signals, and reversible steps keep implementation from becoming blind commitment.", th: "เกณฑ์ตรวจรับ สัญญาณเตือน และขั้นตอนที่ย้อนกลับได้ ช่วยไม่ให้การนำไปใช้กลายเป็นการเดินหน้าทั้งที่ยังมองไม่เห็นผล" } },
				],
			},
			{
				key: "agency",
				kicker: { en: "Help without taking authority", th: "ช่วยโดยไม่เอาอำนาจการตัดสินใจไป" },
				title: { en: "The work should return a clearer decision—not make the client dependent on my answer.", th: "งานควรคืนการตัดสินใจที่ชัดขึ้นให้ลูกค้า ไม่ใช่ทำให้ลูกค้าต้องพึ่งคำตอบของฉัน" },
				body: {
					en: "I am accountable for the quality of the analysis, the design, and the boundary of the claim. The client retains authority over the decision whose consequences they must carry. Sometimes the responsible result is to design. Sometimes it is to investigate further, refer to a specialist, handle it internally, or change nothing.",
					th: "ฉันรับผิดชอบคุณภาพของการวิเคราะห์ แบบ และขอบเขตของคำกล่าวอ้าง ส่วนลูกค้ายังถืออำนาจเหนือการตัดสินใจที่ต้องรับผล บางครั้งคำตอบคือออกแบบต่อ บางครั้งคือตรวจเพิ่ม ส่งต่อผู้เชี่ยวชาญ ให้ทีมจัดการเอง หรือไม่เปลี่ยนอะไรเลย",
				},
				items: [
					{ title: { en: "Make the options and consequences visible", th: "ทำให้ทางเลือกและผลที่ตามมามองเห็นได้" }, body: { en: "Clarity supports agency; it does not replace it.", th: "ความชัดเจนช่วยให้ตัดสินใจได้ดีขึ้น แต่ไม่ตัดสินใจแทน" } },
					{ title: { en: "State the limit of the analysis", th: "บอกขอบเขตของการวิเคราะห์" }, body: { en: "Say what the evidence can establish and what it still cannot.", th: "บอกให้ชัดว่าหลักฐานยืนยันอะไรได้ และอะไรยังยืนยันไม่ได้" } },
					{ title: { en: "Choose the responsible stopping point", th: "เลือกจุดหยุดที่รับผิดชอบ" }, body: { en: "Stop, self-handle, refer, deepen, or design—without treating more work as automatic success.", th: "หยุด ทำเอง ส่งต่อ ตรวจลึก หรือออกแบบ โดยไม่ถือว่างานที่มากขึ้นคือความสำเร็จโดยอัตโนมัติ" } },
				],
			},
		],
		ctaLabel: { en: "See how the work proceeds", th: "ดูว่างานดำเนินต่ออย่างไร" },
		ctaHref: { en: "/how-we-work", th: "/th/how-we-work" },
		secondaryCtaLabel: { en: "Explore cases and evidence", th: "ดูกรณีจริงและหลักฐาน" },
		secondaryCtaHref: { en: "/case-studies", th: "/th/case-studies" },
	},
	"how-we-work": {
		slug: "how-we-work",
		title: { en: "How We Work", th: "วิธีทำงาน" },
		description: {
			en: "How SE Ocean moves from uncertainty to shared reality, intervention design, internal capability, and strategic guidance.",
			th: "วิธีที่ SE Ocean พาองค์กรจากความไม่แน่ใจ สู่ความจริงร่วม การออกแบบสิ่งที่ควรเปลี่ยน ความสามารถภายใน และ strategic guidance",
		},
		kicker: { en: "Method after philosophy", th: "วิธีทำงานหลังวิธีคิด" },
		headline: {
			en: "From uncertainty to responsible change.",
			th: "จากความไม่แน่ใจ สู่การเปลี่ยนแปลงอย่างรับผิดชอบ",
		},
		lede: {
			en: "The sequence is designed to reduce the risk of solving the wrong problem before the organization commits people, time, money, technology, or change.",
			th: "ลำดับการทำงานนี้ออกแบบมาเพื่อลดความเสี่ยงของการแก้ผิดจุด ก่อนองค์กรลงคน เวลา เงิน เทคโนโลยี หรือการเปลี่ยนแปลง",
		},
		decisionState: {
			en: "The visitor understands the philosophy and wants to know how work begins.",
			th: "ผู้เข้าชมเข้าใจปรัชญาแล้ว และอยากรู้ว่าการทำงานเริ่มอย่างไร",
		},
		sections: [
			{
				kicker: { en: "Decision journey", th: "Decision Journey" },
				title: { en: "Something feels wrong. Then the organization learns where the decision risk really is.", th: "บางอย่างผิดปกติ จากนั้นองค์กรค่อยเห็นว่าความเสี่ยงของการตัดสินใจอยู่ตรงไหนจริง" },
				body: {
					en: "The work moves from recognition, to shared reality, to intervention design, to capability and future judgment.",
					th: "งานเดินจากการเห็นปัญหา การสร้างความจริงร่วม การออกแบบสิ่งที่ควรเปลี่ยน ไปสู่ความสามารถภายในและ judgment ระยะถัดไป",
				},
				items: [
					{ title: { en: "Understand Reality", th: "Understand Reality" }, body: { en: "Determine whether the organization is solving the right problem.", th: "ดูให้ออกว่าองค์กรกำลังแก้ปัญหาถูกจุดหรือไม่" } },
					{ title: { en: "Design The Right Intervention", th: "Design The Right Intervention" }, body: { en: "Design only the changes that reality justifies.", th: "ออกแบบเฉพาะสิ่งที่ความจริงรองรับว่าควรเปลี่ยน" } },
					{ title: { en: "Build Internal Capability", th: "Build Internal Capability" }, body: { en: "Help the organization carry the logic forward without dependency.", th: "ทำให้องค์กรถือ logic ต่อได้โดยไม่พึ่งพา" } },
					{ title: { en: "Strategic Guidance", th: "Strategic Guidance" }, body: { en: "Support future judgment when complexity returns.", th: "ช่วยคิดเมื่อความซับซ้อนกลับมา" } },
				],
			},
			{
				kicker: { en: "Depth pathway", th: "ระดับความลึก" },
				title: { en: "Begin narrowly. Deepen only when the evidence requires it.", th: "เริ่มจากขอบเขตเล็ก แล้วลงลึกเมื่อหลักฐานต้องการ" },
				body: {
					en: "Problem First Read, System Diagnostic, System Architecture, and Implementation Stewardship are one body of work at different depths. Later work is never automatic.",
					th: "Problem First Read, System Diagnostic, System Architecture และ Implementation Stewardship คือแกนงานเดียวกันในระดับความลึกที่ต่างกัน งานถัดไปไม่เกิดขึ้นอัตโนมัติ",
				},
			},
			{
				kicker: { en: "Boundary", th: "ขอบเขต" },
				title: { en: "SE Ocean does not replace leadership responsibility.", th: "SE Ocean ไม่แทนที่ความรับผิดชอบของผู้นำ" },
				body: {
					en: "The practice helps leaders see, design, and steward better decisions. Authority remains with the organization.",
					th: "เราช่วยผู้นำเห็น ออกแบบ และดูแลการตัดสินใจที่ดีขึ้น แต่อำนาจยังอยู่กับองค์กร",
				},
			},
		],
		ctaLabel: { en: "Start with one problem", th: "เริ่มจากปัญหาหนึ่งเรื่อง" },
		ctaHref: { en: "/apply?interest=problem-first-read", th: "/th/apply?interest=problem-first-read" },
		secondaryCtaLabel: { en: "Explore services", th: "ดูระดับบริการ" },
		secondaryCtaHref: { en: "/services", th: "/th/services" },
	},
	"case-studies": {
		slug: "case-studies",
		title: { en: "Case Studies", th: "กรณีศึกษา" },
		description: {
			en: "Evidence of decision patterns, prototypes, and selected work without overstating outcomes.",
			th: "หลักฐานของรูปแบบการตัดสินใจ ต้นแบบ และผลงานที่เลือก โดยไม่กล่าวอ้างเกินจริง",
		},
		kicker: { en: "Evidence without hype", th: "หลักฐานโดยไม่โฆษณาเกินจริง" },
		headline: {
			en: "Work should show what decision became clearer, not invent proof.",
			th: "งานของเราคือช่วยให้คนตัดสินใจได้ดีขึ้น ไม่ใช่การเป็นผู้ตัดสินใจแทน",
		},
		lede: {
			en: "SE Ocean separates prototypes, advisory contribution, and verified client outcomes. The useful question is what risk was reduced and what judgment improved.",
			th: "SE Ocean แยกต้นแบบ บทบาทที่ปรึกษา และผลลัพธ์ที่ยืนยันได้ออกจากกัน คำถามสำคัญคือความเสี่ยงใดลดลง และการตัดสินใจของคนในองค์กรชัดขึ้นอย่างไร",
		},
		decisionState: {
			en: "The visitor is deciding whether this way of thinking is credible.",
			th: "ผู้เข้าชมกำลังตัดสินใจว่าวิธีคิดนี้น่าเชื่อถือหรือไม่",
		},
		sections: [
			{
				kicker: { en: "Pattern", th: "Pattern" },
				title: { en: "AgenSea", th: "AgenSea" },
				body: {
					en: "A structural-transparency prototype showing how trust, governance, and system boundaries can be designed before scale.",
					th: "ต้นแบบด้านความโปร่งใสเชิงโครงสร้างที่แสดงให้เห็นว่า trust, governance และขอบเขตระบบควรถูกออกแบบก่อน scale",
				},
			},
			{
				kicker: { en: "Pattern", th: "Pattern" },
				title: { en: "Farm Fun Village Organic", th: "Farm Fun Village Organic" },
				body: {
					en: "Advisory work connecting agritech, wellness, growth, digital systems, and operating-model decisions.",
					th: "งานที่ปรึกษาที่เชื่อม agritech, wellness, growth, digital systems และ operating-model decisions",
				},
			},
			{
				kicker: { en: "Pattern", th: "Pattern" },
				title: { en: "Search & Growth Systems", th: "Search & Growth Systems" },
				body: {
					en: "Experience across enterprise search, information architecture, content systems, and digital growth decisions.",
					th: "ประสบการณ์ด้าน enterprise search, information architecture, content systems และการตัดสินใจด้าน digital growth",
				},
			},
		],
		ctaLabel: { en: "Start a conversation", th: "เล่าบริบท" },
		ctaHref: { en: "/apply", th: "/th/apply" },
		secondaryCtaLabel: { en: "How We Think", th: "ดูวิธีคิด" },
		secondaryCtaHref: { en: "/how-we-think", th: "/th/how-we-think" },
	},
	"faq": {
		slug: "faq",
		title: { en: "FAQ", th: "คำถามที่พบบ่อย" },
		description: {
			en: "Fit, process, boundaries, and what to expect before starting a conversation with SE Ocean.",
			th: "ความเหมาะสม วิธีทำงาน ขอบเขต เงื่อนไข และสิ่งที่ควรรู้ก่อนเริ่มคุยกับ SE Ocean",
		},
		kicker: { en: "Before you share context", th: "ก่อนเล่าบริบท" },
		headline: {
			en: "Questions that should be clear before a conversation begins.",
			th: "คำถามที่ควรชัดก่อนเริ่มบทสนทนา",
		},
		lede: {
			en: "The first step is not a proposal. It is enough context to decide whether SE Ocean can responsibly help.",
			th: "ก้าวแรกไม่ใช่ข้อเสนอราคา แต่คือบริบทที่เพียงพอให้ตัดสินใจว่า SE Ocean ช่วยอย่างรับผิดชอบได้หรือไม่",
		},
		decisionState: {
			en: "The visitor is validating fit and expectations before contacting.",
			th: "ผู้เข้าชมกำลังตรวจความเหมาะสมและความคาดหวังก่อนติดต่อ",
		},
		sections: [
			{
				kicker: { en: "Fit", th: "ความเหมาะสม" },
				title: { en: "Do we need to know the exact problem first?", th: "ต้องรู้ปัญหาชัดก่อนหรือไม่" },
				body: {
					en: "No. SE Ocean is most useful when the pattern is real but the organization is not yet confident what is causing it.",
					th: "ไม่จำเป็น SE Ocean มีประโยชน์ที่สุดเมื่อรูปแบบที่เกิดขึ้นจริง แต่      องค์กรยังไม่มั่นใจว่าสาเหตุคืออะไร",
				},
			},
			{
				kicker: { en: "Boundary", th: "ขอบเขต" },
				title: { en: "Does SE Ocean implement everything?", th: "SE Ocean ลงมือ implement ทุกอย่างหรือไม่" },
				body: {
					en: "No. SE Ocean holds diagnosis, design judgment, and stewardship. Specialist builders own technical delivery when needed.",
					th: "ไม่ SE Ocean ถือการวินิจฉัย การตัดสินใจด้านแบบ และ stewardship ส่วนผู้เชี่ยวชาญถือการลงมือทางเทคนิคเมื่อจำเป็น",
				},
			},
			{
				kicker: { en: "Next step", th: "ก้าวถัดไป" },
				title: { en: "What happens after I submit context?", th: "หลังส่งบริบทจะเกิดอะไรขึ้น" },
				body: {
					en: "SE Ocean reviews fit, conflict, urgency, and starting point. The answer may be a conversation, a request for clarity, a referral, or a decline.",
					th: "SE Ocean จะดูความเหมาะสม conflict ความเร่งด่วน และจุดเริ่มต้น ผลอาจเป็นการนัดคุย ขอข้อมูลเพิ่ม แนะนำต่อ หรือปฏิเสธงาน",
				},
			},
		],
		ctaLabel: { en: "Start a conversation", th: "เล่าบริบท" },
		ctaHref: { en: "/apply", th: "/th/apply" },
		secondaryCtaLabel: { en: "How SE Ocean works", th: "ดูวิธีทำงาน" },
		secondaryCtaHref: { en: "/how-we-work", th: "/th/how-we-work" },
	},
};

export function pathFor(lang: DecisionLang, path: string) {
	return lang === "th" ? `/th${path === "/" ? "" : path}` : path;
}

export function getProblem(slug: string | undefined) {
	return problemPages.find((page) => page.slug === slug);
}

export function getWorkFormat(slug: string | undefined) {
	return workFormats.find((page) => page.slug === slug);
}
