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
  const st = E._st || (E._st = makeStage(E.stage));
  let [x, y, s] = st(t);
  window._gatoS = s; // los subtítulos se acomodan según el tamaño del gato
  y += Math.sin(t * 2.1) * 9 * s;
  if (E.v2) {
    // parpadeo a intervalos irregulares (2.4–5.4 s), cejas arriba en las preguntas y saltito en los énfasis
    const k = Math.floor(t / 3.9), ph = (k * 7919 % 100) / 100 * 2.4, local = t - k * 3.9 - ph;
    if (['open', 'big', 'up'].includes(o.eye) && local > 0 && local < .12) o.eye = 'closed';
    const sub = subActual(t); if (sub && sub.includes('?') && !o.brow) o.brow = 'raised';
    const pico = Math.max(0, ((window.AMP[f] || 0) + (window.AMP[f - 1] || 0)) / 2 - .78); y -= pico * 90 * s;
  } else if (['open', 'big', 'up'].includes(o.eye) && (t % 3.7) < .11) o.eye = 'closed';
  if (E.shiver && E.shiver.some(([a, b]) => t > a && t < b)) x += Math.sin(t * 70) * 4 * s;
  let out = G(x, y, s, cat(o), Math.sin(t * 1.3) * 2.5 + (o.tilt || 0));
  for (const tp of (E.poofs || [])) out += poofAt(t, tp, x, y, s);
  if (E.flyOut && t > E.flyOut) { for (let i = 0; i < 8; i++) out += G(x + Math.sin(i * 2.3) * 40, y + 260 + i * 70, 1 - i / 9, sparkle(0, 0, 22 - i * 2, i % 2 ? '#F2C14E' : '#FBF4E6')); }
  return out;
}

// ---- Textos y piezas de interfaz ----
const titulo = (t, a, b, txt, y, size = 110, col = '#FBF4E6', rot = -2) => G(540, y, pop(t, a, b), big(txt, 0, 0, size, col, Math.round(size / 9)), rot);
// etiqueta: en episodios v2 se encoge sola si no cabe en 960 px (sin bajar de 48 px; si no alcanza, avisa en consola para acortar el texto).
// Los ep04–13 la dibujan igual que antes.
const etiqueta = (t, a, b, txt, y, size = 60, col = '#FBF4E6') => { const v2 = window.EP && window.EP.v2, max = Math.floor(960 / (txt.length * .52)); let z = v2 ? Math.min(size, max) : size;
  if (v2 && z < 48 && size >= 48) { if (!window._avisos) window._avisos = new Set(); if (!window._avisos.has(txt)) { window._avisos.add(txt); console.warn('Texto demasiado largo, acórtalo:', txt); } z = 48; }
  return G(540, y, pop(t, a, b), hand(txt, 0, 0, z, col)); };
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
  if (window.EP && window.EP.v2) // kit v2: etiqueta más grande y legible (los ep04–13 conservan la original)
    return G(540, y + 60, pop(t, a, b), `<rect x="-440" y="-62" width="880" height="124" rx="62" fill="${col}" stroke="${INK}" stroke-width="7"/>${big(txt, 0, 21, Math.min(60, Math.floor(820 / (txt.length * .72))), '#FBF4E6', 8)}`, -2);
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

