// Eitri Figma bootstrap 3/3: multi-purpose content components.
// Section header, List item, Card, Stat tile, Heat scale, Stepper, Badge, Avatar, Toast, Empty state, Dialog.
// These are domain-neutral: the same parts build an Eitri notifications feed, a gym workout log,
// a restaurant menu or an incident dashboard (see references/use-cases.md).
// Requires 01 and 02. Run with the Figma MCP `use_figma` tool. Safe to re-run: existing sets are skipped.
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

await section('Components / Content');
const setByName = n => page.findOne(x => x.type === 'COMPONENT_SET' && x.name === n);
function variant(setName, want) {
  const s = setByName(setName); if (!s) throw new Error(`Component set "${setName}" not found. Run 02-components-core.js first.`);
  return s.children.find(c => Object.entries(want).every(([k, v]) => c.variantProperties[k] === v)) || s.defaultVariant;
}
// Nested buttons are exposed so their label/icon props show on the parent instance. Figma only allows
// isExposedInstance once the instance sits inside a component, so call place() instead of appendChild().
function place(parent, inst) { parent.appendChild(inst); inst.isExposedInstance = true; return inst; }
function button(style, size, label, showIcon) {
  const b = variant('Button', { Style: style, State: 'Default', Size: size }).createInstance();
  const defs = b.componentProperties; const set = {};
  for (const k of Object.keys(defs)) { if (k.startsWith('Label#')) set[k] = label; if (k.startsWith('Show icon#')) set[k] = showIcon; }
  b.setProperties(set); b.name = 'Button'; return b;
}
async function wrapText(parent, s, style, color, name) { const t = await txt(s, style, color, name); parent.appendChild(t); t.textAutoResize = 'HEIGHT'; t.layoutSizingHorizontal = 'FILL'; return t; }
function bindText(set, specs) { // specs: [propName, layerName, default, kind='characters'|'visible', type]
  const keys = {};
  for (const [prop, , def, , type] of specs) keys[prop] = set.addComponentProperty(prop, type || 'TEXT', def);
  for (const c of set.children) for (const [prop, layer, , kind] of specs) { const n = c.findOne(x => x.name === layer); if (n) n.componentPropertyReferences = { ...n.componentPropertyReferences, [kind || 'characters']: keys[prop] }; }
  return keys;
}
const SZ = m => m ? { title: 'Mobile/Title', body: 'Mobile/Body', mono: 'Mobile/Mono', label: 'Mobile/Label', cap: 'Mobile/Caption', h: 'Mobile/H2', btn: 'Mobile' }
                  : { title: 'Text Font/T2 Manrope', body: 'Text Font/B3 Manrope', mono: 'Text Font/M1 Roboto Mono', label: 'Text Font/B4 Manrope', cap: 'Text Font/S1 Manrope', h: 'Text Font/H2 Manrope', btn: 'Mobile' };
const SIZES = ['Mobile', 'Desktop'];

// SECTION HEADER: mono index + uppercase heading + lead + optional action
const sh = await makeSet('Section header', { Size: SIZES }, async v => {
  const m = v.Size === 'Mobile', s = SZ(m); const c = comp('VERTICAL', m ? 350 : 960); c.itemSpacing = m ? 8 : 12;
  c.appendChild(await txt('01 / CONTEXT', m ? 'Mobile/Mono' : 'Text Font/M2 Roboto Mono', 'Forge Orange', 'Index'));
  await wrapText(c, 'KNOWING ISN\'T THE SAME AS DOING.', s.h, 'White', 'Heading');
  await wrapText(c, 'One or two short sentences that set up the section.', m ? 'Mobile/Lead' : 'Laptop/Lead', 'Silver', 'Lead');
  return c;
}, 'Mono section index ("01 / CONTEXT") + uppercase heading + lead. Use at the top of every page section, in any product.');
if (sh) bindText(sh.set, [['Index', 'Index', '01 / CONTEXT'], ['Heading', 'Heading', 'KNOWING ISN\'T THE SAME AS DOING.'], ['Lead', 'Lead', 'One or two short sentences that set up the section.'], ['Show lead', 'Lead', true, 'visible', 'BOOLEAN'], ['Show index', 'Index', true, 'visible', 'BOOLEAN']]);

