# 06 · Forms & Dynamic Questionnaires (core for this repo)

This repo is `dynamic_questionaries` — so this is the most important pattern doc. Health
questionnaires (intake, symptom triage, risk assessment, check-up scheduling) carry extra
weight: users may be anxious or unwell, answers are clinical data, and abandonment is costly.

## Golden rules
1. **One thought per screen** for long/clinical flows. Prefer a **step wizard** over a giant
   scroll when there are conditional branches or >7 questions.
2. **Always show progress.** "Paso 3 de 8" + a stepper. Tell users how much is left up front.
3. **Single column, 720px max** (`--container-form`). Labels above fields. Never side-by-side
   labels for clinical forms.
4. **Persistent labels, plain language.** Pair medical terms with everyday wording.
5. **Validate kindly and at the right time:** validate on blur / on next, not on every keypress;
   show success inline; keep the user's answers if something fails.
6. **Autosave drafts.** Health forms are long; never lose answers on refresh/timeout. Show
   "Guardado" status. (ISO 27001 posture: state where the draft is stored + retention.)
7. **Consent is a first-class step.** Surface the *Aviso de privacidad* and an explicit consent
   checkbox before collecting sensitive data — not a tiny footer link.

## Question types (canonical set)
| Type | Control | Notes |
|---|---|---|
| Single choice | Radio group / segmented | ≤5 options visible; >5 → dropdown |
| Multi choice | Checkbox group | "Seleccione todas las que apliquen" |
| Yes/No | Two large radio cards | Common in symptom screening |
| Scale (0–10 / pain) | Segmented or slider **with numeric label** | Never slider-only |
| Short text | Input | |
| Long text | Textarea, auto-grow | Symptoms description |
| Number / measurement | Number input + **unit suffix** (kg, mmHg, mg/dL) | tabular-nums |
| Date / DOB | Native date picker | clear ES-MX format dd/mm/aaaa |
| Likert / frequency | Radio matrix on desktop → stacked cards on mobile | matrices break on phones |
| File / photo | Upload (lab result, INE) | show accepted types + size, privacy note |

## Conditional / branching logic (the "dynamic" part)
- **Reveal, don't disable.** When an answer triggers follow-ups, *insert* them right below with
  a short animation; don't show greyed locked fields.
- **Skip cleanly.** Skipped branches must not block validation or count against progress — the
  stepper "total" should reflect the *active* path, not the theoretical max.
- **Preserve answers on back-navigation.** Going back must show prior answers; changing an
  earlier answer that prunes a branch should warn before discarding dependent answers.
- **Announce inserted questions** to screen readers (`aria-live="polite"` region or move focus
  to the new question).
- Keep a clear data model: each question has `id`, `type`, `label`, `helpText`, `required`,
  `visibleWhen` (rule), `validation`. UI is a pure render of that schema.

## Validation & errors
- Required: mark with `*` + "(obligatorio)"; block "Siguiente" with a summary at top listing
  each error as a link to the field (`role="alert"`).
- Inline error below the field, danger color **+ icon + text** (never color alone).
- Range checks on measurements (e.g. implausible BP) → soft warning, allow override with confirm.
- Never clear a field on error.

## Progress & navigation
- Sticky footer on mobile with **Atrás / Siguiente**; primary (Siguiente) is the blue button.
- Disable "Siguiente" only with a visible reason, or better: allow click and show errors.
- Final step = review screen: summarize answers grouped by section with "Editar" links, then a
  single **green** "Enviar respuestas" confirm.

## Empty / loading / success states
- Loading questions: skeleton rows, not a blank screen.
- Submit success: full-screen confirmation with what happens next ("Un especialista revisará sus
  respuestas y le contactará…") + reference number — not just a toast.
- Save failure: keep answers, offer retry, show support/WhatsApp contact.

## Reference field anatomy (HTML)
```html
<div class="field">
  <label for="bp" class="field__label">
    Presión arterial (mmHg) <span class="req" aria-hidden="true">*</span>
    <span class="sr-only">(obligatorio)</span>
  </label>
  <p id="bp-help" class="field__help">Ejemplo: 120/80</p>
  <input id="bp" name="bp" inputmode="numeric" aria-describedby="bp-help bp-err"
         aria-required="true" class="input" />
  <p id="bp-err" class="field__error" role="alert" hidden>
    <svg aria-hidden="true">…</svg> Ingrese un valor válido.
  </p>
</div>
```

See `preview.html` for these patterns rendered with the real tokens.
