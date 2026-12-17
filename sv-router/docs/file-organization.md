# File Organization

## Naming: kebab-case everywhere

All files and folders use **kebab-case** — lowercase words separated by hyphens. This includes Svelte components.

```
search-form.svelte
puzzle-layout.svelte
current-collection.svelte.ts
board-store.svelte.ts
```

Imports use PascalCase for Svelte components (language convention), but the file on disk is kebab-case:

```ts
import SearchForm from '@/features/puzzle/components/search-form.svelte';
```

### sv-router pages use the `+` prefix

Route page components are prefixed with `+`. The name after `+` is also kebab-case:

```
+home.svelte
+puzzle.svelte
+settings.svelte
+about.svelte
+not-found.svelte
```

## Feature-based organization

Code lives under `src/features/<feature>/`. Within a feature:

```
features/puzzle/
├── +home.svelte              # page (sv-router + prefix, at feature root)
├── +puzzle.svelte            # page
├── puzzle.api.ts             # API calls — suffix .api.ts
├── use-search-puzzles.ts     # data queries — prefix use-, suffix .ts
├── use-puzzle.ts              # composables / hooks
├── puzzle-layout.svelte      # layout component
├── routes.ts                 # sv-router route definitions
├── components/               # feature-specific components (own folder)
│   ├── chessboard.svelte
│   └── search-form.svelte
├── core/                     # store/logic for complex features
│   ├── board.ts
│   ├── puzzle-game.ts
│   └── types.ts
└── puzzle.schema.ts          # valibot schemas
```

Rules:

1. **Pages** (`+xxx.svelte`) sit at the **feature root** — not in a `pages/` subfolder.
2. **API files** use the `.api.ts` suffix: `puzzle.api.ts`. They define the request, response, and better-fetch schema for an endpoint. The shared client (`common/api/client.ts`) imports these to make typed API calls.
3. **Query files** use the `use-` prefix: `use-search-puzzles.ts`, `use-puzzle.ts`. They define TanStack Query options (query keys, fetchers) and are imported by components to read server state.
4. **Components** go in `components/` — one component per file, kebab-case.
5. **Complex features** get a `core/` folder for store and domain logic. Simple features can keep stores at the root or in `core/`.
6. **Layouts** (`xxx-layout.svelte`) sit at the feature root.

## Shared code goes to `common/`

```
src/common/
├── components/     # generic UI: appbar, header, spinner, error-alert, ...
├── api/            # shared API client
├── types/          # shared types
└── utils.ts
```

## Top-level `src/`

```
src/
├── components/ui/    # shadcn-svelte generated components (do not hand-edit)
├── common/           # shared across features
├── features/         # feature modules
├── lib/              # utilities (cn, utils.ts)
├── router.ts         # root router — imports all feature routes
└── main.ts           # entry point
```

## Renaming checklist

When renaming a file to kebab-case:

1. `git mv old-name.svelte new-name.svelte`
2. Update all imports referencing the old path.
3. Run `npm run check` and `npm run lint` to catch missed references.
