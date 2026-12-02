// Episodio 2 · Misión: dentro del cuerpo — Qué pasa cuando te cortas. Se carga después de base.js.
const BODY = '#6E2433';

// ---------- Personajes del cuerpo ----------
function rbc(r = 26) { // glóbulo rojo
  return `<ellipse rx="${r}" ry="${r * .8}" fill="#D9574F" stroke="${INK}" stroke-width="4"/><ellipse rx="${r * .5}" ry="${r * .36}" fill="#B8433D"/>`;
}
function platelet(r = 22, face = true, seed = 0) {
  let p = ''; for (let i = 0; i <= 8; i++) { const a = i / 8 * 6.283, k = 1 + .18 * Math.sin(a * 3 + seed);
    p += `${i ? 'L' : 'M'}${(Math.cos(a) * r * 1.25 * k).toFixed(1)},${(Math.sin(a) * r * .85 * k).toFixed(1)}`; }
  return `<path d="${p}Z" fill="#F4C84A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
    (face ? `<circle cx="${-r * .32}" cy="${-r * .1}" r="${r * .13}" fill="${INK}"/><circle cx="${r * .32}" cy="${-r * .1}" r="${r * .13}" fill="${INK}"/><path d="M${-r * .2},${r * .22} Q0,${r * .4} ${r * .2},${r * .22}" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>` : '');
}
function wbc(r = 70, t = 0, mouthOpen = 0) { // glóbulo blanco guardián
  let p = ''; for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, k = 1 + .06 * Math.sin(a * 5 + t * 3);
    p += `${i ? 'L' : 'M'}${(Math.cos(a) * r * k).toFixed(1)},${(Math.sin(a) * r * k).toFixed(1)}`; }
  return `<path d="${p}Z" fill="#F6F0F5" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M${-r * .45},${r * .35} Q${-r * .2},${r * .1} 0,${r * .4} Q${r * .2},${r * .1} ${r * .45},${r * .38}" stroke="#B79CE0" stroke-width="${r * .18}" fill="none" stroke-linecap="round"/>
  <path d="M${-r * .45},${-r * .42} L${-r * .12},${-r * .3} M${r * .45},${-r * .42} L${r * .12},${-r * .3}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="${-r * .28}" cy="${-r * .12}" r="${r * .1}" fill="${INK}"/><circle cx="${r * .28}" cy="${-r * .12}" r="${r * .1}" fill="${INK}"/>
  <ellipse cx="0" cy="${r * .12}" rx="${r * .16}" ry="${r * (.04 + .14 * mouthOpen)}" fill="#8E3B46" stroke="${INK}" stroke-width="3"/>`;
}
function bacteria(r = 30, t = 0) {
  return `<path d="M${-r * 1.3},${-r * .2} q${-r * .5},${-r * .6 + Math.sin(t * 9) * 8} ${-r * .9},${-r * .2}" stroke="${INK}" stroke-width="3" fill="none"/>
  <rect x="${-r * 1.3}" y="${-r * .55}" width="${r * 2.6}" height="${r * 1.1}" rx="${r * .55}" fill="#8BC34A" stroke="${INK}" stroke-width="4"/>
  <circle cx="${r * .4}" cy="${-r * .1}" r="${r * .12}" fill="${INK}"/><circle cx="${r * .85}" cy="${-r * .1}" r="${r * .12}" fill="${INK}"/>
  <path d="M${r * .35},${r * .25} Q${r * .62},${r * .1} ${r * .9},${r * .25}" stroke="${INK}" stroke-width="3" fill="none"/>`;
}
function siren(n) {
  return `<path d="M-42,30 L-42,-8 Q-42,-50 0,-50 Q42,-50 42,-8 L42,30Z" fill="#D9645A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <rect x="-58" y="28" width="116" height="26" rx="8" fill="#B9B4C8" stroke="${INK}" stroke-width="6"/>
  <path d="M-30,-14 Q-28,-36 -8,-40" stroke="#FBF4E6" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
  ${big(String(n), 0, 20, 52, '#FBF4E6', 8)}`;
}
function rays(r, col = '#F2C14E', t = 0) { let s = ''; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + t; s += `<path d="M${Math.cos(a) * r},${Math.sin(a) * r} L${Math.cos(a) * r * 1.35},${Math.sin(a) * r * 1.35}" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`; } return s; }
function stepCard(n, title, col) {
  return `<rect x="-450" y="-85" width="900" height="170" rx="40" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/>
  <circle cx="-360" cy="0" r="62" fill="${col}" stroke="${INK}" stroke-width="6"/>${big(String(n), -360, 30, 84, '#FBF4E6', 9)}
  ${hand(title, 60, 20, 60, INK)}`;
}

// ---------- Mundo dentro del cuerpo ----------
const BLOBS = (() => { const r = rnd(21); return Array.from({ length: 16 }, () => [r() * W, r() * H, 60 + r() * 140, r() * 6.28]); })();
function cuerpo(t) {
  let s = `<rect width="${W}" height="${H}" fill="${BODY}"/>`;
  for (const [x, y, r, ph] of BLOBS) s += `<circle cx="${(x + Math.sin(t * .3 + ph) * 30).toFixed(1)}" cy="${((y - t * 12) % (H + 300) + H + 300) % (H + 300) - 150}" r="${r.toFixed(0)}" fill="#84303F" opacity=".55"/>`;
  return s;
}
function bodyLayer(t) { // iris de entrada (14.7–15.6) y de salida (59.5–60.3)
  if (t < 14.7 || t > 60.3) return '';
  let r = 2400;
  if (t < 15.6) r = 2400 * Math.pow(lin(t, 14.7, 15.6), 2);
  if (t > 59.5) r = 2400 * Math.pow(1 - lin(t, 59.5, 60.3), 2);
  if (r < 2) return '';
  return `<clipPath id="iris"><circle cx="540" cy="900" r="${r.toFixed(1)}"/></clipPath><g clip-path="url(#iris)">${cuerpo(t)}</g>
    <circle cx="540" cy="900" r="${r.toFixed(1)}" fill="none" stroke="${INK}" stroke-width="10"/>`;
}

// ---------- El vaso sanguíneo ----------
const VY = 980; // centro del vaso
const PLUG = [[540, 770], [505, 772], [575, 772], [470, 778], [610, 778], [522, 745], [558, 745], [540, 718], [490, 742], [590, 742]];
function vaso(t) {
  const k1 = eo(lin(t, 18.3, 20.5));                          // se aprieta
  const h = 150 - 45 * k1;                                     // medio alto del interior
  const top = VY - h, bot = VY + h, wall = 64;
  const leak = t < 18.3 ? 1 : t < 28.6 ? .55 : t < 40.2 ? .3 * (1 - lin(t, 30, 33.4)) + .05 : 0;
  const speed = t < 18.3 ? 260 : 150;
  let s = '';
  // glóbulos rojos que fluyen (pasados por detrás de las paredes)
  const r = rnd(4);
  for (let i = 0; i < 16; i++) {
    const x0 = r() * 1300, yy = (r() - .5) * 2, ph = r() * 6;
    const x = ((x0 + t * speed) % 1300) - 110, y = VY + yy * (h - 34) + Math.sin(t * 2 + ph) * 6;
    s += G(x, y, 1, rbc(28), Math.sin(t + ph) * 20);
  }
  // plaquetas sueltas que llegan (23–28.6)
  for (let i = 0; i < 6; i++) { const ph = i / 6; const x = ((ph * 1300 + (t - 23) * 230) % 1300) - 110;
    const vis = Math.min(lin(t, 23.0 + i * .15, 23.4 + i * .15), 1 - lin(t, 28.4, 28.8));
    if (vis > 0) s += G(x, VY + Math.sin(i * 2.1) * (h - 40), vis, platelet(20, true, i)); }
  // paredes con la herida en la de arriba
  const gap0 = 470, gap1 = 610;
  const wallTop = (x0, x1) => `<rect x="${x0}" y="${top - wall}" width="${x1 - x0}" height="${wall}" fill="#E07A88" stroke="${INK}" stroke-width="7"/><rect x="${x0}" y="${top - 14}" width="${x1 - x0}" height="14" fill="#F2A7B5"/>`;
  s += wallTop(-20, gap0) + wallTop(gap1, 1100);
  s += `<rect x="-20" y="${bot}" width="1120" height="${wall}" fill="#E07A88" stroke="${INK}" stroke-width="7"/><rect x="-20" y="${bot}" width="1120" height="14" fill="#F2A7B5"/>`;
  // sangre que se escapa por la herida
  for (let i = 0; i < 7; i++) { const p = (t * .9 + i / 7) % 1; const o = leak * (1 - p);
    if (o > .02) s += G(540 + (i - 3) * 16 + Math.sin(p * 6 + i) * 20, top - wall + 10 - p * 300, 1 - p * .4, rbc(22), i * 30, o); }
  // tapón de plaquetas
  PLUG.forEach(([px, py], i) => { const ta = 28.6 + i * .48; if (t < ta - 1.1) return;
    const k = eo(lin(t, ta - 1.1, ta)); const x = mix(-80, px, k), y = mix(VY, py + (top - 830) * .3, k) - Math.sin(k * Math.PI) * 120;
    s += G(x, y, 1.05, platelet(24, true, i), i * 25); });
  // fibrina: red de hilos
  if (t > 40.2) { const k = eo(lin(t, 40.2, 43.8)); const L = 420;
    const lines = [[400, 690, 680, 800], [400, 800, 680, 690], [430, 660, 650, 820], [450, 830, 640, 650], [380, 740, 700, 750], [470, 650, 470, 830], [610, 650, 610, 830], [420, 710, 660, 820]];
    let f = ''; for (const [x0, y0, x1, y1] of lines) f += `<path d="M${x0},${y0} L${x1},${y1}" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${L * k} ${L}"/><path d="M${x0},${y0} L${x1},${y1}" stroke="#FBF1C8" stroke-width="6" stroke-linecap="round" stroke-dasharray="${L * k} ${L}"/>`;
    s += `<g transform="translate(0,${(top - 830) * .3})">${f}</g>`; }
  return s;
}

