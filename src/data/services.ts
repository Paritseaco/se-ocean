export interface ServiceSubItem {
	title: string;
	description: string;
	useCase: string;
	deliverable: string;
}

export interface ServiceDiagramNode {
	label: string;
	thLabel?: string;
	tone?: "primary" | "accent" | "neutral";
}

/**
 * 3-row "spec sheet" displayed at the top of the service hero, matching
 * Brand CI slide 19. Optional — services without this just don't render
 * the meta block. Keep each value ≤ ~30 chars so the row stays single-line.
 */
export interface ServiceHeroMeta {
	scope: string;
	unit: string;
	next: string;
	thScope?: string;
	thUnit?: string;
	thNext?: string;
}

export interface ServiceDetail {
	slug: string;
	title: string;
	navLabel: string;
	kicker: string;
	summary: string;
	intro: string;
	/** Optional meta rows shown in hero (CI slide 19 pattern). */
	heroMeta?: ServiceHeroMeta;
	problemTitle: string;
	problem: string;
	entryPointsTitle: string;
	entryPoints: string[];
	outcomesTitle: string;
	outcomes: string[];
	scopeTitle: string;
	scope: string[];
	signalsTitle: string;
	signals: string[];
	subservicesTitle: string;
	subservicesIntro: string;
	subservices: ServiceSubItem[];
	diagramTitle: string;
	diagramIntro: string;
	diagramNodes: ServiceDiagramNode[];
	relatedServiceSlugs: string[];
	ctaLabel: string;
	metaTitle: string;
	metaDescription: string;
	/**
	 * Hex color used as the accent for this service page. It is exposed as a CSS variable
	 * `--service-accent` inside ServicePage. Allows each page to keep a distinct visual identity
	 * while sharing the same layout.
	 */
	accentColor: string;
	/**
	 * Identifier for the hero stripe/motif (e.g., the name of an SVG file or a CSS class).
	 * ServicePage will render a subtle animated background using this value.
	 */
	heroStripe: string;

	th?: Partial<{
		title: string;
		summary: string;
		intro: string;
		metaTitle: string;
		metaDescription: string;
		problemTitle: string;
		problem: string;
		entryPointsTitle: string;
		entryPoints: string[];
		outcomesTitle: string;
		outcomes: string[];
		scopeTitle: string;
		scope: string[];
		signalsTitle: string;
		signals: string[];
		subservicesTitle: string;
		subservicesIntro: string;
		subservices: ServiceSubItem[];
		diagramTitle: string;
		diagramIntro: string;
		ctaLabel: string;
	}>
}

