#!/usr/bin/env python3
"""Generate the Thai synthetic Problem First Read delivery sample."""

from pathlib import Path

from docx import Document
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.style import WD_STYLE_TYPE
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "doc"
OUT.mkdir(parents=True, exist_ok=True)

# standard_business_brief + customer_pack, with named SE Ocean A4/Thai override.
FONT = "Arial Unicode MS"
OCEAN = "12313A"
TEAL = "2C6770"
SIGNAL = "9F3425"
INK = "1A282D"
INK_2 = "4C5A5D"
PAPER = "FCFAF5"
MIST = "E8EEEB"
SIGNAL_LIGHT = "F3E7E2"
LINE = "CBC9BF"


def set_run(run, *, size=10.2, color=INK_2, bold=False, italic=False):
    run.font.name = FONT
    run._element.get_or_add_rPr().rFonts.set(qn("w:ascii"), FONT)
    run._element.rPr.rFonts.set(qn("w:hAnsi"), FONT)
    run._element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    run._element.rPr.rFonts.set(qn("w:cs"), FONT)
    run.font.size = Pt(size)
    run.font.color.rgb = RGBColor.from_string(color)
    run.bold = bold
    run.italic = italic


def set_cell_fill(cell, color):
    tc_pr = cell._tc.get_or_add_tcPr()
    shading = tc_pr.find(qn("w:shd"))
    if shading is None:
        shading = OxmlElement("w:shd")
        tc_pr.append(shading)
    shading.set(qn("w:fill"), color)


def set_cell_margins(cell, top=120, start=150, bottom=120, end=150):
    tc_pr = cell._tc.get_or_add_tcPr()
    margins = tc_pr.first_child_found_in("w:tcMar")
    if margins is None:
        margins = OxmlElement("w:tcMar")
        tc_pr.append(margins)
    for edge, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = margins.find(qn(f"w:{edge}"))
        if node is None:
            node = OxmlElement(f"w:{edge}")
            margins.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def set_table_width(table, widths_twips):
    table.autofit = False
    table.allow_autofit = False
    tbl_pr = table._tbl.tblPr
    table_width = tbl_pr.find(qn("w:tblW"))
    if table_width is None:
        table_width = OxmlElement("w:tblW")
        tbl_pr.append(table_width)
    table_width.set(qn("w:w"), str(sum(widths_twips)))
    table_width.set(qn("w:type"), "dxa")
    indent = tbl_pr.find(qn("w:tblInd"))
    if indent is None:
        indent = OxmlElement("w:tblInd")
        tbl_pr.append(indent)
    indent.set(qn("w:w"), "150")
    indent.set(qn("w:type"), "dxa")

    grid = table._tbl.tblGrid
    for child in list(grid):
        grid.remove(child)
    for width in widths_twips:
        col = OxmlElement("w:gridCol")
        col.set(qn("w:w"), str(width))
        grid.append(col)

    for row in table.rows:
        for index, cell in enumerate(row.cells):
            tc_pr = cell._tc.get_or_add_tcPr()
            tc_w = tc_pr.find(qn("w:tcW"))
            if tc_w is None:
                tc_w = OxmlElement("w:tcW")
                tc_pr.append(tc_w)
            tc_w.set(qn("w:w"), str(widths_twips[index]))
            tc_w.set(qn("w:type"), "dxa")


def mark_table_header(row):
    tr_pr = row._tr.get_or_add_trPr()
    header = OxmlElement("w:tblHeader")
    header.set(qn("w:val"), "true")
    tr_pr.append(header)


def shade_page(section):
    borders = OxmlElement("w:pgBorders")
    borders.set(qn("w:offsetFrom"), "page")
    for edge in ("top", "left", "bottom", "right"):
        node = OxmlElement(f"w:{edge}")
        node.set(qn("w:val"), "single")
        node.set(qn("w:sz"), "4")
        node.set(qn("w:space"), "24")
        node.set(qn("w:color"), LINE)
        borders.append(node)
    section._sectPr.append(borders)


def add_para(doc, text, *, size=10.2, color=INK_2, bold=False, italic=False, after=5):
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(after)
    paragraph.paragraph_format.line_spacing = 1.22
    run = paragraph.add_run(text)
    set_run(run, size=size, color=color, bold=bold, italic=italic)
    return paragraph


