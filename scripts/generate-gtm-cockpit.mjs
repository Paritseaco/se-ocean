import fs from "node:fs/promises";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputPath = process.argv[2];
if (!outputPath) throw new Error("Usage: node generate-gtm-cockpit.mjs <output.xlsx>");

const workbook = Workbook.create();
const sheets = {
	start: workbook.worksheets.add("เริ่มที่นี่"),
	dashboard: workbook.worksheets.add("ภาพรวม"),
	tests: workbook.worksheets.add("ทดสอบภาษา"),
	accounts: workbook.worksheets.add("บัญชีเป้าหมาย"),
	partners: workbook.worksheets.add("พาร์ตเนอร์"),
	opportunities: workbook.worksheets.add("โอกาสสาธารณะ"),
	conversations: workbook.worksheets.add("บทสนทนา"),
	weekly: workbook.worksheets.add("จังหวะรายสัปดาห์"),
	learning: workbook.worksheets.add("เรียนรู้ PFR"),
	rules: workbook.worksheets.add("กติกา"),
};

const C = {
	ocean: "#12313A",
	teal: "#2C6770",
	rust: "#9F3425",
	ink: "#1E292A",
	muted: "#5D6968",
	paper: "#F6F2E9",
	white: "#FFFFFF",
	line: "#D9D5CA",
	input: "#FFF2C7",
	derived: "#DDEBED",
	good: "#DDECDD",
	warn: "#F5E7C7",
	bad: "#F3DAD4",
};

function title(sheet, range, text, subtitle) {
	sheet.getRange(range).merge();
	sheet.getRange(range).values = [[text]];
	sheet.getRange(range).format = {
		fill: C.ocean,
		font: { bold: true, color: C.white, size: 20 },
		verticalAlignment: "center",
	};
	const topRow = Number(range.match(/\d+/)?.[0] ?? 1);
	sheet.getRange(`${range.split(":")[0].replace(/\d+/, String(topRow + 1))}:${range.split(":")[1].replace(/\d+/, String(topRow + 1))}`).merge();
	const subRange = `${range.split(":")[0].replace(/\d+/, String(topRow + 1))}:${range.split(":")[1].replace(/\d+/, String(topRow + 1))}`;
	sheet.getRange(subRange).values = [[subtitle]];
	sheet.getRange(subRange).format = {
		fill: C.paper,
		font: { color: C.muted, italic: true, size: 10 },
		verticalAlignment: "center",
		wrapText: true,
	};
}

function styleHeader(range) {
	range.format = {
		fill: C.teal,
		font: { name: "Aptos", bold: true, color: C.white, size: 10 },
		verticalAlignment: "center",
		wrapText: true,
		borders: { preset: "inside", style: "thin", color: C.line },
	};
}

function styleInput(range) {
	range.format = {
		fill: C.input,
		font: { name: "Aptos", color: C.ink, size: 10 },
		verticalAlignment: "top",
		wrapText: true,
		borders: { insideHorizontal: { style: "thin", color: C.line } },
	};
}

function styleFormula(range) {
	range.format = {
		fill: C.derived,
		font: { name: "Aptos", color: C.ink, size: 10 },
		verticalAlignment: "top",
		wrapText: true,
		borders: { insideHorizontal: { style: "thin", color: C.line } },
	};
}

function baseSheet(sheet) {
	sheet.showGridLines = false;
}

for (const sheet of Object.values(sheets)) baseSheet(sheet);

// START HERE
title(sheets.start, "A1:H1", "SE Ocean — Founder GTM Operating Cockpit", "พื้นที่ทำงานส่วนตัวสำหรับเปลี่ยน strategy ให้เป็นการเรียนรู้จากตลาดจริง โดยไม่เก็บข้อมูลละเอียดอ่อนเกินจำเป็น");
sheets.start.getRange("A4:H4").merge();
sheets.start.getRange("A4:H4").values = [["ใช้ไฟล์นี้อย่างไร"]];
sheets.start.getRange("A4:H4").format = { fill: C.rust, font: { bold: true, color: C.white, size: 13 } };
sheets.start.getRange("A5:H10").values = [
	["01", "เริ่มจากแท็บ ทดสอบภาษา", "บันทึกว่าผู้อ่านเป้าหมายเข้าใจสถานการณ์ เห็นความต่าง และนำปัญหาจริงเข้ามาหรือไม่", null, null, null, null, null],
	["02", "อ่านตลาดก่อนสร้างเส้นทาง", "ใช้ โอกาสสาธารณะ เพื่อเห็นจังหวะตลาดโดยไม่เดาปัญหาของใคร แล้วจึงสร้างเส้นทางความสัมพันธ์ใน บัญชีเป้าหมาย / พาร์ตเนอร์", null, null, null, null, null],
	["03", "บันทึกบทสนทนา ไม่เขียน diagnosis ฟรี", "เก็บเฉพาะสิ่งที่ผู้สนทนารับรู้ การตัดสินใจที่มี consequence และ next action ที่ตกลงกัน", null, null, null, null, null],
	["04", "ทบทวนทุกวันศุกร์", "อัปเดต จังหวะรายสัปดาห์ แล้วอ่าน gate ใน ภาพรวม ก่อนเพิ่มกิจกรรมหรือเปิด campaign ใหม่", null, null, null, null, null],
	["05", "เมื่อมีงานจ่ายเงินจริง ให้ delivery มาก่อน", "ใช้ เรียนรู้ PFR เพื่อดู promise, scope, effort, client use และ proof permission โดยไม่รวม client-facing note ไว้ในไฟล์นี้", null, null, null, null, null],
	["06", "ปรับเมื่อเกิด pattern ซ้ำ", "อย่าเปลี่ยน positioning, ราคา หรือบริการจากความเห็นครั้งเดียว ให้ดู misunderstanding หรือ barrier ที่เกิดซ้ำอย่างน้อย 3 ครั้ง", null, null, null, null, null],
];
for (let row = 5; row <= 10; row += 1) sheets.start.getRange(`C${row}:H${row}`).merge();
sheets.start.getRange("A5:A10").format = { fill: C.ocean, font: { bold: true, color: C.white, size: 12 }, horizontalAlignment: "center", verticalAlignment: "center" };
sheets.start.getRange("B5:B10").format = { fill: C.derived, font: { bold: true, color: C.ocean }, wrapText: true, verticalAlignment: "top" };
sheets.start.getRange("C5:H10").format = { fill: C.paper, font: { color: C.ink }, wrapText: true, verticalAlignment: "top", borders: { insideHorizontal: { style: "thin", color: C.line } } };
sheets.start.getRange("A12:H12").merge();
sheets.start.getRange("A12:H12").values = [["ขอบเขตข้อมูลและความปลอดภัย"]];
sheets.start.getRange("A12:H12").format = { fill: C.ocean, font: { bold: true, color: C.white, size: 13 } };
sheets.start.getRange("A13:H17").values = [
	["เก็บได้", "รหัสองค์กร, บทบาท, public trigger, เส้นทางแนะนำ, outcome, barrier category, next action และรหัสอ้างอิงไปยังระบบจำกัดสิทธิ์", null, null, null, null, null, null],
	["ไม่เก็บในไฟล์นี้", "อีเมล เบอร์โทร ข้อความตรง ความลับลูกค้า เอกสารภายใน diagnosis หรือข้อกล่าวหาที่ตรวจสอบไม่ได้", null, null, null, null, null, null],
	["หลักฐานสาธารณะ", "บันทึก URL วันที่เห็น และคำอธิบายที่เป็นกลาง แยก fact ออกจาก inference เสมอ", null, null, null, null, null, null],
	["สิทธิ์ของลูกค้า", "การหยุด ทำเอง ส่งต่อ หรือลงลึก เป็นผลลัพธ์ที่ถูกต้องได้ การ progression ไม่ใช่ success โดยอัตโนมัติ", null, null, null, null, null, null],
	["แหล่งอ้างอิง", "https://seocean.co.th — เอกสาร strategy ใน repo เป็น source of truth เมื่อคำอธิบายในไฟล์นี้ขัดกัน", null, null, null, null, null, null],
];
for (let row = 13; row <= 17; row += 1) sheets.start.getRange(`B${row}:H${row}`).merge();
sheets.start.getRange("A13:A17").format = { fill: C.derived, font: { bold: true, color: C.ocean }, wrapText: true };
sheets.start.getRange("B13:H17").format = { fill: C.paper, wrapText: true, borders: { insideHorizontal: { style: "thin", color: C.line } } };
sheets.start.getRange("A1:H17").format.rowHeight = 30;
sheets.start.getRange("A1:H2").format.rowHeight = 38;
sheets.start.getRange("A:A").format.columnWidth = 11;
sheets.start.getRange("B:B").format.columnWidth = 29;
sheets.start.getRange("C:H").format.columnWidth = 15;
sheets.start.freezePanes.freezeRows(2);