export const services: ServiceDetail[] = [
	{
		slug: "diagnosis",
		title: "Diagnosis",
		navLabel: "Diagnosis",
		kicker: "Problem Mapping",
		summary:
			"Structural diagnosis of authority, responsibility, workflow, and decision logic — mapping the real source of friction before any action begins.",
		heroMeta: {
			scope: "Org-wide · cross-functional",
			unit: "2–6 weeks · depends on scope",
			next: "Transformation or Intervention",
			thScope: "ระดับองค์กร · cross-functional",
			thUnit: "2–6 สัปดาห์ · ขึ้นกับ scope",
			thNext: "Transformation หรือ Intervention",
		},
		intro:
			"Structural diagnosis is how SE Ocean maps what is actually happening before recommending any action. We examine authority, responsibility, workflow, and decision flow as one connected system — not separately — so the next step starts from a clear read, not a guess.",
		problemTitle: "When diagnosis becomes necessary",
		problem:
			"Leadership absorbs decisions that should be structurally distributed, teams rely on repeated coordination meetings to maintain flow, and execution becomes stable only when someone keeps correcting the system manually.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"Founder or executive dependence remains too high",
			"Workflow relies on manual coordination to stay functional",
			"Teams cannot trace ownership from issue to decision",
		],
		outcomesTitle: "What diagnosis establishes",
		outcomes: [
			"Where decision authority is structurally misplaced",
			"Which responsibilities are overlapping, absent, or materially misaligned",
			"How workflow design produces friction, delay, and unnecessary escalation",
			"What must be stabilised before further transformation begins",
		],
		scopeTitle: "Typical diagnostic scope",
		scope: [
			"Authority and accountability mapping",
			"Decision-path and workflow review",
			"Structural inconsistency analysis",
			"Initial risk and redesign priorities",
		],
		signalsTitle: "Common signals",
		signals: [
			"Too many issues escalate to founders or executive leadership",
			"Coordination depends on constant meetings and follow-up",
			"Teams cannot explain who owns a decision from beginning to end",
			"Transformation initiatives repeatedly stall without a clear cause",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Diagnosis does not have to begin as a full programme. These narrower services can be used on their own where a targeted review is enough.",
		subservices: [
			{
				title: "Authority Mapping Review",
				description:
					"A focused examination of where formal authority, practical authority, and decision burden diverge.",
				useCase: "Used when decisions keep flowing back to senior leaders despite a formal structure being in place.",
				deliverable: "Authority map with points of contradiction and escalation risk.",
			},
			{
				title: "Workflow Logic Audit",
				description:
					"A targeted review of the operational path through which work, approval, and exception handling currently move.",
				useCase: "Used when teams keep coordination alive through meetings, follow-ups, and manual intervention.",
				deliverable: "Workflow fault map with structural bottlenecks and instability points.",
			},
			{
				title: "Structural Readiness Assessment",
				description:
					"A short-form review used before transformation, automation, or restructuring begins.",
				useCase: "Used when the organisation needs a quick judgement on whether change should begin yet at all.",
				deliverable: "Readiness view with recommended entry path.",
			},
		],
		diagramTitle: "Diagnostic frame",
		diagramIntro:
			"The diagnostic process follows the organisation from authority through responsibility into workflow and visible failure signals.",
		diagramNodes: [
			{ label: "Authority", thLabel: "อำนาจ", tone: "primary" },
			{ label: "Responsibility", thLabel: "ความรับผิดชอบ", tone: "neutral" },
			{ label: "Workflow", thLabel: "Workflow", tone: "neutral" },
			{ label: "Escalation", thLabel: "การส่งต่อ", tone: "accent" },
		],
		relatedServiceSlugs: ["transformation", "automation", "intervention"],
		ctaLabel: "Request Diagnostic Review",
		accentColor: "#7A5A32",
		heroStripe: "diagnosis-stripe",
		metaTitle: "Structural Diagnosis Services",
		metaDescription:
			"Structural diagnosis services for organisations needing clarity on authority, responsibility, workflow, and decision architecture before change begins.",
		th: {
			title: "วินิจฉัยระบบและโครงสร้าง",
			summary: "วินิจฉัยเชิงโครงสร้างของอำนาจ ความรับผิดชอบ workflow และ decision logic — ระบุต้นตอของความติดขัดก่อนลงมือแก้",
			intro: "การวินิจฉัยระบบและโครงสร้างคือวิธีที่ SE Ocean ระบุว่าเกิดอะไรขึ้นจริงก่อนแนะนำการลงมือใดๆ เราตรวจ authority, responsibility, workflow และ decision flow เป็นระบบเดียวกัน เพื่อให้ก้าวต่อไป (Transformation, Automation หรือ Intervention) เริ่มจากภาพที่ชัด ไม่ใช่การเดา",
			metaTitle: "Systems Diagnosis and Architecture | SE Ocean",
			metaDescription: "ตรวจวิเคราะห์ระบบงาน โครงสร้างความรับผิดชอบ อำนาจตัดสินใจ และจุดติดขัด เพื่อให้เห็นสาเหตุเชิงโครงสร้างก่อนลงมือแก้",
			problemTitle: "เมื่อควรใช้บริการนี้",
			problem: "ผู้นำองค์กรแบกรับการตัดสินใจที่ควรกระจายออกไปในเชิงโครงสร้าง ทีมพึ่งพาการประชุมประสานงานซ้ำเพื่อให้งานเดินต่อได้ และการดำเนินงานจะคงเสถียรได้ก็ต่อเมื่อมีคนคอยแก้ไขระบบด้วยตนเอง",
			entryPointsTitle: "มักเริ่มจาก",
			entryPoints: [
				"ผู้ก่อตั้งหรือผู้บริหารยังถูกพึ่งพาในการตัดสินใจมากเกินไป",
				"การดำเนินงานต้องอาศัยการประสานงานด้วยมือเพื่อให้ระบบเดินหน้า",
				"ทีมไม่สามารถระบุได้ว่าความรับผิดชอบในการตัดสินใจอยู่ที่ใคร",
			],
			outcomesTitle: "ผลลัพธ์ที่ควรได้",
			outcomes: [
				"จุดที่อำนาจตัดสินใจถูกวางผิดตำแหน่งในเชิงโครงสร้าง",
				"ความรับผิดชอบที่ซ้อนทับ ขาดหาย หรือไม่สอดคล้องกับความเป็นจริง",
				"วิธีที่การออกแบบ workflow ก่อให้เกิดแรงเสียดทาน ความล่าช้า และการส่งต่อที่ไม่จำเป็น",
				"สิ่งที่ต้องสร้างเสถียรภาพก่อนจะเริ่มการเปลี่ยนแปลงในขั้นต่อไป",
			],
			scopeTitle: "สิ่งที่ SE Ocean ตรวจดู",
			scope: [
				"การจัดทำแผนผังอำนาจและความรับผิดชอบ",
				"การทบทวนเส้นทางการตัดสินใจและ workflow",
				"การวิเคราะห์ความไม่สอดคล้องในเชิงโครงสร้าง",
				"ความเสี่ยงเบื้องต้นและลำดับความสำคัญในการออกแบบใหม่",
			],
			signalsTitle: "สัญญาณที่พบบ่อย",
			signals: [
				"ปัญหาจำนวนมากถูกส่งต่อมายังผู้ก่อตั้งหรือผู้บริหารระดับสูง",
				"การประสานงานขึ้นอยู่กับการประชุมและการติดตามงานอย่างต่อเนื่อง",
				"ทีมไม่สามารถอธิบายได้ว่าใครเป็นเจ้าของการตัดสินใจตั้งแต่ต้นจนจบ",
				"โครงการเปลี่ยนแปลงหยุดชะงักซ้ำๆ โดยไม่มีสาเหตุชัดเจน",
			],
			subservicesTitle: "ขอบเขตบริการย่อย",
			subservicesIntro: "การวินิจฉัยไม่จำเป็นต้องเริ่มเป็นโครงการเต็มรูปแบบ บริการเฉพาะด้านเหล่านี้สามารถใช้แยกเดี่ยวได้หากต้องการทบทวนเฉพาะจุด",
			subservices: [
				{
					title: "ทบทวนแผนผังอำนาจ",
					description: "ตรวจวิเคราะห์จุดที่อำนาจในนาม อำนาจในทางปฏิบัติ และภาระการตัดสินใจแยกออกจากกัน",
					useCase: "ใช้เมื่อการตัดสินใจยังคงไหลกลับสู่ผู้นำระดับสูงแม้จะมีโครงสร้างทางการอยู่แล้ว",
					deliverable: "แผนผังอำนาจพร้อมจุดขัดแย้งและความเสี่ยงในการส่งต่องาน",
				},
				{
					title: "ตรวจสอบ Logic ของ Workflow",
					description: "ทบทวนเส้นทางการดำเนินงานที่งาน การอนุมัติ และการจัดการข้อยกเว้นเดินผ่านในปัจจุบัน",
					useCase: "ใช้เมื่อทีมรักษาการประสานงานด้วยการประชุม การติดตาม และการแทรกแซงด้วยตนเอง",
					deliverable: "แผนผังข้อบกพร่องของ workflow พร้อมคอขวดเชิงโครงสร้างและจุดที่ไม่เสถียร",
				},
				{
					title: "ประเมินความพร้อมเชิงโครงสร้าง",
					description: "การทบทวนรูปแบบย่อก่อนเริ่มการเปลี่ยนแปลง ระบบอัตโนมัติ หรือการปรับโครงสร้าง",
					useCase: "ใช้เมื่อองค์กรต้องการการตัดสินว่าควรเริ่มการเปลี่ยนแปลงในเวลานี้หรือไม่",
					deliverable: "มุมมองความพร้อมพร้อมเส้นทางการดำเนินการที่แนะนำ",
				},
			],
			diagramTitle: "แนวทางการทำงาน",
			diagramIntro: "กระบวนการวินิจฉัยดำเนินจากอำนาจตัดสินใจ ผ่านความรับผิดชอบ เข้าสู่ workflow และสัญญาณที่มองเห็นได้",
			ctaLabel: "เริ่มวินิจฉัยระบบ",
		}
	},
	{
		slug: "transformation",
		title: "Transformation",
		navLabel: "Transformation",
		kicker: "Structural Engagement",
		heroMeta: {
			scope: "Org-wide · operating model",
			unit: "8–16 weeks · phased",
			next: "Performance or Automation",
			thScope: "ระดับองค์กร · operating model",
			thUnit: "8–16 สัปดาห์ · แบ่งเป็นระยะ",
			thNext: "Performance หรือ Automation",
		},
		summary:
			"Acting on what diagnosis revealed — redesigning structure so authority, execution, and accountability align.",
		intro:
			"Transformation is where structural redesign happens — after diagnosis has surfaced what needs to change. Not a rebranding of process improvement: a deliberate redesign of authority, execution, and accountability into a more coherent and stable operating model, scoped to what diagnosis has revealed.",
		problemTitle: "When transformation is required",
		problem:
			"The organisation understands its current defects, yet the structure still distributes authority poorly, creates decision bottlenecks, or leaves execution dependent on informal workarounds.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"A known problem remains unresolved after repeated initiatives",
			"Authority sits in the wrong layer despite formal structure",
			"Execution still depends on informal workarounds",
		],
		outcomesTitle: "What transformation delivers",
		outcomes: [
			"A clearer structure of authority and decision ownership",
			"Better alignment between operational roles and actual responsibility",
			"Reduced dependence on escalation and managerial repair work",
			"A foundation for future performance and automation systems",
		],
		scopeTitle: "Typical transformation scope",
		scope: [
			"Redesign of responsibility boundaries",
			"Authority realignment across teams or layers",
			"Operating-model restructuring",
			"Execution and governance architecture refinement",
		],
		signalsTitle: "Common signals",
		signals: [
			"The organisation knows what is wrong but cannot implement a better structure",
			"New initiatives fail because the operating design remains unchanged",
			"Formal charts and practical authority do not correspond",
			"Leaders continue to operate as the hidden decision layer",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Transformation can also be used in narrower units where the organisation needs one part of the redesign rather than the whole programme.",
		subservices: [
			{
				title: "Responsibility Boundary Redesign",
				description:
					"A focused restructuring of role boundaries where accountability is duplicated or unclear.",
				useCase: "Used when the organisation can see the friction clearly but only one layer of responsibility design needs to move first.",
				deliverable: "Revised responsibility architecture for the affected area.",
			},
			{
				title: "Decision Layer Realignment",
				description:
					"A narrower intervention addressing the organisational layer at which approval and control have become distorted.",
				useCase: "Used when approvals are trapped too high, too low, or in the wrong function entirely.",
				deliverable: "Decision placement model with revised escalation thresholds.",
			},
			{
				title: "Operating Model Refinement",
				description:
					"A targeted redesign of one business unit, team structure, or operating stream.",
				useCase: "Used when one business area needs structural redesign without opening a whole-company programme.",
				deliverable: "Scoped operating model blueprint.",
			},
		],
		diagramTitle: "Transformation frame",
		diagramIntro:
			"Transformation moves from structural diagnosis into redesigned authority, execution, and governance layers.",
		diagramNodes: [
			{ label: "Current State", thLabel: "สถานะปัจจุบัน", tone: "neutral" },
			{ label: "Authority Reset", thLabel: "ปรับอำนาจตัดสินใจ", tone: "primary" },
			{ label: "Execution Design", thLabel: "ออกแบบการดำเนินงาน", tone: "neutral" },
			{ label: "Governance", thLabel: "การกำกับดูแล", tone: "accent" },
		],
		relatedServiceSlugs: ["diagnosis", "performance", "automation"],
		ctaLabel: "Discuss Transformation Scope",
		accentColor: "#2B5F8A",
		heroStripe: "transformation-stripe",
		metaTitle: "Organisational Transformation Services",
		metaDescription:
			"Organisational transformation services for redesigning authority, execution, and accountability into a more coherent operating model.",
		th: {
			title: "เปลี่ยนแปลงองค์กร",
			summary: "ลงมือเปลี่ยนโครงสร้าง บทบาท และอำนาจตัดสินใจ ตามที่ Diagnosis ระบุไว้",
			intro: "การเปลี่ยนแปลงองค์กรคือจุดที่ SE Ocean ลงมือออกแบบโครงสร้างใหม่ — หลังจาก Diagnosis ระบุแล้วว่าต้องเปลี่ยนอะไร · ไม่ใช่การปรับตำแหน่งหรือประกาศนโยบายใหม่โดยไม่มีโครงสร้างรองรับ แต่คือการออกแบบ operating model ใหม่ที่อำนาจ การดำเนินงาน และความรับผิดชอบสอดคล้องกัน",
			metaTitle: "Organisational Transformation | SE Ocean",
			metaDescription: "ออกแบบการเปลี่ยนแปลงองค์กร โครงสร้างบทบาท อำนาจตัดสินใจ และ operating model ให้การเปลี่ยนแปลงไม่เพิ่มความสับสนให้ระบบ",
			problemTitle: "เมื่อควรใช้บริการนี้",
			problem: "องค์กรเข้าใจข้อบกพร่องของตนเองแล้ว แต่โครงสร้างยังคงกระจายอำนาจอย่างไม่เหมาะสม สร้างคอขวดการตัดสินใจ หรือทำให้การดำเนินงานยังพึ่งพาการแก้ปัญหาแบบไม่เป็นทางการ",
			entryPointsTitle: "มักเริ่มจาก",
			entryPoints: [
				"ปัญหาที่รู้จักยังคงไม่ได้รับการแก้ไขหลังจากริเริ่มโครงการซ้ำหลายครั้ง",
				"อำนาจอยู่ในชั้นที่ไม่ถูกต้องแม้จะมีโครงสร้างทางการแล้ว",
				"การดำเนินงานยังคงพึ่งพาการแก้ปัญหาแบบไม่เป็นทางการ",
			],
			outcomesTitle: "ผลลัพธ์ที่ควรได้",
			outcomes: [
				"โครงสร้างอำนาจและความเป็นเจ้าของการตัดสินใจที่ชัดเจนขึ้น",
				"ความสอดคล้องที่ดีขึ้นระหว่างบทบาทการดำเนินงานและความรับผิดชอบที่แท้จริง",
				"การพึ่งพาการส่งต่อและการซ่อมแซมโดยผู้บริหารลดลง",
				"รากฐานสำหรับระบบวัดผลและระบบอัตโนมัติในอนาคต",
			],
			scopeTitle: "สิ่งที่ SE Ocean ตรวจดู",
			scope: [
				"การออกแบบขอบเขตความรับผิดชอบใหม่",
				"การปรับอำนาจให้สอดคล้องกันข้ามทีมหรือชั้น",
				"การปรับโครงสร้าง operating model",
				"การปรับแต่งสถาปัตยกรรมการดำเนินงานและการกำกับดูแล",
			],
			signalsTitle: "สัญญาณที่พบบ่อย",
			signals: [
				"องค์กรรู้ว่ามีอะไรผิดพลาดแต่ไม่สามารถนำโครงสร้างที่ดีกว่ามาใช้ได้",
				"โครงการใหม่ล้มเหลวเพราะการออกแบบการดำเนินงานยังคงไม่เปลี่ยนแปลง",
				"แผนภูมิทางการและอำนาจในทางปฏิบัติไม่สอดคล้องกัน",
				"ผู้นำยังคงทำหน้าที่เป็นชั้นการตัดสินใจที่ซ่อนอยู่",
			],
			subservicesTitle: "ขอบเขตบริการย่อย",
			subservicesIntro: "การเปลี่ยนแปลงองค์กรสามารถใช้ในหน่วยที่แคบกว่าได้ เมื่อองค์กรต้องการการออกแบบใหม่เพียงบางส่วนมากกว่าทั้งโครงการ",
			subservices: [
				{
					title: "ออกแบบขอบเขตความรับผิดชอบใหม่",
					description: "การปรับโครงสร้างขอบเขตบทบาทอย่างเจาะจงในจุดที่ความรับผิดชอบซ้อนทับหรือไม่ชัดเจน",
					useCase: "ใช้เมื่อองค์กรมองเห็นแรงเสียดทานอย่างชัดเจน แต่ต้องการปรับเพียงชั้นหนึ่งของการออกแบบความรับผิดชอบก่อน",
					deliverable: "สถาปัตยกรรมความรับผิดชอบที่ปรับปรุงใหม่สำหรับพื้นที่ที่ได้รับผลกระทบ",
				},
				{
					title: "ปรับชั้นการตัดสินใจให้สอดคล้อง",
					description: "การแทรกแซงที่มุ่งเน้นเฉพาะชั้นองค์กรที่การอนุมัติและการควบคุมบิดเบี้ยวไป",
					useCase: "ใช้เมื่อการอนุมัติติดอยู่ที่ชั้นสูงเกินไป ต่ำเกินไป หรืออยู่ในฟังก์ชันที่ผิดโดยสิ้นเชิง",
					deliverable: "โมเดลการวางอำนาจตัดสินใจพร้อมเกณฑ์การส่งต่อที่ปรับปรุงใหม่",
				},
				{
					title: "ปรับ Operating Model",
					description: "การออกแบบใหม่อย่างเจาะจงสำหรับหนึ่งหน่วยธุรกิจ โครงสร้างทีม หรือสายการดำเนินงาน",
					useCase: "ใช้เมื่อพื้นที่ธุรกิจหนึ่งต้องการการออกแบบเชิงโครงสร้างใหม่โดยไม่ต้องเปิดโครงการทั้งบริษัท",
					deliverable: "แผนผัง operating model ที่กำหนดขอบเขตไว้",
				},
			],
			diagramTitle: "แนวทางการทำงาน",
			diagramIntro: "การเปลี่ยนแปลงองค์กรดำเนินจากการวินิจฉัยเชิงโครงสร้างไปสู่ชั้นอำนาจ การดำเนินงาน และการกำกับดูแลที่ออกแบบใหม่",
			ctaLabel: "ประเมินโครงสร้างการเปลี่ยนแปลง",
		}
	},
	{
		slug: "automation",
		title: "Automation",
		navLabel: "Automation",
		kicker: "Structural Engagement",
		heroMeta: {
			scope: "Workflow · AI / system layer",
			unit: "4–10 weeks · per workflow",
			next: "Performance or Diagnosis",
			thScope: "Workflow · AI / system layer",
			thUnit: "4–10 สัปดาห์ · ต่อ workflow",
			thNext: "Performance หรือ Diagnosis",
		},
		summary:
			"Automation built on validated structural logic — not on top of unresolved confusion.",
		intro:
			"Automation is a structural decision, not a technology one. It only works when the logic underneath is sound — when authority, workflow, and ownership are clear enough to automate safely. Otherwise it accelerates the wrong logic, hardens defects into systems, and increases operational complexity instead of reducing it.",
		problemTitle: "When automation architecture is required",
		problem:
			"The organisation wants to implement automation or AI, yet its current workflow, authority model, or decision logic is too unstable to automate safely.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"Automation is being discussed before ownership is clear",
			"AI or workflow tooling is compounding confusion",
			"Approval and override logic have not been defined properly",
		],
		outcomesTitle: "What automation work addresses",
		outcomes: [
			"Which logic is structurally ready for automation",
			"Which defects must remain outside automation until resolved",
			"How automated decision paths should be governed",
			"How to avoid scaling poor organisational assumptions through technology",
		],
		scopeTitle: "Typical automation scope",
		scope: [
			"Automation-readiness review",
			"Operating logic validation",
			"AI and workflow architecture design",
			"Governance rules for automated decision paths",
		],
		signalsTitle: "Common signals",
		signals: [
			"Automation pilots create more confusion than efficiency",
			"Teams attempt to automate work no one has clearly defined",
			"Data, authority, and workflow ownership are split across too many actors",
			"Leadership expects technology to solve structural defects",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Automation can also be used as a focused advisory service without entering a full transformation programme.",
		subservices: [
			{
				title: "Automation Readiness Review",
				description:
					"A targeted assessment of whether one workflow or function is structurally fit for automation.",
				useCase: "Used when a team wants to automate a workflow but needs a clear readiness verdict before investing further.",
				deliverable: "Readiness verdict with blocking issues and next steps.",
			},
			{
				title: "Decision Logic Design",
				description:
					"A focused design exercise for rule paths, overrides, approvals, and escalation behaviour in automated systems.",
				useCase: "Used when automation is technically possible but the governing logic is still incomplete or contested.",
				deliverable: "Decision logic framework for implementation.",
			},
			{
				title: "AI Governance Blueprint",
				description:
					"A narrower engagement defining human control, auditability, and exception handling around AI usage.",
				useCase: "Used when AI is already under discussion and control boundaries need defining before rollout.",
				deliverable: "Governance blueprint for controlled deployment.",
			},
		],
		diagramTitle: "Automation frame",
		diagramIntro:
			"Automation is treated as a controlled layer sitting on top of validated structural logic and governed exception paths.",
		diagramNodes: [
			{ label: "Validated Logic", thLabel: "Logic ที่ตรวจสอบแล้ว", tone: "primary" },
			{ label: "Automation Layer", thLabel: "ชั้นระบบอัตโนมัติ", tone: "neutral" },
			{ label: "Human Override", thLabel: "Override โดยมนุษย์", tone: "accent" },
			{ label: "Audit Trail", thLabel: "บันทึกการตรวจสอบ", tone: "neutral" },
		],
		relatedServiceSlugs: ["diagnosis", "transformation", "performance"],
		ctaLabel: "Assess Automation Readiness",
		accentColor: "#1E6B5E",
		heroStripe: "automation-stripe",
		metaTitle: "Automation Readiness and AI Governance Services",
		metaDescription:
			"Automation readiness and AI governance services for organisations that need structural clarity before implementing workflow automation.",
		th: {
			title: "AI และระบบอัตโนมัติ",
			summary: "ออกแบบ AI/automation บน workflow ที่ผ่านการตรวจสอบแล้ว — ไม่ใช่ทับโครงสร้างที่ยังไม่ชัด",
			intro: "ระบบอัตโนมัติเป็นการตัดสินใจเชิงโครงสร้าง ไม่ใช่เชิงเทคโนโลยี · มันทำงานได้ก็ต่อเมื่อ logic ข้างใต้มีความชัดเจน — อำนาจ workflow และความเป็นเจ้าของชัดพอที่จะทำให้เป็นอัตโนมัติได้อย่างปลอดภัย · หาก workflow ยังสับสน อำนาจตัดสินใจยังไม่ชัด ระบบอัตโนมัติจะขยายความยุ่งเหยิงเดิมให้เร็วขึ้น ไม่ใช่ลดมันลง",
			metaTitle: "AI Automation and System Implementation | SE Ocean",
			metaDescription: "ออกแบบ AI และระบบอัตโนมัติจาก workflow ที่ผ่านการตรวจสอบแล้ว เพื่อไม่ให้เทคโนโลยีถูกนำไปวางบนระบบงานที่ยังไม่ชัด",
			problemTitle: "เมื่อควรใช้บริการนี้",
			problem: "องค์กรต้องการนำระบบอัตโนมัติหรือ AI มาใช้ แต่ workflow อำนาจตัดสินใจ หรือ logic การดำเนินงานในปัจจุบันยังไม่เสถียรพอที่จะทำให้เป็นอัตโนมัติได้อย่างปลอดภัย",
			entryPointsTitle: "มักเริ่มจาก",
			entryPoints: [
				"กำลังพูดถึงระบบอัตโนมัติก่อนที่ความเป็นเจ้าของจะชัดเจน",
				"AI หรือเครื่องมือ workflow กำลังเพิ่มความสับสนมากขึ้น",
				"Logic การอนุมัติและการ override ยังไม่ได้กำหนดอย่างถูกต้อง",
			],
			outcomesTitle: "ผลลัพธ์ที่ควรได้",
			outcomes: [
				"Logic ใดบ้างที่พร้อมสำหรับระบบอัตโนมัติในเชิงโครงสร้าง",
				"ข้อบกพร่องใดที่ต้องอยู่นอกระบบอัตโนมัติจนกว่าจะได้รับการแก้ไข",
				"เส้นทางการตัดสินใจอัตโนมัติควรถูกกำกับดูแลอย่างไร",
				"จะหลีกเลี่ยงการขยายสมมติฐานองค์กรที่ผิดพลาดผ่านเทคโนโลยีได้อย่างไร",
			],
			scopeTitle: "สิ่งที่ SE Ocean ตรวจดู",
			scope: [
				"การทบทวนความพร้อมสำหรับระบบอัตโนมัติ",
				"การตรวจสอบ logic การดำเนินงาน",
				"การออกแบบสถาปัตยกรรม AI และ workflow",
				"กฎการกำกับดูแลสำหรับเส้นทางการตัดสินใจอัตโนมัติ",
			],
			signalsTitle: "สัญญาณที่พบบ่อย",
			signals: [
				"การทดลองระบบอัตโนมัติสร้างความสับสนมากกว่าประสิทธิภาพ",
				"ทีมพยายามทำให้งานที่ยังไม่มีนิยามชัดเจนเป็นอัตโนมัติ",
				"ข้อมูล อำนาจ และความเป็นเจ้าของ workflow กระจายอยู่ในหลายฝ่ายมากเกินไป",
				"ผู้นำคาดหวังให้เทคโนโลยีแก้ปัญหาเชิงโครงสร้าง",
			],
			subservicesTitle: "ขอบเขตบริการย่อย",
			subservicesIntro: "ระบบอัตโนมัติสามารถใช้เป็นบริการที่ปรึกษาเฉพาะด้านได้โดยไม่ต้องเข้าสู่โครงการเปลี่ยนแปลงเต็มรูปแบบ",
			subservices: [
				{
					title: "ทบทวนความพร้อมสำหรับระบบอัตโนมัติ",
					description: "การประเมินอย่างเจาะจงว่า workflow หรือฟังก์ชันหนึ่งพร้อมสำหรับระบบอัตโนมัติในเชิงโครงสร้างหรือไม่",
					useCase: "ใช้เมื่อทีมต้องการทำให้ workflow เป็นอัตโนมัติ แต่ต้องการคำตัดสินความพร้อมที่ชัดเจนก่อนลงทุนเพิ่มเติม",
					deliverable: "คำตัดสินความพร้อมพร้อมปัญหาที่ขัดขวางและขั้นตอนต่อไป",
				},
				{
					title: "ออกแบบ Decision Logic",
					description: "การออกแบบเส้นทาง rule, override, การอนุมัติ และพฤติกรรมการส่งต่อในระบบอัตโนมัติอย่างเจาะจง",
					useCase: "ใช้เมื่อระบบอัตโนมัติเป็นไปได้ในเชิงเทคนิค แต่ logic การกำกับดูแลยังไม่สมบูรณ์หรือยังเป็นที่ถกเถียง",
					deliverable: "กรอบ decision logic สำหรับการนำไปใช้งาน",
				},
				{
					title: "แผนผังการกำกับดูแล AI",
					description: "การกำหนดการควบคุมโดยมนุษย์ ความโปร่งใสในการตรวจสอบ และการจัดการข้อยกเว้นรอบการใช้งาน AI",
					useCase: "ใช้เมื่อ AI อยู่ระหว่างการพิจารณาและต้องกำหนดขอบเขตการควบคุมก่อนเปิดใช้งาน",
					deliverable: "แผนผังการกำกับดูแลสำหรับการ deploy ที่ควบคุมได้",
				},
			],
			diagramTitle: "แนวทางการทำงาน",
			diagramIntro: "ระบบอัตโนมัติถูกมองเป็นชั้นที่ควบคุมได้ซึ่งวางอยู่บน logic เชิงโครงสร้างที่ตรวจสอบแล้วและเส้นทางข้อยกเว้นที่กำกับดูแลแล้ว",
			ctaLabel: "ประเมินความพร้อมระบบอัตโนมัติ",
		}
	},
	{
		slug: "performance",
		title: "Performance",
		navLabel: "Performance",
		kicker: "Structural Engagement",
		heroMeta: {
			scope: "Operating rhythm · governance",
			unit: "6–12 weeks · ongoing review",
			next: "Intervention or Diagnosis",
			thScope: "Operating rhythm · กำกับดูแล",
			thUnit: "6–12 สัปดาห์ · ติดตามต่อเนื่อง",
			thNext: "Intervention หรือ Diagnosis",
		},
		summary:
			"Governance and measurement systems that keep the structure honest after redesign begins.",
		intro:
			"Performance work begins once the operating structure is coherent enough to measure properly — after diagnosis has clarified authority and redesign has started. It establishes governance, review, and accountability systems that reinforce the structure instead of quietly distorting it.",
		problemTitle: "When performance work is required",
		problem:
			"The organisation has begun to stabilise its structure, but it lacks reliable ways to maintain alignment, monitor execution quality, or stop governance from drifting back into informal control.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"Metrics exist but do not map to real accountability",
			"Governance routines are reactive instead of structural",
			"Initial improvements fade because the discipline does not hold",
		],
		outcomesTitle: "What performance work delivers",
		outcomes: [
			"Performance systems linked to real accountability",
			"Governance mechanisms that support structural consistency",
			"Clearer review cadences and escalation thresholds",
			"Better long-term organisational stability after redesign",
		],
		scopeTitle: "Typical performance scope",
		scope: [
			"Governance design",
			"Performance measurement architecture",
			"Review and escalation design",
			"Stability mechanisms for post-transformation operation",
		],
		signalsTitle: "Common signals",
		signals: [
			"KPIs exist but do not reflect real operational ownership",
			"Governance becomes reactive and personality-dependent",
			"Structural improvements fade after initial implementation",
			"Reporting increases, yet clarity does not",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Performance work can also be used on its own where the main need is governance, measurement, or operating discipline.",
		subservices: [
			{
				title: "Governance Review Design",
				description:
					"A focused redesign of meeting, review, and escalation structures.",
				useCase: "Used when governance exists on paper but not as a stable operating rhythm.",
				deliverable: "Governance cadence and decision review model.",
			},
			{
				title: "Performance Metric Architecture",
				description:
					"A narrower engagement to rebuild performance measurement around actual responsibility.",
				useCase: "Used when KPIs are present but still detached from who truly owns the work.",
				deliverable: "Metric architecture tied to structural accountability.",
			},
			{
				title: "Stability Controls",
				description:
					"A targeted design of control mechanisms to preserve alignment after redesign or automation.",
				useCase: "Used when earlier improvements are fading because no control layer is holding them in place.",
				deliverable: "Control framework and monitoring structure.",
			},
		],
		diagramTitle: "Performance frame",
		diagramIntro:
			"Performance work links governance rhythm, accountability, and operating feedback into one stabilising system.",
		diagramNodes: [
			{ label: "Governance", thLabel: "การกำกับดูแล", tone: "primary" },
			{ label: "Measurement", thLabel: "การวัดผล", tone: "neutral" },
			{ label: "Review Cadence", thLabel: "รอบการทบทวน", tone: "neutral" },
			{ label: "Correction", thLabel: "การแก้ไข", tone: "accent" },
		],
		relatedServiceSlugs: ["transformation", "automation", "diagnosis"],
		ctaLabel: "Design Performance Architecture",
		accentColor: "#5A4A9A",
		heroStripe: "performance-stripe",
		metaTitle: "Performance Governance Services",
		metaDescription:
			"Performance governance services for maintaining structural alignment after organisational redesign, automation, or growth.",
		th: {
			title: "ระบบวัดผลและการตัดสินใจ",
			summary: "ระบบ governance ที่รักษาโครงสร้างให้ซื่อสัตย์หลังจากการออกแบบใหม่เริ่มต้น",
			intro: "งานระบบวัดผลและการตัดสินใจเริ่มต้นเมื่อโครงสร้างการดำเนินงานชัดพอที่จะวัดผลได้อย่างถูกต้อง — หลังจาก Diagnosis ระบุอำนาจแล้วและการออกแบบใหม่เริ่มดำเนินการ · ตัวชี้วัดที่ดีไม่ใช่แค่ตัวเลขที่รายงานได้ แต่ต้องเชื่อมกับความรับผิดชอบ อำนาจตัดสินใจ และการลงมือจริง หากระบบวัดผลไม่สัมพันธ์กับโครงสร้างงาน องค์กรจะเห็นข้อมูลมากขึ้นแต่ตัดสินใจได้ไม่ชัดขึ้น",
			metaTitle: "Performance, Governance, and Decision Systems | SE Ocean",
			metaDescription: "ออกแบบระบบวัดผล กำกับดูแล และติดตามคุณภาพการตัดสินใจ — ตัวชี้วัดเชื่อมกับความรับผิดชอบและการลงมือจริง ไม่ใช่แค่รายงานตัวเลขที่ดูดี",
			problemTitle: "เมื่อควรใช้บริการนี้",
			problem: "องค์กรเริ่มสร้างเสถียรภาพให้โครงสร้างแล้ว แต่ขาดวิธีที่เชื่อถือได้ในการรักษาความสอดคล้อง ติดตามคุณภาพการดำเนินงาน หรือป้องกันไม่ให้การกำกับดูแลถดถอยกลับสู่การควบคุมแบบไม่เป็นทางการ",
			entryPointsTitle: "มักเริ่มจาก",
			entryPoints: [
				"ตัวชี้วัดมีอยู่แต่ไม่สัมพันธ์กับความรับผิดชอบที่แท้จริง",
				"กิจวัตรการกำกับดูแลเป็นแบบตอบสนองแทนที่จะเป็นเชิงโครงสร้าง",
				"การปรับปรุงเบื้องต้นจางหายไปเพราะวินัยไม่คงอยู่",
			],
			outcomesTitle: "ผลลัพธ์ที่ควรได้",
			outcomes: [
				"ระบบวัดผลที่เชื่อมกับความรับผิดชอบที่แท้จริง",
				"กลไกการกำกับดูแลที่รองรับความสอดคล้องเชิงโครงสร้าง",
				"รอบการทบทวนและเกณฑ์การส่งต่อที่ชัดเจนขึ้น",
				"ความเสถียรระยะยาวขององค์กรที่ดีขึ้นหลังการออกแบบใหม่",
			],
			scopeTitle: "สิ่งที่ SE Ocean ตรวจดู",
			scope: [
				"การออกแบบการกำกับดูแล",
				"สถาปัตยกรรมการวัดผลการดำเนินงาน",
				"การออกแบบรอบการทบทวนและการส่งต่อ",
				"กลไกเสถียรภาพสำหรับการดำเนินงานหลังการเปลี่ยนแปลง",
			],
			signalsTitle: "สัญญาณที่พบบ่อย",
			signals: [
				"KPI มีอยู่แต่ไม่สะท้อนความเป็นเจ้าของการดำเนินงานที่แท้จริง",
				"การกำกับดูแลกลายเป็นแบบตอบสนองและขึ้นอยู่กับบุคลิกของคน",
				"การปรับปรุงเชิงโครงสร้างจางหายไปหลังการนำไปใช้เบื้องต้น",
				"การรายงานเพิ่มขึ้น แต่ความชัดเจนไม่เพิ่มขึ้น",
			],
			subservicesTitle: "ขอบเขตบริการย่อย",
			subservicesIntro: "งานด้านวัดผลสามารถใช้เดี่ยวได้ในกรณีที่ต้องการการกำกับดูแล การวัดผล หรือวินัยการดำเนินงานเป็นหลัก",
			subservices: [
				{
					title: "ออกแบบรอบการทบทวนการกำกับดูแล",
					description: "การออกแบบใหม่อย่างเจาะจงของโครงสร้างการประชุม การทบทวน และการส่งต่อ",
					useCase: "ใช้เมื่อการกำกับดูแลมีอยู่บนกระดาษแต่ไม่ใช่จังหวะการดำเนินงานที่เสถียร",
					deliverable: "จังหวะการกำกับดูแลและโมเดลการทบทวนการตัดสินใจ",
				},
				{
					title: "สถาปัตยกรรมตัวชี้วัดวัดผล",
					description: "การมีส่วนร่วมที่แคบกว่าเพื่อสร้างการวัดผลใหม่รอบความรับผิดชอบที่แท้จริง",
					useCase: "ใช้เมื่อ KPI มีอยู่แต่ยังแยกออกจากผู้ที่เป็นเจ้าของงานอย่างแท้จริง",
					deliverable: "สถาปัตยกรรมตัวชี้วัดที่ผูกกับความรับผิดชอบเชิงโครงสร้าง",
				},
				{
					title: "กลไกควบคุมเสถียรภาพ",
					description: "การออกแบบกลไกควบคุมอย่างเจาะจงเพื่อรักษาความสอดคล้องหลังการออกแบบใหม่หรือระบบอัตโนมัติ",
					useCase: "ใช้เมื่อการปรับปรุงก่อนหน้าจางหายเพราะไม่มีชั้นควบคุมยึดไว้",
					deliverable: "กรอบการควบคุมและโครงสร้างการติดตาม",
				},
			],
			diagramTitle: "แนวทางการทำงาน",
			diagramIntro: "งานด้านวัดผลเชื่อมโยงจังหวะการกำกับดูแล ความรับผิดชอบ และผลสะท้อนกลับการดำเนินงานเป็นระบบเสริมเสถียรภาพเดียว",
			ctaLabel: "ตรวจระบบวัดผลและการตัดสินใจ",
		}
	},
	{
		slug: "intervention",
		title: "Intervention",
		navLabel: "Intervention",
		kicker: "Structural Engagement",
		heroMeta: {
			scope: "Stress points · acute friction",
			unit: "1–4 weeks · time-boxed",
			next: "Diagnosis or Transformation",
			thScope: "จุดติดขัด · ภาวะวิกฤต",
			thUnit: "1–4 สัปดาห์ · timeboxed",
			thNext: "Diagnosis หรือ Transformation",
		},
		summary:
			"Structured healing for organisations in acute friction — stabilise first, then re-pattern what broke.",
		intro:
			"Intervention is for systems that have moved past 'corrective mode' — where authority is contested, decisions are blocked, or operating reality has outrun the structure. We stabilise, triage the structure, and re-pattern the critical points — structured healing rather than emergency consulting.",
		problemTitle: "When intervention is required",
		problem:
			"The organisation is already unstable. Decisions are blocked, authority is contested, operations are breaking down, or transformation pressure has exceeded the structure's capacity to hold together.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"Operational breakdown is already visible",
			"Authority is contested in a high-pressure situation",
			"The organisation needs rapid stabilisation before redesign",
		],
		outcomesTitle: "What intervention prioritises",
		outcomes: [
			"Immediate structural stabilisation priorities",
			"Clarification of critical decision authority",
			"Reduced escalation chaos and operating uncertainty",
			"A viable pathway back to diagnosis and redesign",
		],
		scopeTitle: "Typical intervention scope",
		scope: [
			"Exception-state assessment",
			"Critical authority triage",
			"Stabilisation sequencing",
			"Immediate structural containment measures",
		],
		signalsTitle: "Common signals",
		signals: [
			"Operational breakdown is already visible",
			"Leadership cannot identify which layer holds authority",
			"Teams are working around the structure to keep the organisation functioning",
			"Urgent transformation pressure exists without a stable operating base",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Intervention can also be used in a narrower emergency format where the organisation needs immediate structural triage only.",
		subservices: [
			{
				title: "Exception-State Triage",
				description:
					"A rapid assessment of where structural failure is currently producing the highest operational risk.",
				useCase: "Used when the organisation is already in visible instability and cannot wait for a full diagnostic cycle.",
				deliverable: "Emergency triage view with first-order stabilisation sequence.",
			},
			{
				title: "Critical Authority Clarification",
				description:
					"A focused intervention to establish immediate decision authority in a contested environment.",
				useCase: "Used when urgent work is blocked because no one can state who is entitled to decide now.",
				deliverable: "Temporary authority structure for stabilisation.",
			},
			{
				title: "Stabilisation Pathway",
				description:
					"A narrower programme defining how the organisation moves from disruption into controlled diagnosis.",
				useCase: "Used when rapid containment is needed first, with a clear bridge back into structured review afterwards.",
				deliverable: "Short-term containment and recovery pathway.",
			},
		],
		diagramTitle: "Intervention frame",
		diagramIntro:
			"Intervention compresses structural triage, authority clarification, and stabilisation into a rapid operating sequence.",
		diagramNodes: [
			{ label: "Breakdown", thLabel: "ความล้มเหลว", tone: "accent" },
			{ label: "Triage", thLabel: "Triage", tone: "primary" },
			{ label: "Authority Reset", thLabel: "ปรับอำนาจตัดสินใจ", tone: "neutral" },
			{ label: "Stabilisation", thLabel: "การสร้างเสถียรภาพ", tone: "neutral" },
		],
		relatedServiceSlugs: ["diagnosis", "transformation", "performance"],
		ctaLabel: "Request Immediate Review",
		accentColor: "#8C3830",
		heroStripe: "intervention-stripe",
		metaTitle: "Structural Intervention Services",
		metaDescription:
			"Structural intervention services for unstable organisations that require urgent authority clarification, triage, and stabilisation.",
		th: {
			title: "คลี่คลายโครงสร้าง · healing แบบมีโครงสร้าง",
			summary: "งาน healing เชิงโครงสร้างสำหรับระบบที่ติดขัดจนเดินต่อไม่ได้ — stabilise แล้วค่อย re-pattern",
			intro: "การคลี่คลายโครงสร้างเหมาะสำหรับเคสที่ระบบเลย 'โหมดแก้ปกติ' มาแล้ว — อำนาจถูกโต้แย้ง การตัดสินใจถูกบล็อก หรือสภาพจริงเดินเร็วกว่าที่โครงสร้างจะรองรับ · เราตั้งหลัก triage โครงสร้าง และ re-pattern จุดวิกฤต — เป็น healing ที่มีโครงสร้าง ไม่ใช่ emergency consulting",
			metaTitle: "Structural Intervention and Chaos Resolution | SE Ocean",
			metaDescription: "ตรวจประเมินภาวะติดขัดเชิงโครงสร้าง ความขัดแย้งของ decision flow และคอขวดที่ทำให้องค์กรเดินต่อไม่ได้อย่างเป็นระบบ",
			problemTitle: "เมื่อควรใช้บริการนี้",
			problem: "องค์กรไม่เสถียรแล้ว การตัดสินใจถูกบล็อก อำนาจถูกโต้แย้ง การดำเนินงานกำลังพังทลาย หรือแรงกดดันในการเปลี่ยนแปลงเกินกว่าโครงสร้างจะรองรับได้",
			entryPointsTitle: "มักเริ่มจาก",
			entryPoints: [
				"ความล้มเหลวในการดำเนินงานมองเห็นได้แล้ว",
				"อำนาจถูกโต้แย้งในสถานการณ์ที่มีแรงกดดันสูง",
				"องค์กรต้องการการสร้างเสถียรภาพอย่างรวดเร็วก่อนการออกแบบใหม่",
			],
			outcomesTitle: "ผลลัพธ์ที่ควรได้",
			outcomes: [
				"ลำดับความสำคัญในการสร้างเสถียรภาพเชิงโครงสร้างทันที",
				"การชี้แจงอำนาจการตัดสินใจที่สำคัญ",
				"ลดความวุ่นวายในการส่งต่อและความไม่แน่นอนในการดำเนินงาน",
				"เส้นทางที่เป็นไปได้กลับสู่การวินิจฉัยและการออกแบบใหม่",
			],
			scopeTitle: "สิ่งที่ SE Ocean ตรวจดู",
			scope: [
				"การประเมินสภาวะข้อยกเว้น",
				"การ triage อำนาจที่สำคัญ",
				"การจัดลำดับการสร้างเสถียรภาพ",
				"มาตรการควบคุมเชิงโครงสร้างทันที",
			],
			signalsTitle: "สัญญาณที่พบบ่อย",
			signals: [
				"ความล้มเหลวในการดำเนินงานมองเห็นได้แล้ว",
				"ผู้นำไม่สามารถระบุได้ว่าชั้นใดถืออำนาจ",
				"ทีมทำงานหลีกเลี่ยงโครงสร้างเพื่อรักษาองค์กรให้ดำเนินงานต่อไปได้",
				"มีแรงกดดันการเปลี่ยนแปลงเร่งด่วนโดยไม่มีฐานการดำเนินงานที่เสถียร",
			],
			subservicesTitle: "ขอบเขตบริการย่อย",
			subservicesIntro: "การแทรกแซงสามารถใช้ในรูปแบบฉุกเฉินที่แคบกว่าได้ เมื่อองค์กรต้องการ triage เชิงโครงสร้างทันทีเท่านั้น",
			subservices: [
				{
					title: "Triage สภาวะข้อยกเว้น",
					description: "การประเมินอย่างรวดเร็วว่าความล้มเหลวเชิงโครงสร้างกำลังสร้างความเสี่ยงในการดำเนินงานสูงสุดที่จุดใด",
					useCase: "ใช้เมื่อองค์กรอยู่ในสภาวะไม่เสถียรที่มองเห็นได้แล้วและไม่สามารถรอรอบการวินิจฉัยเต็มรูปแบบ",
					deliverable: "มุมมอง triage ฉุกเฉินพร้อมลำดับการสร้างเสถียรภาพอันดับแรก",
				},
				{
					title: "ชี้แจงอำนาจที่สำคัญ",
					description: "การแทรกแซงเฉพาะด้านเพื่อกำหนดอำนาจการตัดสินใจทันทีในสภาพแวดล้อมที่มีการโต้แย้ง",
					useCase: "ใช้เมื่องานเร่งด่วนถูกบล็อกเพราะไม่มีใครระบุได้ว่าใครมีสิทธิ์ตัดสินใจตอนนี้",
					deliverable: "โครงสร้างอำนาจชั่วคราวสำหรับการสร้างเสถียรภาพ",
				},
				{
					title: "เส้นทางการสร้างเสถียรภาพ",
					description: "โครงการที่แคบกว่าที่กำหนดวิธีที่องค์กรเคลื่อนจากการหยุดชะงักไปสู่การวินิจฉัยที่มีการควบคุม",
					useCase: "ใช้เมื่อต้องการการควบคุมอย่างรวดเร็วก่อน โดยมีสะพานที่ชัดเจนกลับไปสู่การทบทวนที่มีโครงสร้าง",
					deliverable: "เส้นทางการควบคุมและการฟื้นตัวระยะสั้น",
				},
			],
			diagramTitle: "แนวทางการทำงาน",
			diagramIntro: "การแทรกแซงบีบ triage เชิงโครงสร้าง การชี้แจงอำนาจ และการสร้างเสถียรภาพให้เป็นลำดับการดำเนินงานที่รวดเร็ว",
			ctaLabel: "ประเมินจุดติดขัดเชิงโครงสร้าง",
		}
	},
];

export const servicesBySlug = Object.fromEntries(
	services.map((service) => [service.slug, service]),
) as Record<string, ServiceDetail>;
