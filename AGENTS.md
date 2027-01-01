# AGENTS.md - ARVEN Frontend (`web/`)

Instructions for AI agents and humans working in `web/`. `CLAUDE.md` is a symlink to this file.

**Scope.** `web/` is the standalone **Next.js 16 (App Router)** frontend for ARVEN, kept separate from the backends under `../core/` (`api/` NestJS 12 and `ai-engine/` FastAPI).

**Sources of truth.**
- Product: [`../core/ARVEN — Document de Référence & Vision Produit.md`](../core/ARVEN%20—%20Document%20de%20Référence%20%26%20Vision%20Produit.md) - if UI copy or flow diverges from spec, the spec wins.
- Platform API contract: [`../core/api/AGENTS.md`](../core/api/AGENTS.md) - base prefix `/api/v1`, `{ statusCode, data }` envelope, `{ message, errors }` validation errors, cookies, `X-Request-Id`, `@Sse()`.
- Brand system: [`../BRANDING.md`](../BRANDING.md) and [`.agents/skills/arven-brand/SKILL.md`](.agents/skills/arven-brand/SKILL.md).
- Interaction craft: [`.agents/skills/apple-design/SKILL.md`](.agents/skills/apple-design/SKILL.md) and [`.agents/skills/emil-design-eng/SKILL.md`](.agents/skills/emil-design-eng/SKILL.md) - mandatory rules for micro-interactions, press feedback, interruptibility, and UI polish.
- Visual direction: [`docs/design-direction.md`](docs/design-direction.md) - Quiet Minimalist aesthetic direction (Linear, Slash, Midday, Polar, Resend) paired with ARVEN Ink Blue.

---

## 1. Commands & Validation Gate

```bash
nvm use                   # Node 22.21.1 (.nvmrc) - required for @rolldown native bindings
pnpm install              # dependencies (pnpm only)
pnpm dev                  # Next.js dev server on http://localhost:3001
pnpm exec tsc --noEmit    # strict TypeScript check (strict + noUncheckedIndexedAccess + typedRoutes)
pnpm test                 # Vitest unit tests (offline jsdom)
pnpm test:watch           # Vitest watch mode
pnpm build                # production build
pnpm format               # Prettier on src/**/*.{ts,tsx,css}
```

> **Rule:** never run `npm run lint` / `pnpm lint` unless the user explicitly asks for it.

**Validation gate before marking anything done:**
`pnpm exec tsc --noEmit && pnpm test && pnpm build`

### Commit & Code Hygiene
- Write Conventional Commits in English (`feat(scope): ...`, `fix(scope): ...`, `docs(scope): ...`, `test(scope): ...`, `chore(scope): ...`) using plain ASCII punctuation only.
- Never use em-dashes in commit messages, code, comments, or JSDoc.
- Never use emojis in commit messages, code, comments, JSDoc, or logs.

---

## 2. Feature-First Architecture

```text
web/
├── messages/                  # next-intl dictionaries: en.json (default), fr.json
├── public/                    # favicons, manifest.webmanifest, brand/ SVGs
└── src/
    ├── proxy.ts               # Next.js 16 request proxy: next-intl routing + security headers/CSP
    ├── app/
    │   ├── globals.css        # Tailwind v4 tokens, ARVEN Ink Blue, Quiet Minimalist hairlines and micro-radius
    │   ├── icon.svg           # Canonical K4 app icon
    │   ├── providers.tsx      # Client leaf: ThemeProvider + QueryClientProvider + Toaster
    │   └── [locale]/          # Localized App Router pages (/en default, /fr)
    ├── components/
    │   ├── brand/             # Canonical K4, W3, lockup, P3 components
    │   ├── shared/            # Cross-feature reusable UI (ThemeToggle, LocaleSwitcher, status badges)
    │   └── ui/                # shadcn/ui primitives (owned source, hairline borders, CSS tokens)
    ├── features/<domain>/     # Self-contained business module
    │   ├── api/               # <domain>.keys.ts + queryOptions / useQuery / useMutation hooks
    │   ├── components/        # Domain-specific reusable components
    │   ├── schemas/           # Zod schemas shared with react-hook-form (when domain has forms)
    │   ├── types/             # TypeScript DTO mirrors matching NestJS responses
    │   ├── utils/             # Domain-specific pure functions (optional)
    │   └── index.ts           # Public barrel (ONLY import entry point for callers)
    ├── i18n/                  # routing.ts, navigation.ts, request.ts (localePrefix: 'always')
    ├── lib/                   # env.ts (zod), api-client.ts (401 mutex), sse-client.ts, query-client.ts
    ├── types/                 # i18n.d.ts, api.types.ts, domain.types.ts
    └── utils/                 # Shared pure helpers separated from JSX
```

