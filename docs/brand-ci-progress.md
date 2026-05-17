# Brand CI Implementation — Progress Log

> ใช้สำหรับติดตามงาน implement Brand CI ข้าม session  
> Source plan: `~/.claude/plans/th-en-fetch-this-twinkly-unicorn.md`  
> Reference spec: `docs/brand-ci.md`  
> Last updated: 2026-05-12

---

## 🚨 RESOLVED (final): TH pages 500 — Astro.cache.set() on Cloudflare Workers without experimental.cache provider

**Definitive root cause** (confirmed 2026-05-13, commit `bf654684`):

`astro.config.mjs` does NOT configure `experimental.cache.provider`. Without one, Astro instantiates `DisabledAstroCache`. The class docs say `.set()` is a no-op warning — but on Cloudflare Workers runtime this combination **throws an unhandled exception**, returning 500 with empty body. Every page that calls `Astro.cache.set()` died:

| 500 (before fix) | 200 (no cache.set) |
|------------------|--------------------|
| `/` | `/diagnosis`, `/transformation`, `/automation`, `/performance`, `/intervention` |
| `/services` | `/problem-clarity-sprint`, `/start` |
| `/contact` | all `/en/*` pages |
| `/single-decision-authority` | |

**The fix:** removed every `Astro.cache.set()` call from `src/pages/`. EmDash CMS queries still work fine; only the cache-hint collection is skipped (was a no-op anyway under DisabledAstroCache).

The earlier middleware "fix" (`be0b79b7`) was a misdiagnosis — it appeared to work because Cloudflare worker cold-start vs warm behavior varies, and the test window caught the worker in a good state. The real bug was `Astro.cache.set()` itself.

**Permanent guardrails (do NOT undo):**
1. **DO NOT call `Astro.cache.set()`** anywhere in `src/pages/` or `src/components/` until `experimental.cache.provider` is intentionally configured in `astro.config.mjs`
2. `services.astro` was also `{ ttl: 3600 }` (invalid TS) — separately fixed to `{ maxAge: 3600 }` before removal
3. `npx astro check` must pass with 0 errors before deploying
4. `_redirects` file must not have 200 pass-through rules (Cloudflare bypasses Worker for those)
5. Middleware still early-bails on non-redirect — keep that as defence-in-depth

**Deploy protocol — there is no auto-deploy:**
- `git push` only updates source on GitHub
- `npx wrangler deploy` updates production worker
- Always run BOTH for code changes to take effect
- After deploy, ALWAYS spot-check: `curl https://seocean.co.th/` AND `curl https://seocean.co.th/services` to confirm 200

**Re-enabling caching later (when needed):**
1. Add `experimental: { cache: { provider: memoryCache() } }` to `astro.config.mjs`
2. Verify on dev server that `Astro.cache.set()` works
3. Deploy and spot-check production before adding back any `cache.set()` calls

---

## 🤖 Robots.txt has a Cloudflare-managed conflict — requires dashboard action

Production `/robots.txt` currently shows **two contradictory rule sets** for AI crawlers (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended):

1. **Cloudflare auto-injected** (top of file, comes first): `Disallow: /`
2. **Our `public/robots.txt`** (bottom): `Allow: /`

Most crawlers honour the LAST matching rule (= our Allow), but behaviour is undefined and some crawlers will refuse to crawl entirely.

**To resolve (manual, Cloudflare Dashboard only):**
- Cloudflare Dashboard → seocean.co.th zone → Security → Bots → AI Audit / Content Signals
- Either DISABLE the managed block (we already explicit-allow in our file), OR
- Remove the explicit `Allow: /` entries for those crawlers in `public/robots.txt` to align with Cloudflare's choice

This is not fixable from code. Document who/when decides AI crawl policy; until then bots see contradictory rules.

---

## hreflang / sitemap rules (DO NOT regress)

- `/start` (TH "เริ่มต้นทำงานกับ SE Ocean" entry-routing) is NOT the same content as `/en/approach` (EN "How We Work" methodology). They must NOT be paired as hreflang siblings. If a true `/th/approach` is added later, pair `/en/approach` ↔ that page.
- EN page priorities must be within 0.15 of their TH equivalent (CI says TH/EN parity). Don't drop EN below 0.7 for service pages.
- `/services` is TH-only (no `/en/services`). Don't add a wrong alternate.
- `/blog` is TH-only. Don't add a wrong alternate.

---

## Status Overview

| Phase | Title | Model Tier | Status | Commit | Date |
|------:|-------|:----------:|:------:|--------|------|
| **0** | Bootstrap progress log | Low | ✅ done | `37f324f4` | 2026-05-11 |
| **1** | Typography scale + gradient H1 + body weight 300 | Mid | ✅ done | `a93ff1bd` | 2026-05-12 |
| **2** | Live status dot + mono labels | Low | ✅ done | `a8d907d9` | 2026-05-12 |
| **3** | Footer dark redesign | Mid | ✅ done | `307022f9` | 2026-05-12 |
| **4** | Logo wave lockup SVG (inline component) | High | ✅ done | `657a5381` | 2026-05-13 |
| **5** | Hero visual panel (CI dark + waves) | High | ✅ done | `df3bf2e1` | 2026-05-14 |
| **SEO** | Sitemap/hreflang fixes + EN priority parity | Low | ✅ done | `df3bf2e1` | 2026-05-14 |
| **6** | Card / panel / button visual tuning | Mid | ✅ done | `fe097b3a` | 2026-05-13 |
| **7** | Service page template restructure (CI slide 19) | Mid | ✅ done | `b880eddf` | 2026-05-15 |
| **8** | TH/EN parity sweep (homepage) | Mid | ✅ done | `de02a310` | 2026-05-13 |
| **9** | Final QA + deploy | Low | ✅ done | `b880eddf` | 2026-05-15 |

