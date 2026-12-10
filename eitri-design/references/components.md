# Eitri Components

Every component exists in three forms:
- **Figma component set**, created by `assets/figma/02-components-core.js` and `03-components-content.js` (or already in the original Eitri file; see `figma-source.md`). Text, booleans and icons are component properties, so you never detach.
- **CSS class**, in `assets/code/components.css` (load after `assets/tokens.css`); see them all live in `assets/code/gallery.html`.
- **Spec**, below.

Sizes: M = mobile 390 (design here first), T = tablet 768, D = desktop/laptop. All corners 0 unless noted.

## Mobile shell (design every screen inside this)

| Component (Figma) | Variants | Spec | CSS |
|---|---|---|---|
| **Status bar** | Device: iPhone (47), iPad (24) | Void, time Inter Semi Bold, Dynamic Island, signal/Wi-Fi/battery. Fixed top | n/a |
| **Top app bar** | Style: Default (56), Large title (96) | 44px leading Back + title (`Mobile/Title`, truncates) + 44px trailing More. Large title adds `Mobile/H2` uppercase below. Props: Title, Show leading, Show trailing | `.eitri-icon-btn` + `.eitri-title` |
| **App bottom nav** | Active: Home, My Work, Explore, Career, Profile | Graphite 00, 1px Iron top, padding 6/8/22, 5 **Tab bar items** (Fill). Nested items are swappable (label + icon) for other products | `.eitri-bottom-nav` |
| **Tab bar item** | State: Default, Pressed, Active | 24 icon + `Mobile/Caption` label, 56 tall. Ash / Steel / Forge Orange. Props: Label, Icon | `a[aria-current]` |
| **Action bar** | Buttons: One, Two × Device: iPhone, iPad | Fixed bottom bar, Graphite 00, 1px Iron top, padding 12/20/34 (home-indicator room). One = full-width Primary Mobile L; Two = Outline + Primary. Replaces the bottom nav on wizard, form, detail, checkout screens | `.eitri-btn--block` in a fixed footer |
| **Home indicator** | Device: iPhone (134×5), iPad (315×5) | White pill 8px from bottom. Fixed | n/a |

## Actions

### Button
- **Style**: Primary (Theme `primary` fill, `on-primary` label, `on-primary-icon` arrow), Secondary (Ash fill, Iron label), Outline (transparent, 1px Steel border, Silver label), Disabled (Iron fill, Steel label, no states).
- **Size**: Mobile 44 · Mobile L 52 (main mobile CTA) · Tablet 48 · Tablet L 56 · Desktop 44 · Desktop L 72 (hero CTA). Padding 24 (M) / 28 (T) / 20 (D) / 32 (D L).
- **State**: Primary `#F04A16 → Hover #FF741C → Pressed #D63212` (Theme `primary-pressed`, Forge mode; the original Eitri file uses Forge Red, see below); Secondary `Ash → Silver → Steel`; Outline `→ Graphite 01 + Forge Red border → Graphite 00 + Forge Red`.
- **Props**: Label, Show icon, Icon (swap; default `arrow-up-right` for forward moves).
- Full width on mobile, in forms and in the Action bar. One Primary per screen.
- CSS: `.eitri-btn .eitri-btn--primary|--secondary|--outline`, `--block`, `--lg`, `:disabled`.

### Icon button
44×44 transparent; Hover Iron; Pressed Graphite 00. Prop: Icon. Back, close, more, filter. CSS `.eitri-icon-btn`.

### Tag
Mono uppercase chip, padding 4/10 (M) or 6/12 (D). **Theory**: 1px Iron border, Ash text. **Practice**: Silver fill, Forge Orange text (hover White fill + 2px Forge Orange border). **Topic**: Forge Red fill, White text (skills, muscle groups, allergens, categories). Prop: Label. CSS `.eitri-tag--theory|--practice|--topic`.


### Badge
**Count** (Forge Orange square, min 20×20, mono), **Dot** (8px circle), **Label** (`NEW`, `LIVE`: Silver fill, orange text), **Plan** (`PRO+`: Graphite 01, Forge Red border, Hot Orange text). Prop: Label. CSS `.eitri-badge`, `--label`, `--plan`, `.eitri-dot`.

## Inputs

| Component | Variants | Spec | CSS |
|---|---|---|---|
| **Text field** | State: Default, Focus, Error × Size: Mobile (48), Tablet (56), Desktop (48) | Label above (White), square Iron field, value/placeholder (Steel when empty), helper below. Focus 2px Forge Orange; Error 2px Hot red + alert icon + Hot Orange helper. Props: Label, Value, Helper, Show helper | `.eitri-field`, `--error`, `__help` |
| **Option card** | State: Default, Hover, Selected × Size: Mobile, Tablet | Full-width single-choice row, min 64: Title + Body (Ash) + 22px square box. Selected = Graphite 01 + 2px Forge Orange + filled box. Props: Title, Body | `.eitri-option` (wraps a radio) |
| **Checkbox** | State: Off, On | 22px square; Off 2px Steel; On Forge Orange + white check. Put in a ≥ 44px row | `.eitri-check` |
| **Toggle** | State: On, Off | 40×22 square track (On Forge Orange, Off Iron), 16px round White knob. Put in a ≥ 44px row | `.eitri-toggle` in `.eitri-row` |
| **Stepper** | Size: Mobile, Desktop | Square − value + (44px buttons, Graphite 01, Iron outline). Reps, kg, quantity, guests. Prop: Value | `.eitri-stepper` |

