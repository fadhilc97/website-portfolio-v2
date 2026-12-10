# Final QA Report — Portfolio v2

**Scope:** `/website-v2` (production build) vs. original `/website` (v1)
**Method:** `pnpm build` + `astro preview` on `127.0.0.1:4322`, Chrome headless via CDP; axe-core; Lighthouse 12.8.2; DOM/geometry assertions; full-page screenshots.
**Date:** 2026-12-10
**Source changes made during QA:** none (report only).

---

## Overall Status

**⚠️ Conditional Pass — one blocking content regression.**

The redesign is visually consistent, technically clean, and passes every automated quality gate
(Lighthouse 100/100/100/100 on both locales, zero console errors, zero horizontal overflow across
15 widths, zero WCAG contrast failures). It is **not shippable as-is** because the second project
case study from v1 is **missing entirely** from both language versions, which violates the frozen-content
rule in `DESIGN.md` (§Content lock, line 230/248).

| Severity | Count | Summary |
| --- | --- | --- |
| P0 – blocking | 1 | Second project removed from EN + ID |
| P1 – high | 2 | Portrait asset undersized; hero CTA breaks container alignment 1024–1310 px |
| P2 – medium | 4 | Footer link target < 24 px; FAB outside landmark; dead CSS; project image overserved |
| P3 – low | 5 | Skip-link target focus, canonical/hreflang, README, stale review doc, mobile H1 rag |

---

## 1. Content Integrity Report

Diff was run on rendered text (whitespace-normalized) of v1 vs v2 for both locales, plus meta,
headings, list items, links, and alt text.

### Blocking: missing project

v1 contains **two** portfolio spreads. v2 renders **one** (`article.spread` count = 1 on `/en/` and `/id/`).
The removed entry, verbatim from v1:

> **Residential Management Digitalization: Custom System for Rental Property Transactions**
> This custom system helps automate records, making business operations more organized and transparent.
> - Real-time tracking of assets and room availability.
> - Centrally manage tenant information.
> - Automate payment history records to prevent calculation errors.
> - **View Live Demo** → `https://kost-app.fadhildev.com`

Indonesian version also removed (v1 `id/index.html`):

> **Digitalisasi Manajemen Hunian: Sistem Kustom untuk Transaksi Properti Sewa**
> Sistem kustom ini membantu mengotomatisasi pendataan agar operasional bisnis menjadi lebih rapi dan transparan.
> - Mencatat aset dan ketersediaan kamar secara real-time.
> - Mendata informasi penghuni secara terpusat.
> - Otomatisasi pencatatan riwayat pembayaran untuk menghindari salah hitung.
> - **Lihat Live Demo**

Evidence of removal:

| Location | State |
| --- | --- |
| `src/i18n/en.ts` / `src/i18n/id.ts` | only one project object each |
| `src/data/projects.ts` | `projectImages` has one entry (`readinessImage`) |
| Asset `project-residential-app.png` (1906×932) | present in v1, absent in v2 |
| `git log` | removed in `c9b9edc` (ID translation commit); image dropped in `41cc5e7` |
| `DESIGN.md` | explicitly requires "the two project titles/descriptions/benefit lists … verbatim" |

Note: `Portfolio.astro` uses `projectImages[i] ?? projectImages[0]`, so simply re-adding the content
would silently reuse the Readiness screenshot for the second card until the asset is restored.

Note: `https://kost-app.fadhildev.com` no longer resolves (DNS failure), so the demo link must be
resolved by the owner — either drop the CTA, keep the card without a link, or repoint it.

### Everything else matches

Verified identical to v1 in both locales:

- Hero H1, eyebrow, lead paragraph, all CTAs
- Section headings (Services / Portfolio / Workflow / About) and subtitles
- All four service titles + descriptions
- Remaining project title, description, 3 benefit bullets, badge, CTA label
- All four workflow step titles + descriptions
- About quote, bio paragraphs, "Based in Medan, Indonesia" line, email
- Footer copyright string
- `<title>`, meta description, `lang` attribute

