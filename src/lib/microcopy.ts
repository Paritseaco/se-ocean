export type Locale = "en" | "th";

export const inquiryInterestOptions: Record<Locale, Array<[value: string, label: string]>> = {
	en: [
		["not-sure", "Not sure — help me identify the right starting point"],
		["decision-roundtable", "Decision Roundtable"],
		["technology-adoption-kit", "Human-Centered Technology Adoption Kit"],
		["applied-adoption-lab", "Applied Adoption Lab"],
		["decision-risk-self-assessment", "Decision Risk Self-Assessment"],
		["problem-first-read", "Problem First Read"],
		["system-diagnostic", "System Diagnostic"],
		["system-architecture", "System Architecture"],
		["implementation-stewardship", "Implementation Stewardship"],
		["strategic-decisions", "Strategic Decision Advisory"],
	],
	th: [
		["not-sure", "ยังไม่แน่ใจ ต้องการช่วยระบุจุดเริ่มต้น"],
		["decision-roundtable", "Decision Roundtable"],
		["technology-adoption-kit", "Human-Centered Technology Adoption Kit"],
		["applied-adoption-lab", "Applied Adoption Lab"],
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
		["problem-unclear", "รู้ว่ามีปัญหา แต่ยังอธิบายไม่ได้ว่ามันกำลังบอกอะไร"],
		["problem-recurring", "ปัญหาเดิมกลับมาหลังการแก้ครั้งก่อน"],
		["change-pending", "กำลังจะเปลี่ยนคน ขั้นตอนการทำงาน เทคโนโลยี หรือโครงสร้าง"],
		["evidence-ready", "มีหลักฐานน่าเชื่อถือแล้ว และต้องออกแบบสิ่งที่จะเปลี่ยน"],
		["implementation-risk", "มีแบบแล้ว แต่กังวลว่าการนำไปใช้จะทำให้เจตนาผิดเพี้ยน"],
		["defined-strategic-decision", "มีการตัดสินใจสำคัญที่นิยามชัดแล้ว"],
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
		title: "Share what is happening with SE Ocean",
		description: "Share one organizational problem without choosing a service first. SE Ocean will review the responsible next step.",
		heroTitle: "Start with what is happening. You do not need to diagnose it first.",
		heroBody:
			"Tell us what is happening, what has already been tried, and which decision is approaching. You do not need to decide whether this is people, workflow, technology, structure, or a service category.",
		afterShare: "What happens after you share",
		nextSteps: [
			"We read the situation, the decision at risk, the evidence available, and the consequence of being wrong.",
			"We may ask one bounded clarification, recommend a conversation, refer the issue elsewhere, or decline.",
			"If commissionable work is responsible, we explain the scope, output, fee, limit, and stopping point before you decide.",
		],
		contextPrompts: [
			"What is happening now?",
			"What have you already tried?",
			"Which decision are you considering?",
			"What becomes consequential if the current explanation is wrong?",
		],
		labels: {
			name: "Name",
			email: "Email",
			organization: "Organization / business (optional)",
			role: "Role (optional)",
			country: "Country",
			selectCountry: "Select country",
			interest: "Which statement is closest to where you are now?",
			situation: "Tell us what is happening, what has been tried, and which decision is approaching",
			teamSize: "Team size (optional)",
			timeline: "Timeline (optional)",
		},
		situationPlaceholder: "Example: We are about to hire a senior operator, but the same delivery problems returned after two previous hires. We are not sure whether this is people, workflow, authority, or something else.",
		privacyNote:
			"We use this information only to assess fit and respond. Sharing context is not a purchase, proposal request, or commitment.",
		submit: "Share this context",
		submitError: "Submission failed. Please try again or contact us by email.",
	},
	th: {
		title: "เล่าสิ่งที่กำลังเกิดขึ้น",
		description: "เล่าปัญหาองค์กรหนึ่งเรื่องโดยไม่ต้องเลือกบริการก่อน SE Ocean จะประเมินว่าก้าวถัดไปที่รับผิดชอบคืออะไร",
		heroTitle: "เริ่มจากสิ่งที่เกิดขึ้น ไม่ต้องวินิจฉัยปัญหามาก่อน",
		heroBody:
			"เล่าว่าเกิดอะไรขึ้น เคยลองอะไร และกำลังจะตัดสินใจเรื่องใด ยังไม่ต้องสรุปว่าปัญหาอยู่ที่คน ขั้นตอน เทคโนโลยี หรือโครงสร้าง",
		afterShare: "หลังจากเราได้รับข้อมูล",
		nextSteps: [
			"เราดูว่าสถานการณ์คืออะไร มีหลักฐานแค่ไหน และถ้าคำอธิบายปัจจุบันผิดจะเกิดอะไรขึ้น",
			"เราอาจขอข้อมูลเพิ่ม ชวนคุย แนะนำผู้เชี่ยวชาญอื่น หรือบอกตรง ๆ ว่าไม่ควรเริ่มงาน",
			"หากควรเริ่มงาน เราจะอธิบายขอบเขต สิ่งส่งมอบ ราคา ข้อจำกัด และจุดจบก่อนให้คุณตัดสินใจ",
		],
		contextPrompts: [
			"ตอนนี้กำลังเกิดอะไรขึ้น",
			"เคยลองแก้หรือเปลี่ยนอะไรมาแล้ว",
			"กำลังจะตัดสินใจเรื่องใด",
			"หากคำอธิบายปัจจุบันผิด ผลใดจะมีนัยสำคัญ",
		],
		labels: {
			name: "ชื่อ",
			email: "อีเมล",
			organization: "องค์กร / ธุรกิจ (ไม่บังคับ)",
			role: "บทบาท (ไม่บังคับ)",
			country: "ประเทศ",
			selectCountry: "เลือกประเทศ",
			interest: "ข้อความใดใกล้กับสถานการณ์ตอนนี้ที่สุด",
			situation: "เล่าสิ่งที่กำลังเกิด สิ่งที่เคยลอง และการตัดสินใจที่กำลังใกล้เข้ามา",
			teamSize: "ขนาดทีม (ไม่บังคับ)",
			timeline: "กรอบเวลา (ไม่บังคับ)",
		},
		situationPlaceholder: "ตัวอย่าง: กำลังจะรับหัวหน้าทีมใหม่ แต่ปัญหาการส่งมอบงานเดิมกลับมาหลังเปลี่ยนคนมาแล้วสองรอบ ยังไม่แน่ใจว่าอยู่ที่คน ขั้นตอน อำนาจตัดสินใจ หรือสิ่งอื่น",
		privacyNote:
			"เราใช้ข้อมูลนี้เพื่อประเมินความเหมาะสมและติดต่อกลับเท่านั้น การส่งข้อมูลไม่ใช่การซื้อบริการหรือข้อผูกมัด",
		submit: "ส่งบริบทให้เราดู",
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
