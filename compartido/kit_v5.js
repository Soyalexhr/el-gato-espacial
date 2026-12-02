// Kit v5 (mejoras de contenido): se activa con EP.v5 = true. Los episodios anteriores no cambian.
// 1. Boca por vocales: con EP.v5 la boca del gato forma a/e/i/o/u y cierra en m/b/p, usando los tiempos de subs.json.
// 2. Compañero: COMETA, el gato gris azulado que pregunta y se cree los mitos. EP.companero = { stage, look, mood, habla, mira }.
//    companeroVivo(t, EP) lo dibuja; mientras habla (EP.companero.habla = [[a, b], ...]) el gato naranja cierra la boca.
//    globoDialogo(t, a, b, 'texto', x, y, px, py) = globo de cómic con cola que apunta a (px, py).
// 3. Participación: comentaTuRespuesta(t, a, b) = «¡COMENTA TU RESPUESTA!» con cuenta 3-2-1; ticsCuenta(a, b) para el sonido.
// 4. Reacciones exageradas: REACCION.sorpresa|mente|risa|asco|susto|duda|orgullo|amor (gestos para EP.reacciones)
//    + efectoReaccion(t, t0, tipo, x, y) (onomatopeya y partículas) + EP.sacudidas = [[t, dur]] (el gato tiembla).
// 5. Credibilidad y series: fuente(t, a, b, 'NASA') y etiquetaMision(t, a, b, 'MISIÓN: ESPACIO', 17, color).

// ---------- 1. Boca por vocales ----------
function _palabraEn(t) {
  const S = window.SUBS || []; let cur = null; for (const it of S) if (t >= it[0] && t < it[1]) cur = it; if (!cur) return null;
  const [a, b, txt] = cur, words = txt.split(' '), L = words.map(w => w.length + 1), tot = L.reduce((p, q) => p + q, 0); let acc = 0;
  for (let i = 0; i < words.length; i++) { const w0 = a + (b - a) * acc / tot, w1 = a + (b - a) * (acc + L[i]) / tot; if (t >= w0 && t < w1) return { w: words[i], k: (t - w0) / (w1 - w0) }; acc += L[i]; }
  return null;
}
function bocaVocal(t, amp) {
  const base = amp > .62 ? 'open' : amp > .36 ? 'o' : 'w', p = _palabraEn(t); if (!p) return base;
  const w = _norm(p.w); if (!w) return base; const i = Math.min(w.length - 1, Math.floor(p.k * w.length)), c = w[i];
  if ('mbp'.includes(c) && amp < .55) return 'mm';
  let v = null; for (let d = 0; d < w.length && !v; d++) for (const j of [i + d, i - d]) if (j >= 0 && j < w.length && 'aeiou'.includes(w[j])) { v = w[j]; break; }
  if (!v) return base;
  return { a: amp > .3 ? 'open' : 'e', e: 'e', i: 'i', o: amp > .55 ? 'open' : 'o', u: 'u' }[v];
}