## Navigation

| Component | Variants | Spec | CSS |
|---|---|---|---|
| **Filter tab** | State: Default, Hover, Pressed, Active × Size: Mobile, Tablet, Desktop | Text + optional mono count, 44 tall; Active = White label + 2px Forge Orange underline. Row has a 1px Iron bottom border and scrolls sideways on mobile. Props: Label, Count, Show count | `.eitri-tabs` + `.eitri-tab[aria-selected]` |
| **Progress bar** | Value: 0, 25, 50, 75, 100 | 4px, Forge Orange done / Iron remaining; resize width freely. Gradient version: fill with the brand gradient style | `.eitri-progress`, `--heat` |
| Progress header *(Eitri file)* | Step 1–5 | Back icon button + progress bar + mono `2/5` | |

## Content

| Component | Variants | Spec | CSS |
|---|---|---|---|
| **Section header** | Size: Mobile (350), Desktop (960) | Mono index (`01 / CONTEXT`, Forge Orange) + uppercase H2 + lead. Props: Index, Heading, Lead, Show index, Show lead | `.eitri-section-header` |
| **List item** | Emphasis: Highlighted, Default × State: Default, Hover, Pressed × Size: Mobile, Desktop | 40px icon box (Iron outline) + mono overline + meta (time) + dot + title + body + optional action link (44px tall on mobile). Highlighted = 2px Forge Orange left edge + dot (unread, live, needs action). Props: Overline, Meta, Title, Body, Action, Show action/body/icon, Icon | `.eitri-item`, `--highlight` |
| **Card** | State: Default, Hover, Featured × Size: Mobile (350), Desktop (400) | Optional 16:9 media, icon, mono overline, title, body, mono meta, full-width Secondary button (exposed). Featured = Graphite 01 + 2px Forge Red. Props: Overline, Title, Body, Meta, Show media/icon/meta, Icon | `.eitri-card`, `--featured`, `__media` |
| **Stat tile** | Size: Mobile (169), Desktop (300) | Climate Crisis number + mono label + optional delta (Forge Orange). Props: Value, Label, Delta, Show delta | `.eitri-stat` |
| **Heat scale** | Level: 1–5 | Five 32×8 segments heating Deep Ember → Forge Red → Forge Orange → Incandescent → White-hot, rest Iron; mono label (`LEVEL 3 · HARD`). Skill level, RPE/effort zone, spice, severity, streak. Prop: Label | `.eitri-heat` + `i.on` |
| **Avatar** | Size: S 32, M 44, L 72 × Ring: None, Active | Circle, Graphite 01, initials Silver; Active ring 2px Forge Orange. Drop an image fill for photos. Prop: Initials | `.eitri-avatar`, `--active`, `--lg` |

## Feedback and overlays

| Component | Variants | Spec | CSS |
|---|---|---|---|
| **Toast** | Type: Success, Warning, Error, Info × Size: Mobile, Desktop | Icon + mono state word + message + 44px close. Success White-hot · Warning Incandescent · Error Hot Orange on Ember + Hot red border · Info Silver. On mobile, show it under the top app bar. Props: Message, Show close | `.eitri-toast--success|--warning|--error` |
| **Empty state** | Size: Mobile, Desktop | 56px icon box, uppercase title, one helpful sentence, one Primary CTA (exposed). Props: Title, Body, Show button, Icon | `.eitri-empty` |
| **Dialog** | Size: Mobile (bottom sheet, 390), Desktop (480 card) | Mono overline, title, body, Outline (left) + Primary (right). Mobile = full-width sheet with Iron top edge; both over a 50% Void scrim | `.eitri-scrim` + `.eitri-dialog` |

## Eitri-specific components (original Eitri Figma file)

Original Eitri file notes (from the 2026-12-10 state audit): Text field and Tag have no component set there (spec only). `Choice` states are Default (Ash fill) / Hover (Silver) / Chosen (Silver fill, 1px Forge Orange border, ticked) / Disabled (Iron fill, Steel text); `Select option` has `Selection` 0..5. Primary pressed there is Forge Red `#A51D0B`. Full matrix: `states.md`.

These live in the original file (`figma-source.md`) and are Eitri content, not generic parts. For other products, build the same idea from **Card**, **List item** and **Stat tile**.

