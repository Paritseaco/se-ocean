#!/usr/bin/env python3
"""Generate branded Problem First Read DOCX authoring templates."""

from pathlib import Path

from docx import Document
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "doc"
OUT.mkdir(parents=True, exist_ok=True)

OCEAN = "12313A"
TEAL = "2C6770"
SIGNAL = "9F3425"
INK = "1A282D"
INK_2 = "4C5A5D"
PAPER_PURE = "FCFAF5"
LINE = "CBC9BF"
ACTIVE_FONT = "Arial"


def set_run_font(run, font_name=None):
    name = font_name or ACTIVE_FONT
    run.font.name = name
    run._element.rPr.rFonts.set(qn("w:eastAsia"), name)
    run._element.rPr.rFonts.set(qn("w:cs"), name)
    run._element.rPr.rFonts.set(qn("w:hint"), "eastAsia")
    run.font.complex_script = True


def set_cell_fill(cell, color):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), color)


def set_cell_margins(cell, top=100, start=120, bottom=100, end=120):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for margin, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{margin}"))
        if node is None:
            node = OxmlElement(f"w:{margin}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def shade_page(section):
    sect_pr = section._sectPr
    pg_borders = OxmlElement("w:pgBorders")
    pg_borders.set(qn("w:offsetFrom"), "page")
    for edge in ("top", "left", "bottom", "right"):
        tag = OxmlElement(f"w:{edge}")
        tag.set(qn("w:val"), "single")
        tag.set(qn("w:sz"), "4")
        tag.set(qn("w:space"), "24")
        tag.set(qn("w:color"), LINE)
        pg_borders.append(tag)
    sect_pr.append(pg_borders)


def set_repeat_table_header(row):
    tr_pr = row._tr.get_or_add_trPr()
    tbl_header = OxmlElement("w:tblHeader")
    tbl_header.set(qn("w:val"), "true")
    tr_pr.append(tbl_header)


def add_table(doc, headers, rows, widths=None):
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = "Table Grid"
    table.autofit = False
    header = table.rows[0]
    set_repeat_table_header(header)
    for index, text in enumerate(headers):
        cell = header.cells[index]
        set_cell_fill(cell, OCEAN)
        set_cell_margins(cell)
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        paragraph = cell.paragraphs[0]
        run = paragraph.add_run(text)
        set_run_font(run)
        run.bold = True
        run.font.color.rgb = RGBColor.from_string(PAPER_PURE)
        run.font.size = Pt(9)
        if widths:
            cell.width = widths[index]
    for row_data in rows:
        row = table.add_row()
        for index, text in enumerate(row_data):
            cell = row.cells[index]
            set_cell_margins(cell)
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
            paragraph = cell.paragraphs[0]
            run = paragraph.add_run(text)
            set_run_font(run)
            run.font.size = Pt(9)
            run.font.color.rgb = RGBColor.from_string(INK)
            if widths:
                cell.width = widths[index]
    return table


def add_body(doc, text, bold=False, italic=False, color=INK_2, space_after=6):
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(space_after)
    paragraph.paragraph_format.line_spacing = 1.25
    run = paragraph.add_run(text)
    set_run_font(run)
    run.bold = bold
    run.italic = italic
    run.font.size = Pt(10.5)
    run.font.color.rgb = RGBColor.from_string(color)
    return paragraph


def add_bullets(doc, items):
    for item in items:
        paragraph = doc.add_paragraph(style="List Bullet")
        paragraph.paragraph_format.space_after = Pt(3)
        run = paragraph.add_run(item)
        set_run_font(run)
        run.font.size = Pt(10)
        run.font.color.rgb = RGBColor.from_string(INK_2)


def add_heading(doc, text, level=1):
    paragraph = doc.add_heading(text, level=level)
    paragraph.paragraph_format.keep_with_next = True
    return paragraph


def build_template(lang):
    global ACTIVE_FONT
    th = lang == "th"
    # Arial Unicode MS is available in the macOS system font set and renders
    # Thai reliably in Word, Pages, and Quick Look.
    ACTIVE_FONT = "Arial Unicode MS" if th else "Arial"
    doc = Document()
    section = doc.sections[0]
    section.page_width = Cm(21)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(1.7)
    section.bottom_margin = Cm(1.7)
    section.left_margin = Cm(1.8)
    section.right_margin = Cm(1.8)
    shade_page(section)

    styles = doc.styles
    normal = styles["Normal"]
    normal.font.name = ACTIVE_FONT
    normal._element.rPr.rFonts.set(qn("w:eastAsia"), ACTIVE_FONT)
    normal._element.rPr.rFonts.set(qn("w:cs"), ACTIVE_FONT)
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = RGBColor.from_string(INK_2)

    for style_name, size, color in (("Title", 30, OCEAN), ("Heading 1", 18, OCEAN), ("Heading 2", 13, TEAL), ("Heading 3", 11, SIGNAL)):
        style = styles[style_name]
        style.font.name = ACTIVE_FONT
        style._element.rPr.rFonts.set(qn("w:eastAsia"), ACTIVE_FONT)
        style._element.rPr.rFonts.set(qn("w:cs"), ACTIVE_FONT)
        style.font.size = Pt(size)
        style.font.color.rgb = RGBColor.from_string(color)
        style.font.bold = style_name != "Title"
        style.paragraph_format.space_before = Pt(12)
        style.paragraph_format.space_after = Pt(6)

    header = section.header.paragraphs[0]
    header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hrun = header.add_run("SE OCEAN  •  อ่านปัญหาก่อนตัดสินใจ" if th else "SE OCEAN  •  PROBLEM FIRST READ")
    set_run_font(hrun, ACTIVE_FONT)
    hrun.font.size = Pt(8)
    hrun.font.bold = True
    hrun.font.color.rgb = RGBColor.from_string(TEAL)

    footer = section.footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    frun = footer.add_run("ข้อมูลเป็นความลับ  •  seocean.co.th" if th else "Confidential  •  seocean.co.th")
    set_run_font(frun, ACTIVE_FONT)
    frun.font.size = Pt(8)
    frun.font.color.rgb = RGBColor.from_string(INK_2)

    title = "บันทึกการอ่านปัญหา\nก่อนตัดสินใจ" if th else "Problem First\nRead Note"
    subtitle = "เริ่มจากปัญหาจริงหนึ่งเรื่อง แล้วลงลึกเท่าที่หลักฐานรองรับ" if th else "Start with one real problem. Go only as deep as the evidence supports."
    doc.add_heading(title, 0)
    add_body(doc, subtitle, bold=True, color=TEAL, space_after=12)

    details_headers = ["รายการ", "ข้อมูล"] if th else ["Item", "Detail"]
    details = [
        ("เรื่องที่อ่าน" if th else "Problem or decision", "[หนึ่งปัญหาหรือการตัดสินใจ]" if th else "[One live problem or decision]"),
        ("ผู้รับผิดชอบการตัดสินใจ" if th else "Decision owner", "[ชื่อ/บทบาท]" if th else "[Name / role]"),
        ("วันที่สนทนาและส่งบันทึก" if th else "Session and delivery dates", "[วัน เดือน ปี]" if th else "[Date]"),
        ("ข้อมูลที่อ่านประกอบ" if th else "Materials reviewed", "[ไม่เกิน 3 ชิ้น]" if th else "[Up to three items]"),
        ("ขอบเขตการใช้ข้อมูล" if th else "Information use", "[ความลับสำหรับผู้รับที่ระบุ]" if th else "[Confidential to named recipients]"),
    ]
    add_table(doc, details_headers, details, [Cm(5), Cm(12)])

    add_heading(doc, "สิ่งที่บันทึกฉบับนี้ทำให้ชัดขึ้น" if th else "What this note makes clearer", 1)
    add_body(doc, "[สรุปการตัดสินใจที่มีความเสี่ยง สิ่งที่เริ่มชัด และทิศทางถัดไป 1-2 ย่อหน้า]" if th else "[Summarize the decision at risk, what has become clearer, and the next responsible direction in one or two paragraphs.]", italic=True)
    add_heading(doc, "การตัดสินใจที่กำลังมีความเสี่ยง" if th else "Decision currently at risk", 2)
    add_body(doc, "[เขียนเป็นคำถามที่ตัดสินใจได้]" if th else "[Write as a decision question]", bold=True, color=INK)
    add_heading(doc, "ทิศทางที่รับผิดชอบในตอนนี้" if th else "Responsible direction at this point", 2)
    add_body(doc, "[หยุด / จัดการภายใน / ส่งต่อ / ตรวจลึกขึ้น พร้อมเหตุผล]" if th else "[Stop / self-handle / refer / investigate more deeply, with the reason.]", bold=True, color=SIGNAL)

    add_heading(doc, "สิ่งที่เกิดขึ้นตามข้อมูลที่ได้รับ" if th else "What is happening according to the available information", 1)
    add_bullets(doc, [
        "[สิ่งที่สังเกตได้ 1 - แหล่งข้อมูล]" if th else "[Observation 1 - source]",
        "[สิ่งที่สังเกตได้ 2 - แหล่งข้อมูล]" if th else "[Observation 2 - source]",
        "[สิ่งที่สังเกตได้ 3 - แหล่งข้อมูล]" if th else "[Observation 3 - source]",
    ])
    add_heading(doc, "สิ่งที่เคยลองและผลที่เห็น" if th else "What has already been tried and what followed", 2)
    add_body(doc, "[ระบุสิ่งที่ทำ ผลที่สังเกต และสิ่งที่ผลนั้นยังพิสูจน์ไม่ได้]" if th else "[State the action, observed result, and what the result still does not prove.]", italic=True)

    add_heading(doc, "สิ่งที่อาจกำลังสร้างปัญหา" if th else "What may be producing the problem", 1)
    hypothesis_headers = ["สมมติฐาน", "หลักฐานที่สนับสนุน", "สิ่งที่ขัดแย้ง/ยังไม่รู้", "ต้องตรวจอะไรต่อ"] if th else ["Hypothesis", "Supporting evidence", "Contradiction / unknown", "Evidence needed"]
    hypothesis_rows = [
        ("[1]", "[...]", "[...]", "[...]"),
        ("[2]", "[...]", "[...]", "[...]"),
        ("[เพิ่มเฉพาะเมื่อจำเป็น]" if th else "[Only if needed]", "[...]", "[...]", "[...]"),
    ]
    add_table(doc, hypothesis_headers, hypothesis_rows, [Cm(3.5), Cm(4.5), Cm(4.5), Cm(4.5)])

    add_heading(doc, "ความตึงของระบบที่เกี่ยวข้อง" if th else "Relevant system tensions", 1)
    add_body(doc, "[เลือกเฉพาะ คนและภาระ / งานและข้อยกเว้น / อำนาจ / ข้อมูล / เทคโนโลยี ที่เปลี่ยนความเข้าใจหรือการตัดสินใจ]" if th else "[Include only people and load / work and exceptions / authority / information / technology dimensions that change the reading or decision.]", italic=True)

    add_heading(doc, "สิ่งที่ยังไม่ควรสรุป" if th else "What should not yet be concluded", 1)
    add_bullets(doc, [
        "[ข้อสรุปที่ดูสมเหตุผลแต่หลักฐานยังไม่พอ]" if th else "[A plausible conclusion not yet supported]",
        "[บุคคล ทีม ระบบ หรือเทคโนโลยีที่ยังไม่ควรถูกถือเป็นสาเหตุ]" if th else "[A person, team, system, or technology not yet supported as the cause]",
        "[ผลลัพธ์หรือความเสี่ยงที่ยังยืนยันไม่ได้]" if th else "[An outcome or risk that cannot yet be confirmed]",
    ])

    add_heading(doc, "ทางเลือกและผลที่ต้องถือ" if th else "Options and consequences", 1)
    option_headers = ["ทางเลือก", "สิ่งที่ช่วย", "ความเสี่ยง/ต้นทุน", "ต้องรู้อะไรก่อน", "ย้อนกลับได้เพียงใด"] if th else ["Option", "What it enables", "Risk / cost", "What must be known", "Reversibility"]
    option_rows = [("[A]", "[...]", "[...]", "[...]", "[...]"), ("[B]", "[...]", "[...]", "[...]", "[...]"), ("[หยุด/ยังไม่เปลี่ยน]" if th else "[Pause/no change]", "[...]", "[...]", "[...]", "[...]")]
    add_table(doc, option_headers, option_rows, [Cm(3), Cm(3.5), Cm(3.5), Cm(4), Cm(3)])

    add_heading(doc, "การตัดสินใจถัดไปที่แนะนำ" if th else "Recommended next decision", 1)
    add_body(doc, "[หยุด / จัดการภายใน / ส่งต่อ / ตรวจลึกขึ้น]" if th else "[Stop / self-handle / refer / investigate more deeply]", bold=True, color=SIGNAL)
    add_bullets(doc, [
        "[การกระทำที่มีเจ้าของและขอบเขตชัด]" if th else "[Bounded action with a clear owner]",
        "[หลักฐานหรือการสนทนาที่ต้องมี]" if th else "[Evidence or conversation required]",
        "[จุดทบทวนว่าจะไปต่อ หยุด หรือเปลี่ยนทิศ]" if th else "[Review point for continue, stop, or change]",
    ])

    add_heading(doc, "ขอบเขตการใช้บันทึก" if th else "Validity and use boundary", 1)
    boundary = (
        "บันทึกนี้จัดทำจากข้อมูลที่ได้รับภายในช่วงเวลาที่ระบุ เพื่อช่วยให้การตัดสินใจถัดไปชัดขึ้น ไม่ใช่การวินิจฉัยทั้งองค์กร แผนดำเนินงานฉบับสมบูรณ์ การสอบสวนบุคคล คำแนะนำด้านกฎหมาย หรือการรับรองผลลัพธ์ หากข้อมูลหรือสถานการณ์เปลี่ยน เหตุผลในบันทึกอาจต้องได้รับการทบทวนก่อนนำกลับมาใช้"
        if th
        else "This note is based on the information available during the stated period and is intended to make the next decision clearer. It is not an organization-wide diagnosis, a complete implementation plan, a personnel investigation, legal advice, or a guarantee of results. If the information or situation changes, the reasoning may need to be revisited before reuse."
    )
    add_body(doc, boundary)
    add_body(doc, "ปาริศ ฤทธิ์ชัย  |  SE Ocean" if th else "Parit Ritchai  |  SE Ocean", bold=True, color=OCEAN, space_after=0)

    file_name = "problem-first-read-note-template-th.docx" if th else "problem-first-read-note-template-en.docx"
    path = OUT / file_name
    doc.save(path)
    return path


if __name__ == "__main__":
    for language in ("th", "en"):
        print(build_template(language))
