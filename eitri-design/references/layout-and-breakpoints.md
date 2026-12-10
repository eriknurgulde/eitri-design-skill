# Layout and Breakpoints (mobile first, scale up)

Design the 390 mobile screen first (`mobile.md`), then adapt **up**. Never design desktop first and squeeze it down.

## Breakpoints

| Name | Frame | Covers | Device chrome | Layout mode |
|---|---|---|---|---|
| **Mobile** | **390** × 844 | 320–767 | iPhone app: 47 status bar, 34 home indicator | Mobile |
| Tablet | 768 × 1024 | 768–1023 | iPad app: 24 status bar, 20 home indicator | Tablet |
| Laptop | 1024 × 768 | 1024–1279 | Browser, no chrome | Laptop |
| Desktop | 1440 × 1024 | ≥ 1280 | Browser, no chrome | Desktop |

In Figma, set each page frame's **Layout** variable mode to its breakpoint so `page-padding`, gaps and `Responsive/*` text follow automatically. CSS (`tokens.css`) is already mobile-first with `min-width` media queries.

## Grid and containers

| | Mobile 390 | Tablet 768 | Laptop 1024 | Desktop 1440 |
|---|---|---|---|---|
| Side padding | 20 (350 content) | 32 (704) | 40 (944) | 80 (1280) |
| Columns | 1 | 2 (cards), forms centered ≤ 560–600 | 2–3, sidebar kept when logged in | 3–4, ~273 sidebar when logged in |
| Text measure | full width | ≤ 560–640 | ≤ 640 | ≤ 720 |

Everything is auto layout: Fill for flexible widths, Hug for content, Fixed only for icons, badges and tap targets.

## Adaptation rules (mobile → larger)

| Mobile 390 | Tablet 768 | Laptop 1024 | Desktop 1440 |
|---|---|---|---|
| Logo-only header + logged-out bottom tab bar | Same app shell, iPad chrome | Top nav: logo + links + Sign In (Outline) | Same |
| App bottom nav (logged in) | App bottom nav (iPad) | Left sidebar tree (Roboto Mono) | Sidebar ~273px |
| Top app bar (back + title + more) | Same | Breadcrumb (mono) + page title; back becomes breadcrumb | Same |
| Action bar fixed at bottom | Action bar (iPad) | Primary button inline at the end of the form / in the details panel | Same, or right details panel |
| Bottom sheet (filters, quick actions, confirm) | Bottom sheet or centered dialog | Centered 480 dialog or side panel | Same |
| Single-column card stack | 2×2 grid | 2×2 or 3 columns | 4 columns |
| Horizontal carousels (work, recommended) | Horizontal scroll | Row | Row |
| Stacked stat tiles (2-up) | 3–4 in a row | Row | Row |
| Vertical process timeline (one gradient line) | Horizontal timeline | Horizontal timeline | Glowing path |
| Details + CTA right after the header, then long content | Details panel after header | Stack: details after header | Main + right details panel |
| Chart summary text above chart | Chart card below cards row | Cards left, chart right | Same |
| Settings: one column, danger-zone buttons side by side 44px | 1 column | 2 columns | 2 columns |
| Pricing: stacked plan cards | Stacked, max 560 | 3 compact columns | 3 columns |
| Cookie bottom sheet over scrim | Full-width bottom bar | Bottom bar | 420 card bottom-right |
| Toast under the top app bar | Same | Top-right | Top-right |
| Pressed states | Pressed | Hover + pressed | Hover + pressed |

Keep every feature from mobile at every size; larger screens show more at once, they don't add hidden features.

## Type scaling cheat sheet (mobile → desktop)

| Role | 390 | 768 | 1024 | 1440 |
|---|---|---|---|---|
| Hero headline | 38 | 72 | 96 | ~119 |
| Display (DO IT.) | 44 | 84 | 96 | 108 |
| Display (YOUR CAREER) | 32 | 64 | 60 | 72 |
| Section heading (H2) | 24 | 36 | 40 | 40 |
| Card / item title | 17 | 22 | 22 | 24 (T1 18 for list items) |
| Body | 14 | 16 | 16 | 16 |
| Mono label | 12 | 13 | 13 | 14 |

## Viewport heights for first-screen decisions

Mobile 844 (and 667 for iPhone SE), tablet 1024, laptop 768, desktop 1024. The first screen at every size must show what this is, the one action, and the CTA.