### Intentional, documented deviations (not defects)

| Change | Assessment |
| --- | --- |
| 4 emoji service icons → 24 px hairline SVG | Explicitly mandated by `DESIGN.md`; `aria-hidden` correct |
| Added "Skip to content" link | Accessibility improvement, allowed |
| Footer repeats wordmark + email | Design device (footer signature); no content loss |
| v1 "fade-in-up" reveal → no scroll-reveal animation | Content is visible by default per `DESIGN.md`; acceptable |

---

## 2. Visual Consistency Report

### Color — pass

Sampled computed styles at 1440 px match `DESIGN.md` tokens exactly:

| Element | Value | Expected |
| --- | --- | --- |
| Badge background | `#FFC85C` amber | ✓ |
| Badge text | indigo-900 | ✓ |
| Primary CTA | `#FF653F` ember / indigo-900 text | ✓ |
| Workflow numerals | `#6C63C9` | ✓ |
| Footer copy | 15 px `#B9B4D6` | ✓ |
| Rules / dividers | 1 px hairlines, consistent | ✓ |

Both locales share one token set; no hard-coded hex values found outside `tokens.css`.

### Typography — pass

| Role | Measured @1440 | Spec |
| --- | --- | --- |
| H1 | 112 px Roboto Condensed | ✓ |
| H2 | 74.88 px | ✓ |
| Service title | 43.2 px | ✓ |
| Lead | 19.44 px | ✓ |
| Body | 17 px Roboto | ✓ |
| Labels | 12 px Roboto Mono, uppercase | ✓ |

Heading order is sequential (single H1, then H2/H3); Lighthouse `heading-order` passes.

### Spacing — pass

Section rhythm is consistent across `/en/` and `/id/`; every section uses the same
`--section-inset` and hairline-to-content offset. No double padding, no collapsed gaps.
ID (longer strings) produces identical vertical rhythm.

### Component consistency — pass

- All 5 CTAs share the same button component, height, padding, label tracking and arrow treatment.
- All 4 service rows share the same 6/4/2 column ledger and hairline separators.
- All 4 workflow steps share the same numeral/title/description stack.
- Header wordmark, footer wordmark and drawer wordmark are the same asset and lockup.
- Focus rings are consistent within a surface (indigo on paper, amber on deep) — verified in §5.

### Layout consistency — 1 defect

**P1 — Hero CTA overflows its grid column between 1024 px and ~1310 px.**

| Viewport | Right rail column | CTA width | CTA right edge | Content edge | Overshoot |
| --- | --- | --- | --- | --- | --- |
| 1024 | 207 px | 265 px | 1015 | 957 | **+58 px** |
| 1100 | 223 px | 265 px | 1070 | 1029 | +41 px |
| 1180 | 239 px | 265 px | 1129 | 1103 | +26 px |
| 1280 | 259 px | 265 px | 1202 | 1197 | +5 px |
| 1320+ | ≥ 265 px | 265 px | — | — | 0 |

The button's single-line label (`SCHEDULE A DISCUSSION` in 12 px mono with wide tracking) is wider
than the column, so it spills through the right padding and at 1024 px sits only **9 px from the
viewport edge** while the lead text above it stops at 957 px. No scrollbar is produced, but the
right alignment rule is visibly broken. The same root cause clips content at 320 px
(button right 297 vs. content edge 288), though there it stays inside the viewport.

---

## 3. Responsive Testing Report

Tested `/en/` and `/id/` at **320, 360, 390, 414, 480, 600, 640, 768, 800, 900, 1024, 1180, 1280,
1440, 1920** (mobile emulation < 768).

| Check | Result |
| --- | --- |
| Horizontal overflow (`scrollWidth − clientWidth`) | **0 at every width, both locales** |
| Elements wider than viewport | none |
| Text clipping / ellipsis truncation | none |
| Nav overlap / wrap at breakpoint edge | none; nav fits with 51–64 px slack at 1024–1280 |
| Image scaling | no distortion; see portrait note below |
| Mobile drawer | renders full-height, 343 px wide at 390, correct order, no clipping |
| Header/menu swap at 1024 | correct; drawer auto-closes on resize up |

