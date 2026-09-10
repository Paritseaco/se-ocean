export type ProblemLanguageLang = "en" | "th";

export type ProblemLocalizedText = Record<ProblemLanguageLang, string>;
export type ProblemLocalizedList = Record<ProblemLanguageLang, string[]>;

export type ProblemLanguagePattern = {
	slug: string;
	order: number;
	category: ProblemLocalizedText;
	title: ProblemLocalizedText;
	/** Search-facing title; keep the on-page title readable rather than keyword-stuffed. */
	seoTitle?: ProblemLocalizedText;
	privateTruth: ProblemLocalizedText;
	scene: ProblemLocalizedText;
	thingsPeopleSay: ProblemLocalizedList;
	visible: ProblemLocalizedList;
	possibleTensions: ProblemLocalizedList;
	notYetProven: ProblemLocalizedList;
	decisionAtRisk: ProblemLocalizedText;
	evidenceQuestions: ProblemLocalizedList;
	wrongActionCost: ProblemLocalizedText;
	recommendedStart: "problem-first-read" | "system-diagnostic" | "system-architecture" | "implementation-stewardship";
};

export const problemLanguagePatterns: ProblemLanguagePattern[] = [
	{
		slug: "decisions-do-not-move",
		order: 1,
		category: { en: "Decision movement", th: "การตัดสินใจ" },
		title: { en: "Work moves. Decisions do not.", th: "งานเดิน แต่การตัดสินใจไม่เดิน" },
		privateTruth: {
			en: "Everyone has a role, but no one can make the decision that actually moves the work.",
			th: "ทุกคนมีหน้าที่ แต่ไม่มีใครตัดสินใจเรื่องที่ทำให้งานเดินต่อได้จริง",
		},
		scene: {
			en: "Meetings end with actions, dashboards keep updating, and people stay busy. Yet the same consequential questions wait, return, or reopen because agreement is not the same as authority.",
			th: "การประชุมจบพร้อมรายการงาน dashboard ยังอัปเดต และทุกคนดูยุ่ง แต่คำถามสำคัญยังค้าง ย้อนกลับมา หรือถูกเปิดใหม่ เพราะการเห็นด้วยไม่ได้แปลว่ามีอำนาจตัดสินใจ",
		},
		thingsPeopleSay: {
			en: ["We already agreed on this.", "I thought that decision belonged to them.", "Let us take it back to the leadership team."],
			th: ["เรื่องนี้ตกลงกันแล้วไม่ใช่หรือ", "คิดว่าเรื่องนี้เขาตัดสินใจได้", "เอากลับไปคุยกับผู้บริหารอีกครั้งดีกว่า"],
		},
		visible: {
			en: ["Repeated meetings", "Decisions reopening after apparent agreement", "Work waiting for informal approval"],
			th: ["ประชุมเรื่องเดิมซ้ำ", "เรื่องที่เหมือนตกลงแล้วถูกเปิดใหม่", "งานรอการอนุมัติแบบไม่เป็นทางการ"],
		},
		possibleTensions: {
			en: ["Responsibility is assigned without matching authority", "The cost of a decision sits with someone who was not in the decision path", "Exceptions have no accepted route"],
			th: ["มอบความรับผิดชอบโดยไม่ได้ให้อำนาจตัดสินใจ", "คนที่ต้องรับผลไม่ได้อยู่ในเส้นทางการตัดสินใจ", "กรณียกเว้นไม่มีเส้นทางที่ทุกฝ่ายยอมรับ"],
		},
		notYetProven: {
			en: ["That the team is indecisive", "That more meetings will solve it", "That one leader is the only bottleneck"],
			th: ["ทีมไม่กล้าตัดสินใจ", "เพิ่มการประชุมแล้วจะดีขึ้น", "ผู้นำคนเดียวคือต้นเหตุทั้งหมด"],
		},
		decisionAtRisk: {
			en: "Adding approval layers, replacing a manager, or redesigning the workflow before seeing where authority and consequence diverge.",
			th: "เพิ่มชั้นอนุมัติ เปลี่ยนผู้จัดการ หรือออกแบบขั้นตอนใหม่ ก่อนเห็นว่าอำนาจตัดสินใจกับผลที่ต้องรับผิดชอบแยกจากกันตรงไหน",
		},
		evidenceQuestions: {
			en: ["Which recent decision reopened, and who reopened it?", "Who could say yes, no, or not yet?", "Who carried the consequence after the decision?"],
			th: ["การตัดสินใจล่าสุดเรื่องใดถูกเปิดใหม่ และใครเป็นคนเปิด", "ใครมีสิทธิ์ตอบว่าได้ ไม่ได้ หรือยังไม่ใช่ตอนนี้", "หลังตัดสินใจแล้ว ใครเป็นคนรับผลที่ตามมา"],
		},
		wrongActionCost: {
			en: "The organization can make the decision path longer while leaving real authority exactly where it was.",
			th: "องค์กรอาจทำให้เส้นทางการตัดสินใจยาวขึ้น โดยอำนาจจริงยังอยู่ที่เดิม",
		},
		recommendedStart: "problem-first-read",
	},
	{
		slug: "invisible-fixers-hold-system",
		order: 2,
		category: { en: "Invisible load", th: "ภาระที่มองไม่เห็น" },
		title: { en: "The organization depends on people who quietly hold it together.", th: "องค์กรพึ่งคนที่คอยช่วยแก้เงียบ ๆ" },
		privateTruth: {
			en: "The system works because particular people remember, translate, chase, soothe, and catch what the formal process misses.",
			th: "ระบบยังทำงานได้เพราะมีบางคนคอยจำ แปล ตาม ประคอง และรับสิ่งที่กระบวนการทางการทำหล่น",
		},
		scene: {
			en: "A few reliable people know who to call, how to reinterpret the rule, and which exception cannot wait. Their work looks like helpfulness, so the organization rarely sees it as infrastructure.",
			th: "คนที่ไว้ใจได้ไม่กี่คนรู้ว่าต้องโทรหาใคร ต้องตีความกฎอย่างไร และข้อยกเว้นใดรอไม่ได้ งานของเขาดูเหมือนการช่วยเหลือ จนองค์กรไม่เห็นว่ามันกลายเป็นโครงสร้างพื้นฐานไปแล้ว",
		},
		thingsPeopleSay: {
			en: ["Ask her—she knows how this really works.", "She always finds a way.", "We cannot afford for them to leave right now."],
			th: ["ถามเขาเลย เขารู้ว่าเรื่องนี้ทำจริงอย่างไร", "เดี๋ยวเขาก็หาทางได้", "ตอนนี้เราเสียคนนี้ไปไม่ได้"],
		},
		visible: {
			en: ["Constant follow-up by the same people", "Knowledge that cannot be found in the system", "Work slowing sharply when one person is absent"],
			th: ["คนเดิมต้องคอยตามงานตลอด", "ความรู้สำคัญหาไม่เจอในระบบ", "งานช้าลงทันทีเมื่อคนหนึ่งไม่อยู่"],
		},
		possibleTensions: {
			en: ["Formal roles do not cover real coordination work", "Exceptions are resolved through relationships rather than designed routes", "Care and competence are masking operating debt"],
			th: ["บทบาททางการไม่ครอบคลุมงานประสานที่เกิดขึ้นจริง", "ข้อยกเว้นถูกแก้ผ่านความสัมพันธ์แทนเส้นทางที่ออกแบบไว้", "ความใส่ใจและความสามารถกำลังซ่อนหนี้ของระบบ"],
		},
		notYetProven: {
			en: ["That the fixer should become a manager", "That documentation alone will replace tacit judgment", "That the person is deliberately hoarding knowledge"],
			th: ["ควรเลื่อนคนที่คอยแก้ให้เป็นผู้จัดการ", "เขียนเอกสารแล้วจะแทนดุลยพินิจที่สั่งสมมาได้", "คนคนนั้นตั้งใจกักความรู้"],
		},
		decisionAtRisk: {
			en: "Promoting, replacing, or documenting around the person without understanding the load the system has silently transferred to them.",
			th: "เลื่อนตำแหน่ง เปลี่ยนคน หรือเร่งเขียนคู่มือ โดยยังไม่เห็นว่าระบบโยนภาระอะไรมาให้เขาเงียบ ๆ",
		},
		evidenceQuestions: {
			en: ["What breaks or waits when this person is away?", "Which exceptions reach them repeatedly?", "What authority do they use formally and informally?"],
			th: ["เมื่อคนนี้ไม่อยู่ อะไรหยุดหรือรอ", "ข้อยกเว้นแบบใดกลับมาหาเขาซ้ำ", "เขาใช้อำนาจใดทั้งที่เป็นทางการและไม่เป็นทางการ"],
		},
		wrongActionCost: {
			en: "The organization can burn out its most trusted people or reproduce the dependency under a new job title.",
			th: "องค์กรอาจทำให้คนที่ไว้ใจที่สุดหมดแรง หรือสร้างการพึ่งพาแบบเดิมใต้ชื่อตำแหน่งใหม่",
		},
		recommendedStart: "system-diagnostic",
	},
	{
		slug: "leaders-hold-every-exception",
		order: 3,
		category: { en: "Authority", th: "อำนาจตัดสินใจ" },
		title: { en: "Leaders become the exception desk for the whole organization.", th: "ผู้นำกลายเป็นคนจัดการข้อยกเว้นทุกเรื่อง" },
		seoTitle: {
			en: "Work was delegated. Why do important decisions still return to the leader?",
			th: "มอบหมายงานแล้ว ทำไมเรื่องสำคัญยังกลับมาที่ผู้นำ",
		},
		privateTruth: {
			en: "The team is working harder, but anything unclear, consequential, or politically sensitive still returns to me.",
			th: "ทีมทำงานหนักขึ้น แต่ทุกเรื่องที่ไม่ชัด มีผลสูง หรือกระทบความสัมพันธ์ยังกลับมารอฉัน",
		},
		scene: {
			en: "Routine work is delegated. The moment a case falls outside the rule, crosses teams, or carries visible risk, it rises to the same leader. The leader becomes both the safety mechanism and the delay.",
			th: "งานประจำถูกมอบหมายแล้ว แต่เมื่อเคสไม่ตรงกฎ ข้ามทีม หรือมีความเสี่ยงที่มองเห็น ทุกอย่างจะไหลขึ้นมาหาผู้นำคนเดิม ผู้นำจึงเป็นทั้งกลไกความปลอดภัยและจุดที่ทำให้งานรอ",
		},
		thingsPeopleSay: {
			en: ["Just check with me first.", "This one is unusual.", "I do not want the team taking that risk."],
			th: ["เช็กกับฉันก่อนแล้วกัน", "เคสนี้ไม่เหมือนปกติ", "เรื่องนี้ยังไม่อยากให้ทีมรับความเสี่ยงเอง"],
		},
		visible: {
			en: ["Escalations arriving through multiple channels", "Leaders reviewing decisions after hours", "Teams waiting when a case does not fit the rule"],
			th: ["เรื่องถูกส่งขึ้นมาหลายช่องทาง", "ผู้นำต้องทบทวนการตัดสินใจนอกเวลางาน", "ทีมรอทันทีเมื่อเคสไม่ตรงกฎ"],
		},
		possibleTensions: {
			en: ["Delegation covers tasks but not risk", "Decision rights do not include exception rights", "Information needed for judgment is concentrated at the top"],
			th: ["มอบหมายงานแต่ไม่ได้มอบความเสี่ยง", "สิทธิ์ตัดสินใจไม่ครอบคลุมสิทธิ์จัดการข้อยกเว้น", "ข้อมูลที่ใช้ตัดสินใจกระจุกอยู่ด้านบน"],
		},
		notYetProven: {
			en: ["That the leader cannot let go", "That the team lacks maturity", "That decentralization is automatically safe"],
			th: ["ผู้นำปล่อยวางไม่ได้", "ทีมยังไม่โตพอ", "กระจายอำนาจแล้วจะปลอดภัยโดยอัตโนมัติ"],
		},
		decisionAtRisk: {
			en: "Coaching the leader or telling the team to be more autonomous before designing how exceptions, information, and consequence should move.",
			th: "ส่งผู้นำไป coaching หรือบอกให้ทีมตัดสินใจเองมากขึ้น ก่อนออกแบบว่าเรื่องยกเว้น ข้อมูล และผลที่ตามมาควรเดินอย่างไร",
		},
		evidenceQuestions: {
			en: ["Which exceptions recur often enough to deserve a designed route?", "What information exists only at leadership level?", "Which decisions can the team make but not safely carry?"],
			th: ["ข้อยกเว้นใดเกิดบ่อยจนควรมีเส้นทางชัด", "ข้อมูลใดมีเฉพาะระดับผู้นำ", "เรื่องใดทีมตัดสินใจได้แต่ยังรับผลอย่างปลอดภัยไม่ได้"],
		},
		wrongActionCost: {
			en: "The organization can distribute visible decisions while keeping invisible risk centralized.",
			th: "องค์กรอาจกระจายการตัดสินใจที่มองเห็น แต่ยังรวมความเสี่ยงที่มองไม่เห็นไว้ที่เดิม",
		},
		recommendedStart: "system-diagnostic",
	},
	{
		slug: "tools-accelerate-confusion",
		order: 4,
		category: { en: "Technology and AI", th: "เทคโนโลยีและ AI" },
		title: { en: "New tools make the old confusion move faster.", th: "เครื่องมือใหม่ทำให้ความสับสนเดิมเร็วขึ้น" },
		seoTitle: {
			en: "Introducing AI at work: start with the work that must change, not the tool",
			th: "นำ AI มาใช้ในองค์กร: เริ่มจากงานที่ต้องเปลี่ยน ไม่ใช่เครื่องมือ",
		},
		privateTruth: {
			en: "The system did not remove the ambiguity. It made more people encounter it, more quickly.",
			th: "ระบบใหม่ไม่ได้แก้ความคลุมเครือ แต่ทำให้คนจำนวนมากขึ้นเจอมันเร็วขึ้น",
		},
		scene: {
			en: "Automation, AI, dashboards, or enterprise software make activity visible and repeatable. But ownership, review, and exception logic remain unresolved, so the technology scales disagreement along with the work.",
			th: "ระบบอัตโนมัติ AI dashboard หรือซอฟต์แวร์องค์กรทำให้งานมองเห็นและทำซ้ำได้ แต่เจ้าของงาน การตรวจทาน และวิธีจัดการข้อยกเว้นยังไม่ชัด เทคโนโลยีจึงขยายทั้งงานและความไม่ลงรอยไปพร้อมกัน",
		},
		thingsPeopleSay: {
			en: ["The tool is working; adoption is the problem.", "We need better prompts and training.", "The old process was slow, but at least people knew who to ask."],
			th: ["ระบบใช้ได้ ปัญหาคือคนไม่ยอมใช้", "ต้องอบรมและเขียน prompt ให้ดีขึ้น", "ของเดิมช้า แต่อย่างน้อยคนรู้ว่าต้องถามใคร"],
		},
		visible: {
			en: ["More exceptions after automation", "Conflicting data or duplicated work across tools", "Humans quietly correcting system output"],
			th: ["ข้อยกเว้นเพิ่มหลังทำระบบอัตโนมัติ", "ข้อมูลขัดกันหรืองานซ้ำข้ามเครื่องมือ", "คนคอยแก้ผลลัพธ์ของระบบเงียบ ๆ"],
		},
		possibleTensions: {
			en: ["The workflow was never stable enough to encode", "Accountability did not move with automation", "The tool exposes different definitions of the same work"],
			th: ["ขั้นตอนเดิมยังไม่นิ่งพอจะนำไปทำเป็นระบบ", "ความรับผิดชอบไม่ได้ขยับตามงานที่ถูกทำให้เป็นอัตโนมัติ", "เครื่องมือเผยให้เห็นว่าหลายฝ่ายนิยามงานเดียวกันไม่เหมือนกัน"],
		},
		notYetProven: {
			en: ["That the vendor chose the wrong product", "That resistance is the primary cause", "That more automation will absorb the exceptions"],
			th: ["เลือกผลิตภัณฑ์ผิด", "การต่อต้านของคนคือต้นเหตุหลัก", "เพิ่มระบบอัตโนมัติแล้วจะรับข้อยกเว้นได้เอง"],
		},
		decisionAtRisk: {
			en: "Expanding licenses, replacing the tool, or automating more of the workflow before the organization can explain ownership and exceptions.",
			th: "เพิ่ม license เปลี่ยนเครื่องมือ หรือทำระบบอัตโนมัติเพิ่ม ก่อนองค์กรอธิบายเจ้าของงานและข้อยกเว้นได้",
		},
		evidenceQuestions: {
			en: ["Where do people correct or bypass the tool?", "Who owns the result when the system is wrong?", "Which exceptions existed before implementation?"],
			th: ["คนแก้หรือข้ามระบบตรงไหน", "เมื่อระบบผิด ใครเป็นเจ้าของผลลัพธ์", "ข้อยกเว้นใดมีอยู่ก่อนเริ่มใช้เครื่องมือ"],
		},
		wrongActionCost: {
			en: "The organization can hard-code a disputed operating model and make recovery more expensive.",
			th: "องค์กรอาจฝังรูปแบบการทำงานที่ยังไม่ตกลงกันลงในระบบ และทำให้การย้อนกลับแพงขึ้น",
		},
		recommendedStart: "system-diagnostic",
	},
	{
		slug: "structure-changes-authority-does-not",
		order: 5,
		category: { en: "Structure and authority", th: "โครงสร้างและอำนาจ" },
		title: { en: "The structure changes. Authority does not.", th: "โครงสร้างเปลี่ยน แต่อำนาจไม่เปลี่ยน" },
		privateTruth: {
			en: "The organization chart is new, but everyone still knows where the real permission lives.",
			th: "ผังองค์กรเป็นของใหม่ แต่ทุกคนยังรู้ว่าอำนาจอนุญาตจริงอยู่ที่ไหน",
		},
		scene: {
			en: "Teams and reporting lines are renamed. Decisions still travel to the same people, informal vetoes remain, and the roles carrying consequence are not necessarily the roles given authority.",
			th: "ทีมและเส้นรายงานถูกตั้งชื่อใหม่ แต่การตัดสินใจยังเดินไปหาคนเดิม สิทธิ์ยับยั้งแบบไม่เป็นทางการยังอยู่ และคนที่ต้องรับผลอาจไม่ใช่คนที่ได้รับอำนาจ",
		},
		thingsPeopleSay: {
			en: ["Formally, that sits with the new team.", "We should still keep them informed.", "Nothing moves until the old owner is comfortable."],
			th: ["ตามโครงสร้าง เรื่องนี้อยู่กับทีมใหม่", "แต่ควรให้คนเดิมรับรู้ไว้", "งานยังไม่เดินจนกว่าเจ้าของเดิมจะสบายใจ"],
		},
		visible: {
			en: ["New roles seeking permission from old owners", "Duplicate approvals", "Conflict between formal accountability and informal influence"],
			th: ["บทบาทใหม่ยังต้องขออนุญาตเจ้าของเดิม", "การอนุมัติซ้ำ", "ความรับผิดชอบทางการขัดกับอิทธิพลที่เกิดขึ้นจริง"],
		},
		possibleTensions: {
			en: ["Authority was never explicitly transferred", "Trust and information did not move with the chart", "Consequence remains attached to legacy roles"],
			th: ["ไม่เคยมีการถ่ายโอนอำนาจอย่างชัดเจน", "ความไว้ใจและข้อมูลไม่ได้ขยับตามผัง", "ผลที่ต้องรับผิดชอบยังผูกกับบทบาทเดิม"],
		},
		notYetProven: {
			en: ["That people are resisting change", "That another restructure is needed", "That clearer job descriptions will transfer authority"],
			th: ["คนต่อต้านการเปลี่ยนแปลง", "ต้องปรับโครงสร้างอีกครั้ง", "เขียนหน้าที่ให้ชัดแล้วอำนาจจะย้ายตาม"],
		},
		decisionAtRisk: {
			en: "Reorganizing again or changing personnel before tracing how permission, information, veto, and consequence actually move.",
			th: "ปรับโครงสร้างหรือเปลี่ยนคนอีกครั้ง ก่อนตามให้เห็นว่าการอนุญาต ข้อมูล สิทธิ์ยับยั้ง และผลที่ต้องรับผิดชอบเดินอย่างไรจริง",
		},
		evidenceQuestions: {
			en: ["Which decisions changed owner after the restructure?", "Who can still delay or reverse them?", "Where did information and consequence remain?"],
			th: ["หลังปรับโครงสร้าง การตัดสินใจใดเปลี่ยนเจ้าของจริง", "ใครยังชะลอหรือย้อนการตัดสินใจได้", "ข้อมูลและผลที่ต้องรับผิดชอบยังอยู่ที่ไหน"],
		},
		wrongActionCost: {
			en: "Another structural change can add uncertainty while strengthening the informal system it was meant to replace.",
			th: "การเปลี่ยนโครงสร้างอีกครั้งอาจเพิ่มความไม่แน่นอน และทำให้ระบบไม่เป็นทางการที่ต้องการแก้แข็งแรงกว่าเดิม",
		},
		recommendedStart: "system-diagnostic",
	},
	{
		slug: "different-explanations-same-problem",
		order: 6,
		category: { en: "Shared reality", th: "ความเข้าใจร่วม" },
		title: { en: "Every function sees the same problem differently.", th: "ทุกฝ่ายเห็นปัญหาเดียวกันคนละแบบ" },
		privateTruth: {
			en: "Every explanation is reasonable inside its own function. None explains what the organization is living through as a whole.",
			th: "ทุกคำอธิบายสมเหตุผลเมื่อมองจากฝ่ายของตัวเอง แต่ไม่มีคำอธิบายใดอธิบายสิ่งที่ทั้งองค์กรกำลังเจอได้ทั้งหมด",
		},
		scene: {
			en: "Sales sees quality, operations sees scope, finance sees margin, technology sees requirements, and leadership sees accountability. They can agree that the problem matters while quietly solving different problems.",
			th: "ฝ่ายขายเห็นเรื่องคุณภาพ ฝ่ายปฏิบัติการเห็นขอบเขต การเงินเห็นต้นทุน เทคโนโลยีเห็นข้อกำหนด และผู้นำเห็นความรับผิดชอบ ทุกฝ่ายเห็นว่าปัญหาสำคัญ แต่กำลังแก้คนละปัญหาโดยไม่รู้ตัว",
		},
		thingsPeopleSay: {
			en: ["That is not the real issue.", "From our side, the process is working.", "We need one owner to align everyone."],
			th: ["นั่นไม่ใช่ปัญหาจริง", "ถ้ามองจากฝั่งเรา กระบวนการยังทำงาน", "ต้องมีเจ้าภาพคนเดียวมาทำให้ทุกฝ่ายตรงกัน"],
		},
		visible: {
			en: ["Competing metrics", "Meetings that end in semantic agreement", "Parallel fixes with conflicting effects"],
			th: ["ตัวชี้วัดแข่งขันกัน", "ประชุมจบด้วยคำเดียวกันแต่เข้าใจไม่เหมือนกัน", "แต่ละฝ่ายแก้พร้อมกันแล้วกระทบกันเอง"],
		},
		possibleTensions: {
			en: ["Each function is optimizing a different outcome", "The organization lacks one evidence-backed problem definition", "Information and consequence are fragmented across the system"],
			th: ["แต่ละฝ่ายกำลังทำให้ผลลัพธ์คนละอย่างดีขึ้น", "องค์กรยังไม่มีนิยามปัญหาที่หลักฐานรองรับร่วมกัน", "ข้อมูลและผลที่ตามมากระจายอยู่คนละส่วน"],
		},
		notYetProven: {
			en: ["That communication is the only problem", "That one function has the complete truth", "That appointing one owner will reconcile incompatible incentives"],
			th: ["การสื่อสารคือต้นเหตุเดียว", "ฝ่ายหนึ่งถือความจริงครบทั้งหมด", "ตั้งเจ้าภาพคนเดียวแล้วแรงจูงใจที่ขัดกันจะหายไป"],
		},
		decisionAtRisk: {
			en: "Choosing one function's explanation as the organizational diagnosis because it is the clearest or most urgent.",
			th: "เลือกคำอธิบายของฝ่ายหนึ่งเป็นคำวินิจฉัยของทั้งองค์กร เพียงเพราะมันชัดหรือเร่งด่วนที่สุด",
		},
		evidenceQuestions: {
			en: ["What outcome is each function protecting?", "Which account is contradicted by the workflow?", "Where do all explanations meet in one real case?"],
			th: ["แต่ละฝ่ายกำลังปกป้องผลลัพธ์อะไร", "คำอธิบายใดขัดกับสิ่งที่เกิดขึ้นในงานจริง", "คำอธิบายทั้งหมดมาพบกันตรงไหนในเคสจริงหนึ่งเคส"],
		},
		wrongActionCost: {
			en: "The organization can fund several competent fixes that work against one another.",
			th: "องค์กรอาจลงทุนกับทางแก้ที่แต่ละทางดูดี แต่ทำงานหักล้างกันเอง",
		},
		recommendedStart: "problem-first-read",
	},
	{
		slug: "implementation-rewrites-design",
		order: 7,
		category: { en: "Implementation integrity", th: "ความตรงของการนำไปใช้" },
		title: { en: "A good design is being rewritten during implementation.", th: "มีแบบที่ดี แต่การนำไปใช้กำลังเขียนมันใหม่" },
		privateTruth: {
			en: "Each local change looks reasonable. Together, they are removing the decision the design was built to protect.",
			th: "การเปลี่ยนทีละจุดดูสมเหตุผล แต่เมื่อรวมกันแล้ว มันกำลังลบการตัดสินใจที่แบบเดิมตั้งใจรักษาไว้",
		},
		scene: {
			en: "Delivery teams adapt the design to constraints, vendors make practical substitutions, and leaders approve exceptions to keep momentum. No single change breaks the design; accumulated changes do.",
			th: "ทีมลงมือปรับแบบให้เข้ากับข้อจำกัด ผู้ขายเปลี่ยนรายละเอียดให้ทำได้จริง และผู้นำยอมรับข้อยกเว้นเพื่อให้งานเดิน ไม่มีการเปลี่ยนครั้งใดทำให้แบบพังทันที แต่การเปลี่ยนที่สะสมกันทำได้",
		},
		thingsPeopleSay: {
			en: ["It is only an implementation detail.", "We can fix the governance later.", "The intent is still basically the same."],
			th: ["เป็นแค่รายละเอียดตอนลงมือ", "เรื่องการกำกับค่อยแก้ทีหลังได้", "เจตนาหลักยังเหมือนเดิม"],
		},
		visible: {
			en: ["Acceptance criteria becoming optional", "Local exceptions without a decision log", "Technical delivery owning business trade-offs"],
			th: ["เกณฑ์ตรวจรับกลายเป็นสิ่งที่ต่อรองได้", "ข้อยกเว้นเฉพาะจุดไม่มีบันทึกการตัดสินใจ", "ทีมเทคนิคต้องถือ trade-off ทางธุรกิจ"],
		},
		possibleTensions: {
			en: ["Design authority is not named", "Milestones measure delivery rather than intent", "Change control does not treat exceptions as new decisions"],
			th: ["ไม่มีผู้ถืออำนาจตัดสินใจด้านแบบ", "ช่วงส่งมอบวัดว่าสร้างเสร็จ แต่ไม่วัดว่าเจตนายังอยู่", "การควบคุมการเปลี่ยนแปลงไม่มองข้อยกเว้นเป็นการตัดสินใจใหม่"],
		},
		notYetProven: {
			en: ["That the delivery team is careless", "That every deviation is wrong", "That tighter project management will preserve design intent"],
			th: ["ทีมลงมือไม่รอบคอบ", "ทุกการเปลี่ยนจากแบบเป็นเรื่องผิด", "คุมโครงการให้แน่นขึ้นแล้วเจตนาของแบบจะถูกเก็บไว้"],
		},
		decisionAtRisk: {
			en: "Accepting milestones based on output completion when the material question is whether the operating decision still holds.",
			th: "ตรวจรับงานจากสิ่งที่สร้างเสร็จ โดยไม่ตรวจว่าการตัดสินใจด้านระบบที่สำคัญยังอยู่หรือไม่",
		},
		evidenceQuestions: {
			en: ["Which design decisions are non-negotiable, and why?", "Who can approve a material deviation?", "How will acceptance test intent, not only completion?"],
			th: ["การตัดสินใจด้านแบบข้อใดเปลี่ยนไม่ได้ และเพราะอะไร", "ใครอนุมัติการเปลี่ยนที่มีนัยสำคัญได้", "การตรวจรับจะตรวจเจตนา ไม่ใช่แค่ความเสร็จอย่างไร"],
		},
		wrongActionCost: {
			en: "The organization can complete the implementation and still lose the change it paid to create.",
			th: "องค์กรอาจสร้างงานเสร็จครบ แต่สูญเสียการเปลี่ยนแปลงที่จ่ายเงินเพื่อให้เกิดขึ้น",
		},
		recommendedStart: "implementation-stewardship",
	},
	{
		slug: "growth-reveals-operating-debt",
		order: 8,
		category: { en: "Growth and scale", th: "การเติบโต" },
		title: { en: "Growth exposes operating debt that used to stay hidden.", th: "การเติบโตกำลังเปิดเผยหนี้ของระบบที่เคยซ่อนอยู่" },
		privateTruth: {
			en: "What looked like agility at a smaller scale depended on memory, proximity, and people absorbing the gaps.",
			th: "สิ่งที่เคยดูคล่องตัวตอนองค์กรเล็ก อาศัยความจำ ความใกล้ชิด และคนที่คอยรับช่องว่างไว้",
		},
		scene: {
			en: "More customers, teams, markets, or products create distance. Informal coordination no longer reaches everyone, but the organization has not yet designed what should replace it.",
			th: "ลูกค้า ทีม ตลาด หรือผลิตภัณฑ์ที่เพิ่มขึ้นสร้างระยะห่าง การประสานแบบไม่เป็นทางการไปไม่ถึงทุกคนอีกต่อไป แต่องค์กรยังไม่ได้ออกแบบว่าสิ่งใดควรเข้ามาแทน",
		},
		thingsPeopleSay: {
			en: ["We need more process now that we are bigger.", "People used to just know.", "We cannot keep operating like a startup."],
			th: ["พอใหญ่ขึ้นต้องมี process มากกว่านี้", "เมื่อก่อนทุกคนรู้กันเอง", "เราทำงานแบบ startup ต่อไปไม่ได้แล้ว"],
		},
		visible: {
			en: ["Longer handoffs", "Inconsistent customer outcomes", "More coordination roles and reporting"],
			th: ["การส่งต่องานยาวขึ้น", "ผลลัพธ์ของลูกค้าไม่สม่ำเสมอ", "บทบาทประสานงานและการรายงานเพิ่มขึ้น"],
		},
		possibleTensions: {
			en: ["Informal judgment has not been translated into decision rules", "Ownership boundaries no longer match the scale of work", "Coordination cost grows faster than capability"],
			th: ["ดุลยพินิจที่เคยใช้กันเองยังไม่ถูกแปลงเป็นหลักการตัดสินใจ", "ขอบเขตเจ้าของงานไม่รองรับขนาดงานใหม่", "ต้นทุนการประสานเพิ่มเร็วกว่าความสามารถขององค์กร"],
		},
		notYetProven: {
			en: ["That bureaucracy is the necessary answer", "That more managers will restore coordination", "That the old culture is the problem"],
			th: ["ต้องเพิ่มระบบราชการจึงจะแก้ได้", "เพิ่มผู้จัดการแล้วการประสานจะกลับมา", "วัฒนธรรมเดิมคือต้นเหตุ"],
		},
		decisionAtRisk: {
			en: "Adding process, management layers, or enterprise systems without identifying which informal capabilities must be preserved and which dependencies must end.",
			th: "เพิ่มขั้นตอน ชั้นผู้จัดการ หรือระบบองค์กร โดยยังไม่รู้ว่าความสามารถแบบไม่เป็นทางการใดควรรักษา และการพึ่งพาใดควรยุติ",
		},
		evidenceQuestions: {
			en: ["Which work depended on proximity or memory?", "Where did volume change the decision, not just the workload?", "Which informal practice still creates value?"],
			th: ["งานใดเคยพึ่งความใกล้ชิดหรือความจำ", "ปริมาณงานเปลี่ยนวิธีตัดสินใจตรงไหน ไม่ใช่แค่เพิ่มภาระ", "วิธีทำงานแบบไม่เป็นทางการใดยังสร้างคุณค่า"],
		},
		wrongActionCost: {
			en: "The organization can replace useful judgment with process while leaving the original dependency untouched.",
			th: "องค์กรอาจแทนดุลยพินิจที่มีประโยชน์ด้วยขั้นตอน แต่ยังปล่อยการพึ่งพาเดิมไว้เหมือนเดิม",
		},
		recommendedStart: "system-diagnostic",
	},
];

