---
name: Fadhil — Senior Software Engineer Portfolio
description: Editorial, dossier-style portfolio for a senior software engineer — warm paper, deep indigo ink, one ember accent, oversized condensed display type, and hairline rules instead of cards.
colors:
  indigo-50: "#F1EFFB"
  indigo-100: "#E2DFF6"
  indigo-200: "#C5BFED"
  indigo-300: "#A09ADD"
  indigo-400: "#6C63C9"
  indigo-500: "#4B42B8"
  indigo-600: "#3730AA"
  indigo-700: "#2C2690"
  indigo-800: "#221D74"
  indigo-900: "#16115E"
  indigo-950: "#0E0A3C"
  ember-50: "#FFF2ED"
  ember-100: "#FFE1D7"
  ember-300: "#FF9D80"
  ember-500: "#FF653F"
  ember-600: "#E04E28"
  ember-700: "#B93D1E"
  ember-900: "#5E1E0E"
  amber-100: "#FFF1CF"
  amber-400: "#FFC85C"
  amber-600: "#C9902A"
  paper-0: "#FFFFFF"
  paper-25: "#FAF7F1"
  paper-50: "#F3EFE7"
  paper-100: "#E9E4D9"
  paper-200: "#DBD5C8"
  paper-300: "#C2BBAC"
  ink: "#211D3A"
  ink-muted: "#5B5670"
  ink-subtle: "#6B6580"
  ink-inverse: "#FAF7F1"
  ink-inverse-muted: "#B9B4D6"
  canvas: "#FAF7F1"
  panel: "#F3EFE7"
  panel-deep: "#16115E"
  border: "#E5E0D6"
  border-strong: "#DBD5C8"
  border-on-deep: "rgba(250,247,241,0.16)"
  action: "#3730AA"
  action-hover: "#4B42B8"
  accent: "#FF653F"
  accent-text: "#B93D1E"
  highlight: "#FFC85C"
  focus: "#3730AA"
  focus-on-deep: "#FFC85C"
  selection: "#E2DFF6"
typography:
  display-xl:
    fontFamily: "Roboto Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 8.2vw, 8rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  display-l:
    fontFamily: "Roboto Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  display-m:
    fontFamily: "Roboto Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  numeral:
    fontFamily: "Roboto Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(3rem, 4vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  quote:
    fontFamily: "Roboto Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.4vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.5vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.28
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.35vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  body:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  body-s:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Roboto Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.14em"
  micro:
    fontFamily: "Roboto Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.01em"
rounded:
  none: "0"
  xs: "2px"
  pill: "999px"
spacing:
  "3xs": "4px"
  "2xs": "8px"
  xs: "12px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "40px"
  "2xl": "48px"
  "3xl": "64px"
  "4xl": "80px"
  "5xl": "96px"
  "6xl": "120px"
  "7xl": "160px"
  section-y: "clamp(5rem, 9vw, 9.5rem)"
  page-x: "clamp(1.25rem, 5vw, 4.5rem)"
  stack-sm: "clamp(1rem, 1.6vw, 1.5rem)"
  stack-md: "clamp(1.5rem, 2.6vw, 2.5rem)"
  stack-lg: "clamp(2.5rem, 5vw, 4.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.ember-500}"
    textColor: "{colors.indigo-900}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ember-600}"
    textColor: "{colors.indigo-900}"
    rounded: "{rounded.xs}"
  button-primary-active:
    backgroundColor: "{colors.ember-600}"
    textColor: "{colors.indigo-900}"
    rounded: "{rounded.xs}"
  button-solid:
    backgroundColor: "{colors.indigo-600}"
    textColor: "{colors.paper-25}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0 24px"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0 24px"
    height: "48px"
  button-outline-on-deep:
    backgroundColor: "transparent"
    textColor: "{colors.paper-25}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0 24px"
    height: "48px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
  kicker:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
  badge-case-study:
    backgroundColor: "{colors.amber-400}"
    textColor: "{colors.indigo-900}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "6px 10px"
  service-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "40px 0"
  project-spread:
    backgroundColor: "{colors.indigo-900}"
    textColor: "{colors.paper-25}"
    rounded: "{rounded.none}"
    padding: "0"
  header-scrolled:
    backgroundColor: "rgba(250,247,241,0.92)"
    textColor: "{colors.ink}"
    height: "72px"
  whatsapp-fab:
    backgroundColor: "{colors.ember-500}"
    textColor: "{colors.indigo-900}"
    rounded: "{rounded.pill}"
    width: "56px"
    height: "56px"
  footer:
    backgroundColor: "{colors.indigo-950}"
    textColor: "{colors.paper-25}"
    padding: "48px"
