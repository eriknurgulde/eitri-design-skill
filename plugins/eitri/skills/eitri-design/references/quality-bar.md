# Quality Bar: Fit the Project, Look Designed, No Slop

Load this for every screen, page or flow. The token rules make a result *correct*; this file makes it
*good* and makes it belong to the product it was made for. A screen that passes the token checks but
fails this file is not done.

## 1. Fit the project before drawing anything

The result must look like it was always part of the product, file or codebase it lands in. Spend the
first minutes reading, not drawing.

**Read the target.**

| Working in | Read first | Reuse |
|---|---|---|
| A Figma file | `get_libraries`, `search_design_system`, `get_metadata` on the pages that already have screens; screenshot one or two existing screens | Its components, styles and variables. If it has no Eitri components, run the bootstrap scripts (`figma-source.md`) first, then use those instances |
| A codebase | Existing components, CSS/token files, routes, layout shell, data models, copy in the UI | Its components and class names, its file layout, its real data shapes and field names. Add Eitri tokens through its token layer, not inline |
| A brief (`features/<feature>/brief.md`) | Problem, screens table, rules, the FigJam flowchart | Codes, names, transitions, the Hero / Primary action / Visual moment columns |
| Only a prompt | The product name and domain | Pick the domain row in `use-cases.md`; ask one question if the domain is unclear |

**Write a 6-line fit note** (in your reply or the brief, not on the canvas) before building:

```
Product: Brewline, coffee pre-order for one café        Domain row: coffee roasters (Spark)
Vocabulary: Plan → menu · Level → roast · Task → order   Heat means: roast level, then order progress
Real content: 6 drinks with real names, sizes, prices in the café's currency, pickup times
Reuse: file has Eitri library (bootstrap run); App bottom nav, Card, Stepper, Action bar, Heat scale
Hero per screen: see the screens table
Visual kit: icons cup, bean, milk, steam, timer, receipt · motif roast meter · image fields on featured card + detail, object vector cup (imagery.md)
```

**Content is the product's, never Eitri's.** A gym app says `SETS`, `RPE 8`, `PR 140 KG`; a coffee app
says `OAT FLAT WHITE`, `ROAST 3 / 5`, `READY 08:42`. Never leave Eitri career copy (mentors, briefs,
portfolios) in another product, and never fill with generic nouns ("Item 1", "Product name", "Category").
Use believable specifics: real-sounding names, prices with the right currency, times, counts, dates.
Keep the same data across every screen of a flow.

**Match the target's conventions** where they don't break an Eitri invariant: its navigation tabs, its
naming (`OrderCard` not `EitriCard` if the codebase calls things that way), its units and locale, its
platform (iOS chrome vs web). If the target's convention breaks an invariant (light theme, rounded
cards), say so in one line and follow Eitri.

## 2. What "designed" means for one screen

Every screen has these five, in this order of visual weight:

1. **One hero.** The single thing the eye lands on first, sized to dominate: a Climate Crisis header
   word, a big number in Manrope ExtraBold (Stat tile, price, timer), a product card with image, or the heat scale. Never two
   heroes; never a screen whose biggest thing is a list row.
2. **One primary action**, Forge Orange (Theme `primary`), in the thumb zone (Action bar or the bottom
   third), 52px on mobile, with ↗ when it moves forward.
3. **Key content**, grouped into 2-4 clear blocks with section gaps 56-72 (mobile) between groups and
   10-12 inside them. Each block opens with a mono label (`01 / SIZE`, `PICKUP`).
4. **A visual moment** from the approved devices (pick one, at most two): heat scale with a mono label,
   the continuous brand gradient on a 2-4px line or progress bar, a mono
   section index, an image or image chip, a large Climate Crisis header word (never two, never numbers), a stat tile row.
5. **Chrome**: status bar, top app bar or large title, bottom nav or action bar, home indicator.

**Type contrast carries the design.** Use at least three steps of the scale on every screen: one display
or headline size, one title/body size, one mono label size. A screen set in one size reads as a form.

**Rhythm and density.** 20px side padding, aligned to one left edge. Cards in a list share height and
anatomy. Leave Void space around the hero; don't fill every pixel. Don't center body text; center only
display words on hero, success and empty screens.

**Surfaces.** Void page; Graphite 00 cards; Graphite 01 for the selected or featured one; Iron for
inputs and dividers. A screen that is only Void with text rows has skipped this step.

## 3. Screen recipes

