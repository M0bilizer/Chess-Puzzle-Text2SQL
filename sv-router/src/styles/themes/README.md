# Themes

One file per theme. Each file defines a single `[data-theme="<name>"]` block with the
semantic CSS custom properties below; `app.css` imports all of them. The active theme
is picked via `data-theme` on `<html>`, light/dark via `data-mode`.

| File                       | Theme                 |
| -------------------------- | --------------------- |
| `pine-light.css`           | Pine (light, default) |
| `pine-dark.css`            | Pine (dark)           |
| `catppuccin-latte.css`     | Catppuccin Latte      |
| `catppuccin-frappe.css`    | Catppuccin Frappé     |
| `catppuccin-macchiato.css` | Catppuccin Macchiato  |
| `catppuccin-mocha.css`     | Catppuccin Mocha      |

## How to implement a new theme

Create `<name>.css` with a `[data-theme="<name>"]` block, fill in every token below,
add an `@import` in `app.css`, and register the theme name in the theme picker.
Light themes pair with `data-mode="light"`, dark themes with `data-mode="dark"`.

## Token reference

Each token has a base value and usually a `-foreground` (text/icon color used on top
of it). Foregrounds should be the lightest shade of the same hue in light themes and
the darkest shade in dark themes.

- **background** — page background
- **foreground** — default text color
- **card** — panel/card background; **card-foreground** — text on cards
- **popover** — dropdown/dialog background; **popover-foreground** — text on popovers
- **primary** — main color: buttons, links, headings, current/selected item; **primary-foreground** — text on primary
- **secondary** — secondary accent; **secondary-foreground** — text on secondary. Secondary is a contrasting color to primary.
- **tertiary** — tertiary accent; **tertiary-foreground** — text on tertiary. Tertiary is a neutral-warm/neutral tone between primary and secondary. Usually used for "finished/done" state (i.e., the tertiary state)
- **muted** — subdued background; **muted-foreground** — secondary/subdued text
- **accent** — hover highlight; **accent-foreground** — text on hover. Used as hover state
- **border** — outlines, dividers
- **input** — form field borders
- **ring** — focus ring; usually same hue as primary
- **destructive** — errors/danger; **destructive-foreground** — text on destructive. Should read as red
- **success** — positive states. **success-foreground** — text on success. Should read as green
- **warning** — caution states. **warning-foreground** — text on warning. Should read as yellow/amber
- **info** — informational states. **info-foreground** — text on info. Should read as a warm color (orange), distinct from destructive red

## Conventions

- Light themes: backgrounds are light, foreground dark
- Dark themes: backgrounds are dark, foreground light
- Keep hue families consistent within a theme so states read correctly
  (red = danger, green = success, yellow = warning, blue = info).
