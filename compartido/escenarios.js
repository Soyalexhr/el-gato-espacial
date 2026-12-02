// Escenarios de fondo (1080x1920), funciones puras del tiempo t. Requiere base.js y gato.mjs cargados antes.
// Uso: s += selva(t)  |  oceano(t)  |  dormitorio(t)  |  marte(t, atardecer)  |  venus(t)  |  cieloTierra(t, atardecer)

function _bandas(cols, y0 = 0, y1 = H) { // cielo por franjas planas (aspecto pintado, sin degradado digital)
  const h = (y1 - y0) / cols.length;
  return cols.map((c, i) => `<rect x="-20" y="${(y0 + i * h - 1).toFixed(1)}" width="${W + 40}" height="${(h + 2).toFixed(1)}" fill="${c}"/>`).join('');
}
function _colina(y, amp, col, seed, t = 0, ink = true) {
  let p = `M-40,${H + 40} L-40,${y}`;
  for (let x = -40; x <= W + 40; x += 40) p += ` L${x},${(y - amp * (.5 + .5 * Math.sin(x * .006 + seed) * Math.cos(x * .0023 + seed * 2))).toFixed(1)}`;
  return `<path d="${p} L${W + 40},${H + 40}Z" fill="${col}" ${ink ? `stroke="${INK}" stroke-width="5"` : ''}/>`;
}
function _arbol(x, y, s, col = '#5E9E5B', t = 0) {
  const sw = Math.sin(t * 1.2 + x) * 3;
  return G(x, y, s, `<path d="M-14,0 L-10,-160 L10,-160 L14,0Z" fill="#7A5A3A" stroke="${INK}" stroke-width="5"/>
    <g transform="rotate(${sw.toFixed(2)} 0 -160)"><circle cx="-50" cy="-190" r="70" fill="${col}" stroke="${INK}" stroke-width="5"/><circle cx="50" cy="-200" r="66" fill="${col}" stroke="${INK}" stroke-width="5"/>
    <circle cx="0" cy="-250" r="80" fill="${col}" stroke="${INK}" stroke-width="5"/><circle cx="-20" cy="-270" r="22" fill="#FBF4E6" opacity=".18"/></g>`);
}

// ---- Selva / naturaleza (Misión: animales) ----
function selva(t) {
  let s = _bandas(['#9FD3E8', '#AEDAE6', '#BFE2E0', '#D2EAD6'], 0, 1150);
  s += `<circle cx="820" cy="300" r="190" fill="url(#glow)" opacity=".5"/><circle cx="820" cy="300" r="85" fill="#F7D774" stroke="${INK}" stroke-width="5"/>`;
  for (const [x, y, k] of [[200, 260, 1], [560, 180, .8], [980, 520, .7]]) { const xx = (x + t * 12 * k) % (W + 300) - 150;
    s += G(xx, y, k, `<path d="M-90,20 Q-90,-30 -40,-30 Q-20,-80 30,-60 Q80,-70 90,-20 Q120,20 80,20Z" fill="#FBF4E6" stroke="${INK}" stroke-width="4" opacity=".95"/>`); }
  s += _colina(1050, 120, '#8CC08A', 1.3, t, false) + _colina(1180, 140, '#6FAE6C', 2.1) + _colina(1360, 90, '#5E9E5B', 3.7);
  s += _arbol(110, 1330, 1.15, '#4E8A4A', t) + _arbol(980, 1300, 1.0, '#5E9E5B', t + 2) + _arbol(860, 1160, .6, '#6FAE6C', t + 4);
  s += `<rect x="-20" y="1520" width="${W + 40}" height="420" fill="#4E8A4A"/>`;
  let gr = ''; const r = rnd(8); for (let i = 0; i < 60; i++) { const x = r() * W, y = 1500 + r() * 380, h = 20 + r() * 30, b = Math.sin(t * 2 + x * .02) * 6;
    gr += `<path d="M${x.toFixed(0)},${y.toFixed(0)} q${(b / 2).toFixed(1)},${(-h / 2).toFixed(1)} ${b.toFixed(1)},${(-h).toFixed(1)}" stroke="#3F7A3C" stroke-width="5" stroke-linecap="round" fill="none"/>`; }
  for (const [x, y, c] of [[300, 1620, '#F2C14E'], [760, 1700, '#EE9AA6'], [520, 1820, '#FBF4E6']]) gr += `<circle cx="${x}" cy="${y}" r="12" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
  return s + gr;
}

// ---- Fondo del mar (peces, pulpos) ----
function oceano(t) {
  let s = _bandas(['#4FA3C7', '#3F8FB8', '#337CA8', '#2A6995', '#215682', '#1B466F', '#173B60']);
  for (let i = 0; i < 4; i++) { const x = 120 + i * 260 + Math.sin(t * .5 + i) * 30;
    s += `<path d="M${x - 40},-20 L${x + 40},-20 L${x + 160},1300 L${x - 60},1300Z" fill="#DDF3FF" opacity=".07"/>`; }
  s += `<path d="M-40,1700 Q200,1640 420,1690 Q700,1750 1120,1660 L1120,1960 L-40,1960Z" fill="#D8C48E" stroke="${INK}" stroke-width="5"/>`;
  for (const [x, h, c] of [[90, 380, '#3F8A5E'], [180, 260, '#4FA06A'], [930, 420, '#3F8A5E'], [1010, 280, '#4FA06A'], [640, 200, '#4FA06A']]) {
    let p = `M${x},1720`; for (let k = 1; k <= 8; k++) p += ` L${(x + Math.sin(t * 1.4 + k * .7 + x) * 16 * k / 8).toFixed(1)},${(1720 - h * k / 8).toFixed(1)}`;
    s += `<path d="${p}" stroke="${INK}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="${p}" stroke="${c}" stroke-width="18" stroke-linecap="round" fill="none"/>`; }
  for (const [x, y] of [[340, 1730], [760, 1760]]) s += `<ellipse cx="${x}" cy="${y}" rx="44" ry="22" fill="#B9B4C8" stroke="${INK}" stroke-width="4"/>`;
  const r = rnd(12); for (let i = 0; i < 26; i++) { const x0 = r() * W, sp = 60 + r() * 80, ph = r() * H, rr = 5 + r() * 12;
    const y = H - ((ph + t * sp) % (H + 80)); s += `<circle cx="${(x0 + Math.sin(t * 2 + i) * 12).toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="none" stroke="#DDF3FF" stroke-width="3" opacity=".7"/>`; }
  return s;
}

