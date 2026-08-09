# SE Ocean Validation Runbook 2026

สถานะ: optional learning loop / ไม่ใช่เงื่อนไขก่อนเปิดตัว

เอกสารนี้เป็น learning loop ภายหลังการเปิดตัวของ [se-ocean-positioning-and-service-strategy-2026.md](./se-ocean-positioning-and-service-strategy-2026.md) ไม่ใช่ launch gate และไม่ใช่หลักฐานว่ามีผู้ซื้อจริงเข้าร่วมแล้ว

ช่วงเริ่มต้น SE Ocean ไม่จำเป็นต้องรอ case study, testimonial, ผลงานลูกค้า หรือข้อมูลจากลูกค้าจริง ความน่าเชื่อถือหลักมาจาก personal authority ภายใต้ single-authority model: วิธีมองปัญหา ความแม่นของการแยก observation / hypothesis / unknowns ความรับผิดชอบต่อข้อจำกัด และการไม่ยึดอำนาจการตัดสินใจของลูกค้า

ก่อนมี client evidence ให้ใช้ authority artifacts แทน proof claims:

- signed essays และ decision-gate notes ที่แสดงวิธีคิด
- problem patterns ที่เขียนจาก observation ทั่วไปโดยไม่อ้างลูกค้า
- synthetic system maps ที่ติดป้ายว่าเป็นตัวอย่างสมมติ
- public boundaries ว่าอะไรยังไม่รู้ อะไรไม่รับ และเมื่อใดควรหยุดหรือส่งต่อ

ห้ามสร้าง case study ปลอม ใช้ testimonial จำลอง หรือเขียน synthetic example ให้ดูเหมือนผลงานจริง

## Proof-building protocol เมื่อเริ่มมีงานจริง

ไม่ต้องขอรีวิวตรง ๆ เป็นค่าเริ่มต้น เพราะงานของ SE Ocean อาจเกี่ยวข้องกับความเปราะบางและความลับขององค์กร ให้ใช้ลำดับความไว้วางใจนี้แทน:

1. **Private reference** — ขออนุญาตให้ผู้ซื้อที่ผ่านงานแล้วคุยกับ prospective buyer แบบส่วนตัว โดยไม่เผยแพร่ชื่อหรือปัญหา
2. **Anonymous artifact** — ขอใช้ decision trace, system-map excerpt หรือหลักการที่เปลี่ยนวิธีทำงาน โดยลบชื่อและรายละเอียดระบุตัวตน
3. **Client reflection** — ขอคำสะท้อนว่าอะไรชัดขึ้นหรือทำงานได้ดีขึ้น ไม่ขอให้ลูกค้าประกาศว่าเคย “มีปัญหา”
4. **Attributed testimonial / case study** — ทำเมื่อ client ต้องการเปิดเผยและอนุมัติข้อความอย่างชัดเจน
5. **Outcome evidence** — เพิ่มตัวเลขหรือการเปลี่ยนแปลงที่ client ยืนยันได้ พร้อมระบุขอบเขตว่าเป็น client-reported, observed หรือ independently verified

บทสนทนาปิดงานควรใช้ถ้อยคำประมาณนี้: “ถ้าปลอดภัยและเป็นประโยชน์ เราอยากบันทึกว่าอะไรชัดขึ้นหรือทำงานได้ดีขึ้น คุณเลือกได้ว่าจะใช้เป็นข้อมูลส่วนตัว ตัวอย่างนิรนาม คำสะท้อนแบบไม่ระบุชื่อ หรือไม่ใช้เลยก็ได้” การให้ proof ต้องแยกจากการส่งมอบและไม่กระทบความสัมพันธ์หรือสิทธิ์ในการหยุดงาน

เมื่อมี client evidence ให้เก็บ consent scope, approved wording, expiry / review date, anonymity level และสิ่งที่ห้ามเปิดเผยไว้ใน proof register แยกจาก public analytics

## Technology adoption product track

