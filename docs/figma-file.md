# The Eitri Figma file, page by page

The skill is built from the Eitri UX/UI Figma file. This page shows how that file is organised, what each page holds and what the screenshots in this repo come from. Colors in the file are paint styles (Neutrals/* and Heat Palette/*); there are no variable libraries.

## Structure

| Group | Pages | What lives there |
|---|---|---|
| Front | Cover, Read me, Inventory | Entry point, naming and flow legend, index of every page |
| Foundations | Colors, Typography, Spacing & Grid, Effects & Radius, Icons, Motion | Paint styles, type scale (Climate Crisis, Manrope, Roboto Mono), 4px spacing, breakpoints, square corners, glow and elevation, icon set, welcome animation |
| Components | Buttons & CTA, Inputs & Controls, Cards, Navigation, Overlays, Workspace | One page per family, each component set on exactly one page |
| Patterns | Responsive components | Mobile, tablet and laptop versions of components |
| Flows | Flow map, Flow Desktop 1440, Laptop 1024, Tablet 768, Mobile 390, Annotation kit | The whole journey with arrows, numbered steps and notes, clickable per breakpoint |
| Research, Archive | Market Analysis, Inspo & Research, Raw imports | Not used by product screens |

## Screenshots

### Cover and Read me
![Cover](images/01-cover.png)
Cover frame. The Read me page explains the page groups, how colors and spacing are used, and the flow legend.

![Read me](images/02-read-me.png)

### Inventory
![Inventory](images/03-inventory.png)
Every page with its purpose and the component sets on it.

### Foundations: Colors
![Colors](images/04-colors.png)
Neutrals from BG - Void (#080808) to White, and the Heat Palette from Ember to Core Glow, plus the Ember to Core Glow gradient.

### Components: Buttons & CTA
![Buttons and CTA](images/05-buttons-cta.png)
CTA, Explore more, Practice, Back, Continue and Go to project, each with Default, Hover, Pressed and Disabled states.

### Flow map
![Flow map](images/06-flow-map.png)
Five stages from landing to workspace. Orange arrow is the main path, silver dashed a branch, grey dotted a way back. Returning users skip onboarding and the offer.

### Annotation kit
![Annotation kit](images/07-annotation-kit.png)
Note (kinds Screen, Why, Trigger, Edge case, Decision, State; flows use Screen only), Arrow label, Step badge, Lane heading and the three arrow styles. Used only on flow pages, never inside a product screen.

### Flow: Desktop 1440
![Desktop flow](images/08-flow-desktop-1440.png)
16 screens: landing and cookie consent, authentication (sign in, sign up, forgot password, email sent), five onboarding steps, the offer and the workspace (profile, project description, project build, settings). Arrows show where each CTA leads with the user action written on the arrow, badges give the reading order and the single note under every screen says what the screen is. The same journey exists at 1024, 768 and 390, and every page is a click-through prototype.

### Flow: Mobile 390
![Mobile flow](images/09-flow-mobile-390.png)
The same journey for phones, with the same notes and arrows.

## Using the file with the skill

- Tokens in `plugins/eitri/skills/eitri-design/assets/tokens.css` and `tokens.json` match the paint styles in the file.
- `plugins/eitri/skills/eitri-design/references/flows-and-annotation.md` describes how to document a new flow in the same style.
- `plugins/eitri/skills/eitri-design/scripts/verify.cjs` checks generated HTML for token colors, allowed fonts and square corners.
