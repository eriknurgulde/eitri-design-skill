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
- Placed top-left, overlapping the frame corner by 12px. Numbers match the arrow order.

## Notes: exactly one per frame

- Under every frame there is exactly **one** note, component `Note`, `Kind=Screen`, saying what the screen is. Graphite 00 fill, 1px Iron border, square, padding 16, max width 280. Title in Roboto Mono uppercase Forge Orange with the step number (`03 / VALIDATION`); body Manrope Regular 14 Silver, at most 3 short lines.
- The Note component also has kinds Why, Trigger, Edge case, Decision and State. **Flows use Screen only**; the other kinds are for ad-hoc review comments, not part of a flow sheet.
- Attach below the frame with a 1px Iron line, never over the design.

## Arrows and trigger labels

Arrows are **plain vectors**, not new connectors (design files cannot create connectors through the API). They are drawn and moved by hand. Exception: when a connector pasted from FigJam is in the file, clone it so arrows stay attached to frames; same look as below. How: `arrows.md`.

| Type | Line | Color | Meaning |
|---|---|---|---|
| Main path | solid | Forge Orange `#F04A16` | Happy path, main CTA |
| Branch | dashed | Silver `#D4D4D4` | Optional or alternate route (Sign up, Forgot password) |
| Back | dotted | Steel/Ash grey | Return to a previous step |

- Orthogonal (90 degree) routing only; arrows leave from the element that triggers them (button, link). One arrow per trigger, no crossings where avoidable; if crossing, break the line with a 6px gap.
- **Trigger labels sit on the arrows.** Use the `Arrow label` component: Graphite 00 `#181818` fill, 1px Steel `#666666` stroke, Silver `#D4D4D4` 16px text, radius 4 (the one allowed radius exception on annotation sheets). Centre it on the midpoint of the arrow's **longest segment**. Text is the user action, at most about 6 words (`Tap Continue`, `Submit valid email`).
- Include a legend (top right of the sheet) with the three arrow styles, a 48px sample line each and a mono label.

## Wiring the prototype

- Default → Hover is ON_HOVER (Smart animate, ease-out, 150 ms); Hover → Pressed is ON_PRESS (100 ms); cards hover 200 ms. Disabled has no interactions.
- **Instance reactions replace the main component's reactions.** When you add `On click → Navigate to` to an instance, also keep `On hover → Hover` and `While pressing → Pressed` on that instance, or hover dies on that screen.
- Never delete a main component that instances use (orphaned mains break instance updates). Move it instead.
- Typewriter title instances on screens use `Frame=Default` (or `Final`), never `Frame=0/1`.

## Delivery

Every annotation sheet needs: title (Manrope ExtraBold uppercase), breakpoint tag, legend, all lanes, numbered badges, one Screen note under every frame, arrow labels on every arrow, and a START marker per flow.
