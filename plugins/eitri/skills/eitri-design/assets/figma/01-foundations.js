// Eitri Figma bootstrap 1/3: foundations (color styles, text styles, variables, icon components).
// Run the whole file with the Figma MCP `use_figma` tool against the target file. Then run 02 and 03.
// Safe to re-run: styles, variables and icons are matched by name and updated in place, never duplicated.
// Everything lands on the page named PAGE_NAME (created if missing).
// The DATA block is generated from assets/tokens.json and assets/icons/icons.json by `node scripts/build.mjs`.
// Do not edit it by hand.
const PAGE_NAME = 'Eitri DS';
/* @generated:start */
const DATA = {"colorStyles":[["Neutrals/BG - Void","#080808"],["Neutrals/Cards - Graphite 00","#181818"],["Neutrals/Active - Graphite 01","#202020"],["Neutrals/Disabled - Iron","#343434"],["Neutrals/Muted - Steel","#666666"],["Neutrals/Secondary - Ash","#999999"],["Neutrals/Primary - Silver","#D4D4D4"],["Neutrals/Heading - White","#F5F5F2"],["Neutrals/Hover Heading - Heat","#FFF8E8"],["Heat Palette/Ambient - Ember","#4A0804"],["Heat Palette/Deep Ember","#700D06"],["Heat Palette/Active - Forge Red","#A51D0B"],["Heat Palette/Hot red","#D63212"],["Heat Palette/Brand - Forge Orange","#F04A16"],["Heat Palette/Hot Orange","#FF741C"],["Heat Palette/Almost - Incandescent","#FF9D2E"],["Heat Palette/Max - White-hot","#FFD56A"],["Heat Palette/Core Glow","#FFF1C2"]],"gradientStyle":"Heat Palette/Gradient - Ember → Core Glow","gradient":["#4A0804","#700D06","#A51D0B","#D63212","#F04A16","#FF741C","#FF9D2E","#FFD56A","#FFF1C2"],"textStyles":[["Text Font/Display CC XL","Climate Crisis","Regular",108,130,"ORIGINAL",0],["Text Font/Display CC L","Climate Crisis","Regular",72,88,"ORIGINAL",0],["Text Font/H1 CC","Climate Crisis","Regular",48,48,"UPPER",0],["Text Font/Display Manrope","Manrope","ExtraBold",96,112,"ORIGINAL",0],["Text Font/H2 Manrope","Manrope","ExtraBold",40,48,"UPPER",-3],["Text Font/H3 Manrope","Manrope","Bold",32,38,"UPPER",-3],["Text Font/H4 Manrope","Manrope","Bold",28,34,"UPPER",-3],["Text Font/H5 Manrope","Manrope","Bold",24,28,"ORIGINAL",-3],["Text Font/T1 Manrope","Manrope","Bold",18,24,"ORIGINAL",0],["Text Font/T2 Manrope","Manrope","Bold",16,22,"ORIGINAL",0],["Text Font/B1 Manrope","Manrope","Regular",16,24,"ORIGINAL",0],["Text Font/B2 Manrope","Manrope","Medium",16,24,"ORIGINAL",0],["Text Font/B3 Manrope","Manrope","Regular",14,20,"ORIGINAL",0],["Text Font/B4 Manrope","Manrope","Medium",14,20,"ORIGINAL",0],["Text Font/S1 Manrope","Manrope","Medium",12,20,"ORIGINAL",0],["Text Font/M1 Roboto Mono","Roboto Mono","Regular",14,20,"ORIGINAL",0],["Text Font/M2 Roboto Mono","Roboto Mono","Medium",14,20,"ORIGINAL",0],["Button Font/Giant","Manrope","Bold",18,24,"ORIGINAL",0],["Button Font/Large","Manrope","Bold",16,20,"ORIGINAL",0],["Button Font/Medium","Manrope","Bold",14,16,"ORIGINAL",0],["Button Font/Small","Manrope","Bold",12,12,"ORIGINAL",0],["Laptop/Hero","Manrope","ExtraBold",96,90,"UPPER",-3],["Laptop/Display CC L","Climate Crisis","Regular",96,112,"UPPER",0],["Laptop/Display CC M","Climate Crisis","Regular",60,68,"UPPER",0],["Laptop/Display CC S","Climate Crisis","Regular",40,44,"UPPER",0],["Laptop/H2","Manrope","ExtraBold",40,48,"UPPER",0],["Laptop/Lead","Manrope","Regular",18,28,"ORIGINAL",0],["Tablet/Hero","Manrope","ExtraBold",72,68,"UPPER",-3],["Tablet/Display CC L","Climate Crisis","Regular",84,100,"UPPER",0],["Tablet/Display CC M","Climate Crisis","Regular",64,72,"UPPER",0],["Tablet/H2","Manrope","ExtraBold",36,42,"UPPER",0],["Tablet/Title","Manrope","Bold",22,28,"ORIGINAL",0],["Tablet/Title S","Manrope","Bold",18,23,"ORIGINAL",0],["Tablet/Lead","Manrope","Regular",17,26,"ORIGINAL",0],["Tablet/Body","Manrope","Regular",16,24,"ORIGINAL",0],["Tablet/Body S","Manrope","Regular",15,22,"ORIGINAL",0],["Tablet/Label","Manrope","Medium",15,20,"ORIGINAL",0],["Tablet/Nav","Manrope","Medium",15,20,"ORIGINAL",0],["Tablet/Button L","Manrope","Bold",18,24,"ORIGINAL",0],["Tablet/Button","Manrope","Bold",16,20,"ORIGINAL",0],["Tablet/Chart label","Manrope","Medium",14,18,"ORIGINAL",0],["Tablet/Mono","Roboto Mono","Regular",13,18,"ORIGINAL",0],["Mobile/Hero","Manrope","ExtraBold",38,36,"UPPER",-3],["Mobile/Display CC L","Climate Crisis","Regular",44,52,"UPPER",0],["Mobile/Display CC M","Climate Crisis","Regular",32,36,"UPPER",0],["Mobile/H2","Manrope","ExtraBold",24,28,"UPPER",0],["Mobile/H3","Manrope","ExtraBold",20,24,"UPPER",0],["Mobile/Title","Manrope","Bold",17,22,"ORIGINAL",0],["Mobile/Lead","Manrope","Regular",15,22,"ORIGINAL",0],["Mobile/Body","Manrope","Regular",14,21,"ORIGINAL",0],["Mobile/Input","Manrope","Regular",16,22,"ORIGINAL",0],["Mobile/Label","Manrope","Medium",14,20,"ORIGINAL",0],["Mobile/Button L","Manrope","Bold",16,20,"ORIGINAL",0],["Mobile/Button","Manrope","Bold",15,20,"ORIGINAL",0],["Mobile/Caption","Manrope","Medium",12,16,"ORIGINAL",0],["Mobile/Chart label","Manrope","Medium",12,15,"ORIGINAL",0],["Mobile/Mono","Roboto Mono","Regular",12,16,"ORIGINAL",0]],"responsiveTextStyles":[["Responsive/Hero","Manrope","ExtraBold","hero","UPPER",-3],["Responsive/Display L","Climate Crisis","Regular","display-l","UPPER",0],["Responsive/Display M","Climate Crisis","Regular","display-m","UPPER",0],["Responsive/H2","Manrope","ExtraBold","h2","UPPER",0],["Responsive/H3","Manrope","ExtraBold","h3","UPPER",0],["Responsive/Title","Manrope","Bold","title","ORIGINAL",0],["Responsive/Lead","Manrope","Regular","lead","ORIGINAL",0],["Responsive/Body","Manrope","Regular","body","ORIGINAL",0],["Responsive/Label","Manrope","Medium","label","ORIGINAL",0],["Responsive/Button","Manrope","Bold","button","ORIGINAL",0],["Responsive/Caption","Manrope","Medium","caption","ORIGINAL",0],["Responsive/Mono","Roboto Mono","Regular","mono","UPPER",0],["Responsive/Mono Medium","Roboto Mono","Medium","mono","UPPER",0],["Responsive/Display S","Climate Crisis","Regular","h2","UPPER",0]],"primitives":{"void":"#080808","graphite-00":"#181818","graphite-01":"#202020","iron":"#343434","steel":"#666666","ash":"#999999","silver":"#D4D4D4","white":"#F5F5F2","heat-tint":"#FFF8E8","ember":"#4A0804","deep-ember":"#700D06","forge-red":"#A51D0B","hot-red":"#D63212","forge-orange":"#F04A16","hot-orange":"#FF741C","incandescent":"#FF9D2E","white-hot":"#FFD56A","core-glow":"#FFF1C2"},"spacing":[4,6,8,10,12,16,20,24,28,32,40,48,56,64,80,96,104],"themes":{"Forge":{"bg":"void","surface":"graphite-00","surface-raised":"graphite-01","surface-muted":"iron","border":"iron","border-strong":"steel","text-heading":"white","text-body":"silver","text-muted":"ash","text-subtle":"steel","secondary":"ash","secondary-hover":"silver","secondary-pressed":"steel","on-secondary":"iron","primary":"forge-orange","primary-hover":"hot-orange","primary-pressed":"hot-red","on-primary":"white","on-primary-icon":"core-glow","accent":"forge-orange","accent-hover":"hot-orange","emphasis":"forge-red","accent-surface":"ember"},"Ember":{"bg":"void","surface":"graphite-00","surface-raised":"graphite-01","surface-muted":"iron","border":"iron","border-strong":"steel","text-heading":"white","text-body":"silver","text-muted":"ash","text-subtle":"steel","secondary":"ash","secondary-hover":"silver","secondary-pressed":"steel","on-secondary":"iron","primary":"hot-red","primary-hover":"forge-orange","primary-pressed":"forge-red","on-primary":"white","on-primary-icon":"core-glow","accent":"hot-orange","accent-hover":"incandescent","emphasis":"hot-red","accent-surface":"ember"},"Spark":{"bg":"void","surface":"graphite-00","surface-raised":"graphite-01","surface-muted":"iron","border":"iron","border-strong":"steel","text-heading":"white","text-body":"silver","text-muted":"ash","text-subtle":"steel","secondary":"ash","secondary-hover":"silver","secondary-pressed":"steel","on-secondary":"iron","primary":"incandescent","primary-hover":"white-hot","primary-pressed":"hot-orange","on-primary":"void","on-primary-icon":"deep-ember","accent":"incandescent","accent-hover":"white-hot","emphasis":"hot-orange","accent-surface":"deep-ember"},"Forge AA":{"bg":"void","surface":"graphite-00","surface-raised":"graphite-01","surface-muted":"iron","border":"iron","border-strong":"steel","text-heading":"white","text-body":"silver","text-muted":"ash","text-subtle":"ash","secondary":"ash","secondary-hover":"silver","secondary-pressed":"steel","on-secondary":"iron","primary":"forge-orange","primary-hover":"hot-orange","primary-pressed":"hot-red","on-primary":"void","on-primary-icon":"ember","accent":"forge-orange","accent-hover":"hot-orange","emphasis":"forge-red","accent-surface":"ember"}},"layout":{"modes":["Desktop","Laptop","Tablet","Mobile"],"vars":{"page-padding":[80,40,32,20],"section-gap":[108,104,88,56],"title-gap":[40,32,32,20],"card-padding":[24,24,24,16],"card-gap":[24,16,16,12],"tap-target":[44,44,48,48],"font/hero":[119,96,72,38],"line/hero":[112,90,68,36],"font/display-l":[108,96,84,44],"line/display-l":[130,112,100,52],"font/display-m":[72,60,64,32],"line/display-m":[88,68,72,36],"font/h2":[40,40,36,24],"line/h2":[48,48,42,28],"font/h3":[32,28,28,20],"line/h3":[38,34,34,24],"font/title":[24,22,22,17],"line/title":[28,28,28,22],"font/lead":[18,18,17,15],"line/lead":[28,28,26,22],"font/body":[16,16,16,14],"line/body":[24,24,24,21],"font/label":[14,15,15,14],"line/label":[20,20,20,20],"font/button":[16,16,16,15],"line/button":[20,20,20,20],"font/caption":[12,12,12,12],"line/caption":[20,16,16,16],"font/mono":[14,13,13,12],"line/mono":[20,18,18,16]}},"icons":{"arrow-up-right":"<path d=\"M7 17L17 7M8 7h9v9\"/>","arrow-right":"<path d=\"M4 12h15M13 5.5l6.5 6.5-6.5 6.5\"/>","arrow-left":"<path d=\"M20 12H5M11 5.5L4.5 12l6.5 6.5\"/>","chevron-down":"<path d=\"M6 9.5l6 6 6-6\"/>","chevron-right":"<path d=\"M9.5 6l6 6-6 6\"/>","check":"<path d=\"M4.5 12.5l5 5 10-11\"/>","close":"<path d=\"M6 6l12 12M18 6L6 18\"/>","plus":"<path d=\"M12 5v14M5 12h14\"/>","minus":"<path d=\"M5 12h14\"/>","search":"<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M15.5 15.5L20 20\"/>","bell":"<path d=\"M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z\"/><path d=\"M10 21h4\"/>","settings":"<path d=\"M4 7h10M18 7h2M4 17h4M12 17h8\"/><path d=\"M14 4.5h4v5h-4zM8 14.5h4v5H8z\"/>","more":"<path d=\"M5 11.25h1.5v1.5H5zM11.25 11.25h1.5v1.5h-1.5zM17.5 11.25H19v1.5h-1.5z\"/>","filter":"<path d=\"M4 6h16M7 12h10M10 18h4\"/>","calendar":"<path d=\"M4 6h16v14H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>","lock":"<path d=\"M5.5 10.5h13v10h-13zM8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3\"/>","eye":"<path d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.75\"/>","edit":"<path d=\"M4 20h4L19.5 8.5l-4-4L4 16zM13.5 6.5l4 4\"/>","trash":"<path d=\"M4 6.5h16M9 6.5v-3h6v3M6.5 6.5l1 14h9l1-14M10.5 10.5v6M13.5 10.5v6\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 11v5.5M12 7.5v1\"/>","alert":"<path d=\"M12 3.5l9.5 16.5h-19z\"/><path d=\"M12 9.5v5M12 16.5v1.5\"/>","play":"<path d=\"M7 4.5v15l12-7.5z\"/>","pause":"<path d=\"M7 5h3.5v14H7zM13.5 5H17v14h-3.5z\"/>","flame":"<path d=\"M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.3 2.3-5.3 3.6-7.8.5 1.6 1.4 2.6 2.4 3.1C11.8 6.6 13 4.4 14.8 3c.2 3 1.4 4.6 2.5 6.2 1 1.4 1.7 3 1.7 5 0 3.8-3 6.8-7 6.8z\"/>","code":"<path d=\"M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15\"/>","chart":"<path d=\"M3.5 3.5v17h17M7.5 15l4-4 3 3 6-6\"/>","ai-brain":"<path d=\"M7 7h10v10H7zM10 10h4v4h-4zM9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5\"/>","product-design":"<path d=\"M12 3.5l6 7-6 10-6-10z\"/><path d=\"M12 3.5v8\"/><circle cx=\"12\" cy=\"13\" r=\"1.5\"/>","account":"<circle cx=\"12\" cy=\"12\" r=\"9.25\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M6.3 18.4c1.5-1.9 3.5-2.9 5.7-2.9s4.2 1 5.7 2.9\"/>","person":"<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5\"/>","mail":"<path d=\"M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7\"/>","selected":"<path d=\"M4 4h16v16H4z\"/><path d=\"M8 12.5l3 3 5.5-6.5\"/>","download":"<path d=\"M12 4v11M7 10.5l5 5 5-5M4.5 20h15\"/>","upload":"<path d=\"M12 16V5M7 9.5l5-5 5 5M4.5 20h15\"/>","book":"<path d=\"M4 4.5h6.5c.8 0 1.5.7 1.5 1.5 0-.8.7-1.5 1.5-1.5H20v15h-6.5c-.8 0-1.5.7-1.5 1.5 0-.8-.7-1.5-1.5-1.5H4zM12 6v15\"/>","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>","location":"<path d=\"M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>","pro-plus":"<path d=\"M4 4h16v16H4zM12 8v8M8 12h8\"/>","target":"<circle cx=\"12\" cy=\"12\" r=\"9.25\"/><circle cx=\"12\" cy=\"12\" r=\"5.25\"/><circle cx=\"12\" cy=\"12\" r=\"1.5\"/>","briefcase":"<path d=\"M3 7.5h18v12.5H3zM8.5 7.5v-3h7v3M3 13h18\"/>","home":"<path d=\"M3.5 10.5L12 3.5l8.5 7v10h-6v-6h-5v6h-6z\"/>","dumbbell":"<path d=\"M3.5 9v6M6.5 6.5v11M17.5 6.5v11M20.5 9v6M6.5 12h11\"/>","trophy":"<path d=\"M7.5 4h9v6a4.5 4.5 0 0 1-9 0zM12 14.5V18M8.5 20.5h7M7.5 6H4v2.5a3 3 0 0 0 3.5 3M16.5 6H20v2.5a3 3 0 0 1-3.5 3\"/>"}};
/* @generated:end */

