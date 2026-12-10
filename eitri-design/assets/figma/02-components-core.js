// Eitri Figma bootstrap 2/3: core components.
// Button, Icon button, Tag, Text field, Checkbox, Toggle, Option card, Filter tab, Progress bar,
// Status bar, Home indicator, Tab bar item, App bottom nav.
// Requires 01-foundations.js. Run with the Figma MCP `use_figma` tool. Safe to re-run: existing sets are skipped.
const PAGE_NAME = 'Eitri DS'; // in the original Eitri file use 'DS'

// ---------- shared prelude (same in 02 and 03) ----------
const page = figma.root.children.find(p => p.name === PAGE_NAME);
if (!page) throw new Error(`Page "${PAGE_NAME}" not found. Run 01-foundations.js first.`);
await figma.setCurrentPageAsync(page);
const P = new Map((await figma.getLocalPaintStylesAsync()).map(s => [s.name.split('/').pop().replace(/^.*? -\s?/, ''), s.id]));
const T = new Map((await figma.getLocalTextStylesAsync()).map(s => [s.name, s]));
const I = new Map(page.findAllWithCriteria({ types: ['COMPONENT'] }).filter(c => c.name.startsWith('icon/')).map(c => [c.name.slice(5), c]));
if (!P.has('Forge Orange') || !T.size || !I.size) throw new Error('Eitri styles or icons missing. Run 01-foundations.js first.');
await Promise.all([...new Set([...T.values()].map(s => JSON.stringify(s.fontName)))].map(f => figma.loadFontAsync(JSON.parse(f))));
const pid = c => { const id = P.get(c); if (!id) throw new Error('Missing color style ' + c); return id; };
const fill = (n, c) => n.setFillStyleIdAsync(pid(c));
const stroke = async (n, c, w = 1, sides) => {
  await n.setStrokeStyleIdAsync(pid(c)); n.strokeAlign = 'INSIDE';
  if (sides) { n.strokeTopWeight = sides[0]; n.strokeRightWeight = sides[1]; n.strokeBottomWeight = sides[2]; n.strokeLeftWeight = sides[3]; } else n.strokeWeight = w;
};
async function txt(s, style, color, name) {
  const st = T.get(style); if (!st) throw new Error('Missing text style ' + style);
  const t = figma.createText(); await t.setTextStyleIdAsync(st.id); t.characters = s; await fill(t, color); if (name) t.name = name; return t;
}
async function tint(node, c) { for (const v of node.findAll(n => 'strokes' in n && n.strokes.length && !['FRAME', 'INSTANCE', 'COMPONENT'].includes(n.type))) await v.setStrokeStyleIdAsync(pid(c)); }
async function icon(name, size, color) { const i = I.get(name).createInstance(); i.name = 'Icon'; if (size !== 24) i.resize(size, size); await tint(i, color); return i; }
const AL = (dir, props = {}) => { const f = figma.createAutoLayout(dir, props); f.fills = []; return f; };
// Swapping an icon via INSTANCE_SWAP renames the layer to the icon's name, so match both.
const iconOf = n => n.findOne(c => c.type === 'INSTANCE' && (c.name === 'Icon' || c.name.startsWith('icon/')));
const errors = [];
const go = (d, dur) => ({ type: 'NODE', destinationId: d.id, navigation: 'CHANGE_TO', transition: { type: 'SMART_ANIMATE', easing: { type: 'EASE_OUT' }, duration: dur }, preserveScrollPosition: false });
async function react(n, trig, d, dur = 0.2) { if (!n || !d) return; try { await n.setReactionsAsync([...n.reactions, { trigger: { type: trig }, actions: [go(d, dur)] }]); } catch (e) { errors.push(String(e)); } }
const exists = name => page.findOne(n => (n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') && n.name === name);
function product(axes) { return Object.entries(axes).reduce((acc, [k, vals]) => acc.flatMap(a => vals.map(v => ({ ...a, [k]: v }))), [{}]); }
const built = [], skipped = [];
let container;
async function section(name) {
  container = page.children.find(n => n.type === 'FRAME' && n.name === name);
  if (!container) {
    const maxY = Math.max(0, ...page.children.map(n => n.y + n.height));
    container = figma.createAutoLayout('VERTICAL', { name, itemSpacing: 48, paddingTop: 40, paddingBottom: 40, paddingLeft: 40, paddingRight: 40 });
    await fill(container, 'Void'); container.x = 0; container.y = maxY + 120;
  }
}
async function makeSet(name, axes, build, description) {
  if (exists(name)) { skipped.push(name); return null; }
  container.appendChild(await txt(name.toUpperCase(), 'Text Font/M2 Roboto Mono', 'Forge Orange'));
  const comps = [], K = {};
  for (const v of product(axes)) {
    const c = await build(v); if (!c) continue;
    c.name = Object.entries(v).map(([k, x]) => `${k}=${x}`).join(', ');
    comps.push(c); K[Object.values(v).join('|')] = c;
  }
  const set = figma.combineAsVariants(comps, container); set.name = name; set.description = description;
  set.layoutMode = 'HORIZONTAL'; set.layoutWrap = 'WRAP'; set.itemSpacing = 16; set.counterAxisSpacing = 16;
  set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 24;
  set.primaryAxisSizingMode = 'FIXED'; set.resize(1200, 100); set.counterAxisSizingMode = 'AUTO';
  set.fills = []; set.strokes = [{ type: 'SOLID', color: { r: 0.59, g: 0.28, b: 1 } }]; set.dashPattern = [6, 4];
  built.push(name);
  return { set, K };
}
// Auto-layout component. Pass w and/or h to fix that axis; an omitted axis hugs its content.
// (resize() forces both axes to FIXED, so the sizing modes are set after it.)
function comp(dir, w, h) {
  const c = figma.createComponent(); c.layoutMode = dir; c.fills = [];
  c.resize(w || 100, h || 100);
  const horiz = dir === 'HORIZONTAL';
  c.primaryAxisSizingMode = (horiz ? w : h) ? 'FIXED' : 'AUTO';
  c.counterAxisSizingMode = (horiz ? h : w) ? 'FIXED' : 'AUTO';
  return c;
}
// ---------- end prelude ----------

await section('Components / Core');

// BUTTON
const BS = { 'Mobile': [44, 24, 'Mobile/Button', 20], 'Mobile L': [52, 24, 'Mobile/Button L', 20], 'Tablet': [48, 28, 'Tablet/Button', 20], 'Tablet L': [56, 28, 'Tablet/Button L', 24], 'Desktop': [44, 20, 'Button Font/Medium', 20], 'Desktop L': [72, 32, 'Button Font/Giant', 24] };
const BC = {
  Primary: { Default: ['Forge Orange'], Hover: ['Hot Orange'], Pressed: ['Hot red'], label: 'White', icon: 'Core Glow' },
  Secondary: { Default: ['Ash'], Hover: ['Silver'], Pressed: ['Steel'], label: 'Iron', icon: 'Iron' },
  Outline: { Default: [null, 'Steel'], Hover: ['Graphite 01', 'Forge Red'], Pressed: ['Graphite 00', 'Forge Red'], label: 'Silver', icon: 'Silver' },
  Disabled: { Default: ['Iron'], label: 'Steel', icon: 'Steel' },
};
const btn = await makeSet('Button', { Style: Object.keys(BC), State: ['Default', 'Hover', 'Pressed'], Size: Object.keys(BS) }, async v => {
  const spec = BC[v.Style]; if (!spec[v.State]) return null;
  const [h, pad, ts, is] = BS[v.Size];
  const c = comp('HORIZONTAL', null, h); c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER'; c.itemSpacing = 10; c.paddingLeft = c.paddingRight = pad;
  const [bg, border] = spec[v.State]; if (bg) await fill(c, bg); if (border) await stroke(c, border);
  c.appendChild(await txt('Continue', ts, spec.label, 'Label'));
  c.appendChild(await icon('arrow-up-right', is, spec.icon));
  return c;
}, 'Square button. Primary = Forge Orange (forward CTAs, add the ↗ icon). Secondary = Ash. Outline = Steel border. Disabled has no states. Sizes: Mobile 44, Mobile L 52, Tablet 48, Tablet L 56, Desktop 44, Desktop L 72 (hero CTA). Full width on mobile and in forms.');
if (btn) {
  const L = btn.set.addComponentProperty('Label', 'TEXT', 'Continue'), S = btn.set.addComponentProperty('Show icon', 'BOOLEAN', true), Ic = btn.set.addComponentProperty('Icon', 'INSTANCE_SWAP', I.get('arrow-up-right').id);
  for (const c of btn.set.children) { c.findOne(n => n.name === 'Label').componentPropertyReferences = { characters: L }; iconOf(c).componentPropertyReferences = { visible: S, mainComponent: Ic }; }
  for (const st of ['Primary', 'Secondary', 'Outline']) for (const sz of Object.keys(BS)) {
    const k = x => btn.K[`${st}|${x}|${sz}`];
    if (sz.startsWith('Desktop')) { await react(k('Default'), 'ON_HOVER', k('Hover'), 0.3); await react(k('Hover'), 'ON_PRESS', k('Pressed')); }
    else await react(k('Default'), 'ON_PRESS', k('Pressed'));
  }
}

// ICON BUTTON
const ib = await makeSet('Icon button', { State: ['Default', 'Hover', 'Pressed'] }, async v => {
  const c = comp('HORIZONTAL', 44, 44); c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
  if (v.State !== 'Default') await fill(c, v.State === 'Hover' ? 'Iron' : 'Graphite 00');
  c.appendChild(await icon('arrow-left', 24, 'Silver')); return c;
}, '44×44 transparent icon button (Back, Close, More). Hover Iron, Pressed Graphite 00.');
if (ib) {
  const Ic = ib.set.addComponentProperty('Icon', 'INSTANCE_SWAP', I.get('arrow-left').id);
  for (const c of ib.set.children) iconOf(c).componentPropertyReferences = { mainComponent: Ic };
  await react(ib.K['Default'], 'ON_HOVER', ib.K['Hover']); await react(ib.K['Hover'], 'ON_PRESS', ib.K['Pressed']);
}

// TAG
const tag = await makeSet('Tag', { Type: ['Theory', 'Practice', 'Topic'], State: ['Default', 'Hover'], Size: ['Mobile', 'Desktop'] }, async v => {
  const c = comp('HORIZONTAL'); const m = v.Size === 'Mobile';
  c.paddingTop = c.paddingBottom = m ? 4 : 6; c.paddingLeft = c.paddingRight = m ? 10 : 12;
  const ts = m ? 'Mobile/Mono' : 'Text Font/M1 Roboto Mono'; const hov = v.State === 'Hover'; let tc;
  if (v.Type === 'Theory') { await stroke(c, hov ? 'Steel' : 'Iron'); tc = hov ? 'Silver' : 'Ash'; }
  if (v.Type === 'Practice') { await fill(c, hov ? 'White' : 'Silver'); if (hov) await stroke(c, 'Forge Orange', 2); tc = hov ? 'Hot Orange' : 'Forge Orange'; }
  if (v.Type === 'Topic') { await fill(c, hov ? 'Hot red' : 'Forge Red'); tc = 'White'; }
  c.appendChild(await txt('SQL', ts, tc, 'Label')); return c;
}, 'Mono uppercase chip, square. Theory = outline, Practice = Silver fill + orange text, Topic = Forge Red fill (skills, categories, muscle groups, menu tags).');
if (tag) { const L = tag.set.addComponentProperty('Label', 'TEXT', 'SQL'); for (const c of tag.set.children) c.findOne(n => n.name === 'Label').componentPropertyReferences = { characters: L };
  for (const t of ['Theory', 'Practice', 'Topic']) await react(tag.K[`${t}|Default|Desktop`], 'ON_HOVER', tag.K[`${t}|Hover|Desktop`], 0.3); }

// TEXT FIELD
const TF = { Mobile: [48, 'Mobile/Label', 'Mobile/Input', 'Mobile/Caption'], Tablet: [56, 'Tablet/Label', 'Tablet/Body', 'Mobile/Caption'], Desktop: [48, 'Text Font/B4 Manrope', 'Text Font/B1 Manrope', 'Text Font/S1 Manrope'] };
const tf = await makeSet('Text field', { State: ['Default', 'Focus', 'Error'], Size: Object.keys(TF) }, async v => {
  const [h, ls, vs, cs] = TF[v.Size];
  const c = comp('VERTICAL', 343); c.itemSpacing = 8;
  c.appendChild(await txt('Email', ls, 'White', 'Label'));
  const f = AL('HORIZONTAL', { name: 'Field', paddingLeft: 16, paddingRight: 16, itemSpacing: 8 }); f.counterAxisAlignItems = 'CENTER';
  c.appendChild(f); f.layoutSizingHorizontal = 'FILL'; f.resize(f.width, h); f.layoutSizingVertical = 'FIXED'; await fill(f, 'Iron');
  if (v.State === 'Focus') await stroke(f, 'Forge Orange', 2); if (v.State === 'Error') await stroke(f, 'Hot red', 2);
  const val = await txt('you@example.com', vs, v.State === 'Default' ? 'Steel' : 'White', 'Value'); f.appendChild(val); val.layoutSizingHorizontal = 'FILL';
  const help = AL('HORIZONTAL', { name: 'Helper', itemSpacing: 6 }); help.counterAxisAlignItems = 'CENTER';
  if (v.State === 'Error') help.appendChild(await icon('alert', 16, 'Hot Orange'));
  help.appendChild(await txt(v.State === 'Error' ? 'Enter a valid email.' : 'We never share it.', cs, v.State === 'Error' ? 'Hot Orange' : 'Ash', 'Helper text'));
  c.appendChild(help); return c;
}, 'Label above a square Iron field. Focus = 2px Forge Orange, Error = 2px Hot red + alert icon + Hot Orange helper. Mobile input text is 16px.');
if (tf) { const L = tf.set.addComponentProperty('Label', 'TEXT', 'Email'), V = tf.set.addComponentProperty('Value', 'TEXT', 'you@example.com'), H = tf.set.addComponentProperty('Helper', 'TEXT', 'We never share it.'), S = tf.set.addComponentProperty('Show helper', 'BOOLEAN', true);
  for (const c of tf.set.children) { c.findOne(n => n.name === 'Label').componentPropertyReferences = { characters: L }; c.findOne(n => n.name === 'Value').componentPropertyReferences = { characters: V }; c.findOne(n => n.name === 'Helper text').componentPropertyReferences = { characters: H }; c.findOne(n => n.name === 'Helper').componentPropertyReferences = { visible: S }; }
  for (const s of Object.keys(TF)) await react(tf.K[`Default|${s}`], 'ON_CLICK', tf.K[`Focus|${s}`]); }

// CHECKBOX + TOGGLE
const cb = await makeSet('Checkbox', { State: ['Off', 'On'] }, async v => {
  const c = comp('HORIZONTAL', 22, 22); c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
  if (v.State === 'On') { await fill(c, 'Forge Orange'); c.appendChild(await icon('check', 16, 'White')); } else await stroke(c, 'Steel', 2);
  return c;
}, 'Square 22px checkbox. Place inside a row that is at least 44px tall.');
if (cb) { await react(cb.K['Off'], 'ON_CLICK', cb.K['On']); await react(cb.K['On'], 'ON_CLICK', cb.K['Off']); }
const tg = await makeSet('Toggle', { State: ['On', 'Off'] }, async v => {
  const c = figma.createComponent(); c.resize(40, 22); await fill(c, v.State === 'On' ? 'Forge Orange' : 'Iron');
  const k = figma.createEllipse(); k.name = 'Knob'; k.resize(16, 16); k.x = v.State === 'On' ? 21 : 3; k.y = 3; await fill(k, 'White'); c.appendChild(k); return c;
}, 'Square track, round knob. On = Forge Orange, Off = Iron. Place in a 44px+ row.');
if (tg) { await react(tg.K['On'], 'ON_CLICK', tg.K['Off']); await react(tg.K['Off'], 'ON_CLICK', tg.K['On']); }

// OPTION CARD
const oc = await makeSet('Option card', { State: ['Default', 'Hover', 'Selected'], Size: ['Mobile', 'Tablet'] }, async v => {
  const m = v.Size === 'Mobile'; const c = comp('HORIZONTAL', m ? 350 : 560); c.minHeight = 64; c.itemSpacing = 16; c.counterAxisAlignItems = 'CENTER';
  c.paddingTop = c.paddingBottom = 16; c.paddingLeft = c.paddingRight = m ? 16 : 20;
  await fill(c, v.State === 'Default' ? 'Graphite 00' : 'Graphite 01');
  await stroke(c, { Default: 'Iron', Hover: 'Steel', Selected: 'Forge Orange' }[v.State], v.State === 'Selected' ? 2 : 1);
  const col = AL('VERTICAL', { name: 'Text', itemSpacing: 4 }); c.appendChild(col); col.layoutSizingHorizontal = 'FILL';
  const t = await txt('I have studied, but never shipped', m ? 'Mobile/Title' : 'Tablet/Title S', 'White', 'Title'); col.appendChild(t); t.textAutoResize = 'HEIGHT'; t.layoutSizingHorizontal = 'FILL';
  const b = await txt('Courses done, no real projects yet.', m ? 'Mobile/Body' : 'Tablet/Body S', 'Ash', 'Body'); col.appendChild(b); b.textAutoResize = 'HEIGHT'; b.layoutSizingHorizontal = 'FILL';
  const box = figma.createFrame(); box.name = 'Box'; box.resize(22, 22); box.fills = []; box.layoutMode = 'HORIZONTAL'; box.primaryAxisAlignItems = 'CENTER'; box.counterAxisAlignItems = 'CENTER';
  if (v.State === 'Selected') { await fill(box, 'Forge Orange'); box.appendChild(await icon('check', 16, 'White')); } else await stroke(box, 'Steel', 2);
  c.appendChild(box); return c;
}, 'Single-choice row (onboarding, plan pick, workout goal). Selected = 2px Forge Orange border + filled box.');
if (oc) { const Ti = oc.set.addComponentProperty('Title', 'TEXT', 'I have studied, but never shipped'), Bo = oc.set.addComponentProperty('Body', 'TEXT', 'Courses done, no real projects yet.');
  for (const c of oc.set.children) { c.findOne(n => n.name === 'Title').componentPropertyReferences = { characters: Ti }; c.findOne(n => n.name === 'Body').componentPropertyReferences = { characters: Bo }; }
  for (const s of ['Mobile', 'Tablet']) { await react(oc.K[`Default|${s}`], 'ON_HOVER', oc.K[`Hover|${s}`], 0.3); await react(oc.K[`Default|${s}`], 'ON_CLICK', oc.K[`Selected|${s}`]); } }

// FILTER TAB
const FT = { Mobile: ['Mobile/Label', 'Mobile/Mono'], Tablet: ['Tablet/Nav', 'Tablet/Mono'], Desktop: ['Text Font/B4 Manrope', 'Text Font/M1 Roboto Mono'] };
const ft = await makeSet('Filter tab', { State: ['Default', 'Hover', 'Pressed', 'Active'], Size: Object.keys(FT) }, async v => {
  const c = comp('HORIZONTAL', null, 44); c.counterAxisAlignItems = 'CENTER'; c.itemSpacing = 6; c.paddingLeft = c.paddingRight = 4;
  if (v.State === 'Active') await stroke(c, 'Forge Orange', 2, [0, 0, 2, 0]);
  c.appendChild(await txt('All', FT[v.Size][0], { Default: 'Ash', Hover: 'White', Pressed: 'Steel', Active: 'White' }[v.State], 'Label'));
  c.appendChild(await txt('06', FT[v.Size][1], v.State === 'Active' ? 'Forge Orange' : 'Ash', 'Count')); return c;
}, 'Text tab with optional mono count, 44px tall. Active = White label + 2px Forge Orange underline. Put tabs in a row with a 1px Iron bottom border; on mobile the row scrolls sideways.');
if (ft) { const L = ft.set.addComponentProperty('Label', 'TEXT', 'All'), N = ft.set.addComponentProperty('Count', 'TEXT', '06'), S = ft.set.addComponentProperty('Show count', 'BOOLEAN', true);
  for (const c of ft.set.children) { c.findOne(n => n.name === 'Label').componentPropertyReferences = { characters: L }; c.findOne(n => n.name === 'Count').componentPropertyReferences = { characters: N, visible: S }; }
  await react(ft.K['Default|Desktop'], 'ON_HOVER', ft.K['Hover|Desktop']); await react(ft.K['Hover|Desktop'], 'ON_CLICK', ft.K['Active|Desktop']);
  for (const s of ['Mobile', 'Tablet']) { await react(ft.K[`Default|${s}`], 'ON_PRESS', ft.K[`Pressed|${s}`]); await react(ft.K[`Default|${s}`], 'ON_CLICK', ft.K[`Active|${s}`]); } }

// PROGRESS BAR
await makeSet('Progress bar', { Value: ['0', '25', '50', '75', '100'] }, async v => {
  const c = figma.createComponent(); c.resize(320, 4); await fill(c, 'Iron');
  const f = figma.createRectangle(); f.name = 'Fill'; f.resize(Math.max(0.01, 320 * Number(v.Value) / 100), 4); await fill(f, 'Forge Orange'); f.constraints = { horizontal: 'SCALE', vertical: 'STRETCH' }; c.appendChild(f); return c;
}, '4px bar, Forge Orange done / Iron remaining. Resize the instance width freely; the fill scales. For a hotter "heats up as you progress" look, fill with the brand gradient style.');

// STATUS BAR + HOME INDICATOR
const statusIcons = '<rect x="0" y="8" width="3" height="4" fill="#F5F5F2"/><rect x="5" y="6" width="3" height="6" fill="#F5F5F2"/><rect x="10" y="3.5" width="3" height="8.5" fill="#F5F5F2"/><rect x="15" y="1" width="3" height="11" fill="#F5F5F2"/><path d="M24 4.5a10 10 0 0 1 14 0M26.5 7.2a6.2 6.2 0 0 1 9 0M29.2 9.8a2.4 2.4 0 0 1 3.6 0" stroke="#F5F5F2" stroke-width="1.6"/><rect x="49.5" y="0.5" width="24" height="12" rx="3.5" stroke="#F5F5F2" stroke-opacity="0.4"/><rect x="51.5" y="2.5" width="20" height="8" rx="1.5" fill="#F5F5F2"/><path d="M75.5 4.5v4a2 2 0 0 0 0-4z" fill="#F5F5F2" fill-opacity="0.4"/>';
await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });
await makeSet('Status bar', { Device: ['iPhone', 'iPad'] }, async v => {
  const phone = v.Device === 'iPhone'; const c = figma.createComponent(); c.resize(phone ? 390 : 768, phone ? 47 : 24); await fill(c, 'Void');
  const t = figma.createText(); t.fontName = { family: 'Inter', style: 'Semi Bold' }; t.fontSize = phone ? 17 : 12; t.characters = phone ? '9:41' : '9:41  Mon Nov 14'; await fill(t, 'White');
  c.appendChild(t); t.x = phone ? 38 : 20; t.y = phone ? 15 : 5;
  if (phone) { const isl = figma.createRectangle(); isl.name = 'Dynamic Island'; isl.resize(125, 37); isl.cornerRadius = 18.5; isl.x = 132.5; isl.y = 11; await fill(isl, 'Graphite 00'); c.appendChild(isl); }
  const r = figma.createNodeFromSvg(`<svg width="78" height="13" viewBox="0 0 78 13" fill="none" xmlns="http://www.w3.org/2000/svg">${statusIcons}</svg>`); r.name = 'Indicators'; r.fills = [];
  c.appendChild(r); r.x = c.width - 78 - (phone ? 22 : 20); r.y = phone ? 19 : 6; r.constraints = { horizontal: 'MAX', vertical: 'MIN' }; return c;
}, 'System status bar for app frames: iPhone 47px (Dynamic Island), iPad 24px. Fixed at the top; content starts below it.');
await makeSet('Home indicator', { Device: ['iPhone', 'iPad'] }, async v => {
  const phone = v.Device === 'iPhone'; const c = figma.createComponent(); c.resize(phone ? 390 : 768, phone ? 34 : 20); c.fills = [];
  const p = figma.createRectangle(); p.resize(phone ? 134 : 315, 5); p.cornerRadius = 3; p.x = (c.width - p.width) / 2; p.y = c.height - 13; await fill(p, 'White');
  p.constraints = { horizontal: 'CENTER', vertical: 'MAX' }; c.appendChild(p); return c;
}, 'Home indicator pill, fixed to the bottom of mobile/tablet frames.');

