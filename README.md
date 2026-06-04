# Previta Skills

A collection of [agent skills](https://agentskills.io/) for AI coding agents (Claude Code,
Cursor, Codex, Copilot, Gemini, and more), maintained by **Previta**.

Skills are packaged instructions and resources that give your agent Previta's brand, design
system, and engineering conventions automatically — so anything it builds looks and behaves
like a Previta product.

[![skills.sh](https://skills.sh/b/previta-org/previta-skills)](https://skills.sh/previta-org/previta-skills)

## Available skills

### previta-ux-ui

The code-first **Previta design system & UX/UI guidelines** for building and reviewing Previta
web apps — corporate health portals, dynamic health questionnaires, telemedicine dashboards,
and member microsites. Bundles the design tokens (CSS / JSON / Tailwind) as the single source
of truth plus guidance on color, typography, spacing, components, form & dynamic-questionnaire
UX, and WCAG 2.2 AA accessibility for clinical data.

**Use when:**

- "Build a Previta screen / app / component"
- "Apply the Previta design system / brand / styles"
- Building a form or a dynamic, multi-step health questionnaire
- Picking colors, typography, spacing, or components
- "Review this UI against Previta guidelines" / checking accessibility

**Covers:**

- Design tokens — colors, type, spacing, radius, elevation (the contract between design & code)
- Color system — navy (brand) / green (vitality accent) / blue (action), with verified WCAG contrast pairs
- Typography — Inter body, Poppins/Futura display, 16px-minimum readability rules
- Spacing & layout — 4px scale, 720px form width, 44px touch targets, navy-tinted elevation
- Components — every interaction state (default/hover/focus/active/disabled/loading/error/selected)
- Forms & dynamic questionnaires — step wizards, conditional logic, validation, autosave, consent
- Accessibility — WCAG 2.2 AA, clinical-data UX, ES-MX bilingual notes

## Installation

These skills are published in the open [skills.sh](https://skills.sh) ecosystem. Install with
the [`skills`](https://skills.sh/docs/cli) CLI via `npx` — no global install required.

Install everything in this repo:

```bash
npx skills add previta-org/previta-skills
```

The CLI detects your agent(s) (Claude Code, Cursor, Codex, Copilot, Gemini, etc.) and installs
the skills into the right location. Skills are then **used automatically** when a relevant task
is detected — e.g. just ask your agent to "build a Previta questionnaire screen."

> Browse the catalog at [skills.sh/previta-org/previta-skills](https://skills.sh/previta-org/previta-skills).

## Skill structure

Each skill follows the [Agent Skills](https://agentskills.io/) format:

```
skills/<skill-name>/
├── SKILL.md        # Instructions + triggers for the agent (frontmatter: name, description)
├── metadata.json   # Version, organization, abstract, references (optional)
└── resources/      # Supporting docs, tokens, examples the SKILL.md references (optional)
```

## Contributing a new skill

1. Create `skills/<your-skill>/SKILL.md` with `name` and `description` frontmatter — the
   `description` is the trigger text, so make it specific about *when* to use the skill.
2. Put any tokens, references, or examples under `skills/<your-skill>/resources/` and point to
   them from `SKILL.md`.
3. Register the skill in [`skills.sh.json`](./skills.sh.json) under a grouping.
4. Open a PR.

## License

MIT
