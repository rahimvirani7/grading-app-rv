# Structure & conventions

## Folder layout

```
src/
├── app/            # App Router routes + root layout, metadata, icon
│   └── <route>/page.tsx
├── components/     # Grouped by area: layout, navigation, home,
│                   # certificate, grading, service-fees, common
├── data/           # Data-access layer (*.ts) + mock/ content
├── theme/          # MUI design system (single source of truth)
├── types/          # Models, re-exported from types/index.ts
└── lib/            # assetPath helper (GitHub Pages base path)
```

## The data-access-layer rule (most important)

Components and pages depend **only** on the async functions in `src/data/*.ts`
— never import from `src/data/mock/*` directly. The mock files are an
implementation detail hidden behind the data layer so a CMS / Supabase can
replace them later without touching the UI.

- Access functions are already `async` and stay async (e.g.
  `findCertificateByNumber`, `getAllCertificates`, `getFaqs`,
  `getServiceFees`). Keep the signatures stable.
- Adding a new content type? Create the mock in `data/mock/<name>.ts` and a
  thin access wrapper in `data/<name>.ts` that components consume.

## Pages

- Pages are **server components** by default. Keep interactive logic in small
  `'use client'` components (e.g. `CertificateSearch`) so pages stay
  static-export friendly.
- Content pages follow the intro-hero + `Section` pattern (see
  `app/grading/page.tsx`, `app/service-fees/page.tsx`): a colored intro `Box`
  with overline/h1/subtitle, then body content in `Section` or `Container`.
- Export page `metadata` (title + description).
- Register new top-level routes in `src/components/navigation/navLinks.ts`
  (shared by header and footer).
- When a change affects what `README.md` documents (a new page/route, a new
  folder, a new data-access module, or a stack/deploy change), update the
  README's Routes table and project-structure tree in the same change.

## Types

Define models in `src/types/*.ts` and re-export from `src/types/index.ts`.
Components import from `@/types`.

## data-testid convention

Add `data-testid` to meaningful elements so content is easy to locate and
edit. Use kebab-case, scope-then-detail, and suffix repeated items with their
stable id, e.g. `grading-page-title`, `fee-row-<id>`, `fee-price-<id>`,
`conservation-fee-<tier-id>`. Every editable value should be individually
targetable.
