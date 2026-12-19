---
name: eitri-design
description: 'v1.3.0. Mobile-first design system of Eitri, a dark, industrial "stop studying, start doing" career platform (heat palette on near-black #080808, Climate Crisis display, Manrope UI, Roboto Mono labels, square corners, no light mode). Use to design, mock up, extend or code any Eitri screen, component, prototype or marketing asset in Figma, HTML/CSS or React, from 390 mobile up to 768, 1024 and 1440. Also use when the user wants this heat/forge look for another effort-driven product (gym or training app, combat sports, bootcamp, maker space, BBQ or coffee brand, night event, dev tool, on-call dashboard): the result must read as that product, not as Eitri. Enforces a quality bar (one hero per screen, real domain content, real components) and bans AI slop (emoji, hype copy, template layouts). Flow to design: lays out a feature as mobile and web Figma sections from its brief and FigJam flowchart. Not for light-mode, healthcare or calm wellness, kids, or red/green finance products.'
---

# Eitri Design Skill

Eitri helps people stop studying and start doing. The interface feels like a **forge at night**: a near-black workspace, hot orange/ember accents that rise with effort, heavy display type, mono "spec sheet" labels, and square, no-nonsense geometry. **Design mobile first**: the 390 app screen is the primary canvas; larger breakpoints are adaptations of it.