const report = { created: 0, updated: 0, warnings: [] };
const hex = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const count = existed => { existed ? report.updated++ : report.created++; };

// 1. Color styles
const paintByName = new Map((await figma.getLocalPaintStylesAsync()).map(s => [s.name, s]));
for (const [name, h] of DATA.colorStyles) {
  let s = paintByName.get(name); count(!!s);
  if (!s) { s = figma.createPaintStyle(); s.name = name; paintByName.set(name, s); }
  s.paints = [{ type: 'SOLID', color: hex(h) }];
}
{
  let g = paintByName.get(DATA.gradientStyle); count(!!g);
  if (!g) { g = figma.createPaintStyle(); g.name = DATA.gradientStyle; paintByName.set(g.name, g); }
  g.paints = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]],
    gradientStops: DATA.gradient.map((h, i, a) => ({ position: i / (a.length - 1), color: { ...hex(h), a: 1 } })) }];
}

// 2. Text styles (skips any style whose font is not installed and reports it)
const available = new Set((await figma.listAvailableFontsAsync()).map(f => f.fontName.family + '|' + f.fontName.style));
const neededFonts = [...new Set(DATA.textStyles.map(t => t[1] + '|' + t[2]))];
const missing = neededFonts.filter(f => !available.has(f));
if (missing.length) report.warnings.push('Missing fonts (install from Google Fonts, then re-run): ' + missing.join(', '));
await Promise.all(neededFonts.filter(f => available.has(f)).map(f => { const [family, style] = f.split('|'); return figma.loadFontAsync({ family, style }); }));
const textByName = new Map((await figma.getLocalTextStylesAsync()).map(s => [s.name, s]));
for (const [name, family, style, size, lh, textCase, tracking] of DATA.textStyles) {
  if (!available.has(family + '|' + style)) continue;
  let s = textByName.get(name); count(!!s);
  if (!s) { s = figma.createTextStyle(); s.name = name; }
  s.fontName = { family, style }; s.fontSize = size;
  s.lineHeight = { unit: 'PIXELS', value: lh };
  s.textCase = textCase;
  s.letterSpacing = { unit: 'PERCENT', value: tracking };
}

