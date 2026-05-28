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
		relatedServiceSlugs: ["intervention"],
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
		relatedServiceSlugs: ["diagnosis"],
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