Two promises on every run: the result **looks designed** (a clear hero, real components, one deliberate visual moment), and it **fits the product it was made for** (the target file's or codebase's own components, the product's real content and vocabulary). Nothing that looks machine-made ships: no emoji, no hype copy, no template layouts. How: `references/quality-bar.md`.

## Style identity

**What it is:** *Industrial dark* or *forge* style, a heat-accented, near-brutalist take on dark UI. It sits between techwear/utility design (spec-sheet labels, hard edges, measured data) and the warmth of fire (an ember-to-white-hot palette that "heats up" with progress). Think of a workshop at night, with the furnace as the only light.

**Emotions it should invoke:**

| Feel | Comes from |
|---|---|
| **Determination, grit**: "I'm here to work" | Imperative uppercase headlines, ExtraBold type, zero ornament |
| **Heat and momentum**: effort turning into progress | Heat palette that gets hotter with level/progress; the continuous gradient |
| **Focus**: nothing competes with the task | Near-black canvas, one accent, one primary action per screen |
| **Credibility, craft**: this is real work, measured | Roboto Mono spec labels, numbers, square precise geometry |
| **Respect**: honest, never hype | Short direct copy, encouraging without exclamation marks |

**Personality:** direct, tough, honest, focused, warm underneath. A good coach or a senior engineer: demanding, but on your side.

**Feels like:** a forge, a garage after hours, a strength gym at 6 a.m., motorsport telemetry, a techno poster, a blueprint.
**Never feels like:** cozy, cute, pastel, bubbly, corporate-blue, luxurious-soft, clinical-white.

**Influences:** blacksmithing and heat-treat color charts, industrial spec sheets and labels, terminal/CLI UIs, Swiss uppercase typography, climate "warming stripes" (Climate Crisis typeface), sports performance dashboards.

**Use cases:** Eitri itself (learn by doing, careers, portfolios) and any **effort-driven** product: gyms and training apps, combat sports, endurance, bootcamps and trade schools, hackathons, maker spaces, garages and motorsport, fire-driven food (BBQ, hot sauce, coffee roasting), night events, developer tools and on-call dashboards, habit/streak trackers. Poor fit for healthcare, calm wellness, kids, light-mode or red/green finance. Full map and adaptation steps: `references/use-cases.md`.

Load the reference you need:

| File | Load when |
|---|---|
| `references/quality-bar.md` | **Always.** Fit the project, per-screen recipes, the AI-slop ban list, the gate |
| `references/imagery.md` | **Always for screen work.** The per-project visual kit: custom domain icons, one motif, image fields, object vectors, bans |
| `references/mobile.md` | **Always for screen work.** App shell, safe areas, thumb zone, navigation, sheets, forms, keyboard, 320–430 widths |
| `references/tokens.md` | Any color, theme mode, type style, spacing, radius, effect or motion value |
| `references/components.md` | Building or placing any component (Figma sets, CSS classes, icons) |
| `references/states.md` | Building or documenting interactive states (matrix with exact token values) |
| `references/layout-and-breakpoints.md` | Scaling a mobile screen up to 768 / 1024 / 1440 |
| `references/patterns-and-voice.md` | Page sections, product flows, copy |
| `references/use-cases.md` | Applying Eitri to a non-Eitri product (gym, food, events, dev tools...) or judging fit |
| `references/flows-and-annotation.md` | Prototype flows, swimlanes, step badges, notes, arrow labels |
| `references/arrows.md` | Drawing flow arrows: cloning a connector pasted from FigJam, or plain vectors |
| `references/figma-source.md` | Working in Figma: bootstrap scripts, the original Eitri file, theme binding |
| `assets/tokens.json`, `assets/tokens.css` | Implementing in code; single source of truth for tokens |
| `assets/code/components.css`, `assets/code/gallery.html` | Ready-to-use CSS components and a live gallery |
| `assets/icons/` | SVG line icons (`*.svg`, `sprite.svg`, source `icons.json`); the only icons allowed |
| `assets/figma/` | Figma bootstrap scripts `01`–`04` (run with `use_figma`) |
| `scripts/verify.cjs` | Checking generated HTML: tokens, fonts, radius, light mode, slop |

## Token table (the only colors you may use)

Figma styles `Neutrals/…` and `Heat Palette/…`. In HTML use these hex values (or the `assets/tokens.css` variables). Nothing else.

| Group | Style name | Hex | CSS var | Main use |
|---|---|---|---|---|
| Neutral | BG - Void | `#080808` | `--eitri-void` | Page bg, header, status bar |
| Neutral | Cards - Graphite 00 | `#181818` | `--eitri-graphite-00` | Cards, panels, sheets, bottom nav |
| Neutral | Active - Graphite 01 | `#202020` | `--eitri-graphite-01` | Hover/selected/featured surface |
| Neutral | Disabled - Iron | `#343434` | `--eitri-iron` | Inputs, dividers, borders, disabled fill |
| Neutral | Muted - Steel | `#666666` | `--eitri-steel` | Placeholder, outline border, disabled text |
| Neutral | Secondary - Ash | `#999999` | `--eitri-ash` | Secondary text, inactive nav, secondary button |
| Neutral | Primary - Silver | `#D4D4D4` | `--eitri-silver` | Body text, light tag fill |
| Neutral | Heading - White | `#F5F5F2` | `--eitri-white` | Headings, primary text, label on orange |
| Neutral | Hover Heading - Heat | `#FFF8E8` | `--eitri-heat-tint` | Heading hover tint |
| Heat | Ambient - Ember | `#4A0804` | `--eitri-ember` | Glows, tinted panels, gradient start |
| Heat | Deep Ember | `#700D06` | `--eitri-deep-ember` | Step 1 ring |
| Heat | Active - Forge Red | `#A51D0B` | `--eitri-forge-red` | Emphasis/featured border, step 2 |
| Heat | Hot red | `#D63212` | `--eitri-hot-red` | Pressed primary, Pro button, error |
| Heat | Brand - Forge Orange | `#F04A16` | `--eitri-forge-orange` | **Primary CTA**, active nav, labels, focus |
| Heat | Hot Orange | `#FF741C` | `--eitri-hot-orange` | Primary hover, highlight words, Pro+ |
| Heat | Almost - Incandescent | `#FF9D2E` | `--eitri-incandescent` | Step 3, Pro+ hover |
| Heat | Max - White-hot | `#FFD56A` | `--eitri-white-hot` | Step 4, gradient highlight |
| Heat | Core Glow | `#FFF1C2` | `--eitri-core-glow` | CTA arrow icon, gradient end, focus ring |

**Gradient** `Heat Palette/Gradient - Ember → Core Glow`: all nine heat hexes in the order above, linear, evenly spaced. Always whole, never segmented.

**Allowed derivations**: a token color at reduced alpha (glows, scrims, tints, e.g. `rgba(240,74,22,.2)`); a black scrim `rgba(0,0,0,.5)`; the auth glass panel fill `#636363` at 27% (the single non-token value in the Figma file). Pure `#fff` / `#000` as solid colors are forbidden. Status-bar text in code uses Manrope SemiBold (Inter exists only in the Figma status-bar component; the verifier rejects it).

## Fonts (three, each with one job)

- **Climate Crisis**: a header face. One per screen at most, on the page's main header word (`DO IT.`, `MENU`, an onboarding question, `PRO` wordmark). Never for numbers, prices, stats, codes, timers, labels, buttons, list titles or body: those are Manrope ExtraBold.
- **Manrope** (400/500/700/800): everything else. Headings ExtraBold UPPERCASE, titles Bold, body Regular, labels Medium, buttons Bold.
- **Roboto Mono** (400/500): small uppercase meta labels, tags, counters, section indices (`01 / CONTEXT`).

In code, `font-family` lists name only these three, optionally followed by the generic `sans-serif` / `monospace`. Never Inter, Arial, Roboto (non-mono), `system-ui`, Georgia. Scale per breakpoint: `references/tokens.md`.

## Non-negotiable rules

1. **Mobile first.** Start every screen at 390×844 as an app screen (status bar, content, fixed bottom nav or action bar, home indicator). Check it still works at 320 and 430. Only then adapt up (see `layout-and-breakpoints.md`).
2. **Dark only.** Page background is `BG - Void #080808`. Surfaces step up Graphite 00 `#181818` → Graphite 01 `#202020` → Iron `#343434`. No light surfaces.
3. **Heat is the only accent family.** Accents come from the Heat Palette (Ember → Core Glow). The primary action color is the Theme `primary` role (Forge Orange `#F04A16` in the default Forge mode). No blues, greens or purples; success, warning, error and info use heat colors + an icon + a word (see `tokens.md` › States).
4. **One continuous brand gradient**, Ember → Core Glow through all nine heat colors. Never split it; draw one shape across many elements.
5. **Three typefaces, one job each.** Climate Crisis: the page header word only, one per screen; numbers and prices are Manrope ExtraBold. Manrope: everything else (headings ExtraBold UPPERCASE, titles Bold, body Regular, labels Medium). Roboto Mono: small uppercase meta labels, counters, indices (`01 / CONTEXT`, `LEVEL 3 · HARD`); type them in CAPS.
6. **Square geometry.** 0 radius on cards, buttons, inputs, sheets, tags, badges. Only circles (avatars, dots, step badges, toggle knobs) and system pills (Dynamic Island, home indicator) are round.
7. **No decoration for its own sake.** Depth from surface steps and 1–2px borders. No drop shadows. Heat glow only along a progress line or as the Eitri sign-in backdrop, never behind a header or hero.
8. **Use tokens, never raw values.** In Figma bind colors to the `Theme` variables (or Eitri color styles), spacing to `space/*` / `Layout` variables, text to named text styles. In code use `tokens.css` variables and start every file with its reset (`color-scheme: dark`; form controls `font: inherit; color: inherit`; `a { color: inherit }`) so browser defaults don't leak black text, white fields or blue links. No new colors, fonts, radii or icons outside the set.
9. **Touch first.** Tap targets ≥ 44×44 (48 for primary mobile controls, 52 for the main CTA), ≥ 8px apart, inputs 16px text, primary actions in the bottom third (thumb zone).
10. **Every interactive element has states.** Mobile/tablet: Default → Pressed (and Active/Selected where relevant). Desktop/laptop add Hover (smart animate ease-out 150ms; cards 200ms). Focus ring (proposed): 2px Core Glow outline, 2px offset. Nothing hover-only.
11. **Copy is short, direct, about real work.** Imperative headlines ≤ 6 words, body ≤ 2 sentences, buttons 1–3 words + ↗ for forward moves.
12. **Fit the product, look designed, no slop.** Read the target file or codebase first and reuse what it has; fill screens with the product's real content; give every screen one hero, one primary action and one visual moment; give each project its own icons, motif and imagery (`references/imagery.md`); never use emoji, hype words or template layouts. Spec and gate: `references/quality-bar.md`.

## Component state matrix

Figma has State = Default / Hover / Pressed / Disabled on buttons, plus Chosen on Choice (option card), Tick on Checkbox, On on Toggle, Hover only on cards. **Focus, Error and Loading are not in the Figma file**: they are defined from existing tokens only; call them "proposed". **Text field and Tag are spec only (no component set in Figma yet).** Full matrix and per-state hexes: `references/states.md`.

| Component | Default | Hover | Pressed | Disabled |
|---|---|---|---|---|
| CTA (primary) | Forge Orange fill, White text | Hot Orange | Forge Red | Iron fill, Steel text |
| Back Button | Graphite 01 fill, Ash text | Iron | Graphite 00 | Iron fill, Steel text |
| Continue Button (Free / Pro / Pro+) | Ash / Hot red / Hot Orange | Silver / Forge Orange / Incandescent | Steel / Forge Red / Forge Orange | Iron fill, Steel text |
| Explore more | Ash fill, Iron text | Silver fill, Forge Orange text | Ash fill, Forge Orange text | Iron fill, Steel text |
| Practice | Silver fill, Forge Orange text | White fill, Hot Orange text | Ash fill | Iron fill, Steel text |
| Go to project (30px icon) | Silver | White | Ash | Iron fill, Steel icon |
| Choice (option card) | Ash fill; Chosen = Silver fill + 1px Forge Orange border, ticked | Silver | n/a | Iron fill, Steel text |
| NavBar Item | Default | Hover | Pressed | n/a |
| Card (role / plan / work) | Default | Hover | n/a | n/a |
| Checkbox / Toggle | Tick or On = False / True, click toggles | n/a | n/a | n/a |
| Text field, Tag | spec only, not in Figma yet | | | |

The bootstrap library (`assets/figma`) presses primary to Theme `primary-pressed` (Hot red in Forge mode); the original file's CTA presses to Forge Red. Follow whichever library the target file uses. Focus ring (proposed): 2px Core Glow outline, 2px offset. Transitions in the prototype: hover Smart animate ease-out 150ms, press 100ms, cards 200ms. Mobile/tablet: pressed is required, hover optional.

## Breakpoint rules

| Frame | Side pad | Chrome | Type step | Layout |
|---|---|---|---|---|
| 1440 desktop | 80 (content 1280) | Browser; sidebar 273 when logged in | Hero 119, display 108 / 72 | 4-col cards, 3-col pricing |
| 1024 laptop | 40 | Browser; sidebar kept | Hero 96, display 96 / 60 | 2×2 cards, 3-col compact pricing |
| 768 tablet | 32 | iPad app: status bar 24, home 20, bottom nav | Hero 72, display 84 / 64 | Forms max 560–600, pricing stacked max 560 |
| 390 mobile | 20 | iPhone app: status bar 47, home 34, bottom nav | Hero 38, display 44 / 32 | One column, full-width buttons, holds at 320 |

Each breakpoint is its own self-contained flow (no links across breakpoints). Collapse into tabs, carousels or stacks; never delete content. More: `layout-and-breakpoints.md`.

## Flow and annotation (summary)

Documenting a prototype: one **swimlane per journey** (Landing, Auth, Onboarding, Workspace) per breakpoint, frames left to right in step order; **numbered step badges** (circle, Graphite 01 fill, 3px heat ring, Roboto Mono number) above each frame; exactly **one note** (`Kind=Screen`) under every frame saying what the screen is; **arrow labels** (the `Arrow label` component) on the arrows with the user action; arrows are plain vectors or clones of a connector pasted from FigJam (`references/arrows.md`), never new connectors: orange solid = main path, silver dashed = branch, grey dotted = back. Annotation sheets are dark, square and tokenized like everything else. Spec: `references/flows-and-annotation.md`.

## Anti-patterns (reject on sight)

- Rounded corners on anything but circles and system pills; pill buttons; soft cards.
- Light mode, white or grey page backgrounds, `prefers-color-scheme: light`, solid `#fff` / `#000`.
- Generic gradients (blue-purple, orange-pink, white-to-grey), segmented heat gradients, non-heat glows, gradient text.
- A glow or blurred heat bloom behind a header, hero or success word (in product screens and in other products using this look).
- Wrong fonts: Inter/Arial/Roboto/system fonts as UI face; Climate Crisis for body, numbers, prices, stats or more than one header per screen; Manrope or mono for big display words; mixed-case or Title Case headings.
- Drop shadows on cards, glassmorphism outside the auth panel, stock or off-set icons, invented hex values.
- Color as the only state signal; hover-only affordances on touch.
- **AI slop** (full list in `quality-bar.md`): emoji or pictographs anywhere (UI, data, layer names, notes, FigJam, briefs); `✓ ★ •` as icons; em dashes or exclamation marks in UI copy; hype words (unlock, elevate, seamless); lorem ipsum, "Title", "Item 1", John Doe; the centered-hero-plus-three-cards template; screens of plain text rows; default layer names like `Frame 12`.
- Eitri career copy (mentors, briefs, portfolios) left in another product; generic nouns instead of the product's real content.

## Workflow

0. **Fit the project.** Read the target first: the Figma file's libraries and existing screens, or the codebase's components, tokens, routes and data; the brief if there is one. Pick the domain row in `use-cases.md`. Write the fit note from `quality-bar.md` (product, vocabulary, what heat means, real content, what you reuse, visual kit). Make the visual kit from `imagery.md`: 4-8 custom domain icons, one signature motif, hero images for key screens.
1. **Frame the mobile screen.** 390×844 app frame: Status bar (47) → Top app bar (56) or Large-title bar → scrolling content (20px sides) → fixed App bottom nav (85) **or** Action bar (wizards, forms, detail, checkout) → Home indicator (34). See `mobile.md` for which shell each screen type uses.
2. **Pick the theme, pattern and recipe.** Eitri = Forge; other products take the Theme mode from `use-cases.md`. Page pattern from `patterns-and-voice.md`; per-screen recipe (hero, primary action, key content, visual moment) from `quality-bar.md`.
3. **Compose from components** (`components.md`). Reuse the target's own components first. In Figma, if the file has no Eitri components yet, run the bootstrap scripts first (`figma-source.md`). Build new parts only from tokens and the same anatomy. No screen is built from bare text rows.
4. **Apply mobile type and spacing**: `Mobile/*` text styles (or `Responsive/*` + Layout mode `Mobile`), page padding 20, section gap 56–72, card padding 16–20, card gap 10–12. At least three type steps per screen.
5. **Fill with real content** from the product's domain, consistent across screens. Write copy in the voice (`patterns-and-voice.md`).
6. **Add states and flows.** Pressed states, sheet/dialog flows, empty, loading and error states for every list or form.
7. **Run the gate** (`quality-bar.md` section 5): mechanical slop/token checks, then a 1x screenshot of each screen scored on the rubric. Rework anything below 2 before going on.
8. **Adapt up** only after mobile passes: 768 (tablet app), 1024 and 1440 (web) via `layout-and-breakpoints.md`. Each breakpoint is its own prototype flow.
9. **Annotate** (flows, notes, arrows) only after the screens pass the gate. Then run the checklist.

## Pre-delivery checklist

- [ ] Fit note written; target's components reused; content is the product's own, specific and consistent across screens
- [ ] Every screen: one hero, one primary action in the thumb zone, 2–4 content blocks, one visual moment, three or more type steps
- [ ] Gate passed: `verify.cjs` (HTML) or the Figma scan in `quality-bar.md` lists nothing; every screen scores 2 on every rubric line
- [ ] No emoji, pictographs, em dashes, exclamation marks, hype words or placeholder text anywhere, including layer names, notes and labels
- [ ] Mobile 390 screen exists and is the reference; it works at 320 (no clipped text, no horizontal scroll) and 430
- [ ] Status bar, home indicator, and a fixed bottom nav **or** action bar; content padded so nothing hides behind them (~117px bottom)
- [ ] Tap targets ≥ 44, primary ≥ 48 (52 main mobile CTA), mobile inputs 16px
- [ ] Every color in the token table (or an allowed alpha derivation); background `#080808`; accents only heat / Theme roles
- [ ] States use icon + word, never color alone; Steel only for placeholders, disabled and decoration
- [ ] Only Climate Crisis, Manrope, Roboto Mono, each in its role; headings uppercase; text on named styles
- [ ] `border-radius: 0` except circles and system pills; no light mode; no card shadows; gradient, if any, is the single Ember → Core Glow
- [ ] Primary CTA uses the primary role with a trailing ↗ (Core Glow) on forward moves
- [ ] Pressed states on mobile; hover + pressed on desktop; empty, loading and error states for lists and forms
- [ ] Flow docs: swimlanes, numbered badges, one Screen note per frame, arrow labels, legend

## Laying out a feature: brief, flowchart, section

Use this when building a feature's screens from `eitri-product-brainstorm` output. It applies
`references/flows-and-annotation.md` to one feature; where they differ, that file wins on look,
this section wins on what to build and in which order.

Before building, read `features/<feature>/brief.md` and the FigJam flowchart linked in the brief
(get_figjam). Take screens, codes, labels and transitions from there. No brief or flowchart: ask to
run `eitri-product-brainstorm`; don't build from a feature name alone.

0. Screens before annotation: build every screen to `quality-bar.md` (recipe per screen type, real components, the brief's Hero and Visual moment columns) and pass its gate first. Lanes, notes and arrows around weak screens are wasted work.
1. One feature, one Figma section per platform in the brief, on Void: "<Area> · flows · <width>". Default is two, mobile (390) and web (1440), with the same codes, lanes and arrows; a screen marked `mobile only` or `web only` appears in that section alone. Build and gate 390 first, then adapt each screen to 1440 via `layout-and-breakpoints.md`. Place the web section below the mobile one.
2. Section title top left (x 100, y 40): Manrope ExtraBold uppercase, one line of description in Manrope Silver, breakpoint tag, arrow legend top right.
3. One lane per flowchart frame, top to bottom along the user's path. Lane header as in `flows-and-annotation.md`, with the lane letter: `A / PICK A DRINK`. Screens left to right by step.
4. A branch is its own row under the screen where it starts; its first screen sits in the next column. The next lane starts one column to the right of the previous lane's last main-path frame, in the first row below any branch rows.
5. Every flowchart rectangle is one frame; diamonds, ovals and parallelograms are not frames. A diamond's outcomes go into the labels of the arrows that leave it (`Tapped Pay · declined`). Eitri is dark only: one frame per screen, no light copy. Outline every frame with 1px Iron (stroke outside) so Void screens read on the Void section.
6. Frame name `<Area> / <code> · <name> / <width>` (e.g. `Coffee / B2 · Payment / 390`); states add `/ <State>`. Frame label below the frame in Roboto Mono Ash.
7. Step badge on every frame; the number is the step in its lane, matching the code (B2 → 2). `START` tag on the first frame of each lane.
8. Exactly one `Note` (`Kind=Screen`) under every frame. If the file has no `Note`, `Arrow label` or step badge component, create each once as a local component to the `flows-and-annotation.md` spec and place instances; never hand-draw one-off copies. Title `<code> / <NAME>` in mono; body (max 3 lines): `When: <user action>` and what matters on the screen and why. Open questions stay in the brief, never on screens.
9. Grid: 390 × 844 screens, column step 1100; 768 × 1024, step 1600; 1024 × 768 and 1440 × 1024, step 3400. Row step: tallest frame in the row + 600 (room for the label, note and the arrow down).
10. One arrow per flowchart transition, styled per the legend (main path solid Forge Orange, branch dashed Silver, back dotted grey), with an `Arrow label` carrying the flowchart's label. How to draw them: `references/arrows.md`. Layout first, arrows after. Arrows leave and enter through side edges and turn only inside the column gap; never route down through a frame's bottom edge (the label and note are there). Two verticals in the same gap get separate x positions so they never cross; if two labels collide, slide one along its segment.
10a. State screens from the brief's States column (loading, error, empty) go in the row below their screen, same column, side by side (390: step 500; 1440: step 1640), named `... / <width> / <State>`, with a `STATE · <NAME>` tag above, one Note (`When: ...`) and no flow arrows.
10b. Wire the prototype, it is part of the flow: every forward CTA (and tappable cards or rows that open the next screen) gets `On click → Navigate to` its flowchart target, back arrows go back, desktop sidebar items go to their section, and each section gets a flow starting point named `<Feature> · <width>`. Keep the instance's hover and pressed reactions (`states.md` › Instance reactions rule). Mobile screens whose content is taller than the frame scroll vertically with the status bar, top bar and bottom bar fixed. A diamond can't branch in a prototype: wire the main outcome and say so in the handoff.
11. Data is consistent across all screens (same item, same price). Placeholders like "Title" are a mistake.
12. Added or removed a screen: renumber codes along the path with no gaps, and fix frame names, badges, notes, arrows and labels.
13. Before handing off, click through each flow from its starting point, then check each section, and that both share codes, lanes and transitions: no arrow segment crosses a frame, label or note; no two labels overlap; every flowchart rectangle is a frame and every transition is an arrow; text uses only the three Eitri fonts. Run the Figma scan from `quality-bar.md` on the section, then take one screenshot.
