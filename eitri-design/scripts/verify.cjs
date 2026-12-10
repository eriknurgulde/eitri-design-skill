// Eitri compliance check for HTML output.
// Usage: NODE_PATH=<dir with playwright-core> node verify.cjs <file.html> <viewportWidth> [chrome-path]
// Checks: colors in token list, fonts only Climate Crisis / Manrope / Roboto Mono, radius 0 (circles + data-system="pill" exempt),
// Setup: playwright-core must be resolvable. NODE_PATH=<npm global node_modules> (Windows: separate paths with ;). CHROME_PATH or 3rd arg = Chrome exe.
// Radius check: pseudo-elements (::before/::after) are measured against their parent box, so build circles (toggle knobs, dots) as real elements with border-radius 50%.
// body background #080808, no light color scheme, and SLOP: no emoji/pictographs, em dashes, exclamation marks,
// lorem ipsum or placeholder copy in visible text, titles, alt, aria-label or placeholder attributes. Exit code 1 on failure.
const { chromium } = require('playwright-core');
const path = require('path');
const TOKENS = ['080808','181818','202020','343434','666666','999999','d4d4d4','f5f5f2','fff8e8',
  '4a0804','700d06','a51d0b','d63212','f04a16','ff741c','ff9d2e','ffd56a','fff1c2'];
