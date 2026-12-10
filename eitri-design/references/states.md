# Component States

Source of truth: the Figma file "UX UI Uni Eitri" (checked 2026-12-10). Every state below marked as Figma exists as a variant of the component set. **Focus, Error and Loading are proposed, not in Figma**: they are built only from existing tokens and must be labelled "proposed" in any state sheet.

Colors are paint styles only (`Neutrals/…`, `Heat Palette/…`); there are no color variables. State variants use the property `State` (Default / Hover / Pressed / Disabled) unless noted.

## Figma matrix

Hexes with style names: `#F04A16` Brand - Forge Orange, `#FF741C` Hot Orange, `#A51D0B` Active - Forge Red, `#D63212` Hot red, `#FF9D2E` Almost - Incandescent, `#343434` Disabled - Iron, `#666666` Muted - Steel, `#999999` Secondary - Ash, `#D4D4D4` Primary - Silver, `#F5F5F2` Heading - White, `#202020` Active - Graphite 01, `#181818` Cards - Graphite 00.

| Component | Default | Hover | Pressed | Disabled |
|---|---|---|---|---|
| CTA (primary) | fill Forge Orange `#F04A16`, text White `#F5F5F2` | fill Hot Orange `#FF741C` | fill Forge Red `#A51D0B` | fill Iron `#343434`, text Steel `#666666` |
| Back Button | fill Graphite 01 `#202020`, text Ash `#999999` | fill Iron `#343434` | fill Graphite 00 `#181818` | Iron fill, Steel text |
| Continue Button, Plan=Free | fill Ash `#999999` | Silver `#D4D4D4` | Steel `#666666` | Iron fill, Steel text |
| Continue Button, Plan=Pro | fill Hot red `#D63212` | Forge Orange `#F04A16` | Forge Red `#A51D0B` | Iron fill, Steel text |
| Continue Button, Plan=Pro+ | fill Hot Orange `#FF741C` | Incandescent `#FF9D2E` | Forge Orange `#F04A16` | Iron fill, Steel text |
| Explore more | fill Ash `#999999`, text Iron `#343434` | fill Silver `#D4D4D4`, text Forge Orange `#F04A16` | fill Ash `#999999`, text Forge Orange `#F04A16` | Iron fill, Steel text |
| Practice (tag-style button) | fill Silver `#D4D4D4`, text Forge Orange `#F04A16` | fill White `#F5F5F2`, text Hot Orange `#FF741C` (height 40, same as Default) | fill Ash `#999999` | Iron fill, Steel text |
| Go to project (30px icon button) | fill Silver `#D4D4D4` | fill White `#F5F5F2` | fill Ash `#999999` | Iron fill, Steel icon |
| Choice (option card) | fill Ash `#999999` | fill Silver `#D4D4D4` | n/a | Iron fill, Steel text |

Plan ramps in Continue Button are plan-coded on purpose. Pro+ Default is already Hot Orange, so the primary rule "hover = Hot Orange" does not apply to it.

### Other components

| Component | Variants |
|---|---|
| Choice | `Default`, `Hover`, `Chosen` (fill Silver `#D4D4D4`, 1px Forge Orange `#F04A16` border, ticked), `Disabled` |
| Select option | `Selection` = 0..5 |
| NavBar Item | `Default`, `Hover`, `Pressed` |
| Cards (Software Engineering, Data & Analytics, AI & ML, Product & Design, Starter, Pro, Pro+, Work card) | `Default`, `Hover` only |
| Checkbox | `Tick` = False / True (a click toggles it) |
| Toggle | `On` = true / false (a click toggles it) |
| Continue with (Google / Apple) | `Hover` = True / False |
| "Don't have account yet?" | `State` = Default / Hover |

### Spec only, not in Figma yet

**Text field** and **Tag** do not exist as component sets in the file. The specs in `components.md` and the rows below are the intended design, not something you can instance in Figma. Say so when documenting them.

| Component | Default | Hover | Focus | Disabled | Error |
|---|---|---|---|---|---|
| Text field (spec only) | fill Iron `#343434`, value White, placeholder Steel | 1px Steel border | 2px Forge Orange border (proposed) | fill Graphite 00, text Steel | 2px Hot red `#D63212` border + message (proposed) |
| Tag, Theory (spec only) | transparent, 1px Iron border, text Ash | n/a | n/a | n/a | n/a |
| Tag, Practice (spec only) | fill Silver, text Forge Orange | fill White, 2px Forge Orange border, text Hot Orange | n/a | n/a | n/a |

## Prototype interactions

- Default variant **ON_HOVER → Hover**: Smart animate, ease-out, **150 ms**.
- Hover **ON_PRESS → Pressed**: Smart animate, **100 ms**.
- Cards hover: **200 ms**.
- Disabled has no interactions.
- Checkbox, Toggle: On click toggles the variant.

### Instance reactions rule

Setting reactions on an **instance replaces** the main component's reactions. When you add `On click → Navigate to` to an instance (every CTA in a flow), also keep `On hover → Hover` and `While pressing → Pressed` on that instance, or hover and pressed die on that screen. Never delete a main component that instances use (orphaned mains break instance updates); move it instead.

### Typewriter titles

Typewriter title components (Motion page) have a `Frame` property. Placed instances on screens must use `Frame=Default` (or `Final`), never `Frame=0/1`: those produce stray "S" and "Y_" / "B_" titles.

## Proposed, not in Figma

Built only from existing tokens. Label "proposed" in any sheet.

- **Focus ring** (keyboard): `outline: 2px solid #FFF1C2` (Core Glow), `outline-offset: 2px`, square. On text fields: 2px Forge Orange `#F04A16` border instead.
- **Error**: 2px Hot red `#D63212` border, message below in Roboto Mono 12 uppercase Hot red with `icon/close` (never color alone). Copy is plain: `ENTER A VALID EMAIL`.
- **Loading**: keep the default fill, replace the label with Roboto Mono `LOADING_`, set inert (`aria-busy`). Content cards: Graphite 01 skeleton blocks on Graphite 00, no shimmer. Progress bar indeterminate: gradient segment (whole Ember → Core Glow) on Iron.
- **Active nav / tab** (Forge Orange text, 2px underline on tabs), **Checkbox/Toggle hover colors**, **Outline/Secondary button pressed colors** used in `examples/`: derived, not Figma states.
- **Touch**: Pressed is mandatory; hover is desktop/laptop only.

## State-sheet format

One row per component variant, one column per state, each cell labelled in Roboto Mono (`DEFAULT`, `HOVER`, `PRESSED`, `DISABLED`; add `FOCUS` / `LOADING` only as "proposed"). Render hover/pressed statically with classes (`.is-hover`) in addition to real pseudo-classes so the sheet is visible without interaction.
