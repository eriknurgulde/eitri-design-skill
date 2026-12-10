# Flow and Annotation

How to document prototype flows so a developer or reviewer can follow each journey. Everything on an annotation sheet follows the same rules as product screens: Void background, square corners, token colors, three fonts.

## Structure

- **One sheet per breakpoint** (1440, 1024, 768, 390). Never draw links across breakpoints.
- **One swimlane per journey**, stacked top to bottom: Landing (Home + Cookie), Auth (Sign In, Sign Up, Forgot, Email sent), Onboarding (1 to 5 + Offer), Workspace (Profile, Project description, Project build, Settings).
- **Lane header** (left): Graphite 00 block, Roboto Mono uppercase title in Forge Orange (`01 / LANDING`), one-line goal in Manrope Silver.
- Lane background Graphite 00 at low alpha or plain Void with 1px Iron top and bottom rules. Frames sit left to right in step order, 64px apart (48 on 390), frame label below in Roboto Mono Ash: `Sign In / 390`.
- Frame naming: `<Page> / <width>` and `<Page> / <width> / <State>`. Start frame of each flow is marked with a `START` mono tag (Practice tag style).

## Numbered step badges

- Circle 32px (24 on 390), Graphite 01 fill, 3px ring, Roboto Mono Medium number, White.
- Ring color follows heat order by step within the lane: 1 Deep Ember, 2 Forge Red, 3 Incandescent, 4 White-hot, then repeat from Forge Orange for 5+. (Do not segment the gradient; badges are plain rings.)
- Placed top-left, overlapping the frame corner by 12px. Numbers match the arrow order and the note card numbers.

## Note cards

- Graphite 00 fill, 1px Iron border, square, padding 16, max width 280.
- Title: Roboto Mono uppercase Forge Orange with the step number (`03 / VALIDATION`). Body: Manrope Regular 14 Silver, at most 3 short lines.
- Content types: rule, state, copy, edge case. Error notes use a 2px Hot red left border; decisions needing review use a Forge Red border.
- Attach below the frame with a 1px Iron connector, never over the design.

## Arrow legend (always include it, top right of the sheet)

| Type | Line | Color | Head | Meaning |
|---|---|---|---|---|
| Primary | 2px solid | Forge Orange `#F04A16` | filled triangle | Happy path, main CTA |
| Branch | 2px dashed (6 4) | Hot Orange `#FF741C` | filled triangle | Optional or alternate route (Sign up, Forgot password) |
| Error | 2px dashed (2 4) | Hot red `#D63212` | filled triangle + `ERR` mono label | Validation or failure route |
| Back | 1px solid | Ash `#999999` | open arrow-left | Return to a previous step |

- Orthogonal (90 degree) routing only; arrows leave from the element that triggers them (button, link), labelled in Roboto Mono (`TAP "CONTINUE"`).
- One label per arrow, no crossings where avoidable; if crossing, break the line with a 6px gap.
- Legend entries use the same stroke, a sample line 48px long and a mono label.

## Delivery

Every annotation sheet needs: title (Manrope ExtraBold uppercase), breakpoint tag, legend, all lanes, numbered badges matching note cards, and a START marker per flow.
