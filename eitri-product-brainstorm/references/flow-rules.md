# Screen flowchart in FigJam

Draw with generate_diagram, type flowchart LR. Before the call,
load the figma-generate-diagram skill from the Figma plugin.

1. Lane = subgraph: id laneA, laneB; title "A · Name".
   Lanes go in the order of the user's path.
2. Screen = rectangle a1["A1 · Name"]. Code and name match
   brief.md.
3. Condition or system decision = diamond, no code: it's not a screen.
4. Start and end = oval. Push, SMS, email = parallelogram.
5. Every arrow between screens is labeled with the user's action
   in their words. A transition with no action (the system does it)
   has no label.
6. Branches and exceptions come after the main path of the same lane.
7. Node ids in Latin camelCase. Not end, graph, subgraph.
8. No emoji, HTML or \n in labels. Labels with symbols go in quotes.
9. After generating, check the nodes against the screens table in
   brief.md and put the board link in the "Flowchart" section.

## Shapes

| Shape | Meaning | In Mermaid |
|---|---|---|
| Oval | start or end of a flow | `start(["Opened the app"])` |
| Rectangle | a screen, always with a code | `a1["A1 · Menu"]` |
| Diamond | a condition or system decision, not a screen | `paid{"Payment OK?"}` |
| Parallelogram | an outside event: push, SMS, email | `push[/Push: coffee is ready/]` |
| Frame | a lane: one flow | `subgraph laneA ["A · Pick a drink"]` |
| Labeled arrow | a user action | `a1 -->\|"picked a cappuccino"\| a2` |

A diamond is not a screen: if it gets a code, the design skill will try
to draw a screen for it. Only rectangles get codes.

## Example

```mermaid
flowchart LR
  start(["Opened the app"])
  subgraph laneA ["A · Pick a drink"]
    a1["A1 · Menu"]
    a2["A2 · Pick a drink"]
  end
  subgraph laneB ["B · Payment"]
    b1["B1 · Cart"]
    b2["B2 · Payment"]
    paid{"Payment OK?"}
    b3["B3 · Order accepted"]
    b4["B4 · Payment failed"]
  end
  start --> a1
  a1 -->|"picked a cappuccino"| a2
  a2 -->|"tapped Add to cart"| b1
  b1 -->|"tapped Checkout"| b2
  b2 -->|"tapped Pay"| paid
  paid -->|"yes"| b3
  paid -->|"no"| b4
```
