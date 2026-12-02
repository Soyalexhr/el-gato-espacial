// Episodio 1 · ¿Verdad o mentira? — cada cuadro es una función pura del tiempo t (segundos).
// Requiere en la página: cat, defs, sparkle, PAL (de gato.mjs) y window.AMP (volumen por cuadro a 30 fps).
const W = 1080, H = 1920, FPS = 30;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lin = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - x, 3);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const back = x => { const c = 1.9, c3 = c + 1; return 1 + c3 * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const mix = (a, b, k) => a + (b - a) * k;
// escala de aparición: rebota al entrar y se encoge al salir
function pop(t, a, b, din = .35, dout = .25) {
  if (t < a || t > b) return 0;
  return Math.max(0, Math.min(back(cl((t - a) / din)), 1 - eo(cl((t - (b - dout)) / dout))));
}
const G = (x, y, s, inner, rot = 0, op = 1) => s <= .002 || op <= .002 ? '' :
  `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)})" opacity="${op.toFixed(3)}">${inner}</g>`;
const INK = '#2B2530';
const big = (txt, x, y, size, fill, sw = 12, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Archivo Black" font-size="${size}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${txt}</text>`;
const hand = (txt, x, y, size, fill = INK, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Comic Relief" font-weight="700" font-size="${size}" fill="${fill}" letter-spacing="1">${txt}</text>`;
const boil = t => 'wob' + (1 + Math.floor(t * 10) % 4); // la línea "hierve" 10 veces por segundo
const rnd = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

// ---------- Fondo: espacio ----------
const STARS = (() => { const r = rnd(11); return Array.from({ length: 90 }, () => [r() * W, r() * H, .8 + r() * 2.4, r() * 6.28, .5 + r() * 2]); })();
function fondo(t) {
  let s = '';
  for (const [x, y, r, ph, sp] of STARS) {
    const yy = (y + t * 6) % H, o = .35 + .45 * (.5 + .5 * Math.sin(t * sp + ph));
    s += `<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="${r.toFixed(1)}" fill="#FBF4E6" opacity="${o.toFixed(2)}"/>`;
  }
  for (const [x, y, r, ph] of [[140, 560, 14, 0], [950, 420, 10, 2], [900, 1520, 15, 4], [170, 1240, 9, 1]])
    s += G(x, y, .8 + .25 * Math.sin(t * 2 + ph), sparkle(0, 0, r, '#FBF4E6'));
  // planeta que gira despacio en la esquina
  const py = 1760 + Math.sin(t * .4) * 10;
  s += `<g filter="url(#${boil(t)})"><circle cx="900" cy="${py}" r="170" fill="#C96F6A" stroke="${INK}" stroke-width="5"/>
  <path d="M752,${py - 50} Q900,${py - 90} 1062,${py - 40}" stroke="#B05B5A" stroke-width="24" fill="none" opacity=".6"/>
  <ellipse cx="900" cy="${py}" rx="280" ry="50" fill="none" stroke="${INK}" stroke-width="12" transform="rotate(-14 900 ${py})"/>
  <ellipse cx="900" cy="${py}" rx="280" ry="50" fill="none" stroke="#F2C14E" stroke-width="6" transform="rotate(-14 900 ${py})"/></g>`;
  return s;
}

// ---------- Piezas dibujadas ----------
function flake(r, col = '#DDEFFF') {
  let s = ''; for (let i = 0; i < 3; i++) { const a = i * 60;
    s += `<g transform="rotate(${a})"><path d="M0,${-r} L0,${r} M-${r * .3},${-r * .7} L0,${-r * .45} L${r * .3},${-r * .7} M-${r * .3},${r * .7} L0,${r * .45} L${r * .3},${r * .7}" stroke="${col}" stroke-width="${Math.max(2, r * .12)}" stroke-linecap="round" fill="none"/></g>`; }
  return s;
}
function virus(r, t = 0, face = true, col = '#7CC26A') {
  let s = '';
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + Math.sin(t * 3 + i) * .05, x = Math.cos(a), y = Math.sin(a);
    s += `<path d="M${x * r * .9},${y * r * .9} L${x * r * 1.35},${y * r * 1.35}" stroke="${INK}" stroke-width="${r * .12}" stroke-linecap="round"/><circle cx="${x * r * 1.4}" cy="${y * r * 1.4}" r="${r * .17}" fill="#F2C14E" stroke="${INK}" stroke-width="${r * .06}"/>`; }
  s += `<circle r="${r}" fill="${col}" stroke="${INK}" stroke-width="${r * .09}"/><circle cx="${-r * .35}" cy="${r * .3}" r="${r * .14}" fill="#5FA05A"/><circle cx="${r * .45}" cy="${-r * .4}" r="${r * .1}" fill="#5FA05A"/>`;
  if (face) s += `<path d="M${-r * .5},${-r * .38} L${-r * .12},${-r * .22} M${r * .5},${-r * .38} L${r * .12},${-r * .22}" stroke="${INK}" stroke-width="${r * .09}" stroke-linecap="round"/>
    <circle cx="${-r * .3}" cy="${-r * .05}" r="${r * .1}" fill="${INK}"/><circle cx="${r * .3}" cy="${-r * .05}" r="${r * .1}" fill="${INK}"/>
    <path d="M${-r * .28},${r * .35} Q0,${r * .55} ${r * .28},${r * .35}" stroke="${INK}" stroke-width="${r * .08}" fill="none" stroke-linecap="round"/>`;
  return s;
}
function headMini(col, sick = 0, r = 60) {
  const ear = (sx) => `<path d="M${sx * r * .55},${-r * .55} L${sx * r * .85},${-r * 1.25} L${sx * r * .1},${-r * .85}Z" fill="${col}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  let s = ear(-1) + ear(1) + `<ellipse rx="${r}" ry="${r * .85}" fill="${col}" stroke="${INK}" stroke-width="5"/>`;
  if (sick > 0) s += `<ellipse rx="${r}" ry="${r * .85}" fill="#8CCB7A" opacity="${(sick * .55).toFixed(2)}"/>`;
  s += `<ellipse cy="${r * .3}" rx="${r * .4}" ry="${r * .25}" fill="#FBF4E6"/><circle cx="${-r * .38}" cy="${-r * .1}" r="${r * .12}" fill="${INK}"/><circle cx="${r * .38}" cy="${-r * .1}" r="${r * .12}" fill="${INK}"/>`;
  s += sick > .5 ? `<path d="M${-r * .2},${r * .42} Q0,${r * .3} ${r * .2},${r * .42}" stroke="${INK}" stroke-width="4" fill="none"/>` : `<path d="M${-r * .18},${r * .3} Q${-r * .09},${r * .42} 0,${r * .3} Q${r * .09},${r * .42} ${r * .18},${r * .3}" stroke="${INK}" stroke-width="4" fill="none"/>`;
  return s;
}
function paw(col = '#E9914F') {
  return `<path d="M-95,140 Q-120,-10 -80,-70 Q0,-130 80,-70 Q120,-10 95,140Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <ellipse cx="0" cy="30" rx="48" ry="40" fill="#EE9AA6" stroke="${INK}" stroke-width="5"/>
  ${[[-58, -38], [-22, -70], [22, -70], [58, -38]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="#EE9AA6" stroke="${INK}" stroke-width="5"/>`).join('')}`;
}
function badge(kind, r = 70) {
  const col = { si: '#6DB37A', no: '#D9645A', med: '#F2C14E' }[kind];
  const mark = kind === 'si' ? `<path d="M${-r * .45},${r * .02} L${-r * .12},${r * .38} L${r * .5},${-r * .35}" stroke="#FBF4E6" stroke-width="${r * .22}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    : kind === 'no' ? `<path d="M${-r * .38},${-r * .38} L${r * .38},${r * .38} M${r * .38},${-r * .38} L${-r * .38},${r * .38}" stroke="#FBF4E6" stroke-width="${r * .22}" stroke-linecap="round"/>`
      : `<path d="M${-r * .45},0 L${r * .45},0" stroke="#FBF4E6" stroke-width="${r * .22}" stroke-linecap="round"/>`;
  return `<circle r="${r}" fill="${col}" stroke="${INK}" stroke-width="${r * .1}"/>${mark}`;
}
function burst(txt, size = 60, col = '#F2C14E') {
  let p = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, rr = i % 2 ? size * 1.25 : size * 1.9; p += `${i ? 'L' : 'M'}${(Math.cos(a) * rr * 1.5).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`; }
  return `<path d="${p}Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${big(txt, 0, size * .36, size, '#FBF4E6', 9)}`;
}
function card(l0, l1, l2, w = 900, h = 250, col0 = '#C66A33') {
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="40" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/>
  ${hand(l0, 0, -h / 2 + 68, 46, col0)}${hand(l1, 0, -h / 2 + 140, 62)}${l2 ? hand(l2, 0, -h / 2 + 212, 62) : ''}`;
}
function stamp(txt, col, w = 820) {
  return `<rect x="${-w / 2}" y="-95" width="${w}" height="190" rx="36" fill="${col}" stroke="${INK}" stroke-width="9"/>
  <rect x="${-w / 2 + 16}" y="-79" width="${w - 32}" height="158" rx="26" fill="none" stroke="#FBF4E6" stroke-width="5" stroke-dasharray="22 14"/>
  ${big(txt, 0, 40, 112, '#FBF4E6', 10)}`;
}

// ---------- Cerebro ----------
const BRAIN = (() => { let p = ''; for (let i = 0; i <= 72; i++) { const a = i / 72 * 6.283, r = 1 + .055 * Math.sin(a * 11);
  p += `${i ? 'L' : 'M'}${(Math.cos(a) * 250 * r).toFixed(1)},${(Math.sin(a) * 185 * r - 10).toFixed(1)}`; } return p + 'Z'; })();
const ZONES = [[-150, -70, 80, 60], [-40, -120, 85, 55], [100, -100, 85, 60], [-130, 60, 90, 60], [20, 20, 80, 70], [150, 50, 75, 70]];
const ZCOL = ['#F2C14E', '#5FA8A0', '#8FA3B8', '#E9914F', '#B79CE0', '#7CC26A'];
function brain(t, lit /* array 0..1 por zona */, dark = 0, zcol = ZCOL) {
  let s = `<path d="M-40,150 Q-20,240 30,250 Q70,240 50,150Z" fill="#E58E9E" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="${BRAIN}" fill="#F2A7B5" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  if (dark > .01) s += `<path d="${BRAIN}" fill="#4B4B63" opacity="${(dark * .75).toFixed(2)}"/>`;
  ZONES.forEach(([x, y, rx, ry], i) => {
    const k = lit[i] || 0;
    if (k > .01) s += `<ellipse cx="${x}" cy="${y}" rx="${rx * 1.3}" ry="${ry * 1.3}" fill="url(#glow)" opacity="${(k * .9).toFixed(2)}"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${zcol[i]}" opacity="${(k * .85).toFixed(2)}"/>`;
  });
  s += `<path d="M5,-185 Q-25,-110 15,-50 Q-20,20 10,90" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  for (const d of ['M-190,-60 Q-150,-100 -110,-60 Q-80,-30 -100,10', 'M-170,70 Q-120,40 -80,80 Q-50,110 -90,140', 'M60,-150 Q110,-110 80,-60 Q60,-20 110,0', 'M150,-90 Q200,-60 180,-10', 'M70,60 Q120,30 150,80 Q170,120 130,140', 'M-60,-150 Q-30,-120 -60,-90'])
    s += `<path d="${d}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/>`;
  return s;
}

// ---------- Hueso y articulación ----------
function bone(dir) { // dir -1 izquierda, 1 derecha; extremo articular en x=0
  const k = dir;
  return `<path d="M${k * 420},-30 L${k * 80},-34 Q${k * 20},-80 ${k * 10},-20 Q${k * 0},0 ${k * 10},20 Q${k * 20},80 ${k * 80},34 L${k * 420},30Z" fill="#FBF4E6" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${k * 120},-14 L${k * 380},-12" stroke="#DCCFB8" stroke-width="8" stroke-linecap="round"/>`;
}

// ---------- Guion: tiempos medidos en el audio ----------
const STAGE = [ // [t, x, y, escala]
  [0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [8.3, 540, 1180, 2.3], [8.9, 540, 1270, 1.9], [14.9, 540, 1270, 1.9],
  [15.8, 190, 1610, .9], [34.6, 190, 1610, .9], [35.3, 540, 1270, 1.9], [41.2, 540, 1270, 1.9], [42.0, 190, 1610, .9],
  [54.0, 190, 1610, .9], [54.6, 540, 1330, 1.7], [57.4, 540, 1330, 1.7], [58.1, 540, 1270, 1.9], [62.9, 540, 1270, 1.9],
  [64.9, 190, 1610, .9], [77.6, 190, 1610, .9], [78.2, 540, 1260, 2.0], [84.1, 540, 1260, 2.0], [85.1, 540, -700, 2.0]];
function stage(t) {
  for (let i = 0; i < STAGE.length - 1; i++) { const [a, ...p] = STAGE[i], [b, ...q] = STAGE[i + 1];
    if (t <= b) { const k = eio(lin(t, a, b)); return p.map((v, j) => mix(v, q[j], k)); } }
  return STAGE[STAGE.length - 1].slice(1);
}
const MOOD = [
  [0, 5.0, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
  [5.0, 6.4, { eye: 'up', arms: 'chin' }],
  [6.4, 8.6, { eye: 'big', arms: 'up', emoteT: 'sparkles' }],
  [8.6, 13.0, { eye: 'up', arms: 'chin', emoteT: 'question' }],
  [13.0, 14.94, { eye: 'open', brow: 'raised', arms: 'shrug' }],
  [14.94, 16.0, { eye: 'half', arms: 'hips', emoteT: 'cross' }],
  [16.0, 20.5, { eye: 'open', arms: 'wave' }],
  [20.5, 26.1, { eye: 'open', brow: 'skeptic', arms: 'hips' }],
  [26.1, 32.9, { eye: 'open', arms: 'wave' }],
  [32.9, 35.3, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }],
  [35.3, 39.3, { eye: 'up', arms: 'chin', emoteT: 'question' }],
  [39.3, 41.22, { eye: 'open', brow: 'raised', arms: 'shrug' }],
  [41.22, 42.3, { eye: 'half', arms: 'hips', emoteT: 'cross' }],
  [42.3, 51.1, { eye: 'open', arms: 'wave' }],
  [51.1, 54.3, { eye: 'happy', arms: 'up' }],
  [54.3, 57.4, { look: 'doctor', fur: 'orange', eye: 'open', brow: 'raised', arms: 'wave' }],
  [57.4, 59.1, { eye: 'up', arms: 'chin', emoteT: 'question' }],
  [59.1, 61.2, { eye: 'open', brow: 'sad', emoteT: 'sweat' }],
  [61.2, 62.96, { eye: 'open', brow: 'raised', arms: 'shrug' }],
  [62.96, 64.04, { eye: 'up', arms: 'chin', emoteT: 'dots' }],
  [64.04, 65.1, { eye: 'open', brow: 'skeptic', arms: 'shrug', emoteT: 'half' }],
  [65.1, 73.5, { eye: 'open', arms: 'wave' }],
  [73.5, 77.6, { eye: 'half', arms: 'hips', mouthT: 'smirk' }],
  [77.6, 83.6, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
  [83.6, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]];

function gato(t) {
  const f = Math.round(t * FPS), amp = (window.AMP[f] || 0);
  const m = { ...(MOOD.find(([a, b]) => t >= a && t < b) || MOOD[0])[2] };
  const o = { look: 'astro', steth: t >= 8.6 && t < 77.6, filter: boil(t), ...m };
  if (amp > .14) o.mouthT = amp > .62 ? 'open' : amp > .36 ? 'o' : 'w';       // boca sincronizada con la voz
  if (['open', 'big', 'up'].includes(o.eye) && (t % 3.7) < .11) o.eye = 'closed';   // parpadeo
  let [x, y, s] = stage(t);
  y += Math.sin(t * 2.1) * 9 * s;                                                    // flota en gravedad cero
  if (t > 59.1 && t < 61.2) x += Math.sin(t * 70) * 4 * s;                            // tiembla de frío
  const tilt = Math.sin(t * 1.3) * 2.5 + (o.tilt || 0);
  let out = G(x, y, s, cat(o), tilt);
  // nube "puf" al cambiar de traje
  for (const tp of [54.3, 57.4]) { const k = lin(t, tp - .15, tp + .45);
    if (k > 0 && k < 1) { let c = ''; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; c += `<circle cx="${Math.cos(a) * 90 * eo(k)}" cy="${Math.sin(a) * 90 * eo(k) - 60}" r="${70 * (1 - k) + 10}" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/>`; }
      out += G(x, y, s, c, 0, 1 - k * k); } }
  return out;
}

function draw(t) {
  let s = defs() + fondo(t);
  // temblor de pantalla en cada sello
  let sx = 0, sy = 0;
  for (const ts of [14.94, 41.22, 64.04]) { const k = lin(t, ts + .12, ts + .45); if (t > ts + .12 && k < 1) { sx += Math.sin(t * 95) * 12 * (1 - k); sy += Math.cos(t * 83) * 9 * (1 - k); } }
  let L = '';
  const B = boil(t);

  // nieve en el mito 3
  const snow = Math.min(lin(t, 58.3, 59.3), 1 - lin(t, 77.0, 78.0));
  if (snow > 0) { const r = rnd(5); let fl = '';
    for (let i = 0; i < 46; i++) { const x0 = r() * W, sp = 60 + r() * 90, sz = 8 + r() * 16, ph = r() * H;
      const y = (ph + t * sp) % (H + 60) - 30, x = x0 + Math.sin(t * 1.5 + i) * 25; fl += G(x, y, 1, flake(sz), t * 40 + i * 20); }
    L += `<g opacity="${snow.toFixed(2)}">${fl}</g><rect width="${W}" height="${H}" fill="#9CC8E6" opacity="${(snow * .08).toFixed(3)}"/>`; }

  // ---- Intro ----
  L += G(540, 560, pop(t, 1.3, 6.3), `<g transform="rotate(-2)">${big('EL GATO', 0, -20, 96, '#FBF4E6', 13)}${big('ESPACIAL', 0, 82, 96, '#F2C14E', 13)}</g>`);
  L += G(540, 330, pop(t, 6.4, 8.7), big('¿VERDAD', 0, 0, 132, '#FBF4E6', 14), -2);
  L += G(540, 470, pop(t, 6.6, 8.7), big('O MENTIRA?', 0, 0, 132, '#F2C14E', 14), 2);

  // ---- Tarjetas de cada mito ----
  for (const [a, e, b, n, l1, l2] of [[8.62, 15.8, 34.9, 1, 'Solo usamos el 10%', 'del cerebro'], [35.32, 42.0, 57.5, 2, 'Tronarse los dedos', 'da artritis'], [58.08, 64.9, 77.7, 3, 'Salir con frío', 'te enferma']]) {
    const k = eio(lin(t, e - .8, e)), sc = pop(t, a, b) * mix(1, .74, k);
    L += G(540, mix(410, 250, k), sc, card(`MITO #${n}`, l1, l2), mix(-1.5, 0, k));
  }
  // ---- ¿Verdad o mentira? botones ----
  for (const [a, b] of [[13.0, 14.94], [39.3, 41.22], [61.2, 62.96]]) {
    const p1 = pop(t, a, b, .3, .15), p2 = pop(t, a + .35, b, .3, .15);
    L += G(195, 790, p1 * (1 + .06 * Math.sin(t * 12)), badge('si', 80) + hand('VERDAD', 0, 140, 46, '#FBF4E6'));
    L += G(885, 790, p2 * (1 + .06 * Math.sin(t * 12 + 3)), badge('no', 80) + hand('MENTIRA', 0, 140, 46, '#FBF4E6'));
  }
  // ---- Sellos ----
  const stampAt = (ts, te, txt, col) => { if (t < ts || t > te) return '';
    const k = lin(t, ts, ts + .22), sc = mix(2.6, 1, eo(k)) * pop(t, ts, te, .01, .3);
    return G(540, 740, sc, stamp(txt, col), -8, cl(k * 3)); };
  L += stampAt(14.94, 16.3, '¡MENTIRA!', '#D9645A') + stampAt(41.22, 42.6, '¡MENTIRA!', '#D9645A') + stampAt(64.04, 65.4, '¡A MEDIAS!', '#E0A93A');

  // ---- MITO 1: cerebro ----
  if (t > 15.9 && t < 35.2) {
    const pin = pop(t, 16.0, 35.0, .45, .35);
    const kb = eio(lin(t, 26.0, 26.8)) * (1 - eio(lin(t, 32.6, 33.3)));         // se hace chico para dejar sitio a las barras
    const bx = 540, by = mix(900, 690, kb), bs = mix(1.05, .62, kb) * pin;
    const lit = ZONES.map((_, i) => {
      if (t < 20.3) { const ph = (t * 1.6 + i * .5) % 3; return ph < 1 ? Math.sin(ph * Math.PI) : 0; }      // se encienden por turnos
      if (t < 25.9) return t > 24.2 ? .5 + .5 * Math.sin(t * 20 + i) : (i === 2 ? 1 : 0);                      // "solo 10%"... y luego ¡pum!
      if (t < 32.9) { const ph = (t * 1.6 + i * .5) % 3; return ph < 1 ? Math.sin(ph * Math.PI) : 0; }
      return lin(t, 32.9 + i * .12, 33.2 + i * .12);                                                        // todo brilla
    });
    const dark = t > 20.5 && t < 26.0 ? Math.min(lin(t, 20.5, 21.0), 1 - lin(t, 25.6, 26.0)) : 0;
    const zc = t > 24.2 && t < 25.9 ? ZCOL.map(() => '#D9645A') : t > 32.9 ? ZCOL.map(() => '#F2C14E') : ZCOL;
    let jig = 0; if (t > 22.9 && t < 23.6) jig = Math.sin(t * 80) * 12 * (1 - lin(t, 22.9, 23.6));
    L += `<g filter="url(#${B})">${G(bx + jig, by, bs, brain(t, lit, dark, zc))}</g>`;
    // "¿90% sin usar?"
    L += G(540, 1200, pop(t, 20.6, 26.0), big('¿90% SIN USAR?', 0, 0, 74, '#FBF4E6', 11));
    if (t > 24.4 && t < 26.0) { const k = eo(lin(t, 24.4, 24.8)); L += G(540, 1180, pop(t, 24.4, 26.0, .1), `<path d="M-330,20 L${-330 + 660 * k},-40" stroke="#D9645A" stroke-width="18" stroke-linecap="round"/>`); }
    L += G(700, 640, pop(t, 22.9, 24.6, .2, .2), burst('¡PUM!', 54), 10);
    // barras peso vs energía
    for (const [i, a, lab, val, col] of [[0, 26.9, 'PESO DEL CUERPO', 2, '#5FA8A0'], [1, 29.98, 'ENERGÍA QUE GASTA', 20, '#F2C14E']]) {
      const p = pop(t, a, 33.0, .35, .3); if (!p) continue;
      const g = eo(lin(t, a + .2, a + 1.3)), y = 1020 + i * 150, wmax = 640, w = wmax * val / 20 * g;
      L += G(540, y, p, `${hand(lab, -320, -24, 44, '#FBF4E6', 'start')}
        <rect x="-320" y="0" width="${wmax}" height="56" rx="28" fill="#3A4170" stroke="${INK}" stroke-width="6"/>
        <rect x="-320" y="0" width="${Math.max(56, w)}" height="56" rx="28" fill="${col}" stroke="${INK}" stroke-width="6"/>
        ${big(Math.round(val * g) + '%', 330, 48, 64, col, 9, 'end')}`);
    }
  }
  // ---- MITO 2: ¡crac! al tronarse los dedos ----
  for (const [tc, x, y, r] of [[37.6, 760, 1010, 12], [38.35, 330, 1060, -10]]) L += G(x, y, pop(t, tc, tc + .7, .15, .2) * .8, burst('¡CRAC!', 50), r);
  // articulación y burbuja
  if (t > 42.2 && t < 46.9) {
    const p = pop(t, 42.34, 46.7, .4, .3), d = 18 * eo(lin(t, 42.9, 43.5)), br = 46 * back(lin(t, 43.1, 43.7));
    L += hand('', 0, 0, 1);
    L += `<g filter="url(#${B})">${G(540, 920, p, `<ellipse rx="150" ry="120" fill="#9CC8E6" fill-opacity=".45" stroke="${INK}" stroke-width="6" stroke-dasharray="18 12"/>
      <g transform="translate(${-d},0)">${bone(-1)}</g><g transform="translate(${d},0)">${bone(1)}</g>
      ${br > 1 ? `<circle r="${br}" fill="#FBF4E6" fill-opacity=".9" stroke="${INK}" stroke-width="5"/><circle cx="${-br * .35}" cy="${-br * .35}" r="${br * .22}" fill="#fff"/>` : ''}`)}</g>`;
    L += G(540, 700, p, hand('ARTICULACIÓN', 0, 0, 58, '#FBF4E6'));
    L += G(720, 1150, pop(t, 44.0, 46.7), `${hand('burbuja de gas', 0, 0, 54, '#F2C14E')}<path d="M-120,-50 Q-170,-110 -150,-160" stroke="#F2C14E" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-172,-140 L-150,-170 L-128,-142" stroke="#F2C14E" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
    L += G(690, 830, pop(t, 43.3, 44.1, .15, .2) * .7, burst('¡CRAC!', 46), -8);
  }
  // las dos manos del médico
  if (t > 46.6 && t < 54.3) {
    const p = pop(t, 46.72, 54.15, .4, .3);
    const shake = t < 50.8 ? Math.sin(t * 30) * 3 : 0;
    L += `<g filter="url(#${B})">${G(330 + shake, 930, p * .9, paw())}${G(760, 930, p * .9, paw(), 0)}</g>`;
    L += G(330, 700, p, hand('LA TRONABA', 0, 0, 50, '#FBF4E6')) + G(760, 700, p, hand('NUNCA', 0, 0, 50, '#FBF4E6'));
    const yrs = Math.round(60 * eo(lin(t, 47.3, 50.8)));
    L += G(330, 1150, p, big(yrs + ' AÑOS', 0, 0, 64, '#F2C14E', 10));
    for (let i = 0; i < 5; i++) { const tc = 47.0 + i * .75; L += G(330 + (i % 2 ? 120 : -120), 820 + (i % 3) * 60, pop(t, tc, tc + .5, .12, .15) * .45, burst('crac', 40), i % 2 ? 10 : -10); }
    L += G(430, 800, pop(t, 51.6, 54.15), badge('si', 55)) + G(860, 800, pop(t, 51.8, 54.15), badge('si', 55));
    L += G(540, 1250, pop(t, 52.3, 54.15), big('SIN ARTRITIS', 0, 0, 80, '#7CC26A', 11));
    L += G(540, 1320, pop(t, 52.6, 54.15), hand('Donald Unger · Premio Ig Nobel 2009', 0, 0, 30, '#CFD3EA'));
  }
  // consejo del doctor
  L += G(540, 680, pop(t, 54.5, 57.6), `<rect x="-420" y="-110" width="840" height="220" rx="36" fill="#E9914F" stroke="${INK}" stroke-width="7"/>${hand('¿TE DUELE O SE HINCHA?', 0, -22, 54, '#FBF4E6')}${big('VE AL MÉDICO', 0, 68, 76, '#FBF4E6', 10)}`, -1.5);

  // ---- MITO 3: frío y virus ----
  L += G(850, 960, pop(t, 59.4, 61.1, .2, .2), big('¡BRRR!', 0, 0, 72, '#DDEFFF', 11), 8);
  if (t > 65.0 && t < 68.2) {
    const vs = [[340, 900, 70, 65.12], [560, 830, 85, 65.4], [770, 930, 65, 65.7]];
    let v = ''; for (const [x, y, r, a] of vs) v += G(x, y + Math.sin(t * 3 + x) * 10, pop(t, a, 68.05), virus(r, t), Math.sin(t * 2 + x) * 8);
    L += `<g filter="url(#${B})">${v}</g>`;
    L += G(540, 680, pop(t, 65.3, 68.05), big('LOS VIRUS', 0, 0, 84, '#7CC26A', 11));
    L += G(470, 1170, pop(t, 66.4, 68.05), `<g filter="url(#${B})">${flake(70, '#DDEFFF')}</g>`) + G(560, 1130, pop(t, 66.6, 68.05), badge('no', 42));
    L += G(540, 1290, pop(t, 66.6, 68.05), hand('no el frío', 0, 0, 52, '#DDEFFF'));
  }
  if (t > 68.0 && t < 73.6) {
    const p = pop(t, 68.18, 73.45, .4, .3);
    const heads = [[-180, 90, '#E9914F'], [-60, 70, '#8FA3B8'], [60, 90, '#B79CE0'], [180, 70, '#D9B98A']];
    // el virus salta de cabeza en cabeza
    const hk = cl((t - 71.5) / .45, 0, 4), hi = Math.min(3, Math.floor(hk)), hf = hk - Math.floor(hk);
    let house = `<path d="M-300,-60 L0,-300 L300,-60Z" fill="#C96F6A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
      <rect x="-260" y="-70" width="520" height="330" rx="16" fill="#FBF4E6" stroke="${INK}" stroke-width="8"/>
      <rect x="-230" y="-40" width="460" height="270" rx="12" fill="#F7E7C0" stroke="${INK}" stroke-width="5"/>`;
    heads.forEach(([x, y, c], i) => { const sick = t > 71.5 ? cl(hk - i) : 0; house += G(x, y + Math.sin(t * 4 + i) * 4, 1, headMini(c, sick, 52)); });
    if (t > 71.5 && hk < 4) { const [x0, y0] = heads[hi], [x1, y1] = heads[Math.min(3, hi + 1)];
      const vx = mix(x0, x1, hf), vy = mix(y0, y1, hf) - 70 - Math.sin(hf * Math.PI) * 70; house += G(vx, vy, 1, virus(24, t, false)); }
    L += `<g filter="url(#${B})">${G(540, 900, p, house)}</g>`;
    L += G(540, 1250, pop(t, 68.6, 73.45), big('ENCERRADOS', 0, 0, 78, '#FBF4E6', 11));
    L += G(540, 1340, pop(t, 71.5, 73.45), big('Y JUNTITOS', 0, 0, 78, '#F2C14E', 11));
  }
  if (t > 73.4 && t < 77.8) {
    const p = pop(t, 73.58, 77.6, .35, .3);
    L += `<g filter="url(#${B})">${G(250, 900, p, flake(95, '#DDEFFF'))}${G(560, 900, pop(t, 75.64, 77.6), virus(80, t))}</g>`;
    L += G(250, 1080, p, hand('frío', 0, 0, 56, '#DDEFFF'));
    L += G(405, 910, pop(t, 75.5, 77.6), big('+', 0, 30, 110, '#FBF4E6', 10)) + G(560, 1080, pop(t, 75.64, 77.6), hand('virus', 0, 0, 56, '#7CC26A'));
    L += G(820, 900, pop(t, 76.3, 77.6, .25), burst('¡ACHÚ!', 46, '#E9914F'), 8);
    L += G(540, 1230, pop(t, 74.0, 77.6), hand('el frío le echa la mano al virus', 0, 0, 50, '#FBF4E6'));
  }
  // ---- Cierre ----
  L += G(540, 330, pop(t, 78.12, 85.2), big('¿CUÁNTAS', 0, 0, 120, '#FBF4E6', 14), -2);
  L += G(540, 460, pop(t, 78.4, 85.2), big('ACERTASTE?', 0, 0, 120, '#F2C14E', 14), 2);
  L += G(540, 660, pop(t, 79.36, 84.0), card('COMÉNTALO ABAJO', '¿Qué mito quieres', 'para la próxima misión?', 900, 250, '#5FA8A0'), -1);
  L += G(540, 760, pop(t, 83.62, 85.2, .25), burst('¡MIAU Y FUERA!', 72, '#E9914F'), -4);
  // estela de cohete al salir volando
  if (t > 84.1) { const [x, y] = stage(t); let tr = ''; for (let i = 0; i < 8; i++) tr += G(x + Math.sin(i * 2.3) * 40, y + 260 + i * 70, 1 - i / 9, sparkle(0, 0, 22 - i * 2, i % 2 ? '#F2C14E' : '#FBF4E6')); L += tr; }

  L = `<g transform="translate(${sx.toFixed(1)},${sy.toFixed(1)})">${L.replace('', '')}${gato(t)}</g>`;
  // el gato va al frente del contenido salvo en los diagramas (ya va al final)
  return s + L;
}
window.draw = draw;