export const homepagePrivateTruths: ProblemLocalizedText[] = [
	{
		en: "We changed the structure, but decisions still return to the same place.",
		th: "เราเปลี่ยนโครงสร้างแล้ว แต่การตัดสินใจยังกลับมาที่เดิม",
	},
	{
		en: "The work moves because someone keeps chasing it—not because the system works.",
		th: "งานเดินได้เพราะมีคนคอยตาม ไม่ใช่เพราะระบบทำงาน",
	},
	{
		en: "Every function is describing the same problem as if it were a different one.",
		th: "แต่ละฝ่ายพูดถึงปัญหาเดียวกันเหมือนเป็นคนละเรื่อง",
	},
	{
		en: "The new tool did not remove the confusion. It made the confusion faster.",
		th: "ระบบใหม่ไม่ได้แก้ความสับสน แค่ทำให้มันเกิดเร็วขึ้น",
	},
	{
		en: "We know something is wrong. Saying it plainly would put someone on the defensive.",
		th: "เรารู้ว่ามีบางอย่างผิด แต่ถ้าพูดตรงเกินไป ใครบางคนจะต้องรีบปกป้องตัวเอง",
	},
];

export const legacyProblemAliases: Record<string, string> = {
	"same-problems-return": "different-explanations-same-problem",
	"ai-adoption-unclear": "tools-accelerate-confusion",
	"workflow-creates-activity": "decisions-do-not-move",
	"leaders-become-bottlenecks": "leaders-hold-every-exception",
};

export function getProblemLanguage(slug: string | undefined) {
	const canonicalSlug = slug ? legacyProblemAliases[slug] || slug : undefined;
	return problemLanguagePatterns.find((pattern) => pattern.slug === canonicalSlug);
}
