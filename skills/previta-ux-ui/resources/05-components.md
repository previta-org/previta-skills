# 05 · Component Library Spec

Each component lists: **anatomy → variants → sizes → states**. Build all states; missing
hover/focus/disabled/loading/error states are the #1 source of inconsistent UIs.

Universal state checklist for every interactive component:
`default · hover · focus-visible · active · disabled · loading · error/invalid · selected`

---

## Button
**Anatomy:** `[icon?] label [icon?]`, pill radius `--radius-2xl`, height 44px, padding `0 24px`,
font 16px/600.

| Variant | Fill | Text | Use |
|---|---|---|---|
| **Primary** | `--color-primary` (blue-500) | white | The single main action per view |
| **Primary-hover** | blue-600 | white | hover |
| **Secondary** | white, 1px `--color-primary` border | blue-600 | Alternate action |
| **Tertiary / ghost** | transparent | blue-600 | Low-emphasis, in-card |
| **Success** | green-700 fill | white | "Enviar respuestas", confirm health action |
| **Danger** | `--color-danger` | white | Destructive (rare; confirm first) |
| **WhatsApp** | `#25D366` | white | Contact channel (the site features it) |

Sizes: `sm` 36px / `md` 44px (default) / `lg` 52px.
States: hover = darken one step; focus-visible = `--shadow-focus` ring; disabled = `--gray-200`
fill + `--gray-400` text, no shadow, `cursor:not-allowed`; loading = spinner + keep width, label
to "Enviando…", set `aria-busy`.

> Accessibility: white label on blue-500 must be **≥16px semibold**. For smaller text use blue-600.

---

## Card
Surface `--color-surface`, radius `--radius-lg`, padding `--space-6`, `--shadow-sm`,
optional 1px `--color-border`. Hover (if clickable): lift to `--shadow-md` + translateY(-2px).

**Benefit/feature card** (mirrors the homepage): top icon in a tinted circle
(`--blue-50`/`--green-50`/`--gray-200`), navy title, slate body, optional green-check bullet list.

---

## Form input (text / email / number / date)
**Anatomy:** label (above, 14px/600 navy) · input · helper text (13px slate) · error text.
- Height 44px, padding `--space-3 --space-4`, radius `--radius-lg`, 1px `--color-border`,
  bg white, text 16px (16px prevents iOS zoom).
- **Focus:** border `--color-primary` + `--shadow-focus`.
- **Error:** border `--color-danger`, error text below with an icon, `aria-invalid="true"`,
  `aria-describedby` → error id.
- **Disabled/readonly:** `--gray-100` bg, `--gray-500` text.
- Required marked with `*` **and** the word "(obligatorio)" for screen readers — color/asterisk
  alone is not enough.
- Placeholder is *not* a label; always render a persistent label.

## Select / Dropdown
Native `<select>` styled to match input, custom listbox only when needed (then full keyboard
support + `aria-expanded`). 44px rows.

## Checkbox & Radio
20px control, 44px hit area, label clickable. Selected = `--color-primary` fill + white check.
Group with `<fieldset><legend>`. For single-choice use radios; multi-choice use checkboxes —
never style one as the other.

## Toggle / Switch
For settings only (on/off), not for required questionnaire answers (use radios there).

---

## Navigation (top bar)
Navy or white bar, logo left, links center/right, "Iniciar sesión" + cart/account right
(matches site). Active link: blue-600 text + 2px underline. Collapses to a hamburger below `md`;
the mobile menu is full-screen, 44px rows, with the privacy/login actions pinned.

## Badge / Chip / Tag
Radius `--radius-md`, 12–13px/500, tinted bg + matching dark text:
- Success "Completado" → `--green-50` bg / `--green-800` text.
- Pending → `--warning-bg` / `--warning`.
- Info → `--blue-50` / `--blue-800`.
- Never color-only — include a word and/or icon.

## Alert / Banner
Left 4px accent border + tinted bg + icon + title + body. Variants: info / success / warning /
danger using the semantic bg+fg pairs. Use for "Resultados listos", "Aviso de privacidad", errors.

## Progress
- **Stepper** for multi-step questionnaires (see `06`): numbered, completed=green check,
  current=blue, upcoming=gray.
- **Linear bar** for % complete, with text "Paso 3 de 8" (never percentage-only).

## Modal / Dialog
Centered, max-width 560px, `--shadow-lg`, scrim `rgba(0,0,0,0.5)`. Trap focus, `Esc` closes,
return focus to trigger. Use for confirmations and the consent/privacy notice.

## Table / Data (dashboards)
Sticky header navy text on `--gray-50`, zebra rows `--gray-50`, tabular-nums for values,
right-align numbers. Status via badges. Row height 44–52px.

## Toast
Bottom-center/right, auto-dismiss 5s (success) / persistent (error), `aria-live="polite"`
(or `assertive` for errors). Never put critical confirmation only in a toast.
