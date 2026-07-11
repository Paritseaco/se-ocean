export type ServiceLang = "en" | "th";

export type LocalizedText = Record<ServiceLang, string>;
export type LocalizedList = Record<ServiceLang, string[]>;

export type ServiceScope = {
	name: LocalizedText;
	duration: LocalizedText;
	price: LocalizedText;
	description: LocalizedText;
	participants?: LocalizedText;
};

export type ServicePathwayItem = {
	slug: string;
	level: string;
	kind: "gateway" | "core" | "stewardship" | "advisory";
	name: LocalizedText;
	thaiName: string;
	short: LocalizedText;
	headline: LocalizedText;
	lede: LocalizedText;
	decisionState: LocalizedText;
	feltSituation: LocalizedText;
	commission: LocalizedText;
	duration: LocalizedText;
	price: LocalizedText;
	participants: LocalizedText;
	outputNote?: LocalizedText;
	for: LocalizedList;
	notFor: LocalizedList;
	inputs: LocalizedList;
	deliverables: LocalizedList;
	boundaries: LocalizedList;
	stoppingPoint: LocalizedText;
	nextDecision: LocalizedText;
	scopes?: ServiceScope[];
	specialistApplications?: LocalizedList;
};

export const publicPositioning = {
	identity: {
		en: "Independent Decision & Operating Systems Practice",
		th: "Independent Decision & Operating Systems Practice",
	},
	descriptor: {
		en: "Complex organizational problem diagnosis, system design, and implementation stewardship.",
		th: "อ่านปัญหาองค์กรที่ซับซ้อน ออกแบบระบบที่ต้องเปลี่ยน และดูแลให้งานที่สร้างจริงยังตรงกับแบบ",
	},
	headline: {
		en: "Give language to what the organization is living through. Go as deep as the system requires.",
		th: "ให้ภาษากับสิ่งที่องค์กรกำลังเผชิญ แล้วลงลึกเท่าที่ระบบจริงต้องการ",
	},
	lede: {
		en: "SE Ocean helps leaders name and test complex organizational problems people can feel but cannot yet explain together, then carries that understanding into responsible decisions, system design, and implementation boundaries.",
		th: "SE Ocean ช่วยผู้นำอ่านปัญหาที่ทุกคนรู้สึกได้แต่ยังอธิบายร่วมกันไม่ได้ แล้วพาความเข้าใจนั้นไปสู่การตัดสินใจ แบบระบบ และขอบเขตการลงมือที่ชัดเจน",
	},
	principle: {
		en: "Make the start easier, not the thinking shallower. A ladder of commitment, not sophistication.",
		th: "ทำให้การเริ่มต้นง่ายขึ้น ไม่ใช่ลดความลึกของความคิด",
	},
} satisfies Record<string, LocalizedText>;

