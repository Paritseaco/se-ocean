# SE Ocean — Brand CI Reference

> Source of truth for all design decisions on seocean.co.th.  
> **Active palette: Evidence & Ocean v3 (adopted July 2026)** — see §1 below.
> Earlier cyan, botanical-green, indigo/amber, and warm-brown variants are superseded.
> **When designing or coding any page — TH or EN — follow this file.**

---

## Palette decision (July 2026)

SE Ocean needs one recognizable visual logic, not different colors for different pages. The palette is therefore organized by **role**:

- **Warm Paper** holds long-form reading and human context.
- **Deep Ocean** marks an opening thesis, a consequential transition, or the final organizational anchor. The footer uses it because the footer is the shared ending of every journey—not because “footer should be green.”
- **Ocean Teal** guides action and navigation.
- **Signal Red** marks evidence, tension, and a decision turn. It is never used as an ordinary section fill.

The target distribution is approximately **70% Warm Paper / 20% Deep Ocean / 8% Ocean Teal / 2% Signal Red**. Dark sections must use the same Deep Ocean family; do not introduce separate black, green, or navy surfaces without a semantic reason.

---

## 1. Color System

### Ink and reading surfaces

| Token | Hex | Usage |
|-------|-----|-------|
| `--ink-1` | `#1A282D` | Primary copy and headings on paper |
| `--ink-2` | `#4C5A5D` | Secondary copy; 6.31:1 on `--paper` |
| `--ink-3` | `#5F6D70` | Captions and metadata; 4.72:1 on `--paper` |
| `--paper` | `#F4F0E7` | Default warm reading field |
| `--paper-2` | `#E8E4DA` | Section differentiation without creating a new mood |
| `--paper-3` | `#D9D7CE` | Tables, quiet cards, and boundaries |
| `--paper-pure` | `#FCFAF5` | Forms, evidence plates, and high-clarity controls |

### Deep Ocean, structural action, and signal

| Token | Hex | Usage |
|-------|-----|-------|
| `--paper-dark` / `--ocean-950` | `#12313A` | Opening thesis, major decision threshold, footer |
| `--paper-dark-raised` / `--ocean-900` | `#1A414B` | A panel placed inside Deep Ocean |
| `--accent-indigo` / `--ocean-700` | `#2C6770` | Links, controls, and structural wayfinding |
| `--accent-indigo-deep` | `#1E4E56` | Readable action color on paper; 8.10:1 |
| `--accent-indigo-soft` | `#DCE8E7` | Low-emphasis interactive surface |
| `--accent-amber` / `--signal-600` | `#C24732` | Small evidence and decision markers only |
| `--accent-amber-readable` / `--signal-700` | `#9F3425` | Signal text on paper; 6.17:1 |
| `--accent-amber-on-dark` / `--signal-200` | `#F3B8AD` | Signal label on Deep Ocean; 8.04:1 |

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
/* Rare transition surface, never a default section background */
--gradient-brand: linear-gradient(135deg, var(--accent-indigo) 0%, var(--accent-amber) 100%);
/* Dark section */
--gradient-dark: linear-gradient(135deg, var(--ocean-950) 0%, var(--ocean-900) 100%);
```

### Do / Don't
- **Do:** let Warm Paper dominate the reading experience.
- **Do:** use Deep Ocean only when the reader is entering, crossing, or ending a consequential part of the journey.
- **Do:** use Ocean Teal for actions and Signal Red for evidence or decision markers.
- **Do:** explain systems with native diagrams—lines, nodes, sequences, comparison fields, and small motion that localize with the page language.
- **Don't:** alternate black, green, blue, and cream merely to separate sections.
- **Don't:** use Signal Red as decoration or large background fill.
- **Don't:** reintroduce neon cyan through legacy token names; legacy names resolve to the current Ocean values.
- **Don't:** place presentation-board reference artwork inside page content. A case-specific raster may be used as its social preview, but body visuals must remain responsive and language-correct.

---

## 2. Typography

### Font Stack

| Var | Font | Role |
|-----|------|------|
| `--font-th` | `Noto Sans Thai` | Thai body + headings |
| `--font-en` | `IBM Plex Sans` | EN body + headings |
| `--font-serif` | `Cormorant Garamond` | English editorial display and selected section openers |
| `--font-num` | `IBM Plex Sans` (tabular) | Numbers, pricing, metrics |

> **Note:** Use `Cormorant Garamond` for English editorial emphasis only—not body copy and not as a substitute for readable Thai hierarchy.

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
border-color: var(--accent-indigo-soft);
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
background: var(--accent-indigo-deep);
color: var(--paper-pure);
```

**Ghost:**
```css
background: transparent;
border: 1px solid var(--line);
color: var(--ink-2);
```

### Navigation
- Header height: 68px, sticky, backdrop-blur
- Active link: `border-bottom: 2px solid var(--accent-indigo)`
- Language switcher: always visible, TH/EN toggle

### Forms
- Input border: `1px solid var(--line)` → `var(--accent-indigo)` on focus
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
| Use Warm Paper for most reading surfaces | Alternate colors simply to make sections look different |
| Use one Deep Ocean family for heroes, thresholds, and footer | Treat the footer as a separate green theme |
| Use Ocean Teal for links and controls | Use Signal Red for ordinary links or decoration |
| Use Signal Red sparingly for evidence and decision turns | Fill large sections with red |
| Keep body text at weight 300–400 | Use 600+ for body copy |
| Animate one element at a time | Stack simultaneous animations |
| Use `--ink-1` for primary text | Use pure black (#000) |
| Use tokenized colors | Create new page-local palettes |

---

## 9. CSS Token Quick Reference

`src/styles/tokens.css` is the executable source of truth. Do not paste a second token block into documentation. When a value changes, update the code first, record the decision and contrast rationale here, then verify representative pages on paper and Deep Ocean surfaces.
