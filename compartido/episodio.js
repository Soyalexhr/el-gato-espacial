// Kit para episodios nuevos (ep04+). Requiere gato.mjs, base.js, escenarios.js y utileria.js cargados antes.
// Cada episodio define en su escenas.js: window.EP = { fondo(t), stage:[...], mood:[...], look(t), steth(t), poofs:[...], draw(t) } y window.portada().

// ---- Gato con boca sincronizada, parpadeo, flotación y cambios de traje ----
function makeStage(K) {
  return t => { for (let i = 0; i < K.length - 1; i++) { const [a, ...p] = K[i], [b, ...q] = K[i + 1];
    if (t <= b) { const k = eio(lin(t, a, b)); return p.map((v, j) => mix(v, q[j], k)); } } return K[K.length - 1].slice(1); };
}
const moodAt = (M, t) => ({ ...((M.find(([a, b]) => t >= a && t < b) || M[M.length - 1])[2]) });
function poofAt(t, tp, x, y, s) {
  const k = lin(t, tp - .15, tp + .45); if (k <= 0 || k >= 1) return '';
  let c = ''; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; c += `<circle cx="${Math.cos(a) * 90 * eo(k)}" cy="${Math.sin(a) * 90 * eo(k) - 60}" r="${70 * (1 - k) + 10}" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/>`; }
  return G(x, y, s, c, 0, 1 - k * k);
}
function gatoEp(t, E) {
  const f = Math.round(t * FPS), amp = (window.AMP[f] || 0);
  const o = { look: E.look ? E.look(t) : 'astro', fur: 'orange', steth: E.steth ? E.steth(t) : false, filter: boil(t), ...moodAt(E.mood, t) };
  if (amp > .14) o.mouthT = amp > .62 ? 'open' : amp > .36 ? 'o' : 'w';
  if (['open', 'big', 'up'].includes(o.eye) && (t % 3.7) < .11) o.eye = 'closed';
  const st = E._st || (E._st = makeStage(E.stage));
  let [x, y, s] = st(t);
  y += Math.sin(t * 2.1) * 9 * s;
  if (E.shiver && E.shiver.some(([a, b]) => t > a && t < b)) x += Math.sin(t * 70) * 4 * s;
  let out = G(x, y, s, cat(o), Math.sin(t * 1.3) * 2.5 + (o.tilt || 0));
  for (const tp of (E.poofs || [])) out += poofAt(t, tp, x, y, s);
  if (E.flyOut && t > E.flyOut) { for (let i = 0; i < 8; i++) out += G(x + Math.sin(i * 2.3) * 40, y + 260 + i * 70, 1 - i / 9, sparkle(0, 0, 22 - i * 2, i % 2 ? '#F2C14E' : '#FBF4E6')); }
  return out;
}

