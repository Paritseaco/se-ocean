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

export type ServiceOutput = {
	name: LocalizedText;
	form: LocalizedText;
	use: LocalizedText;
	value: LocalizedText;
};

export type ServiceDeliveryPackage = ServiceOutput & {
	compositionNote: LocalizedText;
};

export type ServiceDeliveryMode = {
	name: LocalizedText;
	description: LocalizedText;
	pricing: LocalizedText;
	includes: LocalizedList;
};

export type ServiceCapabilitySupport = {
	included: LocalizedText;
	separate: LocalizedText;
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
	clientOutcome: LocalizedText;
	deliveryPackage: ServiceDeliveryPackage;
	outputNote?: LocalizedText;
	for: LocalizedList;
	notFor: LocalizedList;
	inputs: LocalizedList;
	deliverables: LocalizedList;
	outputs: ServiceOutput[];
	deliveryModes?: ServiceDeliveryMode[];
	capabilityPath?: LocalizedText;
	capabilitySupport?: ServiceCapabilitySupport;
	evidenceValidity: LocalizedText;
	boundaries: LocalizedList;
	stoppingPoint: LocalizedText;
	nextDecision: LocalizedText;
	scopes?: ServiceScope[];
	specialistApplications?: LocalizedList;
};

export const publicPositioning = {
	identity: {
		en: "Independent Decision & Operating Systems Practice",
		th: "สำนักอิสระด้านการตัดสินใจและระบบการทำงานขององค์กร",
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
		name: { en: "Problem First Read", th: "อ่านปัญหาก่อนตัดสินใจ" },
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
		clientOutcome: {
			en: "You leave knowing what is observed, what is still a hypothesis, which evidence is missing, and what decision is responsible next.",
			th: "เมื่อจบงาน คุณจะแยกได้ว่าอะไรคือสิ่งที่เกิดขึ้นจริง อะไรยังเป็นเพียงสมมติฐาน หลักฐานใดยังขาด และควรตัดสินใจอะไรต่อ",
		},
		deliveryPackage: {
			name: { en: "Problem First Read Note", th: "บันทึกอ่านปัญหาฉบับเดียว" },
			form: { en: "One concise 3–5 page document composed around the live problem. It contains only the observations, hypotheses, evidence gaps, and decision guidance necessary for this case.", th: "เอกสาร 3–5 หน้าหนึ่งฉบับที่ประกอบขึ้นรอบปัญหาจริง โดยใส่เฉพาะสิ่งที่ผู้ถือการตัดสินใจจำเป็นต้องรู้ในเคสนั้น เช่น สิ่งที่สังเกต สมมติฐาน ช่องว่างของหลักฐาน และทิศทางการตัดสินใจ" },
			use: { en: "Use it to align the necessary people and choose whether to stop, handle the issue internally, refer it, or investigate further.", th: "ใช้ทบทวนกับผู้เกี่ยวข้องเท่าที่จำเป็น แล้วเลือกว่าจะหยุด จัดการต่อภายใน ส่งต่อ หรือตรวจให้ลึกขึ้น" },
			value: { en: "It turns one difficult situation into a bounded next decision without pretending the whole organization has been diagnosed.", th: "ช่วยเปลี่ยนสถานการณ์ที่ยังเรียกชื่อยากให้เป็นการตัดสินใจถัดไปที่มีขอบเขต โดยไม่อ้างว่าได้วินิจฉัยทั้งองค์กรแล้ว" },
			compositionNote: { en: "The note is one integrated deliverable. Its sections vary with the problem; the items below describe what it may need to contain, not a fixed file count.", th: "ส่งมอบเป็นบันทึกหนึ่งฉบับ เนื้อหาภายในเปลี่ยนตามปัญหา รายการด้านล่างคือองค์ประกอบที่อาจจำเป็น ไม่ใช่จำนวนไฟล์ตายตัว" },
		},
		evidenceValidity: { en: "The note reflects the information and evidence available at the time of the read. Material new evidence can change the hypotheses or next recommendation.", th: "บันทึกยึดข้อมูลและหลักฐานที่มีในช่วงที่อ่านปัญหา หากมีหลักฐานสำคัญเพิ่ม สมมติฐานหรือคำแนะนำถัดไปอาจเปลี่ยนได้" },
		outputNote: { en: "A 3–5 page Problem First Read Note delivered within three business days.", th: "บันทึกอ่านปัญหา 3–5 หน้า ส่งภายใน 3 วันทำการ" },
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
			th: ["สิ่งที่สังเกตได้", "การตัดสินใจที่กำลังเสี่ยง", "แรงตึงในระบบที่ควรตรวจ", "สมมติฐานของปัญหา", "หลักฐานที่สนับสนุนและขัดแย้ง", "สิ่งที่ยังไม่รู้และหลักฐานที่ยังขาด", "สิ่งที่ยังไม่ควรสรุป", "คำแนะนำให้หยุด จัดการต่อภายใน ส่งต่อ หรือตรวจลึก"],
		},
		outputs: [
			{
				name: { en: "Problem First Read Note", th: "บันทึกอ่านปัญหา" },
				form: { en: "A concise 3–5 page document separating observations, hypotheses, evidence, unknowns, and premature conclusions.", th: "เอกสาร 3–5 หน้า ที่แยกสิ่งที่เกิดขึ้นจริง สมมติฐาน หลักฐาน สิ่งที่ยังไม่รู้ และข้อสรุปที่ยังเร็วเกินไปออกจากกัน" },
				use: { en: "Use it to align the decision owner and necessary participants before changing people, tools, workflow, or structure.", th: "ใช้ทบทวนร่วมกับผู้มีอำนาจตัดสินใจและผู้เกี่ยวข้อง ก่อนเปลี่ยนคน ซื้อเครื่องมือ ปรับขั้นตอน หรือปรับโครงสร้าง" },
				value: { en: "It prevents a visible symptom from becoming the basis of an expensive intervention.", th: "ช่วยไม่ให้อาการที่เห็นเพียงส่วนเดียวกลายเป็นเหตุผลของการแก้ปัญหาที่มีต้นทุนสูง" },
			},
			{
				name: { en: "Evidence check plan", th: "รายการหลักฐานที่ควรตรวจต่อ" },
				form: { en: "A prioritized list of missing evidence and the questions each item needs to answer.", th: "รายการหลักฐานที่ยังขาด เรียงตามความสำคัญ พร้อมคำถามว่าหลักฐานแต่ละชิ้นต้องช่วยยืนยันหรือหักล้างอะไร" },
				use: { en: "Assign it internally, gather only what matters, or use it to scope a deeper diagnostic.", th: "มอบหมายให้ทีมเก็บข้อมูลต่อเอง ใช้ลดการขอข้อมูลที่ไม่จำเป็น หรือใช้กำหนดขอบเขตการตรวจระบบที่ลึกขึ้น" },
				value: { en: "It turns uncertainty into a finite investigation rather than an open-ended search.", th: "ช่วยเปลี่ยนความไม่แน่ใจให้เป็นเรื่องที่ตรวจต่อได้อย่างมีขอบเขต ไม่ใช่ค้นข้อมูลไปเรื่อย ๆ" },
			},
			{
				name: { en: "Next-decision recommendation", th: "ข้อเสนอสำหรับการตัดสินใจถัดไป" },
				form: { en: "A clear recommendation to stop, proceed internally, refer elsewhere, or investigate more deeply—with reasons and limits.", th: "ข้อเสนอให้หยุด จัดการต่อภายใน ส่งต่อผู้เชี่ยวชาญอื่น หรือตรวจให้ลึกขึ้น พร้อมเหตุผลและขอบเขตของคำแนะนำ" },
				use: { en: "Use it to decide the next commitment without assuming that more SE Ocean work is required.", th: "ใช้เลือกก้าวถัดไปโดยไม่ถูกบังคับว่าต้องจ้าง SE Ocean ต่อ" },
				value: { en: "It gives the leader a defensible next step while decision authority remains theirs.", th: "ช่วยให้ผู้นำมีเหตุผลรองรับก้าวถัดไป โดยอำนาจตัดสินใจยังอยู่กับผู้นำ" },
			},
		],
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
		name: { en: "System Diagnostic", th: "ตรวจระบบเพื่อระบุตำแหน่งของปัญหา" },
		thaiName: "ตรวจระบบเพื่อหาว่าปัญหาจริงอยู่ตรงไหน",
		short: {
			en: "Evidence-led investigation of the system producing a recurring or consequential problem.",
			th: "การตรวจหลักฐานและระบบที่กำลังสร้างปัญหาซ้ำหรือปัญหาที่มีผลสูง",
		},
		headline: {
			en: "Follow the work, decisions, authority, and exceptions until the real pattern becomes visible.",
			th: "ตามงาน การตัดสินใจ อำนาจ และข้อยกเว้น จนเห็นรูปแบบที่กำลังสร้างปัญหา",
		},
		lede: {
			en: "System Diagnostic moves beyond a first read. It examines real evidence, decision paths, handoffs, workarounds, and human load to produce an evidence-backed problem definition.",
			th: "งานนี้ลงลึกกว่าการอ่านปัญหาครั้งแรก โดยตรวจหลักฐานจริง เส้นทางการตัดสินใจ จุดส่งต่องาน วิธีแก้ขัดชั่วคราว และภาระที่คนกำลังแบก เพื่อให้นิยามปัญหามีหลักฐานรองรับ",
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
		price: { en: "USD 2,500–10,000", th: "75,000–350,000 บาท" },
		participants: { en: "2–4 relevant stakeholders for a focused scope; broader participation by evidence plan", th: "ผู้เกี่ยวข้อง 2–4 คนสำหรับการตรวจเฉพาะเรื่อง และเพิ่มตามแผนการเก็บหลักฐานเมื่อเป็นงานข้ามระบบ" },
		clientOutcome: {
			en: "You leave with a shared, evidence-backed explanation of where the problem sits, what is producing it, and which part of the system should—or should not—change.",
			th: "เมื่อจบงาน องค์กรจะมีคำอธิบายร่วมกันที่มีหลักฐานรองรับว่า ปัญหาอยู่ตรงไหน เกิดจากเงื่อนไขใด และส่วนใดของระบบควรเปลี่ยน รอ หรือไม่ควรถูกแตะ",
		},
		deliveryPackage: {
			name: { en: "System Diagnostic Report", th: "รายงานตรวจระบบสำหรับการตัดสินใจ" },
			form: { en: "One integrated report built around the problem examined. It combines only the maps, evidence, problem definition, tensions, and change boundary required to explain this system responsibly.", th: "รายงานหนึ่งชุดที่ประกอบขึ้นตามปัญหาที่ตรวจ โดยรวมเฉพาะแผนภาพ หลักฐาน นิยามปัญหา แรงตึง และขอบเขตการเปลี่ยนแปลงที่จำเป็นต่อการอธิบายระบบนี้อย่างรับผิดชอบ" },
			use: { en: "Use it as the shared decision basis for what to change, what to leave alone, what to investigate further, and what to hand to an internal team or specialist.", th: "ใช้เป็นฐานตัดสินใจร่วมกันว่าอะไรควรเปลี่ยน อะไรไม่ควรถูกแตะ อะไรต้องตรวจเพิ่ม และเรื่องใดควรมอบให้ทีมภายในหรือผู้เชี่ยวชาญ" },
			value: { en: "It replaces competing explanations with one traceable account of the system and the limits of what the evidence can establish.", th: "ช่วยเปลี่ยนคำอธิบายที่ขัดกันให้เป็นภาพระบบเดียวที่ตรวจย้อนกลับได้ พร้อมระบุขอบเขตว่าสิ่งใดยังสรุปไม่ได้" },
			compositionNote: { en: "Maps and analysis are components of one case-specific report, not a standard bundle of separate files. Their depth depends on the evidence plan and decision at risk.", th: "แผนภาพและบทวิเคราะห์เป็นองค์ประกอบในรายงานเดียว ไม่ใช่ชุดไฟล์มาตรฐาน ความลึกขึ้นอยู่กับแผนหลักฐานและการตัดสินใจที่กำลังเสี่ยง" },
		},
		evidenceValidity: { en: "The report represents the system during the period examined. Significant changes in people, authority, workflow, technology, or market conditions may require targeted revalidation.", th: "รายงานสะท้อนระบบในช่วงที่ตรวจ หากคน อำนาจ ขั้นตอน เทคโนโลยี หรือเงื่อนไขธุรกิจเปลี่ยนอย่างมีนัยสำคัญ อาจต้องตรวจยืนยันบางส่วนใหม่" },
		for: {
			en: ["Problems that survived previous fixes", "Conflicting explanations across teams", "A change decision that requires evidence across authority, workflow, information, people, or technology"],
			th: ["ปัญหาที่ยังอยู่หลังการแก้ครั้งก่อน", "หลายทีมอธิบายปัญหาคนละแบบ", "การตัดสินใจเปลี่ยนแปลงที่ต้องใช้หลักฐานข้ามอำนาจ ขั้นตอนการทำงาน ข้อมูล คน หรือเทคโนโลยี"],
		},
		notFor: {
			en: ["A request to blame one person or team", "A client unwilling to provide relevant evidence or access", "A pre-decided solution seeking a diagnostic label"],
			th: ["คำขอให้ระบุว่าคนหรือทีมใดผิด", "ผู้ว่าจ้างที่ไม่เปิดหลักฐานหรือการเข้าถึงที่จำเป็น", "ทางแก้ที่ตัดสินใจแล้วและต้องการเพียงชื่อวินิจฉัยมารองรับ"],
		},
		inputs: {
			en: ["Relevant documents and operating records", "Stakeholder interviews", "A real workflow or decision path", "Exceptions, workarounds, and prior interventions"],
			th: ["เอกสารและบันทึกการทำงานที่เกี่ยวข้อง", "การพูดคุยกับผู้เกี่ยวข้อง", "ขั้นตอนการทำงานหรือเส้นทางการตัดสินใจที่เกิดขึ้นจริง", "ข้อยกเว้น วิธีแก้ขัดชั่วคราว และสิ่งที่เคยลองแก้"],
		},
		deliverables: {
			en: ["Current System Map", "Problem and Decision Map", "Authority and Responsibility Gaps", "Workflow, handoff, and exception analysis", "Human-load and workaround patterns", "Evidence-backed problem definition", "Structural Tension Register", "What should change, wait, or remain untouched"],
			th: ["แผนภาพระบบปัจจุบัน", "แผนภาพปัญหาและการตัดสินใจ", "ช่องว่างด้านอำนาจและความรับผิดชอบ", "การวิเคราะห์ขั้นตอน จุดส่งต่องาน และข้อยกเว้น", "รูปแบบภาระของคนและวิธีแก้ขัด", "นิยามปัญหาที่มีหลักฐานรองรับ", "ทะเบียนแรงตึงเชิงโครงสร้าง", "สิ่งที่ควรเปลี่ยน รอ หรือยังไม่ควรถูกแตะ"],
		},
		outputs: [
			{
				name: { en: "Current system map", th: "แผนภาพระบบที่เกิดขึ้นจริง" },
				form: { en: "A visual account of how work, decisions, authority, information, handoffs, exceptions, and human load currently interact.", th: "แผนภาพที่ทำให้เห็นว่างาน การตัดสินใจ อำนาจ ข้อมูล จุดส่งต่องาน ข้อยกเว้น และภาระของคนเชื่อมโยงกันอย่างไรในความเป็นจริง" },
				use: { en: "Use it in leadership and cross-team discussions so people can examine one system instead of defending separate functional explanations.", th: "ใช้คุยระหว่างผู้นำและทีมที่เกี่ยวข้อง เพื่อให้ทุกฝ่ายมองระบบเดียวกัน แทนการปกป้องคำอธิบายของแต่ละฝ่าย" },
				value: { en: "It reveals where the formal process and the system people actually rely on have diverged.", th: "ช่วยให้เห็นจุดที่กระบวนการตามประกาศไม่ตรงกับระบบที่คนต้องพึ่งพาเพื่อให้งานเดินจริง" },
			},
			{
				name: { en: "Evidence-backed problem definition", th: "นิยามปัญหาที่มีหลักฐานรองรับ" },
				form: { en: "A written explanation of the problem, competing hypotheses, supporting and contradicting evidence, structural tensions, and remaining uncertainty.", th: "คำอธิบายปัญหาที่แสดงสมมติฐานที่เป็นไปได้ หลักฐานสนับสนุนและหักล้าง แรงตึงเชิงโครงสร้าง และสิ่งที่ยังไม่แน่ชัด" },
				use: { en: "Use it as the decision basis for what to change, what to investigate further, and what not to disturb.", th: "ใช้เป็นฐานตัดสินใจว่าอะไรควรเปลี่ยน อะไรควรตรวจเพิ่ม และอะไรไม่ควรถูกรบกวน" },
				value: { en: "It replaces competing opinions with a problem definition that can be challenged and checked.", th: "ช่วยเปลี่ยนความเห็นที่ขัดกันให้เป็นนิยามปัญหาที่ตรวจสอบ โต้แย้ง และทบทวนได้" },
			},
			{
				name: { en: "Change boundary and action brief", th: "ขอบเขตการเปลี่ยนแปลงและข้อสรุปสำหรับลงมือ" },
				form: { en: "A concise brief stating what should change, wait, remain untouched, or be handed to a specialist, including the reasons.", th: "เอกสารสรุปว่าส่วนใดควรเปลี่ยน รอ คงไว้ หรือส่งต่อให้ผู้เชี่ยวชาญ พร้อมเหตุผลที่ตรวจย้อนกลับได้" },
				use: { en: "Use it to brief an internal team, commission specialist work, or decide whether system design is necessary.", th: "ใช้มอบหมายทีมภายใน ตั้งโจทย์ให้ผู้เชี่ยวชาญ หรือพิจารณาว่าจำเป็นต้องออกแบบระบบใหม่หรือไม่" },
				value: { en: "It keeps the organization from solving beyond the evidence or widening the project unnecessarily.", th: "ช่วยไม่ให้องค์กรแก้เกินหลักฐานหรือขยายโครงการเกินความจำเป็น" },
			},
		],
		boundaries: {
			en: ["Diagnosis does not guarantee one root cause", "Recommendations distinguish evidence from interpretation", "Architecture begins only when the problem definition is credible"],
			th: ["การตรวจระบบไม่รับประกันว่าจะมีต้นเหตุเดียว", "คำแนะนำต้องแยกหลักฐานออกจากการตีความ", "งานออกแบบเริ่มเมื่อนิยามปัญหาน่าเชื่อถือพอเท่านั้น"],
		},
		stoppingPoint: {
			en: "Stop when the organization can name the problem, its uncertainty, and the responsible next decision without requiring more external interpretation.",
			th: "หยุดเมื่อองค์กรตั้งชื่อปัญหา ความไม่แน่ชัด และการตัดสินใจถัดไปได้โดยไม่ต้องพึ่งการตีความภายนอกเพิ่ม",
		},
		nextDecision: {
			en: "Stop, act internally, design a bounded change, or commission specialist work with a clearer brief.",
			th: "หยุด ลงมือภายใน ออกแบบการเปลี่ยนแปลงที่มีขอบเขต หรือส่งโจทย์ที่ชัดขึ้นให้ผู้เชี่ยวชาญ",
		},
		scopes: [
			{
				name: { en: "Focused Diagnostic", th: "ตรวจระบบเฉพาะเรื่อง" },
				duration: { en: "5–7 business days", th: "5–7 วันทำการ" },
				price: { en: "USD 2,500–5,000", th: "75,000–150,000 บาท" },
				description: { en: "One difficult problem or decision path, examined with 2–4 relevant stakeholders.", th: "ตรวจปัญหายากหรือเส้นทางการตัดสินใจหนึ่งเรื่องร่วมกับผู้เกี่ยวข้อง 2–4 คน" },
				participants: { en: "2–4 stakeholders", th: "ผู้เกี่ยวข้อง 2–4 คน" },
			},
			{
				name: { en: "Cross-System Diagnostic", th: "ตรวจระบบข้ามหลายฝ่าย" },
				duration: { en: "2–4 weeks", th: "2–4 สัปดาห์" },
				price: { en: "USD 5,000–10,000", th: "175,000–350,000 บาท" },
				description: { en: "A problem spanning multiple teams, functions, authority layers, or operating systems.", th: "ปัญหาที่ข้ามหลายทีม หลายหน้าที่ หลายชั้นอำนาจ หรือหลายระบบการทำงาน" },
			},
		],
		specialistApplications: {
			en: ["Delegation and decision rights", "Workflow and handoffs", "Performance and information flow", "AI and human accountability", "Search and discovery decisions", "Governance and escalation"],
			th: ["การมอบหมายและสิทธิ์ตัดสินใจ", "ขั้นตอนและจุดส่งต่องาน", "ผลการทำงานและการไหลของข้อมูล", "AI และความรับผิดชอบของมนุษย์", "การค้นหาและการพบข้อมูล", "การกำกับดูแลและการยกระดับปัญหา"],
		},
	},
	{
		slug: "system-architecture",
		level: "03",
		kind: "core",
		name: { en: "System Architecture", th: "ออกแบบระบบที่ต้องเปลี่ยน" },
		thaiName: "ออกแบบระบบที่ต้องเปลี่ยน",
		short: {
			en: "Decision-ready or implementation-ready design for the change that credible evidence supports.",
			th: "แบบสำหรับตัดสินใจหรือพร้อมให้ทีมอื่นนำไปใช้ สำหรับการเปลี่ยนแปลงที่มีหลักฐานน่าเชื่อถือรองรับ",
		},
		headline: {
			en: "Design only the change the evidence justifies.",
			th: "ออกแบบเฉพาะสิ่งที่หลักฐานรองรับว่าควรเปลี่ยน",
		},
		lede: {
			en: "System Architecture translates a credible problem definition into a coherent system design. It may stop when leaders can decide, or extend to ownership, sequence, and acceptance conditions for implementation.",
			th: "งานนี้แปลงนิยามปัญหาที่มีหลักฐานรองรับให้เป็นแบบระบบที่สอดคล้องกัน งานอาจจบเมื่อผู้นำมีข้อมูลพอตัดสินใจ หรือขยายถึงผู้รับผิดชอบ ลำดับลงมือ และเงื่อนไขตรวจรับสำหรับการนำไปใช้",
		},
		decisionState: {
			en: "The organization understands the problem well enough to design a coherent intervention.",
			th: "องค์กรเข้าใจปัญหามากพอจะออกแบบการเปลี่ยนแปลงที่สอดคล้องทั้งระบบ",
		},
		feltSituation: {
			en: "We know what is not working, but every fix to one part seems to damage another.",
			th: "เรารู้แล้วว่าอะไรไม่ทำงาน แต่ทุกครั้งที่แก้ส่วนหนึ่ง อีกส่วนกลับเสียตามไปด้วย",
		},
		commission: {
			en: "The concrete design of the justified system change: decision rights, roles, workflow, ownership, escalation, and—when commissioned to implementation-ready depth—requirements and acceptance criteria.",
			th: "แบบที่จับต้องได้ของการเปลี่ยนระบบซึ่งหลักฐานรองรับ ครอบคลุมอำนาจตัดสินใจ บทบาท ขั้นตอนการทำงาน เจ้าของข้อมูล และการยกระดับปัญหา หากว่าจ้างถึงระดับพร้อมนำไปใช้ จึงเพิ่มข้อกำหนดและเกณฑ์ตรวจรับงาน",
		},
		duration: { en: "4–8 weeks", th: "4–8 สัปดาห์" },
		price: { en: "USD 10,000–25,000", th: "350,000–875,000 บาท" },
		participants: { en: "Decision owner, internal sponsor, and relevant system owners", th: "ผู้ถือการตัดสินใจ ผู้สนับสนุนภายใน และเจ้าของระบบที่เกี่ยวข้อง" },
		clientOutcome: {
			en: "You leave with enough design to approve, defer, or reject the change—or, when implementation readiness is commissioned, a package internal teams and specialists can carry forward without inventing its logic as they go.",
			th: "เมื่อจบงาน ผู้นำจะมีแบบและเหตุผลพอจะอนุมัติ ชะลอ หรือไม่เดินหน้าการเปลี่ยนแปลง หรือหากว่าจ้างถึงระดับพร้อมนำไปใช้ ทีมภายในและผู้เชี่ยวชาญจะมีชุดแบบที่นำไปต่อได้โดยไม่ต้องคิดเหตุผลขึ้นใหม่ระหว่างทาง",
		},
		deliveryPackage: {
			name: { en: "System design and decision package", th: "แบบระบบและข้อกำหนดสำหรับก้าวถัดไป" },
			form: { en: "One coherent design package composed for the decision the client needs to make. It can stop at a decision-ready design or extend to implementation-ready requirements, owners, sequence, and acceptance criteria.", th: "ชุดแบบหนึ่งชุดที่ประกอบตามการตัดสินใจของลูกค้า งานอาจจบที่แบบสำหรับพิจารณาว่าจะเปลี่ยนหรือไม่ หรือขยายถึงข้อกำหนด ผู้รับผิดชอบ ลำดับลงมือ และเกณฑ์ตรวจรับที่ทีมอื่นนำไปทำต่อได้" },
			use: { en: "Use it to approve, defer, or reject the change; or, when implementation readiness is commissioned, to brief internal teams and specialists and inspect what they deliver.", th: "ใช้อนุมัติ ชะลอ หรือไม่เดินหน้าการเปลี่ยนแปลง หรือหากว่าจ้างถึงระดับพร้อมนำไปใช้ ให้นำไปตั้งโจทย์ทีมภายในหรือผู้เชี่ยวชาญและใช้ตรวจรับงาน" },
			value: { en: "It keeps the decision logic, operating design, and implementation conditions connected, while leaving the client free to stop before implementation.", th: "ช่วยให้เหตุผลของการตัดสินใจ แบบการทำงาน และเงื่อนไขการลงมือเชื่อมกัน โดยลูกค้ายังเลือกหยุดก่อนนำไปใช้ได้" },
			compositionNote: { en: "The package contains only the design components required by the agreed stopping point. It is not a fixed catalogue of diagrams or templates.", th: "องค์ประกอบภายในขึ้นอยู่กับจุดจบที่ตกลงกัน ไม่ใช่รายการแผนภาพหรือไฟล์แบบตายตัว" },
		},
		evidenceValidity: { en: "The design is grounded in the evidence and operating conditions agreed at delivery. If implementation is delayed or the organization materially changes, some diagnosis or design decisions may need revalidation before use.", th: "แบบยึดหลักฐานและสภาพการทำงานที่ตกลงกันในช่วงส่งมอบ หากนำไปใช้ช้ากว่าที่วางไว้ หรือองค์กรเปลี่ยนอย่างมีนัยสำคัญ อาจต้องย้อนกลับไปตรวจยืนยันบางส่วนก่อนใช้แบบ" },
		deliveryModes: [
			{
				name: { en: "Decision-ready design", th: "แบบสำหรับตัดสินใจว่าจะเดินหน้าหรือไม่" },
				description: { en: "For leaders who need to compare the proposed change, consequences, dependencies, and conditions before committing to implementation.", th: "สำหรับผู้บริหารที่ต้องการเห็นแบบ ผลที่ตามมา สิ่งที่พึ่งพากัน และเงื่อนไขสำคัญ ก่อนตัดสินใจว่าจะเปลี่ยนจริงหรือไม่" },
				pricing: { en: "Priced as a distinct stopping point in the proposal, within the published architecture range.", th: "คิดราคาแยกตามจุดจบนี้ในข้อเสนอ โดยอยู่ภายในช่วงราคางานออกแบบระบบที่ประกาศไว้" },
				includes: { en: ["Target design and decision logic", "Consequences, dependencies, and unresolved choices", "Conditions that must be true before implementation"], th: ["แบบเป้าหมายและเหตุผลของการออกแบบ", "ผลที่ตามมา สิ่งที่พึ่งพากัน และเรื่องที่ยังต้องตัดสินใจ", "เงื่อนไขที่ต้องพร้อมก่อนเริ่มนำไปใช้"] },
			},
			{
				name: { en: "Implementation-ready design", th: "แบบพร้อมให้ทีมอื่นนำไปต่อ" },
				description: { en: "For an approved change that internal teams or specialists must be able to sequence, own, build, and accept without recreating the design logic.", th: "สำหรับการเปลี่ยนแปลงที่ได้รับอนุมัติแล้ว และต้องให้ทีมภายในหรือผู้เชี่ยวชาญจัดลำดับ รับผิดชอบ ลงมือ และตรวจรับได้โดยไม่ต้องคิดเหตุผลของแบบขึ้นใหม่" },
				pricing: { en: "Priced separately for the deeper implementation-ready scope in the proposal, within the published architecture range.", th: "คิดราคาแยกสำหรับขอบเขตที่ลึกถึงระดับพร้อมนำไปใช้ โดยอยู่ภายในช่วงราคางานออกแบบระบบที่ประกาศไว้" },
				includes: { en: ["Implementation sequence and dependencies", "Named responsibility and required team understanding", "Acceptance criteria, review points, and escalation conditions"], th: ["ลำดับลงมือและสิ่งที่พึ่งพากัน", "ผู้รับผิดชอบและสิ่งที่ทีมต้องเข้าใจก่อนเริ่ม", "เกณฑ์ตรวจรับ จุดทบทวน และเงื่อนไขยกระดับปัญหา"] },
			},
		],
		capabilityPath: {
			en: "Every architecture engagement includes a bounded handover of the design logic. If the responsible internal team does not yet have the knowledge or capacity to carry the design safely, implementation should pause and a separate capability-readiness engagement must be scoped before work proceeds.",
			th: "ทุกงานมีการส่งต่อเหตุผลของแบบในระดับที่จำเป็น หากทีมภายในยังไม่มีความรู้หรือขีดความสามารถพอจะนำแบบไปใช้อย่างปลอดภัย ต้องหยุดก่อนลงมือและกำหนดขอบเขตงานเตรียมความพร้อมของทีมแยกต่างหาก",
		},
		capabilitySupport: {
			included: {
				en: "The accountable owner receives the design logic, boundaries, decision conditions, and acceptance criteria needed to understand what must be preserved.",
				th: "รวมการส่งต่อให้เจ้าของงานเข้าใจเหตุผลของแบบ ขอบเขต เงื่อนไขการตัดสินใจ และเกณฑ์ตรวจรับที่ต้องรักษา",
			},
			separate: {
				en: "If the delivery team cannot yet apply, review, or escalate the design safely, practical training and capability building with that team is scoped and priced as separate work.",
				th: "หากทีมที่จะลงมือยังใช้แบบ ทบทวนงาน หรือยกระดับปัญหาได้ไม่ปลอดภัย การฝึกกับทีมจริงและการเตรียมความพร้อมจะถูกกำหนดขอบเขตและราคาเป็นงานแยก",
			},
		},
		for: {
			en: ["A credible diagnosis or equivalent internal evidence already exists", "The change crosses roles, workflow, authority, information, or technology", "Leaders need a decision-ready design, or accountable builders need an implementation-ready design"],
			th: ["มีผลการตรวจระบบที่น่าเชื่อถือหรือหลักฐานภายในระดับเทียบเท่าแล้ว", "การเปลี่ยนแปลงข้ามบทบาท ขั้นตอนการทำงาน อำนาจ ข้อมูล หรือเทคโนโลยี", "ผู้นำต้องการแบบเพื่อใช้ตัดสินใจ หรือทีมที่รับผิดชอบต้องการแบบพร้อมนำไปใช้"],
		},
		notFor: {
			en: ["A problem that is still disputed or weakly evidenced", "Generic best practices or SOP writing", "A request for SE Ocean to become the delivery owner"],
			th: ["ปัญหาที่ยังขัดแย้งกันหรือมีหลักฐานอ่อน", "การขอแนวปฏิบัติทั่วไปหรือคู่มือขั้นตอนมาตรฐาน", "คำขอให้ SE Ocean รับผิดชอบการสร้างและส่งมอบแทน"],
		},
		inputs: {
			en: ["Credible problem definition", "Decision owner and internal sponsor", "Implementation constraints", "Systems, roles, and information affected"],
			th: ["นิยามปัญหาที่มีหลักฐานน่าเชื่อถือ", "ผู้ถือการตัดสินใจและผู้สนับสนุนภายใน", "ข้อจำกัดของการนำไปใช้", "ระบบ บทบาท และข้อมูลที่จะได้รับผลกระทบ"],
		},
		deliverables: {
			en: ["Decision rights and authority model", "Roles and responsibility design", "Workflow, handoff, and escalation architecture", "Information and metric ownership", "Human-AI responsibility boundaries when relevant", "Target operating model", "Implementation requirements", "Acceptance criteria and sequence"],
			th: ["แบบอำนาจและสิทธิ์ตัดสินใจ", "แบบบทบาทและความรับผิดชอบ", "แบบขั้นตอน จุดส่งต่องาน และการยกระดับปัญหา", "เจ้าของข้อมูลและตัวชี้วัด", "ขอบเขตความรับผิดชอบระหว่างมนุษย์กับ AI เมื่อเกี่ยวข้อง", "แบบระบบการทำงานเป้าหมาย", "ข้อกำหนดสำหรับการนำไปสร้าง", "เกณฑ์ตรวจรับและลำดับการนำไปใช้"],
		},
		outputs: [
			{
				name: { en: "Target system design", th: "แบบระบบการทำงานเป้าหมาย" },
				form: { en: "A connected design of decision rights, roles, workflow, handoffs, escalation, information ownership, and human–AI boundaries where relevant.", th: "แบบที่เชื่อมอำนาจตัดสินใจ บทบาท ขั้นตอน จุดส่งต่องาน การยกระดับปัญหา เจ้าของข้อมูล และขอบเขตระหว่างมนุษย์กับ AI เมื่อเกี่ยวข้อง" },
				use: { en: "Use it as the shared reference for leaders, internal owners, and specialists before anyone changes process, tools, or structure.", th: "ใช้เป็นแบบอ้างอิงร่วมของผู้นำ เจ้าของงานภายใน และผู้เชี่ยวชาญ ก่อนปรับขั้นตอน เครื่องมือ หรือโครงสร้าง" },
				value: { en: "It shows how the parts must work together, so one local fix does not damage another part of the system.", th: "ช่วยให้เห็นว่าส่วนต่าง ๆ ต้องทำงานร่วมกันอย่างไร เพื่อไม่ให้การแก้จุดหนึ่งสร้างปัญหาใหม่อีกจุด" },
			},
			{
				name: { en: "Implementation requirements and sequence", th: "ข้อกำหนดและลำดับการนำไปใช้" },
				form: { en: "A practical sequence of changes, dependencies, ownership, constraints, and decisions that must be resolved before each stage begins.", th: "ลำดับการเปลี่ยนแปลง ความเชื่อมโยง เจ้าของงาน ข้อจำกัด และการตัดสินใจที่ต้องปิดก่อนเริ่มแต่ละช่วง" },
				use: { en: "Use it to plan internal work, request proposals, compare specialist approaches, and prevent premature build decisions.", th: "ใช้วางแผนงานภายใน ขอข้อเสนอ เปรียบเทียบแนวทางของผู้เชี่ยวชาญ และป้องกันการรีบสร้างก่อนเงื่อนไขพร้อม" },
				value: { en: "It translates strategy into work that can be assigned, sequenced, and governed.", th: "ช่วยแปลงแนวคิดให้เป็นงานที่มอบหมาย จัดลำดับ และกำกับได้จริง" },
			},
			{
				name: { en: "Acceptance criteria and specialist brief", th: "เกณฑ์ตรวจรับและโจทย์สำหรับผู้เชี่ยวชาญ" },
				form: { en: "A brief stating what must be preserved, what successful delivery looks like, what evidence is required, and who accepts the work.", th: "เอกสารที่ระบุว่าสิ่งใดต้องถูกรักษา ผลงานที่ผ่านควรมีลักษณะอย่างไร ต้องใช้หลักฐานใด และใครเป็นผู้ตรวจรับ" },
				use: { en: "Attach it to internal work orders or specialist scopes and use it at review and acceptance points.", th: "แนบกับคำสั่งงานภายในหรือขอบเขตงานของผู้เชี่ยวชาญ แล้วใช้ทบทวนและตรวจรับแต่ละช่วง" },
				value: { en: "It reduces the risk that technically complete delivery solves a different problem from the one the organization intended to address.", th: "ช่วยลดความเสี่ยงที่งานจะเสร็จทางเทคนิค แต่กลับแก้คนละปัญหากับที่องค์กรตั้งใจ" },
			},
		],
		boundaries: {
			en: ["The client retains executive authority", "Specialists retain technical responsibility", "Design does not silently include implementation delivery"],
			th: ["ลูกค้ายังถืออำนาจตัดสินใจระดับบริหาร", "ผู้เชี่ยวชาญยังรับผิดชอบงานทางเทคนิค", "งานออกแบบไม่รวมการสร้างและนำไปใช้ หากไม่ได้ระบุไว้ในขอบเขต"],
		},
		stoppingPoint: {
			en: "Stop at the commissioned point: when leaders can decide whether to proceed, or when accountable implementers can carry the design forward with clear requirements, boundaries, and acceptance criteria.",
			th: "หยุดตามจุดที่ว่าจ้าง เมื่อผู้นำตัดสินใจได้ว่าจะเดินหน้าหรือไม่ หรือเมื่อผู้รับผิดชอบการนำไปใช้สามารถนำแบบไปต่อได้ด้วยข้อกำหนด ขอบเขต และเกณฑ์ตรวจรับที่ชัดเจน",
		},
		nextDecision: {
			en: "Implement internally, commission specialists, or add stewardship where design drift would create material risk.",
			th: "นำไปใช้ภายใน จ้างผู้เชี่ยวชาญ หรือเพิ่มงานกำกับแบบเมื่อการหลุดจากเจตนาเดิมสร้างความเสี่ยงสูง",
		},
		specialistApplications: {
			en: ["Operating model and workflow architecture", "Human-AI workflow and adoption architecture", "AI transformation readiness and operating-system design", "Search and discovery architecture", "Decision rights and governance", "Performance and KPI systems"],
			th: ["แบบระบบการทำงานและขั้นตอน", "แบบการนำ AI มาใช้และการทำงานร่วมกันระหว่างมนุษย์กับ AI", "ความพร้อมและแบบระบบองค์กรก่อนเปลี่ยนด้วย AI ในวงกว้าง", "โครงสร้างการค้นหาและการพบข้อมูล", "สิทธิ์ตัดสินใจและการกำกับดูแล", "ระบบวัดผลและตัวชี้วัด"],
		},
	},
	{
		slug: "implementation-stewardship",
		level: "04",
		kind: "stewardship",
		name: { en: "Implementation Stewardship", th: "กำกับการนำแบบไปใช้จริง" },
		thaiName: "กำกับให้การเปลี่ยนแปลงไม่หลุดจากแบบ",
		short: {
			en: "Protect design integrity while internal teams or specialists implement the change.",
			th: "รักษาเจตนาและความสอดคล้องของแบบระหว่างที่ทีมภายในหรือผู้เชี่ยวชาญนำการเปลี่ยนแปลงไปใช้",
		},
		headline: {
			en: "Keep implementation from quietly rewriting the decision.",
			th: "ไม่ให้การตัดสินใจเล็ก ๆ ระหว่างลงมือ ค่อย ๆ เปลี่ยนเจตนาของแบบโดยไม่มีใครเห็น",
		},
		lede: {
			en: "SE Ocean holds design authority and acceptance logic while accountable client teams and specialists retain delivery responsibility.",
			th: "SE Ocean รับผิดชอบดุลยพินิจด้านแบบและหลักเกณฑ์การตรวจรับ ขณะที่ทีมลูกค้าและผู้เชี่ยวชาญยังรับผิดชอบการสร้างและส่งมอบงาน",
		},
		decisionState: {
			en: "A coherent design exists, but implementation choices could distort its intent, accountability, or human requirements.",
			th: "มีแบบที่สอดคล้องแล้ว แต่การตัดสินใจระหว่างลงมืออาจทำให้เจตนา ความรับผิดชอบ หรือเงื่อนไขที่เกี่ยวกับมนุษย์ผิดเพี้ยน",
		},
		feltSituation: {
			en: "I am concerned that the approved design will be changed one practical decision at a time until its original intent is gone.",
			th: "ฉันกลัวว่าแบบที่อนุมัติจะถูกเปลี่ยนทีละนิดจากเหตุผลที่ดูทำได้จริง จนสุดท้ายไม่เหลือเจตนาเดิม",
		},
		commission: {
			en: "Independent design authority during delivery, with architecture reviews, a decision log, change control, acceptance decisions, and capability handover.",
			th: "ผู้ถือดุลยพินิจด้านแบบที่เป็นอิสระระหว่างการลงมือ พร้อมการทบทวนแบบ บันทึกการตัดสินใจ การควบคุมการเปลี่ยนแปลง การตรวจรับ และการส่งต่อความสามารถให้ทีม",
		},
		duration: { en: "Runs with the implementation programme", th: "ดำเนินไปพร้อมช่วงสร้างและนำระบบไปใช้" },
		price: { en: "15–20% of build budget, USD 5,000 minimum", th: "15–20% ของงบสร้างระบบ ขั้นต่ำ 175,000 บาท" },
		participants: { en: "SE Ocean design authority, client delivery owners, and implementation specialists", th: "SE Ocean ในฐานะผู้ดูแลความตรงของแบบ เจ้าของงานฝั่งลูกค้า และผู้เชี่ยวชาญที่ลงมือสร้าง" },
		clientOutcome: {
			en: "You leave with an implementation that has been reviewed against the agreed intent, a record of consequential changes, and an internal team able to govern the system after SE Ocean exits.",
			th: "เมื่อจบงาน องค์กรจะได้งานที่ผ่านการตรวจเทียบกับเจตนาของแบบ มีบันทึกการเปลี่ยนแปลงสำคัญ และมีทีมภายในที่กำกับระบบต่อได้หลัง SE Ocean ออกจากงาน",
		},
		deliveryPackage: {
			name: { en: "Implementation stewardship record", th: "บันทึกกำกับแบบและการส่งต่อระบบ" },
			form: { en: "One living record maintained through implementation, bringing together design reviews, consequential changes, acceptance decisions, unresolved risks, and the final handover.", th: "บันทึกต่อเนื่องหนึ่งชุดตลอดช่วงนำไปใช้ ซึ่งรวมผลทบทวนแบบ การเปลี่ยนแปลงสำคัญ การตัดสินใจตรวจรับ ความเสี่ยงที่ยังเปิดอยู่ และการส่งต่อเมื่อปิดงาน" },
			use: { en: "Use it at review and escalation points during delivery, then as the internal reference for governing the system after SE Ocean exits.", th: "ใช้ในจุดทบทวนและยกระดับปัญหาระหว่างส่งมอบ แล้วใช้เป็นหลักอ้างอิงของทีมภายในหลัง SE Ocean ออกจากงาน" },
			value: { en: "It makes implementation trade-offs explicit and preserves why the system was designed this way without turning SE Ocean into the delivery owner.", th: "ช่วยให้การตัดสินใจแลกเปลี่ยนระหว่างลงมือถูกบันทึกอย่างเปิดเผย และรักษาเหตุผลของแบบโดยไม่เปลี่ยน SE Ocean ให้เป็นผู้รับผิดชอบงานสร้าง" },
			compositionNote: { en: "The record evolves with the implementation. Its sections follow the actual milestones, exceptions, and acceptance decisions rather than a fixed document list.", th: "บันทึกจะเติบโตตามงานจริง เนื้อหาขึ้นอยู่กับช่วงส่งมอบ ข้อยกเว้น และการตรวจรับ ไม่ใช่รายการเอกสารตายตัว" },
		},
		evidenceValidity: { en: "The record remains current through the agreed implementation period. Material changes after handover require a new bounded review rather than treating the closed record as permanent approval.", th: "บันทึกมีความเป็นปัจจุบันถึงช่วงนำไปใช้ที่ตกลงกัน การเปลี่ยนแปลงสำคัญหลังส่งต่อควรถูกทบทวนในขอบเขตใหม่ ไม่ควรใช้บันทึกที่ปิดแล้วเป็นการอนุมัติถาวร" },
		for: {
			en: ["Multiple specialists or teams must interpret one design", "Governance, human, or decision requirements can be lost during build", "The client needs independent acceptance logic"],
			th: ["ผู้เชี่ยวชาญหรือหลายทีมต้องตีความแบบเดียวกัน", "เงื่อนไขด้านการกำกับดูแล มนุษย์ หรือการตัดสินใจอาจหายไประหว่างสร้าง", "ลูกค้าต้องการหลักเกณฑ์ตรวจรับที่เป็นอิสระ"],
		},
		notFor: {
			en: ["Project management or outsourced operations", "A build with no coherent design", "A client without an accountable internal owner"],
			th: ["การบริหารโครงการหรือรับงานปฏิบัติการแทนองค์กร", "งานสร้างที่ยังไม่มีแบบสอดคล้อง", "ลูกค้าที่ไม่มีเจ้าของงานภายในซึ่งรับผิดชอบชัดเจน"],
		},
		inputs: {
			en: ["Approved design and intent", "Named implementation and acceptance owners", "Delivery plan and milestones", "Known risks and change process"],
			th: ["แบบและเจตนาที่อนุมัติแล้ว", "ผู้รับผิดชอบการนำไปใช้และตรวจรับที่มีชื่อชัดเจน", "แผนส่งมอบและช่วงตรวจงาน", "ความเสี่ยงและกระบวนการเปลี่ยนแปลงที่ตกลงกัน"],
		},
		deliverables: {
			en: ["Decision and change log", "Architecture reviews", "Scope and responsibility boundaries", "Acceptance reviews", "Exception and change-control decisions", "Capability handover"],
			th: ["บันทึกการตัดสินใจและการเปลี่ยนแปลง", "การทบทวนแบบระบบ", "ขอบเขตงานและความรับผิดชอบ", "การทบทวนเพื่อตรวจรับ", "การตัดสินใจเรื่องข้อยกเว้นและการเปลี่ยนแบบ", "การส่งต่อความสามารถให้ทีมภายใน"],
		},
		outputs: [
			{
				name: { en: "Decision and change record", th: "บันทึกการตัดสินใจและการเปลี่ยนแปลง" },
				form: { en: "A living record of consequential implementation decisions, requested changes, reasons, owners, and effects on the approved design.", th: "บันทึกต่อเนื่องของการตัดสินใจสำคัญ คำขอเปลี่ยน เหตุผล ผู้รับผิดชอบ และผลกระทบต่อแบบที่อนุมัติ" },
				use: { en: "Use it at project reviews and escalation points so changes are decided explicitly rather than absorbed silently by delivery teams.", th: "ใช้ในช่วงทบทวนงานและยกระดับปัญหา เพื่อให้ทุกการเปลี่ยนสำคัญถูกตัดสินใจอย่างเปิดเผย ไม่ถูกกลืนหายไปในงานประจำของทีมสร้าง" },
				value: { en: "It preserves why the system was designed this way and who accepted each trade-off.", th: "ช่วยรักษาเหตุผลของแบบและทำให้รู้ว่าใครยอมรับผลที่ต้องแลกจากการเปลี่ยนแต่ละครั้ง" },
			},
			{
				name: { en: "Design and acceptance reviews", th: "ผลทบทวนแบบและการตรวจรับ" },
				form: { en: "Documented reviews of milestones, exceptions, evidence, unresolved risks, and whether delivery meets the agreed acceptance criteria.", th: "ผลทบทวนแต่ละช่วงส่งมอบ ข้อยกเว้น หลักฐาน ความเสี่ยงที่ยังค้าง และข้อสรุปว่างานผ่านเกณฑ์ที่ตกลงกันหรือไม่" },
				use: { en: "Use it to accept, reject, correct, or consciously revise delivery before moving to the next stage.", th: "ใช้ตัดสินใจรับงาน ขอแก้ ปฏิเสธ หรือปรับแบบอย่างมีเหตุผลก่อนเดินไปช่วงถัดไป" },
				value: { en: "It stops schedule pressure or technical convenience from quietly becoming the new design authority.", th: "ช่วยไม่ให้แรงกดดันเรื่องเวลา หรือความสะดวกทางเทคนิค กลายเป็นผู้กำหนดแบบแทนองค์กรโดยไม่รู้ตัว" },
			},
			{
				name: { en: "Governance handover", th: "ชุดส่งต่อการกำกับระบบ" },
				form: { en: "A final handover of design logic, open risks, decision rules, ownership, and the review practices the internal team must continue.", th: "ชุดส่งต่อที่สรุปเหตุผลของแบบ ความเสี่ยงที่ยังเปิดอยู่ กติกาการตัดสินใจ เจ้าของความรับผิดชอบ และวิธีทบทวนที่ทีมต้องทำต่อ" },
				use: { en: "Use it as the internal operating reference after SE Ocean exits.", th: "ใช้เป็นหลักอ้างอิงของทีมภายในหลัง SE Ocean ปิดงาน" },
				value: { en: "It reduces dependency on SE Ocean and keeps future decisions connected to the system's intent.", th: "ช่วยลดการพึ่ง SE Ocean และทำให้การตัดสินใจในอนาคตยังเชื่อมกับเจตนาของระบบ" },
			},
		],
		boundaries: {
			en: ["SE Ocean is not the technical delivery owner", "Leadership responsibility stays with the client", "Change requests are explicit new decisions"],
			th: ["SE Ocean ไม่ใช่ผู้รับผิดชอบการส่งมอบทางเทคนิค", "ความรับผิดชอบของผู้นำยังอยู่กับลูกค้า", "คำขอเปลี่ยนงานต้องถูกพิจารณาเป็นการตัดสินใจใหม่อย่างชัดเจน"],
		},
		stoppingPoint: {
			en: "Stop when the implementation is accepted, the change logic is understood internally, and the client can govern future decisions without SE Ocean.",
			th: "หยุดเมื่องานผ่านการตรวจรับ ทีมภายในเข้าใจเหตุผลของการเปลี่ยนแปลง และลูกค้ากำกับการตัดสินใจถัดไปได้โดยไม่ต้องพึ่ง SE Ocean",
		},
		nextDecision: {
			en: "Close, transfer capability, or use bounded advisory only when new consequential decisions emerge.",
			th: "ปิดงาน ส่งต่อความสามารถให้ทีม หรือใช้ที่ปรึกษาแบบมีขอบเขตเมื่อเกิดการตัดสินใจสำคัญเรื่องใหม่เท่านั้น",
		},
	},
	{
		slug: "strategic-decisions",
		level: "A",
		kind: "advisory",
		name: { en: "Strategic Decision Advisory", th: "ที่ปรึกษาการตัดสินใจเชิงกลยุทธ์" },
		thaiName: "ที่ปรึกษาการตัดสินใจเชิงกลยุทธ์",
		short: {
			en: "Bounded senior judgment for a defined consequential decision.",
			th: "ดุลยพินิจอิสระแบบมีขอบเขต สำหรับการตัดสินใจสำคัญที่นิยามได้ชัด",
		},
		headline: {
			en: "Use external judgment without surrendering leadership authority.",
			th: "ใช้มุมมองภายนอกช่วยคิด โดยไม่ยกอำนาจของผู้นำออกไป",
		},
		lede: {
			en: "Strategic Decision Advisory supports a defined decision domain or recurring period of complexity. It is not coaching, reassurance, or unlimited access.",
			th: "งานนี้ช่วยผู้นำถือการตัดสินใจสำคัญหนึ่งเรื่องหรือชุดการตัดสินใจที่ต่อเนื่อง ไม่ใช่การโค้ช การรับรองว่าคิดถูก หรือสิทธิ์ขอคำปรึกษาได้ไม่จำกัด",
		},
		decisionState: {
			en: "The decision is already defined and leaders need independent challenge, trade-off analysis, and bounded continuity.",
			th: "การตัดสินใจถูกนิยามแล้ว และผู้นำต้องการมุมมองอิสระมาท้าทายสมมติฐาน วิเคราะห์ผลที่ต้องแลก และติดตามอย่างมีขอบเขต",
		},
		feltSituation: {
			en: "The decision remains mine, but I should not have to hold every layer of the complexity alone.",
			th: "การตัดสินใจนี้ยังเป็นความรับผิดชอบของฉัน แต่ฉันไม่ควรต้องถือความซับซ้อนทุกชั้นอยู่คนเดียว",
		},
		commission: {
			en: "Bounded external judgment around a defined consequential decision, with trade-offs, risks, decision records, review cadence, and an explicit exit point.",
			th: "ดุลยพินิจภายนอกแบบมีขอบเขตสำหรับการตัดสินใจสำคัญที่นิยามแล้ว พร้อมทางเลือกที่ต้องแลก ความเสี่ยง บันทึกการตัดสินใจ รอบทบทวน และจุดจบที่ชัด",
		},
		duration: { en: "Project advisory or 3-month minimum when continuity is required", th: "งานที่ปรึกษาเป็นโครงการ หรือขั้นต่ำ 3 เดือนเมื่อจำเป็นต้องติดตามต่อเนื่อง" },
		price: { en: "USD 3,000–6,000 per month", th: "100,000–200,000 บาทต่อเดือน" },
		participants: { en: "Decision owner and only the people necessary to hold the defined decision", th: "ผู้ถือการตัดสินใจและผู้เกี่ยวข้องเท่าที่จำเป็นต่อการตัดสินใจนั้น" },
		clientOutcome: {
			en: "You retain the final decision, but no longer have to hold its assumptions, trade-offs, risks, and follow-through alone or only in your head.",
			th: "เมื่อจบแต่ละรอบ คุณยังเป็นผู้ตัดสินใจสุดท้าย แต่ไม่ต้องถือสมมติฐาน ผลที่ต้องแลก ความเสี่ยง และสิ่งที่ต้องติดตามทั้งหมดไว้คนเดียวหรือไว้เพียงในความคิด",
		},
		deliveryPackage: {
			name: { en: "Decision record for the defined advisory domain", th: "บันทึกการตัดสินใจสำหรับขอบเขตที่ตกลง" },
			form: { en: "One continuously maintained record for the defined decision domain, bringing together the current decision, assumptions, trade-offs, risks, open questions, owners, and review conditions.", th: "บันทึกต่อเนื่องหนึ่งชุดสำหรับขอบเขตการตัดสินใจที่ตกลงกัน ซึ่งรวมเรื่องที่ต้องตัดสินใจ สมมติฐาน ผลที่ต้องแลก ความเสี่ยง คำถามที่ยังเปิด ผู้รับผิดชอบ และเงื่อนไขทบทวน" },
			use: { en: "Use it before approvals, between review sessions, and when explaining why a decision changed or remained unchanged.", th: "ใช้ก่อนอนุมัติ ระหว่างรอบทบทวน และเมื่อต้องอธิบายว่าเหตุใดการตัดสินใจจึงเปลี่ยนหรือยังคงเดิม" },
			value: { en: "It gives the leader continuity and an inspectable decision trail without transferring ownership of the decision to the adviser.", th: "ช่วยให้ผู้นำมีความต่อเนื่องและตรวจเหตุผลย้อนหลังได้ โดยไม่ยกความเป็นเจ้าของการตัดสินใจให้ที่ปรึกษา" },
			compositionNote: { en: "The record follows the defined decision domain. It may contain different analyses or trackers as the situation changes, but it is not unlimited access or an open-ended report factory.", th: "เนื้อหาตามขอบเขตการตัดสินใจที่กำหนด อาจเพิ่มบทวิเคราะห์หรือรายการติดตามเมื่อสถานการณ์เปลี่ยน แต่ไม่ใช่สิทธิ์ปรึกษาไม่จำกัดหรือการผลิตรายงานแบบไม่มีจุดจบ" },
		},
		evidenceValidity: { en: "The record is valid for the decision domain and review period agreed. A materially different decision or changed context requires a newly defined scope.", th: "บันทึกใช้กับขอบเขตการตัดสินใจและช่วงเวลาที่ตกลง หากเป็นการตัดสินใจคนละเรื่องหรือบริบทเปลี่ยนอย่างมีนัยสำคัญ ต้องกำหนดขอบเขตใหม่" },
		for: {
			en: ["A defined high-consequence decision", "Executive trade-offs crossing strategy, operations, people, or technology", "A bounded need for recurring external judgment"],
			th: ["การตัดสินใจที่มีผลสูงและนิยามได้ชัด", "ผลที่ผู้บริหารต้องเลือกระหว่างกลยุทธ์ งาน คน หรือเทคโนโลยี", "ความต้องการมุมมองภายนอกที่เกิดซ้ำและมีขอบเขต"],
		},
		notFor: {
			en: ["Vague founder support", "Unlimited access or outsourced decision authority", "A problem that still requires evidence-led diagnosis"],
			th: ["การช่วยผู้ก่อตั้งแบบไม่มีขอบเขต", "การเข้าถึงที่ไม่จำกัดหรือการยกอำนาจตัดสินใจออกไป", "ปัญหาที่ยังต้องตรวจระบบและหลักฐานก่อน"],
		},
		inputs: {
			en: ["Defined decision domain", "Named decision owner", "Known constraints and trade-offs", "Review cadence and exit point"],
			th: ["ขอบเขตการตัดสินใจที่ชัด", "ผู้ถือการตัดสินใจที่มีชื่อ", "ข้อจำกัดและผลที่ต้องแลกซึ่งรู้อยู่แล้ว", "รอบทบทวนและจุดจบของงาน"],
		},
		deliverables: {
			en: ["Decision reviews", "Decision memo with trade-offs and risks", "Priority and boundary tracking", "Bounded asynchronous advisory when agreed"],
			th: ["การทบทวนการตัดสินใจ", "บันทึกการตัดสินใจพร้อมผลที่ต้องแลกและความเสี่ยง", "การติดตามลำดับความสำคัญและขอบเขต", "คำปรึกษาระหว่างรอบภายใต้ขอบเขตที่ตกลงกัน"],
		},
		outputs: [
			{
				name: { en: "Decision memo", th: "บันทึกประกอบการตัดสินใจ" },
				form: { en: "A concise record of the decision, assumptions, options, trade-offs, risks, unresolved questions, and recommended next move.", th: "เอกสารสั้นที่สรุปเรื่องที่ต้องตัดสินใจ สมมติฐาน ทางเลือก ผลที่ต้องแลก ความเสี่ยง คำถามที่ยังเปิดอยู่ และก้าวถัดไปที่แนะนำ" },
				use: { en: "Use it before approval, after a difficult discussion, or when explaining the decision and its conditions to other leaders.", th: "ใช้ก่อนอนุมัติ หลังการหารือที่ซับซ้อน หรือเมื่อต้องอธิบายเหตุผลและเงื่อนไขของการตัดสินใจให้ผู้นำคนอื่นเข้าใจ" },
				value: { en: "It makes the reasoning inspectable and prevents the decision from being remembered only as a conclusion.", th: "ช่วยให้ตรวจสอบเหตุผลย้อนหลังได้ และไม่ปล่อยให้คนจำเหลือเพียงคำตอบสุดท้ายโดยไม่รู้เงื่อนไข" },
			},
			{
				name: { en: "Decision and risk tracker", th: "รายการติดตามการตัดสินใจและความเสี่ยง" },
				form: { en: "A bounded record of open decisions, owners, dependencies, warning signals, and review dates.", th: "รายการที่มีขอบเขตชัดของการตัดสินใจที่ยังเปิด เจ้าของเรื่อง สิ่งที่พึ่งพากัน สัญญาณเตือน และวันที่ต้องทบทวน" },
				use: { en: "Use it to keep consequential choices from disappearing into meetings or being reopened without new evidence.", th: "ใช้ป้องกันไม่ให้เรื่องสำคัญหายไปในที่ประชุม หรือถูกเปิดตัดสินใจใหม่โดยไม่มีหลักฐานเพิ่ม" },
				value: { en: "It creates continuity without giving an external adviser ownership of the decision.", th: "ช่วยรักษาความต่อเนื่อง โดยไม่ยกความเป็นเจ้าของการตัดสินใจให้ที่ปรึกษาภายนอก" },
			},
			{
				name: { en: "Bounded review cadence", th: "รอบทบทวนที่มีขอบเขต" },
				form: { en: "Agreed review sessions and asynchronous questions limited to the defined decision domain and period.", th: "รอบทบทวนและคำถามระหว่างรอบที่ตกลงไว้ เฉพาะขอบเขตการตัดสินใจและช่วงเวลาที่กำหนด" },
				use: { en: "Use it when the decision evolves over time and new evidence or consequences need independent challenge.", th: "ใช้เมื่อการตัดสินใจเปลี่ยนตามเวลา และมีหลักฐานหรือผลกระทบใหม่ที่ควรถูกท้าทายด้วยมุมมองอิสระ" },
				value: { en: "It gives the leader continuity of judgment without creating unlimited access or permanent dependency.", th: "ช่วยให้ผู้นำมีคู่คิดที่ต่อเนื่อง โดยไม่กลายเป็นการเข้าถึงไม่จำกัดหรือการพึ่งพาถาวร" },
			},
		],
		boundaries: {
			en: ["The client owns the final decision", "The relationship is reviewed every 90 days", "Continuation must improve internal judgment rather than dependency"],
			th: ["ลูกค้าถือการตัดสินใจสุดท้าย", "ทบทวนความจำเป็นของความสัมพันธ์ทุก 90 วัน", "การทำงานต่อเนื่องต้องเพิ่มดุลยพินิจภายใน ไม่ใช่สร้างการพึ่งพา"],
		},
		stoppingPoint: {
			en: "Stop when the decision domain closes, internal judgment is sufficient, or continuation no longer creates additional decision value.",
			th: "หยุดเมื่อเรื่องที่ต้องตัดสินใจปิดแล้ว องค์กรตัดสินใจต่อเองได้เพียงพอ หรือการทำงานต่อไม่เพิ่มคุณภาพการตัดสินใจ",
		},
		nextDecision: {
			en: "Close, renew for a newly defined decision domain, or move to diagnostic or architecture only when the work itself requires it.",
			th: "ปิดงาน ต่ออายุด้วยขอบเขตการตัดสินใจใหม่ หรือเข้าสู่งานตรวจและออกแบบระบบเมื่อเนื้องานเรียกร้องเท่านั้น",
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
