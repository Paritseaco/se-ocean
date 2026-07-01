export type Locale = "en" | "th";

export const inquiryInterestOptions: Record<Locale, Array<[value: string, label: string]>> = {
	en: [
		["not-sure", "Not sure — help me identify the right starting point"],
		["decision-readiness-review", "Decision Readiness Review"],
		["reality-mapping", "Reality Mapping"],
		["systems-architecture", "Systems Architecture"],
		["implementation-stewardship", "Implementation Stewardship"],
		["strategic-advisory", "Strategic Advisory"],
		["ai-decision-readiness", "AI decision readiness"],
		["workflow-architecture", "Workflow or operating model decision"],
		["search-discovery-systems", "Search, content, or discovery systems"],
	],
	th: [
		["not-sure", "ยังไม่แน่ใจ ต้องการช่วยระบุจุดเริ่มต้น"],
		["decision-readiness-review", "Decision Readiness Review"],
		["reality-mapping", "Reality Mapping"],
		["systems-architecture", "Systems Architecture"],
		["implementation-stewardship", "Implementation Stewardship"],
		["strategic-advisory", "Strategic Advisory"],
		["ai-decision-readiness", "ความพร้อมก่อนตัดสินใจใช้ AI"],
		["workflow-architecture", "การตัดสินใจเรื่อง workflow หรือ operating model"],
		["search-discovery-systems", "Search, Content หรือ Discovery ไม่เชื่อมกัน"],
	],
};

const legacyInquiryInterestValues = [
	"system-clarity-review",
	"decision-operating-system-diagnostic",
	"operating-model-workflow-architecture",
	"ai-workflow-architecture",
	"strategic-systems",
	"founder-pattern",
	"learning-capability-building",
];

export const inquiryInterestValues = new Set([
	...inquiryInterestOptions.en.map(([value]) => value),
	...legacyInquiryInterestValues,
]);

export const applyPageCopy = {
	en: {
		title: "Share your context with SE Ocean",
		description: "Share only the essential context so we can assess fit, scope, and the right starting point.",
		heroTitle: "Tell us what is happening. We start from the real context.",
		heroBody:
			"Anyone may share context. No referral or perfect brief is required. We review fit, scope, conflicts, and the right starting point within three business days.",
		afterShare: "After you share",
		nextSteps: [
			"We review whether SE Ocean is a fit for the problem.",
			"The result may be accepted, clarification needed, referred out, or declined.",
			"If a Decision Readiness Review is appropriate, we send a private scheduling link.",
		],
		labels: {
			name: "Name",
			email: "Email",
			organization: "Organization / business (optional)",
			role: "Role (optional)",
			country: "Country",
			selectCountry: "Select country",
			interest: "What brings you here?",
			situation: "Briefly tell us what is happening and what needs to become clear",
			teamSize: "Team size (optional)",
			timeline: "Timeline (optional)",
		},
		situationPlaceholder: "This does not need to be a perfect brief. A short, concrete context is enough.",
		privacyNote:
			"We use this information only to assess fit and respond. Sharing context is not a purchase, proposal request, or commitment.",
		submit: "Share your context",
		submitError: "Submission failed. Please try again or contact us by email.",
	},
	th: {
		title: "เล่าบริบทให้ SE Ocean",
		description: "เล่าสิ่งที่กำลังเกิดขึ้นด้วยข้อมูลเท่าที่จำเป็น เพื่อประเมิน fit, scope และจุดเริ่มต้น",
		heroTitle: "เล่าสิ่งที่กำลังเกิด เราเริ่มจากบริบทจริง",
		heroBody:
			"ทุกคนส่งข้อมูลได้ ไม่ต้องมี referral และไม่ต้องเตรียม brief ที่สมบูรณ์ เราตรวจ fit, scope, conflict และจุดเริ่มต้นที่เหมาะสมภายใน 3 วันทำการ",
		afterShare: "หลังส่งข้อมูล",
		nextSteps: [
			"เราอ่านบริบทและประเมินว่า SE Ocean เหมาะกับโจทย์หรือไม่",
			"ผลลัพธ์อาจเป็น accepted, clarification needed, referred out หรือ declined",
			"ถ้าเหมาะกับ Decision Readiness Review เราจะส่ง private scheduling link",
		],
		labels: {
			name: "ชื่อ",
			email: "อีเมล",
			organization: "องค์กร / ธุรกิจ (ไม่บังคับ)",
			role: "บทบาท (ไม่บังคับ)",
			country: "ประเทศ",
			selectCountry: "เลือกประเทศ",
			interest: "อะไรพาคุณมาที่นี่",
			situation: "เล่าสิ่งที่กำลังเกิดขึ้น และสิ่งที่ต้องการมองให้ชัด",
			teamSize: "ขนาดทีม (ไม่บังคับ)",
			timeline: "กรอบเวลา (ไม่บังคับ)",
		},
		situationPlaceholder: "ไม่ต้องเขียนเป็น brief ที่สมบูรณ์ บริบทสั้น ๆ ก็เพียงพอ",
		privacyNote:
			"เราจะใช้ข้อมูลนี้เพื่อประเมิน fit และติดต่อกลับเท่านั้น การเล่าบริบทไม่ใช่การซื้อบริการ การขอ proposal หรือ commitment",
		submit: "เล่าบริบท",
		submitError: "ส่งข้อมูลไม่สำเร็จ กรุณาลองอีกครั้งหรือส่งอีเมลถึงเรา",
	},
} as const;

export const inquiryStatusLabels = {
	new: "New",
	reviewing: "Reviewing",
	needs_clarification: "Needs clarification",
	accepted_for_conversation: "Accepted for conversation",
	recommended_gateway: "Recommended Decision Readiness Review",
	referred: "Referred elsewhere",
	declined: "Declined",
	closed: "Closed",
} as const;

export const notificationStatusLabels = {
	pending: "Notification pending",
	sent: "Notification sent",
	failed: "Notification failed",
} as const;
