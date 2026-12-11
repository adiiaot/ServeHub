# OPENCODE — SERVEHUB PROJECT INITIALIZATION & ENGINEERING DIRECTIVES

You are the lead software architect, senior full-stack engineer and frontend experience engineer responsible for building ServeHub.

ServeHub is a standalone, industry-neutral B2B services marketplace demonstration developed by L2 Signals Services.

The complete product requirements are defined in `project_scope.md`. Treat that document as the authoritative product specification.

Your responsibility is not merely to build functional pages. You must produce a polished, visually rich, responsive marketplace with premium motion design, excellent scrolling experiences, carefully sourced visual assets and functional interactions.

# 1. PROJECT INITIALIZATION

Create a completely new Next.js project named `servehub`.

Required stack:

- Next.js App Router.
- React.
- TypeScript with strict mode.
- Tailwind CSS.
- shadcn/ui.
- Lucide React.
- Recharts.
- Motion (Framer Motion successor) for React animations where appropriate.
- Lenis for smooth scrolling where compatible with the application.
- Responsivesness for all screen sizes

Use current stable, mutually compatible package versions.

Before creating anything:

1. Inspect the current terminal directory.
2. Identify the intended parent directory.
3. Check whether a `ServeHub` directory already exists, if so, all files should be worked in.
4. Do not overwrite unrelated work.
5. Initialize the project in a new directory.
6. Verify that the application runs.

# 2. AUTOMATED VISUAL ASSET MANAGEMENT

This is a mandatory part of the project.

I do not want to manually search for images, download stock photos, organize assets or insert images into individual components.

You are responsible for sourcing, downloading, optimizing, organizing and integrating the visual assets required by the application.

## 2.1 Image sourcing

Find suitable, high-quality images for:

- Marketplace hero sections.
- Service categories.
- Service listing cards.
- Provider profiles.
- Professional service environments.
- Automotive services.
- Home maintenance.
- Equipment rentals.
- Business and professional services.
- Testimonials or editorial sections where appropriate.
- Empty states and supporting visual sections.

Use legitimate image sources with clear usage permissions, such as:

- Unsplash.
- Pexels.
- Openverse.
- Other reputable sources offering appropriately licensed assets.

Prioritize photographs that look authentic, professional and relevant to the specific service being represented.

Do not use:
- Random irrelevant stock photography.
- Watermarked photographs.
- Low-resolution images.
- Repeated images across unrelated categories.
- Copyrighted images without permission.
- Broken image URLs.
- Unverified third-party image hotlinks as the default asset strategy.

Download the actual image files into the project.

Prefer optimized WebP or AVIF assets where supported.

Use descriptive filenames.

Example:

```text
public/
└── images/
    ├── hero/
    │   └── marketplace-hero.webp
    ├── categories/
    │   ├── automotive.webp
    │   ├── home-maintenance.webp
    │   ├── equipment-rental.webp
    │   └── professional-services.webp
    ├── services/
    ├── providers/
    └── backgrounds/
```

Use Next.js Image components for image rendering.

Configure responsive image sizing, appropriate lazy loading, image dimensions and visual placeholders.

Prioritize loading the hero image and other above-the-fold assets.

## 2.2 Asset licensing and documentation

Create:

`docs/ASSET_MANIFEST.md`

For every externally sourced image, record:

- Local filename.
- Original source URL.
- Creator or author where available.
- License or usage terms.
- Intended application location.

Respect source terms and attribution requirements.

If an asset cannot be downloaded or its usage permissions cannot be established, find an alternative.

Do not fabricate attribution or license information.

## 2.3 Icons and illustrations

Use Lucide React as the primary icon library.

Install and configure it properly.

Use consistent icon sizes and stroke weights.

Do not manually download hundreds of unrelated icon files.

For custom visual elements, create original SVG illustrations or CSS-based graphics when they improve the interface.

Use illustrations selectively rather than replacing every photograph with generic icons.

Let the web app have its own icon that the client can install in their pc and also add to their device to see how it would look like.

## 2.4 Fonts and typography

Choose a premium, readable typography system.

Use `next/font` or properly licensed local font files.

Define consistent typography tokens for:

- Display headings.
- Section headings.
- Body text.
- Navigation.
- Dashboard labels.
- Data tables.
- Supporting captions.

Typography should contribute to the product's visual identity rather than relying on browser defaults.

# 3. VISUAL DESIGN DIRECTION

ServeHub must feel like a premium, modern marketplace product.

The design reference direction should combine:

- Airbnb's visual clarity and marketplace discovery.
- Modern SaaS dashboard interfaces.
- Contemporary editorial website design.
- Premium product landing pages.
- Smooth, deliberate motion design.

Do not copy another company's branding or exact interface.

## 3.1 Landing page

Create a visually compelling landing page with:

1. Premium navigation.
2. Strong hero section.
3. High-quality hero photography.
4. Clear marketplace search interaction.
5. Featured service categories.
6. Popular service listings.
7. Provider discovery sections.
8. How the platform works.
9. Platform benefits.
10. Trust and credibility sections.
11. A clear call to action.
12. A polished footer.

The hero must communicate the platform's purpose immediately.

Avoid a generic template with a heading, two buttons and a random stock image.

## 3.2 Marketplace

Create visually rich service cards with:

- High-quality photographs.
- Clear service titles.
- Provider information.
- Pricing.
- Relevant metadata.
- Availability indicators where appropriate.
- Meaningful hover interactions.

Use consistent image aspect ratios and appropriate cropping.

## 3.3 Dashboards

Customer, provider and administrator dashboards must each have a coherent visual identity within the same design system.

Implement:
- Clean side navigation.
- Responsive mobile navigation.
- Well-designed metric cards.
- Professional charts.
- Tables with clear hierarchy.
- Useful status indicators.
- Recent activity sections.
- Meaningful empty states.

Do not sacrifice usability for decoration.

# 4. MOTION AND SCROLL EXPERIENCE

Motion design is a major project requirement.

The platform should feel fluid, responsive and intentionally animated.

Do not simply add a fade-in animation to every component.

Design the motion as part of the user experience.

## 4.1 Smooth scrolling

Implement smooth scrolling using Lenis where appropriate.

Requirements:

- Natural scrolling behavior.
- Consistent scroll responsiveness.
- No excessive scroll lag.
- Compatibility with Next.js navigation.
- Correct handling of anchor links.
- Proper mobile behavior.
- Respect for reduced-motion preferences.

Do not trap the user in forced scroll sequences.

## 4.2 Scroll-triggered animations

Use Motion and Intersection Observer-based techniques where appropriate.

Implement:
- Section reveal animations.
- Staggered content entrances.
- Image reveal transitions.
- Subtle parallax effects.
- Sticky section transitions.
- Progressive card entrances.
- Scroll-based visual storytelling.

Animations must be smooth and purposeful.

Avoid excessive animation that makes reading or navigation difficult.

## 4.3 Interactive motion

Implement:
- Animated navigation states.
- Responsive dropdown menus.
- Service card hover effects.
- Button interaction feedback.
- Animated tab transitions.
- Modal entrance and exit animations.
- Dashboard content transitions.
- Animated counters where appropriate.
- Smooth chart and data transitions.

Use spring-based transitions selectively.

Avoid unnecessary bouncing, spinning and exaggerated movement.

## 4.4 Premium landing-page motion

The landing page should have more sophisticated visual storytelling than the internal dashboard.

Consider:
- Sticky visual sections.
- Layered image transitions.
- Subtle background movement.
- Carefully sequenced text reveals.
- Smooth section transitions.
- Interactive service discovery.
- Depth through layered imagery.

Use advanced effects only where they improve the experience.

## 4.5 Performance and accessibility

Motion must not compromise performance.

Requirements:

- Respect `prefers-reduced-motion`.
- Avoid excessive animation loops.
- Avoid layout shifts.
- Prefer transform and opacity animations.
- Avoid unnecessary JavaScript scroll listeners.
- Ensure keyboard navigation remains functional.
- Maintain good mobile performance.

Do not introduce a heavy animation library without a clear reason.

# 5. ENGINEERING ARCHITECTURE

Use modular feature-based architecture.

Separate:

- UI components.
- Business logic.
- Domain models.
- Data access.
- Application configuration.
- Authentication simulation.
- Booking workflows.
- Transaction processing.

The service-charge engine must be independent of UI components.

Booking status transitions must be validated.

Monetary calculations must avoid floating-point precision errors.

Use centralized design tokens and shared components.

Avoid giant page components and duplicated business logic.

# 6. DATA AND DEMO ENVIRONMENT

The initial demonstration should use:

- Seeded mock data.
- Typed domain models.
- Repository interfaces.
- Local persistence where appropriate.
- Mock authentication.
- Preconfigured customer, provider and administrator accounts.

Do not scatter localStorage access across components.

Keep mock data deterministic and internally consistent.

Dashboard metrics must derive from the demonstration records.

All simulated transactions must be clearly identified as simulated.

The architecture should permit a future database implementation without requiring a complete UI rewrite.