---

# Design System Specification

**Project:** Fadhil — Senior Software Engineer Portfolio (v2)
**Document:** 02 · Visual Direction & Design System
**Status:** Draft for approval — no implementation yet
**Surface mode:** Experience (portfolio / work showcase) with a Persuade layer (contact CTA)
**Incumbent:** `website/` — static HTML/CSS, SaaS-blue template look
**Replaces:** the entire v1 visual world. Content is frozen; only composition and styling change.

Frontmatter tokens are normative. The prose below explains role and application.

---

## Overview

### Content lock

This redesign restyles and repositions **existing** content only. No headline, paragraph, label, URL, or personal detail may be rewritten, shortened, translated, or invented.

Frozen strings (must appear byte-identical in EN):

| Role | Exact text |
|---|---|
| Logo | `Fadhil` |
| Nav | `Services` · `Portfolio` · `Workflow` · `About Me` · `ID` · `Contact` |
| H1 | `Building Custom Digital Systems Aligned with Your Business Workflows` |
| Hero lead | `Professional software development with industry standards by a Senior Engineer with 6+ years of experience` |
| Hero CTA | `Schedule a Discussion` |
| H2 | `Core Services` + `Modular solutions for complex business operational needs.` |
| H2 | `Featured Portfolio` · badge `Case Study` · CTA `View Live Demo` |
| H2 | `Professional Workflow` |
| H2 | `About Me` · `Email:` · `fadhilc97@gmail.com` |
| Footer | `© 2026 Fadhil. All rights reserved.` |
| FAB label | `Chat on WhatsApp` |

Service titles, the two project titles/descriptions/benefit lists, all four workflow step titles/descriptions, the About quote and bio remain verbatim.

**Allowed additions (design devices, not copy):** hairline rules, arrows, the existing language switch, and a skip link. Decorative numerals must be `aria-hidden`. Any other new string requires approval.

### Creative thesis

**One line:** an engineering dossier set by an editorial art director — warm paper, deep indigo ink, one hot ember accent, oversized condensed headlines, and hairline rules instead of cards.

**Why this world:** the subject is *custom systems that formalize messy business operations*. The visual equivalent is a printed prospectus: strict grid, numbered sections, generous margins, precise rules, nothing decorative that isn't structural. That reads as trustworthy and business-oriented, and it is the opposite of the v1 SaaS-card template.

### Signature moves (must appear on the page)

1. **Editorial masthead hero** — H1 set left in large condensed across ~9 columns, with a mono meta-rail on the right (the lead). No centered stack, no illustration.
2. **Section rail** — every section opens on a full-bleed hairline; a mono kicker is optional and never repeats the heading.
3. **Hairline service ledger** — services are four full-width horizontal rows separated by 1px rules, not four cards.
4. **Ink spread** — the portfolio section is a full-bleed `#16115E` field with paper type and the two screenshots as framed plates; the page's one dramatic tonal break.
5. **One accent, used like paint** — ember appears only on the primary CTA, arrow glyphs, and the case-study badge. Nowhere as body text on light. Focus rings use indigo so they stay distinct from the ember fill.

**What we are deliberately not doing:** centered hero, equal-weight card grids, drop-shadowed cards, glassmorphism, gradient blobs, emoji icons, rounded-16px everything, decorative illustrations.

---

## Colors

### Palettes

