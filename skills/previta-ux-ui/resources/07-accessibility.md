# 07 · Accessibility & Inclusive UX

**Target: WCAG 2.2 Level AA across all Previta apps.** For a health company handling clinical
data and serving a broad public, accessibility is both ethical and a trust differentiator.

## Hard requirements
- **Contrast:** body text ≥ 4.5:1, large text (≥18.66px bold / 24px) ≥ 3:1, UI components &
  focus indicators ≥ 3:1. See verified pairs in `02-color.md`. Brand green is decoration-only.
- **Never color alone.** Status, errors, required fields, chart series → always pair with text,
  icon, or pattern.
- **Focus visible:** every interactive element shows `--shadow-focus` (or a 2px `--color-primary`
  outline, offset 2px). Never `outline:none` without a replacement.
- **Keyboard:** full operation without a mouse; logical tab order matching visual order; no traps
  (modals trap *intentionally* and release on close).
- **Targets:** 44×44px minimum; spacing between adjacent targets ≥ 8px.
- **Text:** 16px min body; supports 200% zoom and reflow at 320px width without horizontal scroll.
- **Motion:** honor `prefers-reduced-motion` (tokens already zero-out durations).

## Semantics & screen readers
- Native elements first (`<button>`, `<label>`, `<fieldset>/<legend>`, `<nav>`, `<main>`).
- One `<h1>` per page; don't skip heading levels.
- Form fields: programmatic `<label for>`; helper/error via `aria-describedby`;
  `aria-invalid` on error; required via `required`/`aria-required` **and** visible text.
- Error summary at submit: `role="alert"`, focus moved to it, each error links to its field.
- Dynamic question reveals: announce via `aria-live="polite"` or move focus to the new content.
- Loading/submitting: `aria-busy`; toasts/results in `aria-live` regions.
- Images: meaningful `alt`; decorative images `alt=""`.

## Clinical-data-specific UX
- **Plain language + reading level.** Aim ~8th-grade Spanish; define medical terms inline.
- **Privacy in context:** explain *why* each sensitive field is needed; link the Aviso de
  privacidad next to the consent checkbox (Previta is ISO 27001 — make data handling legible).
- **No surprise data loss:** autosave + "Guardado" status on long forms.
- **Calm error/result framing** (see voice guide in `01`). Avoid alarmist all-caps.
- **Session timeouts:** warn before logout, preserve draft, allow extend.

## Bilingual / localization
- ES-MX is primary; structure copy for EN fallback. Don't bake text into images.
- Date format dd/mm/aaaa; 24h or clear am/pm; phone +52; currency MXN.
- Allow text expansion (Spanish runs ~20–30% longer than English) — don't fix button widths to
  English labels.

## QA checklist (per screen)
- [ ] Keyboard-only pass: reach & operate everything, visible focus throughout.
- [ ] Screen reader pass (VoiceOver/NVDA): labels, errors, dynamic reveals announced.
- [ ] Contrast audit on all text & UI (axe / Lighthouse).
- [ ] 200% zoom + 320px reflow: no clipping or horizontal scroll.
- [ ] Reduced-motion: no essential info conveyed by motion only.
- [ ] Forms: every field labeled; errors linked; required communicated non-visually.
- [ ] Color-blind check: meaning survives grayscale.
