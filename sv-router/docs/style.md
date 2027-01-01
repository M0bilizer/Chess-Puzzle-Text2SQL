# Style guide

## Color tokens

Themes live in `src/styles/themes/*.css` (one file per theme, documented in its README).
Semantic tokens:

- Surfaces: `background`, `card` (+ `-foreground`, `-hover`, `-muted`), `foreground`, `border`, `input`, `ring`
- `link` — link text color (blue/purple family in every theme)
- Accents `primary` / `secondary` / `tertiary` and states `info` / `success` / `warning` / `destructive`, each with `-hover`, `-muted`, `-foreground`
- Muted text = `foreground` at reduced opacity (`text-foreground/60`)

## Rules of use

- Use the base token for anything on `background`/`card` (links, icons, text accents)
- Use `-foreground` only for content on a filled base-colored surface
- Hover always uses the `-hover` of whatever surface/accent the element sits on:
  - on `bg-card` → `hover:bg-card-hover`
  - on `bg-primary` → `hover:bg-primary-hover` (same for secondary/tertiary/states)
- Disabled/subdued → `<t>-muted` fill + `<t>-foreground/60` text
- Never use a `-foreground` color as a background
- Merge class lists with `cn()` from `@/lib/utils.js` instead of `class={[...]}` arrays
