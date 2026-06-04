# 01 · Foundations — Brand, Principles, Voice

## Who Previta is
A Mexican preventive-health company (22+ years) serving **businesses**: telemedicine, a
national medical network, corporate health funds ("Fondo de Salud"), check-ups, and a
**real-time population-health platform**. ISO 27001 certified. Headquartered in Roma Sur, CDMX.

> Mission signal from the site: *"Administramos la salud de tu empresa — atención accesible,
> oportuna y continua."*

This positions every interface between two poles: **clinical seriousness** (we hold people's
health data) and **approachable prevention** (we want people to engage, not fear). The design
language must hold both.

## Brand personality
| Trait | Means in UI |
|---|---|
| **Trustworthy** | Calm navy, generous whitespace, no dark patterns, visible privacy cues |
| **Preventive / vital** | Green accents, forward motion, "next best action" framing |
| **Accessible** | Plain language, large touch targets, AA+ contrast, bilingual-ready |
| **Professional, not clinical-cold** | Rounded corners, soft tints, human photography |
| **Continuous** | Progress indicators, status, "always-on" dashboards |

## Design principles (use these to settle arguments)
1. **Clarity over cleverness.** A user filling a health questionnaire is often stressed or
   unwell. Reduce cognitive load: one idea per screen, obvious next step.
2. **Trust is visible.** Show why data is asked, who sees it, and the privacy notice — inline,
   not buried. Previta's ISO 27001 posture should be *felt* in the UI.
3. **Prevention is a path, not a wall.** Guide forward. Always show progress and a clear CTA.
4. **Accessible by default.** AA is the floor, not the goal. Min 16px body, 44px touch targets,
   never color-only meaning.
5. **Calm, then green.** Navy and neutrals carry structure; green and blue are *earned*
   highlights for action and success — don't flood the screen with accent.
6. **One source of truth.** Every value comes from `tokens.css`. No orphan hex codes.

## Voice & tone (ES-MX primary)
- **Default to "usted"** for patient/member-facing health flows (respectful, trustworthy).
  Informal "tú" is acceptable for internal HR/admin tools — be consistent per product.
- **Plain-language medical terms.** Pair clinical terms with everyday wording:
  *"Hipertensión (presión alta)"*.
- **Reassuring, never alarming.** "Detectamos un valor que conviene revisar con su médico,"
  not "RESULTADO ANORMAL."
- **Active, short, specific.** "Agende su check-up" > "Los check-ups pueden ser agendados."
- **Error messages help, don't blame.** Say what happened + how to fix:
  *"No pudimos guardar sus respuestas. Revise su conexión e intente de nuevo."*

## Co-branding / logo notes
- Wordmark "PREVITA" is navy with a **green accent** (geometric/Futura-like). Preserve clear
  space ≈ the cap-height around it; never recolor the green to blue or vice versa.
- On navy or photo backgrounds use the white/knockout wordmark.
- Minimum legible width ≈ 96px. Don't stretch, rotate, or add shadows to the logo.
