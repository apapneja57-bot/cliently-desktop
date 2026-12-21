/* Cliently light theme.
   The dark theme is the design source. For light mode every colour is mapped once to a calm, warm light palette:
   page off-white, cards white, borders soft sand-grey, text near-black, and accents deepened so they read clearly.
   Stylesheets are copied with mapped colours; colours written inside the app's HTML are mapped as they appear. */
(() => {
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const toRgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).concat(h.length === 8 ? [parseInt(h.slice(6, 8), 16) / 255] : []); };
  const hex = (r, g, b) => '#' + [r, g, b].map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('').toUpperCase();
  const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  function hsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, s, l]; }
  function fromHsl(h, s, l) { const f = (p, q, t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; if (!s) return [l * 255, l * 255, l * 255]; const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; return [f(p, q, h + 1 / 3) * 255, f(p, q, h) * 255, f(p, q, h - 1 / 3) * 255]; }
  /* warm neutral at a given lightness (0..1) */
  const warm = L => { const v = L * 255; return [v + 1.5, v, v - 3.5]; };
  function mapRgb(r, g, b) {
    const [h, s, l] = hsl(r, g, b), L = lum(r, g, b), neutral = s < .12 || Math.max(r, g, b) - Math.min(r, g, b) < 14;
    if (neutral) {
      let n;
      if (L <= .05) n = .962;                       // page background
      else if (L <= .085) n = 1;                    // cards and panels: white
      else if (L <= .21) n = .975 - (L - .085) * .95;   // chips, hovers, borders: soft greys
      else if (L < .55) n = clamp(1.02 - L * 1.08, .45, .8);  // quiet icons and lines
      else n = .085 + (.985 - L) * .78;             // text: near-black to grey
      return warm(clamp(n, 0, 1));
    }
    if (l >= .55) return fromHsl(h, clamp(s * .92, 0, 1), h > .1 && h < .2 ? .36 : .42);    // pastel accents → deeper, readable
    if (l <= .26) return fromHsl(h, clamp(s * .75, 0, 1), .93);                             // dark tints → light tints
    return fromHsl(h, s, clamp(l * .92, 0, 1));
  }
  const cache = new Map();
  function mapHex(m) {
    const k = m.toUpperCase(); if (cache.has(k)) return cache.get(k);
    const c = toRgb(m); let out;
    if (c.length === 4) {
      const L = lum(c[0], c[1], c[2]);
      /* see-through white (glass, glows) becomes see-through ink; see-through dark stays dark but lighter */
      if (L > .85 && Math.max(...c.slice(0, 3)) - Math.min(...c.slice(0, 3)) < 14) out = '#18181B' + Math.round(clamp(c[3] * .9, 0, 1) * 255).toString(16).padStart(2, '0').toUpperCase();
      else { const t = mapRgb(c[0], c[1], c[2]); out = hex(...t) + Math.round(c[3] * 255).toString(16).padStart(2, '0').toUpperCase(); }
    } else out = hex(...mapRgb(...c));
    cache.set(k, out); return out;
  }
  function mapRgba(all, inner) {
    const p = inner.split(',').map(x => x.trim()); if (p.length < 3 || p.some((x, i) => i < 3 && !/^\d+(\.\d+)?$/.test(x))) return all;
    const [r, g, b] = p.slice(0, 3).map(Number), a = p[3] != null ? parseFloat(p[3]) : 1, L = lum(r, g, b);
    if (L < .05) return `rgba(24,24,32,${+(a * .22).toFixed(3)})`;                         // shadows: soft
    if (L > .85 && Math.max(r, g, b) - Math.min(r, g, b) < 14) return `rgba(24,24,27,${+(a * .9).toFixed(3)})`;  // white glass → ink glass
    const t = mapRgb(r, g, b); return `rgba(${t.map(v => Math.round(clamp(v, 0, 255))).join(',')},${a})`;
  }
  const mapCss = t => t.replace(/#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g, mapHex).replace(/rgba?\(([^()]*)\)/g, mapRgba).replace(/color-scheme:\s*dark/g, 'color-scheme:light');

  let lightSheets = null, mode = 'dark';
  const EXTRA = `html[data-theme=light] .card,html[data-theme=light] .modal,html[data-theme=light] .drawer{box-shadow:0 1px 2px rgba(28,25,23,.04),0 10px 30px -14px rgba(28,25,23,.12)}
html[data-theme=light] .side,html[data-theme=light] nav.side{background:#EFEDE8}
html[data-theme=light] ::selection{background:#18181B;color:#fff}`;
  function build() {
    if (lightSheets) return; lightSheets = [];
    document.querySelectorAll('style:not([data-light])').forEach(st => { const n = document.createElement('style'); n.dataset.light = '1'; n.textContent = mapCss(st.textContent); n.disabled = true; st.after(n); lightSheets.push([st, n]); });
    const x = document.createElement('style'); x.dataset.light = '1'; x.textContent = EXTRA; x.disabled = true; document.head.appendChild(x); lightSheets.push([null, x]);
  }
  const done = new WeakSet();
  function fix(root) {
    if (mode !== 'light' || !root || root.nodeType !== 1) return;
    const list = [root, ...root.querySelectorAll('[style],[fill],[stroke],[stop-color]')];
    for (const el of list) {
      if (done.has(el)) continue; done.add(el);
      const st = el.getAttribute('style'); if (st && /#|rgb/.test(st)) el.setAttribute('style', mapCss(st));
      for (const a of ['fill', 'stroke', 'stop-color']) { const v = el.getAttribute(a); if (v && v[0] === '#') el.setAttribute(a, mapHex(v)); }
    }
  }
  new MutationObserver(ms => { if (mode !== 'light') return; for (const m of ms) m.addedNodes.forEach(fix); }).observe(document.documentElement, {childList:true, subtree:true});
  function apply(m) {
    mode = m === 'light' ? 'light' : 'dark'; build();
    for (const [d, l] of lightSheets) { if (d) d.disabled = mode === 'light'; l.disabled = mode !== 'light'; }
    document.documentElement.dataset.theme = mode;
    const mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.content = mode === 'light' ? '#F5F4F0' : '#09090B';
    if (mode === 'light') fix(document.body);
  }
  window.Theme = {apply, get:() => mode, mapCss};
  let saved = 'dark'; try { saved = localStorage.getItem('cliently.theme') || 'dark'; } catch (e) {}
  if (saved === 'light') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => apply('light')); else apply('light'); }
})();
