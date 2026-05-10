# SE Ocean — Brand CI Reference

> Source of truth for all design decisions on seocean.co.th.  
> Generated from the 25-slide Brand CI document (May 2026).  
> **When designing or coding any page — TH or EN — follow this file.**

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

### Brand Accent — Cyan / Teal

| Token | Hex | Usage |
|-------|-----|-------|
| `--cyan` | `#00B8D9` | Links, interactive, badges |
| `--cyan-bright` | `#27D4F0` | Hero highlights, logo mark |
| `--cyan-soft` | `#E3F8FC` | Tinted background, tag chips |
| `--indigo` | `#0D7C8C` | Depth accent, icons |
| `--indigo-deep` | `#075968` | Darkest teal, borders on dark |
| `--indigo-soft` | `#E0F4F7` | Soft teal background |

### Lines & Borders

| Token | Hex | Usage |
|-------|-----|-------|
| `--line` | `#E3E8F0` | Default border |
| `--line-soft` | `#EEF2F8` | Subtle divider |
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
/* Brand signature — teal to cyan */
--gradient-brand: linear-gradient(135deg, #0D7C8C 0%, #27D4F0 100%);
/* Dark section */
--gradient-dark: linear-gradient(135deg, #0A1628 0%, #0F2340 100%);
```

### Do / Don't
- **Do:** Use `--cyan-bright` (#27D4F0) as the primary hero accent
- **Do:** Use `--indigo` (#0D7C8C) as the depth/supporting teal
- **Don't:** Use purple (#635bff) — removed from brand
- **Don't:** Mix cyan with unrelated colors — keep the teal-cyan family cohesive

---

## 2. Typography

### Font Stack

| Var | Font | Role |
|-----|------|------|
| `--font-th` | `Noto Sans Thai` | Thai body + headings |
| `--font-en` | `IBM Plex Sans` | EN body + headings |
| `--font-serif` | `IBM Plex Serif` | Editorial / pull quotes only |
| `--font-num` | `IBM Plex Sans` (tabular) | Numbers, pricing, metrics |

**Google Fonts URL:**
```
https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Serif:wght@400;500&family=Noto+Sans+Thai:wght@300;400;500;600&display=swap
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