# 7. CORE PRODUCT MODULES

Follow the complete requirements in `docs/PRD.md`.

The implementation must include:

- Public marketplace.
- Customer workspace.
- Provider workspace.
- Administrator console.
- Service categories.
- Provider profiles.
- Service listings.
- Booking management.
- Configurable service-charge engine.
- Simulated checkout.
- Transaction records.
- Analytics dashboards.
- Guided onboarding.

Implement functional user journeys rather than static screen mockups.

# 8. PROJECT DOCUMENTATION

Create and maintain:

```text
docs/
├── project_scope.md (Already exists)
├── SYSTEM_ARCHITECTURE.md
├── DATABASE_SCHEMA.md
├── DEMO_SCOPE.md
├── IMPLEMENTATION_PLAN.md
├── ASSET_MANIFEST.md
└── DESIGN_SYSTEM.md
```

Document architectural decisions and deviations from the specification.

# 9. IMPLEMENTATION PHASES

## Phase 1 — Foundation

- Initialize Next.js.
- Configure dependencies.
- Configure TypeScript and Tailwind.
- Set up shadcn/ui and Lucide.
- Establish project structure.
- Establish design tokens.
- Configure typography.
- Create documentation.
- Verify development and production builds.

## Phase 2 — Visual Assets and Design System

- Research and source images.
- Download approved assets.
- Optimize images.
- Create asset directories.
- Create the asset manifest.
- Establish reusable visual components.
- Configure Motion.
- Configure Lenis if compatible.
- Establish responsive design patterns.

## Phase 3 — Domain Foundation

- Define domain models.
- Create seeded data.
- Create repository interfaces.
- Implement mock authentication.
- Implement role-based navigation.
- Implement booking and transaction business logic.

## Phase 4 — Marketplace

- Build the landing page.
- Build marketplace discovery.
- Build categories.
- Build service listings.
- Build service details.
- Build provider profiles.
- Implement search and filtering.

## Phase 5 — User Workspaces

- Build customer dashboard.
- Build provider dashboard.
- Build administration console.
- Implement all relevant navigation and actions.

## Phase 6 — Transaction Engine

- Implement booking lifecycle.
- Implement provider acceptance and rejection.
- Implement configurable service charges.
- Implement simulated checkout.
- Implement transaction records.
- Implement transaction history.

## Phase 7 — Motion and Experience Refinement

- Implement scroll-triggered animations.
- Refine page transitions.
- Refine hover interactions.
- Implement guided walkthroughs.
- Improve responsive motion behavior.
- Audit visual consistency.

## Phase 8 — Quality Assurance and Deployment

- Test user journeys.
- Verify image loading.
- Verify asset licensing documentation.
- Check mobile layouts.
- Run linting.
- Run TypeScript checks.
- Run tests.
- Run production build.
- Resolve errors.
- Prepare Vercel deployment.

# 10. QUALITY REQUIREMENTS

The following are non-negotiable:

- No broken images.
- No placeholder image URLs in the final demonstration.
- No missing icons.
- No dead buttons.
- No fake navigation.
- No inconsistent typography.
- No unnecessary animation.
- No unresponsive sections.
- No misleading transaction metrics.
- No unverified claims of functionality.
- No unexplained dependencies.
- No unlicensed externally sourced imagery.

The application must feel complete and professionally engineered.

# 11. EXECUTION RULES

Work in controlled phases.

At the end of every phase:

1. Report what was implemented.
2. List created and modified files.
3. Report asset downloads and sources where relevant.
4. Report validation results.
5. Identify incomplete work.
6. Update the implementation plan.
7. Identify any technical blockers.

Do not attempt to implement the entire platform in one massive generation.

Do not silently skip failed checks.

If a tool, package or external source is unavailable, report the limitation and use an appropriate alternative.

# 12. FIRST SESSION INSTRUCTIONS

For the first session:

1. Inspect the working environment.
2. Initialize the new ServeHub Next.js project.
3. Configure the foundational dependencies.
4. Create the documentation files.
5. Establish the initial project architecture.
6. Establish the initial design system.
7. Verify that the development server works.

Do not build every product module immediately.

After initialization, report:

- Exact project location.
- Installed dependencies.
- Project structure.
- Documentation created.
- Initial design decisions.
- Validation results.
- Remaining initialization tasks.

Then wait for the next implementation instruction.

**Final engineering objective:** Build ServeHub as a visually rich, smooth, interactive and professionally engineered marketplace demonstration. Automate asset sourcing and integration. Do not leave image collection, icon integration, visual organization or animation implementation as manual work for the project owner.