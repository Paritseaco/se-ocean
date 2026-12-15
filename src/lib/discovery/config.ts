export type Language = "th" | "en";
export type Copy = readonly [string, string];
export const version = "2026-12-07.1";
export const common: Copy[][] = [
  [["ชื่อองค์กรหรือโครงการ (ถ้าต้องการระบุ)", "Organisation or project name (optional)"], ["ประเภทธุรกิจ ขนาดทีม และระบบที่ใช้อยู่", "Business type, team size and existing systems"]],
  [["ปัญหาหลัก เกิดขึ้นที่ไหน บ่อยแค่ไหน และกระทบใคร", "Main problem, where it occurs, how often and who is affected"], ["สิ่งที่เคยลองและข้อจำกัด", "Previous attempts and limitations"]],
  [["ผลที่ต้องการและสิ่งสำคัญที่สุด", "Desired outcome and top priority"], ["จะวัดความสำเร็จอย่างไร", "How will you measure success?"]],
  [],
  [["เวลา งบประมาณ และความพร้อมของข้อมูล", "Timing, budget and data readiness"], ["ผู้เกี่ยวข้อง ผู้อนุมัติ และข้อกำหนดด้านข้อมูล", "Stakeholders, approval and data requirements"]],
];
export const topics = {
  systems: { title: ["ระบบและวิธีทำงาน", "Systems and workflows"], questions: [["งานติดที่ขั้นตอนใด ใครรับผิดชอบ และส่งต่อให้ใคร", "Where does work stall, who owns it and who receives it?"], ["ข้อมูล ระบบ หรือสิทธิ์อนุมัติส่วนใดต้องเชื่อมกัน", "Which data, systems or approval responsibilities need alignment?"]] },
  transformation: { title: ["ปรับโครงสร้างและวิธีทำงาน", "Organisational transformation"], questions: [["โครงสร้างและบทบาทใดต้องเปลี่ยน เพราะอะไร", "Which structures and roles need to change, and why?"], ["ใครได้รับผลกระทบ และมีความเสี่ยงอะไรระหว่างเปลี่ยนผ่าน", "Who is affected, and what are the transition risks?"]] },
  automation: { title: ["AI และ Automation", "AI and automation"], questions: [["งานซ้ำ ระบบที่ใช้ ปริมาณงาน และแหล่งข้อมูล", "Recurring tasks, systems, volumes and data sources"], ["ขั้นใดต้องให้คนตรวจ และข้อมูลใดต้องจำกัดการเข้าถึง", "Where is human approval needed, and which data needs restricted access?"]] },
  governance: { title: ["การตัดสินใจและการกำกับดูแล", "Decision systems and governance"], questions: [["ใช้ตัวชี้วัดอะไร ข้อมูลมาจากไหน และใครรับผิดชอบ", "What metrics are used, where do they come from and who owns them?"], ["การตัดสินใจหรือการอนุมัติใดที่ต้องปรับ", "Which decisions or approvals need improvement?"]] },
  intervention: { title: ["จัดการสถานการณ์ซับซ้อน", "Structural intervention"], questions: [["อะไรต้องแก้ก่อน และการรอมีผลกระทบอย่างไร", "What needs attention first, and what happens if it waits?"], ["ใครตัดสินใจได้ และมีข้อจำกัดอะไรระหว่างดำเนินการ", "Who can decide and what constraints apply during the intervention?"]] },
  search: { title: ["SEO / AEO / GEO", "SEO / AEO / GEO"], questions: [["เว็บไซต์ หน้าสำคัญ กลุ่มลูกค้า และตลาดเป้าหมาย", "Website, priority pages, target audience and market"], ["ข้อมูล Search Console เนื้อหา และคำถามที่ลูกค้ายังหาคำตอบไม่เจอ", "Search Console data, existing content and unanswered customer questions"]] },
  ecommerce: { title: ["พัฒนาระบบอีคอมเมิร์ซ", "E-commerce system development"], questions: [["สินค้า ตัวเลือก หมวดหมู่ กลุ่มลูกค้า และปริมาณคำสั่งซื้อ", "Products, variants, categories, customers and order volume"], ["หน้าร้าน ภาษา การชำระเงิน การคืนเงิน และการจัดส่ง", "Storefront, languages, payments, refunds and shipping"], ["คำค้น เนื้อหา และสิ่งที่ต้องการวัด", "Search queries, content and measurement needs"]] },
} as const satisfies Record<string, {title: Copy; questions: readonly Copy[]}>;
export type Topic = keyof typeof topics;
export function topicFor(slug: string): Topic {
  if (slug.includes("ecommerce")) return "ecommerce";
  if (slug.includes("search")) return "search";
  if (/ai-workflow|automation|implementation|integration/.test(slug)) return "automation";
  if (/operating-model|transformation|new-work/.test(slug)) return "transformation";
  if (/crisis|navigation/.test(slug)) return "intervention";
  if (/decision|governance|performance|strategy/.test(slug)) return "governance";
  return "systems";
}
export const packages = [
  { id: "essential", name: "Essential", total: 25000, revisions: 1, warranty: 30,
    scope: ["หน้าร้านมาตรฐาน, EmDash CMS, ตะกร้าและ Guest Checkout, จัดการคำสั่งซื้อ, Hosted Checkout 1 รายและแอดมินตรวจยอด, SEO พื้นฐาน, Product Structured Data, Search Console, Cloudflare และอบรมส่งมอบ", "Standard responsive storefront, EmDash CMS, cart and guest checkout, order management, one hosted checkout and manual confirmation, basic SEO and product structured data, Search Console, Cloudflare, training and handover"] },
  { id: "business", name: "Business", total: 39000, revisions: 2, warranty: 45,
    scope: ["รวม Essential เพิ่ม Custom UX, ยืนยันยอดผ่าน API และ Webhook 1 ราย, แจ้งเตือน LINE OA 1 บัญชี, GEO/AEO เบื้องต้น, วิเคราะห์คำค้น 1 หมวด, FAQ 1 แม่แบบ, metadata และการวัดผล", "Includes Essential plus custom UX, automated payment via one provider API and webhook, one LINE OA, initial GEO/AEO, search intent for one category, one FAQ template, metadata and measurement"] },
  { id: "intelligent", name: "Intelligent", total: 59000, revisions: 2, warranty: 60,
    scope: ["รวม Business เพิ่มสต็อกและแดชบอร์ดพื้นฐาน, GEO/AEO เพิ่มเติม, วิเคราะห์คำค้น 2 หมวด, FAQ สูงสุด 3 แม่แบบ และ Automation 1 งานย่อย", "Includes Business plus basic stock and dashboard, expanded GEO/AEO and measurement, two search intent categories, up to three FAQ templates and one scoped automation task"] },
] as const;
export const features = [
  { id: "custom-ux", level: 1, label: ["ออกแบบหน้าร้านเฉพาะ", "Custom storefront UX"] },
  { id: "payment-api", level: 1, label: ["ยืนยันการชำระเงินอัตโนมัติ", "Automatic payment confirmation"] },
  { id: "line", level: 1, label: ["แจ้งเตือนผ่าน LINE OA", "LINE OA notifications"] },
  { id: "geo", level: 1, label: ["ตั้งค่า GEO / AEO", "GEO / AEO setup"] },
  { id: "stock", level: 2, label: ["ระบบสต็อกและแดชบอร์ด", "Stock and sales dashboard"] },
  { id: "automation", level: 2, label: ["Automation เพิ่มเติม", "Additional automation"] },
  { id: "custom", level: 3, label: ["ERP หลายคลัง Marketplace หรือสมาชิกซับซ้อน", "ERP, multiple warehouses, marketplace or complex membership"] },
] as const;
export function match(ids: string[]) {
  const selected = features.filter(feature => ids.includes(feature.id));
  const level = Math.max(0, ...selected.map(feature => feature.level));
  return { level, selected };
}

export type Pricing =
  | { mode: "fixed-package"; currency: "THB"; packages: typeof packages; depositPercent: number }
  | { mode: "starting-from"; currency: "THB"; minimum: number }
  | { mode: "estimated-range"; currency: "THB"; minimum: number; maximum: number }
  | { mode: "custom-quotation" | "discovery-required"; currency: "THB" };

const pricingByTopic: Partial<Record<Topic, Pricing>> = {
  ecommerce: {mode: "fixed-package", currency: "THB", packages, depositPercent: 50},
};
export function pricingFor(topic: Topic): Pricing {
  return pricingByTopic[topic] ?? {mode: "discovery-required", currency: "THB"};
}
export function paymentSchedule(total: number, depositPercent: number) {
  const deposit = Math.round(total * depositPercent) / 100;
  return {deposit, final: total - deposit};
}