- **Comparison card**: "What you learn" (Theory) vs "What work demands" (Practice, Forge Red border). Equal height, side by side from tablet up.
- **Role card**: orange line icon + role title + Silver description + mono tags (`CODE · DEBUG · SHIP`) + full-width Secondary "Explore projects". Generic equivalent: Card.
- **Plan card**: STARTER (Manrope) / PRO / PRO+ (Climate Crisis orange), price, "Everything in …, plus:", list with the `check` icon in Forge Orange, plan button (Starter Secondary, Pro Hot red, Pro+ Hot Orange). Pro featured.
- **Process step**: circular badge (Graphite 01, 3px heat ring hotter by step) + title + body; one continuous brand-gradient line through all steps (vertical on mobile).
- **Mentor feedback card**: Ember panel, Forge Red border, mono label, big Climate Crisis score `4.5 / 5`, quote, author.
- **Details panel**: mono header, label/value rows on Iron dividers, full-width Primary, note. On mobile it comes right after the header.
- **Work / Recommended card**: image band, mono category, title, tags, progress, orange "go" square; horizontal carousel on mobile.
- **Skill card**: mono level (Forge Orange), skill name, level bar (use Heat scale), evidence caption.
- **Cookie sheet**: mobile bottom sheet over scrim (Decline Outline / Accept all Primary).
- **Header** (logged out): logo only on mobile; nav links + Sign In (Outline) from tablet up.
- **Sidebar** (logged in, ≥ 1024): Roboto Mono tree (Workspace / Work / Career / System), current page Forge Orange. Below 1024 it becomes the App bottom nav.
- **Glass auth panel**: semi-transparent grey glass over a heat-glow background (sign in / sign up).

## Icons

44 line icons, 24×24, 1.75 stroke, square caps, `currentColor`. Files in `assets/icons/` (`<name>.svg`, `sprite.svg` with `#i-<name>` symbols); source `assets/icons/icons.json`; Figma components `icon/<name>`.

<!-- icons -->
Navigation: `arrow-up-right`, `arrow-right`, `arrow-left`, `chevron-down`, `chevron-right`, `close`, `more`, `home`, `search`, `filter`, `settings`, `bell`
Actions: `check`, `plus`, `minus`, `edit`, `trash`, `download`, `upload`, `play`, `pause`, `lock`, `eye`
Status: `info`, `alert`, `selected`, `clock`, `calendar`, `flame`
Domain: `code`, `chart`, `ai-brain`, `product-design`, `wrench`, `target`, `briefcase`, `book`, `location`, `account`, `person`, `mail`, `pro-plus`, `dumbbell`, `trophy`
Brand marks (use official artwork, not redrawn): `apple`, `google`
<!-- /icons -->

Line icons from the Eitri set, 1.5–3px strokes: check, arrow-up-right, arrow-left, code, chart, ai-brain, product-design, apple, google, close, account, person, mail, selected, download, book, wrench, location, pro-plus, upload, target, briefcase, home. Recolor with tokens only (Ash inactive, Forge Orange active/accent, Silver neutral, Core Glow on orange buttons). Never stretch icons; scale proportionally inside square boxes.

## Additional Figma components (desktop set and overlays)

- **CTA**: large primary button (desktop height 72, Button Giant 18/24), trailing ↗ in Core Glow. States: Default Forge Orange, Hover Hot Orange, Pressed Forge Red, Disabled Iron + Steel.
- **Continue with (Google / Apple)**: `Hover` = True / False. Outline-style full-width button (Steel border, Silver label, brand glyph from the icon set in Silver), 48 (M) / 56 (T).
- **Action sheet - Sign in**: mobile bottom sheet (Graphite 00, Iron top edge, scrim `rgba(0,0,0,.5)`) with Continue with Google, Continue with Apple and a Close icon button (exact contents inferred from the component name; confirm in Figma).
- **Cookie banner** (desktop 420px card bottom-right) and **Cookie sheet** (mobile/tablet) are the same content at different sizes; see Overlays.
- **Resource card / Work card**: Graphite 00, mono category label, title, tags; hover Graphite 01. Resource cards add a download or open arrow icon button.
- **Task step**: numbered row in project build; badge ring in heat color by status (done = Forge Orange filled check, current = 2px Forge Orange, upcoming = Iron).
- **Checklist item**: square checkbox + Body label; checked = Forge Orange box with check, label Ash.
- **Toggle / Checkbox**: Checkbox `Tick` = False / True and Toggle `On` = true / false; a click toggles both. See `states.md`.
Rules: recolor only with tokens (Ash inactive, Forge Orange / `accent` active, Silver neutral, `on-primary-icon` on primary buttons). Never stretch; scale inside square boxes (16, 20, 24). In Figma, after swapping an icon through an Icon property, recolor its stroke to match the state. New icons must follow the same grid, stroke and caps, and be added to `icons.json`, then run `node scripts/build.mjs`.
