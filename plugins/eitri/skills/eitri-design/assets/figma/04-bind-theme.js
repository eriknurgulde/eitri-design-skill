// Eitri Figma 4/4: make components dynamic.
// Re-binds every Eitri color on components from fixed paint styles to the semantic Theme variables
// (so switching a frame to Forge / Ember / Spark / Forge AA recolors everything), and binds auto-layout
// padding and gaps that sit on the spacing scale to the Primitives space/* variables.
// Works on a fresh bootstrap AND on an existing Eitri DS (e.g. the original file's "DS" page).
// Requires the variables from 01-foundations.js. Safe to re-run. Visual result in the Forge mode is identical.
const PAGE_NAME = 'Eitri DS'; // original Eitri file: 'DS'
const ROOT_IDS = [];          // optional: only process these node ids (sections, frames, component sets). Empty = every component on the page.
const SKIP_NAME = /typing|^Frame=|Node graph/i; // animation frames and illustrations keep their literal colors

const page = figma.root.children.find(p => p.name === PAGE_NAME);
if (!page) throw new Error(`Page "${PAGE_NAME}" not found.`);
await figma.setCurrentPageAsync(page);
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const themeCol = cols.find(c => c.name === 'Theme'), primCol = cols.find(c => c.name === 'Primitives');
if (!themeCol || !primCol) throw new Error('Theme/Primitives variables missing. Run 01-foundations.js first.');
const vars = await figma.variables.getLocalVariablesAsync();
const role = new Map(vars.filter(v => v.variableCollectionId === themeCol.id).map(v => [v.name, v]));
const space = new Map(vars.filter(v => v.variableCollectionId === primCol.id && v.name.startsWith('space/')).map(v => [Number(v.name.slice(6)), v]));

const short = n => n.split('/').pop().replace(/^.*? -\s?/, '');
const styles = await figma.getLocalPaintStylesAsync();
const byStyle = new Map(), byHex = new Map();
const toHex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
for (const s of styles) { const p = s.paints[0]; if (p && p.type === 'SOLID') { byStyle.set(s.id, short(s.name)); byHex.set(toHex(p.color), short(s.name)); } }
const colorName = (paint, styleId) => (styleId && typeof styleId === 'string' && byStyle.get(styleId)) || (paint.type === 'SOLID' ? byHex.get(toHex(paint.color)) : undefined);

const PRIMARY_FILLS = new Set(['Forge Orange', 'Hot Orange', 'Hot red']);
const INK = { 'Silver': 'text-body', 'Ash': 'text-muted', 'Steel': 'text-subtle', 'Forge Orange': 'accent', 'Hot Orange': 'accent-hover', 'Iron': 'on-secondary', 'Core Glow': 'on-primary-icon' };
const SURFACE = { 'BG - Void': 'bg', 'Void': 'bg', 'Graphite 00': 'surface', 'Graphite 01': 'surface-raised', 'Iron': 'surface-muted', 'Ash': 'secondary', 'Silver': 'secondary-hover', 'Steel': 'secondary-pressed', 'Forge Orange': 'primary', 'Hot Orange': 'primary-hover', 'Hot red': 'primary-pressed', 'Ember': 'accent-surface' };
const LINE = { 'Iron': 'border', 'Steel': 'border-strong', 'Forge Red': 'emphasis', 'Forge Orange': 'accent', 'Hot Orange': 'accent-hover' };
const GLYPH = new Set(['TEXT', 'VECTOR', 'BOOLEAN_OPERATION', 'STAR', 'LINE', 'POLYGON']);

function onPrimary(node, root) {
  for (let p = node.parent; p && p !== root.parent; p = p.parent) {
    if ('fills' in p && Array.isArray(p.fills) && p.fills.some(f => f.visible !== false && PRIMARY_FILLS.has(colorName(f, p.fillStyleId)))) return true;
    if (p === root) break;
  }
  return false;
}
function inkRole(name, node, root) {
  if (name === 'White' || name === 'Heading - White') return onPrimary(node, root) ? 'on-primary' : 'text-heading';
  if (name === 'Void' || name === 'BG - Void') return onPrimary(node, root) ? 'on-primary' : null;
  return INK[name] || null;
}
const stats = {}, unmatched = new Set(); let spacingBound = 0, nodesSeen = 0;
async function rebind(node, root, field) {
  const paints = node[field]; if (!Array.isArray(paints) || !paints.length) return;
  const styleId = field === 'fills' ? node.fillStyleId : node.strokeStyleId;
  let changed = false;
  const out = paints.map(p => {
    if (p.type !== 'SOLID' || (p.boundVariables && p.boundVariables.color)) return p;
    const name = colorName(p, styleId); if (!name) { unmatched.add(toHex(p.color)); return p; }
    let r;
    if (field === 'strokes') r = GLYPH.has(node.type) ? inkRole(name, node, root) : LINE[name];
    else r = GLYPH.has(node.type) ? inkRole(name, node, root) : SURFACE[name];
    const v = r && role.get(r); if (!v) return p;
    stats[r] = (stats[r] || 0) + 1; changed = true;
    return figma.variables.setBoundVariableForPaint(p, 'color', v);
  });
  if (changed) node[field] = out;
}
function insideInstance(node, root) { for (let p = node.parent; p && p !== root; p = p.parent) if (p.type === 'INSTANCE') return true; return false; }

const roots = ROOT_IDS.length
  ? (await Promise.all(ROOT_IDS.map(id => figma.getNodeByIdAsync(id)))).filter(Boolean)
  : page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(c => c.type === 'COMPONENT_SET' || c.parent.type !== 'COMPONENT_SET');
const fonts = new Set();
for (const root of roots) for (const t of root.findAllWithCriteria({ types: ['TEXT'] })) if (t.fontName !== figma.mixed) fonts.add(JSON.stringify(t.fontName));
await Promise.all([...fonts].map(f => figma.loadFontAsync(JSON.parse(f)).catch(() => {})));
const skipped = [];
for (const root of roots) {
  if (SKIP_NAME.test(root.name)) { skipped.push(root.name); continue; }
  const nodes = [root, ...root.findAll(() => true)];
  for (const n of nodes) {
    nodesSeen++;
    if (n.type === 'TEXT' && n.fills === figma.mixed) continue;
    if ('fills' in n) await rebind(n, root, 'fills');
    if ('strokes' in n) await rebind(n, root, 'strokes');
    if ('layoutMode' in n && n.layoutMode !== 'NONE' && n.type !== 'INSTANCE' && !insideInstance(n, root)) {
      for (const f of ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'itemSpacing', 'counterAxisSpacing']) {
        const val = n[f]; if (typeof val !== 'number' || val <= 0 || (n.boundVariables && n.boundVariables[f])) continue;
        const v = space.get(val); if (v) { try { n.setBoundVariable(f, v); spacingBound++; } catch (e) {} }
      }
    }
  }
}
return { roots: roots.length, nodesSeen, colorBindings: stats, spacingBound, skipped, unmatchedColors: [...unmatched].slice(0, 20) };