// RULES — create before formulas/data validation references.
title(sheets.rules, "A1:G1", "กติกาและคำจำกัดความ", "รายการควบคุมสำหรับ dropdown, scoring และ decision gates — แก้เมื่อ strategy source of truth เปลี่ยนเท่านั้น");
const ruleBlocks = [
	["A4", "Tier", ["A", "B", "C", "D"]],
	["B4", "Segment", ["A — Founder/MD bottleneck", "B — Cross-system problem", "C — Technology adoption", "D — High-consequence change"]],
	["C4", "Yes/No", ["Yes", "No", "Unclear"]],
	["D4", "Test status", ["Planned", "Sent", "Completed", "Declined"]],
	["E4", "Conversation outcome", ["Nurture", "Qualified", "PFR invited", "PFR started", "Self-handle", "Refer", "Stop", "Not fit"]],
	["F4", "Permission", ["Internal only", "Anonymous pattern", "Private reference", "Approved quote", "No external use"]],
	["G4", "Opportunity status", ["watch", "time-sensitive", "hold-verify", "closed", "stop"]],
];
for (const [cell, header, values] of ruleBlocks) {
	const col = cell[0];
	sheets.rules.getRange(cell).values = [[header]];
	sheets.rules.getRange(`${col}4:${col}4`).format = { fill: C.teal, font: { bold: true, color: C.white }, wrapText: true };
	sheets.rules.getRange(`${col}5:${col}${4 + values.length}`).values = values.map((v) => [v]);
	sheets.rules.getRange(`${col}5:${col}${4 + values.length}`).format = { fill: C.paper, wrapText: true, borders: { insideHorizontal: { style: "thin", color: C.line } } };
}
sheets.rules.getRange("A14:F14").values = [["Decision gate", "Minimum evidence", "Pass meaning", "Rewrite / stop meaning", "Owner", "Review cadence"]];
styleHeader(sheets.rules.getRange("A14:F14"));
sheets.rules.getRange("A15:F20").values = [
	["Campaign 01 recognition", "5 private tests; ≥3 recognize situation", "Proceed to bounded public + direct motion", "Rewrite/narrow if recognition is weak", "Founder", "After test 5"],
	["Relationship access", "15 account routes + 5 introducer routes", "Enough routes for a bounded outreach cycle", "Do not compensate with volume if access is weak", "Founder", "Weekly"],
	["Conversation fit", "≥2 live decision conversations", "Offer PFR only where fit is real", "Audit relevance and trust before more outreach", "Founder", "Weekly"],
	["Paid entry", "5 qualified invitations; target 3 starts", "Bounded paid clarity is understood", "Fix comprehension before changing price", "Founder", "After invitation 5"],
	["Delivery learning", "3 paid PFRs across ≥2 problem types", "Compare promise, use, effort, outcome", "Do not scale claims before comparable evidence", "Founder", "After delivery 3"],
	["Proof permission", "Explicit permission per artifact/use", "Use only the approved evidence class", "No permission means internal learning only", "Founder", "Every delivery"],
];
styleInput(sheets.rules.getRange("A15:F20"));
sheets.rules.getRange("A:A").format.columnWidth = 24;
sheets.rules.getRange("B:D").format.columnWidth = 31;
sheets.rules.getRange("E:G").format.columnWidth = 16;
sheets.rules.freezePanes.freezeRows(4);

