# 04 · Spacing, Layout & Elevation

## Spacing scale (4px base)
`--space-1`=4 … `--space-24`=96. Use multiples of 4 everywhere; it keeps rhythm predictable.

| Use | Token |
|---|---|
| Inline gaps (icon↔label) | `--space-2` (8) |
| Input padding | `--space-3`/`--space-4` |
| Between form fields | `--space-5` (20) |
| Card padding | `--space-6` (24) |
| Between sections | `--space-12`–`--space-16` |
| Page section vertical rhythm | `--space-16`–`--space-24` |

## Containers & grid
- App content max width: `--container-xl` **1200px** (matches site).
- Reading/form max width: `--container-form` **720px** — the sweet spot for questionnaires.
- 12-column grid, gutter `--space-6` (24px), margin `--space-4` (16px) on mobile.

## Breakpoints
| Name | Min width | Notes |
|---|---|---|
| `sm` | 640px | large phone |
| `md` | 768px | tablet — nav collapses below this |
| `lg` | 1024px | laptop |
| `xl` | 1200px | container cap |

Mobile-first. Design the questionnaire single-column first; multi-column is a `lg+` enhancement.

## Radius
| Element | Token |
|---|---|
| Inputs, cards, modals | `--radius-lg` (12) |
| Small chips, tags | `--radius-md` (8) |
| **Primary/pill buttons** | `--radius-2xl` (24) — matches site |
| Avatars, dots | `--radius-full` |

## Elevation (shadows tinted navy, not black)
- `--shadow-xs/sm` → resting cards, inputs.
- `--shadow-md` → raised cards, dropdowns, popovers.
- `--shadow-lg` → modals, dialogs.
- `--shadow-focus` → the focus ring (also `outline` fallback — see accessibility).
Shadows use a navy tint (`rgba(0,66,105,…)`) so elevation feels on-brand, not muddy gray.

## Touch & density
- Minimum interactive target **44×44px** (WCAG 2.2 + mobile health users).
- Default control height 44px (`--space-11`-ish → use 2.75rem); compact tables may use 36px
  for secondary controls only.
- Don't pack dense data UIs below `md`; stack instead.
