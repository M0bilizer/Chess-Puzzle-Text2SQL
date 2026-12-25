# Themes

One file per theme. Each file defines a single `[data-theme="<name>"]` block with the
shadcn-style semantic tokens; `app.css` imports all of them. The active palette is
picked via `data-theme` on `<html>`, light/dark via `data-mode`.

| File | Theme | Source palette |
|---|---|---|
| `pine-light.css` | Pine light (default) | Skeleton v5 `pine` theme |
| `pine-dark.css` | Pine dark | Skeleton v5 `pine` theme |
| `catppuccin-latte.css` | Catppuccin Latte | https://catppuccin.com/palette |
| `catppuccin-frappe.css` | Catppuccin Frappé | https://catppuccin.com/palette |
| `catppuccin-macchiato.css` | Catppuccin Macchiato | https://catppuccin.com/palette |
| `catppuccin-mocha.css` | Catppuccin Mocha | https://catppuccin.com/palette |

## Token meanings

| Token | Purpose | Skeleton mapping |
|---|---|---|
| `background` / `foreground` | page bg / base text | surface-50/950 (light/dark inverted) |
| `card`, `popover` (+ `-foreground`) | panels, dialogs | surface-100 (light) / surface-900 (dark) |
| `primary` (+ `-foreground`) | main actions, headings, current item | primary-500; fg = primary-50 (light) / primary-950 (dark) |
| `secondary` (+ `-foreground`) | accent, latest-move border | secondary-500; fg = secondary-50/950 |
| `tertiary` (+ `-foreground`) | finished states | tertiary-500; fg = tertiary-50/950 |
| `muted` (+ `-foreground`) | subdued bg / secondary text | surface-100 (light) / surface-800 (dark) |
| `accent` (+ `-foreground`) | hover highlight | primary +5pp lightness (light) / primary-950+5pp (dark); pine: surface-200/800 |
| `border`, `input` | outlines, field borders | surface-200 (light) / surface-800 (dark) |
| `destructive` (+ `-foreground`) | errors | error-500; fg = error-50/950 |
| `success` (+ `-foreground`) | solved/correct states | success-500; fg = success-50/950 |
| `warning` (+ `-foreground`) | warnings | warning-500; fg = warning-50/950 (pine), catppuccin yellow |
| `info` (+ `-foreground`) | informational | sky blue (pine), catppuccin blue |
| `ring` | focus ring | primary (pine), blue (catppuccin) |

## Per-theme color values

### Pine light (`pine-light.css`) — skeleton pine scale
background `#d8dbd4` · foreground `#1d2218` · card `#c3c8ba` · primary `#a0814d` · secondary `#e78dc6` · tertiary `#878678` · accent `#ffeeda` · destructive `#de715e` · success `#005f54` · warning `#f3b149` · info `#0284c7` · border/input `#acb6a1`

### Pine dark (`pine-dark.css`) — skeleton pine scale
background `#1d2218` · foreground `#d8dbd4` · card `#2c3424` · primary `#a0814d` · secondary `#421430` · tertiary `#878678` · accent `#5c4e27` · destructive `#de715e` · success `#005f54` · warning `#f3b149` · info `#38bdf8` · border/input `#3d4635`

### Catppuccin
primary = mauve, secondary = pink, tertiary = peach, destructive = red, success = green, warning = yellow, info/ring = blue; surfaces = base/surface0/surface1/overlay per variant. See each file for exact hex.