// ---------- Guion (tiempos medidos en el audio) ----------
const STAGE = [
  [0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [6.0, 540, 1180, 2.3], [6.6, 540, 1290, 1.9], [14.3, 540, 1290, 1.9],
  [15.3, 190, 1610, .9], [59.6, 190, 1610, .9], [66.8, 190, 1610, .9], [67.5, 540, 1330, 1.7], [74.3, 540, 1330, 1.7],
  [75.0, 540, 1260, 2.0], [79.3, 540, 1260, 2.0], [80.5, 540, -700, 2.0]];
function stage(t) {
  for (let i = 0; i < STAGE.length - 1; i++) { const [a, ...p] = STAGE[i], [b, ...q] = STAGE[i + 1];
    if (t <= b) { const k = eio(lin(t, a, b)); return p.map((v, j) => mix(v, q[j], k)); } }
  return STAGE[STAGE.length - 1].slice(1);
}
const MOOD = [
  [0, 2.6, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
  [2.6, 6.3, { eye: 'big', arms: 'up', emoteT: 'sparkles' }],
  [6.3, 9.4, { eye: 'up', arms: 'chin' }],
  [9.4, 10.6, { eye: 'closed', brow: 'sad', arms: 'shrug', emoteT: 'sweat' }],
  [10.6, 15.3, { eye: 'open', brow: 'raised', arms: 'wave' }],
  [15.3, 23.0, { eye: 'open', arms: 'wave' }],
  [23.0, 25.1, { eye: 'big', arms: 'up', emoteT: 'sparkles' }],
  [25.1, 44.8, { eye: 'open', arms: 'wave' }],
  [44.8, 46.4, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }],
  [46.4, 50.4, { eye: 'open', arms: 'hips' }],
  [50.4, 59.6, { eye: 'open', brow: 'angry', arms: 'hips' }],
  [59.6, 64.7, { eye: 'happy', arms: 'wave' }],
  [64.7, 66.9, { eye: 'half', brow: 'skeptic', arms: 'hips', mouthT: 'smirk' }],
  [66.9, 74.3, { eye: 'open', brow: 'raised', arms: 'wave' }],
  [74.3, 78.8, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
  [78.8, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]];
function gato(t) {
  const f = Math.round(t * FPS), amp = (window.AMP[f] || 0);
  const m = { ...(MOOD.find(([a, b]) => t >= a && t < b) || MOOD[0])[2] };
  const doctor = t >= 10.6 && t < 74.6;
  const o = { look: doctor ? 'doctor' : 'astro', fur: 'orange', filter: boil(t), ...m };
  if (amp > .14) o.mouthT = amp > .62 ? 'open' : amp > .36 ? 'o' : 'w';
  if (['open', 'big', 'up'].includes(o.eye) && (t % 3.7) < .11) o.eye = 'closed';
  let [x, y, s] = stage(t);
  y += Math.sin(t * 2.1) * 9 * s;
  const tilt = Math.sin(t * 1.3) * 2.5;
  let out = G(x, y, s, cat(o), tilt);
  for (const tp of [10.6, 74.6]) { const k = lin(t, tp - .15, tp + .45);
    if (k > 0 && k < 1) { let c = ''; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; c += `<circle cx="${Math.cos(a) * 90 * eo(k)}" cy="${Math.sin(a) * 90 * eo(k) - 60}" r="${70 * (1 - k) + 10}" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/>`; }
      out += G(x, y, s, c, 0, 1 - k * k); } }
  return out;
}

const SC = inner => `<g transform="translate(540,900) scale(1.2) translate(-540,-900)">${inner}</g>`;
function draw(t) {
  let s = defs() + fondo(t) + bodyLayer(t);
  let L = '';
  const B = boil(t);

  // ---- Intro ----
  L += G(540, 360, pop(t, 3.0, 6.3), big('MISIÓN:', 0, 0, 110, '#FBF4E6', 13), -2);
  L += G(540, 500, pop(t, 3.3, 6.3), big('DENTRO DEL', 0, 0, 104, '#F2C14E', 13), 1);
  L += G(540, 630, pop(t, 3.5, 6.3), big('CUERPO', 0, 0, 120, '#F2C14E', 14), -1);
  // hoja de papel y ¡auch!
  if (t > 6.3 && t < 10.4) { const k = eo(lin(t, 6.5, 8.6)), p = pop(t, 6.4, 10.3);
    L += G(mix(1250, 820, k), mix(700, 900, k), p, `<rect x="-150" y="-200" width="300" height="400" fill="#FBF4E6" stroke="${INK}" stroke-width="6"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M-115,${-140 + i * 45} L115,${-140 + i * 45}" stroke="#9CC8E6" stroke-width="4"/>`).join('')}<path d="M-100,-200 L-100,200" stroke="#E07A88" stroke-width="4"/>`, mix(30, 12, k));
  }
  L += G(800, 760, pop(t, 9.35, 10.5, .15, .2), burst('¡AUCH!', 64, '#D9645A'), 8);
  // 4 sistemas de emergencia
  L += G(540, 420, pop(t, 10.7, 15.0), big('4 SISTEMAS DE', 0, 0, 86, '#FBF4E6', 12), -1);
  L += G(540, 530, pop(t, 10.9, 15.0), big('EMERGENCIA', 0, 0, 96, '#D9645A', 12), 1);
  for (let i = 0; i < 4; i++) { const ts = 11.9 + i * .35, p = pop(t, ts, 15.0, .3);
    if (p) L += G(225 + i * 210, 720, p, `${(Math.floor(t * 4) + i) % 2 ? `<g opacity=".7">${rays(58, '#F2C14E', t * 2)}</g>` : ''}${siren(i + 1)}`); }

  // ---- Dentro del cuerpo: vaso sanguíneo ----
  const vin = Math.min(lin(t, 15.3, 15.9), 1 - lin(t, 59.0, 59.6));
  if (vin > 0) L += `<g opacity="${vin.toFixed(2)}" filter="url(#${B})">${SC(vaso(t))}</g>`;
  // tarjetas de cada sistema
  for (const [a, b, n, title, col] of [[15.75, 23.0, 1, 'CERRAR LA TUBERÍA', '#5FA8A0'], [23.0, 33.95, 2, 'LAS PLAQUETAS', '#E0A93A'], [33.95, 50.45, 3, 'EL PEGAMENTO', '#B79CE0'], [50.45, 59.5, 4, 'LA DEFENSA', '#D9645A']])
    L += G(540, 260, pop(t, a, b, .35, .2), stepCard(n, title, col), -1);
  // etiquetas paso 1
  if (t > 18.3 && t < 23.0) { const k = eo(lin(t, 18.3, 20.5)), h = 150 - 45 * k;
    L += G(540, 1345, pop(t, 18.3, 22.9), big('¡SE APRIETA!', 0, 0, 80, '#FBF4E6', 11));
    for (const sgn of [-1, 1]) L += SC(G(940, VY + sgn * (h + 110), pop(t, 18.3, 22.9), `<path d="M0,${-sgn * 40} L0,${sgn * 30}" stroke="#F2C14E" stroke-width="12" stroke-linecap="round"/><path d="M-26,${sgn * 6} L0,${sgn * 36} L26,${sgn * 6}" stroke="#F2C14E" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)); }
  // paso 2
  L += G(540, 1345, pop(t, 25.4, 28.5), hand('pedacitos de célula', 0, 0, 60, '#FBF4E6'));
  L += G(540, 1345, pop(t, 31.0, 33.9), big('¡UN TAPÓN!', 0, 0, 84, '#F2C14E', 11));
  // paso 3
  L += G(540, 1345, pop(t, 36.3, 40.1), `${hand('fibrinógeno', -250, 0, 52, '#FBF4E6')}<path d="M-50,-16 L50,-16" stroke="#F2C14E" stroke-width="10" stroke-linecap="round"/><path d="M28,-36 L52,-16 L28,4" stroke="#F2C14E" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${big('FIBRINA', 230, 0, 66, '#FBF1C8', 10)}`);
  L += G(540, 1345, pop(t, 40.3, 44.6), hand('una red de hilos', 0, 0, 60, '#FBF1C8'));
  L += G(760, 560, pop(t, 44.85, 46.4, .25, .2), burst('¡COÁGULO!', 54, '#E0A93A'), -6);
  if (t > 46.3 && t < 50.5) { const p = pop(t, 46.4, 50.4), a = lin(t, 46.6, 49.6) * 6.283;
    L += G(540, 1345, p, `<circle cx="-230" cy="-20" r="62" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/><path d="M-230,-20 L${-230 + Math.sin(a) * 44},${-20 - Math.cos(a) * 44}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-230,-20 L-230,-58" stroke="#D9645A" stroke-width="6" stroke-linecap="round"/>${big('2 A 7 MIN', 90, 8, 76, '#FBF4E6', 11)}`); }
  // paso 4: glóbulos blancos contra bacterias en el tejido sobre la herida
  if (t > 50.9 && t < 59.6) {
    const bac = [[300, 560], [450, 520], [660, 540], [820, 590]];
    const wb = [[0, 52.6], [1, 53.0]];
    let d = '';
    // posiciones de los glóbulos blancos: salen del vaso y persiguen
    const wpos = i => { const start = [[420, 900], [680, 900]][i]; const k = eo(lin(t, wb[i][1], wb[i][1] + 1.2));
      const targets = i === 0 ? [[300, 560], [450, 520]] : [[660, 540], [820, 590]];
      let [x, y] = [mix(start[0], 360, k), mix(start[1], 600, k)]; if (i === 1) x = mix(start[0], 720, k);
      for (let j = 0; j < 2; j++) { const te = 55.0 + (i * 2 + j) * .9; const kk = eio(lin(t, te - .7, te)); if (t > te - .7) { x = mix(x, targets[j][0], kk); y = mix(y, targets[j][1] + 20, kk); } }
      return [x, y]; };
    bac.forEach(([bx, by], j) => { const owner = j < 2 ? 0 : 1, te = 55.0 + j * .9; const appear = pop(t, 51.2 + j * .2, 59.5, .3, .2);
      const eaten = lin(t, te - .1, te + .35); if (eaten >= 1) return;
      const [wx, wy] = wpos(owner); const x = mix(bx + Math.sin(t * 3 + j) * 18, wx, eo(eaten)), y = mix(by + Math.cos(t * 2.5 + j) * 12, wy, eo(eaten));
      d += G(x, y, appear * (1 - eaten), bacteria(30, t), Math.sin(t * 2 + j) * 25); });
    for (let i = 0; i < 2; i++) { const [x, y] = wpos(i); const chew = t > 55 ? Math.max(0, Math.sin(t * 14)) : 0;
      d += G(x, y, pop(t, wb[i][1], 59.5, .4, .25), wbc(78, t + i, chew)); }
    L += `<g filter="url(#${B})">${d}</g>`;
    L += G(540, 1345, pop(t, 53.3, 57.1), big('GLÓBULOS BLANCOS', 0, 0, 70, '#FBF4E6', 11));
    L += G(540, 1345, pop(t, 57.2, 59.4), big('VS. BACTERIAS', 0, 0, 74, '#8BC34A', 11));
  }

  // ---- Afuera otra vez: la costra ----
  if (t > 60.0 && t < 67.0) {
    const p = pop(t, 60.1, 66.9, .4, .25), day = 1 + Math.floor(6 * lin(t, 60.6, 64.0)), k = lin(t, 60.6, 64.3);
    let pw = paw();
    pw += `<rect x="${-55 + 30 * k}" y="${-8 + 4 * k}" width="${110 - 60 * k}" height="${26 - 8 * k}" rx="12" fill="${k < .15 ? '#C0453F' : '#8A4B2E'}" stroke="${INK}" stroke-width="5"/>`;
    L += `<g filter="url(#${B})">${G(540, 880, p * 1.7, pw)}</g>`;
    L += G(540, 470, p, big('DÍA ' + day, 0, 0, 100, '#F2C14E', 12));
    L += G(540, 1270, pop(t, 60.4, 64.6), hand('la piel se rehace debajo de la costra', 0, 0, 46, '#FBF4E6'));
    L += G(700, 860, pop(t, 64.8, 66.9, .2), badge('no', 70));
    L += G(540, 1290, pop(t, 64.8, 66.9), big('¡NO TE LA ARRANQUES!', 0, 0, 66, '#D9645A', 11));
  }
  // ---- Advertencia ----
  L += G(540, 700, pop(t, 67.4, 74.6), `<rect x="-440" y="-170" width="880" height="340" rx="40" fill="#E9914F" stroke="${INK}" stroke-width="7"/>
    ${hand('¿Es profunda o no deja', 0, -90, 54, '#FBF4E6')}${hand('de sangrar al presionar?', 0, -22, 54, '#FBF4E6')}`, -1.5);
  L += G(540, 790, pop(t, 73.25, 74.6, .3, .2), big('VE AL MÉDICO', 0, 30, 92, '#FBF4E6', 11), -1.5);

  // ---- Cierre ----
  L += G(540, 320, pop(t, 74.8, 80.6), big('¿QUÉ OTRA MISIÓN', 0, 0, 92, '#FBF4E6', 13), -2);
  L += G(540, 440, pop(t, 75.0, 80.6), big('QUIERES VER?', 0, 0, 110, '#F2C14E', 14), 2);
  L += G(540, 650, pop(t, 77.2, 79.4), card('COMÉNTALO ABAJO', '¿Fiebre? ¿Hipo?', '¿Estornudos?', 900, 250, '#5FA8A0'), -1);
  L += G(540, 700, pop(t, 78.8, 80.6, .25), burst('¡MIAU Y FUERA!', 72, '#E9914F'), -4);
  if (t > 79.3) { const [x, y] = stage(t); let tr = ''; for (let i = 0; i < 8; i++) tr += G(x + Math.sin(i * 2.3) * 40, y + 260 + i * 70, 1 - i / 9, sparkle(0, 0, 22 - i * 2, i % 2 ? '#F2C14E' : '#FBF4E6')); L += tr; }

  return s + L + gato(t);
}
window.draw = draw;
