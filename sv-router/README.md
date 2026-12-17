# sv-router | Code-Based Template

Client-side SPA built with Svelte 5 and sv-router.

## Libraries

- **Svelte 5** — UI framework (runes mode)
- **sv-router** — router alternative to Sveltekit, using code-based organization
- **formisch + valibot** — form handling and validation
- **shadcn-svelte / bits-ui** — UI component library
- **@better-fetch/fetch** — typed API client with schema validation
- **@tanstack/svelte-query** — server state / data fetching
- **tailwindcss 4** — styling
- **chess.js** — chess logic
- **runed** — Svelte utilities (PersistedState, ...)
- **svelte5-chessground** — Chessboard rendering

## Tooling

- **dprint** — formatter
- **oxlint** — linter
- **svelte-check** — typecheck
- **vitest** — unit tests (browser mode via playwright)
- **playwright** — e2e tests

## Commands

```
npm run dev         # start dev server
npm run build       # production build
npm run check       # svelte-check
npm run lint        # oxlint + dprint check + class sorter
npm run format      # dprint fmt + sort classes
npm run test:unit   # vitest
npm run test:e2e    # playwright
```

Check the [sv-router documentation](https://sv-router.vercel.app/guide/code-based/route-definition).
