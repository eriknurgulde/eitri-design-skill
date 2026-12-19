// Regenerates derived assets from the single sources of truth:
//   eitri-design/assets/tokens.json      -> DATA block in assets/figma/01-foundations.js
//   eitri-design/assets/icons/icons.json -> assets/icons/*.svg and the icons in the DATA block
//   prelude of 02-components-core.js     -> prelude of 03-components-content.js
// Usage: node scripts/build.mjs          (writes files)
//        node scripts/build.mjs --check  (exits 1 if anything is out of date; used by validate.mjs)
import { readFileSync, writeFileSync, readdirSync, unlinkSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'plugins', 'eitri', 'skills', 'eitri-design', 'assets');
const check = process.argv.includes('--check');
const stale = [];
const write = (path, content) => {
  const old = existsSync(path) ? readFileSync(path, 'utf8') : null;
  if (old === content) return;
  if (check) stale.push(path); else writeFileSync(path, content);
};

const tokens = JSON.parse(readFileSync(join(ROOT, 'tokens.json'), 'utf8'));
const icons = Object.fromEntries(Object.entries(JSON.parse(readFileSync(join(ROOT, 'icons', 'icons.json'), 'utf8'))).filter(([k]) => !k.startsWith('_')));

// 1. SVG files
export const svgFor = inner => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${inner}</svg>\n`;
for (const [name, inner] of Object.entries(icons)) write(join(ROOT, 'icons', `${name}.svg`), svgFor(inner));
for (const f of readdirSync(join(ROOT, 'icons'))) {
  if (f.endsWith('.svg') && f !== 'sprite.svg' && !icons[f.slice(0, -4)]) { if (check) stale.push(f + ' (orphan)'); else unlinkSync(join(ROOT, 'icons', f)); }
}

// 1b. Sprite (assets/icons/sprite.svg) and inline sprite in the code gallery. Use: <svg><use href="#i-name"/></svg>
const symbols = Object.entries(icons).map(([n, inner]) => `<symbol id="i-${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${inner}</symbol>`).join('');
const sprite = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${symbols}</svg>`;
write(join(ROOT, 'icons', 'sprite.svg'), sprite + '\n');
const galleryPath = join(ROOT, 'code', 'gallery.html');
write(galleryPath, readFileSync(galleryPath, 'utf8').replace(/<!-- @icons:start -->[\s\S]*?<!-- @icons:end -->/, `<!-- @icons:start -->${sprite}<!-- @icons:end -->`));

// 2. DATA block for 01-foundations.js
const strip = o => Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith('_')));
const DATA = {
  colorStyles: tokens.figma.colorStyles,
  gradientStyle: tokens.figma.gradientStyle,
  gradient: tokens.color.gradient['ember-to-core-glow'],
  textStyles: tokens.figma.textStyles,
  responsiveTextStyles: tokens.figma.responsiveTextStyles,
  primitives: { ...tokens.color.neutrals, ...tokens.color.heat },
  spacing: tokens.spacing,
  themes: Object.fromEntries(Object.entries(tokens.themes.modes).map(([m, r]) => [m, strip(r)])),
  layout: { modes: tokens.layout.modes, vars: tokens.layout.vars },
  icons,
};
const f01 = join(ROOT, 'figma', '01-foundations.js');
const src01 = readFileSync(f01, 'utf8');
const gen = `/* @generated:start */\nconst DATA = ${JSON.stringify(DATA)};\n/* @generated:end */`;
write(f01, src01.replace(/\/\* @generated:start \*\/[\s\S]*?\/\* @generated:end \*\//, gen));

// 3. Shared prelude 02 -> 03
const START = '// ---------- shared prelude (same in 02 and 03) ----------', END = '// ---------- end prelude ----------';
const between = s => s.slice(s.indexOf(START), s.indexOf(END) + END.length);
const f02 = readFileSync(join(ROOT, 'figma', '02-components-core.js'), 'utf8');
const f03p = join(ROOT, 'figma', '03-components-content.js');
const f03 = readFileSync(f03p, 'utf8');
write(f03p, f03.replace(between(f03), between(f02)));

if (check) {
  if (stale.length) { console.error('Out of date, run `node scripts/build.mjs`:\n  ' + stale.join('\n  ')); process.exit(1); }
  console.log('build: up to date');
} else console.log(`build: ${Object.keys(icons).length} icons, DATA block, prelude written`);
