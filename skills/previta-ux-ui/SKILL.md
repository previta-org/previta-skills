---
name: previta-ux-ui
description: Previta design system and UX/UI guidelines for building and reviewing Previta web apps (corporate health portals, dynamic health questionnaires, telemedicine dashboards, member microsites). Use when creating, styling, or reviewing any Previta UI, when picking colors/typography/spacing, when building forms or multi-step questionnaires, or when checking accessibility. Triggers on "build a Previta screen/app", "use the Previta design system", "apply Previta styles", "Previta brand", "review this UI against Previta guidelines".
license: MIT
metadata:
  author: previta-org
  version: "1.0.0"
  organization: Previta
  date: June 2026
---

# Previta UX/UI

The code-first design system for Previta web apps. Previta is a Mexican preventive-health
company (B2B, ISO 27001) handling clinical data. Every interface lives between two poles:
**clinical seriousness** (we hold people's health data) and **approachable prevention** (we
want people to engage, not fear). **Clarity, trust, and accessibility are the product.**

## When to apply

Use this skill whenever you:
- Build a new Previta web app, page, or component
- Style or theme any Previta UI (colors, type, spacing, radius, elevation)
- Build a form or a **dynamic / multi-step health questionnaire** (the core use case)
- Review or audit existing UI for brand consistency and accessibility

## How to use this skill

1. **Always start from the tokens.** Copy `resources/tokens.css` into the app's global
   stylesheet (or merge `resources/tailwind.config.js` for Tailwind). Reference
   `var(--color-*)`, `var(--space-*)`, etc. — **never hardcode hex values.**
2. Build components against `resources/05-components.md`.
3. Build any survey/intake flow against `resources/06-forms-and-questionnaires.md`.
4. Verify every screen against the accessibility checklist in `resources/07-accessibility.md`.
5. See `resources/preview.html` for the patterns rendered with the real tokens.

## Non-negotiable rules

These settle most arguments. When in doubt, follow these and read the linked resource.

### Brand & principles (`resources/01-foundations.md`)
- **Clarity over cleverness.** One idea per screen; obvious next step. Users may be stressed or unwell.
- **Trust is visible.** Show *why* data is asked, who sees it, and the Aviso de privacidad inline — not buried.
- **Prevention is a path, not a wall.** Always show progress and a clear CTA.
- **Calm, then green.** Navy + neutrals carry structure; green and blue are *earned* highlights.
- **One source of truth.** Every value comes from `tokens.css`. No orphan hex codes.
- **Voice (ES-MX primary):** default to **"usted"** for member/patient health flows; plain-language
  medical terms ("Hipertensión (presión alta)"); reassuring never alarmist; errors help, don't blame.

### Color (`resources/02-color.md`)
Three brand colors with **distinct jobs** — do not mix them up:
- **Navy `#004269`** (`--color-brand`) — headings, top nav, footer, brand surfaces, authority.
- **Green `#7CB62D`** (`--color-accent`) — vitality/positive accent ONLY: check bullets, success
  ticks, "Previta" emphasis, completed progress. **Never a primary button color. Never error.**
- **Blue `#3D9BE9`** (`--color-primary`) — all interactive: primary buttons, links, selected, focus ring.
- ⚠️ **Brand green fails AA on white (~2.4:1).** Use it only for graphics/icons ≥24px/fills.
  For success *text* use `--color-success` `#2e9e2e` (+icon) or `--green-700` `#53801b`.
- **Never use color alone** to convey meaning — always pair with text/icon.

### Typography (`resources/03-typography.md`)
- Body/UI: **Inter** (`--font-sans`). Display/brand: Futura PT or **Poppins** (`--font-display`).
  Metrics/IDs: JetBrains Mono with `font-variant-numeric: tabular-nums`.
- **16px minimum** for any reading text. Headings navy, body slate. Avoid weight 300 for small text.
- Form/questionnaire reading width caps at **720px** (`--container-form`).