def add_heading(doc, text, level=1):
    paragraph = doc.add_paragraph(style=f"Heading {level}")
    paragraph.paragraph_format.keep_with_next = True
    run = paragraph.add_run(text)
    set_run(run, size={1: 17, 2: 12.5, 3: 10.5}[level], color={1: OCEAN, 2: TEAL, 3: SIGNAL}[level], bold=True)
    return paragraph


def new_decimal_numbering(doc):
    """Create a real single-level Word numbering definition that starts at 1."""
    numbering = doc.part.numbering_part.element
    abstract_ids = [int(node.get(qn("w:abstractNumId"))) for node in numbering.findall(qn("w:abstractNum"))]
    num_ids = [int(node.get(qn("w:numId"))) for node in numbering.findall(qn("w:num"))]
    abstract_id = max(abstract_ids, default=0) + 1
    num_id = max(num_ids, default=0) + 1

    abstract = OxmlElement("w:abstractNum")
    abstract.set(qn("w:abstractNumId"), str(abstract_id))
    multi = OxmlElement("w:multiLevelType")
    multi.set(qn("w:val"), "singleLevel")
    abstract.append(multi)
    level = OxmlElement("w:lvl")
    level.set(qn("w:ilvl"), "0")
    start = OxmlElement("w:start")
    start.set(qn("w:val"), "1")
    level.append(start)
    fmt = OxmlElement("w:numFmt")
    fmt.set(qn("w:val"), "decimal")
    level.append(fmt)
    text = OxmlElement("w:lvlText")
    text.set(qn("w:val"), "%1.")
    level.append(text)
    justification = OxmlElement("w:lvlJc")
    justification.set(qn("w:val"), "left")
    level.append(justification)
    p_pr = OxmlElement("w:pPr")
    ind = OxmlElement("w:ind")
    ind.set(qn("w:left"), "510")
    ind.set(qn("w:hanging"), "255")
    p_pr.append(ind)
    level.append(p_pr)
    abstract.append(level)
    numbering.append(abstract)

    num = OxmlElement("w:num")
    num.set(qn("w:numId"), str(num_id))
    abstract_ref = OxmlElement("w:abstractNumId")
    abstract_ref.set(qn("w:val"), str(abstract_id))
    num.append(abstract_ref)
    numbering.append(num)
    return num_id


def add_list(doc, items, *, numbered=False, compact=True):
    num_id = new_decimal_numbering(doc) if numbered else None
    for item in items:
        paragraph = doc.add_paragraph(style="Normal" if numbered else "List Bullet")
        if numbered:
            p_pr = paragraph._p.get_or_add_pPr()
            num_pr = OxmlElement("w:numPr")
            level = OxmlElement("w:ilvl")
            level.set(qn("w:val"), "0")
            num_ref = OxmlElement("w:numId")
            num_ref.set(qn("w:val"), str(num_id))
            num_pr.extend((level, num_ref))
            p_pr.append(num_pr)
        paragraph.paragraph_format.space_after = Pt(2.5 if compact else 4)
        paragraph.paragraph_format.line_spacing = 1.18
        run = paragraph.add_run(item)
        set_run(run, size=9.8, color=INK_2)


def add_callout(doc, label, text, *, fill=MIST, accent=TEAL):
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_before = Pt(3)
    paragraph.paragraph_format.space_after = Pt(7)
    paragraph.paragraph_format.left_indent = Cm(0.16)
    paragraph.paragraph_format.right_indent = Cm(0.16)
    paragraph.paragraph_format.line_spacing = 1.18
    p_pr = paragraph._p.get_or_add_pPr()
    shading = OxmlElement("w:shd")
    shading.set(qn("w:fill"), fill)
    p_pr.append(shading)
    borders = OxmlElement("w:pBdr")
    left = OxmlElement("w:left")
    left.set(qn("w:val"), "single")
    left.set(qn("w:sz"), "14")
    left.set(qn("w:space"), "8")
    left.set(qn("w:color"), accent)
    borders.append(left)
    p_pr.append(borders)
    label_run = paragraph.add_run(f"{label}  ")
    set_run(label_run, size=9.5, color=accent, bold=True)
    text_run = paragraph.add_run(text)
    set_run(text_run, size=10.4, color=INK, bold=True)