**Brand — Indigo** (structure, ink, authority)

| Token | Hex | Use |
|---|---|---|
| `indigo-50` | `#F1EFFB` | selection tint, quiet chip |
| `indigo-100` | `#E2DFF6` | hover wash on light |
| `indigo-200` | `#C5BFED` | disabled tint, quiet decoration |
| `indigo-300` | `#A09ADD` | decorative rule on ink |
| `indigo-400` | `#6C63C9` | graph/ornament, workflow numerals (4.60:1 on paper) |
| `indigo-500` | `#4B42B8` | hover of brand fill |
| `indigo-600` | `#3730AA` | primary action fill, links |
| `indigo-700` | `#2C2690` | pressed state |
| `indigo-800` | `#221D74` | deep panel variant |
| `indigo-900` | `#16115E` | ink ground, display headings |
| `indigo-950` | `#0E0A3C` | footer ground |

**Accent — Ember** (action, energy, attention)

| Token | Hex | Use |
|---|---|---|
| `ember-50` | `#FFF2ED` | badge wash on light |
| `ember-100` | `#FFE1D7` | hover wash |
| `ember-300` | `#FF9D80` | decorative |
| `ember-500` | `#FF653F` | CTA fill, arrow glyphs, marks |
| `ember-600` | `#E04E28` | pressed CTA |
| `ember-700` | `#B93D1E` | accent text on light (4.88:1 on panel) |
| `ember-900` | `#5E1E0E` | darkest accent |

**Support — Amber** (highlight, focus on dark, warmth)

| Token | Hex | Use |
|---|---|---|
| `amber-100` | `#FFF1CF` | highlight wash |
| `amber-400` | `#FFC85C` | badge fill on ink, focus ring on ink |
| `amber-600` | `#C9902A` | decorative rule |

**Paper — warm neutrals** (surfaces, rules, secondary text)

| Token | Hex | Use |
|---|---|---|
| `paper-0` | `#FFFFFF` | raised plate behind screenshots |
| `paper-25` | `#FAF7F1` | page canvas |
| `paper-50` | `#F3EFE7` | sunken section / quote block |
| `paper-100` | `#E9E4D9` | input fill, inactive |
| `paper-200` | `#DBD5C8` | strong divider |
| `paper-300` | `#C2BBAC` | disabled text on paper |

**Ink text scale**

| Token | Hex | Use |
|---|---|---|
| `ink` | `#211D3A` | body copy (15.1:1 on canvas) |
| `ink-muted` | `#5B5670` | secondary copy, captions (6.5:1) |
| `ink-subtle` | `#6B6580` | tertiary/meta only ≥16px (5.2:1) |
| `ink-inverse` | `#FAF7F1` | text on ink grounds |
| `ink-inverse-muted` | `#B9B4D6` | secondary text on ink |

### Semantic layer

```
--color-canvas:         var(--paper-25);
--color-panel:          var(--paper-50);
--color-panel-deep:     var(--indigo-900);
--color-text:           var(--ink);
--color-text-muted:     var(--ink-muted);
--color-heading:        var(--indigo-900);
--color-border:         #E5E0D6;   /* warm hairline on paper */
--color-border-strong:  var(--paper-200);
--color-border-on-deep: rgba(250,247,241,0.16);
--color-action:         var(--indigo-600);
--color-action-hover:   var(--indigo-500);
--color-accent:         var(--ember-500);
--color-accent-text:    var(--ember-700);
--color-highlight:      var(--amber-400);
--color-focus:          var(--indigo-600);
--color-focus-on-deep:  var(--amber-400);
--color-selection:      var(--indigo-100);
```

### Contrast contract (measured, WCAG 2.2)

