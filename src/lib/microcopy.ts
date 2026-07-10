export type Locale = "en" | "th";

export const inquiryInterestOptions: Record<Locale, Array<[value: string, label: string]>> = {
	en: [
		["not-sure", "Not sure — help me identify the right starting point"],
		["decision-risk-self-assessment", "Decision Risk Self-Assessment"],
		["problem-first-read", "Problem First Read"],
		["system-diagnostic", "System Diagnostic"],
		["system-architecture", "System Architecture"],
		["implementation-stewardship", "Implementation Stewardship"],
		["strategic-decisions", "Strategic Decision Advisory"],
	],
	th: [
		["not-sure", "ยังไม่แน่ใจ ต้องการช่วยระบุจุดเริ่มต้น"],
		["decision-risk-self-assessment", "Decision Risk Self-Assessment"],
		["problem-first-read", "Problem First Read"],
		["system-diagnostic", "System Diagnostic"],
		["system-architecture", "System Architecture"],
		["implementation-stewardship", "Implementation Stewardship"],
		["strategic-decisions", "Strategic Decision Advisory"],
	],
};

export const inquiryDecisionStateOptions: Record<Locale, Array<[value: string, label: string]>> = {
	en: [
		["problem-unclear", "One difficult problem is real, but we are not sure what it means"],
		["problem-recurring", "The same problem keeps returning after previous fixes"],
		["change-pending", "We are about to change people, workflow, technology, or structure"],
		["evidence-ready", "We have credible evidence and need to design the change"],
		["implementation-risk", "We have a design and need to protect it during implementation"],
		["defined-strategic-decision", "A consequential strategic decision is already defined"],
	],
	th: [
		["problem-unclear", "มีปัญหายากหนึ่งเรื่อง แต่ยังไม่แน่ใจว่ามันกำลังบอกอะไร"],
		["problem-recurring", "ปัญหาเดิมกลับมาหลังการแก้ครั้งก่อน"],
		["change-pending", "กำลังจะเปลี่ยนคน workflow เทคโนโลยี หรือโครงสร้าง"],
		["evidence-ready", "มีหลักฐานน่าเชื่อถือแล้วและต้องออกแบบการเปลี่ยนแปลง"],
		["implementation-risk", "มีแบบแล้วและต้องรักษาไม่ให้ผิดเพี้ยนระหว่าง implementation"],
		["defined-strategic-decision", "มี consequential strategic decision ที่นิยามชัดแล้ว"],
	],
};

export const inquiryDecisionStateValues = new Set(inquiryDecisionStateOptions.en.map(([value]) => value));

const legacyInquiryInterestValues = [
	"system-clarity-review",
	"decision-operating-system-diagnostic",
	"operating-model-workflow-architecture",
	"ai-workflow-architecture",
	"strategic-systems",
	"founder-pattern",
	"learning-capability-building",
	"decision-readiness-review",
	"reality-mapping",
	"systems-architecture",
	"strategic-advisory",
	"ai-decision-readiness",
	"workflow-architecture",
	"search-discovery-systems",
];

export const inquiryInterestValues = new Set([
	...inquiryInterestOptions.en.map(([value]) => value),
	...legacyInquiryInterestValues,
]);

