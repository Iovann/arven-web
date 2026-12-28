# arven-web

Standalone **Next.js 16 (App Router)** frontend for **ARVEN** — adaptive assessment and mastery certification platform.

Backends (`api/` NestJS 12 and `ai-engine/` FastAPI) live separately in the `core` repository.

## Stack

- **Next.js 16** (App Router, Turbopack, `typedRoutes`) & **React 19**
- **TypeScript** (`strict` + `noUncheckedIndexedAccess`)
- **Tailwind CSS v4** & **shadcn/ui** (`base-nova`, `0px` sharp Neo-Brutalist Ink Blue theme)
- **TanStack Query v5** (SSR-safe `HydrationBoundary` + single-flight `401` refresh mutex)
- **next-intl v4** (`/en` default fallback · `/fr` French, auto-detected via `src/proxy.ts`)
- **next-themes** (automatic OS light Ivory / dark Charcoal detection)
- **Zod v4**, **react-hook-form**, **server-only**, **Vitest**

## Getting Started

```bash
nvm use
cp .env.example .env.local
pnpm install
pnpm dev
```

App runs on `http://localhost:3001` (expects NestJS API at `NEXT_PUBLIC_API_URL`, default `http://localhost:3000/api/v1`).

## Scripts

```bash
pnpm dev                  # Dev server on port 3001
pnpm exec tsc --noEmit    # Strict TypeScript check
pnpm test                 # Vitest unit tests
pnpm build                # Production build
pnpm format               # Prettier on src/**/*.{ts,tsx,css}
```

## Architecture & Conventions

See [`AGENTS.md`](./AGENTS.md) (`CLAUDE.md` is a symlink) for full coding, component reuse, i18n, security, and privacy rules.
