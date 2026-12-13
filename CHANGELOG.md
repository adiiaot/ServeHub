# Changelog

## Unreleased

- Initialized the strict TypeScript Next.js App Router project and foundational design system.
- Added the initial responsive ServeHub landing shell and install metadata with an original app icon.
- Added 180px, 192px, and 512px local PNG derivatives for device and desktop installation metadata.
- Sourced, licensed, optimized, and locally integrated eight Unsplash WebP assets; added a repeatable synchronization script and attribution manifest.
- Configured root Lenis scrolling and reduced-motion-aware Motion entrance behavior.
- Added architecture, logical data schema, demo scope, implementation plan, asset, and design documentation.
- Installed the dependency tree and generated a lockfile; lint, strict typecheck, 25 unit tests, production build, and HTTP smoke checks pass.
- Remaining: mobile/accessibility browser review, full end-to-end journey verification, and deployment preparation.
- Added role-targeted browser-local notifications and customer booking timelines driven by actual booking, checkout, service, and review events.
- Added synthetic administrator provider-review controls, public marketplace capability storytelling, and searchable/status-filtered admin bookings.
- Added persistent, route-aware customer/provider/admin tours with contextual section highlights, actionable navigation, skip, finish, and restart controls.
- Added persisted cross-module journey and tour-progress coverage; current checks pass with 41 tests, scoped lint, strict typecheck, production build, and representative HTTP smoke checks.
- Raised the global type scale so dashboard tables, notifications, forms, and labels are readable; body copy is now 13–16px and no supporting text is smaller than 10px.
- Added a public `/guide` demo walkthrough covering the recommended customer → provider → admin route, a screen-by-screen map of every workspace, tour help, and a reset control for the browser-local sample data.
- Added welcome steps and a full-guide link to each role tour, and linked the guide from the header, footer, landing hero, demo entry, and workspace sidebar.
- Remapped the design tokens and all component colors to an Airbnb-style palette: white canvas, coral gradient primary buttons, near-black text, neutral gray surfaces/borders, and semantic success/warning/danger/info tones.
- Restyled the public marketplace toward Airbnb's visual language: pill search bars with segmented captions and a circular gradient submit button, scrollable category filter chips on Explore, image-first borderless listing cards, symmetric rounded hero/category imagery, and sans-serif display emphasis.
- Added a simulated `/signup` flow with customer/provider selection, email-style form validation, fake Google and Apple account choosers, and no credential storage. Signup details personalize the session identity while mapping to the preloaded role records.
- Added `/welcome`, a post-signup next-steps checklist tailored to the chosen role, with recommendations, account summary, tour restart, and links into the relevant workspace screens.
- Linked signup from the landing hero, header, demo entry, and demo guide; signup resets the role tour so new users see the welcome step, and the public tour bar is hidden on `/signup` and `/welcome` to avoid overlapping the forms.
- Added validation, role-mapping, social-profile, and seeded-account tests for the simulated signup flow; checks now pass with 41 tests.
- Fixed the blank first paint on slow connections: reveal content now renders visible in the server HTML, with a reduced-motion-aware CSS entrance animation for the hero instead of a JS-gated initial opacity.
- Completed a full responsive hardening pass across all 32 routes at 320, 360, 390, 480, 640, 700, 768, 901, 1024, and 1440 CSS pixels with zero horizontal overflow. Fixed provider service action clipping, stacked the fee settings form, reflowed admin category rows, made the listing editor and profile summaries fluid, widened dashboard chart axes so currency labels are not clipped, raised mobile form controls to 16px to prevent iOS input zoom, wrapped the hero search at 480px, and sized category cards from their grid tracks so they no longer overlap or leave gaps.
- Added a scroll-driven motion layer: below-the-fold sections reveal with a staggered rise, service and category cards animate in sequence, the hero image drifts subtly with scroll position, and public pages show a thin reading-progress bar. Content remains visible in the server HTML and reduced-motion users get a static page.
