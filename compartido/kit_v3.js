// Kit v3 (desde el ep16): más movimiento y fluidez, gato con más personalidad, subtítulos karaoke con palabras clave,
// bloques que entran completos (nunca un recuadro vacío), textos grandes con fondo, cierre corto que enlaza con el inicio.
// Se carga después de episodio.js. Los episodios 4–15 no lo usan y se ven igual que antes.

// ---------- Curvas ----------
const eob = (x, s = 1.25) => { x = cl(x); const c3 = s + 1; return 1 + c3 * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); }; // llega pasándose un poco
const _pulsoV = (dt, sube = .1, baja = 4.5) => dt < 0 ? 0 : dt < sube ? dt / sube : Math.exp(-(dt - sube) * baja);
// popVivo: entra con rebote elástico y sale encogiéndose
function popVivo(t, a, b, din = .45, dout = .22) {
  if (t < a || t > b) return 0; const k = lin(t, a, a + din), ent = k >= 1 ? 1 : 1 - Math.exp(-6 * k) * Math.cos(7.5 * k); // resorte amortiguado
  return Math.max(0, Math.min(ent, 1 - eio(lin(t, b - dout, b))));
}

// ---------- Gato vivo: rebote al llegar, se estira al moverse, se inclina hacia donde va, respira y reacciona ----------
function _stageVivo(K) {
  return t => { for (let i = 0; i < K.length - 1; i++) { const [a, ...p] = K[i], [b, ...q] = K[i + 1];
    if (t <= b) { const k = eob(lin(t, a, b), 1.1); return p.map((v, j) => mix(v, q[j], k)); } } return K[K.length - 1].slice(1); };
}
// E.reacciones = [[t, duración, 'primerPlano'|'centro'|..., { eye, mouthT, emoteT, ... }], ...] → el gato salta a esa pose y vuelve
function gatoVivo(t, E) {
  const f = Math.round(t * 30), amp = (window.AMP[f] || 0);
  const o = { look: E.look ? E.look(t) : 'astro', fur: E.fur || 'orange', steth: E.steth ? E.steth(t) : false, filter: boil(t), ...moodAt(E.mood, t) };
  const st = E._sv || (E._sv = _stageVivo(E.stage));
  const pos = tt => { let p = st(tt); for (const [r0, d, pose, mood] of (E.reacciones || [])) { const k = Math.min(eob(lin(tt, r0, r0 + .35), 1.4), 1 - eio(lin(tt, r0 + d - .3, r0 + d)));
      if (tt > r0 && tt < r0 + d) p = p.map((v, j) => mix(v, POS[pose][j], cl(k, 0, 1.2))); } return p; };
  let [x, y, s] = pos(t);
  for (const [r0, d, , mood] of (E.reacciones || [])) if (t > r0 + .1 && t < r0 + d - .15 && mood) Object.assign(o, mood);
  const callado = E.companero && (E.companero.habla || []).some(([a, b]) => t >= a && t < b); // kit v5: mientras habla el compañero, el gato no mueve la boca
  if (amp > .14 && !callado) o.mouthT = (E.v5 && typeof bocaVocal === 'function') ? bocaVocal(t, amp) : amp > .62 ? 'open' : amp > .36 ? 'o' : 'w';
  // parpadeo irregular, cejas en preguntas, saltito en los picos de voz
  const kb = Math.floor(t / 3.9), ph = (kb * 7919 % 100) / 100 * 2.4, local = t - kb * 3.9 - ph;
  if (['open', 'big', 'up'].includes(o.eye) && local > 0 && local < .12) o.eye = 'closed';
  const sub = subActual(t); if (sub && sub.includes('?') && !o.brow) o.brow = 'raised';
  const pico = Math.max(0, ((window.AMP[f] || 0) + (window.AMP[f - 1] || 0)) / 2 - .74);
  // velocidad para estirarse e inclinarse
  const [x0, y0] = pos(t - 1 / 30), vx = (x - x0) * 30, vy = (y - y0) * 30, v = Math.hypot(vx, vy);
  const est = cl(v / 2600, 0, .16), resp = Math.sin(t * 2.4);
  const sx = (1 - est * .6) * (1 - .008 * resp), sy = (1 + est) * (1 + .012 * resp);
  y += Math.sin(t * 2.1) * 8 * s - pico * 110 * s;
  for (const [s0, d, f2 = 1] of (E.sacudidas || [])) if (t > s0 && t < s0 + d) x += Math.sin(t * 95) * 16 * f2 * (1 - (t - s0) / d); // kit v5: sacudida (susto, golpe)
  window._gatoS = s;
  const rot = cl(vx / 45, -12, 12) + Math.sin(t * 1.3) * 2.5 + (o.tilt || 0);
  let out = `<g class="gato" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${(s * sx).toFixed(4)},${(s * sy).toFixed(4)})">${cat(o)}</g>`;
  for (const tp of (E.poofs || [])) out += poofAt(t, tp, x, y, s);
  if (E.flyOut && t > E.flyOut) for (let i = 0; i < 8; i++) out += G(x + Math.sin(i * 2.3) * 40, y + 260 + i * 70, 1 - i / 9, sparkle(0, 0, 22 - i * 2, i % 2 ? '#F2C14E' : '#FBF4E6'));
  return out;
}