// ---- Dormitorio de noche (sueño, fiebre) ----
function dormitorio(t) {
  let s = `<rect width="${W}" height="${H}" fill="#2F3462"/><rect y="1480" width="${W}" height="440" fill="#3B2F4A"/><path d="M0,1480 L${W},1480" stroke="${INK}" stroke-width="6"/>`;
  // ventana con luna y estrellas
  s += `<rect x="600" y="200" width="380" height="460" rx="20" fill="#1E2242" stroke="${INK}" stroke-width="10"/>`;
  for (const [x, y, k] of [[660, 280, 6], [900, 260, 5], [700, 560, 4], [940, 480, 6], [780, 330, 3]]) s += G(x, y, .8 + .3 * Math.sin(t * 2 + x), sparkle(0, 0, k, '#FBF4E6'));
  s += `<circle cx="830" cy="420" r="140" fill="url(#glow)" opacity=".35"/><circle cx="830" cy="420" r="70" fill="#F7E7B0" stroke="${INK}" stroke-width="5"/><circle cx="856" cy="404" r="62" fill="#1E2242"/>`;
  s += `<path d="M790,200 L790,660 M600,430 L980,430" stroke="${INK}" stroke-width="10"/>`;
  s += `<path d="M560,180 Q620,420 590,690 L560,690Z" fill="#B79CE0" stroke="${INK}" stroke-width="6"/><path d="M1020,180 Q960,420 990,690 L1020,690Z" fill="#B79CE0" stroke="${INK}" stroke-width="6"/>`;
  // cama
  s += `<rect x="40" y="1300" width="560" height="60" rx="16" fill="#8A5A3A" stroke="${INK}" stroke-width="6"/><rect x="40" y="1080" width="60" height="420" rx="14" fill="#8A5A3A" stroke="${INK}" stroke-width="6"/>
    <rect x="110" y="1230" width="170" height="80" rx="34" fill="#FBF4E6" stroke="${INK}" stroke-width="6"/>
    <path d="M110,1290 Q350,1240 600,1280 L600,1380 Q350,1400 110,1380Z" fill="#E9914F" stroke="${INK}" stroke-width="6"/>
    <rect x="560" y="1300" width="40" height="200" rx="10" fill="#8A5A3A" stroke="${INK}" stroke-width="6"/>`;
  // lámpara de buró
  s += `<circle cx="820" cy="1200" r="220" fill="url(#glow)" opacity=".25"/><rect x="740" y="1360" width="180" height="120" rx="10" fill="#8A5A3A" stroke="${INK}" stroke-width="6"/>
    <path d="M820,1360 L820,1260" stroke="${INK}" stroke-width="8"/><path d="M760,1270 L880,1270 L850,1180 L790,1180Z" fill="#F7D774" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  return s;
}

// ---- Marte (atardecer azul) ----
function marte(t, atardecer = 0) { // atardecer 0..1
  const sky = atardecer > .5 ? ['#5A3A34', '#6A4238', '#7A4C3E', '#8A5A44', '#9C6A4E'] : ['#D99A6C', '#E0A877', '#E6B583', '#EBC08F', '#EFCB9B'];
  let s = _bandas(sky, 0, 1300);
  const sy = mix(420, 1090, atardecer);
  if (atardecer > .3) s += `<circle cx="540" cy="${sy}" r="${300 * atardecer}" fill="#8FB4D9" opacity="${(.6 * atardecer).toFixed(2)}"/><circle cx="540" cy="${sy}" r="${170 * atardecer}" fill="#B7D3EC" opacity="${(.7 * atardecer).toFixed(2)}"/>`;
  s += `<circle cx="540" cy="${sy}" r="46" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/>`;
  s += _colina(1230, 110, '#A4553A', 1.1) + _colina(1380, 70, '#B8603F', 2.7);
  s += `<rect x="-20" y="1480" width="${W + 40}" height="460" fill="#C46A3D"/>`;
  for (const [x, y, rx] of [[180, 1600, 70], [760, 1720, 110], [480, 1840, 50]]) s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .28}" fill="#A4553A" stroke="${INK}" stroke-width="4"/><ellipse cx="${x}" cy="${y - 4}" rx="${rx * .7}" ry="${rx * .16}" fill="#8E4630"/>`;
  for (const [x, y, k] of [[920, 1560, 1], [320, 1700, .7], [640, 1580, .5]]) s += G(x, y, k, `<path d="M-50,10 Q-40,-40 0,-44 Q46,-40 52,10Z" fill="#8E4630" stroke="${INK}" stroke-width="5"/>`);
  return s;
}

