# SE Ocean Proof Register and Consent Operating System 2026

สถานะ: พร้อมใช้กับงานจริง / ไม่ใช่เงื่อนไขก่อนเปิดตัว

## หลักการ

Proof เป็น permission layer หลังงานมีประโยชน์ ไม่ใช่สิ่งที่ลูกค้าต้องจ่ายเพิ่มด้วยการเปิดเผยความเปราะบาง การส่งมอบ การชำระเงิน และความสัมพันธ์ต้องไม่ขึ้นกับการอนุญาตให้ใช้หลักฐาน

## Close-out sequence

1. ส่งมอบงานและยืนยันว่าขอบเขตปิดแล้ว
2. เว้นระยะให้ลูกค้าเห็นผลของการตัดสินใจหรือการทดลอง
3. ขอ learning reflection: อะไรชัดขึ้น อะไรทำงานได้ดีขึ้น อะไรยังไม่ควรสรุป
4. เสนอระดับ permission โดยให้ `no public use` เป็นตัวเลือกจริง
5. บันทึก wording, anonymity, channel, expiry และข้อห้ามใน Proof Register
6. ส่ง draft ให้ client approve ก่อนเผยแพร่ทุกครั้ง
7. ทบทวนหรือถอนเมื่อถึง review date หรือเมื่อบริบทเปลี่ยน

## Permission levels

| Level | ใช้ได้อย่างไร | Public หรือไม่ |
| --- | --- | --- |
| `private_reference` | แนะนำให้ qualified buyer คุยเป็นการส่วนตัวตามที่ client อนุมัติ | ไม่ public |
| `anonymous_artifact` | ใช้ artifact ที่ลบตัวตนและรายละเอียดระบุตัวได้ | Public ภายใต้ wording ที่ approve |
| `client_reflection` | ใช้คำสะท้อนแบบระบุชื่อหรือไม่ระบุชื่อตาม consent | ตาม consent |
| `attributed_case` | ใช้ชื่อองค์กร/บุคคลและ case ที่ approve | Public |
| `outcome_evidence` | ใช้ผลลัพธ์พร้อม evidence label และ measurement boundary | ตาม consent |
| `no_public_use` | เก็บเพื่อ learning ภายในเท่านั้น | ห้าม public |

## Evidence labels

- `observed_by_se_ocean` — สิ่งที่ SE Ocean สังเกตได้ในขอบเขตงาน
- `client_reported` — สิ่งที่ client รายงาน แต่ไม่ได้ independently verify
- `artifact_verified` — มี artifact หรือ decision record รองรับ
- `independently_verified` — มีแหล่งตรวจสอบอิสระและระบุวิธีตรวจ
- `professional_interpretation` — การตีความของ SE Ocean ไม่ใช่ fact หรือ client quote

## Publication gate

ห้าม publish เมื่อ:

- consent ไม่ครอบคลุม channel หรือ wording นั้น
- anonymization ยังสามารถ reverse-identify client ได้
- case ทำให้ดูเหมือน SE Ocean เป็นผู้ตัดสินใจแทน
- outcome ไม่มี baseline, time boundary หรือ evidence label
- client vulnerability ถูกใช้เป็น dramatic hook
- permission หมดอายุหรือเลย review date

ใช้ [Proof Register CSV](./templates/proof-register.csv) และ [Client Evidence Permission Note](./templates/client-evidence-permission-note.md) เป็น working templates
