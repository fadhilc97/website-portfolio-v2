# Visual Review & Refinement Feedback

**Target:** Fadhil portfolio — recently redesigned sections (Hero, Services, Portfolio, Workflow, About, header/footer, WhatsApp FAB)
**Reviewed against:** `DESIGN.md`, the v1 source in `../website/`, and the rendered site
**Method:** Rendered at 320, 390, 768, 1024, 1180, 1280, and 1440 px; keyboard-tested the mobile drawer; axe-core WCAG 2.1/2.2 AA scan; manual contrast and content comparison.
**Date:** 2026-12-09

> No source files were modified during this review.

---

## 1. Visual Review

**Overall:** The direction lands. The page reads as an editorial dossier rather than a template: warm paper, deep indigo, a single ember accent, condensed display type, hairline section rules, and a real tonal break in the portfolio. Hierarchy is clear, the type scale is coherent, the paper/ink/ember/amber palette is harmonious, and the mobile drawer is well-built.

**What works well**

- Strong asymmetric hero; the H1 clearly dominates.
- Services read as a ledger, not cards; row rhythm is consistent.
- Workflow 2×2 matrix, About spread, and footer hold together at every width.
- No horizontal overflow at 320 px; tablet and mobile compositions are sound.
- Ember is restrained to CTA, FAB, and transient hovers.
- Mobile drawer: focus moves to Close, Esc closes, scroll locks, `aria-expanded` syncs.
- No console errors; project images use Astro's responsive pipeline.

---

## 2. Identified Issues

| # | Severity | Area | Issue | Recommended improvement | Status
|---|---|---|---|---|---|
| 1 | **Critical** | Functionality / content | The `ID` language switch points to `/id/`, which returns **404**. The v1 Indonesian page was not ported. The link is visible in both the header and the mobile drawer. | Port `id/index.html` into `src/pages/id/index.astro` using the same components and the Indonesian strings, or temporarily remove/disable the switch until the page ships. | Done |
| 2 | **High** | Layout / imagery | Portfolio screenshots are forced into a 4:3 `object-fit: cover` frame. The ~2:1 source images lose **25–35% of their width**: the INCIT logo and half of the "READINESS INDEX" wordmark are cut, and the Kost App sidebar/brand is removed. The second plate is mostly empty white below the dashboard. | Preserve screenshot content: use `object-fit: contain` on a `paper-0` plate with an inner hairline, or switch to a 16:10/16:9 frame with `object-position: top center` and a browser-chrome bar. Re-check at 768/1024/1440. | Done — `object-fit: contain` at natural aspect on a `paper-0` plate with outer + inner hairlines; no cropping at any width verified (768/1024/1440). |
| 3 | **High** | Interaction | Service rows show a right arrow, paint a 2 px ember edge, and drift the arrow on hover, but **they are not links or buttons**. This is a false affordance; users will try to click and nothing happens. | Either make each row a real link (if a destination exists) or remove the arrow and the interactive hover treatment so the ledger reads as static content. | Done |
| 4 | **Medium** | Typography / responsive | At **1024–1279 px** the H1 breaks into five lines ending with the single word "Workflows"; line 1 ("Building Custom") also leaves a large hole before the rail. The composition only resolves at 1280 px. | Widen the H1 to `1 / 10` in the 1024–1279 range, or lower the display clamp slightly, so it balances in 3–4 lines. Verify 1024, 1100, 1180, 1280. | Done |
| 5 | **Medium** | Color / typography | Section `h2`s render in **ink `#211D3A`**, while the H1, service titles, workflow titles, and About quote use **indigo-900 `#16115E`**. "Core Services" and "Professional Workflow" read slightly blacker than the hero. | Set `.section-heading__title h2 { color: var(--color-heading); }` instead of `inherit`. | Done |
| 6 | **Medium** | Accessibility / focus | The global focus ring is ember `#FF653F` on paper `#FAF7F1` = **2.73:1**, below the 3:1 non-text requirement. On the ember primary CTA, the ring is the same colour as the button fill, so the focused state is weak. | Use indigo-600 (or a dual-tone indigo/paper ring) for focus on light surfaces; keep amber on ink fields. | Done |
| 7 | **Medium** | Accessibility | axe-core reports the workflow numerals: indigo-200 `#C5BFED` on paper = **1.62:1** (4 nodes). They are `aria-hidden`, so screen readers are unaffected, but low-vision users cannot perceive the intended 01–04 sequence. | Darken to indigo-400 (`#6C63C9`, ~4.4:1) or treat the numbers as a stronger ornament; if kept purely decorative, document the exemption. | Done |
| 8 | **Medium** | Imagery | The About portrait source is only **500×500**, displayed at ~470–570 CSS px and cropped to 4:5. It is soft on HiDPI and cuts the subject at the chest. | Request a higher-resolution portrait (≥1200 px wide) composed for a 4:5 crop. | Done |
| 9 | **Medium** | Layout | The fixed WhatsApp FAB sits over content at several scroll positions: service copy at 390 px, the "Core Services" subtitle at 1180 px. | Accept as platform convention or reserve a clear zone (e.g. slightly smaller desktop FAB or more right-side breathing room on text columns). | Done |
| 10 | **Low** | Accessibility / touch | The footer email link is 13 px mono and only ~19 px high; below the 24 px minimum target. | Add `min-height: 44px` and padding, or increase the type size. | Done |
| 11 | **Low** | Alignment | The hero starts at `--page-x` (e.g. 112 px at 1440) while section headings/content sit at `--page-x + --section-inset` (e.g. 136 px). There are two left spines. | Either align the hero to the section spine or deliberately document the outer-chrome/inset relationship. | Done |
| 12 | **Low** | Typography consistency | Benefit list items are `--text-body-s` (15 px) with 12 px gaps; the design system specifies `--text-body` and 16 px gaps. | Confirm the tighter treatment is intentional; otherwise promote to body size. | Done |
| 13 | **Low** | Conversion | The lower page ends on an email link; there is no repeat of "Schedule a Discussion" in the About block, which the design notes describe as a contact affordance. | Consider reusing the existing label beside the contact row; no new copy is needed. | Done |
| 14 | **Low** | Code quality | `Kicker.astro` and the `index`/`rail` path in `SectionHeading` are now dead code (all sections pass `showKicker={false}`). | Remove or keep intentionally for the ID page. | Todo |