| Pair | Ratio | Rule |
|---|---|---|
| `#211D3A` on `#FAF7F1` | 15.09 | body — pass AAA |
| `#16115E` on `#FAF7F1` | 15.39 | display headings — pass AAA |
| `#5B5670` on `#FAF7F1` | 6.52 | secondary copy — pass AA |
| `#3730AA` on `#FAF7F1` | 9.07 | links, focus rings — pass AAA |
| `#3730AA` on `#FF653F` | 3.34 | focus ring on ember CTA — pass non-text AA |
| `#6C63C9` on `#FAF7F1` | 4.60 | workflow numerals — pass AA |
| `#B93D1E` on `#F3EFE7` | 4.88 | accent text — pass AA |
| `#FAF7F1` on `#16115E` | 15.39 | inverse text — pass AAA |
| `#FFC85C` on `#16115E` | 10.71 | badge on ink — pass AAA |
| `#FF653F` on `#16115E` | 5.63 | accent text on ink — pass AA |
| `#16115E` on `#FFC85C` | 10.71 | ink on badge — pass AAA |
| `#16115E` on `#FF653F` | 5.63 | CTA label on ember — pass AA |
| `#FFFFFF` on `#FF653F` | 2.92 | **forbidden** |
| `#FF653F` on `#FAF7F1` | 2.73 | **forbidden as text** |
| `#FFC85C` on `#FAF7F1` | 1.44 | **forbidden as text** |

**Binding rules:** ember and amber are fills and marks, never small body text on paper. Any text placed on ember is `ink` (`#16115E`), never white. White is only permitted on indigo ≥600.

### Proportion

Paper + ink ≥ 85% of any viewport. Ember ≤ 5%, amber ≤ 5%, indigo fills ≤ 10%. If ember appears twice in the same viewport, one of them is wrong.

---

## Typography

### Families

| Voice | Family | Weights | Role |
|---|---|---|---|
| Display | **Roboto Condensed** | 400 | H1, H2, H3, pull quote, oversized numerals |
| Interface | **Roboto** | 400 / 500 / 600 | body, leads, buttons, labels, nav |
| Technical | **Roboto Mono** | 400 / 500 | kickers, indices, meta, URLs, email |

Fallbacks: `'Arial Narrow', system-ui, sans-serif` / `system-ui, -apple-system, 'Segoe UI', sans-serif` / `ui-monospace, SFMono-Regular, Menlo, monospace`.

**Rules:** condensed sans is display only (≥28px). Never set body copy, UI labels, or form fields in Roboto Condensed. Never use Roboto Condensed below 28px. Mono is never used for paragraphs — only short meta strings.

**Delivery:** self-host via `@fontsource/roboto-condensed`, `@fontsource/roboto`, `@fontsource/roboto-mono`; `font-display: swap`; preload the two faces used in the first viewport. No `fonts.googleapis.com` request.

### Hierarchy rules

- Exactly one `h1`; section `h2`s are unchanged in text and order.
- Display headings get `text-wrap: balance` and a measure of 18ch–24ch. Leads/body get `text-wrap: pretty`.
- **Measure:** body `max-width: 66ch`, lead `48ch`, project description `58ch`. Never full container width.
- H2 blocks sit on a full-width hairline: condensed heading left (cols 1–8) and optional link/CTA right (cols 9–12), aligned to the same baseline rule. Never repeat the heading in a kicker.
- Tabular numerals only inside the workflow/meta rail. Display numerals are proportional Roboto Condensed.
- Italic condensed may emphasize a phrase inside H1/H2 by styling only — never by rewording. At most once per page.
- No all-caps body text. Uppercase is reserved for `--text-label` and the badge.

---

## Layout

### Spacing

4px base grid; only these steps may be used.

| Token | px | Typical use |
|---|---|---|
| `--space-3xs` | 4 | icon-to-label, rule-to-heading |
| `--space-2xs` | 8 | inline gaps, badge padding-y |
| `--space-xs` | 12 | list item gap, meta rows |
| `--space-sm` | 16 | paragraph gap, control gap |
| `--space-md` | 24 | grid gutter (min), block gap |
| `--space-lg` | 32 | heading-to-body |
| `--space-xl` | 40 | sub-block separation |
| `--space-2xl` | 48 | media-to-caption |
| `--space-3xl` | 64 | section inner padding (mobile) |
| `--space-4xl` | 80 | large block separation |
| `--space-5xl` | 96 | section inner padding (tablet) |
| `--space-6xl` | 120 | section padding (desktop) |
| `--space-7xl` | 160 | hero breathing room, page close |