// LIST ITEM: notifications, feeds, workout sets, orders, incidents
const li = await makeSet('List item', { Emphasis: ['Highlighted', 'Default'], State: ['Default', 'Hover', 'Pressed'], Size: SIZES }, async v => {
  const m = v.Size === 'Mobile', s = SZ(m), hi = v.Emphasis === 'Highlighted';
  const c = comp('HORIZONTAL', m ? 350 : 640); c.itemSpacing = m ? 12 : 16; c.paddingTop = c.paddingBottom = m ? 16 : 20; c.paddingLeft = c.paddingRight = m ? 16 : 24;
  await fill(c, { Default: 'Graphite 00', Hover: 'Graphite 01', Pressed: 'Void' }[v.State]); if (hi) await stroke(c, 'Forge Orange', 2, [0, 0, 0, 2]);
  const box = AL('HORIZONTAL', { name: 'Icon box' }); box.resize(40, 40); box.primaryAxisSizingMode = box.counterAxisSizingMode = 'FIXED'; box.primaryAxisAlignItems = box.counterAxisAlignItems = 'CENTER';
  await stroke(box, 'Iron'); box.appendChild(await icon('bell', 20, hi ? 'Forge Orange' : 'Ash')); c.appendChild(box);
  const col = AL('VERTICAL', { name: 'Content', itemSpacing: 4 }); c.appendChild(col); col.layoutSizingHorizontal = 'FILL';
  const meta = AL('HORIZONTAL', { name: 'Meta row', itemSpacing: 8 }); meta.counterAxisAlignItems = 'CENTER'; col.appendChild(meta); meta.layoutSizingHorizontal = 'FILL';
  const ov = await txt('MENTOR · FEEDBACK', s.mono, hi ? 'Forge Orange' : 'Ash', 'Overline'); meta.appendChild(ov); ov.layoutSizingHorizontal = 'FILL';
  meta.appendChild(await txt('12 MIN AGO', s.mono, 'Ash', 'Meta'));
  const dot = figma.createEllipse(); dot.name = 'Indicator'; dot.resize(8, 8); await fill(dot, 'Forge Orange'); dot.visible = hi; meta.appendChild(dot);
  await wrapText(col, 'Priya reviewed your churn dashboard', s.title, hi ? 'White' : 'Silver', 'Title');
  await wrapText(col, 'Score 4.5 / 5. Tighten the cohort definitions before you submit.', s.body, hi ? 'Silver' : 'Ash', 'Body');
  const act = AL('HORIZONTAL', { name: 'Action', itemSpacing: 4 }); act.counterAxisAlignItems = 'CENTER';
  if (m) { act.counterAxisSizingMode = 'FIXED'; act.resize(10, 44); act.primaryAxisSizingMode = 'AUTO'; } else act.paddingTop = 8;
  act.appendChild(await txt('Open review', s.label, 'Forge Orange', 'Action label')); act.appendChild(await icon('arrow-up-right', 16, 'Forge Orange')); col.appendChild(act);
  return c;
}, 'Generic feed row: icon box + mono overline + meta + title + body + optional action link. Highlighted = unread/new/live (2px Forge Orange left edge + dot). Use for notifications, activity, workout sets, orders, incidents.');
if (li) {
  bindText(li.set, [['Overline', 'Overline', 'MENTOR · FEEDBACK'], ['Meta', 'Meta', '12 MIN AGO'], ['Title', 'Title', 'Priya reviewed your churn dashboard'], ['Body', 'Body', 'Score 4.5 / 5. Tighten the cohort definitions before you submit.'], ['Action', 'Action label', 'Open review'],
    ['Show action', 'Action', true, 'visible', 'BOOLEAN'], ['Show body', 'Body', true, 'visible', 'BOOLEAN'], ['Show icon', 'Icon box', true, 'visible', 'BOOLEAN']]);
  const Ic = li.set.addComponentProperty('Icon', 'INSTANCE_SWAP', I.get('bell').id);
  for (const c of li.set.children) c.findOne(n => n.name === 'Icon box').children[0].componentPropertyReferences = { mainComponent: Ic };
  for (const e of ['Highlighted', 'Default']) { const k = (st, sz) => li.K[`${e}|${st}|${sz}`];
    await react(k('Default', 'Desktop'), 'ON_HOVER', k('Hover', 'Desktop'), 0.3); await react(k('Hover', 'Desktop'), 'ON_PRESS', k('Pressed', 'Desktop')); await react(k('Default', 'Mobile'), 'ON_PRESS', k('Pressed', 'Mobile')); }
  await react(li.K['Highlighted|Hover|Desktop'], 'ON_CLICK', li.K['Default|Hover|Desktop'], 0.3); await react(li.K['Highlighted|Default|Mobile'], 'ON_CLICK', li.K['Default|Default|Mobile'], 0.3);
}

