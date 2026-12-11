# ServeHub Design System

## Identity

ServeHub uses a clean, hospitality-style marketplace language inspired by Airbnb's palette: a white canvas, coral-red as the action/identity color, near-black text, neutral grays, and a coral gradient on primary controls. Layout, typography, and component shapes remain ServeHub's own identity.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#ffffff` | Global canvas |
| Ink | `#222222` | Primary text |
| Accent (text) | `#e00b41` | Links, icons, active nav, focus accents |
| Accent hover | `#c40037` | Pressed/hover accent text |
| Brand gradient | `#e61e4d → #e31c5f → #d70466` | Filled primary buttons and brand mark |
| Accent bright | `#ff385c` | Decorative dots, progress, highlights |
| Surface | `#f7f7f7` | Tinted sections and workspace canvas |
| Muted | `#717171` | Secondary text and metadata |
| Line | `#dddddd` | Dividers and input outlines |
| Success | `#008a05` | Approved/completed/success copy |
| Warning | `#7a4b00` on `#fff8e6` | Demo notices and pending states |
| Danger | `#c13515` on `#fdecea` | Errors and rejected states |
| Info | `#00666b` on `#eef7f8` | In-progress/accepted states |

Tokens are initialized in `src/app/globals.css`; extend them centrally rather than adding one-off colors. Filled controls use `--brand-gradient` (with `--brand-gradient-dark` on hover) so the signature coral stays consistent; accent text uses the darker `#e00b41` for AA contrast on white.

## Typography

- **Display:** Geist Sans through `next/font`, semibold/bold weight, tight but readable tracking.
- **Section headings:** Geist Sans, 600–650 weight with mild negative tracking.
- **Emphasis:** accent-colored sans-serif (no serif italic); keep emphasis sparing so headings still read as product UI.
- **Body/navigation:** Geist Sans; comfortable line height and muted secondary color.
- **Data/technical labels:** Geist Mono for small references and metrics.
- **Readable floor:** supporting copy is 13–16px, compact metadata and uppercase labels are 10–13px. Avoid sub-10px text, including dense dashboard tables and status labels.

## Shape and spacing

- Use an 8px-oriented spacing rhythm, with larger 24/32/48/64px section intervals.
- Search and filter controls are pill-shaped (`999px`), with segmented captions and a circular gradient submit button.
- Cards and controls use 12–16px radii; listing cards are image-first with a 16px image radius and no outer border. Icon tiles use 10–12px radii.
- Prefer thin low-contrast borders and subtle static shadows over heavy elevation.
- Maintain clear focus indicators and WCAG-aware text contrast as interactive components are added.
- Form inputs use 16px text on mobile to avoid browser zoom and keep touch entry readable.

## Simulated signup and onboarding

- `/signup` uses a two-column composition: a sticky narrative panel with demo safeguards, and a bordered form card with a soft shadow.
- Role choice is a `999px` segmented control. Social signup appears as full-width outline pills above an "or sign up with email" divider.
- The fake Google/Apple account chooser is a focused modal with a blurred scrim, one synthetic account, and explicit "Simulated … sign-in" copy.
- `/welcome` uses numbered next-step cards; the recommended first step gets a coral border and tinted wash. The account summary stays in a narrow side card.
- Always state that credentials, OAuth, and payments are simulated near the point of entry.

## Motion and accessibility

- Use short opacity/transform transitions for hover and state changes. The landing hero and category grid use one-shot viewport reveals rather than animating every text element.
- Avoid motion that blocks reading or changes layout geometry.
- Honor `prefers-reduced-motion`; the base stylesheet disables smooth scrolling and shortens transitions in reduced-motion mode.
- Keyboard access, focus states, labels, and semantic HTML take priority over animated decoration.
- Motion's `MotionConfig` follows the operating-system reduced-motion setting; reveal wrappers skip their entrance when reduction is requested.
- Lenis runs at the document root, enables anchor scrolling, stops inertia on internal navigation, leaves touch scrolling native, and honors reduced motion. A restrained `lerp`/duration curve is intentionally not forced onto mobile.

## Responsive layout

- Desktop shell max width: 1192px.
- Tablet uses reduced gutters and compact category grids.
- Mobile uses 18px side gutters, single-column hero, two-column category links, and hidden desktop navigation with persistent demo access.
- Add dashboard-specific responsive navigation and table overflow behavior when those modules are implemented.

## Photography

- The hero uses an authentic service-professional photograph with a dark lower gradient for legible editorial captioning.
- Category discovery uses six distinct, relevant local photos with consistent crops and restrained gradient overlays.
- All sourced raster assets are WebP, downloaded at responsive target dimensions, and rendered with Next.js `Image`; only the above-the-fold hero is priority-loaded.
- Avoid using the profile portrait as social proof until it is tied to an explicitly synthetic provider record.

## Components

shadcn/ui configuration uses the New York style with CSS variables and Lucide icons. Add only needed primitives in `src/components/ui`; feature-owned composed components live under `src/components/marketplace`, `dashboard`, and `shared`.
