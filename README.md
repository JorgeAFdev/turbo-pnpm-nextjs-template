# turbo-pnpm-nextjs-template

A monorepo template with Turborepo, pnpm, Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4.

## Stack

- **Package manager**: pnpm 11
- **Monorepo**: Turborepo
- **Framework**: Next.js 16.x (App Router)
- **UI**: React 19 + Tailwind CSS 4
- **Language**: TypeScript 5
- **Linting**: ESLint 9 (shared config via workspace package)
- **Formatting**: Prettier 3

## Structure

```
apps/
  web-landing/    # Public-facing site (Next.js 16, React 19)
  web-shop/       # E-commerce / secondary app (Next.js 16, React 19)
  studio/         # Sanity CMS studio (planned)
packages/
  config/eslint/  # Shared ESLint config
  cms/            # Shared Sanity CMS integration (planned)
  ui/             # Shared UI components (planned)
  utils/          # Shared utilities (planned)
```

## Getting started

```bash
# Install dependencies
pnpm install

# Run all dev servers
pnpm dev

# Build all apps
pnpm build
```

Per-app commands (run inside `apps/web-landing` or `apps/web-shop`):

```bash
pnpm dev        # Next.js dev server on localhost:3000
pnpm build      # Production build
pnpm lint       # ESLint
pnpm format     # Prettier --write .
```

## Using as a template

1. Clone or use "Use this template" on GitHub
2. Rename the apps in `apps/` to match your project
3. Update `name` fields in each `package.json`
4. Run `pnpm install`

## Notes

- pnpm is required — the lockfile and workspace protocol (`workspace:*`) are pnpm-specific
- Turbo caches build/lint output; clear with `pnpm dlx turbo daemon stop` if stale
- Tailwind CSS 4 uses the new PostCSS plugin (`@tailwindcss/postcss`) — config differs from v3