// ---------- 2. Compañero: Cometa ----------
const COMPANERO = { nombre: 'COMETA', fur: 'bluegrey', color: '#7F96B0' };
function companeroVivo(t, E) {
  const C = E.companero; if (!C) return '';
  const st = C._sv || (C._sv = _stageVivo(C.stage)); let [x, y, s] = st(t);
  const o = { look: C.look ? C.look(t) : 'astro', fur: COMPANERO.fur, filter: boil(t + .05), ...(C.mood ? moodAt(C.mood, t) : { eye: 'open' }) };
  const habla = (C.habla || []).some(([a, b]) => t >= a && t < b), f = Math.round(t * 30), amp = window.AMP[f] || 0;
  if (habla) { const a2 = amp > .05 ? amp : .3 + .3 * Math.sin(t * 23) * Math.sin(t * 7.1); if (a2 > .14) o.mouthT = E.v5 ? bocaVocal(t, a2) : a2 > .62 ? 'open' : a2 > .36 ? 'o' : 'w'; }
  const kb = Math.floor((t + 1.7) / 4.3), local = t + 1.7 - kb * 4.3 - (kb * 3571 % 100) / 100 * 2.6; if (['open', 'big', 'up'].includes(o.eye) && local > 0 && local < .12) o.eye = 'closed';
  const [x0, y0] = st(t - 1 / 30), vx = (x - x0) * 30, resp = Math.sin(t * 2.2 + 1);
  y += Math.sin(t * 1.9 + 1) * 7 * s; const dir = C.mira === 'izq' ? -1 : 1, rot = cl(vx / 45, -12, 12) + Math.sin(t * 1.1 + 2) * 2.5;
  let out = `<g transform="translate(${_f(x)},${_f(y)}) rotate(${_f(rot)}) scale(${_f(s * dir)},${_f(s * (1 + .012 * resp))})">${cat(o)}</g>`;
  if (C.nombreHasta && t < C.nombreHasta) out += G(x, y + 150 * s, popVivo(t, C.nombreDesde || 0, C.nombreHasta), `<rect x="-120" y="-34" width="240" height="68" rx="34" fill="${COMPANERO.color}" stroke="${INK}" stroke-width="6"/>` + big(COMPANERO.nombre, 0, 16, 44, '#FBF4E6', 0));
  return out;
}
function globoDialogo(t, a, b, txt, x, y, px, py, col = '#FBF8F0', tam = 56) {
  if (t < a || t > b) return ''; const k = popVivo(t, a, b);
  const pal = txt.split(' '), lineas = []; let l = ''; for (const w of pal) { if ((l + ' ' + w).trim().length > 15 && l) { lineas.push(l); l = w; } else l = (l + ' ' + w).trim(); } if (l) lineas.push(l);
  const w = Math.max(...lineas.map(q => q.length)) * tam * .58 + 70, h = lineas.length * tam * 1.15 + 50, cx = cl(x, w / 2 + 30, W - w / 2 - 30);
  const ang = Math.atan2(py - y, px - cx), bx = cx + Math.cos(ang) * Math.min(w / 2 - 30, Math.abs(Math.cos(ang)) * w), by = y + Math.sin(ang) * (h / 2 - 6), nx = -Math.sin(ang) * 26, ny = Math.cos(ang) * 26;
  const cola = `<path d="M${_f(bx + nx)},${_f(by + ny)} L${_f(px + (cx - px) * .25)},${_f(py + (y - py) * .25)} L${_f(bx - nx)},${_f(by - ny)}Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const caja = `<rect x="${_f(cx - w / 2)}" y="${_f(y - h / 2)}" width="${_f(w)}" height="${_f(h)}" rx="${_f(Math.min(46, h / 2))}" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
  const tapa = `<path d="M${_f(bx + nx * .8)},${_f(by + ny * .8)} L${_f(bx - nx * .8)},${_f(by - ny * .8)}" stroke="${col}" stroke-width="10"/>`;
  const texto = lineas.map((q, i) => hand(q, cx, y - h / 2 + 25 + tam * .95 + i * tam * 1.15, tam, INK)).join('');
  return `<g transform="translate(${_f(px)},${_f(py)}) scale(${_f(k)}) translate(${_f(-px)},${_f(-py)})">${cola}${caja}${tapa}${texto}</g>`;
}

// ---------- 3. Participación ----------
function comentaTuRespuesta(t, a, b, y = 760) {
  if (t < a || t > b) return ''; const k = popVivo(t, a, b), q = cl((t - a) / Math.max(.3, b - a - .15)), n = Math.max(1, 3 - Math.floor(q * 3)), lat = 1 + .12 * Math.max(0, 1 - ((t - a) % ((b - a - .15) / 3)) * 5);
  const icono = `<path d="M-40,-30 Q-40,-56 -14,-56 L40,-56 Q66,-56 66,-30 L66,4 Q66,30 40,30 L0,30 L-26,52 L-20,30 Q-40,28 -40,4Z" fill="#7FD4F5" stroke="${INK}" stroke-width="6"/>` + [-10, 12, 34].map(x => `<circle cx="${x}" cy="-12" r="7" fill="${INK}"/>`).join('');
  return G(540, y, k, `<rect x="-470" y="-110" width="940" height="220" rx="50" fill="#1E2242" fill-opacity=".9" stroke="${INK}" stroke-width="7"/>` + G(-350, 0, 1.3, icono, -6)
    + big('¡COMENTA TU', 40, -22, 66, '#FBF4E6', 10) + big('RESPUESTA!', 40, 52, 66, '#F2C14E', 10) + G(360, 0, lat, `<circle r="70" fill="#D9645A" stroke="${INK}" stroke-width="7"/>` + big(String(n), 0, 30, 86, '#FBF4E6', 0)));
}
const ticsCuenta = (a, b, vol = .5) => [0, 1, 2].map(i => [a + i * (b - a - .15) / 3, 'tic', vol]);