// PRIVATE LANGUAGE TESTS
title(sheets.tests, "A1:N1", "ทดสอบภาษาแบบส่วนตัว", "เป้าหมายแรกคือ 5 คน โดยอย่างน้อย 3 คนเป็น owner / MD / COO; ทดสอบ recognition ไม่ใช่ขอคำชม");
const testHeaders = ["Test ID", "วันที่", "รหัสผู้อ่าน", "บทบาท", "Segment", "เวอร์ชันข้อความ", "สถานะ", "เห็นสถานการณ์นี้ไหม", "อธิบาย SE Ocean ได้ไหม", "เข้าใจ PFR ว่าไม่ใช่ diagnosis ไหม", "ประโยคที่สะดุด", "สิ่งที่เข้าใจผิด", "มี live decision ไหม", "Next action"];
sheets.tests.getRange("A5:N5").values = [testHeaders];
styleHeader(sheets.tests.getRange("A5:N5"));
styleInput(sheets.tests.getRange("A6:N25"));
sheets.tests.getRange("B6:B25").format.numberFormat = "yyyy-mm-dd";
sheets.tests.getRange("E6:E25").dataValidation = { rule: { type: "list", formula1: "'กติกา'!$B$5:$B$8" } };
sheets.tests.getRange("G6:G25").dataValidation = { rule: { type: "list", formula1: "'กติกา'!$D$5:$D$8" } };
for (const col of ["H", "I", "J", "M"]) sheets.tests.getRange(`${col}6:${col}25`).dataValidation = { rule: { type: "list", formula1: "'กติกา'!$C$5:$C$7" } };
sheets.tests.tables.add("A5:N25", true, "PrivateLanguageTests").style = "TableStyleMedium2";
sheets.tests.freezePanes.freezeRows(5);
sheets.tests.getRange("A:A").format.columnWidth = 12;
sheets.tests.getRange("B:B").format.columnWidth = 13;
sheets.tests.getRange("C:C").format.columnWidth = 15;
sheets.tests.getRange("D:F").format.columnWidth = 22;
sheets.tests.getRange("G:J").format.columnWidth = 18;
sheets.tests.getRange("K:N").format.columnWidth = 28;

// ACCOUNT ROUTES
title(sheets.accounts, "A1:U1", "บัญชีเป้าหมายและเส้นทางเข้าถึง", "ใช้รหัสแทนชื่อบุคคล; ให้คะแนนจาก fit และ access ที่มีหลักฐาน ไม่ใช่เดาว่าองค์กรมีปัญหาอะไรภายใน");
const accountHeaders = ["Account ID", "Tier", "Segment", "รหัสองค์กร", "ตลาด", "ขนาดโดยประมาณ", "Decision owner role", "Public trigger", "Source URL", "Fit: consequence (0-3)", "Fit: cross-system (0-3)", "Fit: timing (0-3)", "Access (0-3)", "Trust route (0-3)", "คะแนนรวม", "Priority gate", "Access route", "Restricted contact ref", "Last action", "Next action date", "Outcome / barrier"];
sheets.accounts.getRange("A5:U5").values = [accountHeaders];
styleHeader(sheets.accounts.getRange("A5:U5"));
styleInput(sheets.accounts.getRange("A6:N45"));
styleFormula(sheets.accounts.getRange("O6:P45"));
styleInput(sheets.accounts.getRange("Q6:U45"));
sheets.accounts.getRange("O6").formulas = [["=IF(A6=\"\",\"\",SUM(J6:N6))"]];
sheets.accounts.getRange("O6:O45").fillDown();
sheets.accounts.getRange("P6").formulas = [["=IF(A6=\"\",\"\",IF(O6>=12,\"A\",IF(O6>=9,\"B\",\"C\")))"]];
sheets.accounts.getRange("P6:P45").fillDown();
sheets.accounts.getRange("B6:B45").dataValidation = { rule: { type: "list", formula1: "'กติกา'!$A$5:$A$8" } };
sheets.accounts.getRange("C6:C45").dataValidation = { rule: { type: "list", formula1: "'กติกา'!$B$5:$B$8" } };
for (const col of ["J", "K", "L", "M", "N"]) sheets.accounts.getRange(`${col}6:${col}45`).dataValidation = { rule: { type: "whole", operator: "between", formula1: 0, formula2: 3 } };
sheets.accounts.getRange("S6:S45").format.numberFormat = "yyyy-mm-dd";
sheets.accounts.getRange("T6:T45").format.numberFormat = "yyyy-mm-dd";
sheets.accounts.getRange("O6:O45").format.numberFormat = "0";
sheets.accounts.getRange("O6:O45").conditionalFormats.add("colorScale", { criteria: [{ type: "lowestValue", color: C.bad }, { type: "percentile", value: 50, color: C.warn }, { type: "highestValue", color: C.good }] });
sheets.accounts.tables.add("A5:U45", true, "TargetAccountRoutes").style = "TableStyleMedium2";
sheets.accounts.freezePanes.freezeRows(5);
sheets.accounts.freezePanes.freezeColumns(4);
sheets.accounts.getRange("A:C").format.columnWidth = 15;
sheets.accounts.getRange("D:I").format.columnWidth = 22;
sheets.accounts.getRange("J:P").format.columnWidth = 16;
sheets.accounts.getRange("Q:U").format.columnWidth = 24;

// PARTNER ROUTES
title(sheets.partners, "A1:N1", "พาร์ตเนอร์และผู้แนะนำ", "ประเมินว่าเขาเห็น decision risk ก่อน implementation หรือไม่; ไม่ขอให้เปิดเผยปัญหาลูกค้าหรือรับรอง SE Ocean เกินหลักฐาน");
const partnerHeaders = ["Partner ID", "ประเภท", "ตลาด", "รหัสองค์กร/บุคคล", "เหตุผลที่เกี่ยวข้อง", "กลุ่มที่เข้าถึง", "เข้าใจบทบาท SE Ocean", "Access quality (0-3)", "Trust (0-3)", "Problem proximity (0-3)", "คะแนนรวม", "Restricted contact ref", "Next action", "Outcome"];
sheets.partners.getRange("A5:N5").values = [partnerHeaders];
styleHeader(sheets.partners.getRange("A5:N5"));
styleInput(sheets.partners.getRange("A6:J25"));
styleFormula(sheets.partners.getRange("K6:K25"));
styleInput(sheets.partners.getRange("L6:N25"));
sheets.partners.getRange("K6").formulas = [["=IF(A6=\"\",\"\",SUM(H6:J6))"]];
sheets.partners.getRange("K6:K25").fillDown();
sheets.partners.getRange("G6:G25").dataValidation = { rule: { type: "list", formula1: "'กติกา'!$C$5:$C$7" } };
for (const col of ["H", "I", "J"]) sheets.partners.getRange(`${col}6:${col}25`).dataValidation = { rule: { type: "whole", operator: "between", formula1: 0, formula2: 3 } };
sheets.partners.tables.add("A5:N25", true, "PartnerRoutes").style = "TableStyleMedium2";
sheets.partners.freezePanes.freezeRows(5);
sheets.partners.getRange("A:D").format.columnWidth = 16;
sheets.partners.getRange("E:G").format.columnWidth = 25;
sheets.partners.getRange("H:K").format.columnWidth = 17;
sheets.partners.getRange("L:N").format.columnWidth = 24;

