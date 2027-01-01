# Themes

One file per theme. Each file defines a single `[data-theme="<name>"]` block; `app.css`
imports all of them and maps every `--*` token to a Tailwind color via `@theme`.
The active theme is picked via `data-theme` on `<html>`, light/dark via `data-mode`.

| File | Theme |
|---|---|
| `pine-light.css` | Pine (light, default) |
| `pine-dark.css` | Pine (dark) |
| `catppuccin-latte.css` | Catppuccin Latte |
| `catppuccin-frappe.css` | Catppuccin Frappé |
| `catppuccin-macchiato.css` | Catppuccin Macchiato |
| `catppuccin-mocha.css` | Catppuccin Mocha |

## Token reference

### Surfaces (neutral axis)
- `background` — page background
- `card` (+ `card-foreground`, `-hover`, `-muted`) — raised surfaces; `popover` reuses card values
- `foreground` — base text color
- `border`, `input` — outlines, field borders
- `ring` — focus ring

Muted/subdued **text** is `foreground` at reduced opacity (`text-foreground/60`) — no separate token.

### Link
- `link` — link text color. Fixed blue/purple family across all themes. Used as text on
  page/card backgrounds, so no `-foreground` variant.

### Accents — each with 4 variants
For `primary`, `secondary`, `tertiary`:
- `<t>` — base fill / accent color
- `<t>-hover` — hover tint (derived: lightness ±6%)
- `<t>-muted` — subdued tint (desaturated ~55%, shifted toward bg) for disabled/low-emphasis fills
- `<t>-foreground` — text/icon on a filled `<t>` (extreme tint of same hue: light in light themes, dark in dark themes)

### State colors — same 4-variant pattern
`info` (blue), `success` (green), `warning` (yellow/amber), `destructive` (red),
each with `-hover`, `-muted`, `-foreground`.

## How to pick colors for a new feature

1. Start from the layer: page `background` → `card` → hover. Never use accents for layers.
2. Ask what the element *is*: action → `primary`, link → `link`, state → `info`/`success`/`warning`/`destructive`, done/tertiary → `tertiary`.
3. Filled accent? content on it uses `<t>-foreground`. On page/card bg? use the base token as text/icon.
4. Hover = `<t>-hover`; disabled = `<t>-muted` + `<t>-foreground/60`.
5. New role and no token fits? Add a token — don't overload an existing one.

## Conventions for theme authors

- Light themes: light surfaces, dark foreground; accent foregrounds = light tint of the hue.
- Dark themes: dark surfaces, light foreground; accent foregrounds = dark shade of the hue.
- Derive `-hover`/`-muted` from the base by lightness/saturation shift; hand-tune when a pure shift looks muddy.
- Keep state hues consistent across themes: red = destructive, green = success, amber = warning, blue = info, blue/purple = link.