| Screen type | Hero | Primary action | Key content | Visual moment |
|---|---|---|---|---|
| Home / dashboard | Greeting in Manrope ExtraBold or a Climate Crisis header word (`LIFT.`) | The next thing to do | Stat tile row (2-3 numbers), "Up next" card, short feed | Stat numbers + one gradient progress bar |
| List / menu / catalog | Large title + filter tabs | Usually none on screen; cart or create in the action bar | Cards with image or icon, name, mono meta (`12 OZ · ROAST 3`), price | Heat scale chips on items, or a featured card on Graphite 01 |
| Detail / product | Image or big name + price | Add / Start / Book ↗ in the action bar | Option cards or stepper, 2-3 spec rows in mono | Heat scale for the domain level (roast, spice, RPE) |
| Cart / review | Total in big type | Checkout ↗ | Line items with stepper, fees, pickup or delivery | Mono receipt-style rows with middle dots |
| Form / checkout / auth | Title in Manrope ExtraBold, one-line helper | Submit (disabled until valid) | 3-5 fields max per screen, grouped | Mono step index `2 / 3`, or the auth heat glow |
| Wizard / onboarding step | Climate Crisis question | Continue ↗ (disabled until chosen) | 3-5 Option cards | Progress header with brand gradient |
| Success | Climate Crisis word (`ORDER IN.`, `SHIPPED.`) centered | The next useful move | 1-2 facts (pickup time, number) in mono | The order meter or gradient line at its new step; never a glow behind the word |
| Error | Calm headline naming the problem | Retry or fix | What happened, what to do, in two lines | Hot red icon + word; Ember-tinted panel |
| Empty | Short headline pointing forward | Create / browse ↗ | One sentence | A large line icon from the set in Ash, or a Climate Crisis word |
| Loading | Skeleton of the real layout in Graphite 00 / 01 blocks | None | Same blocks as the loaded screen | Progress bar with gradient for long waits |
| Profile / settings | Avatar + name + plan badge | None or Save | Grouped rows with toggles | Stat tile row or the plan badge |

Target look: `assets/reference/09-flow-mobile-390.png` (real Eitri mobile screens and flow), `05-buttons-cta.png`, `07-annotation-kit.png`. Open them before the visual review and compare against them, not against generic app UIs.

### Imagery recipes (kit from `imagery.md`)

| Screen type | Imagery |
|---|---|
| List / menu / catalog | Domain icon leading each row, or an image field per card; the featured card gets a larger field with the object vector; the motif (heat meter) on every item |
| Detail / product | Full-width image field 4:3 (object vector inside until filled); domain icons in the spec rows |
| Cart / review | Small square thumbnails or domain icons per line; receipt icon on the total |
| Form / checkout | Domain icon per option card (pickup, delivery, card); motif line under the step index |
| Success | Line illustration or the motif at large scale behind the Climate Crisis word, not an image field |
| Error / empty | One 48-64px domain icon in Ash with one Hot-red detail; never a cartoon |
| Home / dashboard | Domain icons on stat tiles; image field only if the image is the product |

## 4. AI slop: banned in every output

These mark a result as machine-made. Reject them on sight, in screens, code, Figma layer names, notes,
arrow labels, FigJam boards and briefs.

**Characters**
- Emoji and pictographs of any kind (food, fire, rocket, sparkles, check marks, stars, arrows like ➡️).
  Icons come only from `assets/icons/`.
- `✓ ✔ ✗ ★ •` used as icons or bullets. Use the `check`, `close` and other set icons, or a middle dot `·` in mono lists.
- Em dashes in UI copy. Use a period, a comma, or a middle dot. (Allowed brand glyphs: ↗ for forward CTAs, → in flow labels, `·` in mono lists, `×` in specs.)
- Exclamation marks.

**Copy**
- Hype and filler words: unlock, elevate, seamless, effortless, supercharge, revolutionize, game-changer,
  delve, journey, "take X to the next level", "all in one place".
- Placeholder text: lorem ipsum, "Title", "Subtitle", "Label", "Item 1", John/Jane Doe, Acme, example.com
  in visible UI.
- Generic welcome lines ("Welcome back!", "Let's get started!") instead of a line about the user's real
  next action.
- Title Case Headlines. Eitri headings are UPPERCASE; body, buttons and labels are sentence case.

