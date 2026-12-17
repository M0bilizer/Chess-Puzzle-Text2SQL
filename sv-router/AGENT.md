# AGENT Instructions — sv-router

This file defines conventions for AI agents working on the sv-router app.

## File organization

All files must be named in **kebab-case**. See [docs/file-organization.md](docs/file-organization.md) for the full rules, including the sv-router `+` route-file exception, directory layout, and import conventions.

## Tooling

- **Formatter/Linter:** `dprint` + `oxlint` (not prettier/eslint). Run `npm run format` and `npm run lint`.
- **Typecheck:** `npm run check` (svelte-check only, no separate tsc step).
- **Forms:** Use [formisch](https://formisch.dev/svelte/) with [valibot](https://valibot.dev/) schemas. Do not introduce superforms.
- **UI components:** shadcn-svelte components live in `src/components/ui/`. Use them instead of rolling custom form controls.

## Git

- Work on feature branches (`feat/...`, `fix/...`, `refactor/...`).
- Commit messages: conventional commits (`feat:`, `fix:`, `refactor:`, `chore:`).
