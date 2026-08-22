export type ProblemFirstPilotLanguage = "en" | "th";

type Localized<T> = Record<ProblemFirstPilotLanguage, T>;

export const problemFirstPilot = {
	id: "problem_first_pilot_v1",
	paths: {
		landing: { en: "/problem-first-review", th: "/th/problem-first-review" },
	},
	name: {
		en: "Problem First Review",
		th: "ทบทวนปัญหาที่เกิดซ้ำ",
	} satisfies Localized<string>,
	price: {
		en: { amount: 450, currency: "USD", label: "USD 450", note: "Approximate international pilot price" },
		th: { amount: 15000, currency: "THB", label: "15,000 บาท", note: "ราคานำร่องสำหรับลูกค้ากลุ่มแรก" },
	} satisfies Localized<{ amount: number; currency: string; label: string; note: string }>,
	headline: {
		en: "You fixed the problem. Why does it keep coming back?",
		th: "แก้ปัญหาไปแล้ว ทำไมมันยังกลับมาอีก",
	} satisfies Localized<string>,
	subheadline: {
		en: "Bring one recurring organizational problem. We will examine what is actually happening, what may only be a symptom, and what the evidence suggests you should do next.",
		th: "นำปัญหาองค์กรที่กลับมาเกิดซ้ำหนึ่งเรื่องมาให้ดู เราจะช่วยแยกสิ่งที่เกิดขึ้นจริง สิ่งที่อาจเป็นเพียงอาการ และสิ่งที่หลักฐานชี้ว่าควรทำต่อ",
	} satisfies Localized<string>,
	primaryCta: {
		en: "Bring a problem",
		th: "นำปัญหามาให้ดู",
	} satisfies Localized<string>,
	format: {
		en: "90-minute review + written direction",
		th: "ทบทวน 90 นาที + บันทึกแนวทางเป็นลายลักษณ์อักษร",
	} satisfies Localized<string>,
	inputs: {
		en: ["What is happening and why it matters", "What you currently believe the problem is", "What has already been tried", "Who is involved and what changed afterward"],
		th: ["เกิดอะไรขึ้น และเหตุใดจึงมีความสำคัญ", "ตอนนี้คุณคิดว่าปัญหาคืออะไร", "เคยลองแก้อะไรมาบ้าง", "ใครเกี่ยวข้อง และเกิดอะไรขึ้นหลังการแก้ครั้งก่อน"],
	} satisfies Localized<string[]>,
	outputs: {
		en: ["A clearer definition of the problem: what is known and what is assumed", "A map of where the problem may be coming from", "Misleading symptoms or assumptions worth challenging", "Important unknowns and the evidence still needed", "Clear next actions—and what not to change prematurely", "A concise written direction you can refer to afterward"],
		th: ["นิยามปัญหาที่ชัดขึ้น: อะไรรู้แล้ว อะไรยังเป็นข้อสันนิษฐาน", "แผนภาพของจุดที่ปัญหาอาจกำลังเริ่มต้น", "อาการหรือสมมติฐานที่ควรกลับมาตรวจ", "สิ่งที่ยังไม่รู้และหลักฐานที่ยังต้องมี", "ก้าวถัดไปที่ชัดเจน รวมถึงสิ่งที่ยังไม่ควรรีบเปลี่ยน", "บันทึกแนวทางฉบับกระชับสำหรับใช้อ้างอิงต่อ"],
	} satisfies Localized<string[]>,
	notIncluded: {
		en: ["A full organizational audit", "A transformation programme", "Generic business coaching", "A brainstorming session", "A sales call disguised as consulting"],
		th: ["การตรวจทั้งองค์กร", "โครงการเปลี่ยนผ่านทั้งองค์กร", "การโค้ชธุรกิจทั่วไป", "วงคุยระดมความคิด", "การคุยขายงานที่แฝงมาในรูปแบบที่ปรึกษา"],
	} satisfies Localized<string[]>,
} as const;
