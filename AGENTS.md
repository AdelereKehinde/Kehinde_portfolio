<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Next.js 16 quirks (vs v15)

- **Turbopack** is default for both `next dev` and `next build`. Custom `webpack` config in `next.config.ts` causes build failure — use `--webpack` flag to opt out if needed.
- **ESLint flat config** (`eslint.config.mjs`). No `.eslintrc.*`. Config imports from `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- **Async Request APIs**: `params`, `searchParams`, `cookies()`, `headers()`, `draftMode()` are async-only. **Must `await`** — synchronous access is removed.
- **`middleware` → `proxy`**: the file must be `proxy.ts` (not `middleware.ts`) with `export function proxy(request)`. Config flags renamed too (e.g. `skipProxyUrlNormalize`).
- **Caching**: `cacheLife`/`cacheTag` from `next/cache` (no `unstable_` prefix). `revalidateTag(name, profile)` now requires a second argument. New: `updateTag` (read-your-writes), `refresh`.
- **Dev output** goes to `.next/dev` (separate from build output).
- **Parallel route slots** require explicit `default.js` files or builds fail.
- **`next/image`**: query string locals need `images.localPatterns.search` config; `minimumCacheTTL` default is now 4h; `imageSizes` no longer includes 16; `qualities` default is `[75]`.
- **Tailwind CSS v4** — `@import "tailwindcss"` (not `@tailwind` directives). PostCSS plugin is `@tailwindcss/postcss`.
- **React 19.2** — built-in: `ViewTransition`, `useEffectEvent`, `Activity`.

# Commands

```
npm run dev       # dev server (Turbopack, output → .next/dev)
npm run build     # production build
npm run start     # start production server
npm run lint      # eslint (flat config)
```

No test framework is configured in this project.

# Structure

```
app/               # App Router (page.tsx, layout.tsx, globals.css)
next.config.ts     # Next.js config (currently empty/defaults)
eslint.config.mjs  # ESLint flat config
postcss.config.mjs # PostCSS (Tailwind v4)
```

Imports use `@/` alias → project root.