// CARD: media + overline + title + body + meta + button
const cd = await makeSet('Card', { State: ['Default', 'Hover', 'Featured'], Size: SIZES }, async v => {
  const m = v.Size === 'Mobile', s = SZ(m); const c = comp('VERTICAL', m ? 350 : 400); c.itemSpacing = 16; c.paddingTop = c.paddingBottom = c.paddingLeft = c.paddingRight = m ? 20 : 24;
  await fill(c, v.State === 'Default' ? 'Graphite 00' : 'Graphite 01'); if (v.State === 'Featured') await stroke(c, 'Forge Red', 2);
  const media = figma.createFrame(); media.name = 'Media'; c.appendChild(media); media.layoutSizingHorizontal = 'FILL'; media.resize(media.width, m ? 160 : 200); media.layoutSizingVertical = 'FIXED'; await fill(media, 'Iron'); media.visible = false;
  const ic = await icon('code', 24, 'Forge Orange'); ic.name = 'Card icon'; c.appendChild(ic);
  c.appendChild(await txt('DATA & ANALYTICS', s.mono, 'Forge Orange', 'Overline'));
  await wrapText(c, 'Build a churn dashboard', m ? 'Mobile/Title' : 'Text Font/H5 Manrope', 'White', 'Title');
  await wrapText(c, 'A real brief from a subscription app. Find who leaves and why.', s.body, 'Silver', 'Body');
  c.appendChild(await txt('SQL · PYTHON · 12 H', s.mono, 'Ash', 'Meta'));
  const b = place(c, button('Secondary', s.btn, 'Explore projects', false)); b.layoutSizingHorizontal = 'FILL';
  return c;
}, 'Content card for projects, roles, classes, programs, menu items, products. Toggle media/icon/meta/button. Featured = Graphite 01 + 2px Forge Red border. No shadows, no radius.');
if (cd) {
  bindText(cd.set, [['Overline', 'Overline', 'DATA & ANALYTICS'], ['Title', 'Title', 'Build a churn dashboard'], ['Body', 'Body', 'A real brief from a subscription app. Find who leaves and why.'], ['Meta', 'Meta', 'SQL · PYTHON · 12 H'],
    ['Show media', 'Media', false, 'visible', 'BOOLEAN'], ['Show icon', 'Card icon', true, 'visible', 'BOOLEAN'], ['Show meta', 'Meta', true, 'visible', 'BOOLEAN']]);
  const Ic = cd.set.addComponentProperty('Icon', 'INSTANCE_SWAP', I.get('code').id);
  for (const c of cd.set.children) { const n = c.findOne(x => x.name === 'Card icon'); n.componentPropertyReferences = { ...n.componentPropertyReferences, mainComponent: Ic }; }
  for (const s of SIZES) await react(cd.K[`Default|${s}`], s === 'Desktop' ? 'ON_HOVER' : 'ON_PRESS', cd.K[`Hover|${s}`], 0.3);
}

