# Component States

Figma component sets cover Default, Hover, Pressed, Selected/Active and Disabled. **Focus, Error and Loading are proposed extensions** (not in the Figma file) built only from existing tokens. Label them "proposed" in any state sheet.

## Global rules

- **Focus ring** (keyboard): `outline: 2px solid #FFF1C2` (Core Glow), `outline-offset: 2px`, square. On text fields, focus is instead a 2px Forge Orange `#F04A16` border (no outline).
- **Error**: 2px Hot red `#D63212` border, message below in Roboto Mono 12 uppercase Hot red with `icon/close` (never color alone). Message copy is plain: `ENTER A VALID EMAIL`.
- **Loading**: keep the component's default fill, replace label with Roboto Mono `LOADING_` (typing cursor), set inert (`aria-busy`). Content cards: Graphite 01 skeleton blocks on Graphite 00, no shimmer color.
- **Disabled**: Iron `#343434` fill, Steel `#666666` text, `cursor: not-allowed`, no hover/pressed.
- **Selected / Active**: 2px Forge Orange border (cards, tabs) or Forge Orange text (nav).
- **Touch**: Pressed is mandatory; hover is desktop/laptop only. Transitions 300ms ease-out (200ms nav links and icon buttons); press 200ms or instant.

## Matrix with exact values

Verified against Figma/skill sources: Button, Option card, Tag, Nav link, Icon button, Text field basics. **Proposed (derived, not confirmed in Figma)**: Plan button hover/pressed, Checkbox and Toggle hover/pressed, Tab/bottom-nav hover/pressed, Progress loading, all Focus/Error/Loading cells. Confirm against the Figma file before claiming them as source of truth.

| Component | Default | Hover | Pressed | Focus | Disabled | Error | Loading |
|---|---|---|---|---|---|---|---|
| Button / Primary | bg `#F04A16`, label `#F5F5F2`, icon `#FFF1C2` | bg `#FF741C` | bg `#D63212` | ring | bg `#343434`, label `#666666` | n/a | label `LOADING_` |
| Button / Secondary | bg `#999999`, label `#343434` | bg `#D4D4D4` | bg `#666666` | ring | as above | n/a | as primary |
| Button / Outline | transparent, 1px `#666666`, label `#D4D4D4` | bg `#202020`, border `#A51D0B` | bg `#181818` | ring | as above | n/a | as primary |
| Plan button | Starter = Secondary, Pro = bg `#D63212`, Pro+ = bg `#FF741C` | one step hotter (Pro `#F04A16`, Pro+ `#FF9D2E`) | back to default fill darkened by one step (Pro `#A51D0B`, Pro+ `#F04A16`) | ring | n/a | n/a | n/a |
| Icon button | transparent, icon `#D4D4D4` | bg `#343434` | bg `#181818` | ring | icon `#666666` | n/a | n/a |
| Nav link | `#999999` | `#F5F5F2` | `#666666` | ring | `#666666` | n/a | n/a |
| Tab / bottom nav item | `#999999` | `#F5F5F2` | `#D4D4D4` | ring | n/a | n/a | n/a |
| Tab / bottom nav, active | `#F04A16` text and icon (+ 2px underline on tabs) | keep | keep | ring | n/a | n/a | n/a |
| Text field | bg `#343434`, value `#F5F5F2`, placeholder `#666666` | 1px `#666666` border | n/a | 2px `#F04A16` border | bg `#181818`, text `#666666` | 2px `#D63212` border + message | n/a |
| Option card | bg `#181818`, 1px `#343434` | bg `#202020`, border `#666666` | bg `#202020` | ring | text `#666666` | n/a | n/a |
| Option card, selected | bg `#202020`, 2px `#F04A16`, filled check | keep | keep | ring | n/a | n/a | n/a |
| Checkbox | square 22px, 2px `#666666` border | border `#999999` | border `#F04A16` | ring | `#343434` | border `#D63212` | n/a |
| Toggle | off track `#343434`, on track `#F04A16`, knob `#F5F5F2` | track one step lighter (`#666666` off / `#FF741C` on) | n/a | ring | track `#343434`, knob `#666666` | n/a | n/a |
| Tag, Theory | transparent, 1px `#343434`, text `#999999` | n/a | n/a | ring | n/a | n/a | n/a |
| Tag, Practice | bg `#D4D4D4`, text `#F04A16` | bg `#F5F5F2`, 2px `#F04A16`, text `#FF741C` | n/a | ring | n/a | n/a | n/a |
| Role / work / resource card | bg `#181818` | bg `#202020` | bg `#202020` | ring | n/a | n/a | skeleton |
| Progress bar | done `#F04A16`, remaining `#343434`, 4px | n/a | n/a | n/a | n/a | n/a | indeterminate: gradient segment, whole Ember → Core Glow, on `#343434` |

## State-sheet format

When asked for a component sheet: one row per variant (Primary, Secondary, Outline, ...), one column per state, each cell labelled in Roboto Mono (`DEFAULT`, `HOVER`, `PRESSED`, `FOCUS`, `DISABLED`, `LOADING`), plus a footer note "FOCUS / ERROR / LOADING: proposed, built from tokens". Render hover/pressed/focus statically with classes (`.is-hover`) in addition to real pseudo-classes so the sheet is visible without interaction.