// PUBLIC OPPORTUNITY WATCH
title(sheets.opportunities, "A1:Q1", "Public Opportunity Watch — โอกาสสาธารณะที่ยืนยันได้", "ใช้ข้อมูลสาธารณะเพื่ออ่านจังหวะตลาด ไม่ใช่สรุปว่าองค์กรหรือผู้เข้าร่วมมีปัญหา; สิงคโปร์ยังคง partner-led จนกว่าจะมีเส้นทางความสัมพันธ์จริง");
const opportunityHeaders = ["Opportunity ID", "ตลาด", "วันที่ยืนยัน", "สิ้นสุดช่วงเวลา", "หน่วยงาน / node", "Public trigger", "สิ่งที่หลักฐานยืนยัน", "สิ่งที่ยังยืนยันไม่ได้", "Segment", "บทบาทต่อ GTM", "การกระทำที่รับผิดชอบ", "ห้ามทำ", "Source URL", "สถานะ", "ทบทวนครั้งถัดไป", "Owner", "หมายเหตุ"];
const opportunityRows = [
	["th_ai_ready_2026", "Thailand", "2026-06-05", "2026-09-30", "AIS Business x Microsoft AI Ready for SMEs", "Roadshow 7 ภูมิภาคและการอบรมสำหรับ SME มากกว่า 700 ราย; package เปิดกลาง มิ.ย.–ก.ย. 2026", "มีแรงผลักระดับประเทศด้านการเข้าถึงและความรู้พื้นฐาน AI สำหรับ SME", "ไม่ได้ยืนยันว่าผู้เข้าร่วมรายใดมีปัญหา adoption หรือ transformation", "C", "market context / specialist route", "ติดตามกำหนดการสาธารณะและทดสอบภาษา adoption vs transformation กับ specialist ที่ยินยอม", "ห้ามใช้รายชื่อผู้เข้าร่วมเพื่อขายตรงหรืออ้างความร่วมมือ", "https://www.ais.th/en/business/news-and-activity/announcements/ai-ready-for-sme", "time-sensitive", "2026-08-11", "Parit", "แหล่งทางการระบุเพียงสิ้นเดือนกันยายน จึงบันทึกวันสิ้นเดือนเพื่อใช้เตือน"],
	["th_etda_growth_2026", "Thailand", "2026-05-07", "unknown", "ETDA SMEs Growth 2026", "โครงการใน 16 จังหวัด ครอบคลุมการค้า บริการ/ท่องเที่ยว/โรงแรม และการผลิต", "SME ต้องการการอ่านบริบทและปัญหาก่อนเลือกเครื่องมือและลงมือ", "ไม่ได้ยืนยันปัญหาภายในของผู้เข้าร่วมหรือสถานะผู้ให้บริการของ SE Ocean", "C", "market learning / event route", "ศึกษาผลลัพธ์หรือกิจกรรมสาธารณะหนึ่งจุด แล้วสร้าง synthetic post-readiness scenario", "ห้ามทำให้เข้าใจว่า SE Ocean เป็น ETDA assessment หรือทำซ้ำ check-up", "https://www.etda.or.th/th/pr-news/open_SMEs_Growth_2026.aspx?feed=590fb9ad-c550-4bc5-9a56-459ad4891d74", "watch", "2026-08-18", "Parit", "ยืนยันวันกิจกรรมจากหน้าทางการก่อนเข้าร่วมทุกครั้ง"],
	["th_depa_ai_transform_2026", "Thailand", "2026-08-09", "unknown", "depa AI Transformation", "เคยพบหน้าสาธารณะที่อาจเกี่ยวข้องกับ AI ในการดำเนินงาน SME", "ยืนยันได้เพียงว่ามี public signal ที่อาจเกี่ยวข้อง", "หน้าแหล่งทางการเปิดไม่ได้ จึงห้ามใช้ claim หรือ action ใดพึ่งพาข้อมูลนี้", "C", "source verification only", "ลองตรวจแหล่งทางการใหม่ และแทนที่แถวนี้เมื่อยืนยันข้อความโดยตรงได้แล้ว", "ห้ามอ้างอิง ติดต่อผู้รับประโยชน์ หรือสร้าง messaging จากหน้าที่ยังเปิดไม่ได้", "https://www.depa.or.th/en/article-view/20260507_09", "hold-verify", "2026-08-18", "Parit", "Official URL returned internal error on 2026-08-09"],
	["sg_ai_impact_awards_2026", "Singapore", "2026-05-21", "2026-08-14", "IMDA x SBF SME AI Impact Awards", "เปิด nomination 1 มิ.ย.–14 ส.ค. 2026; มีแผนประกาศผู้ชนะไม่เกิน 30 รายใน 13 ต.ค.", "สิงคโปร์กำลังนิยามภาษาหลักฐานสำหรับผลกระทบ AI ของ SME", "ไม่ได้ยืนยัน local proof หรือสิทธิ์เข้าถึงผู้สมัครของ SE Ocean", "C", "market evidence / event route", "ติดตามเกณฑ์และผู้ชนะที่เปิดเผยภายหลังเพื่อศึกษาภาษาของ measurable adoption", "ห้ามติดต่อผู้สมัครก่อนข้อมูลเป็นสาธารณะหรืออ้าง local proof", "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2026/building-ai-ready-enterprises", "time-sensitive", "2026-08-12", "Parit", "ไม่ได้เสนอให้ SE Ocean สมัครรางวัล"],
	["sg_singtel_aidea_2026", "Singapore", "2026-04-29", "unknown", "Singtel x SIM Academy AI.dea", "โครงการช่วย SME เคลื่อนจาก experimentation ไป implementation", "ตลาดแยกความสามารถในการทดลองออกจากความสามารถในการนำไปใช้จริง", "ไม่ได้ยืนยัน internal resistance หรือสร้าง partner relationship", "C", "partner / market learning", "ศึกษาช่องว่าง implementation; หา local learning route หลัง English Campaign 02 ผ่าน private test", "ห้ามแข่งในฐานะ generic AI training หรืออ้างความร่วมมือ", "https://www.singtel.com/about-us/media-centre/news-releases/singtel-singapore-launches-ai-dea-programme", "watch", "2026-08-25", "Parit", "Partner route ต้องมี English artifact และความสัมพันธ์จริงก่อน"],
	["sg_fnb_integration_2026", "Singapore", "2026-07-15", "unknown", "EnterpriseSG x UOB F&B AI and Digital Integration", "ช่วยธุรกิจ F&B อย่างน้อย 200 รายขยับจากระบบแยกส่วนสู่ integrated AI-enabled operations", "การเชื่อมหลายระบบเป็น transformation theme ที่เกิดขึ้นจริง", "ไม่ได้ยืนยันว่าผู้เข้าร่วมมีแรงต้านหรือ workflow failure", "C", "partner / association route", "ใช้ integration เป็น trigger family และเริ่มจาก association/specialist conversation", "ห้ามอนุมานปัญหาของผู้เข้าร่วมหรือใช้ programme list เพื่อขาย", "https://www.enterprisesg.gov.sg/resources/media-centre/media-releases/2026/july/mr03126_enterprisesg-and-uob-launch-programme-to-drive-ai-adoption-and-digital-integration", "watch", "2026-08-25", "Parit", "Singapore remains partner-led until local evidence exists"],
	["sg_grab_ai_sme_2026", "Singapore", "2026-05-21", "unknown", "IMDA x Grab AI Programme for SMEs", "โครงการตั้งเป้าเข้าถึง SME 10,000 รายใน F&B e-commerce และ retail ผ่าน training และ tools", "กิจกรรมด้าน literacy/access ขนาดใหญ่จะสร้างคำถาม downstream เรื่องระบบงาน", "ไม่ได้ยืนยันว่าผู้เข้าร่วมต้องการ transformation work", "C", "market learning / future roundtable", "สังเกตคำถามหลัง literacy และเตรียมแนวคิด roundtable เรื่อง workflow/decision แบบมีขอบเขต", "ห้าม pitch transformation กว้างเข้าไปใน awareness programme", "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2026/building-ai-ready-enterprises", "watch", "2026-09-01", "Parit", "ห้าม institutional outreach จนกว่าจะมี local relationship/introduction"],
	["sg_sbf_ai_calendar_2h26", "Singapore", "2026-08-09", "2026-10-06", "Singapore Business Federation Institute", "ปฏิทิน 2H2026 มี AI business systems, AI use-case discovery และ CXO enterprise transformation", "มี buyer-learning moments ตั้งแต่ tool use ไปจน enterprise transformation", "การเข้าร่วมไม่ได้สร้าง permission ให้ขายแก่ผู้เข้าร่วม", "C", "market language / event route", "ศึกษาภาษา buyer จากชื่อและ agenda; เข้าร่วมเฉพาะช่องทางเปิดหรือมีผู้แนะนำ", "ห้ามใช้ attendee list เป็น leads หรืออ้าง SBF endorsement", "https://www.sbf.org.sg/docs/default-source/jobs-skills/sbi-training-calendar-2h26-%28final%29.pdf?sfvrsn=6c594ae3_1", "time-sensitive", "2026-08-18", "Parit", "วันที่เกี่ยวข้อง 25 ส.ค., 18 ก.ย. และ 6 ต.ค. 2026; ตรวจ availability ก่อนลงมือ"],
	["sg_champions_ai_2026", "Singapore", "2026-03-02", "unknown", "EnterpriseSG x DISG Champions of AI", "ให้ customised support และ curated expertise สำหรับ enterprise-wide AI transformation", "Enterprise-wide transformation ถูกแยกออกจาก tool adoption", "ไม่ได้ทำให้ SE Ocean eligible, affiliated หรือมี local proof", "C", "market context / specialist route", "ศึกษาขอบเขต enterprise-wide และ support boundary เพื่อทำให้ service distinction คมขึ้น", "ห้ามติดต่อบริษัทในโครงการหากไม่มีความสัมพันธ์หรือคำเชิญสาธารณะ", "https://www.enterprisesg.gov.sg/resources/media-centre/media-releases/2026/march/mr00926_champions-of-ai-programme", "watch", "2026-09-01", "Parit", "ใช้เป็น context ไม่ใช่ immediate acquisition route"],
	["sg_retail_idp_2026", "Singapore", "2026-07-02", "unknown", "EnterpriseSG Retail Industry Digital Plan", "ร้านค้าปลีกกว่า 2,000 รายเข้าถึง guidance ด้าน AI/digital สำหรับ staff training, operations และ revenue", "AI adoption เชื่อมกับบทบาท workflow การตัดสินใจ และการรักษา human touch", "ไม่ได้แปลว่าทุกร้านต้องใช้ SE Ocean หรือใช้ผลลัพธ์สาธารณะเป็น proof ของเราได้", "C", "market learning / association route", "ศึกษาคำถามเรื่อง role/workflow หลัง adoption; คุย association หลัง English recognition test ผ่าน", "ห้ามดึงชื่อบริษัทเป็น cold list หรืออ้าง published outcomes เป็นผลงานเรา", "https://www.enterprisesg.gov.sg/resources/media-centre/news/2026/may/more-digital-and-ai-tools-for-local-retailers-to-train-staff-improve-operations-and-revenue", "watch", "2026-09-01", "Parit", "ใช้พัฒนาภาษา human-plus-technology และ downstream capability design"],
];
sheets.opportunities.getRange("A5:Q5").values = [opportunityHeaders];
styleHeader(sheets.opportunities.getRange("A5:Q5"));
styleFormula(sheets.opportunities.getRange("A6:M35"));
styleInput(sheets.opportunities.getRange("N6:Q35"));
sheets.opportunities.getRange(`A6:Q${5 + opportunityRows.length}`).values = opportunityRows;
sheets.opportunities.getRange("N6:N35").dataValidation = { rule: { type: "list", formula1: "'กติกา'!$G$5:$G$9" } };
sheets.opportunities.getRange("C6:D35").format.numberFormat = "yyyy-mm-dd";
sheets.opportunities.getRange("O6:O35").format.numberFormat = "yyyy-mm-dd";
sheets.opportunities.getRange("N6:N35").conditionalFormats.add("containsText", { text: "time-sensitive", format: { fill: C.warn, font: { color: C.rust, bold: true } } });
sheets.opportunities.getRange("N6:N35").conditionalFormats.add("containsText", { text: "hold-verify", format: { fill: C.bad, font: { color: C.rust, bold: true } } });
sheets.opportunities.getRange("N6:N35").conditionalFormats.add("containsText", { text: "watch", format: { fill: C.good, font: { color: C.ocean, bold: true } } });
sheets.opportunities.tables.add("A5:Q35", true, "PublicOpportunityWatch").style = "TableStyleMedium2";
sheets.opportunities.freezePanes.freezeRows(5);
sheets.opportunities.freezePanes.freezeColumns(5);
sheets.opportunities.getRange("A:D").format.columnWidth = 15;
sheets.opportunities.getRange("E:E").format.columnWidth = 28;
sheets.opportunities.getRange("F:L").format.columnWidth = 34;
sheets.opportunities.getRange("M:M").format.columnWidth = 42;
sheets.opportunities.getRange("N:Q").format.columnWidth = 18;

