# AGENTS — sv-router

Client-side SPA built with **Svelte 5** and **sv-router**. Forms use **formisch + valibot** (never superforms). UI components are **shadcn-svelte**.

Read [docs/file-organization.md](docs/file-organization.md) for all file and folder conventions.

## Tooling

- **Format/Lint:** `npm run format` (dprint) and `npm run lint` (oxlint + dprint check + class sorter)
- **Typecheck:** `npm run check` (svelte-check)
- **Tests:** `npm run test:unit` (vitest), `npm run test:e2e` (playwright)

## Git

- Branches: `feat/...`, `fix/...`, `refactor/...`
- Conventional commit messages: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`
