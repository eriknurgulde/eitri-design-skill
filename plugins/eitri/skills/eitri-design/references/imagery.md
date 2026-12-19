# Imagery, Custom Icons and Vectors: the Per-Project Visual Kit

A screen built only from text, cards and the stock icon set looks like a template. Every project gets
its own **visual kit**, made in step 0 next to the fit note and reused on every screen:

| Part | Count | Used for |
|---|---|---|
| Domain icons | 4-8 | menu rows, tabs, chips, empty states, list meta |
| Signature motif | 1 | one recurring graphic device (heat meter, dither strip, blueprint grid) |
| Image fields and object vectors | 1 per key screen | featured card, detail hero, success or empty screen |

Add a 6th line to the fit note: `Visual kit: icons cup, bean, milk, steam, timer, receipt · motif roast meter · image fields: featured card + detail · object vector cup`.

## 1. Domain icons (custom, same grammar as the set)

Draw them yourself as SVG. Never swap in emoji or an off-brand icon pack, and never stretch a stock
icon to mean something else (the flame is not "roast", unless it is).

Grammar, identical to `assets/icons/icons.json`: 24 x 24 grid, 2px safe margin, stroke 1.75
`currentColor`, square caps, miter joins, **no fill**, one object per icon, 8-14 path commands, no
curves smaller than 2px radius. Straight edges and angles first; a curve only where the object has one.
Draw each icon as an object seen from the side or front, never a scene.

Coffee set (inner markup, paste into `icons.json` for a code project or into `createNodeFromSvg` for Figma):

```
cup     <path d="M4 9h13v4.5L14 20H7l-3-6.5z"/><path d="M17 11h3v3.5h-3.5"/><path d="M8 3v3M12 3v3"/>
bean    <path d="M12 3c4.5 0 7 3.5 7 8s-3 10-7 10-7-5.5-7-10 2.5-8 7-8z"/><path d="M12 4c-3 3.5 3 6 0 8.5s3 5 0 8"/>
milk    <path d="M8 3h8l2 4v14H6V7z"/><path d="M6 7h12M9 12h6"/>
steam   <path d="M8 21c-2-3.5 2-5.5 0-9s2-5.5 0-9M16 21c-2-3.5 2-5.5 0-9s2-5.5 0-9"/>
timer   <circle cx="12" cy="13" r="7.5"/><path d="M12 13V8.5M9.5 3h5"/>
receipt <path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21z"/><path d="M8.5 8h7M8.5 12h7"/>
```

Other domains, same method: gym (barbell, plate, kettlebell, rope, stopwatch, rep counter), BBQ (grill,
tongs, thermometer, smoke), garage (wrench, piston, tyre, gauge, oil can), hackathon (terminal, board,
trophy, clock, pizza box). Pick objects from the product's own vocabulary list in the fit note.

**Build rules**
1. Draw at 24, check at 24 and 16; if two shapes merge at 16 simplify.
2. Name `icon/<name>`; Figma: `createNodeFromSvg`, set stroke to the Silver/Ash variable, make a
   component and place it on the **Eitri DS** page beside the `icon/*` set. Instances in screens, never
   loose vectors. Code: add to `icons.json`, run `node scripts/build.mjs`.
3. Colors: Silver default, Ash inactive, Hot red / Forge for the one active or alert icon. Heat accent
   only through the Theme variable.
4. Use them where text alone would carry the meaning: row leading icons, tab icons, spec rows
   (`timer 4 MIN`), empty states at 48-64px in Ash.

## 2. The signature motif (one per project)

A repeating graphic that says "this product" on every screen, in the approved devices only:

| Motif | Recipe | Fits |
|---|---|---|
| Heat meter | 5-10 square segments, filled with the brand gradient up to the level, Iron after; mono label | roast, spice, intensity, RPE |
| Dither chip | 8px dot/pixel grid fading from Ember to Void, clipped to a card corner or image edge | any, best behind a hero word |
| Blueprint grid | 1px Iron lines every 24px at 40% opacity with tick marks and mono coordinates in the margin | tools, garage, dev, maker |
| Brand line | 2-4px continuous gradient line as divider, progress and underline | any |
| Index tape | stacked mono labels `01 / 02 / 03` with a hairline, like a spec sheet | lists, wizards |

Use the motif on at least three screens of a flow, at the same position, so it reads as identity and
not decoration. Build it as a component. Never animate it for its own sake.

## 3. Image fields and object vectors

Imagery is of two kinds only. The skill never generates, fetches or fakes photos.

**Image field.** A named, sized slot where a real image goes: a frame `Image field / 1:1` (card media),
`4:3` or `16:10` (detail hero), with an image fill ready to replace, Graphite 01 background, 1px Iron hairline, 0 or
4px radius, and a mono caption chip in a corner (`PHOTO 1:1`, or the product's own `LOT 14 · ETHIOPIA`).
Inside the empty field sits the object vector below, so the slot already reads as the product. In code it is
an `<img>` or `background-image` with the same box. If the target has real images, fill the field with them.

**Object vector.** A hand-drawn SVG that describes one object of the product (a cup, a bean, a barbell, a
helmet): line art in Silver and Ash, stroke 1.75 like the icons, square geometry, heat accent on one detail
only, no gradients except the brand gradient, no soft shadows, drawn large (96-160px) and centred or
cropped by the field. Same object family as the domain icons, bigger and with more detail (steam, latte
line, bean crease). Use it for list and card media, empty states, success, onboarding.

Where: featured or list card media (1:1 or 4:5), detail hero (full width, 4:3), success or empty (object
vector alone, no field). Not behind body text.

## 4. Bans

- Stock-photo look: smiling people, laptops on desks, handshakes, white or bright daylight backgrounds.
- Emoji or emoji-style icons anywhere, including as "images".
- 3D blobs, glossy spheres, isometric clip-art, "Corporate Memphis" people, AI sparkle icons.
- Gradients other than the brand gradient; rainbow or purple-blue "AI" gradients.
- Images with baked-in text or fake logos; images that disagree on lighting or style.
- Placeholder grey boxes or `image` icons left in a finished screen (acceptable only in a labelled wireframe).
- Decoration with no job: a motif or icon that carries no meaning or that appears once.