### Bonus phases (out-of-plan SEO + CMS work)

| What | Commit | Notes |
|------|--------|-------|
| Sitemap hreflang reciprocity + EN priority parity | `df3bf2e1` | 27 URLs, 54 hreflang refs, x-default canonical |
| Consolidate `/sitemap.xml` into single sitemap (was just an index) | `69732798` | Single source; old `/sitemap-pages.xml` kept for back-compat |
| `BUILD_TIME_ISO` injection — stable lastmod per deploy | `76f7c1fc` | Captures build machine time, injected via Vite define |
| Meta descriptions rewrite to 80–165 chars across 22 pages | `7344c187` | TH `/` home was English by mistake — now native TH |
| CMS `articles` collection → admin UI publishes blog without redeploy | `3fbb0c70` | Hybrid: CMS-first, static fallback for legacy posts |

**Legend:** ✅ done · ⏳ in-progress · ⏸ pending · ❌ blocked

---

## Pre-existing context (already done)

These were committed before this implementation plan started:

| Commit | What | Date |
|--------|------|------|
| `87720b0c` | Per-page robots meta + 404 noindex | 2026-05-10 |
| `fd859d09` | Brand CI: tokens.css + theme.css + fonts (IBM Plex Sans, Noto Sans Thai) + `docs/brand-ci.md` reference | 2026-05-10 |
| `cf99d9d1` | Migrate legacy tokens across Base.astro / pages / ServicePage | 2026-05-10 |
| `5ac1a38b` | Fix: restore page null guard on TH homepage (500 regression) | 2026-05-11 |

---

## Phase Log Entries

### Phase 0 — Bootstrap (in-progress)
- **Started:** 2026-05-11
- **Files touched:** `docs/brand-ci-progress.md` (this file)
- **Notes:** No deploy needed. Will commit alongside Phase 1 to save commit churn.

### Phase 1 — Typography (pending)
- **Spec source:** `docs/brand-ci.md` § 2 + slide 6 + slide 18 of Brand CI
- **Key decisions:**
  - Display 54px on TH homepage hero
  - H1 48px on service pages
  - Body weight 300 on long-form prose
  - Gradient text utility class `.grad-accent` using `--gradient-brand` clip
- **Pre-edit reads needed:**
  - `src/layouts/Base.astro` lines 596-635 (current h1/h2/h3)
  - `src/pages/index.astro` lines 45-53 (hero block)
  - `src/pages/en/index.astro` hero section
- **Done-when:** TH+EN homepage hero matches slide 18 typography proportions

### Phase 2 — Status dot + mono labels (pending)
- **Spec source:** slides 6, 16, 19
- **Decisions:**
  - "RECEIVING NEW PROJECTS" (TH) / "ACCEPTING ENGAGEMENTS" (EN)
  - `.live-dot` with pulse keyframe
  - Mono labels on every page eyebrow

### Phase 3 — Footer dark (pending)
- **Spec source:** slide 16
- **Decisions:**
  - 5-col grid on desktop, collapses to 2 then 1
  - Brand statement under logo (TH/EN variants)
  - Border separators rgba(255,255,255,.12)

### Phase 4 — Logo (pending)
- **Spec source:** slide 4
- **Decisions:**
  - Inline SVG component (so we can color it per theme)
  - Two variants: light bg (ink-1 + cyan) / dark bg (white + cyan)
- **Risk:** Need to keep OG image / favicon coherent

### Phase 5 — Hero panel (pending)
- **Spec source:** slides 9, 10, 18, 19
- **Risk:** Animation perf on mobile; respect prefers-reduced-motion
- **Tech:** SVG with `<animate>` or CSS keyframes; cyan stroke fades

### Phase 6 — Component tuning (pending)
- **Spec source:** slides 13, 14, 15
- **Decisions:** Update shadow-card-hover token first, then audit pages

### Phase 7 — Service template (pending)
- **Affects:** 10 pages (5 services × 2 langs)
- **Risk:** ServicePage.astro is shared — one change = mass deploy. Test on diagnosis first.

### Phase 8 — Parity (pending)
- **Affects:** index, contact, SDA, PCS, services

### Phase 9 — Final QA (pending)
- **Checklist:** astro check / build / deploy / curl spot-check / screenshot review

---

## Session Resume Protocol

If you (Claude) are entering this codebase fresh:

1. **Read this file first** — find the row marked `⏳ in-progress` or the first `⏸ pending` after the last `✅ done`
2. **Read `docs/brand-ci.md`** for the design spec
3. **Read `~/.claude/plans/th-en-fetch-this-twinkly-unicorn.md`** for model-tier guidance + file paths
4. **Check `git log --oneline -10`** to see latest state
5. **Resume that phase**

### Token-saving tips
- Don't re-explore the codebase if this file says it's been done — trust the prior session
- Low-tier phases (0, 2, 9) can run on Haiku / Sonnet 4.5
- High-tier phases (4, 5) need creative judgement — keep on Opus / Sonnet 4.7
- Mid-tier (1, 3, 6, 7, 8) — Sonnet 4.6 is enough

### Update template
When finishing a phase, replace the row with:
```
| **N** | Title | Tier | ✅ done | <commit-hash> | YYYY-MM-DD |
```
And add a `### Phase N — Title (done)` entry under "Phase Log Entries" with:
- Commit hash
- What changed (1-3 bullets)
- Any blockers / things to remember for next phase