Semantic:

```
--section-y: clamp(5rem, 9vw, 9.5rem);     /* 80 → 152px */
--page-x:    clamp(1.25rem, 5vw, 4.5rem);  /* 20 → 72px */
--section-inset: clamp(0.75rem, 1.5vw, 1.5rem); /* content inset inside rules */
--stack-sm:  clamp(1rem, 1.6vw, 1.5rem);
--stack-md:  clamp(1.5rem, 2.6vw, 2.5rem);
--stack-lg:  clamp(2.5rem, 5vw, 4.5rem);
```

**Rhythm law:** space above a section heading ≥ 1.5× the space below it. Related elements are ≤ `--space-lg` apart; unrelated blocks are ≥ `--space-3xl`.

**Density:** editorial, not airy-for-airy's-sake. Long-form paragraphs sit in a narrow column; the surrounding empty columns are the whitespace, not excessive vertical gaps.

### Grid and container

- Container max **1360px**, centered, with `--page-x` padding.
- **12-column grid**, gutter `clamp(16px, 2vw, 28px)`.
- Full-bleed allowed only for: the ink portfolio field, section hairlines, the hero's meta rail, and the footer.
- A single 1px hairline may run at `--page-x` from hero to footer, holding the section headings aligned.

### Asymmetry contract

Every content section must use an offset, never a centered stack.

| Section | Composition |
|---|---|
| **Hero** | H1 cols 1–9 (condensed, 3–4 lines at desktop). Right rail cols 10–12: lead, then the ember CTA. Rail top-aligns with the H1 cap height, not the block top. |
| **Core Services** | Heading on the full-width top hairline, cols 1–8, subtitle cols 9–12 baseline-aligned to the heading. Rules run to the container edge; heading and row content share the same `--section-inset`. Below: 4 ledger rows, each `title (6 cols) · description (4 cols) · arrow (2 cols)`, separated by hairlines. Row hover paints a 2px ember rule on the left edge. |
| **Featured Portfolio** | Full-bleed indigo field, heading in paper with no kicker. Two spreads — `7/5` split, image plate on the alternating side, text block vertically centered. Text block: badge (amber) → condensed H3 → description → 3-item benefit list with paper hairline ticks → outline CTA. Image plate: natural-aspect frame on `paper-0`, 1px `rgba(250,247,241,.16)` outer border plus a 1px inner hairline, no radius, `object-fit: contain` so the full screenshot is preserved — no cropping. |
| **Professional Workflow** | Heading on paper with no kicker. 4 steps in a `2×2` matrix of open spans (no boxes): oversized condensed `01`–`04` in `indigo-400`, title `--text-title`, description `--text-body`, separated by one vertical hairline down the centre and one horizontal hairline per row. |
| **About Me** | Heading on paper with no kicker. Portrait left (cols 1–5, 4:5 crop, square corners, 1px border, no neumorphic shadow). Right (cols 7–12): condensed quote with a hanging opening quote mark, bio at 66ch, then a hairline-topped contact row (`Email:` mono label + mail link with arrow) closing with the ember `Schedule a Discussion` CTA. |
| **Footer** | `indigo-950` ground. Single row: wordmark left, `© 2026 Fadhil. All rights reserved.` right, and the email as a quiet inverse link. ~160px desktop. |

No new sections are introduced. The contact affordance reuses the existing `Schedule a Discussion` label inside the About block and the header `Contact`.

### Responsive

Mobile-first, `min-width` queries. Sizes are fluid; breakpoints only change composition.

