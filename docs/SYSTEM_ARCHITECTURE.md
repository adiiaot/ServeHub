# System Architecture

## Status

Current delivery is a frontend-only demonstration with local photographic assets and functional synthetic marketplace workflows. No production service, database, payment gateway, or authentication provider is connected.

## Architectural boundaries

- **App Router (`src/app`)** owns route composition, metadata, layouts, and server/client component boundaries.
- Public discovery is implemented with server-rendered routes for `/`, `/explore`, `/categories`, `/services/[id]`, and `/providers/[id]`; `src/modules/marketplace/search.ts` owns bounded query normalization and filtering.
- **Feature modules (`src/modules`)** own domain workflows and business rules. UI components must call module-level operations rather than implementing calculations inline.
- **Components (`src/components`)** contain reusable presentation, shell, marketplace, and dashboard patterns.
- **Repositories** abstract seeded data and local persistence. UI consumes typed repository interfaces so a future database adapter can replace local demonstration storage.
- The initial records and repository are in `src/data/seed.ts` and `src/modules/marketplace/repository.ts`. Demo role/session selection, simulated signup validation/profile mapping, dismissible role walkthroughs, synthetic provider review rules, and notification event creation are isolated in authentication/onboarding/provider/notification modules.
- **Types and configuration** remain centralized (`src/types`, `src/lib`, and later `src/config`).

## Planned request/data flow

Route / component → feature use case → repository interface → deterministic mock adapter → browser persistence adapter where applicable.

The initial demo is single-browser only. Local storage does not synchronize users, devices, or sessions and is not production multi-user infrastructure.

## Domain invariants

- Booking transitions are validated by a booking domain service, not directly set by views.
- Service charge calculations are isolated in `src/modules/service-charges`; represent monetary amounts as integer minor units and snapshot fee configuration on each simulated transaction.
- Percentage fees use basis points and `bigint` intermediate arithmetic with half-up rounding; fixed fees are integer minor units. Currency codes are checked and fee/service currencies must match.
- Simulated checkout and metrics are isolated under `src/modules/transactions`; only successful simulated transaction records contribute to spending and revenue totals.
- Checkout only creates clearly labelled simulated transactions; no actual charge is made.
- Dashboard values are derived from repository records and aggregates.
- Role-filtered demo notifications are records attached to actual local workflow changes; booking detail presents the relevant chronological history. They do not send push, email, or server notifications.
- Authentication is an explicit demo role selector and must not collect real passwords or sensitive identity data.

## UI and runtime

- Next.js App Router, React, strict TypeScript, Tailwind CSS v4.
- shadcn/ui uses copy-in components configured by `components.json`; Lucide React is the shared icon library.
- Recharts is reserved for analytics routes. Motion supplies isolated viewport reveals with reduced-motion support. Lenis is installed at the root with anchor and navigation handling; touch scrolling remains native and reduced-motion preference disables smoothing.
- Server components are preferred. Browser storage and interactive animations belong in isolated client components.
- Design tokens live in `src/app/globals.css` and are documented in `DESIGN_SYSTEM.md`.
- Curated Unsplash sources and local WebP targets are tracked in `scripts/asset-sources.json`; `scripts/sync-assets.mjs` refreshes these via the Unsplash download redirect and image CDN. Production pages use local files rather than remote image hotlinks.

## Key decisions and deviations

1. The workspace directory was already named `ServeHub` and contained the supplied project brief and specification, so initialization is in that directory rather than a nested duplicate.
2. The supplied root `project_scope.md` remains authoritative; a copy is placed under `docs/` for the project documentation structure.
3. Package installation was completed from a separate terminal after local registry timeouts. `package-lock.json` pins the resolved dependency tree; lint, typecheck, tests, and production build have passed.
4. Eight verified Unsplash photographs are stored as optimized local WebP files; the source manifest and refresh script document their provenance and intended use.
5. Local authentication and persistence are demonstration-only. No application route or client-side role state is a production authorization boundary.
