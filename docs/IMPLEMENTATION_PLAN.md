# Implementation Plan

## Phase 1 — Foundation (complete)

- [x] Inspect workspace, preserve supplied files, and use existing ServeHub directory.
- [x] Add App Router/strict TypeScript/Tailwind/shadcn configuration and foundational dependency manifest.
- [x] Establish `src/` feature-oriented folders, base brand shell, CSS tokens, icon, and web app manifest.
- [x] Draft architecture, schema, demo scope, design system, asset manifest, and PRD copy.
- [x] Install dependencies and generate `package-lock.json` from the project root.
- [x] Run lint, typecheck, tests, production build, and development-server smoke check.
- [x] Check primary framework/library versions against npm's current stable metadata; dependency compatibility ranges align (Next 16.5.1, React 19.3.1, Tailwind 4.3.5, Motion 15.0.2, Recharts 3.11.3, Lucide 1.89.0, Lenis 1.3.30).

## Phase 2 — Assets and design system (implemented; browser verification pending)

- [x] Research image sources with verified free-use terms; download distinct local WebP assets for hero and six sample categories, plus a future provider profile.
- [x] Record source URLs, authors, license terms, and intended use in `ASSET_MANIFEST.md` and `scripts/asset-sources.json`.
- [x] Integrate the local hero and category images using responsive Next.js `Image` components.
- [x] Add an idempotent image refresh script; it was run successfully and returned all assets as WebP.
- [x] Verify local image previews and file sizes (all eight images total approximately 1.3 MB).
- [x] Configure root Lenis scroll behavior and reduced-motion-aware Motion reveals.
- [ ] Browser-check motion, anchor navigation, mobile scrolling, and responsive image crops.
- [x] Add shared Button, Badge, Card, and class-name utility primitives.
- [x] Build responsive public marketplace, provider discovery, and shared workspace components.
- [x] Add an initial reduced-motion-aware Motion reveal and configure Lenis anchor/navigation behavior with native touch scrolling and reduced-motion support.

## Phase 3 — Domain foundation (implemented; unit tests pass)

- [x] Add domain types, deterministic synthetic seed records, repository interfaces, and local-storage adapter.
- [x] Add mock demo-account selection and session-only role storage (no passwords or real authentication).
- [x] Implement booking lifecycle validation, integer minor-unit calculations, configurable service fees, and simulated checkout rules.
- [x] Add record-derived customer, provider, and administrator metric aggregators.
- [x] Add unit tests for charge models, booking transitions, simulated checkout, metrics, persistence, and demo access.
- [x] Run the TypeScript test suite (41 tests currently passing; count evolves with the feature set).

## Phase 4 — Marketplace (implemented; browser verification pending)

- [x] Build the initial landing experience and six data-driven service category cards.
- [x] Add marketplace search, category filtering, price sorting, category directory, and synthetic listing cards.
- [x] Add service detail and provider profile routes with explicit demo-data disclosures.
- [ ] Browser-check keyboard use, responsive layouts, and photo crops.

## Phase 5 — Workspaces (core demo routes implemented)

- [x] Customer workspace with bookings, cancellation eligibility, transaction history, and completed-booking reviews.
- [x] Provider workspace with listing create/edit/activation, request accept/reject, service status updates, and earnings.
- [x] Administrator console with record directories, category activation, booking monitoring, fee settings, and record-derived analytics.
- [x] Add provider availability controls and administrator account suspend/reactivate actions for synthetic users.

## Phase 6 — Transaction workflows (implemented; automated journey verification pending)

- [x] Connect marketplace booking requests to provider acceptance/rejection and customer cancellation.
- [x] Add simulated checkout success/failure, provider service status updates, and customer reviews.
- [x] Apply configurable percentage/fixed customer-paid or provider-deducted fees with immutable transaction snapshots.
- [x] Unit-test percentage/fixed calculations and both commission models.
- [x] Add a persisted cross-module request → provider acceptance → simulated payment → service completion journey test.
- [ ] Verify complete browser journeys for both fee models.

## Phase 7 — Experience refinement

- [x] Add a role-selection demo entry screen and purposeful reduced-motion-aware landing reveals.
- [x] Configure Lenis anchors, navigation inertia handling, native touch scrolling, and reduced-motion behavior.
- [x] Add dismissible role-specific guided walkthroughs.
- [x] Upgrade tours to persistent, route-aware steps with highlighted/focused sections, actionable destinations, skip, finish, and restart controls.
- [x] Add welcome steps and a full-guide shortcut to each role tour.
- [x] Add a public `/guide` page with the recommended route, workspace feature map, tour help, and sample-data reset.
- [x] Add a simulated `/signup` flow with customer/provider choice, email-style fields, fake Google/Apple account choosers, and no credential storage.
- [x] Add a personalized `/welcome` next-steps checklist after signup and reset the role tour for new demo identities.
- [x] Raise the global type scale to a readable floor across public, workspace, and dashboard screens.
- [ ] Browser-verify all motion/navigation behavior.

## Phase 8 — QA and deployment (in progress)

- [x] Verify local image files and source manifest.
- [x] Run scoped lint, strict typecheck, 41 unit/integration tests, and production build.
- [x] Smoke-test the development server, image optimizer, and representative public/workspace routes over HTTP.
- [ ] Manually review keyboard navigation, mobile layouts, reduced-motion behavior, and complete role-switching journeys.
- [ ] Add browser end-to-end user journey tests and prepare Vercel deployment.

## Phase 9 — Product improvement directive (in progress)

- [x] Audit the existing application and prioritize improvements in `PRODUCT_AUDIT.md`.
- [x] Add event-linked notifications for booking, checkout, service, and review actions; show role-filtered updates and customer booking activity history.
- [x] Complete a synthetic provider review workflow with pending, approved, and rejected states plus admin actions and role-filtered updates.
- [x] Add a client capability presentation connecting customer, provider, and admin experiences with explicit demo limitations.
- [x] Provide new users with automatic but dismissible role-specific tours that guide them through actual marketplace and workspace sections.
- [x] Add administrator booking search across references, services, customers, and providers, combined with status filters.
- [x] Add journey-level domain/persistence verification and publish an interim `CLIENT_READINESS_REPORT.md` with browser-only gaps explicitly marked.
- [x] Add a simulated signup and immediate next-steps experience so prospective clients can see the landing → registration → onboarding flow before entering a workspace.
- [ ] Complete browser QA, update the readiness report, and prepare deployment.

## Current blockers

No package-install blocker remains. Scoped lint, typecheck, 41 unit/integration tests, production build, and representative HTTP smoke checks pass. Remaining work: browser/mobile accessibility and motion review, UI-level role-switching journeys, and deployment preparation.