const ALPHA_ONLY = ['000000','636363']; // black scrim, auth glass: only allowed with alpha < 1
const FONTS = ['climate crisis','manrope','roboto mono'];
const GENERIC = ['sans-serif','monospace'];
(async () => {
  const [file, w, chrome] = process.argv.slice(2);
  const browser = await chromium.launch({ executablePath: chrome || process.env.CHROME_PATH, headless: true });
  const page = await browser.newPage({ viewport: { width: +w, height: 900 } });
  await page.goto('file:///' + path.resolve(file).replace(/\\/g, '/'), { waitUntil: 'load' }).catch(()=>{});
  const data = await page.evaluate(({TOKENS, ALPHA_ONLY}) => {
    const out = { colors: [], fonts: [], radii: [], css: '', bodyBg: getComputedStyle(document.body).backgroundColor, cc: false };
    const hex2 = n => n.toString(16).padStart(2,'0');
    const addRgb = (s, where) => { // parse rgb()/rgba()/hex in a string
      const re = /rgba?\(([^)]+)\)|#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g; let m;
      while ((m = re.exec(s))) {
        let r,g,b,a=1;
        if (m[1]) { const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat); [r,g,b] = p; if (p.length>3) a = p[3]; }
        else { let h = m[2]; if (h.length===3) h = h.split('').map(c=>c+c).join(''); r=parseInt(h.slice(0,2),16); g=parseInt(h.slice(2,4),16); b=parseInt(h.slice(4,6),16); if (h.length===8) a=parseInt(h.slice(6,8),16)/255; }
        if (a === 0) continue;
        out.colors.push({ hex: hex2(r)+hex2(g)+hex2(b), a, where });
      }
    };
    // 1) stylesheets (catches hover/focus/pressed rules)
    for (const ss of document.styleSheets) { try { for (const r of ss.cssRules) { out.css += r.cssText + '\n'; addRgb(r.cssText.replace(/--[\w-]+:[^;]+;/g,''), 'rule:'+(r.selectorText||r.cssText.slice(0,30))); } } catch(e){} }
    // 2) computed
    const props = ['color','backgroundColor','borderTopColor','borderRightColor','borderBottomColor','borderLeftColor','outlineColor','boxShadow','backgroundImage','fill','stroke'];
    for (const el of document.querySelectorAll('body, body *')) {
      for (const pseudo of [null,'::before','::after']) {
        const cs = getComputedStyle(el, pseudo);
        if (pseudo && (cs.content==='none'||cs.content==='normal')) continue;
        const sel = el.tagName.toLowerCase()+(el.className&&el.className.baseVal===undefined?'.'+String(el.className).split(' ').join('.'):'')+(pseudo||'');
        for (const p of props) {
          let v = cs[p]; if (!v || v==='none') continue;
          if ((p==='fill'||p==='stroke') && !(el instanceof SVGElement)) continue;
          if (/^border.*Color$/.test(p)) { const side = p.slice(6,-5); if (parseFloat(cs['border'+side+'Width'])===0) continue; }
          if (p==='outlineColor' && (cs.outlineStyle==='none'||parseFloat(cs.outlineWidth)===0)) continue;
          addRgb(v, sel+' '+p);
        }
        const b = el.getBoundingClientRect();
        const r = [cs.borderTopLeftRadius,cs.borderTopRightRadius,cs.borderBottomRightRadius,cs.borderBottomLeftRadius].map(v=>String(v).includes('%')?parseFloat(v)/100*Math.min(b.width,b.height):parseFloat(v));
        if (r.some(x=>x>0)) { out.radii.push({sel, r:Math.max(...r), w:b.width, h:b.height, sys: el.dataset && el.dataset.system==='pill'}); }
      }
      let hasText = false; for (const n of el.childNodes) if (n.nodeType===3 && n.textContent.trim()) hasText = true;
      if (hasText) out.fonts.push({ sel: el.tagName.toLowerCase()+'.'+String(el.className&&el.className.baseVal===undefined?el.className:'').split(' ').join('.'), ff: getComputedStyle(el).fontFamily });
    }
    out.css.replace(/font-family:\s*([^;}]+)/g, (_,f)=>out.fonts.push({sel:'css', ff:f}));
    try { out.cc = document.fonts.check('16px "Climate Crisis"') } catch(e){}
    out.text = [document.title, document.body.innerText,
      ...[...document.querySelectorAll('[alt],[aria-label],[placeholder],[title]')].map(e => [e.getAttribute('alt'), e.getAttribute('aria-label'), e.getAttribute('placeholder'), e.getAttribute('title')].filter(Boolean).join(' '))].join('\n');
    return out;
  }, { TOKENS, ALPHA_ONLY });
  await browser.close();

  const fails = [];
  // colors
  const badColors = new Set();
  for (const c of data.colors) {
    const ok = TOKENS.includes(c.hex) || (ALPHA_ONLY.includes(c.hex) && c.a < 1);
    if (!ok) badColors.add('#' + c.hex + ' a=' + c.a.toFixed(2) + ' @ ' + c.where);
  }
  if (badColors.size) fails.push(['COLORS', [...badColors].slice(0, 15)]);
  // fonts
  const badFonts = new Set();
  for (const f of data.fonts) {
    const fam = f.ff.split(',').map(s => s.trim().replace(/^["']|["']$/g, '').toLowerCase()).filter(Boolean);
    if (!fam.length) continue;
    if (!FONTS.includes(fam[0]) || fam.some(x => !FONTS.includes(x) && !GENERIC.includes(x))) badFonts.add(f.sel + ' => ' + f.ff);
  }
  if (badFonts.size) fails.push(['FONTS', [...badFonts].slice(0, 15)]);
  // radius
  const badRadii = data.radii.filter(r => !(r.sys || (Math.abs(r.w - r.h) < 1 && r.r >= r.w / 2 - 0.5)));
  if (badRadii.length) fails.push(['RADIUS', badRadii.slice(0, 15).map(r => r.sel + ' r=' + r.r + ' ' + r.w + 'x' + r.h)]);
  // slop: emoji, pictographs, em dashes, exclamation marks, filler copy. Brand glyphs allowed: ↗ → ← · ×
  const slop = [];
  const lines = data.text.split('\n');
  const PICTO = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{2705}\u{2714}\u{2713}\u{2728}\u{2605}\u{2606}]/u;
  const FILLER = /lorem ipsum|\bjohn doe\b|\bjane doe\b|\bacme\b|^title$|^subtitle$|^label$|^button$|\b(unlock|elevate|seamless(ly)?|supercharge|revolutioni[sz]e|game[- ]changer|effortless(ly)?|delve)\b/i;
  for (const l of lines) {
    const t = l.trim(); if (!t) continue;
    if (PICTO.test(t)) slop.push('emoji/pictograph: ' + t.slice(0, 60));
    if (t.includes('\u2014')) slop.push('em dash: ' + t.slice(0, 60));
    if (/!/.test(t)) slop.push('exclamation mark: ' + t.slice(0, 60));
    if (FILLER.test(t)) slop.push('filler copy: ' + t.slice(0, 60));
  }
  if (slop.length) fails.push(['SLOP', [...new Set(slop)].slice(0, 15)]);
  // light mode / bg
  if (/prefers-color-scheme:\s*light/.test(data.css)) fails.push(['LIGHT-MODE', ['prefers-color-scheme: light found']]);
  if (data.bodyBg !== 'rgb(8, 8, 8)') fails.push(['BODY-BG', [data.bodyBg]]);
  const n = { colors: data.colors.length, fonts: data.fonts.length, radii: data.radii.length };
  console.log(path.basename(file), '@', w, JSON.stringify(n), 'ClimateCrisisLoaded=' + data.cc);
  const names = ['COLORS','FONTS','RADIUS','LIGHT-MODE','BODY-BG','SLOP'];
  for (const nme of names) { const f = fails.find(x => x[0] === nme); console.log('  ' + nme + ': ' + (f ? 'FAIL' : 'PASS')); if (f) f[1].forEach(l => console.log('     ' + l)); }
  process.exit(fails.length ? 1 : 0);
})();
