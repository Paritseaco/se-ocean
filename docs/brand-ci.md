# SE Ocean — Brand CI Reference

> Source of truth for all design decisions on seocean.co.th.  
> **Active palette: Quiet-Depth v2 (adopted May 2026)** — see §1 below.  
> Original cyan/teal system is SUPERSEDED — do not use.  
> **When designing or coding any page — TH or EN — follow this file.**

---

## ⚠️ Palette Migration Note (May 2026)

The original Brand CI used a cyan/teal accent system (`--cyan: #00B8D9`, `--cyan-bright: #27D4F0`, `--indigo: #0D7C8C`). This has been **replaced** with the **Quiet-Depth v2** palette below. Any reference to the old cyan tokens in legacy code should be migrated.

**Old tokens (DEPRECATED — do not use):**
- `--cyan`, `--cyan-bright`, `--cyan-soft` → replaced by `--accent-indigo`, `--accent-indigo-soft`
- `--indigo`, `--indigo-deep`, `--indigo-soft` → replaced by new indigo tokens
- `--paper-dark: #0A1628` → replaced by `--paper-dark: #1A1410` (warm dark)
- `--ink-1: #0F2340` (cold blue-black) → replaced by `--ink-1: #1A1410` (warm brown-black)

**Service architecture (v2):** 4 families — Soul Pattern Reading · Life-Business Hybrid Coaching · Problem Mapping · Structural Engagement. The old 3-level L1/L2/L3 (Reading → Translating Insight → Action) is retired.

---

## 1. Color System

### Ink (Text)

| Token | Hex | Usage |
|-------|-----|-------|
| `--ink-1` | `#0F2340` | Primary text, headings |
| `--ink-2` | `#3D4A63` | Secondary text, sub-headings |
| `--ink-3` | `#6B7891` | Muted text, captions, labels |
| `--ink-4` | `#A4ADBD` | Disabled, placeholder |
| `--ink-5` | `#D8DDE5` | Hairlines, very subtle |

### Background (Paper)

| Token | Hex | Usage |
|-------|-----|-------|
| `--paper` | `#FFFFFF` | Default page background |
| `--paper-2` | `#F7F9FC` | Subtle section tint |
| `--paper-3` | `#EEF2F8` | Card tint, table rows |
| `--paper-dark` | `#0A1628` | Dark section background |

### Brand Accent — Quiet-Depth v2 (CURRENT)

| Token | Hex | Usage |
|-------|-----|-------|
| `--accent-indigo` | `#2E3A6B` | Primary accent — links, interactive, logo mark |
| `--accent-indigo-deep` | `#1E2A55` | Darkest indigo — hover states, borders on dark |
| `--accent-indigo-soft` | `#E8EBF5` | Soft indigo background, tag chips |
| `--accent-amber` | `#C99845` | Detail accent — price badges, highlights, logo mark |
| `--accent-amber-soft` | `#F7F0DC` | Soft amber background |
| `--accent-warm` | `#8B6A3E` | Warm brown accent, secondary labels |

### ~~Brand Accent — Cyan / Teal (SUPERSEDED — do not use)~~

| ~~Token~~ | ~~Hex~~ | ~~Replaced by~~ |
|-------|-----|-------|
| ~~`--cyan`~~ | ~~`#00B8D9`~~ | `--accent-indigo` |
| ~~`--cyan-bright`~~ | ~~`#27D4F0`~~ | `--accent-indigo` |
| ~~`--cyan-soft`~~ | ~~`#E3F8FC`~~ | `--accent-indigo-soft` |
| ~~`--indigo`~~ | ~~`#0D7C8C`~~ | `--accent-indigo` |
| ~~`--indigo-deep`~~ | ~~`#075968`~~ | `--accent-indigo-deep` |
| ~~`--indigo-soft`~~ | ~~`#E0F4F7`~~ | `--accent-indigo-soft` |

### Lines & Borders

| Token | Hex | Usage |
|-------|-----|-------|
| `--line` | `#E8E2D9` | Default border (warm) |
| `--line-soft` | `#F0EBE3` | Subtle divider |
| `--line-on-dark` | `rgba(255,255,255,0.12)` | Border on dark background |

### Semantic