**Boundaries (strict):**
1. **`src/app/[locale]/` stays thin.** Pages call `setRequestLocale(locale)`, compose feature exports, and prefetch queries on the server. Put business UI inside `src/features/<domain>/components/`.
2. **Public barrel rule.** Import from `@/features/<domain>` - never deep-import internal files across sibling features.
3. **Component-first reuse.** Extract any repeated UI pattern (2+ usages) into `src/features/<domain>/components/` or `src/components/shared/`.
4. **Pure functions live outside JSX.** Move formatting, mapping, sorting, validation, and status helpers into `src/utils/` or `src/features/<domain>/utils/`.
5. **Server-only guard.** Import `'server-only'` in any module that reads server secrets or private data.

---

## 3. Data Fetching, Auth Refresh & Streaming

1. **Every API request goes through `src/lib/api-client.ts` wrapped in TanStack Query v5.** Never call `fetch()` inside React components or `useEffect()`.
2. **One hierarchical key factory per feature** (`src/features/<domain>/api/<domain>.keys.ts`), paired with `queryOptions(...)` so SSR prefetch and client hooks share the exact same key and fetcher.
3. **Server Components stay SSR-safe.** Obtain `QueryClient` exclusively via `getQueryClient()` (`src/lib/query-client.ts`) and pass prefetched state via `<HydrationBoundary state={dehydrate(queryClient)}>`.
4. **Single-flight 401 refresh mutex.** `api-client.ts` coordinates concurrent `401` responses behind one `POST /auth/refresh` promise so NestJS single-use refresh token rotation never breaks parallel queries. Set `{ skipAuthRefresh: true }` on public auth endpoints.
5. **NestJS envelope handling.** `apiRequest<T>()` unwraps `{ statusCode, data }` and throws typed `ApiError` (`status`, `fieldErrors`, `requestId`). Set `{ raw: true }` only for unwrapped payloads.
6. **SSE streaming (`src/lib/sse-client.ts`).** Always pass an `AbortController.signal` bound to component unmount / user cancel so closing a tab stops upstream `ai-engine` token usage immediately.
7. **Forms.** Use `react-hook-form` + `zod` (`@hookform/resolvers/zod`) inside shadcn `FieldGroup` / `Field` primitives. Validate environment variables through `src/lib/env.ts` (Zod fail-fast).

---

## 4. Theme, Localized URL Routing & Brand System

### 4.1 Automatic OS Theme (`next-themes`)
- `ThemeProvider` runs with `attribute="class"`, `defaultTheme="system"`, and `enableSystem`. Light Ivory (`#FAFAF8`) and Dark Charcoal (`#121418`) switch automatically from OS preferences, with manual override via `<ThemeToggle />`.
- Style with semantic CSS variables (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `text-brand-ink`, `border-border-strong`). Avoid manual `dark:` color overrides.

### 4.2 Localized URL Routing (`next-intl`, `localePrefix: 'always'`)
- Supported locales: `en` and `fr` (`src/i18n/routing.ts`). **English is served at `/en` (default fallback)** and **French at `/fr`**, with `localeDetection: true` (auto-negotiation from browser `Accept-Language` + cookie override; `/` redirects to `/fr` or `/en`).
- Always import `Link`, `redirect`, `usePathname`, `useRouter`, and `getPathname` from `@/i18n/navigation` (never from `next/link` or `next/navigation` for localized routes).
- Strict TypeScript typing is enforced via `src/types/i18n.d.ts` (`AppConfig`) and `src/i18n/messages.spec.ts` asserts 100% key parity between `messages/en.json` and `messages/fr.json`.