// 3. Variables: three collections.
//    Primitives (1 mode, hidden from publishing): raw heat + neutral colors, spacing, radius.
//    Theme (modes Forge / Ember / Spark / Forge AA): semantic color roles aliasing primitives.
//    Layout (modes Desktop / Laptop / Tablet / Mobile): paddings, gaps, tap size, font sizes, line heights.
const allVars = await figma.variables.getLocalVariablesAsync();
const allCols = await figma.variables.getLocalVariableCollectionsAsync();
function collection(name, modeNames) {
  let c = allCols.find(x => x.name === name);
  if (!c) { c = figma.variables.createVariableCollection(name); allCols.push(c); }
  modeNames.forEach((m, i) => {
    if (c.modes[i]) { if (c.modes[i].name !== m) c.renameMode(c.modes[i].modeId, m); }
    else c.addMode(m);
  });
  return c;
}
function upsertVar(col, name, type, valuesByMode, scopes) {
  let v = allVars.find(x => x.variableCollectionId === col.id && x.name === name); count(!!v);
  if (!v) { v = figma.variables.createVariable(name, col, type); allVars.push(v); }
  v.scopes = scopes;
  col.modes.forEach((m, i) => { const val = valuesByMode[Math.min(i, valuesByMode.length - 1)]; if (val !== undefined) v.setValueForMode(m.modeId, val); });
  return v;
}
const prim = collection('Primitives', ['Value']);
prim.hiddenFromPublishing = true;
const primColor = {};
for (const [name, h] of Object.entries(DATA.primitives)) primColor[name] = upsertVar(prim, 'color/' + name, 'COLOR', [{ ...hex(h), a: 1 }], []);
for (const n of DATA.spacing) upsertVar(prim, 'space/' + n, 'FLOAT', [n], ['GAP', 'WIDTH_HEIGHT']);
upsertVar(prim, 'radius/none', 'FLOAT', [0], ['CORNER_RADIUS']);
upsertVar(prim, 'radius/round', 'FLOAT', [9999], ['CORNER_RADIUS']);

