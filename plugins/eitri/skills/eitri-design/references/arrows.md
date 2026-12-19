# Drawing flow arrows in a Figma design file

Look and legend come from `flows-and-annotation.md`: main path solid Forge Orange `#F04A16`,
branch dashed Silver `#D4D4D4`, back dotted Steel `#666666`; orthogonal routing; an
`Arrow label` component on every arrow with the user action. This file is only about how
to draw them.

A script can't create a connector in a design file (`figma.createConnector` only works in
FigJam). There are two ways, in order of preference:

1. **Clone a connector pasted from FigJam.** Connectors stay attached to frames when frames
   move. Needs a one-time setup by the person.
2. **Plain vectors**, as in the original Eitri flow sheets, when no connector is in the file.
   They don't follow frames: redraw them after any layout change.

Mixed is normal: main-path arrows are connector clones (magnets `RIGHT` → `LEFT`), but a
branch and a return between the same two screens (`Tapped Pay · declined`, `Tapped Try again`)
are plain vectors in their own column-gap lanes, 100-200 px apart. Figma's elbow router sends
every connector through the middle of the gap, so two connectors there draw on top of each
other, and endpoint `position` overrides make it hug the target frame's edge. Keep the source
connector in the file, named `_source · FigJam arrow (keep)`.

## One-time setup for option 1 (done by the person)

1. Open the feature's FigJam flowchart and select any arrow.
2. Copy it (Ctrl+C / Cmd+C).
3. Paste it into the product file on a utility page, e.g. `_service`.

If no connector is found, ask the person once; if they'd rather not, use plain vectors.

## Rules

- Every transition on the flowchart is one arrow, and its `Arrow label` text is the
  flowchart's label (the user action, about 6 words max).
- Same row: from the frame's right edge (`RIGHT`) to the next frame's left edge (`LEFT`),
  straight. Next row or lane: `BOTTOM` → `TOP`, elbowed (90 degree) if not aligned.
- Weight 2, arrowhead only at the end. Leave the connector's own text empty and centre an
  `Arrow label` instance on the midpoint of the longest segment.
- An arrow never runs across frames. If one would, move the frames first.
- Plain vectors: build one vector per arrow with `setVectorNetworkAsync` (vertices in order,
  `strokeCap: 'ARROW_LINES'` on the last vertex only), then set strokes and `dashPattern`.
  Same-row: right edge → left edge at the frame's vertical centre. Next lane or branch: right
  edge → middle of the column gap → down → left edge of the target.
- Layer name `Arrow · <label>`. A clone keeps the source's name, so rename it.
- Trap: deleting a frame deletes the connectors attached to it. Reattach first
  (`connectorStart`, `connectorEnd`), then delete.

## Code (option 1)

```js
// Inputs: `section` = the feature's SectionNode; `from`, `to` = the two frames;
// `kind` = 'main' | 'branch' | 'back'; `label` = the flowchart's transition label.
let src = null;
for (const p of figma.root.children) {
  await p.loadAsync();
  src = p.findAllWithCriteria({ types: ['CONNECTOR'] })[0];
  if (src) break;
}
if (!src) throw new Error('No connector: paste one from FigJam, or draw plain vectors');

const hex = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const style = {
  main:   { color: '#F04A16', dash: [] },     // Forge Orange, solid
  branch: { color: '#D4D4D4', dash: [6, 4] }, // Silver, dashed
  back:   { color: '#666666', dash: [2, 4] }, // Steel, dotted
}[kind];

const a = src.clone();
section.appendChild(a);
const sameRow = Math.abs(from.y - to.y) < 1;
a.connectorStart = { endpointNodeId: from.id, magnet: sameRow ? 'RIGHT' : 'BOTTOM' };
a.connectorEnd   = { endpointNodeId: to.id,   magnet: sameRow ? 'LEFT' : 'TOP' };
a.connectorLineType = sameRow ? 'STRAIGHT' : 'ELBOWED';
a.connectorStartStrokeCap = 'NONE';
a.connectorEndStrokeCap = 'ARROW_LINES';
a.strokeWeight = 2;
a.strokes = [{ type: 'SOLID', color: hex(style.color) }];
a.dashPattern = style.dash;
await figma.loadFontAsync(a.text.fontName);
a.text.characters = '';
a.name = `Arrow · ${label}`;
// Then place an `Arrow label` instance with `label` on the midpoint of the longest segment.
```