// ---------- Subtítulos karaoke: la palabra que se dice se ilumina; las palabras clave (EP.claves) van en color ----------
const _norm = w => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]/g, '');
function subtitulosKaraoke(t, y) {
  const S = window.SUBS || []; let cur = null; for (const it of S) if (t >= it[0] && t < it[1] + .25) cur = it; if (!cur) return '';
  if (y == null) y = mix(1230, 1500, cl(((window._gatoS || 1) - 1.2) / .4));
  const [a, b, txt] = cur, words = txt.split(' '), claves = new Set(((window.EP && window.EP.claves) || []).map(_norm));
  // tiempo de cada palabra, proporcional a sus letras
  const L = words.map(w => w.length + 1), tot = L.reduce((p, q) => p + q, 0); let acc = 0; const t0s = L.map(l => { const v = a + (b - a) * acc / tot; acc += l; return v; });
  let act = -1; t0s.forEach((v, i) => { if (t >= v) act = i; });
  let lines = [words.map((w, i) => i)];
  if (txt.length > 20) { let best = 1, bd = 1e9; for (let i = 1; i < words.length; i++) { const d = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length); if (d < bd) { bd = d; best = i; } }
    lines = [words.map((w, i) => i).slice(0, best), words.map((w, i) => i).slice(best)]; }
  const Lmax = Math.max(...lines.map(l => l.map(i => words[i]).join(' ').length)), z = Math.min(72, Math.floor(940 / (Lmax * .64))), h = z * 1.2;
  const k = lin(t, a, a + .2), sc = .86 + .14 * eob(k, 1.6), wd = Lmax * z * .64 + 76, top = -z * .95 - (lines.length - 1) * h;
  let s = `<rect x="${-wd / 2}" y="${top}" width="${wd}" height="${z * 1.45 + (lines.length - 1) * h}" rx="${z * .5}" fill="#1E2242" fill-opacity=".78"/>`;
  lines.forEach((ln, li) => { const yy = z * .1 - (lines.length - 1 - li) * h;
    s += `<text x="0" y="${yy}" text-anchor="middle" font-family="Archivo Black" font-size="${z}" stroke="${INK}" stroke-width="9" paint-order="stroke" stroke-linejoin="round">`
      + ln.map(i => { const w = words[i], col = i === act ? '#F2C14E' : claves.has(_norm(w)) ? '#7FD4F5' : '#FBF4E6'; return `<tspan fill="${col}">${w}</tspan>`; }).join(' ') + `</text>`; });
  return G(540, y + (1 - eo(k)) * 18, sc, s, 0, eo(lin(t, a, a + .12)));
}

// ---------- Cámara viva: deriva lenta continua + "golpe" de acercamiento al inicio de cada frase ----------
function camaraViva(t, K, inner, fuerza = 1) {
  let z = 1, cx = 540, cy = 960;
  if (K && K.length) { z = K[0][1]; cx = K[0][2]; cy = K[0][3];
    for (let i = 0; i < K.length - 1; i++) { const [a, z0, x0, y0] = K[i], [b, z1, x1, y1] = K[i + 1]; if (t >= a && t <= b) { const k = eio(lin(t, a, b)); z = mix(z0, z1, k); cx = mix(x0, x1, k); cy = mix(y0, y1, k); break; } if (t > b) { z = z1; cx = x1; cy = y1; } } }
  z += .012 * Math.sin(t * .35) * fuerza; cx += 9 * Math.sin(t * .23) * fuerza; cy += 7 * Math.sin(t * .31) * fuerza;
  const S = window.SUBS || []; let golpe = 0;
  S.forEach(([a, , txt], i) => { const prev = S[i - 1]; if (!prev || a - prev[1] > .18 || /[.?!…:]$/.test(prev[2])) golpe = Math.max(golpe, _pulsoV(t - a, .09, 5)); });
  z += .035 * golpe * fuerza;
  return `<g transform="translate(540,960) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)},${(-cy).toFixed(1)})">${inner}</g>`;
}

