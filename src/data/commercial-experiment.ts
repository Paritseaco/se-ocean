export type CommercialLanguage = "en" | "th";

type Localized<T> = Record<CommercialLanguage, T>;

export const commercialExperiment = {
	id: "decision-bottleneck-pilot-2026-08",
	status: "founding-client-pilot",
	primaryProblem: "decision-bottleneck",
	paths: {
		home: { en: "/", th: "/th" },
		start: { en: "/start", th: "/th/start" },
		problem: { en: "/problems/decision-bottleneck", th: "/th/problems/decision-bottleneck" },
		offer: { en: "/services/decision-bottleneck-review", th: "/th/services/decision-bottleneck-review" },
		apply: { en: "/apply?interest=decision-bottleneck-review", th: "/th/apply?interest=decision-bottleneck-review" },
	},
	price: {
		en: {
			currency: "USD",
			amount: 450,
			label: "USD 450 fixed fee",
			note: "Founding Client / Pilot Price. The price may change after the pilot; the agreed fee for a confirmed engagement will not.",
		},
		th: {
			currency: "THB",
			amount: 15000,
			label: "15,000 บาท ราคาคงที่",
			note: "ราคาทดลองสำหรับลูกค้ากลุ่มแรก ราคาอาจเปลี่ยนหลังจบช่วงทดลอง แต่ค่าบริการของงานที่ยืนยันแล้วจะไม่เปลี่ยน",
		},
	} satisfies Localized<{ currency: "USD" | "THB"; amount: number; label: string; note: string }>,
	offerName: {
		en: "Decision Bottleneck Review",
		th: "ทบทวนคอขวดการตัดสินใจ",
	} satisfies Localized<string>,
	headline: {
		en: "Too many decisions still come back to you.",
		th: "มอบหมายงานแล้ว แต่การตัดสินใจยังย้อนกลับมาที่คุณ",
	} satisfies Localized<string>,
	subheadline: {
		en: "Your managers may be capable. The missing piece may be a clear boundary for authority, information, and exceptions—not another reminder to delegate more.",
		th: "ผู้จัดการของคุณอาจทำงานได้ดีอยู่แล้ว สิ่งที่ขาดอาจไม่ใช่การบอกให้มอบหมายเพิ่ม แต่อาจเป็นขอบเขตอำนาจ ข้อมูล และวิธีรับมือข้อยกเว้นที่ชัดเจน",
	} satisfies Localized<string>,
	primaryCta: {
		en: "Review one bottleneck",
		th: "ทบทวนคอขวดหนึ่งเรื่อง",
	} satisfies Localized<string>,
	targetSituation: {
		en: "A founder, owner, managing director, or operating leader has a functioning team, yet decisions, approvals, exceptions, and clarifications keep returning to them.",
		th: "เจ้าของธุรกิจ กรรมการผู้จัดการ หรือผู้นำฝ่ายปฏิบัติการมีทีมที่ทำงานได้ แต่การตัดสินใจ การอนุมัติ ข้อยกเว้น และเรื่องที่ต้องขอความชัดเจนยังย้อนกลับมาหาตัวเอง",
	} satisfies Localized<string>,
	proposition: {
		en: "Bring one area where decisions, approvals, or exceptions keep returning to you. We will help identify why that dependency exists and what is worth changing first.",
		th: "เลือกมาหนึ่งเรื่องที่การตัดสินใจ การอนุมัติ หรือข้อยกเว้นยังย้อนกลับมาที่คุณ เราจะช่วยดูว่าการพึ่งพานี้เกิดจากอะไร และควรทดลองเปลี่ยนตรงไหนก่อน",
	} satisfies Localized<string>,
	duration: {
		en: "Short pre-work + a focused 75-minute session + action note within 3 working days",
		th: "ข้อมูลตั้งต้นสั้น ๆ + คุยเจาะประเด็น 75 นาที + บันทึกแนวทางภายใน 3 วันทำการ",
	} satisfies Localized<string>,
	deliverables: {
		en: [
			"A map of the current decision or escalation flow",
			"The most plausible sources of leader dependency",
			"Two or three practical changes worth testing",
			"A concise written action note",
			"A short follow-up when clarification is useful",
		],
		th: [
			"แผนภาพเส้นทางการตัดสินใจหรือการส่งเรื่องขึ้นมาที่เกิดขึ้นจริง",
			"จุดที่น่าจะทำให้งานยังต้องพึ่งผู้นำ",
			"สิ่งที่ควรทดลองเปลี่ยน 2–3 ข้อ",
			"บันทึกแนวทางฉบับกระชับ",
			"การติดตามสั้น ๆ เมื่อจำเป็นต้องอธิบายเพิ่ม",
		],
	} satisfies Localized<string[]>,
	notIncluded: {
		en: [
			"A company-wide diagnosis or transformation",
			"A full restructuring or operating-model redesign",
			"Leadership coaching or generic delegation training",
			"A promise that one session will solve every cause",
		],
		th: [
			"ไม่ใช่การวินิจฉัยหรือเปลี่ยนทั้งองค์กร",
			"ไม่ใช่งานปรับโครงสร้างหรือออกแบบระบบการทำงานทั้งองค์กร",
			"ไม่ใช่การโค้ชผู้นำหรืออบรมการมอบหมายงานทั่วไป",
			"ไม่รับปากว่าการคุยครั้งเดียวจะแก้ทุกสาเหตุได้",
		],
	} satisfies Localized<string[]>,
	experimentLabel: {
		en: "Current commercial experiment",
		th: "ข้อเสนอที่กำลังทดสอบกับตลาด",
	} satisfies Localized<string>,
	featuredCaseSlug: "trust-under-constraints",
} as const;

export function experimentPath(key: keyof typeof commercialExperiment.paths, lang: CommercialLanguage) {
	return commercialExperiment.paths[key][lang];
}
