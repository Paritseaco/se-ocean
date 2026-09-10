export type Language = 'en' | 'th';
export const entryOffers = [
  {
    slug: 'structural-diagnostic-sprint', name: 'Structural Diagnostic Sprint',
    en: {
      label: 'The usual starting point', title: 'Before changing the organisation, examine what is keeping the problem in place.',
      summary: 'For recurring problems, conflicting explanations, unclear responsibility or changes that have not worked.',
      question: 'We have tried to fix this. Why does it keep happening?',
      scope: 'One agreed problem or connected area of work. We define the decision the examination needs to support before widening the scope.',
      inputs: ['Recent examples of the failure, delay or decision', 'Conversations with the people involved in the work', 'Relevant workflow, role, approval and performance records'],
      steps: ['Agree the question, boundaries and access to evidence.', 'Examine accounts against actual work; map dependencies and competing explanations.', 'Review findings with Parit and decide what to test, change, leave alone or examine further.'],
      outputs: ['A map of the problem and the dependencies that may sustain it', 'Findings separated from hypotheses, with evidence gaps made explicit', 'Intervention priorities, things to preserve and a practical next-action note'],
      boundary: 'A bounded examination, not an organisation-wide audit or a guarantee that every cause can be established. Implementation is scoped separately.',
      next: 'The next step may be a small internal test, redesign, implementation, further examination, referral or stopping. There is no automatic follow-on engagement.'
    },
    th: {
      label: 'จุดเริ่มต้นสำหรับปัญหาส่วนใหญ่', title: 'ก่อนเปลี่ยนองค์กร ตรวจให้เข้าใจว่าอะไรทำให้ปัญหายังอยู่',
      summary: 'สำหรับปัญหาที่เกิดซ้ำ แต่ละฝ่ายอธิบายไม่ตรงกัน ความรับผิดชอบไม่ชัด หรือเปลี่ยนไปแล้วแต่ยังไม่ดีขึ้น',
      question: 'เคยแก้ไปแล้ว ทำไมปัญหายังกลับมา?',
      scope: 'เริ่มจากปัญหาหรือพื้นที่งานที่ตกลงร่วมกัน ระบุให้ชัดว่าต้องใช้ผลการตรวจเพื่อตัดสินใจเรื่องใด ก่อนขยายขอบเขต',
      inputs: ['ตัวอย่างล่าสุดของงานที่สะดุด ล่าช้า หรือตัดสินใจไม่ได้', 'การพูดคุยกับคนที่เกี่ยวข้องกับงานจริง', 'ขั้นตอนงาน บทบาท การอนุมัติ และข้อมูลผลการทำงานที่เกี่ยวข้อง'],
      steps: ['ตกลงคำถาม ขอบเขต และข้อมูลที่จะเข้าถึง', 'เทียบคำอธิบายกับงานจริง ดูจุดพึ่งพาและสาเหตุที่เป็นไปได้หลายทาง', 'ทบทวนข้อค้นพบกับปาริศ แล้วเลือกว่าจะทดลอง เปลี่ยน รักษาไว้ หรือตรวจเพิ่มเรื่องใด'],
      outputs: ['แผนภาพปัญหาและจุดพึ่งพาที่อาจทำให้ปัญหาคงอยู่', 'ข้อค้นพบที่แยกจากสมมติฐาน พร้อมระบุข้อมูลที่ยังขาด', 'ลำดับสิ่งที่ควรแก้ สิ่งที่ควรรักษาไว้ และบันทึกขั้นตอนถัดไป'],
      boundary: 'ตรวจภายในขอบเขตที่ตกลง ไม่ใช่การตรวจทั้งองค์กรหรือรับประกันว่าจะพบทุกสาเหตุ งานลงมือสร้างต้องตกลงขอบเขตแยกต่างหาก',
      next: 'อาจจบที่การทดลองเล็ก ๆ ภายในองค์กร ออกแบบใหม่ ลงมือสร้าง ตรวจเพิ่ม ส่งต่อ หรือหยุด โดยไม่มีข้อผูกมัดให้ว่าจ้างต่อ'
    }
  },
  {
    slug: 'ai-workflow-opportunity-scan', name: 'AI Workflow Opportunity Scan',
    en: {
      label: 'When AI is the question', title: 'Find where AI would improve the work—and what needs fixing first.',
      summary: 'For teams considering AI or automation without a clear view of value, readiness and risk.',
      question: 'Where should we actually use AI or automation?',
      scope: 'An agreed workflow or small set of connected workflows, including handoffs, inputs, exceptions and ownership.',
      inputs: ['Examples of routine tasks and difficult exceptions', 'Data availability, permissions and current tools', 'Time, error, volume and quality evidence where available'],
      steps: ['Map how the work happens today and what a useful improvement would mean.', 'Separate automatable tasks from broken steps and judgment that must remain human.', 'Compare opportunities using explicit value assumptions, risks and validation requirements.'],
      outputs: ['An opportunity map: automate, redesign first, retain human judgment or leave alone', 'A shortlist with value assumptions, dependencies and risk boundaries', 'A proposed validation plan and a go / no-go decision for a bounded pilot'],
      boundary: 'The scan does not include production automation or promise a return on investment. A model demonstration is not evidence that a workflow is ready.',
      next: 'Proceed only where the workflow, data and accountability can support a useful test. A recommendation not to automate is a valid outcome.'
    },
    th: {
      label: 'เมื่อโจทย์เริ่มจาก AI', title: 'หาให้ชัดว่า AI ช่วยงานตรงไหน และอะไรต้องแก้ก่อน',
      summary: 'สำหรับทีมที่กำลังคิดเรื่อง AI หรือระบบอัตโนมัติ แต่ยังไม่เห็นความคุ้มค่า ความพร้อม และความเสี่ยงชัดพอ',
      question: 'เราควรใช้ AI หรือระบบอัตโนมัติกับงานไหนจริง ๆ?',
      scope: 'ขั้นตอนงานหนึ่งชุดหรือกลุ่มงานที่เชื่อมกันตามที่ตกลง รวมการส่งต่องาน ข้อมูลตั้งต้น ข้อยกเว้น และผู้รับผิดชอบ',
      inputs: ['ตัวอย่างงานประจำและข้อยกเว้นที่จัดการยาก', 'ข้อมูลที่มี สิทธิ์เข้าถึง และเครื่องมือที่ใช้อยู่', 'เวลา ข้อผิดพลาด ปริมาณงาน และคุณภาพ เท่าที่มีหลักฐาน'],
      steps: ['ดูว่างานเดินอย่างไรในปัจจุบัน และการปรับปรุงแบบไหนจึงจะมีประโยชน์', 'แยกงานที่ทำอัตโนมัติได้ งานที่ต้องแก้ก่อน และจุดที่ยังต้องให้คนใช้ดุลยพินิจ', 'เปรียบเทียบโอกาสจากสมมติฐานเรื่องคุณค่า ความเสี่ยง และสิ่งที่ต้องทดสอบ'],
      outputs: ['แผนที่โอกาส: ทำอัตโนมัติ ออกแบบใหม่ก่อน ให้คนตัดสินใจ หรือคงไว้', 'รายการที่ควรพิจารณา พร้อมสมมติฐานเรื่องคุณค่า เงื่อนไข และความเสี่ยง', 'แผนทดสอบและข้อเสนอว่าควรเริ่มโครงการทดลองหรือไม่'],
      boundary: 'ไม่รวมการสร้างระบบใช้งานจริง และไม่รับประกันผลตอบแทน การสาธิตว่าโมเดลทำได้ยังไม่ยืนยันว่างานพร้อมใช้',
      next: 'เริ่มทดลองเมื่อขั้นตอนงาน ข้อมูล และความรับผิดชอบรองรับได้ การแนะนำว่าไม่ควรทำอัตโนมัติก็เป็นผลลัพธ์ที่มีคุณค่า'
    }
  },
  {
    slug: 'structural-crisis-chaos-room', name: 'Structural Crisis / Chaos Room',
    en: {
      label: 'When the situation cannot wait', title: 'Restore a workable decision path when the organisation is under pressure.',
      summary: 'For decision deadlock, failed restructuring, rapid growth chaos, key-person loss or cross-team breakdown.',
      question: 'The situation is already urgent. What do we do next?',
      scope: 'The immediate organisational situation, the decisions at risk and the authority needed to act. Availability and response arrangements must be confirmed.',
      inputs: ['A concise timeline of what changed and what is failing now', 'Immediate risks, constraints and decisions that cannot wait', 'The people with decision authority and first-hand operational knowledge'],
      steps: ['Triage the situation and agree what needs stabilising first.', 'Establish a shared working picture, explicit unknowns and temporary decision ownership.', 'Support bounded interventions and set review points as new evidence arrives.'],
      outputs: ['A situation brief separating known facts, accounts and unresolved questions', 'Immediate priorities and a temporary decision / escalation map', 'An action record with owners, review triggers and a handover or next-step plan'],
      boundary: 'Urgency changes the pace and scope, not the standard of evidence. This is not a 24/7 emergency service, legal advice or a substitute for specialist incident response.',
      next: 'Once the situation is more stable, decide whether deeper diagnosis or redesign is needed. The client retains authority over operational decisions.'
    },
    th: {
      label: 'เมื่อสถานการณ์รอไม่ได้', title: 'ช่วยให้องค์กรกลับมาตัดสินใจและเดินงานได้ ท่ามกลางความกดดัน',
      summary: 'เมื่อตัดสินใจติดขัด ปรับโครงสร้างแล้วไม่ดีขึ้น โตเร็วเกินระบบ คนสำคัญออก หรือการทำงานข้ามทีมสะดุดหนัก',
      question: 'สถานการณ์เร่งด่วนแล้ว เราควรทำอะไรต่อ?',
      scope: 'สถานการณ์เฉพาะหน้า การตัดสินใจที่เสี่ยง และอำนาจที่ต้องมีเพื่อดำเนินการ ต้องยืนยันความพร้อมและวิธีตอบสนองก่อนเริ่มงาน',
      inputs: ['ลำดับเหตุการณ์สั้น ๆ ว่าอะไรเปลี่ยนและอะไรใช้การไม่ได้ในตอนนี้', 'ความเสี่ยงเร่งด่วน ข้อจำกัด และเรื่องที่รอตัดสินใจไม่ได้', 'ผู้มีอำนาจตัดสินใจและผู้ที่รู้สถานการณ์หน้างานโดยตรง'],
      steps: ['ประเมินสถานการณ์และตกลงว่าเรื่องใดต้องประคองก่อน', 'สร้างภาพสถานการณ์ร่วมกัน ระบุสิ่งที่ยังไม่รู้ และกำหนดผู้ตัดสินใจชั่วคราว', 'ช่วยดำเนินการภายในขอบเขต พร้อมกำหนดจุดทบทวนเมื่อมีหลักฐานใหม่'],
      outputs: ['บันทึกสถานการณ์ที่แยกข้อเท็จจริง คำบอกเล่า และคำถามที่ยังไม่มีคำตอบ', 'ลำดับเรื่องเร่งด่วนและแผนการตัดสินใจหรือส่งต่อเรื่องชั่วคราว', 'บันทึกการดำเนินการ ผู้รับผิดชอบ เงื่อนไขทบทวน และแผนส่งมอบหรือขั้นตอนถัดไป'],
      boundary: 'ความเร่งด่วนเปลี่ยนจังหวะและขอบเขตงาน แต่ไม่ลดมาตรฐานหลักฐาน ไม่ใช่บริการฉุกเฉินตลอด 24 ชั่วโมง คำปรึกษากฎหมาย หรือการรับมือเหตุเฉพาะทาง',
      next: 'เมื่อสถานการณ์เริ่มนิ่ง จึงพิจารณาว่าต้องตรวจหรือออกแบบระบบใหม่ลึกขึ้นหรือไม่ ลูกค้ายังคงเป็นผู้มีอำนาจตัดสินใจเรื่องการดำเนินงาน'
    }
  }
] as const;
export const capabilities = {
 en: [
  ['Diagnose', 'Understand what is actually happening.', 'Systems Diagnosis and Architecture', 'Trace recurring failures across people, information, incentives and decisions. Produce an evidence map and a reasoned intervention brief.'],
  ['Redesign', 'Make responsibility and the work fit together.', 'Organisational Transformation', 'Redesign roles, authority, handoffs and operating models. Test the new arrangement against real work before extending it.'],
  ['Build', 'Turn the design into something people can use.', 'AI Automation and System Implementation', 'Build internal tools, connected workflows and validated automation with human review, acceptance checks and a clear owner.'],
  ['Monitor', 'See when the system needs a decision.', 'Performance, Governance and Decision Systems', 'Connect KPIs to operational reality. Define decision thresholds, review rhythms and signals that call for action.'],
  ['Intervene', 'Help the organisation act when conditions become unstable.', 'Structural Intervention and Chaos Resolution', 'Clarify the immediate situation, stabilise decision ownership and coordinate bounded action during pressure or transition.']
 ],
 th: [
  ['ตรวจให้เข้าใจ', 'ดูว่าอะไรเกิดขึ้นจริง', 'Systems Diagnosis and Architecture', 'ตามรอยปัญหาที่เกิดซ้ำผ่านคน ข้อมูล แรงจูงใจ และการตัดสินใจ สรุปหลักฐานและเหตุผลว่าควรแก้ตรงไหน'],
  ['ออกแบบใหม่', 'ให้ความรับผิดชอบสอดคล้องกับงานจริง', 'Organisational Transformation', 'ออกแบบบทบาท อำนาจ การส่งต่องาน และรูปแบบการดำเนินงาน ทดสอบกับงานจริงก่อนขยายผล'],
  ['ลงมือสร้าง', 'ทำให้แบบกลายเป็นสิ่งที่ใช้ทำงานได้', 'AI Automation and System Implementation', 'สร้างเครื่องมือภายใน เชื่อมขั้นตอนงาน และทดสอบระบบอัตโนมัติ โดยมีจุดตรวจโดยคน เกณฑ์รับงาน และผู้รับผิดชอบชัดเจน'],
  ['ติดตาม', 'เห็นสัญญาณที่ต้องตัดสินใจ', 'Performance, Governance and Decision Systems', 'เชื่อม KPI กับสิ่งที่เกิดขึ้นจริง กำหนดเกณฑ์ตัดสินใจ จังหวะทบทวน และสัญญาณที่ต้องลงมือแก้'],
  ['เข้าช่วยแก้สถานการณ์', 'ช่วยให้องค์กรเดินต่อได้เมื่อสถานการณ์ไม่นิ่ง', 'Structural Intervention and Chaos Resolution', 'ทำความเข้าใจสถานการณ์เร่งด่วน ระบุผู้ตัดสินใจ และช่วยประสานการดำเนินการในช่วงกดดันหรือเปลี่ยนผ่าน']
 ]
};
export const principles = {
 en: [
  ['Opinion is not automatically fact.', 'Compare accounts with records and actual work. Keep competing explanations visible until the evidence can distinguish them.'],
  ['A symptom is not automatically the cause.', 'Slow decisions may point to unclear authority, missing information or risk. Examine before prescribing training or restructuring.'],
  ['Automation is not automatically improvement.', 'A faster broken workflow can create more errors. Check the work, exceptions and ownership before choosing the tool.'],
  ['More measurement is not automatically more clarity.', 'Ask which decision a metric supports, what it misses and whether it matches the work people actually do.'],
  ['Changing people does not necessarily change the system.', 'Inspect the conditions that shape behaviour. A new hire may inherit the same constraints as the person they replace.']
 ],
 th: [
  ['ความคิดเห็นยังไม่ใช่ข้อเท็จจริง', 'เทียบคำบอกเล่ากับบันทึกและงานจริง เก็บคำอธิบายหลายทางไว้จนกว่าหลักฐานจะช่วยแยกได้'],
  ['อาการที่เห็นอาจยังไม่ใช่สาเหตุ', 'การตัดสินใจช้าอาจมาจากอำนาจไม่ชัด ข้อมูลไม่พอ หรือความเสี่ยง ควรตรวจก่อนเลือกอบรมหรือปรับโครงสร้าง'],
  ['ทำอัตโนมัติไม่ได้แปลว่างานจะดีขึ้น', 'ขั้นตอนที่ผิดพลาดอาจสร้างปัญหาเร็วขึ้น ตรวจงาน ข้อยกเว้น และผู้รับผิดชอบก่อนเลือกเครื่องมือ'],
  ['วัดมากขึ้นไม่ได้แปลว่าเข้าใจมากขึ้น', 'ถามว่าตัวชี้วัดช่วยตัดสินใจเรื่องใด มองข้ามอะไร และตรงกับงานที่คนทำจริงหรือไม่'],
  ['เปลี่ยนคนแล้ว ระบบอาจยังเหมือนเดิม', 'ตรวจเงื่อนไขที่ทำให้คนทำงานแบบนั้น คนใหม่อาจติดข้อจำกัดเดิมของคนที่ออกไป']
 ]
};