// ---------- 4. Reacciones exageradas ----------
const REACCION = {
  sorpresa: { eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' }, mente: { eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' },
  risa: { eye: 'happy', mouthT: 'open', arms: 'hips' }, asco: { eye: 'half', mouthT: 'wavy', brow: 'angry', arms: 'shrug' },
  susto: { eye: 'big', mouthT: 'wavy', brow: 'sad', arms: 'up', emoteT: 'sweat' }, duda: { eye: 'up', mouthT: 'flat', brow: 'skeptic', arms: 'chin', emoteT: 'question' },
  orgullo: { eye: 'closed', mouthT: 'smirk', arms: 'hips', emoteT: 'sparkles' }, amor: { eye: 'happy', mouthT: 'w', arms: 'down', emoteT: 'hearts' },
};
function efectoReaccion(t, t0, tipo, x = 540, y = 700, dur = 1.4) {
  if (t < t0 || t > t0 + dur) return ''; const k = (t - t0) / dur;
  switch (tipo) {
    case 'sorpresa': return ondaExpansiva(t, t0, x, y + 200, '#F2C14E', .9) + onomatopeya(t, t0, '¡¿QUÉ?!', x, y - 120, '#F2C14E', dur);
    case 'mente': return `<g opacity="${_f(1 - k)}">${rayosFondo(t, x, y + 150, '#F2C14E', 16, .28)}</g>` + onomatopeya(t, t0, '¡BOOM!', x, y - 140, '#F29B3A', dur) + polvoMagico(t, x, y + 100, 260);
    case 'risa': return [0, 1, 2].map(i => { const q = cl((t - t0 - i * .25) / (dur - .5)); return q <= 0 ? '' : G(x + (i - 1) * 230, y - 60 - q * 160, popVivo(t, t0 + i * .25, t0 + dur), big('JA', 0, 0, 90, '#F2C14E', 12), (i - 1) * 14, 1 - q * .6); }).join('');
    case 'asco': return [0, 1, 2].map(i => `<path d="M${x - 160 + i * 160},${_f(y + 40 - k * 120)} q20,-30 0,-60 q-20,-30 0,-60" stroke="#8EC86A" stroke-width="12" fill="none" stroke-linecap="round" opacity="${_f(1 - k)}"/>`).join('') + onomatopeya(t, t0, '¡GUÁCALA!', x, y - 140, '#8EC86A', dur, 96);
    case 'susto': return [0, 1, 2, 3].map(i => { const a = -2.6 + i * .5; return `<path d="M${_f(x + Math.cos(a) * 260)},${_f(y + 160 + Math.sin(a) * 260)} l${_f(Math.cos(a) * 70)},${_f(Math.sin(a) * 70)}" stroke="#FBF4E6" stroke-width="10" stroke-linecap="round" opacity="${_f(1 - k)}"/>`; }).join('') + onomatopeya(t, t0, '¡AAAH!', x, y - 140, '#9EC9F0', dur);
    case 'duda': return onomatopeya(t, t0, '¿EH?', x + 200, y - 80, '#7FD4F5', dur, 90);
    case 'orgullo': return polvoMagico(t, x, y + 150, 240, '#F2C14E');
    case 'amor': return corazonesFlotan(t, x, y + 250, 7);
  }
  return '';
}

// ---------- 5. Credibilidad y series ----------
function fuente(t, a, b, txt, y = 300) {
  if (t < a || t > b) return ''; const s = 'Fuente: ' + txt, z = Math.max(40, Math.min(46, Math.floor(900 / (s.length * .56)))), w = Math.min(1040, s.length * z * .56 + 80);
  return G(540, y, popVivo(t, a, b), `<rect x="${_f(-w / 2)}" y="-40" width="${_f(w)}" height="80" rx="40" fill="#1E2242" fill-opacity=".88" stroke="#FBF4E6" stroke-width="3"/>` + hand(s, 0, z * .34, z, '#FBF4E6'));
}
const etiquetaMision = (t, a, b, serie, n, col) => etiquetaSerie(t, a, b, `${serie} #${n}`, col);
