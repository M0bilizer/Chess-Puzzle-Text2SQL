# File Organization

## Naming convention: kebab-case

All files on disk use **kebab-case** — lowercase words separated by hyphens.

```
search-form.svelte
puzzle-layout.svelte
current-collection.svelte.ts
board-store.svelte.ts
```

### Exception: sv-router route files

Files prefixed with `+` are sv-router route components. The `+` prefix is required by the router, but the name after `+` still follows kebab-case:

```
+home.svelte        (not +Home.svelte)
+puzzle.svelte      (not +Puzzle.svelte)
+settings.svelte    (not +Settings.svelte)
+about.svelte       (not +About.svelte)
+not-found.svelte   (not +NotFound.svelte)
```

### Imports use PascalCase

Svelte components are imported with PascalCase regardless of the kebab-case filename:

```ts
import SearchForm from '@/features/puzzle/components/search-form.svelte';
import PuzzleLayout from '@/features/puzzle/puzzle-layout.svelte';
```

## Directory layout

```
src/
├── components/ui/       # shadcn-svelte generated components (do not hand-edit)
├── common/              # shared across features
│   ├── components/      # generic UI components (appbar, header, spinner, ...)
│   ├── api/             # shared API client
│   └── types/           # shared types
├── features/            # feature-based modules
│   └── <feature>/
│       ├── components/    # feature-specific components
│       ├── pages/       # route page components (+home.svelte, +puzzle.svelte)
│       ├── store/       # runed/svelte stores (*.svelte.ts)
│       ├── routes.ts    # sv-router route definitions
│       └── <feature>-layout.svelte
├── lib/                 # utilities (cn, utils.ts)
├── router.ts            # root router (imports all feature routes)
└── main.ts              # app entry point
```

## Rules

1. **New files must be kebab-case.** If you create a file with uppercase letters, rename it before committing.
2. **Route files keep the `+` prefix** — do not rename `+home.svelte` to `home.svelte`; the router requires it.
3. **Component directories:** one component per file, colocated in `components/` under the feature (or `common/components/` for shared ones).
4. **Stores** use the `.svelte.ts` suffix when they contain runes, named kebab-case: `current-collection.svelte.ts`.
5. When renaming a file, update all imports that reference the old path.