// CONVERSATIONS
title(sheets.conversations, "A1:P1", "บทสนทนาและ conversion ที่มีคุณภาพ", "บันทึกการตัดสินใจและ next action; ห้ามใช้ fit call เป็น diagnosis ฟรี หรือวัด success จากการขายต่ออย่างเดียว");
const conversationHeaders = ["Conversation ID", "วันที่", "Account/Partner ID", "บทบาท", "Channel", "Situation recognition", "Live consequential decision", "Decision-owner access", "Evidence boundary workable", "PFR understood", "Primary objection", "What became clearer", "Outcome", "Next action", "Next action date", "Restricted note ref"];
sheets.conversations.getRange("A5:P5").values = [conversationHeaders];
styleHeader(sheets.conversations.getRange("A5:P5"));
styleInput(sheets.conversations.getRange("A6:P55"));
sheets.conversations.getRange("B6:B55").format.numberFormat = "yyyy-mm-dd";
sheets.conversations.getRange("O6:O55").format.numberFormat = "yyyy-mm-dd";
for (const col of ["F", "G", "H", "I", "J"]) sheets.conversations.getRange(`${col}6:${col}55`).dataValidation = { rule: { type: "list", formula1: "'กติกา'!$C$5:$C$7" } };
sheets.conversations.getRange("M6:M55").dataValidation = { rule: { type: "list", formula1: "'กติกา'!$E$5:$E$12" } };
sheets.conversations.tables.add("A5:P55", true, "CommercialConversations").style = "TableStyleMedium2";
sheets.conversations.freezePanes.freezeRows(5);
sheets.conversations.getRange("A:E").format.columnWidth = 17;
sheets.conversations.getRange("F:J").format.columnWidth = 20;
sheets.conversations.getRange("K:P").format.columnWidth = 27;

