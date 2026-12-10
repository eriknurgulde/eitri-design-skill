---
name: eitri-design
description: Design or code anything in the Eitri visual language (dark industrial "learn by doing" career platform; near-black #080808, heat palette Ember to Core Glow, Climate Crisis + Manrope + Roboto Mono, 0px radius, no light mode). Use for any Eitri screen, component, state sheet, landing/auth/onboarding/pricing/workspace page, marketing asset, prototype flow or flow annotation, in Figma, HTML/CSS, React or other media, at 1440, 1024, 768 or 390. Trigger on "Eitri", "forge/heat palette UI", or edits to existing Eitri designs.
---

# Eitri Design Skill

Eitri helps people stop studying and start doing: realistic projects, mentors, and a portfolio of real work. The UI is a **forge at night**: near-black workspace, hot orange/ember accents, heavy display type, mono "spec sheet" labels, square geometry.

Always follow this file. Load references only as needed:

| File | Load when |
|---|---|
| `references/tokens.md` | Any type style, spacing, border, effect or motion value (full per-breakpoint scales) |
| `references/components.md` | Buttons, cards, navigation, forms, overlays, any reusable UI |
| `references/states.md` | Building or documenting interactive states (matrix with exact token values) |
| `references/layout-and-breakpoints.md` | Layout, grids, adapting 1440 / 1024 / 768 / 390 |
| `references/flows-and-annotation.md` | Prototype flows, swimlanes, step badges, note cards, arrow legend |
| `references/patterns-and-voice.md` | Page sections, product flows, copy |
| `references/figma-source.md` | Working in the Eitri Figma file (pages, component sets, styles) |
| `assets/tokens.css`, `assets/tokens.json` | Implementing in code or importing tokens |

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

- **Climate Crisis**: big uppercase display words only (`DO IT.`, `YOUR CAREER`, onboarding questions, `PRO` / `PRO+` wordmarks). Never body.
- **Manrope** (400/500/700/800): everything else. Headings ExtraBold UPPERCASE, titles Bold, body Regular, labels Medium, buttons Bold.
- **Roboto Mono** (400/500): small uppercase meta labels, tags, counters, section indices (`01 / CONTEXT`).

In code, `font-family` lists name only these three, optionally followed by the generic `sans-serif` / `monospace`. Never Inter, Arial, Roboto (non-mono), `system-ui`, Georgia. Scale per breakpoint: `references/tokens.md`.

## Non-negotiable rules

1. **Dark only.** No light mode or light theme; never ship `prefers-color-scheme: light`. Page `#080808`; surfaces step Graphite 00 → Graphite 01 → Iron.
2. **Heat is the only accent family.** Primary action is Forge Orange. No blue/green/purple; success, links, toggles and errors use heat colors, paired with an icon or text (never color alone).
3. **One continuous gradient**: Ember → Core Glow. No other gradient (no purple-blue, no generic orange-pink, no white-to-grey sheen), never split.
4. **Square geometry**: `border-radius: 0` on cards, buttons, inputs, tags, panels, sheets, images, focus outlines. Only circles (step badges, avatars, toggle knobs) and system pills (camera island, home indicator; mark them `data-system="pill"`) are round.
5. **Depth from surface steps and 1–2px borders** (Iron, Steel, Forge Red); heat glows only where the source design uses them (hero/auth). No drop shadows on cards.
6. **Use the tokens**: every color from the table, every text from a named style for its breakpoint, icons only from the Eitri set. In HTML, browser defaults leak non-token colors (black text and checkbox/input `color`, white fields, blue accents, default `<a>` blue, `fill`/`stroke` black). Start every file with the reset in `assets/tokens.css` (`color-scheme: dark`; `button, input, select, textarea { font: inherit; color: inherit; }`; `a { color: inherit }`) and set `color` explicitly on every form control and SVG.
7. **Touch**: tap targets ≥ 44 (48 for primary mobile controls), 8px gap between targets, mobile input text 16px.
8. **Every interactive element has the states in the matrix**; nothing is hover-only on touch.
9. **Copy is short, imperative, about real work** (`patterns-and-voice.md`): *Stop studying. Start doing.*

## Component state matrix

Figma has Default / Hover / Pressed / Selected / Active / Disabled. **Focus, Error and Loading are not in the Figma file**: they are defined here from existing tokens only; call them "proposed" when documenting. Detail and per-component specs: `references/states.md`.

| Component | Default | Hover | Pressed | Focus | Disabled | Error | Loading |
|---|---|---|---|---|---|---|---|
| Primary button | Forge Orange fill, White label | Hot Orange | Hot red | 2px Core Glow outline, 2px offset | Iron fill, Steel label | n/a | orange kept, label `LOADING_` (mono), inert |
| Secondary button | Ash fill, Iron label | Silver fill | Steel fill | outline | as primary | n/a | as primary |
| Outline button | 1px Steel border, Silver label | Graphite 01 fill, Forge Red border | Graphite 00 fill | outline | as primary | n/a | as primary |
| Icon button / nav link | Silver / Ash | Iron fill / White | Graphite 00 / Steel | outline | Steel | n/a | n/a |
| Text field | Iron fill, Steel placeholder | 1px Steel border | n/a | 2px Forge Orange border | Graphite 00 fill, Steel text | 2px Hot red border + Hot red mono message + icon | n/a |
| Option card | Graphite 00, 1px Iron | Graphite 01, Steel border | Graphite 01 | outline | Steel text | n/a | n/a |
| Option card, selected | Graphite 01, 2px Forge Orange border, orange check | keep | keep | outline | n/a | n/a | n/a |
| Checkbox / toggle | Steel-border box / Iron track, on = Forge Orange | Iron fill | n/a | outline | Iron | Hot red border | n/a |
| Tag | Theory: Iron border, Ash text; Practice: Silver fill, Forge Orange text | Practice: White fill, 2px Forge Orange border, Hot Orange text | n/a | outline | n/a | n/a | n/a |
| Card (role/plan/work) | Graphite 00 | Graphite 01 | n/a | outline | n/a | n/a | Graphite 01 skeleton blocks |

Transitions: hover 300ms ease-out (200ms for nav links and icon buttons), press 200ms. Mobile/tablet: pressed is required, hover optional.

## Breakpoint rules

| Frame | Side pad | Chrome | Type step | Layout |
|---|---|---|---|---|
| 1440 desktop | 80 (content 1280) | Browser; sidebar 273 when logged in | Hero 119, display 108 / 72 | 4-col cards, 3-col pricing |
| 1024 laptop | 40 | Browser; sidebar kept | Hero 96, display 96 / 60 | 2×2 cards, 3-col compact pricing |
| 768 tablet | 32 | iPad app: status bar 24, home 20, bottom nav | Hero 72, display 84 / 64 | Forms max 560–600, pricing stacked max 560 |
| 390 mobile | 20 | iPhone app: status bar 47, home 34, bottom nav | Hero 38, display 44 / 32 | One column, full-width buttons, holds at 320 |

Each breakpoint is its own self-contained flow (no links across breakpoints). Collapse into tabs, carousels or stacks; never delete content. More: `layout-and-breakpoints.md`.

## Flow and annotation (summary)

Documenting a prototype: one **swimlane per journey** (Landing, Auth, Onboarding, Workspace) per breakpoint, frames left to right in step order; **numbered step badges** (circle, Graphite 01 fill, 3px heat ring, Roboto Mono number) above each frame; **note cards** (Graphite 00, 1px Iron, mono title) below frames for rules, states and copy; fixed **arrow legend**: primary = 2px Forge Orange solid; branch = 2px Hot Orange dashed; error = 2px Hot red dashed labelled `ERR`; back = 1px Ash solid with an arrow-left head. Annotation sheets are dark, square and tokenized like everything else. Spec: `references/flows-and-annotation.md`.

## Anti-patterns (reject on sight)

- Rounded corners on anything but circles and system pills; pill buttons; soft cards.
- Light mode, white or grey page backgrounds, `prefers-color-scheme: light`, solid `#fff` / `#000`.
- Generic gradients (blue-purple, orange-pink, white-to-grey), segmented heat gradients, non-heat glows.
- Wrong fonts: Inter/Arial/Roboto/system fonts as UI face; Climate Crisis for body; Manrope or mono for big display words; mixed-case headings.
- Drop shadows on cards, glassmorphism outside the auth panel, emoji or stock icons, invented hex values.
- Color as the only state signal; hover-only affordances on touch.
- Hype copy, passive voice, lorem ipsum, headlines over 6 words.

## Workflow

1. Identify breakpoint(s); mobile/tablet are **app screens** with status bar, home indicator, fixed bottom nav or action bar.
2. Pick the page pattern (`patterns-and-voice.md`); compose from `components.md` before drawing anything new.
3. Apply the breakpoint type scale and spacing; add the full state set.
4. Wire flows per breakpoint; annotate per `flows-and-annotation.md`.
5. Run the checklist. When producing code, also script-check computed colors, font families and radii.

## Pre-delivery checklist

- [ ] Every color is in the token table (or an allowed alpha derivation); background `#080808`
- [ ] Only Climate Crisis, Manrope, Roboto Mono (status-bar chrome excepted), each in its role
- [ ] `border-radius: 0` except circles and system pills; no light mode; no card shadows
- [ ] Gradient, if any, is the single continuous Ember → Core Glow
- [ ] States per matrix (hover, pressed, focus, disabled; error/loading where relevant)
- [ ] Tap targets ≥ 44, mobile inputs 16px; mobile/tablet frames have status bar, home indicator, bottom nav or action bar
- [ ] Primary CTA is Forge Orange with a trailing ↗ (Core Glow) on forward moves
- [ ] Copy short and imperative; flow docs have swimlanes, numbered badges, legend
