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

