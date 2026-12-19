# Eitri Design Tokens

Source of truth: `assets/tokens.json` (code: `assets/tokens.css`). Names below match the Eitri Figma file's color and text styles and the three variable collections the bootstrap creates.

## Figma variable collections

| Collection | Modes | Contents | How to use |
|---|---|---|---|
| **Primitives** | Value | `color/<name>` (18 raw colors), `space/4…104`, `radius/none`, `radius/round` | Hidden from publishing. Alias targets only; don't bind UI to primitives directly (except spacing) |
| **Theme** | Forge · Ember · Spark · Forge AA | 23 semantic color roles (below), each aliasing a primitive | Bind every fill/stroke to a role. Switch a frame's Theme mode to restyle everything inside |
| **Layout** | Desktop · Laptop · Tablet · Mobile | `page-padding`, `section-gap`, `title-gap`, `card-padding`, `card-gap`, `tap-target`, `font/*`, `line/*` | Bind page paddings/gaps; `Responsive/*` text styles read `font/*` + `line/*`. Set the frame mode to the breakpoint |

## Color

### Neutrals (surfaces, text, borders)

| Style | Hex | Use |
|---|---|---|
| Neutrals/BG - Void | `#080808` | Page background, status bar, top app bar |
| Neutrals/Cards - Graphite 00 | `#181818` | Cards, panels, bottom nav, sheets, action bar |
| Neutrals/Active - Graphite 01 | `#202020` | Raised/hover surface, featured card, badges |
| Neutrals/Disabled - Iron | `#343434` | Inputs, dividers, disabled buttons, borders, empty segments |
| Neutrals/Muted - Steel | `#666666` | Placeholders, disabled text, outline-button border. **Decoration only**: 3.1:1 on cards, too low for meaningful text |
| Neutrals/Secondary - Ash | `#999999` | Secondary text, meta, inactive nav (6.2:1 on cards) |
| Neutrals/Primary - Silver | `#D4D4D4` | Body text, light tag fill |
| Neutrals/Heading - White | `#F5F5F2` | Headings, primary text, labels on primary |
| Neutrals/Hover Heading - Heat | `#FFF8E8` | Heading hover tint |

### Heat Palette (accents, in gradient order)

| Style | Hex | Use |
|---|---|---|
| Heat Palette/Ambient - Ember | `#4A0804` | Accent surfaces (mentor/coach panel, error toast), darkest gradient end |
| Heat Palette/Deep Ember | `#700D06` | Heat level 1, step-1 ring |
| Heat Palette/Active - Forge Red | `#A51D0B` | Emphasis borders (featured card), topic tags, heat level 2 |
| Heat Palette/Hot red | `#D63212` | Pressed primary, error border, Ember-mode primary |
| Heat Palette/Brand - Forge Orange | `#F04A16` | **Primary / CTA**, active nav, accents, links, heat level 3 |
| Heat Palette/Hot Orange | `#FF741C` | Primary hover, highlight words, error text, Ember-mode accent |
| Heat Palette/Almost - Incandescent | `#FF9D2E` | Warning, heat level 4, Spark-mode primary |
| Heat Palette/Max - White-hot | `#FFD56A` | Success, heat level 5 |
| Heat Palette/Core Glow | `#FFF1C2` | Arrow icon on primary buttons, brightest gradient end |

> In the original Eitri file the Ash style is named `Neutrals/Secondary -Ash` (missing space). The bootstrap and binder scripts accept both.

### Brand gradient

`Heat Palette/Gradient - Ember → Core Glow`: linear, 9 evenly spaced stops `#4A0804 → #700D06 → #A51D0B → #D63212 → #F04A16 → #FF741C → #FF9D2E → #FFD56A → #FFF1C2`. Always whole and continuous (timelines, progress glows, plan highlights, pull-to-refresh line). Never segment it.

### Theme roles and modes

| Role | Forge (default) | Ember | Spark | Forge AA |
|---|---|---|---|---|
| bg / surface / surface-raised / surface-muted | void / graphite-00 / graphite-01 / iron | same | same | same |
| border / border-strong | iron / steel | same | same | same |
| text-heading / text-body / text-muted | white / silver / ash | same | same | same |
| text-subtle | steel | steel | steel | **ash** |
| secondary / -hover / -pressed / on-secondary | ash / silver / steel / iron | same | same | same |
| **primary** | forge-orange | **hot-red** | **incandescent** | forge-orange |
| primary-hover | hot-orange | forge-orange | white-hot | hot-orange |
| primary-pressed | hot-red | forge-red | hot-orange | hot-red |
| **on-primary** | white | white | **void** | **void** |
| on-primary-icon | core-glow | core-glow | deep-ember | ember |
| **accent** (links, active, labels) | forge-orange | hot-orange | incandescent | forge-orange |
| accent-hover | hot-orange | incandescent | white-hot | hot-orange |
| emphasis (featured borders) | forge-red | hot-red | hot-orange | forge-red |
| accent-surface | ember | ember | deep-ember | ember |

