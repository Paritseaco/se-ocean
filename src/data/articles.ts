export interface ArticleTable {
	headers: string[];
	rows: string[][];
}

export interface ArticleSection {
	heading: string;
	paragraphs: string[];
	bullets?: string[];
	table?: ArticleTable;
}

export interface ArticleFaq {
	question: string;
	answer: string;
}

export interface Article {
	slug: string;
	title: string;
	seoTitle: string;
	description: string;
	excerpt: string;
	kicker: string;
	publishedAt: string;
	updatedAt: string;
	readingTime: string;
	targetKeyword: string;
	secondaryKeywords: string[];
	image: string;
	imageAlt: string;
	summary: string[];
	sections: ArticleSection[];
	faqs: ArticleFaq[];
}

export const ARTICLE_SLUG_MAX_LENGTH = 60;
export const ARTICLE_SLUG_MIN_WORDS = 2;
export const ARTICLE_SLUG_MAX_WORDS = 5;
const articleSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const articles: Article[] = [
	{
		slug: "wrong-business-problem",
		title: "ปัญหาธุรกิจแก้ไม่ตรงจุด: วิธีแยกอาการออกจากสาเหตุจริง",
		seoTitle: "ปัญหาธุรกิจแก้ไม่ตรงจุด: แยกอาการจากสาเหตุจริง",
		description:
			"วิธีดูว่าธุรกิจกำลังแก้ผิดปัญหาหรือไม่ แยกอาการ สาเหตุชั้นกลาง และ root cause ก่อนเสียเงินกับทางแก้ที่ผิดจุด",
		excerpt:
			"ถ้าปัญหาเดิมกลับมาซ้ำหลังจ้างคน ซื้อเครื่องมือ หรือเปลี่ยน process โจทย์อาจไม่ใช่ขาดทางแก้ แต่คือยังไม่เห็นสาเหตุจริง",
		kicker: "Structural Diagnosis",
		publishedAt: "2026-04-26T09:00:00+07:00",
		updatedAt: "2026-04-26T09:00:00+07:00",
		readingTime: "6 min",
		targetKeyword: "ปัญหาธุรกิจแก้ไม่ตรงจุด",
		secondaryKeywords: [
			"วิธีวิเคราะห์ปัญหาธุรกิจ",
			"root cause ธุรกิจ",
			"ที่ปรึกษาวิเคราะห์ปัญหาธุรกิจ",
		],
		image: "/articles/wrong-business-problem.svg",
		imageAlt: "แผนภาพแยกอาการธุรกิจออกจาก root cause เชิงโครงสร้าง",
		summary: [
			"ปัญหาธุรกิจที่แก้ไม่ตรงจุดมักเกิดจากการรีบแก้อาการ เช่น งานช้า ประชุมเยอะ หรือยอดไม่ขยับ โดยยังไม่เห็นโครงสร้างที่ทำให้อาการนั้นเกิดซ้ำ",
			"การวิเคราะห์ที่ดีต้องแยกอาการ สาเหตุชั้นกลาง และ root cause ออกจากกัน",
			"ถ้าสาเหตุจริงอยู่ที่ authority, responsibility, workflow หรือ decision logic การซื้อเครื่องมือหรือจ้างคนเพิ่มอาจทำให้ระบบซับซ้อนกว่าเดิม",
		],
		sections: [
			{
				heading: "ปัญหาธุรกิจแก้ไม่ตรงจุดคืออะไร",
				paragraphs: [
					"ปัญหาธุรกิจแก้ไม่ตรงจุด คือสถานการณ์ที่องค์กรเลือกทางแก้จากอาการที่เห็นชัดที่สุด แต่ไม่ได้ตรวจว่าอาการนั้นเกิดจากโครงสร้างอะไรด้านล่าง เช่น ทีมทำงานช้าเลยเพิ่มคน ยอดขายไม่ขยับเลยเปลี่ยนเครื่องมือ หรือประชุมไม่จบเลยเพิ่ม process เข้าไปอีก",
					"ทางแก้เหล่านี้ไม่ได้ผิดเสมอไป แต่จะผิดจุดทันทีถ้า root cause ไม่ได้อยู่ตรงนั้น SE Ocean มองปัญหาธุรกิจจากโครงสร้างที่รองรับการทำงานจริง ได้แก่ อำนาจตัดสินใจ ความรับผิดชอบ workflow และตรรกะการตัดสินใจ",
				],
			},
			{
				heading: "สัญญาณว่าคุณอาจกำลังแก้ผิดปัญหา",
				paragraphs: [
					"สัญญาณสำคัญไม่ใช่ปัญหาหนักขึ้นเพียงอย่างเดียว แต่คือปัญหาเดิมกลับมาในรูปแบบใหม่หลังจากแก้ไปแล้ว ธุรกิจจำนวนมากจึงไม่ได้ติดเพราะไม่ขยันแก้ แต่ติดเพราะวินิจฉัยชั้นของปัญหาผิด",
				],
				bullets: [
					"จ้างคนเพิ่มแล้วเจ้าของยังต้องตัดสินใจเหมือนเดิม",
					"ซื้อ software ใหม่แล้วทีมยังตามงานกันผ่านแชต",
					"เปลี่ยน process แล้วประชุมเยอะกว่าเดิม",
					"ตั้ง KPI แล้วทีมยังไม่รู้ว่าใครมีอำนาจตัดสินใจ",
					"ปัญหาหายไปชั่วคราวเมื่อผู้บริหารลงไปคุมเอง",
				],
			},
			{
				heading: "วิธีแยกอาการ สาเหตุชั้นกลาง และ root cause",
				paragraphs: [
					"เริ่มจากเขียนอาการที่เห็นให้เป็นภาษาที่ตรวจสอบได้ แล้วถามต่อว่าอาการนี้เกิดซ้ำผ่านเส้นทางการทำงานใด ใครเป็นเจ้าของงาน ใครมีสิทธิ์ตัดสินใจ และจุดไหนที่ระบบต้องพึ่งคนบางคนมากเกินไป",
					"ถ้าคำตอบวนกลับไปที่คนเดิม การอนุมัติเดิม หรือ workflow เดิม แปลว่าปัญหาอาจไม่ใช่เรื่องความสามารถของคน แต่เป็นการออกแบบโครงสร้างที่ทำให้คนต้องทำงานผิดหน้าที่ซ้ำ ๆ",
				],
				table: {
					headers: ["อาการที่เห็น", "สาเหตุที่มักถูกเข้าใจผิด", "สิ่งที่ควรตรวจจริง"],
					rows: [
						["งานช้า", "คนไม่พอ", "workflow มีคอขวดหรือ decision gate ซ้อนกัน"],
						["เจ้าของเหนื่อย", "ทีมไม่รับผิดชอบ", "อำนาจตัดสินใจยังรวมศูนย์อยู่"],
						["ประชุมเยอะ", "สื่อสารไม่ดี", "responsibility และ escalation ไม่ชัด"],
						["software ไม่ช่วย", "ทีมใช้เครื่องมือไม่เป็น", "logic งานก่อนเข้าเครื่องมือยังไม่เสถียร"],
					],
				},
			},
			{
				heading: "ก้าวแรกที่ควรทำก่อนเลือกทางแก้",
				paragraphs: [
					"ก่อนจ้างคน ซื้อระบบ หรือทำ automation ให้ทำแผนที่ปัญหาแบบสั้นก่อนว่าอาการอยู่ตรงไหน สาเหตุชั้นกลางคืออะไร และ root cause อยู่ในคน งาน ระบบ หรืออำนาจตัดสินใจ",
					"นี่คือเหตุผลที่ SE Ocean เริ่มจาก Problem Mapping Session และ Problem Clarity Sprint เพราะก้าวแรกของการแก้ปัญหาที่ดีไม่ใช่เลือกเครื่องมือ แต่คือเห็นให้ชัดว่าปัญหาจริงอยู่ชั้นไหน",
				],
			},
		],
		faqs: [
			{
				question: "จะรู้ได้อย่างไรว่าธุรกิจกำลังแก้ผิดปัญหา",
				answer:
					"ดูว่าปัญหาเดิมกลับมาซ้ำหลังแก้ไปแล้วหรือไม่ ถ้าเพิ่มคน ซื้อเครื่องมือ หรือเปลี่ยน process แล้วอาการยังวนกลับมา root cause มักอยู่ลึกกว่าอาการที่เห็น",
			},
			{
				question: "ปัญหาคนกับปัญหาโครงสร้างต่างกันอย่างไร",
				answer:
					"ปัญหาคนมักเกิดเฉพาะบุคคล แต่ปัญหาโครงสร้างจะเกิดซ้ำแม้เปลี่ยนคน เพราะระบบอำนาจ ความรับผิดชอบ หรือ workflow ยังทำให้พฤติกรรมเดิมเกิดขึ้น",
			},
			{
				question: "ควรวิเคราะห์ปัญหาธุรกิจจากตรงไหนก่อน",
				answer:
					"เริ่มจากอาการที่เกิดซ้ำ แล้วไล่ไปที่ workflow เจ้าของงาน อำนาจตัดสินใจ และจุดที่ต้องพึ่งคนบางคนมากเกินไป",
			},
		],
	},
	{
		slug: "structural-coherence-business",
		title: "Structural Coherence คืออะไร และทำไมธุรกิจที่ดูปกติอาจยังไม่แข็งแรง",
		seoTitle: "Structural Coherence คืออะไร สำหรับธุรกิจ",
		description:
			"Structural coherence คือความสอดคล้องของอำนาจ ความรับผิดชอบ workflow และพฤติกรรมการทำงานจริง ช่วยให้ธุรกิจรู้ว่าระบบแข็งแรงพอรับการเติบโตหรือไม่",
		excerpt:
			"ธุรกิจอาจดูปกติ มียอดขาย มีทีม และมีระบบ แต่ยังไม่แข็งแรงถ้าอำนาจ ความรับผิดชอบ และ workflow ไม่สอดคล้องกัน",
		kicker: "Paritsea to Practice",
		publishedAt: "2026-04-26T09:10:00+07:00",
		updatedAt: "2026-04-26T09:10:00+07:00",
		readingTime: "6 min",
		targetKeyword: "structural coherence คืออะไร",
		secondaryKeywords: [
			"ปัญหาเชิงโครงสร้างในธุรกิจ",
			"structural legitimacy",
			"business structure",
		],
		image: "/articles/structural-coherence-business.svg",
		imageAlt: "แผนภาพ structural coherence เชื่อม authority responsibility workflow และ decision logic",
		summary: [
			"Structural coherence คือสภาพที่สิ่งที่องค์กรประกาศไว้ สิ่งที่คนรับผิดชอบจริง และวิธีที่งานไหลจริงสอดคล้องกัน",
			"ธุรกิจที่มีรายได้หรือใช้ระบบทันสมัยอาจยังไม่ coherent ถ้าอำนาจกับความรับผิดชอบอยู่คนละที่",
			"SE Ocean ใช้แนวคิดนี้จาก Paritsea มาแปลงเป็นการวินิจฉัยธุรกิจที่จับต้องได้",
		],
		sections: [
			{
				heading: "Structural coherence คืออะไร",
				paragraphs: [
					"Structural coherence คือความสอดคล้องภายในของระบบที่จัดระเบียบคน งาน อำนาจ และการตัดสินใจ ในภาษาธุรกิจ มันหมายถึงสิ่งที่องค์กรบอกว่าทำ สิ่งที่ทีมรับผิดชอบจริง และพฤติกรรมการทำงานที่เกิดขึ้นทุกวันต้องไม่ขัดกัน",
					"แนวคิดต้นทางจาก Paritsea มองว่า legitimacy ไม่ได้เกิดจากความนิยม อายุของระบบ หรือการยอมรับจากคนจำนวนมาก แต่เกิดจากความสอดคล้องเชิงโครงสร้าง SE Ocean นำหลักคิดนี้มาใช้กับธุรกิจ: ทางแก้จะชอบธรรมก็ต่อเมื่อโครงสร้างรองรับทางแก้นั้นได้จริง",
				],
			},
			{
				heading: "ทำไมธุรกิจที่ดูปกติอาจยังไม่แข็งแรง",
				paragraphs: [
					"ธุรกิจจำนวนมากยังเดินได้เพราะมีคนคอยแบก ไม่ใช่เพราะระบบแข็งแรง เจ้าของตอบทุกคำถาม ผู้จัดการไล่ตามทุกงาน หรือทีมเก่งบางคนคอยเชื่อมรอยต่อที่ระบบไม่ได้ออกแบบไว้",
					"เมื่อธุรกิจยังเล็ก สิ่งนี้อาจดูเหมือนความคล่องตัว แต่เมื่อทีมโตขึ้น มันจะกลายเป็นคอขวด ความเครียด และการตัดสินใจที่ไม่กระจายตัว",
				],
				table: {
					headers: ["สิ่งที่ดูเหมือนปกติ", "ความไม่ coherent ที่ซ่อนอยู่", "ผลลัพธ์เมื่อธุรกิจโต"],
					rows: [
						["เจ้าของอนุมัติเร็ว", "authority ไม่กระจาย", "ทุกเรื่องกลับมาที่เจ้าของ"],
						["ทีมช่วยกันทำทุกอย่าง", "responsibility ไม่ชัด", "งานซ้ำ งานหลุด และโทษกันยาก"],
						["ใช้เครื่องมือหลายตัว", "workflow ก่อนเข้าเครื่องมือไม่ชัด", "ข้อมูลกระจัดกระจายกว่าเดิม"],
						["ประชุมแก้ปัญหาได้", "decision logic ไม่ฝังในระบบ", "ประชุมเพิ่มตามจำนวนปัญหา"],
					],
				},
			},
			{
				heading: "Structural coherence ต่างจากความมีระเบียบอย่างไร",
				paragraphs: [
					"ความมีระเบียบอาจหมายถึงมี SOP, org chart, KPI หรือ software ครบ แต่ structural coherence ถามลึกกว่านั้นว่าเอกสารเหล่านั้นตรงกับพฤติกรรมจริงหรือไม่ ใครมีอำนาจจริง ใครรับผิดชอบจริง และงานไหลตามระบบจริงหรือเปล่า",
					"องค์กรที่มีเอกสารครบแต่คนยังต้องถามเจ้าของทุกเรื่อง ยังไม่ coherent เพราะ declared function และ operational behavior ไม่ตรงกัน",
				],
			},
			{
				heading: "จะเริ่มตรวจ structural coherence อย่างไร",
				paragraphs: [
					"เริ่มจากเลือกปัญหาที่เกิดซ้ำหนึ่งเรื่อง แล้วไล่เส้นทางตั้งแต่ต้นจนจบ: ใครเริ่มงาน ใครรับช่วง ใครอนุมัติ ใครแก้ exception และใครต้องรับผลเมื่อเกิดปัญหา",
					"ถ้าไม่สามารถตอบได้ชัดว่าความรับผิดชอบและอำนาจอยู่ตรงไหน ธุรกิจยังไม่ควรรีบเพิ่มเครื่องมือหรือเพิ่มคน เพราะทางแก้ใหม่จะเข้าไปอยู่บนโครงสร้างที่ยังไม่พร้อม",
				],
			},
		],
		faqs: [
			{
				question: "Structural coherence สำคัญกับธุรกิจอย่างไร",
				answer:
					"มันช่วยบอกว่าธุรกิจมีโครงสร้างที่รองรับการเติบโต การตัดสินใจ และการเปลี่ยนแปลงได้จริงหรือไม่ ไม่ใช่แค่ดูว่าตอนนี้ยังทำงานได้อยู่หรือเปล่า",
			},
			{
				question: "ธุรกิจที่ profitable ยังมีปัญหา structural coherence ได้ไหม",
				answer:
					"ได้ รายได้หรือกำไรไม่ได้แปลว่าโครงสร้างสอดคล้อง ธุรกิจอาจกำไรดีแต่พึ่งเจ้าของมากเกินไปหรือใช้คนบางคนแบกความไม่ชัดเจนไว้",
			},
			{
				question: "Structural coherence เกี่ยวกับ automation อย่างไร",
				answer:
					"Automation จะขยาย logic ที่มีอยู่ ถ้า logic เดิมไม่ coherent ระบบอัตโนมัติจะทำให้ความไม่ชัดเจนเร็วขึ้นและแข็งตัวขึ้น",
			},
		],
	},
	{
		slug: "founder-bottleneck",
		title: "เจ้าของธุรกิจต้องตัดสินใจทุกเรื่อง: สัญญาณ Founder Bottleneck",
		seoTitle: "เจ้าของธุรกิจต้องตัดสินใจทุกเรื่อง: Founder Bottleneck",
		description:
			"สัญญาณ founder bottleneck และวิธีเริ่มลดการพึ่งเจ้าของธุรกิจ ด้วย authority mapping, responsibility mapping และ decision flow ที่ชัดขึ้น",
		excerpt:
			"ถ้าทุกเรื่องต้องรอเจ้าของ ธุรกิจไม่ได้ติดที่ทีมไม่เก่งเสมอไป แต่อาจติดที่อำนาจตัดสินใจยังไม่ได้ถูกออกแบบให้กระจายตัว",
		kicker: "Authority Mapping",
		publishedAt: "2026-04-26T09:20:00+07:00",
		updatedAt: "2026-04-26T09:20:00+07:00",
		readingTime: "7 min",
		targetKeyword: "เจ้าของธุรกิจต้องตัดสินใจทุกเรื่อง",
		secondaryKeywords: [
			"founder bottleneck",
			"วิธีลดการพึ่งพาเจ้าของธุรกิจ",
			"authority mapping",
		],
		image: "/articles/founder-bottleneck.svg",
		imageAlt: "แผนภาพ founder bottleneck ที่ทุก decision flow ไหลกลับมาหาเจ้าของธุรกิจ",
		summary: [
			"Founder bottleneck เกิดเมื่อการตัดสินใจที่ควรกระจายอยู่ในทีมยังไหลกลับมาหาเจ้าของ",
			"ปัญหานี้มักถูกเข้าใจผิดว่าเป็นทีมไม่รับผิดชอบ ทั้งที่จริงอาจเป็น authority design ที่ไม่ชัด",
			"ทางออกไม่ใช่ปล่อยมือทันที แต่คือออกแบบ decision threshold และ escalation path ให้ชัด",
		],
		sections: [
			{
				heading: "Founder bottleneck คืออะไร",
				paragraphs: [
					"Founder bottleneck คือภาวะที่เจ้าของธุรกิจกลายเป็นจุดผ่านของการตัดสินใจมากเกินไป งานจึงไม่เดินถ้าเจ้าของยังไม่เห็น ไม่อนุมัติ หรือไม่ตัดสินใจแทนทีม",
					"ปัญหานี้ไม่ได้แปลว่าเจ้าของควรถอยออกจากทุกเรื่องทันที แต่แปลว่าธุรกิจต้องแยกให้ชัดว่าเรื่องใดต้องใช้ judgement ของเจ้าของจริง และเรื่องใดควรถูกตัดสินใจได้ในชั้นทีม",
				],
			},
			{
				heading: "สัญญาณว่าเจ้าของกลายเป็นคอขวด",
				paragraphs: [
					"สัญญาณที่ชัดที่สุดคือทีมดูเหมือนทำงานได้ แต่ทุกงานสำคัญต้องกลับมาถามเจ้าของก่อนเสมอ เมื่อเจ้าของไม่ว่าง งานหยุด เมื่อเจ้าของลงไปคุม งานกลับมาเดิน",
				],
				bullets: [
					"ทีมถามเรื่องเดิมซ้ำ เพราะไม่รู้ว่าตัดสินใจเองได้ถึงระดับไหน",
					"ผู้จัดการมีความรับผิดชอบ แต่ไม่มี authority เพียงพอ",
					"เจ้าของต้องคอยแปล priority ให้ทุกทีม",
					"ปัญหาเล็ก escalate ขึ้นมาสูงเกินจำเป็น",
					"การจ้าง senior เพิ่มไม่ได้ลดภาระตัดสินใจของเจ้าของ",
				],
			},
			{
				heading: "ทำไมทีมอาจไม่ได้ขาด ownership",
				paragraphs: [
					"หลายธุรกิจรีบสรุปว่าทีมไม่รับผิดชอบ แต่ถ้าทีมไม่รู้ว่าตัวเองมีสิทธิ์ตัดสินใจอะไรได้บ้าง ownership จะเกิดได้ยาก ความรับผิดชอบที่ไม่มีอำนาจรองรับมักกลายเป็นความระวังตัว ไม่ใช่ความเป็นเจ้าของ",
					"SE Ocean จึงตรวจ authority และ responsibility พร้อมกัน เพราะถ้าสองสิ่งนี้ไม่ตรงกัน ทีมจะรับผิดชอบบนกระดาษ แต่ตัดสินใจจริงไม่ได้",
				],
				table: {
					headers: ["อาการ", "สาเหตุเชิงโครงสร้าง", "ก้าวแรก"],
					rows: [
						["ทีมรอถามเจ้าของ", "decision threshold ไม่ชัด", "กำหนดระดับการตัดสินใจที่ทีมทำเองได้"],
						["ผู้จัดการไม่กล้าตัดสินใจ", "authority น้อยกว่า responsibility", "ทำ authority mapping"],
						["งานสำคัญติดคนเดียว", "escalation path รวมศูนย์", "ออกแบบเส้นทาง escalation ใหม่"],
						["เจ้าของต้องตามทุกงาน", "ไม่มี operating rhythm ที่ถือ accountability", "ตั้ง review cadence ที่ไม่ใช่การไล่ตามรายวัน"],
					],
				},
			},
			{
				heading: "เริ่มลดการพึ่งเจ้าของอย่างไร",
				paragraphs: [
					"อย่าเริ่มด้วยการประกาศว่าให้ทีมตัดสินใจเอง เพราะถ้าไม่มีกรอบ ทีมจะตีความไม่ตรงกัน ให้เริ่มจากแผนที่การตัดสินใจ 10-15 เรื่องที่เกิดซ้ำ แล้วระบุว่าเรื่องไหนเจ้าของต้องถือ เรื่องไหนผู้จัดการถือ และเรื่องไหนทีมตัดสินใจได้เอง",
					"จากนั้นกำหนดเงื่อนไข escalation เช่น งบเกินเท่าไร ความเสี่ยงระดับไหน หรือกระทบลูกค้ากลุ่มใดจึงต้องขึ้นมาหาเจ้าของ วิธีนี้ลด bottleneck โดยไม่ทิ้งความเสี่ยงไว้กับทีมแบบลอย ๆ",
				],
			},
		],
		faqs: [
			{
				question: "ถ้าเจ้าของธุรกิจเป็น bottleneck ควรแก้อะไรก่อน",
				answer:
					"เริ่มจากทำแผนที่การตัดสินใจที่เกิดซ้ำ ระบุว่าเรื่องใดต้องใช้เจ้าของจริง และเรื่องใดสามารถกระจาย authority ลงไปให้ทีมได้",
			},
			{
				question: "Founder bottleneck เกิดจากทีมไม่เก่งหรือไม่",
				answer:
					"ไม่เสมอไป หลายครั้งเกิดจาก authority และ responsibility ไม่สอดคล้องกัน ทีมมีหน้าที่แต่ไม่มีสิทธิ์ตัดสินใจเพียงพอ",
			},
			{
				question: "จ้างผู้จัดการเพิ่มจะช่วยลด founder bottleneck ไหม",
				answer:
					"ช่วยได้ถ้ามีอำนาจและขอบเขตตัดสินใจชัด แต่ถ้าจ้างมาแล้วทุกเรื่องยังต้องกลับไปหาเจ้าของ คอขวดเดิมจะยังอยู่",
			},
		],
	},
	{
		slug: "tool-not-the-problem",
		title: "เครื่องมือไม่ใช่ปัญหา: ทำไม Software ใหม่มักเปิดโปงโครงสร้างเดิม",
		seoTitle: "เครื่องมือไม่ใช่ปัญหา: Software เปิดโปงโครงสร้างเดิม",
		description:
			"ทำไมซื้อ software แล้วปัญหาธุรกิจยังอยู่ และวิธีตรวจ workflow, ownership และ decision logic ก่อนลงทุนระบบใหม่",
		excerpt:
			"Software ใหม่ไม่ค่อยสร้างปัญหาใหม่ มันมักทำให้ความไม่ชัดเจนเดิมเห็นชัดขึ้น เร็วขึ้น และเถียงกันยากขึ้น",
		kicker: "Before Tools",
		publishedAt: "2026-04-26T09:30:00+07:00",
		updatedAt: "2026-04-26T09:30:00+07:00",
		readingTime: "6 min",
		targetKeyword: "software ไม่ช่วยแก้ปัญหาธุรกิจ",
		secondaryKeywords: [
			"ที่ปรึกษาก่อนซื้อระบบ ERP",
			"ก่อนซื้อ software ธุรกิจ",
			"workflow audit",
		],
		image: "/articles/tool-not-the-problem.svg",
		imageAlt: "แผนภาพ software ใหม่ที่เผยให้เห็น workflow และ ownership ที่ไม่ชัด",
		summary: [
			"เครื่องมือใหม่มักเปิดโปงความไม่ชัดเจนเดิม เช่น owner งานไม่ชัด ข้อมูลไม่ตรง หรือ decision gate ซ้อนกัน",
			"ก่อนซื้อ software ควรตรวจ workflow จริง ไม่ใช่ workflow ใน slide",
			"ถ้าโครงสร้างงานยังไม่ coherent ระบบใหม่จะทำให้ปัญหาถูกบันทึกและส่งต่อเร็วขึ้น",
		],
		sections: [
			{
				heading: "ทำไมซื้อ software แล้วปัญหายังอยู่",
				paragraphs: [
					"Software ไม่ได้แก้ความไม่ชัดเจนเชิงโครงสร้างโดยอัตโนมัติ ถ้าทีมยังไม่รู้ว่าใครเป็นเจ้าของข้อมูล ใครอนุมัติ exception หรือ workflow จริงเริ่มและจบตรงไหน ระบบใหม่จะรับความไม่ชัดเจนนั้นเข้าไปด้วย",
					"นี่คือแนวคิดเดียวกับ Paritsea Method: tools are rarely the problem; they reveal it. เครื่องมือใหม่มักไม่ได้ทำให้ระบบพัง แต่มันทำให้สิ่งที่พังอยู่แล้วเห็นชัดขึ้น",
				],
			},
			{
				heading: "เครื่องมือเปิดโปงอะไรในธุรกิจ",
				paragraphs: [
					"เมื่อ software เข้ามา สิ่งที่เคยแก้กันด้วยแชต โทรศัพท์ หรือความจำของคนบางคนจะต้องกลายเป็น field, status, workflow และ permission ทันที จุดที่ไม่เคยชัดจึงเริ่มปะทะกัน",
				],
				bullets: [
					"ใครเป็นเจ้าของข้อมูลลูกค้าจริง",
					"สถานะงานแต่ละขั้นหมายความว่าอะไร",
					"ใครมีสิทธิ์เปลี่ยนข้อมูลหรืออนุมัติ exception",
					"งานที่เคยลัดขั้นตอนควรถูกบันทึกอย่างไร",
					"ข้อมูลจากทีมขาย ทีมปฏิบัติการ และการเงินใช้ logic เดียวกันหรือไม่",
				],
			},
			{
				heading: "ก่อนซื้อระบบใหม่ควรตรวจอะไร",
				paragraphs: [
					"ให้ตรวจระบบงานปัจจุบันก่อนเลือก vendor โดยไม่ต้องเริ่มจาก feature list เริ่มจาก workflow จริงที่ทีมใช้อยู่ แล้วแยกว่าอะไรเป็น process ที่ควรรักษา อะไรเป็น workaround และอะไรเป็น distortion ที่ถูกทำซ้ำจนกลายเป็นเรื่องปกติ",
				],
				table: {
					headers: ["สิ่งที่ควรถาม", "เหตุผล", "ถ้าตอบไม่ได้จะเกิดอะไร"],
					rows: [
						["ใครเป็น owner ของแต่ละข้อมูล", "ระบบต้องมี source of truth", "ข้อมูลซ้ำและโทษกันข้ามทีม"],
						["ใครอนุมัติ exception", "ระบบต้องรู้ decision path", "งานค้างในสถานะที่ไม่มีเจ้าของ"],
						["workflow จริงต่างจาก SOP ตรงไหน", "ระบบต้องรับ reality ไม่ใช่ slide", "ทีมกลับไปใช้แชตนอกระบบ"],
						["อะไรไม่ควร automate ตอนนี้", "บาง logic ยังไม่พร้อม", "automation ขยาย defect เดิม"],
					],
				},
			},
			{
				heading: "ทางออกไม่ใช่หยุดซื้อเครื่องมือ แต่คือตรวจให้ถูกชั้น",
				paragraphs: [
					"SE Ocean ไม่ได้ต่อต้าน software หรือ automation ตรงกันข้าม เครื่องมือมีประโยชน์มากเมื่อโครงสร้างรองรับมันได้ แต่ถ้ายังไม่รู้ว่า logic งานจริงคืออะไร การเลือกเครื่องมือจะกลายเป็นการเดา",
					"ก้าวที่คุ้มกว่าคือทำ workflow audit หรือ problem mapping ก่อน เพื่อให้รู้ว่าระบบใหม่ควร formalize อะไร และไม่ควร formalize อะไรในตอนนี้",
				],
			},
		],
		faqs: [
			{
				question: "ทำไมซื้อ software แล้วปัญหาธุรกิจยังอยู่",
				answer:
					"เพราะ software formalize workflow ที่มีอยู่ ถ้า workflow, ownership หรือ decision logic ยังไม่ชัด ระบบใหม่จะพาความไม่ชัดเจนนั้นเข้าไปด้วย",
			},
			{
				question: "ก่อนซื้อ ERP หรือ CRM ควรตรวจอะไร",
				answer:
					"ควรตรวจ workflow จริง owner ของข้อมูล decision path และ exception ที่เกิดซ้ำก่อนเลือก feature หรือ vendor",
			},
			{
				question: "Workflow audit ช่วยก่อนซื้อ software อย่างไร",
				answer:
					"ช่วยแยกว่าอะไรควรถูกทำให้เป็นระบบ อะไรเป็น workaround และอะไรยังไม่ควรถูก automate จนกว่าจะออกแบบโครงสร้างใหม่",
			},
		],
	},
	{
		slug: "automation-readiness-before-tools",
		title: "ก่อนทำ Automation ต้องตรวจอะไรบ้าง",
		seoTitle: "ก่อนทำ Automation ต้องตรวจอะไรบ้าง",
		description:
			"Automation readiness checklist สำหรับธุรกิจที่อยากลดงานซ้ำ แต่ไม่อยาก automate workflow ที่ยังไม่ชัดหรือขยายปัญหาเดิมให้ใหญ่ขึ้น",
		excerpt:
			"Automation ที่ดีไม่ได้เริ่มจากเลือกเครื่องมือ แต่เริ่มจากตรวจว่างานนั้นมี logic, owner, exception และ governance ชัดพอจะถูกทำให้เป็นระบบหรือยัง",
		kicker: "Automation Readiness",
		publishedAt: "2026-04-26T09:40:00+07:00",
		updatedAt: "2026-04-26T09:40:00+07:00",
		readingTime: "7 min",
		targetKeyword: "ก่อนทำ automation ต้องเตรียมอะไร",
		secondaryKeywords: [
			"automation readiness checklist",
			"ที่ปรึกษา automation readiness",
			"AI readiness assessment",
		],
		image: "/articles/automation-readiness-before-tools.svg",
		imageAlt: "แผนภาพ automation readiness ตรวจ workflow owner exception และ governance ก่อนทำระบบอัตโนมัติ",
		summary: [
			"ก่อนทำ automation ต้องตรวจว่า workflow ชัด owner ชัด decision rule ชัด และ exception ถูกจัดการได้",
			"งานที่ยังต้องใช้ความกลัว การตาม หรือความจำของคนบางคนยังไม่พร้อม automate",
			"Automation readiness คือการลดความเสี่ยงก่อนลงทุน ไม่ใช่การทำให้โปรเจกต์ช้าลง",
		],
		sections: [
			{
				heading: "Automation readiness คืออะไร",
				paragraphs: [
					"Automation readiness คือการประเมินว่างานหรือ workflow หนึ่งพร้อมถูกทำให้เป็นระบบอัตโนมัติหรือยัง ไม่ใช่ดูแค่ว่ามีเครื่องมือทำได้หรือไม่ แต่ดูว่า logic ของงานชัดพอหรือยัง",
					"ถ้างานยังต้องอาศัยคนคอยจำ คอยเตือน คอยกลัวพลาด หรือคอยตัดสินใจแบบไม่มีเกณฑ์ Automation จะไม่ได้ลดปัญหา แต่มักทำให้ปัญหาเคลื่อนที่เร็วขึ้น",
				],
			},
			{
				heading: "ก่อนทำ automation ต้องตรวจ 5 เรื่อง",
				paragraphs: [
					"การตรวจ readiness ควรเริ่มจาก workflow จริง ไม่ใช่จาก demo ของเครื่องมือ เพราะ demo แสดงสิ่งที่ระบบทำได้ แต่ไม่ได้บอกว่างานของคุณพร้อมให้ระบบทำหรือไม่",
				],
				bullets: [
					"Workflow: ขั้นตอนจริงมีจุดเริ่ม จุดจบ และสถานะชัดหรือไม่",
					"Owner: ใครรับผิดชอบงาน ข้อมูล และผลลัพธ์ในแต่ละช่วง",
					"Decision rule: ระบบควรตัดสินใจอะไรเอง และอะไรต้องให้คนตัดสินใจ",
					"Exception: กรณีพิเศษเกิดบ่อยแค่ไหน และใครมีอำนาจจัดการ",
					"Governance: จะตรวจสอบ แก้ไข และหยุด automation อย่างไรเมื่อเกิดปัญหา",
				],
			},
			{
				heading: "งานแบบไหนยังไม่ควร automate",
				paragraphs: [
					"งานที่ยังไม่มีนิยามชัด ไม่รู้ owner หรือมี exception สูงเกินไป ควรถูกวิเคราะห์ก่อน ไม่ใช่ automate ทันที โดยเฉพาะงานที่เกี่ยวกับลูกค้า เงิน การอนุมัติ หรือข้อมูลที่กระทบหลายทีม",
				],
				table: {
					headers: ["สัญญาณ", "ความเสี่ยงถ้า automate", "สิ่งที่ควรทำก่อน"],
					rows: [
						["สถานะงานตีความไม่ตรงกัน", "ระบบส่งงานผิดขั้น", "นิยามสถานะและ handoff ใหม่"],
						["ต้องถามหัวหน้าทุก exception", "automation หยุดบ่อย", "กำหนด decision rule และ escalation"],
						["ข้อมูลเจ้าของไม่ชัด", "ไม่มีใครแก้ข้อมูลผิด", "ทำ data ownership map"],
						["ทีมยังทำ workaround นอกระบบ", "ระบบถูกเลี่ยง", "ตรวจว่าทำไม workflow จริงต่างจาก SOP"],
					],
				},
			},
			{
				heading: "Automation ที่ดีควรเริ่มจากการวินิจฉัย",
				paragraphs: [
					"Automation ไม่ใช่รางวัลของธุรกิจที่มีเครื่องมือพร้อม แต่เป็นผลลัพธ์ของ workflow ที่เข้าใจตัวเองพอ SE Ocean จึงเริ่มจาก structural diagnosis ก่อนดู solution เพื่อแยกว่างานไหนพร้อม automate งานไหนต้อง redesign และงานไหนควรปล่อยให้มนุษย์ตัดสินใจต่อไป",
					"ถ้าธุรกิจเริ่มจากคำถามว่า 'เราจะ automate อะไรดี' คำตอบมักวนไปที่งานที่น่าเบื่อที่สุด แต่คำถามที่ดีกว่าคือ 'งานไหนมี logic ชัดพอให้ automate แล้วไม่สร้างความเสี่ยงใหม่'",
				],
			},
		],
		faqs: [
			{
				question: "ก่อนทำ automation ต้องเตรียมอะไร",
				answer:
					"ต้องเตรียม workflow map, owner ของงาน, decision rules, exception rules และ governance ว่าจะตรวจสอบหรือแก้ automation อย่างไร",
			},
			{
				question: "ธุรกิจพร้อมทำ automation ดูจากอะไร",
				answer:
					"ดูจากความชัดของ workflow ความถี่ของ exception ความชัดของเจ้าของงาน และความสามารถในการตรวจสอบผลลัพธ์หลัง automate",
			},
			{
				question: "Automation readiness ต่างจาก AI readiness อย่างไร",
				answer:
					"Automation readiness เน้น workflow และ rule ที่พร้อมทำซ้ำ ส่วน AI readiness เพิ่มเรื่องข้อมูล ความเสี่ยง การกำกับดูแล และขอบเขตการตัดสินใจของ AI",
			},
		],
	},
];

export const articlesBySlug = Object.fromEntries(
	articles.map((article) => [article.slug, article]),
) as Record<string, Article>;

for (const article of articles) {
	const slugWordCount = article.slug.split("-").length;

	if (article.slug.length > ARTICLE_SLUG_MAX_LENGTH) {
		throw new Error(
			`Article slug "${article.slug}" is longer than ${ARTICLE_SLUG_MAX_LENGTH} characters.`,
		);
	}
	if (
		slugWordCount < ARTICLE_SLUG_MIN_WORDS ||
		slugWordCount > ARTICLE_SLUG_MAX_WORDS
	) {
		throw new Error(
			`Article slug "${article.slug}" must use ${ARTICLE_SLUG_MIN_WORDS}-${ARTICLE_SLUG_MAX_WORDS} short words.`,
		);
	}
	if (!articleSlugPattern.test(article.slug)) {
		throw new Error(
			`Article slug "${article.slug}" must use lowercase ASCII words separated by hyphens.`,
		);
	}
}