// ================= Kit v2 (ep14+): tamaños del gato, subtítulos, cámara, transiciones, progreso, panel =================
// ---- Tamaños y posiciones del gato: úsalos en stage como [t, ...POS.presentador] ----
const POS = {
  intro: [540, 1090, 2.0],        // gancho y presentación: grande y al centro
  primerPlano: [540, 1110, 2.7],  // reacción fuerte, casi en cámara
  centro: [540, 1140, 1.6],       // preguntas y cierre
  presentador: [205, 1560, 1.05], // explicando junto a un diagrama (deja libres el centro y los subtítulos)
  esquina: [190, 1610, .9],       // diagrama muy grande (formato de los ep04–13)
  asomado: [880, 1840, 1.7],      // se asoma desde abajo a la derecha
  fuera: [540, 2350, 2.3],        // fuera de cuadro (abajo)
};
// ---- Subtítulos: lee window.SUBS ([[t0, t1, 'texto'], ...]) generado por herramientas/subtitulos.mjs ----
function subActual(t) { const S = window.SUBS || []; for (const [a, b, x] of S) if (t >= a && t < b + .25) return x; return null; }
// y por defecto: debajo del gato cuando está grande (1490) y a media pantalla cuando explica pequeño (1230).
// Frases largas se parten en dos renglones para no bajar de ~56 px.
function subtitulos(t, y) {
  const S = window.SUBS || []; let cur = null; for (const it of S) if (t >= it[0] && t < it[1] + .25) cur = it; if (!cur) return '';
  if (y == null) y = mix(1230, 1500, cl(((window._gatoS || 1) - 1.2) / .4));
  const [a, , txt] = cur, k = eo(lin(t, a, a + .12)); let lines = [txt];
  if (txt.length > 22) { const w = txt.split(' '); let best = 1, bd = 1e9; for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < bd) { bd = d; best = i; } } lines = [w.slice(0, best).join(' '), w.slice(best).join(' ')]; }
  const L = Math.max(...lines.map(l => l.length)), z = Math.min(68, Math.floor(960 / (L * .62))), h = z * 1.18, wd = L * z * .62 + 70, top = -z * .95 - (lines.length - 1) * h;
  return G(540, y + (1 - k) * 16, 1, `<rect x="${-wd / 2}" y="${top}" width="${wd}" height="${z * 1.45 + (lines.length - 1) * h}" rx="${z * .5}" fill="#1E2242" fill-opacity=".72"/>`
    + lines.map((l, i) => big(l, 0, z * .1 - (lines.length - 1 - i) * h, z, i === lines.length - 1 && lines.length > 1 ? '#FBF4E6' : '#FBF4E6', 8)).join(''), 0, k);
}
// ---- Barra de progreso (arriba, discreta) y contador para ¿Verdad o mentira? ----
function progreso(t, y = 205) { const k = cl(t / (window.DUR || 60)); return `<rect x="140" y="${y}" width="800" height="14" rx="7" fill="#1E2242" fill-opacity=".55"/><rect x="140" y="${y}" width="${(800 * k).toFixed(1)}" height="14" rx="7" fill="#F2C14E"/>`; }
function contador(t, a, b, n, total = 3, x = 900, y = 400) { return G(x, y, pop(t, a, b), `<rect x="-70" y="-40" width="140" height="80" rx="40" fill="#F2C14E" stroke="${INK}" stroke-width="6"/>${big(`${n}/${total}`, 0, 18, 46, '#FBF4E6', 6)}`, 6); }
// ---- Panel oscuro detrás de diagramas (contraste sobre fondos claros) ----
function panel(t, a, b, y0 = 420, y1 = 1150) { const p = Math.min(lin(t, a, a + .35), 1 - lin(t, b - .3, b)); return p > 0 ? `<rect x="60" y="${y0}" width="960" height="${y1 - y0}" rx="50" fill="#232848" fill-opacity="${(.86 * p).toFixed(2)}" stroke="${INK}" stroke-width="7" stroke-opacity="${p.toFixed(2)}"/>` : ''; }
// ---- Cámara: acercamientos y paneos suaves. K = [[t, zoom, cx, cy], ...] (cx, cy = punto que queda al centro) ----
function conCamara(t, K, inner) {
  if (!K || !K.length) return inner; let z = K[0][1], cx = K[0][2], cy = K[0][3];
  for (let i = 0; i < K.length - 1; i++) { const [a, z0, x0, y0] = K[i], [b, z1, x1, y1] = K[i + 1]; if (t >= a && t <= b) { const k = eio(lin(t, a, b)); z = mix(z0, z1, k); cx = mix(x0, x1, k); cy = mix(y0, y1, k); break; } if (t > b) { z = z1; cx = x1; cy = y1; } }
  return `<g transform="translate(540,960) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)},${(-cy).toFixed(1)})">${inner}</g>`;
}
// ---- Transición de barrido con pincelada (cubre la pantalla 0.35 s antes y después de tc) ----
function barrido(t, tc, col = '#F2C14E') {
  const k = lin(t, tc - .35, tc + .35); if (k <= 0 || k >= 1) return '';
  const x = mix(-1500, 1500, eio(k));
  return `<g transform="translate(${x.toFixed(1)},960) rotate(-12)"><path d="M-760,-1300 Q-700,-1340 -600,-1300 L600,-1300 Q700,-1340 760,-1300 L760,1300 Q700,1340 600,1300 L-600,1300 Q-700,1340 -760,1300Z" fill="${col}" stroke="${INK}" stroke-width="12"/></g>`;
}
// ---- Gancho del primer cuadro: texto grande ya visible en t = 0 (sin animación de entrada) ----
function gancho(t, fin, l1, l2, c2 = '#F2C14E') {
  const o = 1 - lin(t, fin - .25, fin); if (o <= 0) return '';
  return G(540, 380, 1, `${big(l1, 0, 0, _tam(l1, 110), '#FBF4E6', 14)}${l2 ? big(l2, 0, 125, _tam(l2, 120), c2, 14) : ''}`, -2, o);
}