def add_hypothesis(doc, number, title, support, caution, evidence):
    add_heading(doc, f"{number}. {title}", 2)
    add_para(doc, f"หลักฐานที่สนับสนุน — {support}", size=9.7, after=2)
    add_para(doc, f"สิ่งที่ทำให้ยังสรุปไม่ได้ — {caution}", size=9.7, after=2)
    add_para(doc, f"ต้องตรวจเพิ่ม — {evidence}", size=9.7, color=INK, bold=True, after=5)


def add_option(doc, label, title, enables, risk, need, reversible):
    add_heading(doc, f"{label}. {title}", 2)
    add_para(doc, enables, size=9.7, after=2)
    add_para(doc, f"ผลที่ต้องถือ: {risk}", size=9.7, color=INK, after=2)
    add_para(doc, f"ก่อนเลือกต้องรู้: {need}  |  การย้อนกลับ: {reversible}", size=9.3, color=TEAL, bold=True, after=5)


def new_page(doc, number, label):
    doc.add_page_break()
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(8)
    run = paragraph.add_run(f"{number:02d}  /  {label}")
    set_run(run, size=8.5, color=SIGNAL, bold=True)


def configure_document():
    doc = Document()
    section = doc.sections[0]
    section.page_width = Cm(21)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(1.65)
    section.bottom_margin = Cm(1.65)
    section.left_margin = Cm(1.8)
    section.right_margin = Cm(1.8)
    section.header_distance = Cm(0.75)
    section.footer_distance = Cm(0.75)
    shade_page(section)

    styles = doc.styles
    normal = styles["Normal"]
    normal.font.name = FONT
    for key in ("ascii", "hAnsi", "eastAsia", "cs"):
        normal._element.rPr.rFonts.set(qn(f"w:{key}"), FONT)
    normal.font.size = Pt(10.2)
    normal.font.color.rgb = RGBColor.from_string(INK_2)
    normal.paragraph_format.space_after = Pt(5)
    normal.paragraph_format.line_spacing = 1.22

    for level, size, color, before, after in ((1, 17, OCEAN, 10, 5), (2, 12.5, TEAL, 7, 3), (3, 10.5, SIGNAL, 5, 2)):
        style = styles[f"Heading {level}"]
        style.font.name = FONT
        for key in ("ascii", "hAnsi", "eastAsia", "cs"):
            style._element.rPr.rFonts.set(qn(f"w:{key}"), FONT)
        style.font.size = Pt(size)
        style.font.color.rgb = RGBColor.from_string(color)
        style.font.bold = True
        style.paragraph_format.space_before = Pt(before)
        style.paragraph_format.space_after = Pt(after)
        style.paragraph_format.keep_with_next = True

    for style_name in ("List Bullet", "List Number"):
        style = styles[style_name]
        style.font.name = FONT
        style.font.size = Pt(9.8)
        style.paragraph_format.left_indent = Cm(0.9)
        style.paragraph_format.first_line_indent = Cm(-0.45)
        style.paragraph_format.space_after = Pt(2.5)
        style.paragraph_format.line_spacing = 1.18

    label_style = styles.add_style("Sample label", WD_STYLE_TYPE.PARAGRAPH)
    label_style.font.name = FONT
    label_style.font.size = Pt(8)
    label_style.font.bold = True
    label_style.font.color.rgb = RGBColor.from_string(SIGNAL)

    header = section.header.paragraphs[0]
    header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hrun = header.add_run("SE OCEAN  •  ตัวอย่างจำลอง — ไม่ใช่งานลูกค้าจริง")
    set_run(hrun, size=8, color=SIGNAL, bold=True)
    footer = section.footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    frun = footer.add_run("PROBLEM FIRST READ  •  ตัวอย่างเพื่ออธิบายรูปแบบการส่งมอบ  •  seocean.co.th")
    set_run(frun, size=7.6, color=INK_2)
    return doc