**Layout**
- The template landing: centered headline + subline + two buttons + three identical icon cards. (Eitri's own Landing hero and onboarding intro in `patterns-and-voice.md` are exempt: they have a specific hero device and real copy.)
- Every card the same weight; no hero; no featured item.
- Screens made of hand-drawn rows with no components, images, numbers or surfaces.
- Decorative blobs, gradient text, glassmorphism outside auth.
- Glows, radial blooms or blurred heat behind a header, hero or display word on product screens: they read as a red smear. Heat glow is allowed only as the Eitri sign-in backdrop and as a thin glow along a progress line.
- Rounded "friendly" corners, pill buttons, drop shadows, purple or blue accents.
- Icon soup: an icon on every row, label and heading.

**Figma hygiene**
- Default layer names (`Frame 12`, `Rectangle 4`, `Group 7`) on anything you made. Name frames per the
  flow spec and layers by role (`Hero`, `Action bar`, `Card / Oat flat white`).
- Detached or hand-copied components where an instance exists.
- Text not on a named text style; fills not bound to a variable or style.

## 5. The gate (run before annotation, arrows or handoff)

Build all screens, then check each one. Fix failures before drawing arrows or writing notes.

**Mechanical checks**
- HTML: `scripts/verify.cjs <file> <width>` must pass all checks including `SLOP`.
- Figma: run this in `use_figma` on the section and fix everything it lists:

```js
const sec = figma.currentPage.selection[0] || figma.currentPage;
const PICTO = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{2713}\u{2714}\u{2605}]/u;
const bad = [];
const inInstance = n => { for (let p = n.parent; p; p = p.parent) if (p.type === 'INSTANCE') return true; return false; };
for (const t of sec.findAllWithCriteria({ types: ['TEXT'] })) {
  const s = t.characters;
  if (PICTO.test(s)) bad.push(['emoji', t.name, s.slice(0, 40)]);
  if (s.includes('—')) bad.push(['em dash', t.name, s.slice(0, 40)]);
  if (s.includes('!')) bad.push(['exclamation', t.name, s.slice(0, 40)]);
  if (/lorem|^title$|^label$|item \d/i.test(s)) bad.push(['placeholder', t.name, s.slice(0, 40)]);
  if (!t.textStyleId && !inInstance(t)) bad.push(['no text style', t.name, s.slice(0, 40)]);
}
for (const n of sec.findAll(n => /^(Frame|Rectangle|Group|Ellipse|Vector|Text) \d+$/.test(n.name) && !inInstance(n))) bad.push(['default name', n.name, n.parent.name]);
const screens = sec.findAll(n => n.type === 'FRAME' && / \/ \d{3,4}( \/ \w+)?$/.test(n.name));
const comp = screens.map(f => [f.name, f.findAll(n => n.type === 'INSTANCE').length]);
return { bad: bad.slice(0, 40), total: bad.length, instancesPerScreen: comp };
```

To scan one section by id instead of the selection, replace the first line with
`const sec = await figma.getNodeByIdAsync('<section id>');`.

**Figma build gotchas (found in the 2026-12-11 re-test)**
- A paint bound to a Theme variable inside an instance override can render with its base color until
  the file reloads. Give every bound paint the resolved value of the active mode as its base color
  (resolve the alias chain for the screen's Theme mode) before calling `setBoundVariableForPaint`.
- Set the screen frame's Theme mode with `setExplicitVariableModeForCollection` (Spark for coffee and food,
  Ember for fitness, Forge for Eitri) so every instance follows it.
- Local product components (menu row, choice chip) go on the Eitri DS page: append each new component
  to a frame on that page before `combineAsVariants`, or Figma refuses to combine them.

A screen with fewer than 3 component instances (besides status bar and home indicator) has been
hand-built; rebuild it from components.

**Visual review.** Screenshot every screen at 1x and score it. Rework anything below 2 on any line.

| # | Check | 0 | 1 | 2 |
|---|---|---|---|---|
| 1 | Hero | none, or two competing | present but weak | obvious in one glance |
| 2 | Hierarchy | one text size | two sizes | display/title/mono, clear order |
| 3 | Primary action | missing or not orange | orange but out of thumb zone | one, orange, bottom third, ↗ if forward |
| 4 | Surfaces and components | Void + text rows | some cards | cards, instances, Graphite steps used |
| 5 | Visual moment | none | generic decoration | one approved device, on purpose |
| 6 | Fits the product | Eitri or generic copy | domain words, thin data | real domain content, consistent across screens |
| 7 | Slop | any item from section 4 | | none |
| 8 | Imagery | none: text, cards and stock icons only | generic: stock icons or an image that could belong to any product | product-specific: custom domain icons, the project motif, on-brand imagery |

Report the scores in one line per screen when handing off (`B2 · Payment 2 2 2 2 1 2 2 2`), with what you
changed for any line that started below 2.
