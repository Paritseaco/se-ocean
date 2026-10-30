"""Validate reviewed eight-page exports and make contact sheets from rendered pages."""
from pathlib import Path
from PIL import Image,ImageDraw
from pypdf import PdfReader
import json,hashlib
out=Path(__file__).resolve().parents[2]/'output/completion-2026-10-30'
results=[]
for lang in ['th','en']:
 pdf=out/'documents'/f'se-ocean-company-profile-{lang}.pdf';reader=PdfReader(pdf)
 assert len(reader.pages)==8
 links=[a.get_object().get('/A',{}).get('/URI') for page in reader.pages for a in page.get('/Annots',[])]
 assert len(links)==14 and all(link and link.startswith(('https://','mailto:')) for link in links)
 assert 'https://paritsea.co/experiences/speaking/ai-content-seo-workshop-2024' in links
 fonts={}
 for page in reader.pages:
  for font in page['/Resources']['/Font'].get_object().values():
   font=font.get_object();name=str(font.get('/BaseFont',''))
   if 'Sarabun' in name:fonts[name]=bool(font.get('/FontDescriptor').get_object().get('/FontFile2'))
 assert len(fonts)>=2 and all(fonts.values())
 images=sorted((out/'rendered').glob(f'{lang}-*.png'));assert len(images)==8
 sheet=Image.new('RGB',(1280,940),'#d5d5d5')
 for i,p in enumerate(images):
  im=Image.open(p);im.thumbnail((310,440));x=(i%4)*320;y=(i//4)*470;sheet.paste(im,(x,y+20));ImageDraw.Draw(sheet).text((x+8,y+3),f'{lang} / {i+1}',fill='black')
 sheet.save(out/f'{lang}-all-pages.png')
 results.append({'language':lang,'pages':len(reader.pages),'links':len(links),'embeddedSarabun':fonts,'sha256':hashlib.sha256(pdf.read_bytes()).hexdigest()})
(out/'pdf-validation.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