export const applyPageCopy = {
	en: {
		title: "Share your context with SE Ocean",
		description: "Start with one difficult problem. Share only the context needed to decide the responsible depth.",
		heroTitle: "Start with one problem that is happening now.",
		heroBody:
			"You do not need to choose the right service first. Share one real problem or decision. We review whether the responsible next step is to stop, begin with a Problem First Read, investigate, design, or steward implementation.",
		afterShare: "After you share",
		nextSteps: [
			"We read the problem, decision state, evidence available, and consequence of being wrong.",
			"The result may be accepted, clarification needed, referred out, or declined.",
			"If a Problem First Read or deeper scope is responsible, we explain why and send the relevant next step.",
		],
		contextPrompts: [
			"What decision are you about to make?",
			"What do people currently believe the problem is?",
			"What would become expensive if that assumption is wrong?",
		],
		labels: {
			name: "Name",
			email: "Email",
			organization: "Organization / business (optional)",
			role: "Role (optional)",
			country: "Country",
			selectCountry: "Select country",
			interest: "Which statement is closest to where you are now?",
			situation: "Briefly tell us what is happening and what needs to become clear",
			teamSize: "Team size (optional)",
			timeline: "Timeline (optional)",
		},
		situationPlaceholder: "Example: We are about to hire a senior operator, but the same delivery problems returned after two previous hires. We are not sure whether this is people, workflow, authority, or something else.",
		privacyNote:
			"We use this information only to assess fit and respond. Sharing context is not a purchase, proposal request, or commitment.",
		submit: "Start with one problem",
		submitError: "Submission failed. Please try again or contact us by email.",
	},
	th: {
		title: "เล่าบริบทให้ SE Ocean",
		description: "เริ่มจากปัญหายากหนึ่งเรื่อง และเล่าบริบทเท่าที่จำเป็นเพื่อประเมินระดับความลึกที่รับผิดชอบ",
		heroTitle: "เริ่มจากปัญหาที่กำลังเกิดขึ้นจริงหนึ่งเรื่อง",
		heroBody:
			"ไม่ต้องเลือก service ให้ถูกก่อน เล่าปัญหาหรือการตัดสินใจจริงหนึ่งเรื่อง เราจะประเมินว่าควรหยุด เริ่มจาก Problem First Read ตรวจระบบ ออกแบบ หรือกำกับ implementation",
		afterShare: "หลังส่งข้อมูล",
		nextSteps: [
			"เราอ่านปัญหา decision state หลักฐานที่มี และ consequence หากสมมติฐานผิด",
			"ผลลัพธ์อาจเป็น accepted, clarification needed, referred out หรือ declined",
			"ถ้าเหมาะกับ Problem First Read หรืองานที่ลึกกว่า เราจะอธิบายเหตุผลและส่งขั้นถัดไป",
		],
		contextPrompts: [
			"ตอนนี้กำลังจะตัดสินใจเรื่องอะไร",
			"ในองค์กรเชื่อกันว่าปัญหาอยู่ตรงไหน",
			"ถ้าสมมติฐานนั้นยังไม่ครบ ต้นทุนอะไรจะตามมา",
		],
		labels: {
			name: "ชื่อ",
			email: "อีเมล",
			organization: "องค์กร / ธุรกิจ (ไม่บังคับ)",
			role: "บทบาท (ไม่บังคับ)",
			country: "ประเทศ",
			selectCountry: "เลือกประเทศ",
			interest: "ข้อความใดใกล้กับสถานะตอนนี้ที่สุด",
			situation: "เล่าสิ่งที่กำลังเกิดขึ้น และสิ่งที่ต้องการมองให้ชัด",
			teamSize: "ขนาดทีม (ไม่บังคับ)",
			timeline: "กรอบเวลา (ไม่บังคับ)",
		},
		situationPlaceholder: "ตัวอย่าง: กำลังจะรับหัวหน้าทีมใหม่ แต่ปัญหา delivery เดิมกลับมาหลังเปลี่ยนคนมาแล้วสองรอบ ยังไม่แน่ใจว่าเป็นปัญหาคน workflow อำนาจ หรืออย่างอื่น",
		privacyNote:
			"เราจะใช้ข้อมูลนี้เพื่อประเมิน fit และติดต่อกลับเท่านั้น การเล่าบริบทไม่ใช่การซื้อบริการ การขอ proposal หรือ commitment",
		submit: "เริ่มจากปัญหาหนึ่งเรื่อง",
		submitError: "ส่งข้อมูลไม่สำเร็จ กรุณาลองอีกครั้งหรือส่งอีเมลถึงเรา",
	},
} as const;

export const inquiryStatusLabels = {
	new: "New",
	reviewing: "Reviewing",
	needs_clarification: "Needs clarification",
	accepted_for_conversation: "Accepted for conversation",
	recommended_gateway: "Recommended Problem First Read",
	referred: "Referred elsewhere",
	declined: "Declined",
	closed: "Closed",
} as const;

export const notificationStatusLabels = {
	pending: "Notification pending",
	sent: "Notification sent",
	failed: "Notification failed",
} as const;
