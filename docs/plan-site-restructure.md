# Site Restructure v2 — Phase Tracker

> Source of truth สำหรับการ implement การยกเครื่องเว็บรอบใหญ่  
> แผนเต็ม: `/Users/paritr/.claude/plans/users-paritr-desktop-se-ocean-docs-plan-fancy-codd.md`

## Positioning ใหม่ (เน้นใน Home + 3 hubs)

> **น้อยแต่ลึก · ผสมผสานทุก skill · ปัญหาที่ไม่ง่าย**
>
> SE Ocean ไม่ใช่บริการที่รับเคสเยอะ — รับน้อยลึก เพื่อช่วยกับปัญหาที่คนทั่วไปแก้ไม่ได้ในรอบเดียว เพราะ Parit ผสมผสานทั้งญาณ การวิเคราะห์โครงสร้าง ประสบการณ์ business และความสามารถพิเศษ ที่ที่ปรึกษาแบบใดแบบหนึ่งให้ไม่ได้

**Home page ต้องสื่อ 3 อย่างนี้ใน fold เดียว:**
1. ใครเหมาะกับ SE Ocean (คนที่ติดในเรื่องที่ไม่ง่าย)
2. ทำไมต่าง (ผสม intuition + analysis + experience)
3. เริ่มยังไง (3 doors)

ห้าม: บล็อกยาวเกินไป, jargon ทางเทคนิค, list บริการ 8 ชื่อหน้าแรก

---

## Phase Status

### Phase A — Foundation ✅
- [x] Base.astro: nav-cta → BOOKING_URL ("จอง"/"Book")
- [x] Base.astro: footer 4 groups ใหม่ (Life Decisions / Business Clarity / Complex Navigation / About)
- [x] Base.astro: ลบ footer "Authority Director" tagline
- [x] Base.astro: ลบ Cal embed script block ทั้งหมด (~90 lines)
- [x] Base.astro: ลบคำว่า "structural clarity" จาก OG alt
- [x] site.ts: +6 SEO entries สำหรับ /services/* TH+EN, jobTitle → "Clarity Advisor"
- [x] public/_redirects: /start, /single-decision-authority (+ EN) → new homes
- [x] ลบ src/components/BookingButton.astro

### Phase B — 3 Hub pages × 2 langs ✅
- [x] src/pages/services/life-decision.astro
- [x] src/pages/services/business-clarity.astro
- [x] src/pages/services/complex-navigation.astro
- [x] src/pages/en/services/life-decision.astro
- [x] src/pages/en/services/business-clarity.astro (mirrors TH)
- [x] src/pages/en/services/complex-navigation.astro (mirrors TH)

### Phase C — Rewrite entry pages ✅
- [x] src/pages/index.astro — Hero pain-first + "น้อยแต่ลึก" 3-pillar section + doors → /services/*
- [x] src/pages/en/index.astro — mirror
- [x] src/pages/services.astro — CTA → BOOKING_URL, drop /start link
- [x] src/pages/en/services.astro — full rewrite to door + deeper grid
- [x] src/pages/about.astro — CTA → BOOKING_URL, "Authority Director" → "Clarity Advisor"
- [x] src/pages/en/about.astro — "Authority Director" → "Clarity Advisor"

### Phase D — Detail page surgical edits ✅
- [x] /reading + /en/reading — ฿200/฿990/฿1,500, BookingButton removed
- [x] /contact — Business Clarity Session ฿4,900, data-cal-link removed
- [x] /en/contact — replaced inline Cal embed with link card (฿4,900)
- [x] /hybrid-coaching + /en/hybrid-coaching — Authority Director removed, BookingButton removed
- [x] /problem-clarity-sprint + /en — "Problem Mapping" → "Business Clarity" + ฿3,500 → ฿4,900
- [x] ai.txt + llms.txt — pricing sync

### Phase E — Cleanup ✅
- [x] ลบ src/pages/start.astro
- [x] ลบ src/pages/single-decision-authority.astro (+ EN never existed)
- [x] ลบ src/components/BookingButton.astro

### Phase F — Verification ✅
- [x] `grep "฿590\|฿700\|฿3,500" src/` → 0 hits in active code
- [x] `grep "BookingButton\|data-cal-link" src/` → 0 hits
- [x] `grep "Authority Director" src/` → 0 hits
- [x] `npx astro check` → 0 errors / 0 warnings / 4 hints
- [x] `npx astro build` → success (143.73s)
- [x] Dev preview: home loads, hub loads, /reading shows ฿990/฿1,500, /contact shows ฿4,900, nav-cta → cal.com/parit/diagnostic
- [x] /start, /single-decision-authority return 404 in dev (will redirect on Cloudflare prod via `_redirects`)

## Next deploy
- `npm run deploy` (Cloudflare Workers)
- Smoke test prod: home positioning, 3 hubs, all CTAs → cal.com, redirects fire

---

## CTA pattern (ทุกหน้า)

```astro
---
import { BOOKING_URL } from "../lib/site";
---
<a href={BOOKING_URL} class="btn btn-primary btn-lg" target="_blank" rel="noopener">
  จอง Session →
</a>
```

## Pricing (single source of truth)

| Service | ราคา |
|---|---|
| Quick Read | ฿200 |
| Life Decision Session (60-min) | ฿990 |
| Life Decision Deep | ฿1,500 |
| Business Clarity Session (90-min) | ฿4,900 |
| Hybrid Intake Session | ฿4,500 |
| Problem Clarity Sprint | ฿25,000+ |
