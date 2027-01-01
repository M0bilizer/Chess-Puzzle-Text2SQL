# shadcn deviations

We use shadcn-svelte components, but our design does not follow shadcn defaults.
Deviations to keep in mind when adding or upgrading shadcn components:

## Color tokens

- No `accent` token. Hover uses the `-hover` variant of the element's own surface/accent:
  `bg-card` → `hover:bg-card-hover`, `bg-primary` → `hover:bg-primary-hover`, etc.
- `muted` is a neutral surface token only; muted text is `text-foreground/60`.
- `link` token (blue/purple family) for links; the button `link` variant was removed —
  use `common/components/link.svelte` for all links.
- Filled accents pair with their `-foreground` (extreme tint of the same hue).
- Never use a `-foreground` color as a background.

## Motion

- No transition/duration classes on hover states — hover feedback is instant
  (we removed shadcn's `transition-all`/`transition-colors` from button and app components).

## Components

- Class lists use `cn()` from `@/lib/utils.js`, not `class={[...]}` arrays.
- Themes live in `src/styles/themes/*.css`, one file per theme (see its README).
  When adding a shadcn component that references a removed token (e.g. `accent`),
  remap it to the tokens above.
