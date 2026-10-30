/** Shared editorial classification, independent of content language. */
export const categories = [
 ['strategy','กลยุทธ์และการตัดสินใจ','Strategy & decisions'],
 ['new-work','ธุรกิจและโครงการใหม่','New initiatives'],
 ['operating-design','คนและการทำงาน','People & operations'],
 ['systems','เทคโนโลยีและระบบงาน','Technology & systems'],
];
export const topics = [
 ['problem-framing','การตั้งโจทย์','Problem framing'],
 ['decision-making','การตัดสินใจ','Decision making'],
 ['organization-design','การออกแบบองค์กร','Organization design'],
 ['ai-at-work','AI กับงานจริง','AI at work'],
 ['workflow-design','การออกแบบงาน','Workflow design'],
];
export const assignments = {
 'recurring-organizational-problems':['operating-design','problem-framing','organization-design'],
 'ai-accountability-undefined':['systems','ai-at-work','decision-making'],
 'decision-path-before-workflow':['operating-design','decision-making','workflow-design'],
 'wrong-business-problem':['strategy','problem-framing','decision-making'],
 'structural-coherence-business':['operating-design','organization-design','problem-framing'],
 'founder-bottleneck':['operating-design','decision-making','organization-design'],
 'decisions-return-to-leader':['operating-design','decision-making','workflow-design'],
 'tool-not-the-problem':['systems','problem-framing','workflow-design'],
 'automation-readiness-before-tools':['systems','workflow-design','decision-making'],
 'before-you-adopt-ai':['systems','ai-at-work','workflow-design'],
 'before-ai-into-work':['systems','ai-at-work','workflow-design'],
 'tools-make-confusion-faster':['systems','workflow-design','problem-framing'],
 'tools-make-confusion-faster-th':['systems','workflow-design','problem-framing'],
 'before-costly-change':['strategy','decision-making','organization-design'],
 'before-costly-change-th':['strategy','decision-making','organization-design'],
 'ai-adoption-vs-transformation':['systems','ai-at-work','organization-design'],
 'ai-adoption-vs-transformation-th':['systems','ai-at-work','organization-design'],
};
export const termSlug = (slug,_lang) => slug;
export function taxonomySeed(){
 return [['category','Categories',true,categories],['tag','Tags',false,topics]].map(([name,label,hierarchical,items])=>({
  name,label,hierarchical,collections:['articles','case_studies','site_pages'],
  terms:items.map(([slug,_th,en])=>({slug,label:en})),
 }));
}
export function sectionsFromRecords(records){
 let i=0;const block=(text,style='normal')=>({_type:'block',_key:`section-${++i}`,style,markDefs:[],children:[{_type:'span',_key:`text-${i}`,text,marks:[]}]});
 const sections=[];const faq=records['data-company-faq'].companyFAQs;
 for(const lang of ['th','en']){
  const c=records['copy-components-CompanyCTA'],th=lang==='th';
  sections.push({slug:`company-invitation-${lang}`,title:`${th?'คำชวนเริ่มสนทนา':'Conversation invitation'} — ${lang.toUpperCase()}`,description:'Live shared section / ส่วนที่แสดงจริงท้ายหน้าบริษัท บันทึกแล้วมีผลทุกหน้าที่ใช้งาน ปุ่มและข้อมูลติดต่อแก้ที่ Invitation ในหน้าเว็บและส่วนประกอบ',keywords:['live','invitation',lang],source:'user',content:[block(c[th?'copy_58fa25b7':'copy_9c8a0140'],'h2'),block(c[th?'copy_fe56b28c':'copy_0b3475d6'])]});
  const depth=records['data-company-depth'].default[lang];
  sections.push({slug:`company-reasons-${lang}`,title:`${th?'เหตุผลที่ร่วมงานกับ SE Ocean':'Why work with SE Ocean'} — ${lang.toUpperCase()}`,description:'Live shared section / ใช้จริงบนหน้าแรก หัวข้อ H2 ตามด้วย H3 และคำอธิบายของแต่ละเหตุผล',keywords:['live','reasons',lang],source:'user',content:[block(depth.reasonTitle,'h2'),...depth.reasons.flatMap(([title,body])=>[block(title,'h3'),block(body)])]});
  for(const [context,entry]of Object.entries(faq[lang]))sections.push({slug:`faq-${context}-${lang}`,title:`FAQ · ${context} — ${lang.toUpperCase()}`,description:'Live FAQ / แสดงจริงเฉพาะหน้าที่ระบุ H2 คือหัวข้อรวม ตามด้วยบทนำ ส่วน H3 แต่ละข้อคือคำถาม และย่อหน้าถัดไปคือคำตอบ ไม่ควรเปลี่ยน slug',keywords:['live','faq',context,lang],source:'user',content:[block(entry.title,'h2'),block(entry.introduction),...entry.items.flatMap(({question,answer})=>[block(question,'h3'),block(answer)])]});
 }
 return sections;
}
