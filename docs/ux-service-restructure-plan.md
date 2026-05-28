# SE Ocean — Service Architecture & UX Restructure Plan

> Plan owner: Parit · Drafted: 2026-05-27
> Plan file path (in plan mode): `/Users/paritr/.claude/plans/ux-service-mutable-parasol.md`
> Copy to project as: `docs/ux-service-restructure-plan.md` (first action of Phase 1)

---

## Context

หลังจาก repositioning ไป "Strategic Intuition & Decision Advisory" (ดู memory S82, May 27) เว็บมีปัญหา UX สำคัญ 2 ข้อ:

1. **Menu ไม่บอกอะไร** — Dropdown แสดงแค่ชื่อบริการ ("Strategic Life Navigation", "Business Clarity", "Complex Navigation") ผู้ใช้ใหม่อ่านไม่เข้าใจว่าแต่ละอันคืออะไร หรือเหมาะกับใคร ต้องคลิกเดามั่ว
2. **Legacy services ยังโครงเดิม** — 5 หน้า (Transformation, Automation, Performance, Diagnosis, Intervention) ยังใช้ `ServicePage.astro` (1,072 บรรทัด) ที่มี voice "Structural Engagement / Consulting" แบบเก่า ไม่สอดคล้องกับ brand ใหม่ และยังลิงก์จาก `/services` กับ footer อยู่

ปัญหานี้ทำให้คนใหม่ที่เข้ามา drop-off เร็ว เพราะไม่เห็นภาพรวมว่า SE Ocean ให้บริการอะไร และเมื่อคลิกเข้าหน้าลึก ก็เจอ tone ไม่ตรงกับสิ่งที่อ่านในหน้าแรก

**ผลลัพธ์ที่ต้องการ**: คนใหม่อ่าน menu/homepage เข้าใจทันทีว่า SE Ocean ทำอะไร เหมาะกับใคร เริ่มที่ไหน — และทุกหน้า service มี voice, UI, structure แบบเดียวกัน

---

## Strategic Foundation

### Audience — 3 personas (mapped to 3 doors)

| Door | Persona | Situation | สิ่งที่เขาคิดในหัว | Entry product |
|---|---|---|---|---|
| **Life Decisions** | บุคคล/freelancer/professional ในช่วงเปลี่ยนผ่าน อายุ 25–45 | งาน เงิน ความสัมพันธ์ ครอบครัว ย้ายประเทศ คดี หนี้ | "ฉันคิดวนเรื่องนี้มานาน อยากได้มุมมองที่ honest" | Quick Read ฿200 |
| **Business Clarity** | Founder / SME owner / dept lead 30–55 | ธุรกิจติด ไม่รู้ root cause จะจ้างคน/ลงทุน tool ก่อนเข้าใจปัญหา | "ฉันเห็นอาการแล้ว แต่ไม่แน่ใจว่าต้นเหตุอยู่ตรงไหน" | Business Clarity Session ฿4,900 |
| **Complex Navigation** | คนที่ชีวิตและธุรกิจพันกัน หรือต้องเริ่มใหม่ท่ามกลางความเสี่ยง | หนี้ + คดี + ครอบครัว + ธุรกิจ พร้อมกัน / องค์กรไม่เสถียร | "ฉันไม่รู้แม้แต่ว่าควรเริ่มถามตัวเองที่ไหน" | Hybrid Intake ฿4,500 |

### Service Matrix (target end-state)

```
┌─ Life Decisions ─────────────┬─ Business Clarity ────────┬─ Complex Navigation ──────┐
│ Quick Read         ฿200     │ Business Clarity Session  │ Hybrid Intake     ฿4,500  │
│ Life Decision Sess ฿990     │   90-min                  │ Systems Diagnosis*       │
│ Deep Session      ฿1,500    │   ฿4,900                  │ Crisis Navigation*       │
│                              │ Problem Clarity Sprint    │                           │
│                              │   7–14 days ฿25,000+      │                           │
└──────────────────────────────┴───────────────────────────┴───────────────────────────┘
* = repositioned + rewritten in Phase 3
```

