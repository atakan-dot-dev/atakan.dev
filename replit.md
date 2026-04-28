# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Portfolio (`artifacts/portfolio`)
- **Framework**: Next.js 15 (App Router), static export (`output: 'export'`)
- **Styling**: Tailwind CSS v4 with `@tailwindcss/postcss`
- **Animations**: Framer Motion
- **Fonts**: Space Grotesk (sans), JetBrains Mono (mono) via next/font/google
- **GitHub data**: Fetched at build time in `src/app/page.tsx` (server component)
- **Static output**: `artifacts/portfolio/out/` (for GitHub Pages)
- **Dev**: `pnpm --filter @workspace/portfolio run dev`
- **Build**: `pnpm --filter @workspace/portfolio run build`

**Deploying to GitHub Pages:**
- Run `pnpm --filter @workspace/portfolio run deploy` to build and push to the `gh-pages` branch
- `CNAME` (`atakan.dev`) and `.nojekyll` are in `public/` and included in every build automatically
- Full one-time setup guide: `DEPLOYMENT.md` at the repo root

**User-configurable values:**
- GitHub username: `artifacts/portfolio/src/lib/github.ts` → `GITHUB_USERNAME`
- LinkedIn URL: `artifacts/portfolio/src/components/Navbar.tsx` and `Footer.tsx` → `href`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
