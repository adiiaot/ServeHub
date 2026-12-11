# ServeHub

ServeHub is an industry-neutral B2B services marketplace demonstration by L2 Signals Services. The authoritative product specification is [`docs/project_scope.md`](docs/project_scope.md); see [`docs/DEMO_SCOPE.md`](docs/DEMO_SCOPE.md) for what is and is not simulated.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` for quality checks.

## Configuration and deployment

No environment variables or secrets are required for the current client-only scaffold. When ready, deploy the Next.js app to Vercel by importing the project, selecting the default Next.js build settings, and publishing the production branch. There are no APIs or backend services to configure at this stage.

Refresh the curated local Unsplash WebP set with `npm run assets:sync` (requires `curl`, included with current Windows, macOS, and Linux environments).

## Current status

The demonstration includes a responsive public marketplace and capability overview, local photography, typed synthetic records, mock-role entry, a simulated customer/provider signup flow with fake Google/Apple account choosers and a personalized next-steps welcome, customer/provider/admin workspaces, validated booking transitions, simulated checkout and fee snapshots, role-filtered activity notifications, customer booking timelines, synthetic provider-review controls, searchable/status-filtered admin bookings, local transaction history, persistent step-by-step role tours with live section highlights, a full `/guide` demo walkthrough with a resettable sample dataset, provider availability, synthetic user status controls, and record-derived dashboard metrics. Manual browser/mobile accessibility review and final deployment preparation remain incomplete.

Dependencies are installed and a lockfile is present. Scoped lint, typecheck, 41 unit/integration tests, and the production build pass. Representative HTTP smoke checks returned 200. Full browser-based mobile/accessibility journeys and deployment preparation remain to be verified.

## Architecture and project documents

- [`docs/SYSTEM_ARCHITECTURE.md`](docs/SYSTEM_ARCHITECTURE.md)
- [`docs/DATABASE_SCHEMA.md`](docs/DATABASE_SCHEMA.md)
- [`docs/DEMO_SCOPE.md`](docs/DEMO_SCOPE.md)
- [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md)
- [`docs/ASSET_MANIFEST.md`](docs/ASSET_MANIFEST.md)
- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md)

The original app icon, installable PNG sizes, and manifest are in `public/icons/` and `public/manifest.webmanifest`. Image provenance and the asset refresh script are documented in `docs/ASSET_MANIFEST.md` and `scripts/`.