### Recommendation on legacy services (5 pages)

| Page | Recommendation | Why |
|---|---|---|
| `/diagnosis` (Diagnosis) | **KEEP & REWRITE** as "Systems Diagnosis" → fold under Complex Navigation | Already linked from /services; valuable concept; needs voice + UI rewrite |
| `/intervention` (Intervention) | **KEEP & REWRITE** as "Crisis Navigation" → fold under Complex Navigation | Already aliased to "Crisis Navigation" in footer; aligns with brand "healing" angle |
| `/transformation` | **RETIRE** → 301 → `/services/business-clarity` | Pure org-consulting; doesn't match Strategic Intuition positioning |
| `/automation` | **RETIRE** → 301 → `/contact` | Tech-implementation framing; not core brand |
| `/performance` | **RETIRE** → 301 → `/services/business-clarity` | Org-consulting KPI/governance; off-brand |

**Net result**: 5 legacy pages → 2 retained (rewritten in new voice/UI) + 3 retired with 301 redirects. SEO juice preserved via redirects to relevant new pages.

### Files & ground truth (already verified)

- Nav menu defined: `src/layouts/Base.astro:86-103` (servicesDropdownTH/EN)
- Footer groups: `src/layouts/Base.astro:109-176`
- Legacy data: `src/data/services.ts` (854 lines, 5 services)
- Legacy renderer: `src/components/ServicePage.astro` (1,072 lines, monolithic)
- Legacy stub pages: `src/pages/{transformation,automation,intervention,performance,diagnosis}.astro` + `src/pages/en/*` mirrors (each ~5–11 lines, all import ServicePage)
- New pages pattern: `src/pages/services/life-decision.astro` (bespoke, symptoms/answers/tiers/notFor)
- /services hub: `src/pages/services.astro` (Decision Guide table + 3 doors + "Deeper Services" linking legacy)
- Homepage doors: `src/pages/index.astro:111-188`

---

## Phase Breakdown

> **Cadence per phase**: implement → `astro check` (0 errors) → `astro build` (success) → `wrangler deploy` (production) → `git commit` with descriptive message → **STOP, notify user, request new session for next phase**.
>
> **Model per phase** chosen for token economy. Opus 4.7 only for strategic copy/positioning work; Sonnet 4.6 for implementation; Haiku 4.5 for routine checks.

### Phase 1 — Menu UX clarity (descriptive dropdown + footer)
**Goal**: Visitors understand each service from the menu without clicking.
**Model**: Sonnet 4.6 (mostly copy + small CSS)
**Scope**:
1. Copy this plan to `docs/ux-service-restructure-plan.md` in the project
2. Extend `servicesDropdownTH/EN` schema in `Base.astro:86-103` to include `tagline` (สำหรับใคร) and `oneLiner` (ทำอะไร)
3. Update `.nav-dropdown-panel` CSS to render 3-line items: **Title** · *for-whom* · short-description
4. Apply same pattern to mobile menu (current mobile uses different markup — verify and unify)
5. Footer groups: add one-line description under each group title
6. Add a small "เลือกตามสถานการณ์ →" link to `/services` at the bottom of the dropdown panel
7. Bilingual copy review (TH + EN must match in clarity)

**Copy targets** (draft, refine in phase):
- Life Decisions / Strategic Life Navigation — *เรื่องชีวิตที่ยังตัดสินใจไม่ได้* · งาน เงิน ความสัมพันธ์ จุดเปลี่ยน — เริ่ม ฿200
- Business Clarity — *ธุรกิจติด แต่ไม่รู้ root cause* — เริ่ม ฿4,900
- Complex Navigation — *ชีวิต+ธุรกิจพันกัน หรือสถานการณ์ไม่มีคำตอบสำเร็จรูป* — เริ่ม ฿4,500

**Critical files**: `src/layouts/Base.astro` (nav data + dropdown markup + dropdown CSS + mobile menu)