export const servicePathway: ServicePathwayItem[] = [
	{
		slug: "problem-first-read",
		level: "01",
		kind: "gateway",
		name: { en: "Problem First Read", th: "Problem First Read" },
		thaiName: "อ่านปัญหาก่อนตัดสินใจ",
		short: {
			en: "A bounded paid first step for one difficult problem or live decision.",
			th: "งานเริ่มต้นแบบมีขอบเขต สำหรับปัญหายากหรือการตัดสินใจจริงหนึ่งเรื่อง",
		},
		headline: {
			en: "Separate what is visible from what may be producing it.",
			th: "แยกสิ่งที่มองเห็นออกจากสิ่งที่อาจกำลังสร้างปัญหา",
		},
		lede: {
			en: "A pre-read, focused 90-minute session, and written direction that identifies problem hypotheses, evidence gaps, and the responsible next decision without pretending one conversation is a full diagnosis.",
			th: "เราอ่านข้อมูลล่วงหน้า คุยเจาะปัญหา 90 นาที และส่งบันทึกที่ระบุสมมติฐาน ช่องว่างของหลักฐาน และการตัดสินใจถัดไป โดยไม่อ้างว่าการคุยครั้งเดียวคือการวินิจฉัยเต็มรูปแบบ",
		},
		decisionState: {
			en: "One problem is real, but the organization is not yet confident what it means or what should happen next.",
			th: "ปัญหาหนึ่งเรื่องเกิดขึ้นจริง แต่องค์กรยังไม่มั่นใจว่ามันกำลังบอกอะไรและควรทำอะไรต่อ",
		},
		feltSituation: {
			en: "I know something is wrong, and I may be making an important decision from an incomplete picture.",
			th: "ฉันรู้ว่ามีบางอย่างผิด และกลัวว่าการตัดสินใจครั้งนี้กำลังตั้งอยู่บนภาพที่ไม่ครบ",
		},
		commission: {
			en: "A disciplined first read of one live problem, ending in a written note that separates symptoms, hypotheses, evidence gaps, premature conclusions, and the next responsible decision.",
			th: "การอ่านปัญหาจริงหนึ่งเรื่อง พร้อมบันทึกที่แยกสิ่งที่เห็น สมมติฐาน ช่องว่างของหลักฐาน สิ่งที่ยังสรุปไม่ได้ และการตัดสินใจที่ควรทำต่อ",
		},
		duration: { en: "Pre-read + 90 minutes + note within 3 business days", th: "อ่านข้อมูลล่วงหน้า + คุย 90 นาที + ส่งบันทึกภายใน 3 วันทำการ" },
		price: { en: "USD 750 fixed fee", th: "25,000 บาท ราคาคงที่" },
		participants: { en: "Decision owner + no more than 1–2 necessary participants", th: "ผู้ถือการตัดสินใจและผู้เกี่ยวข้องที่จำเป็นไม่เกิน 1–2 คน" },
		outputNote: { en: "A 3–5 page Problem First Read Note delivered within three business days.", th: "Problem First Read Note ความยาว 3–5 หน้า ส่งภายใน 3 วันทำการ" },
		for: {
			en: ["A recurring or consequential problem that is difficult to name", "A live decision about people, workflow, technology, or structure", "A leader who needs a disciplined first read before committing more resources"],
			th: ["ปัญหาที่เกิดซ้ำหรือมีผลสูงแต่ยังเรียกชื่อได้ยาก", "การตัดสินใจจริงเรื่องคน ขั้นตอนการทำงาน เทคโนโลยี หรือโครงสร้าง", "ผู้นำที่ต้องการอ่านสถานการณ์ให้ชัดก่อนลงทรัพยากรเพิ่ม"],
		},
		notFor: {
			en: ["A request for a guaranteed root cause", "Free scoping or validation for a decision already made", "A complete implementation plan from one session"],
			th: ["การขอคำยืนยันว่าเจอต้นเหตุแน่นอน", "การขอประเมินขอบเขตฟรีหรือขอให้ยืนยันการตัดสินใจที่ทำไปแล้ว", "การคาดหวังแผนลงมือที่สมบูรณ์จากการคุยครั้งเดียว"],
		},
		inputs: {
			en: ["What is happening now", "What has already been tried", "The decision under consideration", "Up to three relevant documents or workflow artifacts"],
			th: ["สิ่งที่กำลังเกิดขึ้น", "สิ่งที่เคยลอง", "การตัดสินใจที่กำลังพิจารณา", "เอกสารหรือขั้นตอนการทำงานที่เกี่ยวข้องไม่เกิน 3 ชิ้น"],
		},
		deliverables: {
			en: ["Observable symptoms", "Decision currently at risk", "Preliminary system tensions", "Problem hypotheses", "Supporting and contradicting evidence", "Unknowns and evidence gaps", "What should not be concluded yet", "Stop, self-handle, refer, or deepen recommendation"],
			th: ["สิ่งที่สังเกตได้", "การตัดสินใจที่กำลังเสี่ยง", "แรงตึงในระบบที่ควรตรวจ", "สมมติฐานของปัญหา", "หลักฐานที่สนับสนุนและขัดแย้ง", "สิ่งที่ยังไม่รู้และหลักฐานที่ยังขาด", "สิ่งที่ยังไม่ควรสรุป", "คำแนะนำให้หยุด ทำต่อเอง ส่งต่อ หรือตรวจลึก"],
		},
		boundaries: {
			en: ["Not a full organizational diagnosis", "Not a root-cause claim", "Not an implementation plan", "Later work is separate and never automatic"],
			th: ["ไม่ใช่การวินิจฉัยทั้งองค์กร", "ไม่อ้างว่าเจอต้นเหตุแล้ว", "ไม่ใช่แผนลงมือฉบับสมบูรณ์", "งานถัดไปมีขอบเขตแยกและไม่เกิดขึ้นอัตโนมัติ"],
		},
		stoppingPoint: {
			en: "Stop when the client has enough orientation to decide what evidence or action is responsible next.",
			th: "หยุดเมื่อผู้รับบริการมีทิศทางพอจะตัดสินใจว่าควรตรวจหลักฐานหรือลงมืออะไรต่ออย่างรับผิดชอบ",
		},
		nextDecision: {
			en: "Stop, proceed internally, refer elsewhere, or investigate the relevant system more deeply.",
			th: "หยุด เดินต่อภายใน ส่งต่อ หรือเข้าไปตรวจระบบที่เกี่ยวข้องให้ลึกขึ้น",
		},
	},
	{
		slug: "system-diagnostic",
		level: "02",
		kind: "core",
		name: { en: "System Diagnostic", th: "System Diagnostic" },
		thaiName: "ตรวจระบบเพื่อหาว่าปัญหาจริงอยู่ตรงไหน",
		short: {
			en: "Evidence-led investigation of the system producing a recurring or consequential problem.",
			th: "การตรวจหลักฐานและระบบที่กำลังสร้างปัญหาซ้ำหรือปัญหาที่มีผลสูง",
		},
		headline: {
			en: "Follow the work, decisions, authority, and exceptions until the real pattern becomes visible.",
			th: "ตามงาน การตัดสินใจ อำนาจ และ exception จนเห็นรูปแบบที่กำลังสร้างปัญหา",
		},
		lede: {
			en: "System Diagnostic moves beyond a first read. It examines real evidence, decision paths, handoffs, workarounds, and human load to produce an evidence-backed problem definition.",
			th: "System Diagnostic ลงลึกกว่า first read โดยตรวจหลักฐานจริง decision path, handoff, workaround และ human load เพื่อสร้าง problem definition ที่มีหลักฐานรองรับ",
		},
		decisionState: {
			en: "The organization knows the problem matters but still cannot explain the system producing it with enough confidence to redesign.",
			th: "องค์กรรู้ว่าปัญหานี้สำคัญ แต่ยังอธิบายระบบที่สร้างปัญหาได้ไม่มั่นใจพอจะเริ่มออกแบบใหม่",
		},
		feltSituation: {
			en: "Everyone has a reasonable explanation, but no explanation accounts for the whole thing.",
			th: "ทุกคนมีคำอธิบายที่สมเหตุผล แต่ไม่มีคำอธิบายใดอธิบายสิ่งที่เกิดขึ้นได้ทั้งหมด",
		},
		commission: {
			en: "Evidence work across people, work, authority, handoffs, exceptions, and information, ending in an evidence-backed problem definition and system map.",
			th: "การตรวจหลักฐานข้ามคน งาน อำนาจ จุดส่งต่องาน ข้อยกเว้น และข้อมูล เพื่อให้ได้นิยามปัญหาและแผนที่ระบบที่มีหลักฐานรองรับ",
		},
		duration: { en: "5 business days to 4 weeks, depending on scope", th: "5 วันทำการถึง 4 สัปดาห์ ตามขอบเขต" },
		price: { en: "USD 2,500–10,000", th: "THB 75,000–350,000" },
		participants: { en: "2–4 relevant stakeholders for a focused scope; broader participation by evidence plan", th: "ผู้เกี่ยวข้อง 2–4 คนสำหรับขอบเขต focused และเพิ่มตามแผนหลักฐานเมื่อเป็นงานข้ามระบบ" },
		for: {
			en: ["Problems that survived previous fixes", "Conflicting explanations across teams", "A change decision that requires evidence across authority, workflow, information, people, or technology"],
			th: ["ปัญหาที่ยังอยู่หลังการแก้ครั้งก่อน", "หลายทีมอธิบายปัญหาคนละแบบ", "การตัดสินใจเปลี่ยนแปลงที่ต้องใช้หลักฐานข้ามอำนาจ workflow ข้อมูล คน หรือเทคโนโลยี"],
		},
		notFor: {
			en: ["A request to blame one person or team", "A client unwilling to provide relevant evidence or access", "A pre-decided solution seeking a diagnostic label"],
			th: ["คำขอให้ระบุว่าคนหรือทีมใดผิด", "ผู้ว่าจ้างที่ไม่เปิดหลักฐานหรือการเข้าถึงที่จำเป็น", "ทางแก้ที่ตัดสินใจแล้วและต้องการเพียงชื่อวินิจฉัยมารองรับ"],
		},
		inputs: {
			en: ["Relevant documents and operating records", "Stakeholder interviews", "A real workflow or decision path", "Exceptions, workarounds, and prior interventions"],
			th: ["เอกสารและ operating records ที่เกี่ยวข้อง", "Stakeholder interviews", "workflow หรือ decision path ที่เกิดขึ้นจริง", "exception, workaround และ intervention ก่อนหน้า"],
		},
		deliverables: {
			en: ["Current System Map", "Problem and Decision Map", "Authority and Responsibility Gaps", "Workflow, handoff, and exception analysis", "Human-load and workaround patterns", "Evidence-backed problem definition", "Structural Tension Register", "What should change, wait, or remain untouched"],
			th: ["Current System Map", "Problem and Decision Map", "Authority and Responsibility Gaps", "Workflow, handoff และ exception analysis", "Human-load และ workaround patterns", "Evidence-backed problem definition", "Structural Tension Register", "สิ่งที่ควรเปลี่ยน รอ หรือยังไม่ควรถูกแตะ"],
		},
		boundaries: {
			en: ["Diagnosis does not guarantee one root cause", "Recommendations distinguish evidence from interpretation", "Architecture begins only when the problem definition is credible"],
			th: ["Diagnostic ไม่รับประกันว่าจะมี root cause เดียว", "คำแนะนำต้องแยกหลักฐานออกจากการตีความ", "Architecture เริ่มเมื่อ problem definition น่าเชื่อถือพอเท่านั้น"],
		},
		stoppingPoint: {
			en: "Stop when the organization can name the problem, its uncertainty, and the responsible next decision without requiring more external interpretation.",
			th: "หยุดเมื่อองค์กรตั้งชื่อปัญหา ความไม่แน่ชัด และการตัดสินใจถัดไปได้โดยไม่ต้องพึ่งการตีความภายนอกเพิ่ม",
		},
		nextDecision: {
			en: "Stop, act internally, design a bounded change, or commission specialist work with a clearer brief.",
			th: "หยุด ลงมือภายใน ออกแบบการเปลี่ยนแปลงที่มีขอบเขต หรือส่ง brief ที่ชัดขึ้นให้ specialist",
		},
		scopes: [
			{
				name: { en: "Focused Diagnostic", th: "Focused Diagnostic" },
				duration: { en: "5–7 business days", th: "5–7 วันทำการ" },
				price: { en: "USD 2,500–5,000", th: "THB 75,000–150,000" },
				description: { en: "One difficult problem or decision path, examined with 2–4 relevant stakeholders.", th: "ปัญหายากหรือ decision path หนึ่งเรื่อง ตรวจร่วมกับผู้เกี่ยวข้อง 2–4 คน" },
				participants: { en: "2–4 stakeholders", th: "Stakeholders 2–4 คน" },
			},
			{
				name: { en: "Cross-System Diagnostic", th: "Cross-System Diagnostic" },
				duration: { en: "2–4 weeks", th: "2–4 สัปดาห์" },
				price: { en: "USD 5,000–10,000", th: "THB 175,000–350,000" },
				description: { en: "A problem spanning multiple teams, functions, authority layers, or operating systems.", th: "ปัญหาที่ข้ามหลายทีม function ชั้นอำนาจ หรือระบบการทำงาน" },
			},
		],
		specialistApplications: {
			en: ["Delegation and decision rights", "Workflow and handoffs", "Performance and information flow", "AI and human accountability", "Search and discovery decisions", "Governance and escalation"],
			th: ["Delegation และ decision rights", "Workflow และ handoff", "Performance และ information flow", "AI และ human accountability", "Search และ discovery decisions", "Governance และ escalation"],
		},
	},
	{
		slug: "system-architecture",
		level: "03",
		kind: "core",
		name: { en: "System Architecture", th: "System Architecture" },
		thaiName: "ออกแบบระบบที่ต้องเปลี่ยน",
		short: {
			en: "Implementation-ready design for the change that credible evidence supports.",
			th: "แบบที่พร้อมนำไปใช้สำหรับการเปลี่ยนแปลงที่มีหลักฐานน่าเชื่อถือรองรับ",
		},
		headline: {
			en: "Design only the change the evidence justifies.",
			th: "ออกแบบเฉพาะสิ่งที่หลักฐานรองรับว่าควรเปลี่ยน",
		},
		lede: {
			en: "System Architecture translates a credible problem definition into decision rights, roles, workflows, information ownership, governance, and an implementation sequence.",
			th: "System Architecture แปลง problem definition ที่น่าเชื่อถือให้เป็น decision rights, roles, workflow, เจ้าของข้อมูล governance และลำดับการนำไปใช้",
		},
		decisionState: {
			en: "The organization understands the problem well enough to design a coherent intervention.",
			th: "องค์กรเข้าใจปัญหามากพอจะออกแบบ intervention ที่สอดคล้องทั้งระบบ",
		},
		feltSituation: {
			en: "We know what is not working, but every fix to one part seems to damage another.",
			th: "เรารู้แล้วว่าอะไรไม่ทำงาน แต่ทุกครั้งที่แก้ส่วนหนึ่ง อีกส่วนกลับเสียตามไปด้วย",
		},
		commission: {
			en: "The concrete design of the justified system change: decision rights, roles, workflow, ownership, escalation, implementation requirements, and acceptance criteria.",
			th: "แบบที่จับต้องได้ของการเปลี่ยนระบบซึ่งหลักฐานรองรับ ครอบคลุมอำนาจตัดสินใจ บทบาท ขั้นตอนการทำงาน เจ้าของข้อมูล การยกระดับปัญหา ข้อกำหนดสำหรับการลงมือ และเกณฑ์ตรวจรับงาน",
		},
		duration: { en: "4–8 weeks", th: "4–8 สัปดาห์" },
		price: { en: "USD 10,000–25,000", th: "THB 350,000–875,000" },
		participants: { en: "Decision owner, internal sponsor, and relevant system owners", th: "ผู้ถือการตัดสินใจ ผู้สนับสนุนภายใน และเจ้าของระบบที่เกี่ยวข้อง" },
		for: {
			en: ["A credible diagnosis or equivalent internal evidence already exists", "The change crosses roles, workflow, authority, information, or technology", "Specialist builders need an implementation-ready design"],
			th: ["มี diagnostic ที่น่าเชื่อถือหรือหลักฐานภายในระดับเทียบเท่าแล้ว", "การเปลี่ยนแปลงข้ามบทบาท workflow อำนาจ ข้อมูล หรือเทคโนโลยี", "ทีม specialist ต้องการแบบที่พร้อมนำไปสร้าง"],
		},
		notFor: {
			en: ["A problem that is still disputed or weakly evidenced", "Generic best practices or SOP writing", "A request for SE Ocean to become the delivery owner"],
			th: ["ปัญหาที่ยังขัดแย้งกันหรือมีหลักฐานอ่อน", "การขอ best practice ทั่วไปหรือเขียน SOP", "คำขอให้ SE Ocean กลายเป็น delivery owner"],
		},
		inputs: {
			en: ["Credible problem definition", "Decision owner and internal sponsor", "Implementation constraints", "Systems, roles, and information affected"],
			th: ["Credible problem definition", "Decision owner และ internal sponsor", "ข้อจำกัดของ implementation", "ระบบ บทบาท และข้อมูลที่จะได้รับผลกระทบ"],
		},
		deliverables: {
			en: ["Decision rights and authority model", "Roles and responsibility design", "Workflow, handoff, and escalation architecture", "Information and metric ownership", "Human-AI responsibility boundaries when relevant", "Target operating model", "Implementation requirements", "Acceptance criteria and sequence"],
			th: ["Decision rights และ authority model", "การออกแบบบทบาทและความรับผิดชอบ", "Workflow, handoff และ escalation architecture", "เจ้าของข้อมูลและตัวชี้วัด", "Human-AI responsibility boundaries เมื่อเกี่ยวข้อง", "Target operating model", "Implementation requirements", "Acceptance criteria และลำดับการทำงาน"],
		},
		boundaries: {
			en: ["The client retains executive authority", "Specialists retain technical responsibility", "Design does not silently include implementation delivery"],
			th: ["ลูกค้ายังถือ executive authority", "Specialist ยังถือ technical responsibility", "งานออกแบบไม่รวม implementation delivery โดยไม่ระบุ"],
		},
		stoppingPoint: {
			en: "Stop when accountable implementers can carry the design forward with clear requirements, boundaries, and acceptance criteria.",
			th: "หยุดเมื่อผู้รับผิดชอบ implementation สามารถนำแบบไปต่อด้วย requirements, boundaries และ acceptance criteria ที่ชัด",
		},
		nextDecision: {
			en: "Implement internally, commission specialists, or add stewardship where design drift would create material risk.",
			th: "Implement ภายใน จ้าง specialist หรือเพิ่ม stewardship เมื่อการหลุดจากแบบสร้างความเสี่ยงสูง",
		},
		specialistApplications: {
			en: ["Operating model and workflow architecture", "AI and human workflow architecture", "Search and discovery architecture", "Decision rights and governance", "Performance and KPI systems"],
			th: ["Operating model และ workflow architecture", "AI และ human workflow architecture", "Search และ discovery architecture", "Decision rights และ governance", "Performance และ KPI systems"],
		},
	},
	{
		slug: "implementation-stewardship",
		level: "04",
		kind: "stewardship",
		name: { en: "Implementation Stewardship", th: "Implementation Stewardship" },
		thaiName: "กำกับให้การเปลี่ยนแปลงไม่หลุดจากแบบ",
		short: {
			en: "Protect design integrity while internal teams or specialists implement the change.",
			th: "รักษาความตรงของแบบระหว่างที่ทีมภายในหรือ specialist นำการเปลี่ยนแปลงไปใช้",
		},
		headline: {
			en: "Keep implementation from quietly rewriting the decision.",
			th: "ไม่ให้ implementation ค่อย ๆ เขียนการตัดสินใจเดิมขึ้นใหม่โดยไม่มีใครเห็น",
		},
		lede: {
			en: "SE Ocean holds design authority and acceptance logic while accountable client teams and specialists retain delivery responsibility.",
			th: "SE Ocean ถือ design authority และ acceptance logic ขณะที่ทีมลูกค้าและ specialist ที่มีชื่อรับผิดชอบยังถือ delivery responsibility",
		},
		decisionState: {
			en: "A coherent design exists, but implementation choices could distort its intent, accountability, or human requirements.",
			th: "มีแบบที่สอดคล้องแล้ว แต่การตัดสินใจระหว่าง implementation อาจทำให้เจตนา accountability หรือ human requirements ผิดเพี้ยน",
		},
		feltSituation: {
			en: "I am concerned that the approved design will be changed one practical decision at a time until its original intent is gone.",
			th: "ฉันกลัวว่าแบบที่อนุมัติจะถูกเปลี่ยนทีละนิดจากเหตุผลที่ดูทำได้จริง จนสุดท้ายไม่เหลือเจตนาเดิม",
		},
		commission: {
			en: "Independent design authority during delivery, with architecture reviews, a decision log, change control, acceptance decisions, and capability handover.",
			th: "ผู้ถือดุลยพินิจด้านแบบที่เป็นอิสระระหว่างการลงมือ พร้อมการทบทวนแบบ บันทึกการตัดสินใจ การควบคุมการเปลี่ยนแปลง การตรวจรับ และการส่งต่อความสามารถให้ทีม",
		},
		duration: { en: "Runs with the implementation programme", th: "ดำเนินไปพร้อม implementation programme" },
		price: { en: "15–20% of build budget, USD 5,000 minimum", th: "15–20% ของ build budget, ขั้นต่ำ THB 175,000" },
		participants: { en: "SE Ocean design authority, client delivery owners, and implementation specialists", th: "SE Ocean ในฐานะผู้ถืออำนาจด้านแบบ เจ้าของงานฝั่งลูกค้า และ specialist ที่ลงมือสร้าง" },
		for: {
			en: ["Multiple specialists or teams must interpret one design", "Governance, human, or decision requirements can be lost during build", "The client needs independent acceptance logic"],
			th: ["หลาย specialist หรือหลายทีมต้องตีความแบบเดียวกัน", "เงื่อนไข governance, human หรือ decision อาจหายไประหว่าง build", "ลูกค้าต้องการ acceptance logic ที่เป็นอิสระ"],
		},
		notFor: {
			en: ["Project management or outsourced operations", "A build with no coherent design", "A client without an accountable internal owner"],
			th: ["Project management หรือ outsourced operations", "งาน build ที่ยังไม่มีแบบสอดคล้อง", "ลูกค้าที่ไม่มี accountable internal owner"],
		},
		inputs: {
			en: ["Approved design and intent", "Named implementation and acceptance owners", "Delivery plan and milestones", "Known risks and change process"],
			th: ["แบบและเจตนาที่อนุมัติแล้ว", "Implementation และ acceptance owners ที่มีชื่อ", "Delivery plan และ milestones", "ความเสี่ยงและ change process ที่ตกลงกัน"],
		},
		deliverables: {
			en: ["Decision and change log", "Architecture reviews", "Scope and responsibility boundaries", "Acceptance reviews", "Exception and change-control decisions", "Capability handover"],
			th: ["Decision และ change log", "Architecture reviews", "Scope และ responsibility boundaries", "Acceptance reviews", "Exception และ change-control decisions", "Capability handover"],
		},
		boundaries: {
			en: ["SE Ocean is not the technical delivery owner", "Leadership responsibility stays with the client", "Change requests are explicit new decisions"],
			th: ["SE Ocean ไม่ใช่ technical delivery owner", "Leadership responsibility ยังอยู่กับลูกค้า", "Change request ต้องถูกมองเป็นการตัดสินใจใหม่อย่างชัดเจน"],
		},
		stoppingPoint: {
			en: "Stop when the implementation is accepted, the change logic is understood internally, and the client can govern future decisions without SE Ocean.",
			th: "หยุดเมื่อ implementation ผ่านการตรวจรับ logic ของการเปลี่ยนแปลงถูกถือภายใน และลูกค้ากำกับการตัดสินใจถัดไปได้โดยไม่ต้องพึ่ง SE Ocean",
		},
		nextDecision: {
			en: "Close, transfer capability, or use bounded advisory only when new consequential decisions emerge.",
			th: "ปิดงาน ส่งมอบ capability หรือใช้ advisory แบบมีขอบเขตเมื่อเกิด consequential decision ใหม่เท่านั้น",
		},
	},
	{
		slug: "strategic-decisions",
		level: "A",
		kind: "advisory",
		name: { en: "Strategic Decision Advisory", th: "Strategic Decision Advisory" },
		thaiName: "ที่ปรึกษาการตัดสินใจเชิงกลยุทธ์",
		short: {
			en: "Bounded senior judgment for a defined consequential decision.",
			th: "Senior judgment แบบมีขอบเขตสำหรับ consequential decision ที่นิยามได้ชัด",
		},
		headline: {
			en: "Use external judgment without surrendering leadership authority.",
			th: "ใช้ external judgment โดยไม่ยก leadership authority ออกไป",
		},
		lede: {
			en: "Strategic Decision Advisory supports a defined decision domain or recurring period of complexity. It is not coaching, reassurance, or unlimited access.",
			th: "Strategic Decision Advisory รองรับ decision domain ที่ชัดหรือช่วงความซับซ้อนที่เกิดซ้ำ ไม่ใช่ coaching, reassurance หรือ unlimited access",
		},
		decisionState: {
			en: "The decision is already defined and leaders need independent challenge, trade-off analysis, and bounded continuity.",
			th: "การตัดสินใจถูกนิยามแล้ว และผู้นำต้องการ independent challenge, trade-off analysis และ continuity แบบมีขอบเขต",
		},
		feltSituation: {
			en: "The decision remains mine, but I should not have to hold every layer of the complexity alone.",
			th: "การตัดสินใจนี้ยังเป็นความรับผิดชอบของฉัน แต่ฉันไม่ควรต้องถือความซับซ้อนทุกชั้นอยู่คนเดียว",
		},
		commission: {
			en: "Bounded external judgment around a defined consequential decision, with trade-offs, risks, decision records, review cadence, and an explicit exit point.",
			th: "ดุลยพินิจภายนอกแบบมีขอบเขตสำหรับการตัดสินใจสำคัญที่นิยามแล้ว พร้อมทางเลือกที่ต้องแลก ความเสี่ยง บันทึกการตัดสินใจ รอบทบทวน และจุดจบที่ชัด",
		},
		duration: { en: "Project advisory or 3-month minimum when continuity is required", th: "Project advisory หรือขั้นต่ำ 3 เดือนเมื่อจำเป็นต้องมี continuity" },
		price: { en: "USD 3,000–6,000 per month", th: "THB 100,000–200,000 ต่อเดือน" },
		participants: { en: "Decision owner and only the people necessary to hold the defined decision", th: "ผู้ถือการตัดสินใจและผู้เกี่ยวข้องเท่าที่จำเป็นต่อการตัดสินใจนั้น" },
		for: {
			en: ["A defined high-consequence decision", "Executive trade-offs crossing strategy, operations, people, or technology", "A bounded need for recurring external judgment"],
			th: ["High-consequence decision ที่นิยามได้ชัด", "Executive trade-off ที่ข้ามกลยุทธ์ งาน คน หรือเทคโนโลยี", "ความต้องการ external judgment แบบเกิดซ้ำและมีขอบเขต"],
		},
		notFor: {
			en: ["Vague founder support", "Unlimited access or outsourced decision authority", "A problem that still requires evidence-led diagnosis"],
			th: ["Founder support แบบคลุมเครือ", "Unlimited access หรือการยก decision authority ออกไป", "ปัญหาที่ยังต้องใช้ evidence-led diagnosis"],
		},
		inputs: {
			en: ["Defined decision domain", "Named decision owner", "Known constraints and trade-offs", "Review cadence and exit point"],
			th: ["Defined decision domain", "Decision owner ที่มีชื่อ", "ข้อจำกัดและ trade-off ที่รู้แล้ว", "Review cadence และ exit point"],
		},
		deliverables: {
			en: ["Decision reviews", "Decision memo with trade-offs and risks", "Priority and boundary tracking", "Bounded asynchronous advisory when agreed"],
			th: ["Decision reviews", "Decision memo พร้อม trade-off และความเสี่ยง", "การติดตาม priority และ boundary", "คำปรึกษา async ภายใต้ขอบเขตที่ตกลงกัน"],
		},
		boundaries: {
			en: ["The client owns the final decision", "The relationship is reviewed every 90 days", "Continuation must improve internal judgment rather than dependency"],
			th: ["ลูกค้าถือ final decision", "ทบทวนความจำเป็นของความสัมพันธ์ทุก 90 วัน", "Continuation ต้องเพิ่ม internal judgment ไม่ใช่ dependency"],
		},
		stoppingPoint: {
			en: "Stop when the decision domain closes, internal judgment is sufficient, or continuation no longer creates additional decision value.",
			th: "หยุดเมื่อ decision domain ปิด internal judgment เพียงพอ หรือ continuation ไม่สร้าง decision value เพิ่ม",
		},
		nextDecision: {
			en: "Close, renew for a newly defined decision domain, or move to diagnostic or architecture only when the work itself requires it.",
			th: "ปิด ต่ออายุด้วย decision domain ใหม่ หรือเข้าสู่ diagnostic/architecture เมื่อเนื้องานเรียกร้องเท่านั้น",
		},
	},
];

export const coreServicePathway = servicePathway.filter((service) => service.kind !== "advisory");

export function servicePath(slug: string, lang: ServiceLang) {
	const prefix = lang === "th" ? "/th" : "";
	return slug === "strategic-decisions" ? `${prefix}/advisory/strategic-decisions` : `${prefix}/services/${slug}`;
}

export function getService(slug: string | undefined) {
	return servicePathway.find((service) => service.slug === slug);
}