### Spacing, layout & elevation (`resources/04-spacing-layout.md`)
- **4px base scale** (`--space-*`) everywhere. App max width 1200px; forms 720px; 12-col grid.
- Radius: inputs/cards/modals `--radius-lg` (12); **pill buttons `--radius-2xl` (24)**.
- Shadows are **navy-tinted** (not black) so elevation feels on-brand.
- **44×44px minimum touch target**; ≥8px between adjacent targets. Mobile-first, single-column.

### Components (`resources/05-components.md`)
- Build **every interaction state** for every interactive component:
  `default · hover · focus-visible · active · disabled · loading · error/invalid · selected`.
  Missing states are the #1 source of inconsistent UIs.
- **Primary button:** blue-500 fill, white label **≥16px semibold**, pill radius, 44px height.
  Secondary = white + blue border. Success ("Enviar respuestas") = green-700 fill.
- Inputs: label *above* (persistent — placeholder is not a label), 44px height, 16px text
  (prevents iOS zoom), focus = blue border + `--shadow-focus`, error = danger border + icon +
  text + `aria-invalid` + `aria-describedby`. Required = `*` **and** "(obligatorio)".

### Forms & dynamic questionnaires (`resources/06-forms-and-questionnaires.md`) — core
- **One thought per screen** for long/clinical flows; prefer a **step wizard** when there are
  branches or >7 questions. **Always show progress** ("Paso 3 de 8" + stepper).
- **Single column, 720px max**, labels above fields.
- **Reveal, don't disable** for conditional follow-ups; skipped branches don't count against
  progress; preserve answers on back-navigation; **announce inserted questions** (`aria-live`).
- Drive UI from a schema: each question has `id`, `type`, `label`, `helpText`, `required`,
  `visibleWhen`, `validation`. UI is a pure render of that schema.
- **Validate kindly** (on blur/next, not every keypress); never clear a field on error;
  error summary at top with `role="alert"` linking to each field.
- **Autosave drafts** ("Guardado" status) and treat **consent (Aviso de privacidad) as a
  first-class step** before collecting sensitive data.
- Final step = review screen grouped by section with "Editar" links → single green
  "Enviar respuestas". Submit success = full-screen confirmation + reference number, not a toast.

### Accessibility (`resources/07-accessibility.md`) — WCAG 2.2 AA is the floor
- Contrast: body ≥4.5:1, large ≥3:1, UI/focus ≥3:1. Focus always visible (never bare `outline:none`).
- Native elements first; one `<h1>`; programmatic labels; `aria-describedby` for help/errors.
- Honor `prefers-reduced-motion` (tokens already zero durations). Support 200% zoom / 320px reflow.
- Bilingual-ready: ES-MX primary, allow ~20–30% text expansion; dates dd/mm/aaaa; phone +52; MXN.
- Run the per-screen QA checklist in the resource before calling a screen done.

## Resource map

| File | Purpose |
|---|---|
| `resources/tokens.css` | **Single source of truth** — drop-in CSS custom properties. Start here. |
| `resources/tokens.json` | Same tokens as JSON (Style Dictionary / JS / Figma import). |
| `resources/tailwind.config.js` | Tailwind theme mapped to the tokens. |
| `resources/01-foundations.md` | Brand, mission, design principles, voice & tone. |
| `resources/02-color.md` | Color roles, scales, verified contrast pairs. |
| `resources/03-typography.md` | Type scale, font stack, usage rules. |
| `resources/04-spacing-layout.md` | Spacing scale, grid, breakpoints, radius, elevation. |
| `resources/05-components.md` | Buttons, cards, inputs, nav, badges, all states. |
| `resources/06-forms-and-questionnaires.md` | Form & dynamic-questionnaire UX patterns. |
| `resources/07-accessibility.md` | WCAG 2.2 AA targets, clinical-data UX, bilingual notes. |
| `resources/preview.html` | All patterns rendered with the real tokens. |