const themeModes = Object.keys(DATA.themes);
const theme = collection('Theme', themeModes);
const roles = Object.keys(DATA.themes[themeModes[0]]).filter(k => !k.startsWith('_'));
for (const role of roles) {
  const scopes = role.startsWith('text') || role.startsWith('on-') ? ['TEXT_FILL', 'STROKE_COLOR', 'SHAPE_FILL'] : role.startsWith('border') || role === 'emphasis' ? ['STROKE_COLOR'] : ['ALL_FILLS', 'STROKE_COLOR'];
  upsertVar(theme, role, 'COLOR', themeModes.map(m => figma.variables.createVariableAlias(primColor[DATA.themes[m][role]])), scopes);
}

const layout = collection('Layout', DATA.layout.modes);
const layoutVar = {};
for (const [name, vals] of Object.entries(DATA.layout.vars)) {
  const scopes = name.startsWith('font/') ? ['FONT_SIZE'] : name.startsWith('line/') ? ['LINE_HEIGHT'] : name === 'tap-target' ? ['WIDTH_HEIGHT'] : ['GAP'];
  layoutVar[name] = upsertVar(layout, name, 'FLOAT', vals, scopes);
}

// 3b. Responsive text styles: font size + line height bound to the Layout collection.
for (const [name, family, style, key, textCase, tracking] of DATA.responsiveTextStyles) {
  if (!available.has(family + '|' + style)) continue;
  let s = textByName.get(name); count(!!s);
  if (!s) { s = figma.createTextStyle(); s.name = name; textByName.set(name, s); }
  s.fontName = { family, style }; s.textCase = textCase; s.letterSpacing = { unit: 'PERCENT', value: tracking };
  s.fontSize = DATA.layout.vars['font/' + key][0]; s.lineHeight = { unit: 'PIXELS', value: DATA.layout.vars['line/' + key][0] };
  try { s.setBoundVariable('fontSize', layoutVar['font/' + key]); s.setBoundVariable('lineHeight', layoutVar['line/' + key]); }
  catch (e) { report.warnings.push(`Could not bind ${name} to Layout variables: ${e.message}`); }
}