| Breakpoint | Composition |
|---|---|
| `< 480` | Single column. H1 clamp floor 52px. Hero rail stacks under H1. Services become `index · title` rows with description below. Portfolio spreads stack image-then-text. Workflow single column with hairline rows. FAB inset 16px. |
| `480–767` | Same single column, wider margins; benefit lists may go 2-up at ≥18ch each. |
| `768–1023` | 8-col grid. Hero: H1 full width, rail moves to a 2-col row beneath. Services ledger: title/description side by side. Portfolio keeps stacking but image and text each get `--space-4xl`. About portrait 40% / text 60%. |
| `1024–1279` | 12-col grid activates. All asymmetric compositions live. Portfolio spreads `7/5`. Workflow 2×2. |
| `≥ 1280` | Full editorial composition; container capped at 1360. Hero H1 reaches 96–128px depending on viewport. |
| `≥ 1600` | Nothing scales further except whitespace; container stays 1360. |

Rules:

- No horizontal scroll at any width ≥ 320px. Test 320, 360, 390, 768, 1024, 1280, 1440, 1920.
- Tap targets ≥ 44×44. Never rely on hover for content (descriptions are always visible).
- The ink field bleeds via `width: 100%` on a full-bleed wrapper, not `100vw` with a scrollbar.
- No fixed pixel heights on text blocks; use aspect ratios and `clamp()`.
- Long Indonesian strings are the stress test — compose against ID copy first.
- `prefers-reduced-motion`, `prefers-contrast`, and 200% zoom must remain usable; at 200% zoom the layout drops to the 768 composition.

---

## Elevation & Depth

**Depth is tonal, not shadowed.** Three grounds do the work: `paper-25` (page) → `paper-50` (panel) → `indigo-900` (ink spread). Section separation is a hairline, never a shadow or a background change alone.

The only permitted shadows:

```
--shadow-overlay: 0 24px 64px -24px rgba(22,17,94,0.35);  /* mobile drawer, popovers */
--shadow-fab:     0 10px 24px -10px rgba(22,17,94,0.45);  /* WhatsApp FAB */
```

No card shadow at rest, on hover, or on focus. Hover is expressed with color, rules, and 1–4px translation only.

### Borders

- Hairline: `1px solid var(--color-border)` on paper; `1px solid var(--color-border-on-deep)` on ink.
- Emphasis rule: `2px solid var(--color-accent)` — used sparingly (active row, underline).
- Body links always keep an underline.

---

## Shapes

The form language is **printed matter, not software cards**: square corners by default, 1px rules, no clipping except where a frame is explicit.

```
--radius-none: 0;        /* default — panels, images, sections */
--radius-xs:   2px;      /* buttons, inputs, badge */
--radius-pill: 999px;    /* WhatsApp FAB, and only that */
```

- No 8px/16px radii anywhere.
- Images are square-cornered, hairline-framed, and never masked into circles.
- Screenshots may carry a hairline browser bar with three 1px dots. No skeuomorphic shadows.
- The portrait is a 4:5 square-cornered plate.

---

## Components

### Buttons

| Variant | Fill | Text | Border | Use |
|---|---|---|---|---|
| **Primary** | `ember-500` | `indigo-900` | none | Hero CTA, header `Contact` |
| **Solid** | `indigo-600` | `paper-25` | none | Secondary conversion points |
| **Outline** | transparent | `ink` (paper) / `paper-25` (ink) | `1px currentColor` | `View Live Demo` |

Specs: height 48px (56px for `--btn-lg`), padding `0 24px`, radius `2px`, label `--text-label` (mono, uppercase, tracked), gap 12px to a 16px arrow glyph. Hover: fill shifts one step, arrow translates `4px` X, `220ms`. Active: `translateY(1px)`. No lift, glow, or shadow. Disabled: `paper-200` fill, `paper-300` text. Focus-visible: `2px` ember outline, `3px` offset.

### Links

Inline links are `indigo-600`, underlined at `1px` with `text-underline-offset: 3px`; hover thickens to 2px and offsets to 4px. On ink, use `paper-25` with an ember underline. Never remove the underline on body links.

Nav links: `--text-label`, mono, uppercase, `ink-muted`; hover/active `ink` with a 2px ember underline scaling from left, 200ms.