**When to use each mode:**
- **Forge**: Eitri and anything learning, craft, tools, dev.
- **Ember**: deeper and more intense, for gyms, combat sports, fire food, on-call and incidents.
- **Spark**: brighter and warmer, for food and drink, events and community.
- **Forge AA**: strict accessibility.

Code: `data-theme="ember|spark|forge-aa"` on any container.

**Contrast of the primary label:**

| Mode | Ratio | Passes |
|---|---|---|
| Forge | 3.38:1 (White on Forge Orange) | AA large text only. Buttons use Bold ≥ 15px; for strict AA use Forge AA |
| Ember | 4.45:1 | AA large text only |
| Spark | 9.65:1 | AA |
| Forge AA | 5.43:1 | AA |

All accent-on-surface pairs pass AA 4.5 in every mode. `scripts/validate.mjs` checks all of these.

Fonts: **Climate Crisis** (display), **Manrope** (UI, weights 400/500/700/800), **Roboto Mono** (labels, 400/500). Status bar in Figma uses Inter Semi Bold; in code use Manrope SemiBold.
### States (never color alone: icon + word + color)

| State | Accent | Icon | Surface / border |
|---|---|---|---|
| Success | White-hot `#FFD56A` | check | Graphite 00 / Iron |
| Warning | Incandescent `#FF9D2E` | alert | Graphite 00 / Incandescent |
| Error | Hot Orange `#FF741C` | alert | Ember / Hot red |
| Info | Silver `#D4D4D4` | info | Graphite 00 / Iron |

### Heat scale (ordered intensity 1–5)

`1 Deep Ember · 2 Forge Red · 3 Forge Orange · 4 Incandescent · 5 White-hot`, unfilled segments Iron. Use for skill level, effort zone / RPE, heart-rate zone, spice, roast, severity, streak. Always ordered, always labeled (`LEVEL 4 · VERY HARD`). CSS `--heat-1…5`.

## Typography

Fonts: **Climate Crisis** (display), **Manrope** (UI: Regular, Medium, Bold, ExtraBold), **Roboto Mono** (labels: Regular, Medium). Status bar only: Inter Semi Bold. Mono styles are *not* auto-uppercased in the Eitri file: type mono labels in CAPS.

### Mobile 390 (`Mobile/…`), design here first

| Style | Font | Size / line |
|---|---|---|
| Hero | Manrope ExtraBold, upper, −3% | 38 / 36 |
| Display CC L / M | Climate Crisis, upper | 44 / 52 · 32 / 36 |
| H2 / H3 | Manrope ExtraBold, upper | 24 / 28 · 20 / 24 |
| Title | Manrope Bold | 17 / 22 |
| Lead | Manrope Regular | 15 / 22 |
| Body | Manrope Regular | 14 / 21 |
| Input | Manrope Regular | 16 / 22 (prevents iOS zoom) |
| Label | Manrope Medium | 14 / 20 |
| Button L / Button | Manrope Bold | 16 / 20 · 15 / 20 |
| Caption / Chart label | Manrope Medium | 12 / 16 · 12 / 15 |
| Mono | Roboto Mono Regular | 12 / 16 |

### Tablet 768 (`Tablet/…`)

| Style | Font | Size / line |
|---|---|---|
| Hero | Manrope ExtraBold, upper, −3% | 72 / 68 |
| Display CC L / M | Climate Crisis, upper | 84 / 100 · 64 / 72 |
| H2 | Manrope ExtraBold, upper | 36 / 42 |
| Title / Title S | Manrope Bold | 22 / 28 · 18 / 23 |
| Lead | Manrope Regular | 17 / 26 |
| Body / Body S | Manrope Regular | 16 / 24 · 15 / 22 |
| Label / Nav | Manrope Medium | 15 / 20 |
| Button L / Button | Manrope Bold | 18 / 24 · 16 / 20 |
| Chart label | Manrope Medium | 14 / 18 |
| Mono | Roboto Mono Regular | 13 / 18 |

### Laptop 1024 (`Laptop/…`)

| Style | Font | Size / line |
|---|---|---|
| Hero | Manrope ExtraBold, upper, −3% | 96 / 90 |
| Display CC L / M / S | Climate Crisis, upper | 96 / 112 · 60 / 68 · 40 / 44 |
| H2 | Manrope ExtraBold, upper | 40 / 48 |
| Lead | Manrope Regular | 18 / 28 |