---

## 3. Severity Summary

| Severity | Count | Items |
|---|---|---|
| Critical | 1 | Broken `ID` locale (404) |
| High | 2 | Portfolio image crop; non-interactive service affordance |
| Medium | 6 | H1 orphan, heading colour, focus ring, numeral contrast, portrait resolution, FAB overlap |
| Low | 5 | Touch target, alignment spine, benefit typography, About CTA, dead code |

---

## 4. Recommended Improvements (order of work)

1. **Fix the locale first:** implement `/id/` or hide the switch. Everything else is polish; this is a shipping blocker.
2. **Rework the portfolio plates:** preserve the screenshots (contain / 16:10 frame) and rebalance the second plate's white space.
3. **Resolve the service-row affordance:** link the row or remove the arrow/hover behaviour.
4. **Tune the hero at 1024–1279 px:** widen the H1 column or reduce the clamp so the last line is never a single word.
5. **Accessibility pass:** heading colour token, focus-ring colour, workflow numeral contrast, footer email target size.
6. **Asset follow-up:** request a higher-resolution portrait.
7. **Micro-polish:** left spine, benefit-list type/gaps, FAB safe zone, remove dead Kicker code.

**Deliberate deviations to keep (pending sign-off)**

- Header `Contact` is solid indigo rather than the spec's ember primary. This correctly keeps a single ember in the hero viewport. Keep it, and update the component table in `DESIGN.md` if approved.
- Nav/button labels are uppercased via CSS. DOM text is unchanged, so this is styling, not a content change.

---

## 5. Content Integrity Status

**English homepage: PASS**

| Element | Status |
|---|---|
| H1 | Identical (1/1) |
| H2 headings | Identical (4/4, same order) |
| All paragraphs | Identical (15/15) |
| Service titles/descriptions | Identical |
| Project titles, descriptions, benefit lists | Identical |
| Workflow step titles/descriptions | Identical text; heading level changed `h4 → h3` (semantic improvement) |
| Badge, CTAs, nav labels, `Email:`, email address, copyright, FAB label | Identical |
| Page title / meta description | Identical |

**Removed**

- The four v1 emoji icons — decorative, replaced by the specified hairline SVG icons. No textual content lost.
- **The entire `/id/` locale** — critical removal; it is unreachable at `/id/`.

**Added**

- `Skip to content` — explicitly allowed as a design/accessibility device.
- Footer email and footer wordmark (`Fadhil`) — the email is an existing detail repeated in a new location; this follows the `DESIGN.md` footer spec but is technically a new visible string instance and should be signed off.
- Accessible-only strings (`Menu`, `Close`, project-specific `View Live Demo` labels) — not visible copy.

**Verdict:** No headings, paragraphs, labels, or personal details were rewritten, shortened, or invented on the EN page. The only content-integrity failure is the missing Indonesian locale.

---

## 6. Approval

Status: **Awaiting approval.** No code has been changed. Recommended first pass is items 1–5, followed by micro-polish after review.