Layout breakpoints behave: the 1024 px desktop nav keeps all 6 items on one row (no wrap), and the
hero switches from stacked to 2-column without an in-between broken state.

### Typography reflow

| Width | H1 lines (EN) | H1 lines (ID) |
| --- | --- | --- |
| 320 | 8 | 8 |
| 360 | 6 | 6 |
| 390 | 5 | 6 |
| 480 | 4 | 4 |
| 1024–1920 | 4 | 4 |

At 360 px and below the H1 breaks into single-word lines ("Custom", "Digital", "Systems"). No
overflow and no clipping — a rag/aesthetic note, not a defect.

### P1 — Portrait is upscaled and cropped

`src/assets/about/professional-profile.png` is **500×500** but is displayed at **470×588** (1440 px)
and **324×406** (390 px). Astro therefore emits only `480w` and `500w` variants, and the square source
is cropped to 4:5. On any 1.5×/2× display the portrait is visibly soft compared to the crisp
project screenshot next to it. `About.astro` requests widths `[480, 960, 1200]`, two of which cannot
be generated from a 500 px source.

---

## 4. Functionality Report

All interactive behaviour was exercised with real CDP input events, not synthetic `.click()` only.

| Behaviour | Result |
| --- | --- |
| Nav anchors (Services/Portfolio/Workflow/About) | ✓ scroll to section, `scroll-margin` 96 px clears sticky header, hash updated |
| Active nav tracking on scroll | ✓ single `.is-active`, matches section in view |
| Header `is-scrolled` state | ✓ toggles at 24 px |
| Language switch | ✓ `/en/`⇄`/id/`, correct `hreflang`/`lang`, correct label |
| Hero CTA / Portfolio CTA / About CTA | ✓ open `wa.me` in new tab |
| External project link | ✓ `readiness.incit.org` 200; all `target="_blank"` have `rel="noopener"` |
| Footer email | ✓ `mailto:` correct |
| WhatsApp FAB | ✓ 48×48, correct number, visible on all pages |
| Drawer open | ✓ `showModal`, `aria-expanded="true"`, body scroll locked, focus → Close |
| Drawer close (button / Escape / backdrop / link click / resize ≥1024) | ✓ all five paths close and unlock scroll, `aria-expanded="false"`, focus returns to trigger |
| Drawer keyboard trap | ✓ Tab/Shift+Tab cycle within dialog (native `<dialog>` semantics) |
| Skip link | ✓ first Tab stop; Enter moves focus past header into main; visible only on focus |
| Focus rings | ✓ 2 px solid, 3 px offset, ≥3:1 on both paper and deep surfaces |
| Reduced motion | ✓ `prefers-reduced-motion` honoured (`animation/transition ≈ 0`, smooth scroll off) |
| Root `/` | ✓ redirects to `/en/` |
| 404 | ✓ returns 404 |

No console errors, no unhandled rejections, no failed network requests at any tested width.

---

## 5. Technical Issues

### Build & bundle

- `pnpm build` — clean, 3 pages (`/`, `/en/`, `/id/`), 25 files, 572 KB on disk, **129 KiB** transfer.
- No client JS bundle: drawer/header scripts are ~1 KB inline. Total blocking CSS 34 KB (one file).
- Dependencies are minimal and all used: `astro`, `@fontsource/roboto`, `roboto-condensed`, `roboto-mono`. No unused packages.

### Performance (Lighthouse, production build)

| Metric | EN | ID |
| --- | --- | --- |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 1.2 s | 1.2 s |
| LCP | 1.7 s | 1.6 s |
| TBT | 0 ms | 0 ms |
| CLS | 0 | 0 |

Residual Lighthouse nits: `render-blocking-resources` (520–600 ms est. on the single CSS file) and
`uses-responsive-images` (15 KiB — the project screenshot is served at a larger candidate than the
345 px slot needs). Neither affects the score.

### Accessibility (axe-core)

5 viewport/locale combinations, **1 violation**:

