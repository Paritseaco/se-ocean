export interface Testimonial {
	before: string;
	after: string;
	advice?: string;
	context?: string;
}

export const testimonials: Testimonial[] = [
	{
		before: "ไม่มั่นใจในทางที่เลือก",
		after: "มีความมั่นใจมากขึ้น",
		advice: "พักผ่อนก่อนตัดสินใจเลือกทางเดินต่อ",
		context: "Life Decision Session",
	},
	{
		before: "สับสนว่าจะทำดีไหม และมีทางไหนอีก",
		after: "เพิ่มความเชื่อมั่นในสิ่งที่ตัวเองคิดไว้ระดับหนึ่งแล้ว",
		advice: "ค่อย ๆ ลอง อย่าทำเยอะ เรียนรู้เก็บข้อมูล และไม่ประมาท",
		context: "Life Decision Session",
	},
	{
		before: "สับสนไม่เข้าใจตัวเอง",
		after: "เห็นว่าหลาย ๆ อย่างปรับได้ แต่ต้องใช้เวลา",
		advice: "ปรับปรุง ปรับตัวได้",
		context: "Life Decision Session",
	},
];
