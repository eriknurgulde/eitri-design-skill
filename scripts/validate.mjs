// Static checks for the eitri-design skill. Run: node scripts/validate.mjs
// Exits 1 on any failure. No dependencies.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKILL = join(REPO, 'plugins', 'eitri', 'skills', 'eitri-design');
const A = join(SKILL, 'assets');
const read = p => readFileSync(p, 'utf8');
let failures = 0, passes = 0;
const ok = (cond, msg) => { if (cond) passes++; else { failures++; console.error('FAIL ' + msg); } };
const section = s => console.log('\n# ' + s);

// ---------- 1. SKILL.md ----------
section('SKILL.md');
const skill = read(join(SKILL, 'SKILL.md'));
const fm = skill.match(/^---\n([\s\S]*?)\n---/);
ok(fm, 'SKILL.md has YAML frontmatter');
const name = fm && fm[1].match(/^name:\s*(.+)$/m)?.[1].trim();
const desc = fm && fm[1].match(/^description:\s*(.+)$/m)?.[1].trim();
ok(name === 'eitri-design', `frontmatter name is eitri-design (got ${name})`);
ok(desc && desc.length <= 1024, `description present and <= 1024 chars (got ${desc?.length})`);
ok(skill.split('\n').length <= 500, 'SKILL.md under 500 lines');
for (const ref of new Set([...skill.matchAll(/`((?:references|assets)\/[^`*]+?)`/g)].map(m => m[1]))) {
  ok(existsSync(join(SKILL, ref)), `SKILL.md references existing file ${ref}`);
}
for (const f of readdirSync(join(SKILL, 'references'))) ok(skill.includes(`references/${f}`), `references/${f} is linked from SKILL.md`);

// ---------- 2. Tokens consistency ----------
section('Tokens');
const t = JSON.parse(read(join(A, 'tokens.json')));
const css = read(join(A, 'tokens.css')).toLowerCase();
const md = read(join(SKILL, 'references', 'tokens.md')).toLowerCase();
const prim = { ...t.color.neutrals, ...t.color.heat };
for (const [k, h] of Object.entries(prim)) {
  ok(css.includes(h.toLowerCase()), `tokens.css contains ${k} ${h}`);
  ok(md.includes(h.toLowerCase()), `tokens.md documents ${k} ${h}`);
}
const primHex = new Set(Object.values(prim).map(h => h.toUpperCase()));
for (const [n, h] of t.figma.colorStyles) ok(primHex.has(h.toUpperCase()), `Figma color style ${n} uses a token hex`);
ok(JSON.stringify(t.color.gradient['ember-to-core-glow']) === JSON.stringify(Object.values(t.color.heat)), 'gradient = all 9 heat colors in order');
const modes = Object.entries(t.themes.modes);
const roleSet = JSON.stringify(Object.keys(modes[0][1]).filter(k => !k.startsWith('_')).sort());
for (const [m, roles] of modes) {
  ok(JSON.stringify(Object.keys(roles).filter(k => !k.startsWith('_')).sort()) === roleSet, `theme ${m} defines the same roles as ${modes[0][0]}`);
  for (const [r, p] of Object.entries(roles)) if (!r.startsWith('_')) ok(prim[p], `theme ${m}.${r} -> primitive "${p}" exists`);
  ok(md.includes(m.toLowerCase()), `tokens.md documents theme ${m}`);
}
for (const [k, v] of Object.entries(t.layout.vars)) ok(Array.isArray(v) && v.length === t.layout.modes.length, `layout.${k} has one value per mode`);
for (const [n, , , key] of t.figma.responsiveTextStyles) ok(t.layout.vars['font/' + key] && t.layout.vars['line/' + key], `${n} has font/line vars for "${key}"`);
const styleNames = new Set(t.figma.textStyles.map(s => s[0]).concat(t.figma.responsiveTextStyles.map(s => s[0])));
ok(styleNames.size === t.figma.textStyles.length + t.figma.responsiveTextStyles.length, 'text style names are unique');

// ---------- 3. Contrast ----------
section('Contrast (WCAG)');
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
for (const [fg, bg, min, note] of t.contrast.pairs) ok(ratio(fg, bg) >= min, `${note}: ${fg} on ${bg} = ${ratio(fg, bg).toFixed(2)} (min ${min})`);
for (const [m, r] of modes) {
  const c = k => prim[r[k]];
  ok(ratio(c('on-primary'), c('primary')) >= 3, `${m}: on-primary on primary >= 3 (${ratio(c('on-primary'), c('primary')).toFixed(2)})`);
  ok(ratio(c('accent'), c('surface')) >= 4.5, `${m}: accent on surface >= 4.5 (${ratio(c('accent'), c('surface')).toFixed(2)})`);
  ok(ratio(c('text-muted'), c('surface')) >= 4.5, `${m}: text-muted on surface >= 4.5`);
  ok(ratio(c('text-body'), c('bg')) >= 4.5, `${m}: text-body on bg >= 4.5`);
}

// ---------- 4. Icons ----------
section('Icons');
const icons = Object.fromEntries(Object.entries(JSON.parse(read(join(A, 'icons', 'icons.json')))).filter(([k]) => !k.startsWith('_')));
for (const [n, inner] of Object.entries(icons)) {
  ok(/^[a-z0-9-]+$/.test(n), `icon name ${n} is kebab-case`);
  const tags = [...inner.matchAll(/<\/?([a-z]+)/g)].map(m => m[1]);
  ok(tags.every(x => ['path', 'circle', 'rect', 'line', 'polyline', 'polygon'].includes(x)), `icon ${n} uses only basic shapes`);
  ok(!/stroke=|fill=|style=/.test(inner), `icon ${n} sets no inline color (inherits currentColor)`);
  const nums = [...inner.matchAll(/-?\d*\.?\d+/g)].map(m => Number(m[0]));
  ok(nums.every(v => v >= -24 && v <= 24), `icon ${n} coordinates stay inside the 24 grid`);
}
const comps = read(join(SKILL, 'references', 'components.md'));
const listed = comps.match(/<!-- icons -->([\s\S]*?)<!-- \/icons -->/);
ok(listed, 'components.md has an <!-- icons --> list');
if (listed) for (const n of [...listed[1].matchAll(/`([a-z0-9-]+)`/g)].map(m => m[1])) ok(icons[n] || ['apple', 'google'].includes(n), `components.md icon "${n}" exists in icons.json`);

// ---------- 5. Figma scripts ----------
section('Figma scripts');
const figmaDir = join(A, 'figma');
const scripts = readdirSync(figmaDir).filter(f => f.endsWith('.js'));
ok(scripts.length === 4, `4 Figma scripts present (${scripts.join(', ')})`);
const textNames = new Set(t.figma.textStyles.map(s => s[0]));
const colorShort = new Set(t.figma.colorStyles.map(([n]) => n.split('/').pop().replace(/^.*? -\s?/, '')));
for (const f of scripts) {
  const src = read(join(figmaDir, f));
  ok(src.length < 50000, `${f} under the 50,000-char use_figma limit (${src.length})`);
  try { new vm.Script(`(async () => {\n${src}\n})`); ok(true); } catch (e) { ok(false, `${f} parses: ${e.message}`); }
  for (const bad of ['figma.notify', 'loadAllPagesAsync', 'setPluginData', 'createImageAsync', 'figma.currentPage =', 'closePlugin']) ok(!src.includes(bad), `${f} avoids unsupported API ${bad}`);
  for (const m of src.matchAll(/'((?:Text Font|Button Font|Mobile|Tablet|Laptop)\/[^']+)'/g)) ok(textNames.has(m[1]), `${f}: text style "${m[1]}" exists in tokens.figma.textStyles`);
  for (const m of src.matchAll(/(?:fill|stroke|tint)\([a-zA-Z.]+, '([^']+)'/g)) ok(colorShort.has(m[1]), `${f}: color "${m[1]}" is an Eitri style`);
  for (const m of src.matchAll(/icon\('([a-z0-9-]+)'|I\.get\('([a-z0-9-]+)'\)/g)) ok(icons[m[1] || m[2]], `${f}: icon "${m[1] || m[2]}" exists`);
}
const prelude = s => s.slice(s.indexOf('// ---------- shared prelude'), s.indexOf('// ---------- end prelude'));
ok(prelude(read(join(figmaDir, '02-components-core.js'))) === prelude(read(join(figmaDir, '03-components-content.js'))), '02 and 03 share an identical prelude');

// ---------- 6. Code assets ----------
section('Code assets');
const compCss = read(join(A, 'code', 'components.css'));
const defined = new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/g)].map(m => m[1]));
for (const v of new Set([...compCss.matchAll(/var\((--[a-z0-9-]+)/g)].map(m => m[1]))) ok(defined.has(v), `components.css var ${v} is defined in tokens.css`);
const gallery = read(join(A, 'code', 'gallery.html'));
const cssClasses = new Set([...(compCss + css).matchAll(/\.([a-z][a-z0-9_-]*)/g)].map(m => m[1]));
for (const cls of new Set([...gallery.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)))) if (cls.startsWith('eitri-')) ok(cssClasses.has(cls), `gallery class .${cls} is defined`);
ok(!/border-radius:\s*(?!0|var\(--radius)/.test(compCss.replace(/\/\*[\s\S]*?\*\//g, '')), 'components.css uses only token radii');

// ---------- 7. Generated files ----------
section('Generated files');
try { execFileSync(process.execPath, [join(REPO, 'scripts', 'build.mjs'), '--check'], { stdio: 'pipe' }); ok(true); }
catch (e) { ok(false, 'generated files are up to date: ' + e.stderr?.toString()); }

console.log(`\n${passes} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