**Verification**: dev server → preview both languages → mobile viewport → hover dropdown → mobile tap dropdown → check focus/keyboard nav.

---

### Phase 2 — Legacy retirement + redirects + dead-link cleanup
**Goal**: Three legacy pages (transformation/automation/performance) gone from the site; /services hub no longer points to dead/off-brand content.
**Model**: Sonnet 4.6 (mechanical edits + redirect config)
**Scope**:
1. Replace `src/pages/transformation.astro` body with a 301 redirect to `/services/business-clarity` (using Astro's `Astro.redirect(301, ...)` or `<meta http-equiv="refresh">` fallback if SSR config requires)
2. Same for `/automation` → `/contact`, `/performance` → `/services/business-clarity`
3. Same for `/en/transformation`, `/en/automation`, `/en/performance` with corresponding EN targets
4. Update `/services.astro` "Deeper Services" section (lines 161–188): keep only Diagnosis + Crisis Navigation (Intervention) entries, remove Transformation/Automation/Performance links
5. Update `/services.astro` Door 3 "บริการในกลุ่มนี้" list to reflect retained 3 sub-items only
6. Same edits for `/en/services.astro`
7. Remove legacy services from `src/data/services.ts` (transformation/automation/performance entries) — keep diagnosis + intervention entries for Phase 3 reference
8. Update sitemap (`sitemap.xml.ts`, `sitemap-pages.xml.ts`) — remove retired URLs

**Critical files**: 6 legacy stub pages (TH+EN), `src/pages/services.astro`, `src/pages/en/services.astro`, `src/data/services.ts`, both sitemap files.

**Verification**: hit each retired URL on dev → 301 → lands on new target. View source of `/services` → no dead links to retired pages. Sitemap XML clean.

---

### Phase 3 — Rewrite Diagnosis + Intervention in new brand voice & UI
**Goal**: Two retained legacy services adopt the new `life-decision.astro`-style template (symptoms / what-it-answers / tiers / not-for / FAQ / CTA) with brand voice matching Strategic Intuition & Decision Advisory.
**Model**: Opus 4.7 for copy strategy (this is the highest-leverage creative work). Sonnet 4.6 for implementation. Estimate: 1 Opus session for both pages' copy (TH + EN), then can be passed off.
**Scope**:
1. **Diagnosis** → reposition as "Systems Diagnosis" under Complex Navigation umbrella
   - Audience: founders/leaders whose org has structural friction but mystery on root cause
   - Voice shift: drop "Structural diagnosis is how SE Ocean maps..." (consulting-speak) → adopt "เห็นว่าระบบติด แต่ไม่รู้ที่ตรงไหน" symptom-led voice
   - Sections: hero · symptoms · what we map · tiers (one offering: Diagnostic Engagement, scope-based pricing) · not for · CTA
2. **Intervention** → reposition as "Crisis Navigation" (already used in footer)
   - Audience: people/orgs in acute friction — decisions blocked, multiple stakeholders, urgent
   - Voice shift: drop "Structural healing for organisations..." → adopt "เมื่อระบบไม่ยอมเดิน และต้องตัดสินใจวันนี้"
   - Sections: hero · when to use this (urgent symptoms) · what stabilises first · scope · not for · CTA
3. Create new bespoke pages: `src/pages/services/systems-diagnosis.astro` and `src/pages/services/crisis-navigation.astro` (TH + EN). Old URLs `/diagnosis` and `/intervention` → 301 → new URLs
4. **Delete** `ServicePage.astro` (1,072 lines) — no longer used after this phase
5. **Delete** remaining entries in `src/data/services.ts` (diagnosis, intervention) — content now lives directly in the bespoke pages
6. Update footer Complex Navigation group (Base.astro:125-133) to point to new URLs
7. Update Service category page Door 3 list

**Critical files**: 4 new pages (TH+EN), Base.astro footer, services.astro Door 3, delete ServicePage.astro + services.ts.

**Verification**: type-check (after deleting services.ts entries, ensure nothing imports them); render both new pages on dev; compare visual rhythm vs life-decision.astro (same fonts, palette, spacing); structured data still valid.

---

### Phase 4 — `/services` hub page upgrade
**Goal**: The `/services` page (currently the symptom-to-service router) becomes the strongest entry point — clearer audience signal, better information layering, mobile-first.
**Model**: Sonnet 4.6 (with one Opus pass for hero copy)
**Scope**:
1. Restructure hero: keep "เลือกตามสถานการณ์ ไม่ใช่ชื่อบริการ" but add a sub-section *"เริ่มจากสถานการณ์ ของคุณ"* with 6–8 common situations as clickable chips that scroll to the matching door
2. Decision Guide table: add a 4th column **"เหมาะกับใคร"** to make the audience explicit, not implicit
3. 3 Doors detail (already strong) — add a short "ตัวอย่างคำถามที่คนถามบ่อย" block per door (3–5 questions)
4. New section: **"ไม่ใช่บริการแบบนี้"** — short list of what SE Ocean *isn't* (not therapy, not legal advice, not fortune-telling, not consulting-by-the-hour). Boundary clarity = trust.
5. CTA: replace generic "จอง Session" with two clear paths — "ยังไม่แน่ใจ → คุยฟรี 15 นาที" + "พร้อมเริ่ม → จองตามบริการ"
6. Mirror all changes in `/en/services`

**Critical files**: `src/pages/services.astro`, `src/pages/en/services.astro`.

**Verification**: scroll to each door anchor works; mobile layout — table collapses cleanly (already has `@media (max-width: 880px)` handler); chips wrap.

---

### Phase 5 — Contact form upgrade (service-aware)
**Goal**: When someone hits Contact, they pick which service interests them — and the form pre-fills if they came from a service page.
**Model**: Sonnet 4.6
**Scope**:
1. Add `<select name="service">` to `src/pages/contact.astro` (and EN) with options matching the 6 retained service products
2. Pre-fill via URL parameter: `/contact?service=life-decision-quick-read` → select that option on load (small Astro client island or vanilla JS)
3. Update CTAs across the site that point to BOOKING_URL but should route through contact first (for paid Cal.com plan limitation) — audit and choose per CTA
4. Email/server handler (whatever currently receives form): include the selected service in the message subject + body
5. Confirmation page copy: mention the chosen service and expected response time

**Critical files**: `src/pages/contact.astro`, `src/pages/en/contact.astro`, `src/pages/api/*` if a contact handler exists.

**Verification**: hit `/contact?service=quick-read` → option pre-selected; submit form → confirmation page shows the selection; check the backend log/email includes the service value.

---

### Phase 6 — Design system unification across all retained service pages
**Goal**: Every retained service page (life-decision, business-clarity, complex-navigation, reading, hybrid-coaching, problem-clarity-sprint, systems-diagnosis, crisis-navigation) shares the same primitives — no more bespoke per-page rewrites of the same section types.
**Model**: Sonnet 4.6 (mechanical refactor)
**Scope**:
1. Audit 8 retained pages → identify shared section patterns (`hero`, `symptom-list`, `answer-list`, `tier-grid`, `not-for`, `cta-block`)
2. Extract reusable Astro components into `src/components/service/`:
   - `ServiceHero.astro` (eyebrow, h1, sub, primary+secondary CTA, optional pricing chip)
   - `SymptomList.astro` (icon-bulleted "ถ้าคุณกำลัง...")
   - `AnswerList.astro` (numbered "session นี้ตอบ...")
   - `TierGrid.astro` (1/2/3 col card grid with featured highlight)
   - `NotForYou.astro` (3-item honest boundary block)
   - `ServiceCTA.astro` (final CTA section)
3. Refactor 8 pages to use these components (preserve all existing copy)
4. Single source-of-truth for service-page CSS in `src/styles/service.css`
5. Audit cross-page typography/spacing — match `tokens.css` / `theme.css`

**Critical files**: `src/components/service/*` (new), 8 retained service pages (TH + EN = ~16 files), `src/styles/service.css` (new).

**Verification**: visual diff of each page before/after — content unchanged, only structure consolidated; tokens/spacing/fonts consistent across pages; mobile parity.

---

### Phase 7 — Final QA, accessibility, mobile, deploy
**Goal**: Ship-ready quality — accessible, fast, no broken links, all hreflang/SEO correct.
**Model**: Haiku 4.5 for routine checks (link crawl, type-check, build); Sonnet 4.6 for fixes
**Scope**:
1. Link crawl: every internal link resolves (no 404)
2. Lighthouse: ≥90 perf/a11y on `/`, `/services`, each of the 3 doors, contact
3. Mobile: 360px viewport — no horizontal scroll, dropdown menu usable, tier grids stack
4. Keyboard nav: tab through nav, dropdown, forms
5. Hreflang + canonical: every page has both, EN ↔ TH cross-link correct
6. Structured data: validate via schema.org validator (Service + BreadcrumbList + Organization)
7. Final type-check, build, deploy
8. Add a CHANGELOG entry / memory note via claude-mem so future sessions know phases complete

**Verification**: Lighthouse report attached to commit message; manual mobile pass; production smoke test on the deployed URL.

---

## Verification protocol (per phase)

```bash
# 1. Type check
npx astro check          # must report 0 errors

# 2. Build
npx astro build          # must succeed, no warnings about missing routes

# 3. Local smoke test
npx emdash dev           # browse the affected pages

# 4. Deploy
npx wrangler deploy      # production (Cloudflare Workers)

# 5. Production smoke test
# Visit https://se-ocean.paritsea.workers.dev/ and the changed pages

# 6. Commit
git add -A && git commit -m "phase N: <description>"

# 7. Notify user → request new session
```

---

## Token economy notes (per phase model choice)

| Phase | Model | Why |
|---|---|---|
| 1 | **Sonnet 4.6** | Copy + small CSS; high volume of edits but pattern is mechanical |
| 2 | **Sonnet 4.6** | Routine redirects + deletions; no judgment-heavy work |
| 3 | **Opus 4.7** for copy, **Sonnet 4.6** for impl | Repositioning copy is highest-leverage creative — worth Opus tokens. Then hand off |
| 4 | **Sonnet 4.6** + brief Opus pass | Structure work is Sonnet's strength; one Opus call for hero/audience copy |
| 5 | **Sonnet 4.6** | Standard form work |
| 6 | **Sonnet 4.6** | Pure refactor — no creative judgment |
| 7 | **Haiku 4.5** for checks, **Sonnet 4.6** for fixes | Routine QA can run on Haiku |

Rough total token budget: ~3× this session's spend across all 7 phases (worth tracking with claude-mem).

---

## Open items to confirm during Phase 1 kickoff

- Exact one-liners for dropdown items (drafts above — refine with brand voice)
- Whether `/diagnosis` and `/intervention` should keep their URLs (better SEO) or rename to new slugs (`/services/systems-diagnosis`, `/services/crisis-navigation`) with 301s. **Recommendation: rename, since URL-as-IA matters more than minor SEO erosion**
- Whether Phase 4's "ไม่ใช่บริการแบบนี้" block lives on `/services` or also on `/about`

---

## Out of scope (intentionally)

- Blog redesign — current blog is fine
- Booking system change — staying on Cal.com free tier per user's decision
- New Cal.com event types — single event + form dropdown per user's decision
- New languages — TH + EN only
- CMS-driven services — services remain hardcoded .astro pages (no EmDash collection migration) since content is stable

---

## Done = ✅

- Top nav + footer descriptive across both languages
- 3 retired legacy pages → 301 redirects active
- 2 rewritten pages (Systems Diagnosis, Crisis Navigation) live with new voice + UI
- `/services` hub upgraded with audience clarity + boundary section
- Contact form service-aware
- All 8 retained service pages share component primitives
- Lighthouse ≥ 90 across critical pages
- Memory updated with new service architecture for future sessions