// TAB BAR ITEM + APP BOTTOM NAV
const ti = await makeSet('Tab bar item', { State: ['Default', 'Pressed', 'Active'] }, async v => {
  const c = comp('VERTICAL', 74, 56); c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER'; c.itemSpacing = 4;
  const col = { Default: 'Ash', Pressed: 'Steel', Active: 'Forge Orange' }[v.State];
  c.appendChild(await icon('home', 24, col)); c.appendChild(await txt('Home', 'Mobile/Caption', col, 'Label')); return c;
}, 'Bottom-nav tab: 24px icon + 12px label, 56px tall. Inactive Ash, active Forge Orange. After swapping the icon, recolor its stroke to match the state.');
let NL, NI;
if (ti) { NL = ti.set.addComponentProperty('Label', 'TEXT', 'Home'); NI = ti.set.addComponentProperty('Icon', 'INSTANCE_SWAP', I.get('home').id);
  for (const c of ti.set.children) { c.findOne(n => n.name === 'Label').componentPropertyReferences = { characters: NL }; iconOf(c).componentPropertyReferences = { mainComponent: NI }; }
  await react(ti.K['Default'], 'ON_PRESS', ti.K['Pressed']);
  const tabs = [['Home', 'home'], ['My Work', 'wrench'], ['Explore', 'target'], ['Career', 'briefcase'], ['Profile', 'account']];
  await makeSet('App bottom nav', { Active: tabs.map(t => t[0]) }, async v => {
    const c = comp('HORIZONTAL', 390); c.paddingTop = 6; c.paddingLeft = c.paddingRight = 8; c.paddingBottom = 22; await fill(c, 'Graphite 00'); await stroke(c, 'Iron', 1, [1, 0, 0, 0]);
    for (const [label, ic] of tabs) { const on = label === v.Active; const it = ti.K[on ? 'Active' : 'Default'].createInstance(); c.appendChild(it); it.layoutSizingHorizontal = 'FILL';
      it.setProperties({ [NL]: label, [NI]: I.get(ic).id }); await tint(iconOf(it), on ? 'Forge Orange' : 'Ash'); }
    return c;
  }, 'Logged-in Eitri bottom nav (85px incl. home-indicator room). For other products, keep the bar and swap the 5 tab labels/icons. Fixed to the bottom; pad content ~117px.');
}

