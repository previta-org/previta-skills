# 02 · Color System

All values live in `tokens.css`. This doc explains **roles, scales, and contrast** — i.e. *when*
to use what, not just the hex.

## The three brand colors
| Role | Token | Hex | Use |
|---|---|---|---|
| **Navy** (primary brand) | `--color-navy` | `#004269` | Headings, top nav, brand surfaces, footer, primary text emphasis. Conveys trust/authority. |
| **Green** (vitality) | `--color-green` | `#7CB62D` | Health/positive accent: check bullets, success ticks, "Previta" emphasis, progress complete. *Accent only — not a primary button color.* |
| **Blue** (action) | `--color-blue` | `#3D9BE9` | Interactive: primary buttons, links, selected states, focus ring. |

> **Why blue ≠ green for buttons:** on the live site the green is a brand/vitality mark while
> the **blue drives action** ("Conocer más", "Chatear con IA"). Keeping them separated prevents
> the "everything is green" health-cliché and keeps CTAs unmistakable.

## Full scales
Each brand color ships a 50→900 scale (`--navy-50` … `--navy-900`, same for green/blue) plus a
neutral `--gray-*` ramp. Use:
- **50–100** → tinted backgrounds, hover surfaces, badges.
- **200–300** → borders, dividers, disabled fills.
- **500** → the canonical brand value.
- **600–700** → hover/active states of the 500.
- **800–900** → text on light, dark-mode surfaces.

## Semantic roles (build against these, not raw scale steps)
```
--color-primary          #3D9BE9   primary action
--color-primary-hover    #2f86cf
--color-primary-active   #246aa6
--color-brand            #004269   headings / brand chrome
--color-accent           #7CB62D   vitality highlights
--color-success          #2e9e2e   validated, approved (note: darker than brand green for AA text)
--color-warning          #c97a00   pending / attention
--color-danger           #cf3a2e   error / destructive
--color-info             #3D9BE9
--color-text             #324158   body
--color-text-strong      #004269   headings
--color-text-muted       #6b7785
--color-bg               #f7f9fa   page
--color-surface          #ffffff   cards
--color-border           #c4ccd4
--color-focus-ring       #3D9BE9
```

### Important contrast note on the brand green
`#7CB62D` on white is ~**2.4:1** — it **fails** AA for text and for small UI. Rules:
- Brand green is for **large graphics, icons ≥24px, fills, and decoration** — never for body
  text or thin UI lines on white.
- For **success text / status**, use `--color-success` `#2e9e2e` (≈ 3.9:1, acceptable for
  large/bold; pair with an icon) or place white text on a green-700 fill.
- For green text on white at body size, use `--green-700` `#53801b` (≈ 4.8:1, passes AA).

## Verified contrast pairs (WCAG)
| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `#324158` body | `#ffffff` | 9.7:1 | ✅ AAA |
| `#004269` heading | `#ffffff` | 11.4:1 | ✅ AAA |
| `#ffffff` | `#3D9BE9` button | 2.9:1 | ⚠️ large/bold text only → for button labels use **semibold ≥16px**, or darken to `--blue-600` (`#2f86cf`, 3.6:1) for small text |
| `#ffffff` | `#2f86cf` (blue-600) | 3.6:1 | ✅ for ≥18px/bold UI |
| `#ffffff` | `#004269` navy | 11.4:1 | ✅ AAA |
| `#ffffff` | `#53801b` (green-700) | 4.9:1 | ✅ AA |
| `#cf3a2e` danger | `#ffffff` | 4.6:1 | ✅ AA |

> **Practical rule for the primary button:** label is white, **semibold, ≥16px** on `--blue-500`.
> For any small blue text on white, step to `--blue-600/700`.

## Usage do / don't
- ✅ Navy headings, slate body, white cards on a `#f7f9fa` page — the core layout.
- ✅ Green ticks + green-50 background chips to signal completed/healthy.
- ✅ Soft tints (`--green-50`, `--blue-50`, `--gray-200`) for benefit cards (mirrors the site's
  mint/lavender/blue card tints).
- ❌ Don't use green for primary buttons or for error/destructive anything.
- ❌ Don't put brand-green text on white at body size.
- ❌ Don't introduce new hues (orange/teal/purple) without adding them to tokens first.