def build_sample():
    doc = configure_document()

    label = doc.add_paragraph(style="Sample label")
    label.paragraph_format.space_after = Pt(10)
    label.add_run("ตัวอย่างจำลอง  /  SYNTHETIC SAMPLE")
    title = doc.add_paragraph()
    title.paragraph_format.space_after = Pt(6)
    title.paragraph_format.keep_with_next = True
    trun = title.add_run("เมื่อทุกการตัดสินใจสำคัญ\nกลับมาที่ผู้นำ")
    set_run(trun, size=28, color=OCEAN)
    add_para(doc, "ตัวอย่างบันทึกการอ่านปัญหาก่อนตัดสินใจ สำหรับโจทย์หนึ่งเรื่องในองค์กรประมาณ 80 คน", size=11.5, color=TEAL, bold=True, after=12)
    add_callout(doc, "ขอบเขต", "สถานการณ์นี้สร้างขึ้นเพื่อแสดงวิธีคิดและรูปแบบการส่งมอบเท่านั้น ไม่มีองค์กร บุคคล หรือผลลัพธ์ลูกค้าจริง", fill=SIGNAL_LIGHT, accent=SIGNAL)

    table = doc.add_table(rows=1, cols=2)
    mark_table_header(table.rows[0])
    for index, text in enumerate(("รายการ", "ข้อมูลสมมติ")):
        cell = table.rows[0].cells[index]
        set_cell_fill(cell, OCEAN)
        set_cell_margins(cell)
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        run = cell.paragraphs[0].add_run(text)
        set_run(run, size=8.8, color=PAPER, bold=True)
    rows = (
        ("องค์กร", "ธุรกิจบริการระดับภูมิภาคประมาณ 80 คน"),
        ("ผู้รับผิดชอบการตัดสินใจ", "กรรมการผู้จัดการ"),
        ("เรื่องที่อ่าน", "ควรกระจายอำนาจ เปลี่ยนวิธีทำงาน หรือดูเส้นทางการตัดสินใจจริงก่อน"),
        ("ข้อมูลสมมติ", "ข้อยกเว้น 19 เรื่องใน 6 สัปดาห์ แผนผังอำนาจ และรายงานประชุม 2 ครั้ง"),
    )
    for key, value in rows:
        row = table.add_row()
        set_cell_fill(row.cells[0], MIST)
        for cell in row.cells:
            set_cell_margins(cell)
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        key_run = row.cells[0].paragraphs[0].add_run(key)
        set_run(key_run, size=9.2, color=OCEAN, bold=True)
        value_run = row.cells[1].paragraphs[0].add_run(value)
        set_run(value_run, size=9.4, color=INK)
    set_table_width(table, [2600, 6760])

    add_heading(doc, "สิ่งที่บันทึกฉบับนี้ทำให้ชัดขึ้น", 1)
    add_para(doc, "งานประจำไม่ได้หยุด และหัวหน้าทีมตัดสินใจเองได้เมื่อขอบเขตชัด แต่เรื่องที่กระทบหลายทีม คำสัญญาลูกค้า กำไร เวลา หรือชื่อเสียงยังกลับมาที่กรรมการผู้จัดการ แม้มีการมอบอำนาจไว้แล้ว", after=4)
    add_para(doc, "สิ่งที่เห็นยังไม่พอจะสรุปว่า ‘ผู้นำไม่ยอมปล่อย’ หรือ ‘ทีมไม่พร้อม’ ความเสี่ยงคือองค์กรอาจเพิ่มอำนาจโดยที่ขอบเขตผลกระทบ ข้อมูลขั้นต่ำ และเจ้าของความเสี่ยงยังไม่ชัด", color=INK, bold=True, after=6)
    add_callout(doc, "การตัดสินใจที่เสี่ยง", "ควรเพิ่มอำนาจอนุมัติทันที หรือดูให้ชัดก่อนว่าเรื่องประเภทใดและเพราะเหตุใดจึงยังต้องกลับมาที่ผู้นำ")
    add_callout(doc, "ทิศทางตอนนี้", "ทดลองติดตามเส้นทางข้อยกเว้น 30 วันภายในองค์กรก่อน ยังไม่ปรับโครงสร้างหรือซื้อเครื่องมือเพิ่ม", fill=SIGNAL_LIGHT, accent=SIGNAL)

    new_page(doc, 2, "สิ่งที่เกิดขึ้น")
    add_heading(doc, "สิ่งที่เกิดขึ้นตามข้อมูลสมมติ", 1)
    add_list(doc, [
        "งานประจำและการอนุมัติที่มีเกณฑ์ตายตัวเดินต่อได้โดยหัวหน้าทีม",
        "ข้อยกเว้น 14 จาก 19 เรื่องในช่วง 6 สัปดาห์กลับไปให้กรรมการผู้จัดการตัดสินใจ",
        "เรื่องที่กลับไปมักกระทบลูกค้ามากกว่าหนึ่งราย หลายทีม หรือผลที่ยังประเมินเป็นตัวเลขไม่ได้",
        "ข้อมูลและเหตุผลที่แต่ละทีมนำมาไม่เหมือนกัน จึงเปรียบเทียบความเสี่ยงระหว่างเรื่องได้ยาก",
        "เอกสารมอบอำนาจบอกวงเงินและตำแหน่ง แต่ไม่บอกเงื่อนไขข้อยกเว้น เจ้าของผลกระทบข้ามทีม หรือหลักฐานขั้นต่ำ",
        "กรรมการผู้จัดการตอบเร็วเพราะความล่าช้ากระทบลูกค้า การรับเรื่องกลับจึงอาจเป็นทั้งคอขวดและกลไกคุ้มครองความเสี่ยง",
    ], compact=False)
    add_heading(doc, "สิ่งที่เคยลองและผลที่เห็น", 1)
    add_para(doc, "องค์กรเพิ่มวงเงินอนุมัติ ขอให้หัวหน้าทีมตัดสินใจมากขึ้น และเพิ่มการประชุมติดตาม เรื่องประจำเร็วขึ้น แต่ข้อยกเว้นที่มีผลสูงยังกลับมาที่เดิม", color=INK, bold=True, after=4)
    add_para(doc, "ผลนี้ยังไม่พิสูจน์ว่าการมอบอำนาจล้มเหลว เพราะสิ่งที่เพิ่มคือวงเงิน ไม่ใช่ความชัดของผลกระทบ ข้อมูลขั้นต่ำ หรือเจ้าของการตัดสินใจข้ามทีม", after=8)
    add_heading(doc, "ความตึงของระบบที่ต้องถือต่อพร้อมกัน", 1)
    add_list(doc, [
        "ความเร็ว กับ ความรับผิดชอบต่อผลกระทบ",
        "อำนาจตัดสินใจ กับ การเข้าถึงข้อมูลที่พอจะตัดสินใจ",
        "ความรับผิดชอบในทีม กับ ผลของการตัดสินใจที่ข้ามทีม",
        "การลดภาระผู้นำ กับ การรักษากลไกป้องกันความเสียหาย",
    ], numbered=True, compact=False)
    add_callout(doc, "สิ่งที่เปลี่ยนกรอบปัญหา", "เป้าหมายไม่ใช่ทำให้เรื่องไม่ถึงผู้นำเลย แต่ทำให้เรื่องที่ถึงผู้นำมีเหตุผล ข้อมูล และผู้ถือผลกระทบครบพอ")

    new_page(doc, 3, "สมมติฐานและหลักฐาน")
    add_heading(doc, "สิ่งที่อาจกำลังสร้างปัญหา", 1)
    add_para(doc, "สมมติฐานเหล่านี้แข่งขันกันได้ ไม่มีข้อใดเป็นสาเหตุราก และหลักฐานใหม่อาจทำให้ต้องตัดบางข้อทิ้ง", italic=True, color=TEAL, after=6)
    add_hypothesis(doc, 1, "มีอำนาจตามตำแหน่ง แต่ยังไม่มีขอบเขตความเสี่ยงที่ตัดสินใจได้", "เอกสารบอกวงเงิน แต่ไม่บอกเงื่อนไขข้อยกเว้นหรือระดับผลกระทบที่ต้องยกระดับ", "อาจมีข้อตกลงที่ใช้จริงแต่ไม่ได้อยู่ในเอกสาร", "ตัวอย่างข้อยกเว้นที่หัวหน้าทีมตัดสินใจเองได้โดยไม่เกิดงานย้อนกลับ")
    add_hypothesis(doc, 2, "ปัญหาอาจอยู่ที่การประกอบข้อมูล มากกว่าความกล้าตัดสินใจ", "แต่ละทีมนำข้อมูลและเหตุผลมาไม่เหมือนกัน ทำให้เห็นผลกระทบไม่ครบในจุดเดียว", "ยังไม่รู้ว่าข้อมูลไม่มีอยู่จริง หรือมีอยู่แต่เข้าถึงไม่ทันเวลา", "เวลาและงานที่ใช้ตามข้อมูลในข้อยกเว้น 5 เรื่องล่าสุด")
    add_hypothesis(doc, 3, "ความรับผิดชอบอยู่ในทีม แต่ผลของการตัดสินใจข้ามทีม", "เรื่องที่กลับมามักกระทบคำสัญญาลูกค้า กำไร และระยะเวลาของหลายทีมพร้อมกัน", "บางเรื่องอาจข้ามทีมเพียงเพราะไม่มีผู้ประสานงาน", "ใครได้ประโยชน์ ใครรับต้นทุน และใครมีสิทธิ์คัดค้านในแต่ละเรื่อง")
    add_hypothesis(doc, 4, "พฤติกรรมของผู้นำอาจทำให้เส้นทางเดิมแข็งแรงขึ้น แต่ยังไม่ใช่คำอธิบายทั้งหมด", "การตอบเร็วทำให้การส่งเรื่องกลับเป็นทางที่ปลอดภัยและมีประสิทธิภาพในระยะสั้น", "หากทีมไม่มีข้อมูลหรือสิทธิ์ครบ การไม่รับเรื่องกลับอาจเพิ่มความเสี่ยง", "เหตุผลที่ผู้นำรับ ตีกลับ หรือเปลี่ยนคำแนะนำของทีม")
    add_heading(doc, "สิ่งที่ยังไม่ควรสรุป", 1)
    add_list(doc, [
        "ผู้นำควบคุมทุกอย่างหรือไม่ไว้ใจทีม",
        "หัวหน้าทีมขาดความสามารถหรือไม่กล้ารับผิดชอบ",
        "การกระจายอำนาจ การปรับโครงสร้าง หรือระบบใหม่คือคำตอบ",
        "จำนวนเรื่องที่กลับมาหาผู้นำเป็นปัญหาเสมอ เพราะบางเรื่องควรกลับมาจากผลกระทบที่สูงจริง",
    ])

    new_page(doc, 4, "ทางเลือกและผลที่ต้องถือ")
    add_heading(doc, "ทางเลือกที่มีความหมายจริง", 1)
    add_option(doc, "A", "เพิ่มอำนาจอนุมัติทันที", "ลดเวลารอในเรื่องที่ชัด", "ข้อยกเว้นข้ามทีมอาจถูกตัดสินจากข้อมูลเฉพาะทีม และผลบางอย่างย้อนกลับไม่ได้", "ขอบเขตผลกระทบและเงื่อนไขที่ต้องยกระดับ", "ปานกลาง")
    add_option(doc, "B", "ทดลองติดตามเส้นทางข้อยกเว้น 30 วัน", "เห็นว่าปัญหาอยู่ที่อำนาจ ข้อมูล จุดส่งต่อ หรือประเภทผลกระทบ โดยยังไม่เปลี่ยนโครงสร้าง", "ต้องใช้เวลาและวินัยในการบันทึก แต่ไม่เพิ่มข้อผูกมัดระยะยาว", "เจ้าของการทดลองและรายการข้อมูลขั้นต่ำ", "สูง")
    add_option(doc, "C", "ตั้งจุดตัดสินใจข้ามทีมสำหรับข้อยกเว้น", "รวมมุมมองเมื่อผลกระทบไม่อยู่ในทีมเดียว", "อาจสร้างการประชุมเพิ่มและทำให้ทุกเรื่องช้าลง", "ข้อเรื่องแบบใดเกิดบ่อยและต้องการสิทธิ์จากฝ่ายใด", "สูง หากทดลองในขอบเขตจำกัด")
    add_option(doc, "D", "ตรวจระบบแบบเจาะจง", "ตรวจคน งาน อำนาจ ข้อมูล และข้อยกเว้นร่วมกัน เมื่อคำอธิบายภายในยังขัดกัน", "ใช้เวลาและงบมากกว่าการทดลองภายใน จึงไม่ควรเป็นก้าวแรกโดยอัตโนมัติ", "ทีมเข้าถึงเส้นทางจริงเองได้หรือไม่ และช่องว่างใดเปลี่ยนการตัดสินใจ", "ขอบเขตแยกต่างหาก")
    add_callout(doc, "คำแนะนำ", "เลือกทางเลือก B ก่อน เพราะให้หลักฐานที่ใช้ต่อได้ ใช้ทีมภายในได้ และไม่เพิ่มความเสี่ยงหรือต้นทุนที่ยังไม่จำเป็น", fill=SIGNAL_LIGHT, accent=SIGNAL)

    new_page(doc, 5, "การตัดสินใจถัดไป")
    add_heading(doc, "การทดลองภายใน 30 วันที่แนะนำ", 1)
    add_list(doc, [
        "เลือกข้อยกเว้น 12-20 เรื่องที่กระทบลูกค้า กำไร เวลา หรือชื่อเสียง และบันทึกเส้นทางตั้งแต่เริ่มเห็นปัญหาจนตัดสินใจ",
        "บันทึกผู้เสนอ ผู้ตัดสินใจ ผู้รับผลกระทบ ข้อมูลที่มี ข้อมูลที่ขาด เหตุผลที่ยกระดับ และเหตุผลที่ผู้นำรับ ตีกลับ หรือเปลี่ยนข้อเสนอ",
        "กำหนดเกณฑ์ข้อยกเว้นชั่วคราว 4 ประเภทและข้อมูลขั้นต่ำ ก่อนขอการตัดสินใจจากระดับถัดไป",
        "ทบทวนสัปดาห์ละสองครั้ง ครั้งละไม่เกิน 25 นาที เพื่อแก้เกณฑ์ ไม่ใช่ตัดสินทุกเรื่องแทนทีม",
        "ครบ 30 วัน ตัดสินใจว่าจะหยุด ใช้แนวทางนี้ต่อ ปรับอำนาจเฉพาะประเภท หรือเปิด Focused Diagnostic",
    ], numbered=True, compact=False)
    add_heading(doc, "เกณฑ์ดูว่าการทดลองช่วยจริงหรือไม่", 1)
    add_list(doc, [
        "เวลาตัดสินใจลดลง โดยไม่เพิ่มงานย้อนกลับหรือผลกระทบต่อลูกค้า",
        "เรื่องที่กลับมาหาผู้นำมีเหตุผลตามเกณฑ์ ไม่ใช่เพราะไม่รู้ว่าใครตัดสินใจ",
        "ผู้นำเปลี่ยนคำแนะนำของทีมน้อยลง เพราะข้อมูลและผลที่ต้องถือมาครบขึ้น",
        "ทีมอธิบายได้ว่าเรื่องใดตัดสินใจเอง เรื่องใดต้องร่วมตัดสิน และเรื่องใดต้องยกระดับ",
    ])
    add_heading(doc, "จุดทบทวนว่าจะไปต่ออย่างไร", 1)
    add_para(doc, "จัดการภายในต่อ หากเส้นทางชัดขึ้น  •  หยุด หากข้อยกเว้นน้อยจนไม่มีหลักฐาน  •  ตรวจลึกขึ้น หากความขัดแย้งยังพาดผ่านอำนาจ ข้อมูล และหลายทีม  •  ส่งต่อ หากพบประเด็นกฎหมาย ความปลอดภัย การเงิน หรือเทคนิคเฉพาะ", size=9.6, color=INK, bold=True, after=7)
    add_heading(doc, "สิ่งที่ลูกค้านำไปใช้ต่อได้", 1)
    add_list(doc, [
        "ผู้บริหารใช้เลือกว่าจะเริ่มการทดลองหรือรับความเสี่ยงของทางเลือกอื่น",
        "หัวหน้าทีมใช้เกณฑ์ชั่วคราวและข้อมูลขั้นต่ำเพื่อจัดการข้อยกเว้นแบบเดียวกัน",
        "ทีมภายในใช้ผล 30 วันตัดสินใจว่าจะปรับบทบาท อำนาจ วิธีประกอบข้อมูล หรือจุดส่งต่อส่วนใด",
        "ลูกค้ามีสิทธิ์หยุด นำไปทำเอง ส่งต่อ หรือพิจารณางานระดับลึกขึ้น โดยไม่ถูกผูกให้ซื้อบริการต่อ",
    ])
    add_callout(doc, "ขอบเขตการใช้", "ตัวอย่างนี้ไม่ใช่คำแนะนำสำหรับองค์กรจริง บันทึกจริงยึดข้อมูล ณ ช่วงเวลาที่ทำงาน และต้องทบทวนใหม่เมื่อคน ระบบ ตลาด หรือเงื่อนไขเปลี่ยน", fill=SIGNAL_LIGHT, accent=SIGNAL)
    add_para(doc, "ปาริศ ฤทธิ์ชัย  |  SE Ocean", size=10.2, color=OCEAN, bold=True, after=0)

    path = OUT / "problem-first-read-synthetic-sample-th.docx"
    doc.save(path)
    return path


if __name__ == "__main__":
    print(build_sample())