// STAT TILE
const st = await makeSet('Stat tile', { Size: SIZES }, async v => {
  const m = v.Size === 'Mobile'; const c = comp('VERTICAL', m ? 169 : 300); c.itemSpacing = 8; c.paddingTop = c.paddingBottom = c.paddingLeft = c.paddingRight = m ? 16 : 24; await fill(c, 'Graphite 00');
  c.appendChild(await txt('08', m ? 'Mobile/Display CC M' : 'Text Font/H1 CC', 'White', 'Value'));
  await wrapText(c, 'TASKS COMPLETED', m ? 'Mobile/Mono' : 'Text Font/M1 Roboto Mono', 'Ash', 'Label');
  c.appendChild(await txt('+2 THIS WEEK', m ? 'Mobile/Mono' : 'Text Font/M1 Roboto Mono', 'Forge Orange', 'Delta')); return c;
}, 'Big number in Climate Crisis + mono label + optional delta. Dashboards, profiles, PR boards, sales.');
if (st) bindText(st.set, [['Value', 'Value', '08'], ['Label', 'Label', 'TASKS COMPLETED'], ['Delta', 'Delta', '+2 THIS WEEK'], ['Show delta', 'Delta', true, 'visible', 'BOOLEAN']]);

// HEAT SCALE: ordered 1-5 intensity
const LV = ['Deep Ember', 'Forge Red', 'Forge Orange', 'Incandescent', 'White-hot'];
const hs = await makeSet('Heat scale', { Level: ['1', '2', '3', '4', '5'] }, async v => {
  const c = comp('VERTICAL'); c.itemSpacing = 8; const bar = AL('HORIZONTAL', { name: 'Segments', itemSpacing: 4 }); c.appendChild(bar);
  for (let i = 0; i < 5; i++) { const r = figma.createRectangle(); r.name = 'Segment ' + (i + 1); r.resize(32, 8); await fill(r, i < Number(v.Level) ? LV[i] : 'Iron'); bar.appendChild(r); }
  c.appendChild(await txt(`LEVEL ${v.Level} · ${['EASY', 'STEADY', 'HARD', 'VERY HARD', 'MAX'][Number(v.Level) - 1]}`, 'Text Font/M1 Roboto Mono', 'Ash', 'Label')); return c;
}, 'Ordered 1–5 intensity meter that heats up Deep Ember → White-hot. Skill level, effort zone / RPE, spice level, severity, streak. Always pair with a mono label.');
if (hs) bindText(hs.set, [['Label', 'Label', 'LEVEL 3 · HARD'], ['Show label', 'Label', true, 'visible', 'BOOLEAN']]);

// STEPPER
const sp = await makeSet('Stepper', { Size: SIZES }, async v => {
  const m = v.Size === 'Mobile'; const c = comp('HORIZONTAL'); c.counterAxisAlignItems = 'CENTER'; await stroke(c, 'Iron');
  for (const [ic, nm] of [['minus', 'Decrease'], [null, 'Value'], ['plus', 'Increase']]) {
    if (!ic) { const t = await txt('12', m ? 'Mobile/Title' : 'Text Font/T1 Manrope', 'White', 'Value'); const w = AL('HORIZONTAL', { name: 'Value box' }); w.resize(m ? 64 : 72, 44); w.primaryAxisSizingMode = w.counterAxisSizingMode = 'FIXED'; w.primaryAxisAlignItems = w.counterAxisAlignItems = 'CENTER'; w.appendChild(t); c.appendChild(w); continue; }
    const b = AL('HORIZONTAL', { name: nm }); b.resize(44, 44); b.primaryAxisSizingMode = b.counterAxisSizingMode = 'FIXED'; b.primaryAxisAlignItems = b.counterAxisAlignItems = 'CENTER'; await fill(b, 'Graphite 01'); b.appendChild(await icon(ic, 20, 'Silver')); c.appendChild(b);
  }
  return c;
}, 'Square − value + control, 44px targets. Reps, weight, quantity, guests, servings.');
if (sp) bindText(sp.set, [['Value', 'Value', '12']]);