// 4. Page + icon components (stroke bound to the "Neutrals/Secondary - Ash" style)
let page = figma.root.children.find(p => p.name === PAGE_NAME);
if (!page) { page = figma.createPage(); page.name = PAGE_NAME; }
await figma.setCurrentPageAsync(page);
let iconFrame = page.children.find(n => n.type === 'FRAME' && n.name === 'Icons');
if (!iconFrame) {
  iconFrame = figma.createAutoLayout('HORIZONTAL', { name: 'Icons', itemSpacing: 24, counterAxisSpacing: 24, paddingTop: 40, paddingBottom: 40, paddingLeft: 40, paddingRight: 40 });
  iconFrame.layoutWrap = 'WRAP'; iconFrame.primaryAxisSizingMode = 'FIXED'; iconFrame.resize(760, 100); iconFrame.counterAxisSizingMode = 'AUTO';
  iconFrame.x = 0; iconFrame.y = 0;
  await iconFrame.setFillStyleIdAsync(paintByName.get('Neutrals/BG - Void').id);
}
const ashId = paintByName.get('Neutrals/Secondary - Ash').id;
const ATTR = 'fill="none" stroke="#999999" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter"';
const existingIcons = new Set(page.findAllWithCriteria({ types: ['COMPONENT'] }).map(c => c.name));
const iconIds = {};
for (const [name, inner] of Object.entries(DATA.icons)) {
  if (existingIcons.has('icon/' + name)) { report.updated++; continue; }
  const svg = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${inner.replace(/<(path|circle|rect|line|polyline|polygon)\b/g, `<$1 ${ATTR}`)}</svg>`;
  const tmp = figma.createNodeFromSvg(svg);
  const c = figma.createComponent(); c.name = 'icon/' + name; c.resize(24, 24); c.fills = [];
  for (const ch of [...tmp.children]) { c.appendChild(ch); ch.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }; }
  tmp.remove();
  for (const v of c.findAll(n => 'strokes' in n && n.strokes.length > 0)) await v.setStrokeStyleIdAsync(ashId);
  c.description = `Eitri line icon "${name}". Recolor the stroke with a Neutrals/Heat Palette style only (Ash inactive, Forge Orange active, Silver neutral, Core Glow on orange buttons).`;
  iconFrame.appendChild(c); iconIds[name] = c.id; report.created++;
}
return { page: page.id, iconFrame: iconFrame.id, newIcons: Object.keys(iconIds).length, ...report };