### Section heading lockup

```
<h2 class="section-title">Core Services</h2>       /* condensed display-l */
<p class="section-sub">…</p>                       /* lead, muted, 48ch */
```

The heading sits below a top hairline spanning the grid. Do not repeat the heading in a kicker. On ink, accent rules use `amber-400`.

### Service ledger row

No card. Row structure: `Custom Internal Systems / Bespoke applications… / →`. Top and bottom 1px hairlines, `--space-xl` vertical padding, and `--section-inset` horizontal padding so content never touches the rule edges. Grid-aligned. Hover/focus-within: background `paper-0`, left edge 2px ember, arrow drifts right. The entire row is the link target (when a link exists) with a visible focus ring. Icons: inline 24px hairline SVG at `1.25` stroke, `aria-hidden` — gear, bolt, chart, link.

### Project spread

- Ground: `indigo-900`; text `paper-25`; muted text `ink-inverse-muted`.
- Title: condensed `--text-display-m` (30–48px), max 20ch.
- Badge `Case Study`: amber fill, ink text, `--text-label`, radius 2px, padding `6px 10px`.
- Benefit list: no ✓ glyphs. Each item gets a 1px top hairline and a mono index (`01`–`03`) or a 16px ember tick. Items at `--text-body`, `--space-sm` apart.
- Image plate: no radius, natural aspect (`height: auto`), `paper-0` ground, 1px inverse outer hairline (`rgba(250,247,241,.16)`) with a 1px inner inset rule in `--color-border`, `object-fit: contain`. The full screenshot is preserved — never cropped or scaled on hover — so logos, wordmarks, and sidebars remain visible at every width.
- No card padding box; text and image sit directly on the ink field.

### Workflow step

Open layout, no container: `01` in condensed at `--text-numeral` (`clamp(3rem, 4vw, 4.5rem)`) in `indigo-400` (4.60:1 on paper); below it title `--text-title`, description `--text-body` at 42ch. A vertical hairline separates columns; horizontal hairlines separate rows. Steps are not links. Numerals stay `aria-hidden`; the darker tone keeps the sequence perceivable for low-vision users without announcing duplicate numbering.

### Portrait and media

- Portrait: 4:5, `object-fit: cover`, square corners, 1px hairline, no shadow.
- All images ship `width`/`height`, responsive `srcset` via `astro:assets`, AVIF + WebP, and a `paper-100` placeholder to prevent layout shift.

### Header / navigation

- Height 72px desktop / 64px mobile. Transparent over the hero; `paper-25` at 92% with `backdrop-filter: blur(12px)` and a bottom hairline once scrolled.
- Wordmark `Fadhil` in condensed 24px.
- Desktop nav right-aligned, then `Contact` primary button.
- Language switch `ID` / `EN` as `--text-label` in a 1px box; it is a link, not a button.
- Mobile: full-height drawer from the right on `indigo-900`, paper text, oversized condensed nav items, `Contact` at the bottom, 44×44 close button. No `alert()`. Focus trap, `Esc` closes, `aria-expanded` on the trigger, body scroll lock.
- Active section tracked with `IntersectionObserver`; the current item gets the ember underline.

### Footer

`indigo-950`, `--space-2xl` padding, condensed wordmark, division hairline, copyright `--text-body-s` in `ink-inverse-muted`, email in paper with ember underline.

### WhatsApp FAB

56px, `ember-500` fill, `indigo-900` glyph, circular (platform convention), `--shadow-fab`, `2rem` inset respecting `env(safe-area-inset-*)`. Hover: `ember-600`, scale `1.04`, no rotation. `:focus-visible` ring. `aria-label` unchanged.

### Selection and scroll

`::selection { background: indigo-100; color: indigo-900 }`. Focus rings are never removed. `scroll-margin-top: 96px` on sections. No custom scrollbar styling.

---

## Do's and Don'ts

### Do