// ---------- Bloque: recuadro + contenido entran y salen JUNTOS, con rebote (nunca un recuadro vacío) ----------
// inner va en coordenadas de pantalla (por ejemplo G(540, 700, 1, planetaHD(...))).
function bloque(t, a, b, inner, y0 = 380, y1 = 1150, conPanel = true) {
  const k = popVivo(t, a, b, .5, .25); if (k <= 0) return '';
  const cy = (y0 + y1) / 2, op = cl(k * 1.6);
  return `<g transform="translate(540,${cy}) scale(${k.toFixed(4)}) translate(-540,${-cy})" opacity="${op.toFixed(3)}">`
    + (conPanel ? `<rect class="panel" x="60" y="${y0}" width="960" height="${y1 - y0}" rx="50" fill="#232848" fill-opacity=".88" stroke="${INK}" stroke-width="7"/>` : '') + inner + `</g>`;
}
// Flotar: balanceo suave continuo para que nada se quede quieto (envuelve una utilería centrada en 0,0)
const flotar = (t, inner, semilla = 1, amp = 1) => `<g transform="translate(0,${(Math.sin(t * 1.7 + semilla) * 9 * amp).toFixed(1)}) rotate(${(Math.sin(t * 1.1 + semilla * 2) * 2 * amp).toFixed(2)})">${inner}</g>`;
// Estallido de chispas cuando aparece algo importante (dura 0.6 s)
function estallido(t, t0, x, y, col = '#F2C14E', n = 10, r = 120) {
  const k = lin(t, t0, t0 + .6); if (k <= 0 || k >= 1) return ''; let s = '';
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + t0, d = r * eo(k); s += G(x + Math.cos(a) * d, y + Math.sin(a) * d, (1 - k) * 1.2, sparkle(0, 0, 20, i % 2 ? col : '#FBF4E6')); }
  return s + `<circle cx="${x}" cy="${y}" r="${(r * .9 * eo(k)).toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(10 * (1 - k)).toFixed(1)}" opacity="${(1 - k).toFixed(2)}"/>`;
}
// Texto grande con fondo (contraste siempre): mínimo 56 px; si no cabe, avisa para acortarlo
function etiquetaGrande(t, a, b, txt, y, size = 66, col = '#FBF4E6', fondoCol = '#1E2242') {
  let z = Math.min(size, Math.floor(900 / (txt.length * .66)));
  if (z < 56) { if (!window._avisos) window._avisos = new Set(); if (!window._avisos.has(txt)) { window._avisos.add(txt); console.warn('Texto demasiado largo, acórtalo:', txt); } z = 56; }
  const w = txt.length * z * .66 + 70;
  return G(540, y, popVivo(t, a, b), `<rect x="${-w / 2}" y="${-z * .95}" width="${w}" height="${z * 1.4}" rx="${z * .5}" fill="${fondoCol}" fill-opacity=".8" stroke="${INK}" stroke-width="6"/>${big(txt, 0, z * .1, z, col, 8)}`);
}
// Nota pequeña (aclaraciones): nunca menos de 44 px y siempre sobre fondo
function nota(t, a, b, txt, x, y, size = 46, col = '#FBF4E6') {
  const z = Math.max(44, size), w = txt.length * z * .55 + 40;
  return G(x, y, popVivo(t, a, b), `<rect x="${-w / 2}" y="${-z * .9}" width="${w}" height="${z * 1.3}" rx="${z * .45}" fill="#1E2242" fill-opacity=".75"/>${hand(txt, 0, z * .1, z, col)}`);
}
// Título con rebote y un leve bamboleo
const tituloVivo = (t, a, b, txt, y, size = 104, col = '#FBF4E6', rot = -2) => G(540, y, popVivo(t, a, b), big(txt, 0, 0, Math.min(size, _tam(txt, size)), col, Math.round(size / 8)), rot + Math.sin(t * 2.2) * 1.2);
// Número que cuenta hacia arriba (de → a) entre ta y tb; fmt da el texto
function contarNumero(t, ta, tb, de, a, fmt = v => Math.round(v).toLocaleString('es-MX')) { return fmt(mix(de, a, eo(lin(t, ta, tb)))); }
// Destello rápido de pantalla (para un dato sorprendente)
const destello = (t, t0, col = '#FBF4E6') => { const k = lin(t, t0, t0 + .3); return k > 0 && k < 1 ? `<rect width="1080" height="1920" fill="${col}" opacity="${(.4 * (1 - k)).toFixed(2)}"/>` : ''; };

// ---------- Cierre corto (≈3 s) y bucle: el último instante se funde con el primer cuadro ----------
function cierreCorto(t, t0, fin, l1 = '¿QUÉ OTRA MISIÓN?', l2 = '¡COMÉNTALA!', tMiau) {
  tMiau = tMiau ?? t0 + 1.4;
  return tituloVivo(t, t0, fin, l1, 340, 92) + tituloVivo(t, t0 + .2, fin, l2, 460, 96, '#F2C14E', 2) + G(540, 700, popVivo(t, tMiau, fin), burst('¡MIAU Y FUERA!', 72, '#E9914F'), -4);
}
const bucle = (t, fin, primerCuadro, dur = .4) => t > fin - dur ? `<g opacity="${eio(lin(t, fin - dur, fin)).toFixed(3)}">${primerCuadro}</g>` : '';

// ---------- Efectos de sonido automáticos a partir de los tiempos ----------
// sfxAuto({ barridos:[t...], pops:[t...], dings:[t...], brillos:[t...], tics:[t...], sellos:[t...] })
function sfxAuto(o) {
  const L = []; const add = (arr, n, v, dt = 0) => (arr || []).forEach(x => L.push([Math.max(0, x + dt), n, v]));
  add(o.barridos, 'whoosh', .5, -.35); add(o.pops, 'pop', .42); add(o.dings, 'ding', .45); add(o.brillos, 'brillo', .45); add(o.tics, 'tic', .5); add(o.sellos, 'sello', .6); add(o.boings, 'boing', .5);
  return L.sort((p, q) => p[0] - q[0]);
}