Smaller laptop text reuses the Tablet styles.

### Desktop 1440 (`Text Font/…`, `Button Font/…`)

| Style | Font | Size / line |
|---|---|---|
| Display CC XL / L | Climate Crisis | 108 / 130 · 72 / 88 |
| H1 CC | Climate Crisis, upper | 48 / 48 |
| Display Manrope | Manrope ExtraBold | 96 / 112 |
| H2 Manrope | Manrope ExtraBold, upper, −3% | 40 / 48 |
| H3 / H4 Manrope | Manrope Bold, upper, −3% | 32 / 38 · 28 / 34 |
| H5 Manrope | Manrope Bold, −3% | 24 / 28 |
| **T1 / T2 Manrope** (added) | Manrope Bold | 18 / 24 · 16 / 22, list and card titles |
| B1 / B2 | Manrope Regular / Medium | 16 / 24 |
| B3 / B4 | Manrope Regular / Medium | 14 / 20 |
| S1 | Manrope Medium | 12 / 20 |
| M1 / M2 | Roboto Mono Regular / Medium | 14 / 20 |
| Button Giant / Large / Medium / Small | Manrope Bold | 18/24 · 16/20 · 14/16 · 12/12 |

Hero headline (desktop): Manrope ExtraBold ~119px, uppercase, −3%, line-height ≈ 0.94.

### Responsive styles (`Responsive/…`, bound to the Layout collection)

`Hero, Display L, Display M, Display S, H2, H3, Title, Lead, Body, Label, Button, Caption, Mono, Mono Medium`. One style per role; its size follows the frame's Layout mode:

| Role | Desktop | Laptop | Tablet | Mobile |
|---|---|---|---|---|
| hero | 119/112 | 96/90 | 72/68 | 38/36 |
| display-l | 108/130 | 96/112 | 84/100 | 44/52 |
| display-m | 72/88 | 60/68 | 64/72 | 32/36 |
| h2 | 40/48 | 40/48 | 36/42 | 24/28 |
| h3 | 32/38 | 28/34 | 28/34 | 20/24 |
| title | 24/28 | 22/28 | 22/28 | 17/22 |
| lead | 18/28 | 18/28 | 17/26 | 15/22 |
| body | 16/24 | 16/24 | 16/24 | 14/21 |
| label | 14/20 | 15/20 | 15/20 | 14/20 |
| button | 16/20 | 16/20 | 16/20 | 15/20 |
| caption | 12/20 | 12/16 | 12/16 | 12/16 |
| mono | 14/20 | 13/18 | 13/18 | 12/16 |

Use breakpoint styles when matching the original Eitri file; use Responsive styles for new multi-breakpoint work.

## Spacing

Base unit 4. Scale (`space/*`): `4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 104`.

| Layout variable | Desktop | Laptop | Tablet | Mobile |
|---|---|---|---|---|
| page-padding | 80 | 40 | 32 | **20** |
| section-gap | 108 | 104 | 88 | **56** (56–72) |
| title-gap | 40 | 32 | 32 | **20** |
| card-padding | 24 | 24 | 24 | **16** (16–20) |
| card-gap | 24 | 16 | 16 | **12** (10–12) |
| tap-target | 44 | 44 | 48 | **48** |

## Radius

`0` everywhere (cards, buttons, inputs, tags, badges, panels, sheets). `50%` for circles (avatars, dots, step badges, toggle knobs). System UI only: Dynamic Island 18.5, home indicator 3.

## Borders

1px Iron (dividers, inputs, sheet/bar top edge), 1px Steel (outline buttons, unchecked boxes), 2px Forge Red / `emphasis` (featured cards, Pro plan), 2px Forge Orange / `accent` (selected option, active tab underline, focus, highlighted list item left edge), 2px Hot red (error field), 3px heat ring on step badges.

## Effects

- **Heat glow**: layer blur of heat-colored shapes behind content (hero / auth backgrounds, blur ≈ 140–540). One glow per screen on mobile.
- **Glass panel** (auth forms): fill `#636363` @ 27% + background blur ≈ 29.
- **Gradient glow line**: the brand gradient on 2–4px lines with a soft glow.
- No drop shadows on cards.

## Motion

| Interaction | Transition |
|---|---|
| Hover (buttons, nav, icon buttons) | Smart animate, ease-out, 150ms |
| Hover (cards) | Smart animate, ease-out, 200ms |
| Press | Smart animate, 100ms |
| Sheet open | Slide up, ease-out, 300ms |
| Push navigation | Slide from right, ease-out, 300ms |
| Tab / page switch | Dissolve, ease-out, 300ms |
| Hero title | Typewriter-style frame animation ending on the full words |
| Reduced motion | Replace slides with dissolves |