เมื่อมี demand จากองค์กรที่นำ AI หรือเครื่องมือใหม่เข้ามาใช้ ให้พัฒนาเป็นสองรูปแบบภายใต้ positioning เดิม:

- **Human-Centered Technology Adoption Kit** — template / framework แบบซื้อครั้งเดียวสำหรับ role-impact mapping, use-case / non-use-case, human-AI responsibility, workflow experiment และ review log
- **Applied Adoption Lab** — training + working session กับ workflow จริงขององค์กร มี 30-day experiment และ human review rules ไม่ใช่คอร์สเครื่องมือทั่วไปหรือการบังคับใช้

สถานะ implementation: มี public product page แยก Kit / Lab, Working Preview ที่ไม่ส่งคำตอบออกจาก browser, inquiry mapping และ delivery curriculum แล้ว ส่วน checkout/download automation รอ commercial decision เรื่องราคา payment access support versioning และ refund

เกณฑ์ก่อนสร้างเป็น product เต็มรูปแบบคือมี authority artifact ที่อธิบาย method ได้ชัด มีขอบเขตความรับผิดชอบ และพบ pattern ซ้ำจากงานหรือบทสนทนาหลายบริบท โดยไม่ต้องเปิดเผยตัวตนขององค์กร

## สิ่งที่พร้อมแล้วใน product surface

- Problem Language library 8 รูปแบบ
- Problem Naming Tool: `/problem-naming-tool` และ `/th/problem-naming-tool`
- One-Problem Brief: `/one-problem-brief` และ `/th/one-problem-brief`
- Decision Risk Self-Assessment
- Problem pages ที่แยก visible, possible tension, non-proof และ evidence question
- Problem First Read ที่ระบุ participants, duration, fee, output note และ stopping point

## Optional Loop A: Problem-language interviews

ผู้เข้าร่วม: MD, COO หรือ decision owner อย่างน้อย 5 คน จากธุรกิจที่มีปัญหาข้ามทีม

วิธีรัน:

1. ให้เปิด homepage โดยไม่อธิบาย SE Ocean ล่วงหน้า
2. ขอให้เลือกหนึ่งประโยคที่ใกล้กับสิ่งที่เคยเจอ
3. ถามว่า “คุณเรียกสิ่งนี้ว่าอะไรในที่ทำงานของคุณ”
4. ให้เปิด problem page ที่เลือก และถามว่าส่วนใดตรง / ไม่ตรง / รุกล้ำเกินไป
5. บันทึกคำของผู้เข้าร่วม ไม่บันทึกชื่อองค์กรหรือบริบทลับใน analytics

ผ่านเมื่อ:

- อย่างน้อย 4 จาก 5 พบ lived statement ที่ตรงกับประสบการณ์
- อย่างน้อย 4 จาก 5 อธิบายได้ว่า SE Ocean ช่วยเรื่องอะไรโดยไม่ท่องชื่อ category
- อย่างน้อย 4 จาก 5 บอกว่าภาษาคม เคารพสิทธิ์ในการตัดสินใจ และไม่บังคับให้เปิดเผยเกินจำเป็น
- ไม่มีผู้เข้าร่วมรู้สึกว่าต้องเปิดเผยข้อมูลลับ

## Optional Loop B: Narrative and commercial comprehension

ให้ผู้เข้าร่วมชุดใหม่ 5 คนดู homepage → problem page → Problem First Read โดยไม่มีคำอธิบายเพิ่ม

บันทึกคำตอบ 6 ข้อ:

- หน้านี้เริ่มจากอะไร
- SE Ocean ช่วยปัญหาแบบไหน
- ควรทำอะไรต่อ
- ถ้าเริ่มงาน จะกำลังซื้ออะไร
- ต้องเตรียมข้อมูลอะไร
- งานนี้พิสูจน์อะไรไม่ได้

ผ่านเมื่อ 4 จาก 5 ตอบแต่ละข้อได้ถูกทิศทาง และไม่เกิน 1 คนจัด SE Ocean เป็น HR consultant, generic consultant, coaching หรือ technology implementer