### 4.3 shadcn/ui & Ink Blue Design System
- Follow [`docs/design-direction.md`](docs/design-direction.md) and [`.agents/skills/arven-brand/SKILL.md`](.agents/skills/arven-brand/SKILL.md) for the **Quiet Minimalist** visual direction (Linear, Slash, Midday, Polar, Resend).
- Run `pnpm dlx shadcn@latest info --json` before adding or modifying UI primitives; inspect every added file under `src/components/ui/` and keep tokens aligned with `src/app/globals.css`.
- Use hairline `1px` borders (`border-border`, optional `border-strong` for emphasis), flat matte surfaces, subtle tactile micro-radius (`6px` controls / `8px` cards, `0px` structural page grids), zero hard shadows, and `gap-*` / `size-*` utilities (no `space-x-*` / `space-y-*`).
- Typography: `Instrument Serif` (`400`, normal/italic) for `h1`/`h2` editorial display (`--font-display`), `Inter` for `h3`, UI, and body copy (`--font-sans` / `--font-heading`), `Geist Mono` for data, timestamps, and status codes (`--font-mono`).
- Embed ARVEN identity strictly via `@/components/brand` (`<ArvenSeal />`, `<ArvenWordmark />`, `<ArvenLockup />`, `<ArvenPattern />`, `P3` opacity `0.08-0.18`).
- Preserve the 4 official French mastery statuses verbatim in `messages/fr.json`: `Non maîtrisé`, `À consolider`, `Compris à chaud`, `Maîtrise certifiée ARVEN`.

### 4.4 Motion & Micro-Interactions (`motion/react`)
- **Mandatory craft gate:** read [`.agents/skills/apple-design/SKILL.md`](.agents/skills/apple-design/SKILL.md) and [`.agents/skills/emil-design-eng/SKILL.md`](.agents/skills/emil-design-eng/SKILL.md) before building or polishing interactive UI (buttons, links, tabs, popovers, dropdowns, modals, drawers, cards, forms, or transitions).
- Import Framer Motion primitives from `motion/react` (package `motion`) and reuse `@/lib/motion` tokens (`ARVEN_EASE`, `ARVEN_TRANSITION` `220 ms`, `ARVEN_SEAL_TRANSITION` `600 ms`, `fadeUpVariants`).
- `<MotionConfig reducedMotion="user" transition={ARVEN_TRANSITION}>` wraps the app in `src/app/providers.tsx`; prefer `<MotionFade />` for subtle reveals in thin Server Component pages.
- Reuse `<ArvenLockupMotion />` (one-shot K4 + W3 reveal), `<ArvenSealMotion />` (`reveal` | `loading` | `interactive`), and `<ArvenLoader />` (one-shot lockup reveal with a `1px` hairline rail in block mode; compact K4 seal with calm breathing core inline) from `@/components/brand`.
- **Instant press feedback:** respond on pointer-down (`active:scale-[0.97]`, `100-150ms ease-out`), never wait for release.
- **GPU properties only:** animate `transform` and `opacity`; never use `transition-all` / `transition: all` (always name properties explicitly) and never animate from `scale(0)` (start from `scale(0.95)`+ with `opacity: 0`).
- **Interruptibility & triggers:** use critically damped springs (`bounce: 0`) or `ARVEN_EASE` so gestures stay interruptible; anchor popovers, menus, and tooltips to their trigger with `var(--transform-origin)`.
- **Frequency & accessibility gates:** never animate high-frequency keyboard actions; ship `@media (hover: hover)` hover gating and `prefers-reduced-motion` fallbacks alongside every animation.
- **ARVEN visual priority:** keep Quiet Minimalist hairline surfaces, matte Ivory/Charcoal palettes, zero glassmorphism, and zero bouncy springs.

---

## 5. Security, Proxy & Learner Privacy

- `src/proxy.ts` applies `Content-Security-Policy` (scoped to `getApiOrigin()`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Strict-Transport-Security` (production).
- Send auth cookies with `credentials: 'include'`. Never store JWTs or refresh tokens in `localStorage`.
- Never log or render raw API payloads, emails, names, OTP codes, Magic Links, streamed tokens, or learner answers in console logs or error boundaries.
- A zero AI-credit balance (`has_ai_credits = false`) **never** blocks mandatory assessments or 0-credit diagnostic remediation.
- Only delayed cold transfer (`arven_certified`, D+7) displays certified mastery styling; warm validation (`warm_understood`, D0) remains provisional.

---

## 6. Testing

- Colocate unit tests as `*.spec.ts` / `*.spec.tsx` beside the module under test (Vitest + Testing Library + jsdom, configured in `vitest.config.mts`).
- Cover pure helpers, `api-client.ts` (including concurrent `401` refresh mutex), `sse-client.ts` (chunking + abort), i18n message parity, and custom TanStack Query hooks.