// BADGE
const bd = await makeSet('Badge', { Type: ['Count', 'Dot', 'Label', 'Plan'] }, async v => {
  if (v.Type === 'Dot') { const c = figma.createComponent(); c.resize(8, 8); const e = figma.createEllipse(); e.resize(8, 8); await fill(e, 'Forge Orange'); c.appendChild(e); return c; }
  const c = comp('HORIZONTAL', null, v.Type === 'Count' ? 20 : 24); c.counterAxisAlignItems = 'CENTER'; c.primaryAxisAlignItems = 'CENTER'; c.minWidth = 20; c.paddingLeft = c.paddingRight = v.Type === 'Count' ? 6 : 8;
  if (v.Type === 'Count') { await fill(c, 'Forge Orange'); c.appendChild(await txt('3', 'Mobile/Mono', 'White', 'Label')); }
  if (v.Type === 'Label') { await fill(c, 'Silver'); c.appendChild(await txt('NEW', 'Mobile/Mono', 'Forge Orange', 'Label')); }
  if (v.Type === 'Plan') { await fill(c, 'Graphite 01'); await stroke(c, 'Forge Red'); c.appendChild(await txt('PRO+', 'Text Font/M2 Roboto Mono', 'Hot Orange', 'Label')); }
  return c;
}, 'Square count / label / plan badge, or an 8px dot. Unread counts, NEW, LIVE, PRO+.');
if (bd) bindText(bd.set, [['Label', 'Label', '3']]);

// AVATAR
const av = await makeSet('Avatar', { Size: ['S', 'M', 'L'], Ring: ['None', 'Active'] }, async v => {
  const d = { S: 32, M: 44, L: 72 }[v.Size]; const c = comp('HORIZONTAL', d, d); c.primaryAxisAlignItems = c.counterAxisAlignItems = 'CENTER'; c.cornerRadius = d / 2; c.clipsContent = true;
  await fill(c, 'Graphite 01'); await stroke(c, v.Ring === 'Active' ? 'Forge Orange' : 'Iron', v.Ring === 'Active' ? 2 : 1);
  c.appendChild(await txt('JD', v.Size === 'L' ? 'Mobile/H3' : v.Size === 'M' ? 'Mobile/Label' : 'Mobile/Caption', 'Silver', 'Initials')); return c;
}, 'Circular avatar (one of the few round elements). Initials in Silver; drop a photo fill on the frame to use an image. Active ring = Forge Orange.');
if (av) bindText(av.set, [['Initials', 'Initials', 'JD']]);

// TOAST
const TS = { Success: ['check', 'White-hot', 'Graphite 00', 'Iron'], Warning: ['alert', 'Incandescent', 'Graphite 00', 'Incandescent'], Error: ['alert', 'Hot Orange', 'Ember', 'Hot red'], Info: ['info', 'Silver', 'Graphite 00', 'Iron'] };
const ts = await makeSet('Toast', { Type: Object.keys(TS), Size: SIZES }, async v => {
  const m = v.Size === 'Mobile', s = SZ(m), [ic, acc, bg, bo] = TS[v.Type];
  const c = comp('HORIZONTAL', m ? 350 : 420); c.itemSpacing = 12; c.counterAxisAlignItems = 'CENTER'; c.paddingTop = c.paddingBottom = 12; c.paddingLeft = 16; c.paddingRight = 4;
  await fill(c, bg); await stroke(c, bo);
  const i = await icon(ic, 20, acc); i.name = 'State icon'; c.appendChild(i);
  const col = AL('VERTICAL', { name: 'Text', itemSpacing: 2 }); c.appendChild(col); col.layoutSizingHorizontal = 'FILL';
  col.appendChild(await txt(v.Type.toUpperCase(), s.mono, acc, 'Overline'));
  await wrapText(col, { Success: 'Task submitted. Your mentor has it.', Warning: 'Task 3 is due tomorrow.', Error: 'Upload failed. Try again.', Info: 'Progress saves automatically.' }[v.Type], s.label, 'White', 'Message');
  const x = AL('HORIZONTAL', { name: 'Close' }); x.resize(44, 44); x.primaryAxisSizingMode = x.counterAxisSizingMode = 'FIXED'; x.primaryAxisAlignItems = x.counterAxisAlignItems = 'CENTER'; x.appendChild(await icon('close', 20, 'Ash')); c.appendChild(x);
  return c;
}, 'Feedback toast. State is never color-only: icon + mono word + message. Success White-hot, Warning Incandescent, Error Hot Orange on Ember, Info Silver.');
if (ts) bindText(ts.set, [['Message', 'Message', 'Task submitted. Your mentor has it.'], ['Show close', 'Close', true, 'visible', 'BOOLEAN']]);

