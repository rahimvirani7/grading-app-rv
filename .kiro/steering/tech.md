# Tech & tooling

## Stack

- **Next.js 16** (App Router), configured for **static export**
  (`output: 'export'`). No server runtime, API routes, middleware, or
  server-only features.
- **React 19 + TypeScript.**
- **MUI v9 + Emotion** — the primary UI system.
- **Tailwind CSS v4** — fallback only; reach for MUI + the `sx` prop first.

## Styling rules

- **MUI first.** Build with MUI components and the `sx` prop. Tailwind is a
  fallback, not the default.
- **Theme is the single source of truth.** All colors, typography, spacing,
  radius, shadows, and component defaults live in `src/theme`. Never hardcode
  hex values in components — consume `theme.palette.*` (via `sx`) or import
  tokens from `src/theme/colors.ts` (`palette.gold[100]`, etc.).
- **Responsive + accessible.** Layouts adapt mobile→desktop; respect
  `prefers-reduced-motion`; keep interactive UI keyboard accessible.

## Commands

```bash
npm run dev     # dev server (run manually; it is long-running)
npm run build   # static export to ./out
npm run lint    # next lint
```

## Windows / PowerShell note

On this environment PowerShell's execution policy blocks the `npx` / `.ps1`
and `.cmd` shim scripts, so `npx <tool>` and `npm run <script>` may fail with
an "is not digitally signed" error. To type-check or run a bin directly,
invoke it through Node against the package entry point, e.g.:

```powershell
node node_modules/typescript/bin/tsc --noEmit
```

Prefer this when verifying changes from an agent shell. Full `npm run build` /
`next lint` may need a terminal where the execution policy permits scripts.

## Deployment

Static export for GitHub Pages. `public/.nojekyll` ensures `_next` assets are
served. For a repo sub-path, set `NEXT_PUBLIC_BASE_PATH` (e.g.
`/grading-app-rv`) at build time; `next.config.ts` applies it to
`basePath`/`assetPrefix` and `lib/assetPath.ts` applies it to directly
referenced static assets (coin images).
