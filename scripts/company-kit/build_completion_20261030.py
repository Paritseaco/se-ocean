"""Editable content + deterministic eight-page credentials; Thai HarfBuzz shaping."""
from pathlib import Path
import json,html,re
from reportlab import rl_config
rl_config.invariant=1
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,PageBreak,Image
from reportlab.lib.enums import TA_LEFT
from pythainlp.tokenize import word_tokenize
from docx import Document
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'output/completion-2026-10-30/documents';OUT.mkdir(parents=True,exist_ok=True)
DATA=json.loads((ROOT/'seed/website/library.json').read_text())['company-release']['default'];DEPTH=json.loads((ROOT/'seed/website/library.json').read_text())['company-depth']['default']
for name,file in [('SEThai','SEOcean-Sarabun-Regular.ttf'),('SEThaiBold','SEOcean-Sarabun-SemiBold.ttf')]:pdfmetrics.registerFont(TTFont(name,str(Path.home()/'Library/Fonts'/file),shapable=True))
pdfmetrics.registerFontFamily('SEThai',normal='SEThai',bold='SEThaiBold')
for lang,c in DATA.items():
 th=lang=='th';story=[];doc=Document();md=[]
 doc.styles['Normal'].font.name='Sarabun'
 normal=ParagraphStyle('body',fontName='SEThai',fontSize=13,leading=25,spaceAfter=8,shaping=True,wordWrap=None,textColor=HexColor('#1a282d'))
 title=ParagraphStyle('title',parent=normal,fontName='SEThaiBold',fontSize=30,leading=43,spaceAfter=17)
 sub=ParagraphStyle('sub',parent=normal,fontName='SEThaiBold',fontSize=17,leading=29,spaceBefore=10,spaceAfter=7,textColor=HexColor('#1e4e56'))
 small=ParagraphStyle('small',parent=normal,fontSize=11,leading=21,spaceAfter=6)
 def esc(text):
  text=html.escape(text)
  # Zero-width break opportunities at Thai word boundaries; shaping preserves marks.
  return re.sub(r'[\u0e00-\u0e7f]+',lambda m:'\u200b'.join(word_tokenize(m.group(),engine='newmm')),text) if th else text
 def para(text,style=normal):story.append(Paragraph(esc(text),style));doc.add_paragraph(text);md.append(text+'\n')
 def head(text):para(text,sub)
 def page(text):
  if story:story.append(PageBreak());doc.add_page_break()
  para(text,title);md.append('---\n')
 def link(label,url):story.append(Paragraph(f'<link href="{html.escape(url)}" color="#1e4e56">{esc(label)}</link>',small));doc.add_paragraph(label+' — '+url);md.append(f'[{label}]({url})\n')
 def foot(canvas,document):
  canvas.setFillColor(HexColor('#f4f0e7'));canvas.rect(0,0,595.28,841.89,fill=1,stroke=0);canvas.setFillColor(HexColor('#1e4e56'));canvas.setFont('SEThai',9);canvas.drawString(42,25,'SE Ocean · Company Profile / Credentials · 2026-10-30');canvas.drawRightString(553,25,str(document.page))
 # Use background before text; onPage executes first.
 page('SE Ocean\nCompany Profile / Credentials')
 para(c['serviceDesign']['headline'],sub)
 para(c['serviceDesign']['intro'])
 portrait=ROOT/'src/assets/founder/parit-ritchai-original.jpg'
 if portrait.exists():
  from PIL import Image as PILImage
  w,h=PILImage.open(portrait).size;story.append(Image(str(portrait),width=170,height=170*h/w))
 head('นำโดยปาริศ ฤทธิ์ชัย' if th else 'Led by Parit Ritchai')
 para('ปาริศร่วมตั้งโจทย์ วางทิศทาง พัฒนา และทบทวนงานด้วยตัวเอง ประเมินผู้ร่วมงานเฉพาะด้านตามขอบเขตแต่ละโครงการ' if th else 'Parit personally frames, develops and reviews the work. Specialist collaborators are assessed against each project’s scope.')
 link('seocean.co.th','https://seocean.co.th'+('' if th else '/en'));link('hello@seocean.co.th','mailto:hello@seocean.co.th')
 page('สิ่งที่บริษัทช่วยพัฒนา' if th else 'What the company helps develop')
 for s in DEPTH[lang]['services']:head(s['title']);para(s['lead'])
 para('เริ่มได้ทั้งจากโอกาส แนวคิด งานที่ติดขัด หรือแผนที่พร้อมลงมือ ไม่ต้องซื้อการวินิจฉัยก่อนทุกโครงการ' if th else 'Start from an opportunity, idea, recurring difficulty or a plan ready to build. A diagnostic purchase is not compulsory.')
 link(c['labels']['services'],'https://seocean.co.th'+('' if th else '/en')+'/services')
 for ids,pageTitle in [(['strategy','new-work'],'กลยุทธ์และการพัฒนาสิ่งใหม่' if th else 'Strategy and new work'),(['operating-design','systems'],'การทำงาน เว็บไซต์ และระบบ' if th else 'Ways of working, websites and systems')]:
  page(pageTitle)
  for id in ids:
   s=c['services'][id];base=next(x for x in DEPTH[lang]['services'] if x['id']==id);head(base['title']);para(s['ready'],small)
   for output in s['outputs']:para('• '+output,small)
   para(s['process'],small);para(s['limits'],small)
 page('หลักฐานของบริษัทและผู้ก่อตั้ง' if th else 'Company and founder evidence')
 for id in ['company-seo','oliver','chewathai','teaching']:
  e=next(e for e in c['evidence'] if e['id']==id);head(e['title']);para(e['body'],small);para(e['limit'],small);link(c['labels']['source'],e['url'])
  if id=='teaching':link('เวิร์กช็อป AI เนื้อหา และ SEO — ประสบการณ์ผู้ก่อตั้ง' if th else 'AI, content and SEO workshop — founder experience','https://paritsea.co/experiences/speaking/ai-content-seo-workshop-2024')
 page('โครงการที่ช่วยให้เห็นวิธีคิดและลงมือ' if th else 'Projects that illustrate thinking and making')
 for id in ['farm','figsense','agensea']:
  e=next(e for e in c['evidence'] if e['id']==id);head(e['title']);para(e['body']);para(e['limit'],small);link(c['labels']['source'],e['url'])
 para('โครงการเหล่านี้ไม่ใช่รายชื่อลูกค้า SE Ocean และไม่ใช้รับประกันผลของงานใหม่' if th else 'These projects are not a SE Ocean client list and do not guarantee outcomes for new work.',small)
 page(c['labels']['formats'])
 for a,b in c['formats']:head(a);para(b)
 head('ปรึกษาเพื่อคลี่โจทย์' if th else 'Paid advisory')
 para(c['serviceDesign']['deliverySummary'],small)
 para('หนึ่งสถานการณ์หลัก พร้อมสรุปสิ่งที่ทราบ ข้อสันนิษฐาน ทางเลือก และสิ่งที่ควรตรวจหรือทำต่อ ใช้ต่อได้โดยไม่ต้องจ้างงานเพิ่ม ไม่รวมการตรวจทั้งธุรกิจหรือการลงมือแก้ระบบ' if th else 'One main situation, with known facts, hypotheses, options and what to examine or do next. Use the note independently; no further purchase is required. An organisation-wide audit and implementation are outside this scope.',small)
 para('ตกลงข้อมูล สิ่งส่งมอบ เกณฑ์ตรวจรับ ผู้รับผิดชอบ ค่าบริการ และขอบเขตก่อนยืนยันงาน ไม่รับประกันว่าจะพบทุกสาเหตุในครั้งเดียว' if th else 'Agree information access, deliverables, acceptance, responsibilities, fees and boundaries before confirming work. Establishing every cause in one session is not guaranteed.',small)
 page('เริ่มจากสถานการณ์ที่คุณอยู่' if th else 'Start where you are')
 para('เล่าเป้าหมายหรือสิ่งที่กำลังเผชิญ สิ่งที่มีอยู่แล้ว และช่วงเวลาที่อยากเดินหน้า ส่งเพียงข้อมูลที่จำเป็น ไม่ต้องมีชื่อบริการหรือแผนที่สมบูรณ์' if th else 'Share the objective or situation, what already exists and when you hope to move. Send only necessary information. You do not need a service name or a finished plan.')
 head('จากความเข้าใจสู่การลงมือ' if th else 'From understanding to action')
 for step in c['serviceDesign']['methodSteps']:para('• '+step,small)
 para('ปาริศอ่านบริบทและพิจารณาความเหมาะสม ก่อนตกลงขอบเขต วิธีทำงาน และข้อเสนอ การติดต่อยังไม่ใช่การผูกพันว่าจ้าง' if th else 'Parit reviews the context and fit before agreeing scope, ways of working and a proposal. Contacting us is not a commitment to buy.')
 link('เริ่มร่วมงาน / Start a conversation','https://seocean.co.th'+('' if th else '/en')+'/start?utm_source=company_profile&utm_medium=pdf&utm_campaign=company_profile_2026');link('hello@seocean.co.th','mailto:hello@seocean.co.th');link('Paritsea — founder experience','https://paritsea.co/about')
 para('Paritsea คือพื้นที่ตัวตน ความคิด และประสบการณ์ของผู้ก่อตั้ง ส่วน SE Ocean อธิบายการร่วมงานและสิ่งที่บริษัทส่งมอบ เอกสารนี้แยกประสบการณ์และโครงการตามบริบท ไม่ใช้ชื่อองค์กรเป็นการรับรอง' if th else 'Paritsea holds the founder’s identity, thinking and experience. SE Ocean explains commissioned company work and deliverables. Experience and project contexts remain distinct; named organisations do not imply endorsement.',small)
 pdf=OUT/f'se-ocean-company-profile-{lang}.pdf';SimpleDocTemplate(str(pdf),pagesize=(595.28,841.89),leftMargin=42,rightMargin=42,topMargin=40,bottomMargin=48).build(story,onFirstPage=foot,onLaterPages=foot)
 doc.save(OUT/f'se-ocean-company-profile-{lang}.docx');(OUT/f'se-ocean-company-profile-{lang}.md').write_text('\n'.join(md))
 from pypdf import PdfReader
 count=len(PdfReader(pdf).pages);assert count==8,(lang,count)
 print(lang,count,pdf)
