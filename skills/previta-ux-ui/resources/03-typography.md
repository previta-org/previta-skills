# 03 · Typography

## Font stack
The live site uses Helvetica/Arial for text and a Futura-like geometric for the wordmark. For
web apps we recommend a modern, free, highly legible equivalent that ships great Latin + Spanish
glyph coverage:

| Role | Token | Recommended | Fallback rationale |
|---|---|---|---|
| Body / UI | `--font-sans` | **Inter** | Neutral, screen-optimized, matches Helvetica feel, excellent ES diacritics |
| Display / brand | `--font-display` | **Futura PT** (licensed) or **Poppins** (free) | Geometric, echoes the wordmark |
| Numeric / code | `--font-mono` | JetBrains Mono | Tabular figures for lab values, IDs |

> If you can't license Futura PT, **Poppins** is the free stand-in for hero/display only — keep
> body in Inter. Don't set long paragraphs in a geometric display face.

Enable tabular figures for any health metrics / tables: `font-variant-numeric: tabular-nums;`

## Type scale
| Token | Size | Line-height | Weight | Use |
|---|---|---|---|---|
| `--text-5xl` 48px | hero | `--leading-tight` 1.2 | 700 | Landing hero (matches site) |
| `--text-4xl` 36px | h1 | 1.2 | 700 | Page title |
| `--text-3xl` 30px | h2 | 1.25 | 600 | Section |
| `--text-2xl` 24px | h3 | 1.3 | 600 | Subsection / card title |
| `--text-xl` 20px | h4 | 1.35 | 600 | Question group / form section |
| `--text-lg` 18px | lead | 1.5 | 400 | Intro paragraph, question text |
| `--text-base` 16px | body | 1.55 | 400 | **Default** — never go below for body |
| `--text-sm` 14px | small | 1.5 | 400 | Helper text, captions, table cells |
| `--text-xs` 12px | micro | 1.4 | 500 | Labels, legal, badges (use sparingly) |

## Rules
- **16px minimum** for any reading text. Health audiences skew broad in age/literacy.
- **Headings in navy** (`--color-text-strong`), **body in slate** (`--color-text`).
- **Line length** 60–75 characters for paragraphs; questionnaires cap at `--container-form` (720px).
- **Weights:** body 400, emphasis 600, headings 600–700. Avoid 300 (light) for anything small —
  it fails legibility on low-end screens.
- **Don't** rely on italics for meaning in Spanish medical copy; use weight or color chips.
- **Letter-spacing:** slight negative on display (`-0.01em`); none on body.

## Responsive type
Scale the top end down on mobile to avoid overflow:
```css
h1 { font-size: clamp(1.75rem, 5vw, 2.25rem); }       /* 28 → 36 */
.hero { font-size: clamp(2rem, 7vw, 3rem); }          /* 32 → 48 */
```
Body stays 16px across breakpoints (optionally 17–18px on large screens for comfort).