- **Do** anchor every section on the 12-column grid with a full-width opening hairline and no repeated heading kicker.
- **Do** keep paper + ink ≥ 85% of every viewport and confine ember to a single element per view.
- **Do** use `ink` text on ember fills (5.63:1), `indigo-600` for focus on light surfaces (9.07:1 on paper, 3.34:1 on ember), and `amber-400` for focus on ink grounds (10.71:1).
- **Do** set display copy in Roboto Condensed at 28px or larger, and everything functional in Roboto.
- **Do** express hierarchy with scale, measure, and rules rather than boxes and shadows.
- **Do** keep body measure at 66ch and section rhythm above the heading.
- **Do** preserve every frozen string exactly, including Indonesian copy on `/id/`.

### Don't

| Banned | Why |
|---|---|
| Equal-weight card grid for services or projects | The exact thing this direction replaces |
| Drop shadows on cards / hover lift | Generic SaaS tell |
| 16px+ radius on panels, images, or sections | Contradicts the printed-dossier thesis |
| Ember or amber as text on paper | Fails contrast (2.73 / 1.44) |
| White text on ember | Fails contrast (2.92) |
| Emoji as icons | Uncontrolled rendering, screen-reader noise |
| Gradient blobs, glassmorphism, mesh backgrounds | Decorative, non-structural |
| Centered hero / centered section headers | Loses editorial asymmetry |
| More than one ember element per viewport | Dilutes the accent |
| Custom cursor, scroll-jacking, parallax | Gimmicks; break input expectations |
| Per-character text animation | Noise, perf, a11y |
| New copy, testimonials, stats, logos, or sections | Content is frozen |

### Motion rules

`--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`; `--dur-fast 140ms`, `--dur-base 220ms`, `--dur-slow 420ms`, `--dur-reveal 720ms`, `--stagger 80ms`.

- Reveals: `opacity 0→1` + `translateY(1rem)→0`, `--dur-reveal`, stagger 80ms, once at `threshold 0.15`.
- Animate only `opacity` and `transform`. No filter, shadow, or layout properties in transitions.
- Content is visible by default; reveal classes apply only after JS confirms support.
- `prefers-reduced-motion: reduce` removes all transforms and smooth scrolling; reveals become a 150ms opacity fade or nothing.
- Nothing loops, pulses, or bobs. No animation library.

---

## Approval & Open Decisions

- [ ] Editorial condensed + warm paper + indigo/ember direction accepted
- [ ] Roboto Condensed / Roboto / Roboto Mono accepted (or substitution requested)
- [ ] Section compositions accepted (especially the ink portfolio spread)
- [ ] Accent policy accepted (ember ≤5%, never as text on light)
- [ ] Removal of card grids, card shadows, and the neumorphic portrait shadow accepted
- [ ] Self-hosted fonts and Astro `<Image>` pipeline accepted

**Open question for the owner:** the hero CTA is ember-filled with indigo text. If a quieter, more corporate hero is preferred, the same button can be indigo-filled with paper text — both pass contrast. Default: ember.

---

## Appendix: Build Notes (not implementation)

- Tokens live in `src/styles/tokens.css` (`:root`), consumed by `src/styles/global.css`; no Tailwind unless requested.
- Component map: `BaseLayout`, `SiteHeader`, `MobileDrawer`, `Hero`, `SectionHeading`, `Services`, `Portfolio` (project spreads), `Workflow`, `AboutBlock`, `SiteFooter`, `WhatsAppFab`, `Button`, `Kicker`.
- Data: `src/data/site.ts` (contact, nav), `src/data/projects.ts`, `src/i18n/{en,id}.ts` — every frozen string stored once.
- Astro `<Image>` for the three PNGs (`project-readiness-index.png` is 2829×1472 / 1.2 MB and is the LCP risk).
- `scroll-margin-top` replaces the JS scroll offset; the v1 `.nav-scrolled` dead class is dropped.
- Verify against Indonesian copy (longest strings) before English.

---

*No source files were modified. This document is the deliverable for planning step 02 and requires approval before any implementation begins.*