// WEEKLY RHYTHM
title(sheets.weekly, "A1:Q1", "จังหวะรายสัปดาห์และ capacity", "เป้าหมายก่อน paid delivery คือ 7 focused hours; เมื่อมีงานจ่ายเงินจริง delivery quality มาก่อน activity targets");
const weeklyHeaders = ["สัปดาห์เริ่ม", "Private tests", "Account touches", "Partner touches", "Primary posts", "Supporting assets", "Qualified replies", "Fit conversations", "PFR invitations", "Paid starts", "PFR deliveries", "Focused hours", "Reply rate", "Conversation rate", "Paid-start rate", "Capacity state", "Learning / decision"];
sheets.weekly.getRange("A5:Q5").values = [weeklyHeaders];
styleHeader(sheets.weekly.getRange("A5:Q5"));
styleInput(sheets.weekly.getRange("A6:L17"));
styleFormula(sheets.weekly.getRange("M6:P17"));
styleInput(sheets.weekly.getRange("Q6:Q17"));
sheets.weekly.getRange("M6").formulas = [["=IF(A6=\"\",\"\",IF(C6=0,0,G6/C6))"]];
sheets.weekly.getRange("M6:M17").fillDown();
sheets.weekly.getRange("N6").formulas = [["=IF(A6=\"\",\"\",IF(G6=0,0,H6/G6))"]];
sheets.weekly.getRange("N6:N17").fillDown();
sheets.weekly.getRange("O6").formulas = [["=IF(A6=\"\",\"\",IF(I6=0,0,J6/I6))"]];
sheets.weekly.getRange("O6:O17").fillDown();
sheets.weekly.getRange("P6").formulas = [["=IF(A6=\"\",\"\",IF(K6>0,\"DELIVERY FIRST\",IF(L6>7,\"OVER CAPACITY\",\"WITHIN CAPACITY\")))"]];
sheets.weekly.getRange("P6:P17").fillDown();
sheets.weekly.getRange("A6:A17").format.numberFormat = "yyyy-mm-dd";
sheets.weekly.getRange("B6:L17").format.numberFormat = "0";
sheets.weekly.getRange("M6:O17").format.numberFormat = "0.0%";
sheets.weekly.getRange("P6:P17").conditionalFormats.add("containsText", { text: "WITHIN CAPACITY", format: { fill: C.good, font: { color: C.ocean, bold: true } } });
sheets.weekly.getRange("P6:P17").conditionalFormats.add("containsText", { text: "OVER CAPACITY", format: { fill: C.bad, font: { color: C.rust, bold: true } } });
sheets.weekly.getRange("P6:P17").conditionalFormats.add("containsText", { text: "DELIVERY FIRST", format: { fill: C.warn, font: { color: C.rust, bold: true } } });
sheets.weekly.tables.add("A5:Q17", true, "WeeklyRhythm").style = "TableStyleMedium2";
sheets.weekly.freezePanes.freezeRows(5);
sheets.weekly.getRange("A:A").format.columnWidth = 15;
sheets.weekly.getRange("B:L").format.columnWidth = 15;
sheets.weekly.getRange("M:P").format.columnWidth = 18;
sheets.weekly.getRange("Q:Q").format.columnWidth = 34;