## Optional Loop C: Paid Problem First Read pilots

รัน 3 ราย อย่างน้อย 2 problem types และเก็บเวลา:

- pre-read
- session 90 นาที
- analysis
- เขียน 3–5 page note
- clarification และ follow-up

หลังส่ง note ให้ถาม:

- อะไรชัดขึ้น
- อะไรยังไม่ควรสรุป
- งานนี้ต่างจาก consultation ทั่วไปอย่างไร
- ก้าวถัดไปที่รับผิดชอบคืออะไร

ใช้ [Problem First Read Delivery and Learning Record](./templates/problem-first-read-delivery-learning-record.md) แยกจากเอกสารลูกค้า เพื่อเก็บเวลาจริง ความเข้าใจก่อนและหลัง สิ่งที่ถูกนำไปใช้ ผลลัพธ์ที่รับผิดชอบ และ permission boundary โดยไม่เก็บข้อมูลลูกค้าหรือคำเล่าละเอียดอ่อนใน Git

ผ่านเมื่อทั้ง 3 รายอธิบายความชัดเจนที่เพิ่มขึ้นได้, อย่างน้อย 2 รายเห็นความต่างจาก consultation ทั่วไป, และ note ทุกฉบับแยก evidence, hypothesis, unknowns และ recommendation

## Privacy-safe measurement contract

อนุญาตให้วัดเฉพาะ event และ route ต่อไปนี้ โดย event ถูกเก็บใน local `window.dataLayer` เท่านั้นจนกว่า TDR-024 จะอนุมัติ provider, consent และ retention:

- `problem_pattern_viewed`
- `problem_naming_completed`
- `one_problem_brief_printed`
- `assessment_completed`
- `problem_first_read_viewed`
- `inquiry_submitted`

Implementation vocabulary currently also includes `page_viewed`, `problem_path_opened`, `service_path_viewed`, `assessment_started`, `first_read_started`, `apply_started`, `roundtable_interest`, `adoption_offer_interest`, and `partner_referral_opened`. These carry only public path, language, and controlled route vocabulary.

ห้ามส่ง raw text, problem context, email, name, organization, decision narrative หรือ PII เข้า analytics ทุกกรณี ตัววัดจาก human interview และ pilot ต้องเก็บใน research log ที่ควบคุมสิทธิ์แยกจาก public analytics

## Operating rhythm ระหว่าง authority-led launch

รายละเอียดการเลือก ICP, trigger segments, channel roles, target-account scoring, experiment gates และแผน 90 วันอยู่ใน [Market Entry and First-Client System](./se-ocean-market-entry-and-first-client-system-2026.md) หากจำนวนกิจกรรมด้านล่างขัดกับ capacity ระหว่างส่งมอบงานแบบจ่ายเงินจริง ให้รักษาคุณภาพการส่งมอบก่อนและบันทึก trade-off ใน learning log

- problem-language insight 1–2 ชิ้นต่อสัปดาห์
- bilingual anchor article เดือนละ 1 ชิ้น
- target-account outreach 8 รายต่อสัปดาห์
- partner touches ไม่เกิน 3 รายต่อสัปดาห์ โดยตั้งเป้าอย่างน้อย 1 live partner conversation เมื่อมี fit
- authority artifact 1 ชิ้นต่อสัปดาห์ (essay, annotated pattern หรือ decision-gate note)
- decision roundtable ทุก 6 สัปดาห์

สถานะ implementation: มี public Decision Roundtable page ไทย/อังกฤษ, inquiry intent แยก, facilitation runbook, session record และ authority-content board แล้ว การประกาศวันจริงต้องเกิดเมื่อมี cohort 4–8 คนและ scenario ผ่าน privacy review เท่านั้น

ไม่จำเป็นต้องรอ Loop A–C เพื่อเปิดตัวหรือรับงาน ส่วน paid ads และการสรุป conversion ควรตัดสินจากคุณภาพของ message, delivery และข้อมูลที่มีจริงเมื่อเริ่มมี traffic