// ---- Textos y piezas de interfaz ----
const titulo = (t, a, b, txt, y, size = 110, col = '#FBF4E6', rot = -2) => G(540, y, pop(t, a, b), big(txt, 0, 0, size, col, Math.round(size / 9)), rot);
const etiqueta = (t, a, b, txt, y, size = 60, col = '#FBF4E6') => G(540, y, pop(t, a, b), hand(txt, 0, 0, size, col));
function sello(t, ts, te, txt, col, y = 740, w = 820) {
  if (t < ts || t > te) return ''; const k = lin(t, ts, ts + .22);
  return G(540, y, mix(2.6, 1, eo(k)) * pop(t, ts, te, .01, .3), stamp(txt, col, w), -8, cl(k * 3));
}
function sacudida(t, list) { let sx = 0, sy = 0; for (const ts of list) { const k = lin(t, ts + .12, ts + .45); if (t > ts + .12 && k < 1) { sx += Math.sin(t * 95) * 12 * (1 - k); sy += Math.cos(t * 83) * 9 * (1 - k); } } return [sx, sy]; }
function botonesVoM(t, a, b) {
  return G(195, 790, pop(t, a, b, .3, .15) * (1 + .06 * Math.sin(t * 12)), badge('si', 80) + hand('VERDAD', 0, 140, 46, '#FBF4E6'))
    + G(885, 790, pop(t, a + .35, b, .3, .15) * (1 + .06 * Math.sin(t * 12 + 3)), badge('no', 80) + hand('MENTIRA', 0, 140, 46, '#FBF4E6'));
}
function tarjetaMito(t, a, e, b, n, l1, l2) { const k = eio(lin(t, e - .8, e)); return G(540, mix(410, 250, k), pop(t, a, b) * mix(1, .74, k), card(`MITO #${n}`, l1, l2), mix(-1.5, 0, k)); }
function pasoCard(t, a, b, n, title, col) {
  return G(540, 260, pop(t, a, b, .35, .2), `<rect x="-450" y="-85" width="900" height="170" rx="40" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/>
  <circle cx="-360" cy="0" r="62" fill="${col}" stroke="${INK}" stroke-width="6"/>${big(String(n), -360, 30, 84, '#FBF4E6', 9)}${hand(title, 60, 20, 56, INK)}`, -1);
}
function etiquetaSerie(t, a, b, txt, col = '#5FA8A0', y = 230) {
  return G(540, y, pop(t, a, b), `<rect x="-370" y="-46" width="740" height="92" rx="46" fill="${col}" stroke="${INK}" stroke-width="6"/>${hand(txt, 0, 13, 37, '#FBF4E6')}`, -2);
}
function aviso(t, a, b, l1, l2, grande, tg) {
  return G(540, 700, pop(t, a, b), `<rect x="-440" y="-170" width="880" height="340" rx="40" fill="#E9914F" stroke="${INK}" stroke-width="7"/>
    ${hand(l1, 0, -90, 50, '#FBF4E6')}${hand(l2 || '', 0, -24, 50, '#FBF4E6')}`, -1.5) + (grande ? G(540, 790, pop(t, tg, b, .3, .2), big(grande, 0, 30, 80, '#FBF4E6', 10), -1.5) : '');
}
function cierre(t, c) { // c: { t0, l1, l2, tCard, cl0, cl1, cl2, tMiau, fin }
  return G(540, 320, pop(t, c.t0, c.fin), big(c.l1, 0, 0, 92, '#FBF4E6', 13), -2) + G(540, 440, pop(t, c.t0 + .2, c.fin), big(c.l2, 0, 0, 100, '#F2C14E', 13), 2)
    + (c.tCard ? G(540, 650, pop(t, c.tCard, c.tMiau), card(c.cl0 || 'COMÉNTALO ABAJO', c.cl1, c.cl2, 900, 250, '#5FA8A0'), -1) : '')
    + G(540, 700, pop(t, c.tMiau, c.fin, .25), burst(c.miau || '¡MIAU Y FUERA!', 72, '#E9914F'), -4);
}
// ---- Transición circular (iris) hacia otro mundo ----
function iris(t, a, b, c, d, capa, cx = 540, cy = 900) {
  if (t < a || t > d) return ''; let r = 2400;
  if (t < b) r = 2400 * Math.pow(lin(t, a, b), 2); if (t > c) r = 2400 * Math.pow(1 - lin(t, c, d), 2); if (r < 2) return '';
  const id = 'ir' + Math.round(a * 10);
  return `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}"/></clipPath><g clip-path="url(#${id})">${capa(t)}</g><circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="${INK}" stroke-width="10"/>`;
}
const BLOBS_CUERPO = (() => { const r = rnd(21); return Array.from({ length: 16 }, () => [r() * W, r() * H, 60 + r() * 140, r() * 6.28]); })();
function cuerpo(t) {
  let s = `<rect width="${W}" height="${H}" fill="#6E2433"/>`;
  for (const [x, y, r, ph] of BLOBS_CUERPO) s += `<circle cx="${(x + Math.sin(t * .3 + ph) * 30).toFixed(1)}" cy="${((y - t * 12) % (H + 300) + H + 300) % (H + 300) - 150}" r="${r.toFixed(0)}" fill="#84303F" opacity=".55"/>`;
  return s;
}
const conBoil = (t, inner) => `<g filter="url(#${boil(t)})">${inner}</g>`;
const _tam = (txt, max) => Math.min(max, Math.floor(960 / (txt.length * .74))); // tamaño que cabe en 960 px
function portadaBase(fondoSvg, serie, colSerie, l1, l2, l3, gatoOpts, extra = '') {
  return defs() + fondoSvg + '<circle cx="540" cy="1300" r="460" fill="url(#glow)" opacity=".16"/>' + extra
    + G(540, 320, 1, `<rect x="-370" y="-46" width="740" height="92" rx="46" fill="${colSerie}" stroke="${INK}" stroke-width="6"/>${hand(serie, 0, 13, 37, '#FBF4E6')}`, -2)
    + G(540, 500, 1, big(l1, 0, 0, _tam(l1, 130), '#FBF4E6', 15), -2) + G(540, 640, 1, big(l2, 0, 0, _tam(l2, 130), '#FBF4E6', 15), 1)
    + G(540, 805, 1, big(l3, 0, 0, _tam(l3, 150), '#F2C14E', 16), -2)
    + G(540, 1400, 2.25, cat({ fur: 'orange', filter: 'wob1', ...gatoOpts }), -3);
}