// PFR LEARNING
title(sheets.learning, "A1:Q1", "การเรียนรู้จาก Problem First Read", "หนึ่งแถวต่อ paid engagement; client-facing note และข้อมูลละเอียดอ่อนต้องอยู่ในพื้นที่จำกัดสิทธิ์แยกจาก cockpit นี้");
const learningHeaders = ["Engagement ID", "วันที่ส่งมอบ", "Problem type", "Promise understood", "Evidence vs hypothesis clear", "Client clarity (1-5)", "Client could use note", "Outcome", "Prep hours", "Session hours", "Analysis hours", "Writing hours", "Total hours", "Scope held", "Permission", "Repeated misunderstanding", "Service decision"];
sheets.learning.getRange("A5:Q5").values = [learningHeaders];
styleHeader(sheets.learning.getRange("A5:Q5"));
styleInput(sheets.learning.getRange("A6:L15"));
styleFormula(sheets.learning.getRange("M6:M15"));
styleInput(sheets.learning.getRange("N6:Q15"));
sheets.learning.getRange("M6").formulas = [["=IF(A6=\"\",\"\",SUM(I6:L6))"]];
sheets.learning.getRange("M6:M15").fillDown();
sheets.learning.getRange("B6:B15").format.numberFormat = "yyyy-mm-dd";
for (const col of ["D", "E", "G", "N"]) sheets.learning.getRange(`${col}6:${col}15`).dataValidation = { rule: { type: "list", formula1: "'กติกา'!$C$5:$C$7" } };
sheets.learning.getRange("F6:F15").dataValidation = { rule: { type: "whole", operator: "between", formula1: 1, formula2: 5 } };
sheets.learning.getRange("O6:O15").dataValidation = { rule: { type: "list", formula1: "'กติกา'!$F$5:$F$9" } };
sheets.learning.getRange("I6:M15").format.numberFormat = "0.0";
sheets.learning.tables.add("A5:Q15", true, "PFRLearning").style = "TableStyleMedium2";
sheets.learning.freezePanes.freezeRows(5);
sheets.learning.getRange("A:H").format.columnWidth = 21;
sheets.learning.getRange("I:O").format.columnWidth = 16;
sheets.learning.getRange("P:Q").format.columnWidth = 30;

// DASHBOARD — formulas reference all source tabs.
title(sheets.dashboard, "A1:J1", "ภาพรวม: ตลาดกำลังบอกอะไรเรา", "ตัวเลขเป็นผลจากข้อมูลที่บันทึกไว้ ไม่ใช่เป้าหมายเพื่อบังคับ progression; อ่าน decision gate ก่อนเพิ่ม volume");
sheets.dashboard.getRange("A4:J4").merge();
sheets.dashboard.getRange("A4:J4").values = [["North Star — ลูกค้าเริ่มจากขอบเขตที่เข้าใจได้ และตัดสินใจลงลึกอย่างมีเหตุผลโดยไม่ถูกขายงานเกินความจำเป็น"]];
sheets.dashboard.getRange("A4:J4").format = { fill: C.rust, font: { bold: true, color: C.white, size: 12 }, wrapText: true };

sheets.dashboard.getRange("A6:B6").values = [["Private tests", "Recognized"]];
sheets.dashboard.getRange("D6:E6").values = [["Account routes", "Introducer routes"]];
sheets.dashboard.getRange("G6:H6").values = [["Qualified conversations", "Paid starts"]];
sheets.dashboard.getRange("I6:J6").values = [["PFR deliveries", "Focused hours"]];
for (const range of ["A6:B6", "D6:E6", "G6:H6", "I6:J6"]) styleHeader(sheets.dashboard.getRange(range));
sheets.dashboard.getRange("A7").formulas = [["=COUNTIF('ทดสอบภาษา'!$G$6:$G$25,\"Completed\")"]];
sheets.dashboard.getRange("B7").formulas = [["=COUNTIF('ทดสอบภาษา'!$H$6:$H$25,\"Yes\")"]];
sheets.dashboard.getRange("D7").formulas = [["=COUNTIF('บัญชีเป้าหมาย'!$A$6:$A$45,\"<>\")"]];
sheets.dashboard.getRange("E7").formulas = [["=COUNTIF('พาร์ตเนอร์'!$A$6:$A$25,\"<>\")"]];
sheets.dashboard.getRange("G7").formulas = [["=COUNTIF('บทสนทนา'!$M$6:$M$55,\"Qualified\")+COUNTIF('บทสนทนา'!$M$6:$M$55,\"PFR invited\")+COUNTIF('บทสนทนา'!$M$6:$M$55,\"PFR started\")"]];
sheets.dashboard.getRange("H7").formulas = [["=COUNTIF('บทสนทนา'!$M$6:$M$55,\"PFR started\")"]];
sheets.dashboard.getRange("I7").formulas = [["=COUNTIF('เรียนรู้ PFR'!$A$6:$A$15,\"<>\")"]];
sheets.dashboard.getRange("J7").formulas = [["=SUM('จังหวะรายสัปดาห์'!$L$6:$L$17)"]];
for (const range of ["A7:B7", "D7:E7", "G7:J7"]) {
	sheets.dashboard.getRange(range).format = { fill: C.derived, font: { bold: true, color: C.ocean, size: 20 }, horizontalAlignment: "center", verticalAlignment: "center", borders: { preset: "outside", style: "thin", color: C.line } };
}
sheets.dashboard.getRange("A10:F10").values = [["Decision gate", "Current", "Target", "Status", "Evidence meaning", "Next responsible move"]];
styleHeader(sheets.dashboard.getRange("A10:F10"));
sheets.dashboard.getRange("A11:A15").values = [["Campaign 01 recognition"], ["Relationship access"], ["Fit conversations"], ["Paid entry"], ["Delivery learning"]];
sheets.dashboard.getRange("B11").formulas = [["=B7"]];
sheets.dashboard.getRange("B12").formulas = [["=D7+E7"]];
sheets.dashboard.getRange("B13").formulas = [["=G7"]];
sheets.dashboard.getRange("B14").formulas = [["=H7"]];
sheets.dashboard.getRange("B15").formulas = [["=I7"]];
sheets.dashboard.getRange("C11:C15").values = [[3], [20], [2], [3], [3]];
sheets.dashboard.getRange("D11").formulas = [["=IF(A7<5,\"NOT ENOUGH DATA\",IF(B7>=3,\"PASS\",\"REWRITE\"))"]];
sheets.dashboard.getRange("D12").formulas = [["=IF(AND(D7>=15,E7>=5),\"PASS\",\"BUILD ROUTES\")"]];
sheets.dashboard.getRange("D13").formulas = [["=IF(G7>=2,\"PASS\",\"TEST FIT\")"]];
sheets.dashboard.getRange("D14").formulas = [["=IF(H7>=3,\"PASS\",\"LEARN BARRIER\")"]];
sheets.dashboard.getRange("D15").formulas = [["=IF(I7>=3,\"PASS\",\"DELIVER FIRST\")"]];
sheets.dashboard.getRange("E11:F15").values = [
	["3 target readers independently recognize the situation", "Complete five private tests; rewrite only if recognition is weak"],
	["15 account routes and 5 introducer routes exist", "Build real relationship routes outside Git; do not replace access with volume"],
	["At least two conversations contain a live consequential decision", "Run bounded outreach and audit relevance before increasing activity"],
	["Three fit buyers start PFR or one repeated barrier becomes clear", "Fix comprehension before changing price or scope"],
	["Three paid PFRs across at least two problem types", "Prioritize delivery; compare promise, use, effort and outcome"],
];
styleInput(sheets.dashboard.getRange("A11:A15"));
styleFormula(sheets.dashboard.getRange("B11:D15"));
styleInput(sheets.dashboard.getRange("E11:F15"));
sheets.dashboard.getRange("D11:D15").conditionalFormats.add("containsText", { text: "PASS", format: { fill: C.good, font: { color: C.ocean, bold: true } } });
sheets.dashboard.getRange("D11:D15").conditionalFormats.add("containsText", { text: "REWRITE", format: { fill: C.bad, font: { color: C.rust, bold: true } } });
sheets.dashboard.getRange("D11:D15").conditionalFormats.add("containsText", { text: "NOT ENOUGH DATA", format: { fill: C.warn, font: { color: C.rust, bold: true } } });

