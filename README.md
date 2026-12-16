# Meridian Coin Grading — MVP

A production-quality frontend foundation for a professional coin grading
company, built with **Next.js (App Router) + TypeScript + MUI + Tailwind CSS**.

This MVP uses **mock data only**. There is no CMS, database, authentication,
admin panel, or real certificate API — those are intentionally deferred. The
architecture is designed so a CMS / Supabase can replace the data layer later
without a UI rewrite.

## Tech stack

- Next.js 16 (App Router) — configured for static export (`output: 'export'`)
- React 19 + TypeScript
- MUI v9 (primary UI system) + Emotion
- Tailwind CSS v4 (used only as a fallback)

## Getting started

> Note: dependencies are already installed in this environment.

```bash
npm run dev     # start the dev server
npm run build   # produce the static export in ./out
npm run deploy  # build and publish ./out to the gh-pages branch
npm run lint    # lint
```

The static build output is written to `./out` and can be served by any static
host (e.g. GitHub Pages).

## Routes

| Route      | Description                                   |
| ---------- | --------------------------------------------- |
| `/`             | Landing page with hero + rotating coin, benefits, process, and CTAs |
| `/cert`         | Certificate lookup (client-side, mock data)   |
| `/grading`      | Grading information / FAQ (MUI accordions)    |
| `/service-fees` | Grading & conservation service fees (tabulated, mock data) |

For the certificate demo, try certificate numbers `RV-100001` through
`RV-100008`. Lookup is case-insensitive and trims whitespace.

## Project structure

```
src/
├── app/                 # App Router routes + root layout, metadata, icon
│   ├── layout.tsx       # Fonts, ThemeRegistry, SiteLayout, global metadata
│   ├── page.tsx         # Landing page
│   ├── cert/page.tsx    # Certificate lookup
│   ├── grading/page.tsx # Grading FAQ
│   └── service-fees/page.tsx # Grading & conservation fees
├── components/
│   ├── layout/          # SiteLayout shell + Footer
│   ├── navigation/      # Header (responsive) + nav links
│   ├── home/            # Hero, RotatingCoin, Benefits, Process, CTAs
│   ├── certificate/     # Search, result card, coin image
│   ├── grading/         # FAQ accordion
│   ├── service-fees/    # Fee group table + conservation table
│   └── common/          # BrandMark, Logo, Section
├── data/
│   ├── certificates.ts  # Data-access layer (findCertificateByNumber, ...)
│   ├── faqs.ts
│   ├── landing.ts
│   ├── service-fees.ts  # Data-access layer (getServiceFees)
│   └── mock/            # Mock content (certificates, faqs, landing, service-fees)
├── theme/               # MUI design system (single source of truth)
│   ├── colors.ts        # Color tokens
│   ├── typography.ts    # Type scale + font families
│   ├── theme.ts         # createTheme: palette, shadows, component overrides
│   ├── ThemeRegistry.tsx     # ThemeProvider + CssBaseline
│   └── EmotionCacheProvider.tsx # App Router Emotion SSR registry
├── types/               # Certificate + content models
└── lib/                 # assetPath helper (GitHub Pages base path)
```

## Design-system principles

- **MUI first.** Components use MUI + the `sx` prop; Tailwind is a fallback.
- **One source of truth.** All colors, typography, spacing, radius, shadows,
  and component defaults/overrides live in `src/theme`. Components do not
  hardcode hex values.
- **Responsive + accessible.** Layouts adapt from mobile to desktop; the
  rotating coin respects `prefers-reduced-motion`; the certificate search and
  FAQ accordions are keyboard accessible.

## Data layer & future migration

The UI depends only on the data-access functions in `src/data/*.ts`
(e.g. `findCertificateByNumber`), never on the mock files directly. These
functions are already `async`.

```
Now:     Mock data  → data-access functions → components
Later:   CMS / Supabase → data-access functions → components
```

To connect a real backend, re-implement the data-access functions against the
CMS / Supabase. The components, types, and pages stay unchanged.

## GitHub Pages deployment

The app is a static export and ships a `public/.nojekyll` file so `_next`
assets are served correctly. When hosting under a repository sub-path, set
`NEXT_PUBLIC_BASE_PATH` (e.g. `/grading-app-rv`) at build time — `next.config.ts`
applies it to `basePath`/`assetPrefix`, and `lib/assetPath.ts` applies it to
directly-referenced static assets (coin images).

Deployment uses the [`gh-pages`](https://www.npmjs.com/package/gh-pages) dev
dependency. No GitHub Actions workflow is included.

1. Create `.env.production` (git-ignored) containing
   `NEXT_PUBLIC_BASE_PATH=/grading-app-rv`. Next.js loads it automatically
   during `next build`.
2. Run `npm run deploy`. It builds the site and pushes `./out` to the
   `gh-pages` branch.
3. In the repository on GitHub, open Settings → Pages and set the source to
   "Deploy from a branch", branch `gh-pages`, folder `/ (root)`. This is only
   needed once, and GitHub sometimes enables it automatically.
4. The site is served at `https://<user>.github.io/grading-app-rv/`.

---

Sample content is fictional and for demonstration only.
