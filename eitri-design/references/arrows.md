# Flow arrows in a Figma section

Without arrows a section reads like a gallery, not a flow. In a Figma
design file a script can't create a connector (`figma.createConnector`
only works in FigJam). It can only clone one that is already in the file.

## One-time setup (done by the person)

1. Open the feature's FigJam flowchart and select any arrow.
2. Copy it (Ctrl+C / Cmd+C).
3. Paste it into the product file on a utility page, e.g. `_service`.

If no connector is found, stop and ask the person to do this. Don't
fake arrows with lines or vectors.

## Rules

- Every transition on the flowchart is one arrow. Its label is the same
  as on the FigJam arrow.
- From a screen's right edge (`RIGHT`) to the next screen's left edge (`LEFT`).
- Moving to the next row or lane: a vertical arrow, `BOTTOM` → `TOP`.
- Straight line (`STRAIGHT`), weight 4, arrowhead only at the end.
- Color from the Eitri heat palette, visible on Void and on the screens:
  - main path: Forge Orange `#F04A16` (Theme `primary`), solid;
  - branch / alternate route: Hot Orange `#FF741C`, dashed `[6, 4]`;
  - error route: Hot red `#D63212`, dashed `[2, 4]`.
  Bind to the Eitri color variables/styles when the file has them.
- Label text in Roboto Mono, uppercase is fine (`TAPPED "PAY"`).
- An arrow never runs across screens. If there's a diagonal across a row,
  move the screens first.
- Layer name: `Arrow · <label>`. A clone keeps the source's name, so rename it.
- Trap: deleting a screen deletes the arrows attached to it. Reattach the
  arrow first (`connectorStart`, `connectorEnd`), then delete the old screen.

## Code

```js
// Inputs: `section` = the feature's SectionNode; `from`, `to` = the two screen frames.
// source: an arrow pasted from FigJam into this file
let src = null;
for (const p of figma.root.children) {
  await p.loadAsync();
  src = p.findAllWithCriteria({ types: ['CONNECTOR'] })[0];
  if (src) break;
}
if (!src) throw new Error('No arrow: paste one from FigJam');

const a = src.clone();
section.appendChild(a);
a.connectorStart = { endpointNodeId: from.id, magnet: 'RIGHT' };
a.connectorEnd   = { endpointNodeId: to.id,   magnet: 'LEFT' };
a.connectorLineType = 'STRAIGHT';
a.connectorStartStrokeCap = 'NONE';
a.connectorEndStrokeCap = 'ARROW_LINES';
a.strokeWeight = 4;
a.strokes = [{ type: 'SOLID', color: { r: 0xF0 / 255, g: 0x4A / 255, b: 0x16 / 255 } }]; // Forge Orange
a.dashPattern = []; // branch: [6, 4] + Hot Orange; error: [2, 4] + Hot red
const font = { family: 'Roboto Mono', style: 'Medium' };
await figma.loadFontAsync(font);
a.text.fontName = font;
a.text.characters = 'tapped Pay';
a.name = 'Arrow · tapped Pay';
```