sheets.dashboard.getRange("H10:J10").merge();
sheets.dashboard.getRange("H10:J10").values = [["คำตัดสินใจปัจจุบัน"]];
sheets.dashboard.getRange("H10:J10").format = { fill: C.ocean, font: { bold: true, color: C.white, size: 12 } };
sheets.dashboard.getRange("H11:J14").merge();
sheets.dashboard.getRange("H11:J14").formulas = [["=IF(A7<5,\"ทำ private language test ให้ครบ 5 คนก่อนเผยแพร่ Campaign 01\",IF(B7<3,\"แก้ภาษาหรือจำกัด segment จาก misunderstanding ที่เกิดซ้ำ\",IF(D7<15,\"เติม 15 account routes และ 5 introducer routes\",IF(G7<2,\"เริ่ม bounded outreach และหาสอง live decision conversations\",IF(H7<3,\"เชิญเฉพาะ fit cases เข้า PFR และบันทึก barrier\",IF(I7<3,\"หยุดเพิ่ม acquisition และให้ความสำคัญกับ paid delivery\",\"ทบทวนหลักฐานทั้งรอบก่อนขยาย phase\"))))))"]];
sheets.dashboard.getRange("H11:J14").format = { fill: C.paper, font: { bold: true, color: C.ocean, size: 14 }, wrapText: true, verticalAlignment: "center", horizontalAlignment: "left", borders: { preset: "outside", style: "medium", color: C.rust } };
sheets.dashboard.getRange("H16:J16").merge();
sheets.dashboard.getRange("H16:J16").values = [["สีเหลือง = ช่องที่กรอกเอง · สีฟ้า = สูตร · เขียว = gate ผ่าน · แดง = ต้องแก้ · ไม่มีข้อมูล = ยังห้ามสรุป"]];
sheets.dashboard.getRange("H16:J16").format = { fill: C.input, font: { color: C.muted, italic: true }, wrapText: true };
sheets.dashboard.getRange("A:A").format.columnWidth = 25;
sheets.dashboard.getRange("B:D").format.columnWidth = 16;
sheets.dashboard.getRange("E:F").format.columnWidth = 34;
sheets.dashboard.getRange("G:G").format.columnWidth = 22;
sheets.dashboard.getRange("H:J").format.columnWidth = 22;
sheets.dashboard.getRange("A1:J2").format.rowHeight = 38;
sheets.dashboard.getRange("A6:J7").format.rowHeight = 34;
sheets.dashboard.getRange("A10:J16").format.rowHeight = 31;
sheets.dashboard.freezePanes.freezeRows(4);

// Final workbook-wide status formatting.
for (const sheet of [sheets.tests, sheets.accounts, sheets.partners, sheets.opportunities, sheets.conversations, sheets.weekly, sheets.learning]) {
	const usedRange = sheet.getUsedRange();
	if (usedRange) usedRange.format.wrapText = true;
}

await fs.mkdir(outputPath.slice(0, outputPath.lastIndexOf("/")), { recursive: true });
const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);

const dashboardCheck = await workbook.inspect({ kind: "table", range: "ภาพรวม!A1:J16", include: "values,formulas", tableMaxRows: 20, tableMaxCols: 12, maxChars: 8000 });
console.log(dashboardCheck.ndjson);
const formulaErrors = await workbook.inspect({ kind: "match", searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A", options: { useRegex: true, maxResults: 300 }, summary: "final formula error scan" });
console.log(formulaErrors.ndjson);

const previewDir = outputPath.replace(/\.xlsx$/i, "-previews");
await fs.mkdir(previewDir, { recursive: true });
for (const sheetName of Object.values(sheets).map((sheet) => sheet.name)) {
	const preview = await workbook.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
	await fs.writeFile(`${previewDir}/${sheetName}.png`, new Uint8Array(await preview.arrayBuffer()));
}
console.log(`Saved ${outputPath}`);
console.log(`Rendered previews to ${previewDir}`);