- **`region` (moderate)** — `.whatsapp-fab` is a link outside any landmark. Same finding at
  EN 390/768/1440 and ID 390/1440. Fix: wrap it in `<aside aria-label="Contact">`/footer, or place
  it inside `<main>`.

No color-contrast violations (the previously suspected ember-on-paper CTA passes because the label
is indigo-900). Landmarks, labels, `aria-controls`, alt text, button names and heading order all pass.

### Other findings

| Item | Detail |
| --- | --- |
| Footer email tap target | **173.9 × 21.75 px** — below the WCAG 2.2 24×24 minimum (the only interactive element that fails; nav links are 44 px tall) |
| Dead CSS | 14 utility selectors defined but never emitted in HTML: `t-display-xl/l/m`, `t-quote`, `t-title`, `t-body`, `t-body-s`, `t-label`, `t-micro`, `u-balance`, `u-pretty`, `tnum`, `grid-12`, `sr-only`, `btn--outline`, `spread--reverse`, `section` — ≈2.5 KB of 34 KB (7%) |
| Skip-link target | `main#main` lacks `tabindex="-1"`; focus lands on `<body>` (sequential order is still correct) |
| SEO metadata | No `rel="canonical"` and no `hreflang` alternates on `/en/` and `/id/`; `/` emits a relative canonical |
| Duplicate/misleading docs | `docs/feedbacks/visual-review.md` marks portrait (item 8) and footer email target (item 10) as "Done" — neither is fixed |
| README | still the Astro starter boilerplate |
| Untracked files | `deploy/` and `docs/deployment.md` are untracked in git (pre-existing, not from QA) |

---

## 6. Recommended Fixes

### P0 — before shipping

1. **Restore the second project** in `src/i18n/en.ts` and `src/i18n/id.ts` using the verbatim v1 copy,
   restore `project-residential-app.png` into `src/assets/projects/`, and add it to
   `projectImages` in `src/data/projects.ts`.
   Do **not** rely on the `?? projectImages[0]` fallback — it would duplicate the Readiness screenshot.
   Decide the demo CTA with the owner: keep the card without a link, or repoint the URL
   (`kost-app.fadhildev.com` is dead).

### P1 — high

2. **Re-export the portrait at ≥ 2×** (e.g. 940×1175, 4:5) so Astro can emit 470w/940w and the image
   stops upscaling. Then set `widths={[324, 470, 940]}` in `About.astro`.
3. **Keep the hero CTA inside its column at 1024–1310 px** — allow the rail column to size to
   `min-content`, reduce label tracking/`font-size` below ~1320 px, or let the CTA span the rail width
   with the arrow pushed right.

### P2 — medium

4. Give `.site-footer__email` `min-height: 24px` (or `padding-block: 4px`) to meet WCAG 2.2 target size.
5. Move `.whatsapp-fab` inside a landmark (footer or `<aside aria-label="Contact">`) to clear the axe
   `region` violation.
6. Remove the 14 dead utility classes from `global.css` / typography partials (~2.5 KB).
7. Tighten the project screenshot `widths`/`sizes` to the actual 345–830 px slots (15 KiB saving).

### P3 — low

8. Add `tabindex="-1"` to `<main id="main">` so the skip link moves real focus, not just scroll order.
9. Add `rel="canonical"` and `hreflang` alternates (`en`, `id`, `x-default`) in `BaseLayout`.
10. Replace the starter `README.md` with project/deploy instructions.
11. Correct the two false "Done" entries in `docs/feedbacks/visual-review.md`.
12. Optional: revisit the 320 px H1 rag (single-word lines) with a slightly smaller `clamp()` floor or
    a `<br>`-free shorter line box.

---

## Verdict

Visual system, responsiveness, performance and accessibility are in excellent shape for a v2
redesign. The single blocking item is the dropped project case study — a content-freeze violation
that also breaks the "two project spreads" composition the design calls for. Restore it (with the
dead demo URL decision), fix the portrait asset and the 1024–1310 px CTA overflow, and the site is
ready to ship.