// MOBILE SHELL: Top app bar + Action bar (looked up by name so they also work when Button/Icon button were skipped)
const setNamed = n => page.findOne(x => x.type === 'COMPONENT_SET' && x.name === n);
const pick = (n, want) => setNamed(n).children.find(c => Object.entries(want).every(([k, v]) => c.variantProperties[k] === v));
const propKey = (inst, name) => Object.keys(inst.componentProperties).find(k => k.split('#')[0] === name);
function placeExposed(parent, inst) { parent.appendChild(inst); inst.isExposedInstance = true; return inst; }
const tb = await makeSet('Top app bar', { Style: ['Default', 'Large title'] }, async v => {
  const c = comp('VERTICAL', 390); await fill(c, 'Void'); c.paddingLeft = c.paddingRight = 8; c.paddingBottom = v.Style === 'Large title' ? 12 : 0;
  const row = AL('HORIZONTAL', { name: 'Bar', itemSpacing: 4 }); row.counterAxisAlignItems = 'CENTER'; c.appendChild(row); row.layoutSizingHorizontal = 'FILL'; row.resize(row.width, 56); row.layoutSizingVertical = 'FIXED';
  const back = placeExposed(row, pick('Icon button', { State: 'Default' }).createInstance()); back.name = 'Leading';
  const t = await txt('Notifications', 'Mobile/Title', 'White', 'Title'); row.appendChild(t); t.layoutSizingHorizontal = 'FILL'; t.textTruncation = 'ENDING'; t.maxLines = 1;
  const act = placeExposed(row, pick('Icon button', { State: 'Default' }).createInstance()); act.name = 'Trailing';
  act.setProperties({ [propKey(act, 'Icon')]: I.get('more').id }); await tint(iconOf(act), 'Silver');
  if (v.Style === 'Large title') { t.visible = false; const big = await txt('NOTIFICATIONS', 'Mobile/H2', 'White', 'Large title'); c.appendChild(big); big.layoutSizingHorizontal = 'FILL'; big.textAutoResize = 'HEIGHT'; c.paddingLeft = 20; c.paddingRight = 8; }
  return c;
}, 'Mobile top bar under the status bar: 56px row with 44px Back (leading) and More (trailing) icon buttons. "Large title" adds an uppercase H2 below for top-level screens; use Default on pushed/detail screens.');
if (tb) {
  const keys = { title: tb.set.addComponentProperty('Title', 'TEXT', 'Notifications'), lead: tb.set.addComponentProperty('Show leading', 'BOOLEAN', true), trail: tb.set.addComponentProperty('Show trailing', 'BOOLEAN', true) };
  for (const c of tb.set.children) {
    for (const n of c.findAll(x => x.name === 'Title' || x.name === 'Large title')) n.componentPropertyReferences = { characters: keys.title };
    c.findOne(x => x.name === 'Leading').componentPropertyReferences = { visible: keys.lead };
    c.findOne(x => x.name === 'Trailing').componentPropertyReferences = { visible: keys.trail };
  }
}
const ab = await makeSet('Action bar', { Buttons: ['One', 'Two'], Device: ['iPhone', 'iPad'] }, async v => {
  const phone = v.Device === 'iPhone'; const c = comp('HORIZONTAL', phone ? 390 : 768); c.itemSpacing = 12;
  c.paddingTop = 12; c.paddingLeft = c.paddingRight = phone ? 20 : 32; c.paddingBottom = phone ? 34 : 20;
  await fill(c, 'Graphite 00'); await stroke(c, 'Iron', 1, [1, 0, 0, 0]);
  const size = phone ? 'Mobile L' : 'Tablet L';
  if (v.Buttons === 'Two') { const s2 = placeExposed(c, pick('Button', { Style: 'Outline', State: 'Default', Size: size }).createInstance()); s2.name = 'Secondary'; s2.setProperties({ [propKey(s2, 'Label')]: 'Save draft', [propKey(s2, 'Show icon')]: false }); s2.layoutSizingHorizontal = 'FILL'; }
  const p = placeExposed(c, pick('Button', { Style: 'Primary', State: 'Default', Size: size }).createInstance()); p.name = 'Primary'; p.setProperties({ [propKey(p, 'Label')]: 'Continue' }); p.layoutSizingHorizontal = 'FILL';
  return c;
}, 'Fixed bottom action bar for wizards, forms, checkout and detail screens (replaces the bottom nav on those screens). Includes home-indicator room. One = full-width primary; Two = Outline secondary left + Primary right.');

return { built, skipped, errors, containerId: container.id };