// EMPTY STATE
const es = await makeSet('Empty state', { Size: SIZES }, async v => {
  const m = v.Size === 'Mobile', s = SZ(m); const c = comp('VERTICAL', m ? 350 : 480); c.counterAxisAlignItems = 'CENTER'; c.itemSpacing = 16; c.paddingTop = c.paddingBottom = m ? 40 : 56; c.paddingLeft = c.paddingRight = 24; await fill(c, 'Graphite 00');
  const box = AL('HORIZONTAL', { name: 'Icon box' }); box.resize(56, 56); box.primaryAxisSizingMode = box.counterAxisSizingMode = 'FIXED'; box.primaryAxisAlignItems = box.counterAxisAlignItems = 'CENTER'; await stroke(box, 'Iron'); box.appendChild(await icon('bell', 24, 'Ash')); c.appendChild(box);
  const t = await wrapText(c, 'NOTHING HERE YET', m ? 'Mobile/H3' : 'Text Font/H4 Manrope', 'White', 'Title'); t.textAlignHorizontal = 'CENTER';
  const b = await wrapText(c, 'Start a project and your feedback, reviews and deadlines show up here.', s.body, 'Ash', 'Body'); b.textAlignHorizontal = 'CENTER';
  place(c, button('Primary', s.btn, 'Explore projects', true)); return c;
}, 'Empty / zero state: icon box, uppercase title, one helpful sentence, one forward CTA. Never leave a blank screen.');
if (es) { bindText(es.set, [['Title', 'Title', 'NOTHING HERE YET'], ['Body', 'Body', 'Start a project and your feedback, reviews and deadlines show up here.'], ['Show button', 'Button', true, 'visible', 'BOOLEAN']]);
  const Ic = es.set.addComponentProperty('Icon', 'INSTANCE_SWAP', I.get('bell').id); for (const c of es.set.children) c.findOne(n => n.name === 'Icon box').children[0].componentPropertyReferences = { mainComponent: Ic }; }

// DIALOG (desktop card / mobile bottom sheet)
const dg = await makeSet('Dialog', { Size: SIZES }, async v => {
  const m = v.Size === 'Mobile', s = SZ(m); const c = comp('VERTICAL', m ? 390 : 480); c.itemSpacing = 12; c.paddingTop = 24; c.paddingBottom = m ? 40 : 24; c.paddingLeft = c.paddingRight = m ? 20 : 24;
  await fill(c, 'Graphite 00'); await stroke(c, 'Iron', 1, m ? [1, 0, 0, 0] : undefined);
  c.appendChild(await txt('DELETE PROJECT', s.mono, 'Forge Orange', 'Overline'));
  await wrapText(c, 'Delete "Churn dashboard"?', m ? 'Mobile/Title' : 'Text Font/H5 Manrope', 'White', 'Title');
  await wrapText(c, 'Your submissions and mentor feedback for this project are removed. This cannot be undone.', s.body, 'Silver', 'Body');
  const row = AL('HORIZONTAL', { name: 'Actions', itemSpacing: 12, paddingTop: 12 }); c.appendChild(row); row.layoutSizingHorizontal = 'FILL';
  for (const [st, l] of [['Outline', 'Cancel'], ['Primary', 'Delete']]) { const b = place(row, button(st, s.btn, l, false)); b.layoutSizingHorizontal = 'FILL'; }
  return c;
}, 'Confirm dialog. Desktop = 480px card over a 50% Void scrim; Mobile = full-width bottom sheet with Iron top border. Secondary action left (Outline), primary right.');
if (dg) bindText(dg.set, [['Overline', 'Overline', 'DELETE PROJECT'], ['Title', 'Title', 'Delete "Churn dashboard"?'], ['Body', 'Body', 'Your submissions and mentor feedback for this project are removed. This cannot be undone.']]);

return { built, skipped, errors, containerId: container.id };
