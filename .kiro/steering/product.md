# Product

Meridian Coin Grading — a frontend MVP for a professional coin grading and
certification company.

## What this is

A marketing + self-service frontend with three jobs:

- Explain the grading service (landing page, how-it-works / FAQ).
- Let a visitor verify a graded coin by certificate number.
- Publish tentative service fees (grading and conservation).

## What this is NOT (deferred on purpose)

There is **no** CMS, database, authentication, admin panel, or real
certificate API. All content and lookups run on **mock data**. These are
intentional omissions, not gaps to fill unprompted — do not add a backend,
auth, or API layer unless explicitly asked.

## Guiding constraints

- **Mock-data-only.** Features must work against in-memory mock data.
- **Static export friendly.** No server runtime, API routes, or server-only
  features (see `tech.md`).
- **Fictional content.** Sample certificates, names, contact details, and
  fees are placeholders for demonstration only. Fees are explicitly tentative
  and subject to change.
- **Future-proofed data layer.** The architecture assumes a CMS / Supabase
  will replace the data layer later without a UI rewrite — preserve that
  seam (see `structure.md`).
