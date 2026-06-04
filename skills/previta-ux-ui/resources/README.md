# Previta Design System — `salud` DS

A practical, code-first design system for building Previta web apps (corporate health portals,
dynamic health questionnaires, telemedicine dashboards, member microsites).

Brand DNA extracted from the live site (`previta.com.mx`, June 2026): a **preventive-health,
B2B, trust-first** identity. Navy authority + a vitality green + an accessible action blue.
Previta is ISO 27001 certified and handles clinical data — **clarity, trust and accessibility
are not optional, they are the product.**

---

## What's in here

| File | Purpose |
|---|---|
| `README.md` | This index + the recommended document suite (the "menu") |
| `01-foundations.md` | Brand, mission, design principles, voice & tone |
| `02-color.md` | Full color system, scales, semantic roles, contrast pairs |
| `03-typography.md` | Type scale, font stack, usage rules |
| `04-spacing-layout.md` | Spacing scale, grid, breakpoints, elevation/radius |
| `05-components.md` | Buttons, cards, inputs, nav, badges, states |
| `06-forms-and-questionnaires.md` | The core for this repo: form & dynamic-questionnaire UX patterns |
| `07-accessibility.md` | WCAG 2.2 AA targets, clinical-data UX, bilingual notes |
| `tokens.css` | Drop-in CSS custom properties (the single source of truth) |
| `tokens.json` | Same tokens as JSON (for Style Dictionary / JS / Figma import) |
| `tailwind.config.js` | Tailwind theme mapped to the tokens |

Start with `tokens.css` — everything else references those variables.

---

## Recommended document suite for building Previta web apps

You asked which documents are worth generating. Here is the full menu, ordered by
return-on-effort. ✅ = delivered in this folder, ◻️ = recommended next.

### Tier 1 — Foundation (build these first)
- ✅ **Brand & Design Principles** — who Previta is, what every screen must feel like.
- ✅ **Design Tokens** (`tokens.css` / `tokens.json`) — colors, type, spacing, radius, shadow
  as named variables. This is the contract between design and code.
- ✅ **Color System** — scales + *semantic roles* (primary, success, danger, info, surfaces)
  with verified contrast pairs.
- ✅ **Typography System** — scale, weights, line-heights, responsive rules.
- ✅ **Spacing & Layout** — 4px base grid, container widths, breakpoints.

### Tier 2 — Components & patterns
- ✅ **Component Library Spec** — anatomy, variants, sizes, and *all interaction states*
  (default / hover / focus / active / disabled / loading / error).
- ✅ **Forms & Dynamic Questionnaires Pattern Guide** — critical for this repo: question
  types, validation, progress, conditional logic, medical-data input UX.
- ◻️ **Iconography guide** — line-icon set (the site uses outlined medical glyphs), sizing,
  stroke weight, do/don't.
- ◻️ **Data-viz / dashboard spec** — chart colors, KPI cards, "Dashboards en tiempo real"
  (the site promises real-time clinical dashboards).
- ◻️ **Motion / animation guide** — durations, easing, when to animate (respect reduced-motion).

### Tier 3 — Quality, governance & content
- ✅ **Accessibility Standards** — WCAG 2.2 AA, focus order, clinical-form safety.
- ◻️ **Content & UX Writing Guide (ES-MX first)** — microcopy, error messages, medical-term
  plain-language rules, formal "usted" vs informal voice.
- ◻️ **Localization guide** — ES-MX primary, EN fallback; date/number/phone formats.
- ◻️ **Email / notification templates** — appointment reminders, results-ready, ISO-grade
  privacy notices.
- ◻️ **Brand asset / logo usage** — clear space, min size, the green-accent rules, misuse.

### Tier 4 — Engineering enablement
- ◻️ **Figma → code mapping** — token names matched 1:1 to Figma styles.
- ◻️ **Storybook** — living component docs generated from the spec in `05-components.md`.
- ◻️ **Privacy & consent UX kit** — Previta is ISO 27001; standardize consent checkboxes,
  "Aviso de privacidad" links, and data-handling disclosures across every form.

---

## How to consume

1. Copy `tokens.css` into your app's global stylesheet (or import it).
2. If using Tailwind, merge `tailwind.config.js`.
3. Reference `var(--color-*)` / `var(--space-*)` — never hardcode hex values.
4. Build components against `05-components.md`; build any survey/intake flow against
   `06-forms-and-questionnaires.md`.