| Token | Hex | Usage |
|-------|-----|-------|
| `--crit` | `#E25C5C` | Error, critical, bottleneck |
| `--success` | `#22A06B` | Success, positive |
| `--warn` | `#FFC857` | Warning, attention |
| `--orange` | `#F2994A` | Secondary warning |

### Gradients

```css
/* Brand signature — indigo to amber (Quiet-Depth v2) */
--gradient-brand: linear-gradient(135deg, var(--accent-indigo) 0%, var(--accent-amber) 100%);
/* Dark section */
--gradient-dark: linear-gradient(135deg, #1A1410 0%, #2A2018 100%);
```

### Do / Don't
- **Do:** Use `--accent-indigo` (#2E3A6B) as the primary interactive accent
- **Do:** Use `--accent-amber` (#C99845) as the detail/warm accent (pricing, highlights)
- **Do:** Use `--paper: #FAF8F3` (warm off-white) as the base background
- **Do:** Use `--ink-1: #1A1410` (warm brown-black) for primary text
- **Don't:** Use cyan (#00B8D9, #27D4F0) — superseded palette
- **Don't:** Use cold blue-black (#0F2340) for text — use warm `--ink-1` instead
- **Don't:** Use pure white (#FFFFFF) as page background — use `--paper` instead

---

## 2. Typography

### Font Stack

| Var | Font | Role |
|-----|------|------|
| `--font-th` | `Noto Sans Thai` | Thai body + headings |
| `--font-en` | `IBM Plex Sans` | EN body + headings |
| `--font-serif` | `Cormorant Garamond` | Hero display, section openers (Quiet-Depth v2) |
| `--font-num` | `IBM Plex Sans` (tabular) | Numbers, pricing, metrics |

> **Note:** `Cormorant Garamond` replaced `IBM Plex Serif` as the serif display font in Quiet-Depth v2. Use for hero headlines and editorial section headers only — not body copy.

**Google Fonts URL (current):**
```
https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600&family=Noto+Sans+Thai:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap
```

**Font features for IBM Plex Sans:**
```css
font-feature-settings: 'tnum' 1, 'ss01' 1, 'cv11' 1;
```

### Type Scale

| Role | Size | Weight | Line-height | Tracking |
|------|------|--------|-------------|---------|
| Display | 54–56px | 500 | 1.05 | −0.020em |
| H1 | 48px | 500 | 1.05 | −0.020em |
| H2 | 36px | 500 | 1.15 | −0.012em |
| H3 | 32px | 500 | 1.10 | −0.018em |
| H4 | 24px | 500 | 1.20 | 0 |
| Body large | 18px | 300–400 | 1.60 | 0 |
| Body | 15–16px | 300–400 | 1.60 | 0 |
| Label / UI | 13–14px | 500 | 1.50 | +0.02em |
| Caption | 12px | 400–500 | 1.60 | +0.02em |

**Key rule:** Body text uses weight **300 (Light)** for breathing room. Only labels and headings use 500+.

### Language-specific rules

```css
/* Thai pages */
body.lang-th {
  font-family: 'Noto Sans Thai', system-ui, sans-serif;
  font-size: 1rem;       /* 16px — slightly smaller than EN */
  line-height: 1.75;     /* Thai needs more leading */
}

/* EN pages */
body.lang-en {
  font-family: 'IBM Plex Sans', system-ui, sans-serif;
  font-size: 1.0625rem;  /* 17px */
  line-height: 1.65;
}
```

---

## 3. Motion

### Easing Curves

| Name | Curve | Use |
|------|-------|-----|
| Spring out | `cubic-bezier(0.16, 1, 0.3, 1)` | Elements entering, expanding |
| Pivot | `cubic-bezier(0.65, 0, 0.35, 1)` | Transitions, page turns |

### Motion Principles
- Only **one element** animates at a time — no simultaneous multi-element sequences
- Duration: 0.8–1.2s for hero, 200–400ms for UI interactions
- Wave/ambient animations: slow, looping, subtle — never distracting
- Thai and EN pages share identical motion behavior

---

## 4. Components

### Cards
```css
background: var(--paper);
border: 1px solid var(--line);
border-radius: var(--radius-md);   /* 8px */
box-shadow: var(--shadow-card);
padding: 1.5rem;
```

On hover:
```css
box-shadow: var(--shadow-card-hover);
border-color: var(--cyan-soft);
```

### Buttons

**Primary (dark):**
```css
background: var(--ink-1);
color: #fff;
padding: 0.85rem 1.4rem;
border-radius: var(--radius-full);
```

**Accent:**
```css
background: var(--cyan);
color: var(--ink-1);
```

**Ghost:**
```css
background: transparent;
border: 1px solid var(--line);
color: var(--ink-2);
```

### Navigation
- Header height: 68px, sticky, backdrop-blur
- Active link: `border-bottom: 2px solid var(--cyan-bright)`
- Language switcher: always visible, TH/EN toggle

### Forms
- Input border: `1px solid var(--line)` → `var(--cyan)` on focus
- Radius: `var(--radius-md)` (8px)
- Label: 13px / weight 500 / `var(--ink-3)`

---

## 5. Layout

```css
--max-site: 76rem;          /* 1,216px max content width */
--max-prose: 42rem;         /* 672px for text-heavy sections */
--header-height: 68px;
--section-gap: clamp(3.5rem, 6vw, 5rem);
--container-px: clamp(1.25rem, 4vw, 2.5rem);
```

Grid scaffold: 80px × 80px subtle grid lines on slides/sections.

---

## 6. Shadows

```css
--shadow-card: 0 4px 12px rgba(15,35,64,0.06), 0 1px 3px rgba(15,35,64,0.04);
--shadow-card-hover: 0 8px 24px rgba(15,35,64,0.10), 0 2px 6px rgba(15,35,64,0.05);
--shadow-button: 0 1px 2px rgba(15,35,64,0.08);
--shadow-button-hover: 0 4px 12px rgba(15,35,64,0.12);
```

---

## 7. TH / EN Parity Rules

Both languages must:
- Use identical layout structure and spacing
- Use identical component design
- Have working language switcher on every page
- Share the same color tokens and motion behavior

TH-only: `Noto Sans Thai`, slightly smaller base size (1rem vs 1.0625rem), more leading (1.75 vs 1.65)  
EN-only: `IBM Plex Sans`, tabular numbers enabled

---

## 8. Do / Don't Summary

| Do | Don't |
|----|-------|
| Use cyan (#00B8D9 / #27D4F0) as primary accent | Use purple (#635bff) — old brand |
| Use IBM Plex Sans for EN | Use Inter — old brand |
| Use Noto Sans Thai for TH | Use Anakotmai — old brand |
| Keep body text at weight 300–400 | Use 600+ for body copy |
| Animate one element at a time | Stack simultaneous animations |
| Use `--ink-1` (#0F2340) for primary text | Use pure black (#000) |
| Use `--gradient-brand` for hero accents | Create new ad-hoc gradients |

---

## 9. CSS Token Quick Reference

```css
/* Paste into tokens.css — single source of truth */
:root {
  /* Ink */
  --ink-1: #0F2340;
  --ink-2: #3D4A63;
  --ink-3: #6B7891;
  --ink-4: #A4ADBD;
  --ink-5: #D8DDE5;

  /* Paper */
  --paper:   #FFFFFF;
  --paper-2: #F7F9FC;
  --paper-3: #EEF2F8;
  --paper-dark: #0A1628;

  /* Brand */
  --cyan:         #00B8D9;
  --cyan-bright:  #27D4F0;
  --cyan-soft:    #E3F8FC;
  --indigo:       #0D7C8C;
  --indigo-deep:  #075968;
  --indigo-soft:  #E0F4F7;

  /* Lines */
  --line:      #E3E8F0;
  --line-soft: #EEF2F8;
  --line-on-dark: rgba(255,255,255,0.12);

  /* Semantic */
  --crit:    #E25C5C;
  --success: #22A06B;
  --warn:    #FFC857;

  /* Gradients */
  --gradient-brand: linear-gradient(135deg, #0D7C8C 0%, #27D4F0 100%);
  --gradient-dark:  linear-gradient(135deg, #0A1628 0%, #0F2340 100%);

  /* Fonts */
  --font-en:    'IBM Plex Sans', system-ui, sans-serif;
  --font-th:    'Noto Sans Thai', system-ui, sans-serif;
  --font-serif: 'IBM Plex Serif', Georgia, serif;
  --font-num:   'IBM Plex Sans', system-ui, sans-serif;

  /* Easing */
  --ease-spring: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-pivot:  cubic-bezier(0.65, 0, 0.35, 1);
}
```
