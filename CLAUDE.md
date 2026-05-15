# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Warning: Next.js Version

This project uses **Next.js 16.2.4**, which has breaking changes from earlier versions. APIs, conventions, and file structure differ from older training data. Before writing any Next.js code, read the relevant guide in `node_modules/next/dist/docs/`. Heed deprecation notices.

## Commands

All commands are run from the repo root via Turbo unless working inside a specific app.

### Root (monorepo-wide)

```bash
pnpm dev        # Start all dev servers in parallel
pnpm build      # Build all apps
pnpm lint       # Lint all apps
pnpm format     # Format all code with Prettier
```

### Per-app (inside `apps/web-landing` or `apps/web-shop`)

```bash
pnpm dev        # Next.js dev server on localhost:3000
pnpm build      # Production build
pnpm start      # Start production server
pnpm lint       # ESLint
pnpm format     # Prettier --write .
```

There are no test scripts defined yet.

## Architecture

This is a **pnpm + Turbo monorepo** template.

```
apps/
  web-landing/    # Landing site (Next.js 16, React 19)
  web-shop/       # Shop app (Next.js 16, React 19)
  studio/         # Sanity CMS studio (empty, planned)
packages/
  config/eslint/  # Shared ESLint config (base.js + next.js presets)
  cms/            # Shared Sanity CMS integration (empty, planned)
  ui/             # Shared UI components (empty, planned)
  utils/          # Shared utilities (empty, planned)
```

Both `web-landing` and `web-shop` use the **Next.js App Router** (`src/app/`) with TypeScript, Tailwind CSS 4, and the new React 19 JSX transform. They share the `@repo/eslint` workspace package for consistent linting.

### Key architectural points

- **Turbo task graph**: `build` depends on `^build` (dependencies build first); `dev` is persistent with caching disabled. No `test` task is configured.
- **Planned CMS**: Content is intended to be editable via Sanity (the empty `apps/studio` and `packages/cms` dirs).
- **Path alias**: Both apps configure `@/*` to resolve from `src/` root in `tsconfig.json`.
- **Package manager**: pnpm 11.1.2 with exact version pinning (`.npmrc`: `save-exact=true`).

## Code Style

Prettier config (`.prettierrc`): single quotes, 2-space indent, trailing commas everywhere, semicolons, 80-char line width.

ESLint uses the shared `@repo/eslint` package which extends the Next.js and Prettier configs.