// ---- Venus (nubes espesas y volcanes) ----
function venus(t) {
  let s = _bandas(['#D99A3E', '#E0A84A', '#E8B35C', '#EDBE6C', '#F0C77C'], 0, 1350);
  for (let i = 0; i < 7; i++) { const y = 140 + i * 160, off = (t * (14 + i * 4)) % 400;
    let p = `M${-400 + off},${y}`; for (let x = -400; x < W + 400; x += 80) p += ` q40,${i % 2 ? -26 : 26} 80,0`;
    s += `<path d="${p}" transform="translate(${off},0)" stroke="#F7DC9C" stroke-width="${18 + i % 3 * 8}" fill="none" stroke-linecap="round" opacity=".55"/>`; }
  s += _colina(1320, 60, '#A15A2E', 4.2);
  for (const [x, h] of [[260, 260], [800, 340]]) { s += `<path d="M${x - 200},1420 L${x - 40},${1420 - h} L${x + 40},${1420 - h} L${x + 200},1420Z" fill="#8E4A26" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    for (let k = 0; k < 3; k++) { const p = (t * .4 + k / 3) % 1; s += `<circle cx="${x + Math.sin(p * 5 + k) * 30}" cy="${1420 - h - 40 - p * 260}" r="${30 + p * 50}" fill="#C9A27A" opacity="${(.55 * (1 - p)).toFixed(2)}"/>`; } }
  s += `<rect x="-20" y="1420" width="${W + 40}" height="520" fill="#B86B3A"/>`;
  for (const [x, y] of [[160, 1560], [520, 1700], [880, 1620], [340, 1850]]) s += `<path d="M${x - 60},${y} L${x + 60},${y} M${x - 30},${y + 30} L${x + 40},${y + 26}" stroke="#8E4A26" stroke-width="6" stroke-linecap="round"/>`;
  return s;
}

// ---- Cielo de la Tierra (día azul / atardecer naranja) ----
function cieloTierra(t, atardecer = 0) {
  const sky = atardecer > .5 ? ['#3E4A7A', '#7A5A8A', '#C96F6A', '#E9914F', '#F2C14E'] : ['#6FB3E0', '#82BFE5', '#96CBEA', '#AAD6EE', '#BFE1F2'];
  let s = _bandas(sky, 0, 1350) + `<circle cx="540" cy="${mix(380, 1220, atardecer)}" r="70" fill="#F7D774" stroke="${INK}" stroke-width="5"/>`;
  s += _colina(1300, 80, '#6FAE6C', 5.1) + `<rect x="-20" y="1420" width="${W + 40}" height="520" fill="#5E9E5B"/>`;
  return s;
}
