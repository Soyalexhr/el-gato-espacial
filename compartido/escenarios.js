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

// ================= Escenarios nuevos (para ep14+) =================
// ---- Laboratorio (ciencia, experimentos) ----
function laboratorio(t) {
  let s = `<rect width="${W}" height="${H}" fill="#DCE8E4"/>` + `<rect y="1460" width="${W}" height="460" fill="#9FB8B2"/><path d="M0,1460 L${W},1460" stroke="${INK}" stroke-width="6"/>`;
  for (let x = 0; x < W; x += 120) s += `<path d="M${x},0 L${x},1460" stroke="#CBDCD7" stroke-width="4"/>`; // azulejos
  for (let y = 0; y < 1460; y += 120) s += `<path d="M0,${y} L${W},${y}" stroke="#CBDCD7" stroke-width="4"/>`;
  for (const y of [360, 640]) { s += `<rect x="40" y="${y}" width="400" height="24" rx="6" fill="#8A6A40" stroke="${INK}" stroke-width="5"/>`;
    [['#7CC26A', 90], ['#9CC8E6', 180], ['#EE9AA6', 270], ['#F2C14E', 360]].forEach(([c, x], i) => { const h = 70 + (i % 2) * 30;
      s += `<rect x="${x - 22}" y="${y - h}" width="44" height="${h}" rx="10" fill="#FBF4E6" fill-opacity=".7" stroke="${INK}" stroke-width="4"/><rect x="${x - 18}" y="${y - h * .55}" width="36" height="${h * .55 - 4}" rx="8" fill="${c}"/>`; }); }
  s += `<rect x="40" y="1250" width="1000" height="40" rx="10" fill="#5E6475" stroke="${INK}" stroke-width="6"/><rect x="80" y="1290" width="30" height="170" fill="#5E6475" stroke="${INK}" stroke-width="5"/><rect x="970" y="1290" width="30" height="170" fill="#5E6475" stroke="${INK}" stroke-width="5"/>`;
  // matraces burbujeantes sobre la mesa
  for (const [x, c] of [[760, '#7CC26A'], [900, '#B079C9']]) { s += `<path d="M${x - 20},1110 L${x - 20},1160 L${x - 70},1250 L${x + 70},1250 L${x + 20},1160 L${x + 20},1110Z" fill="#FBF4E6" fill-opacity=".7" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 50},1215 L${x + 50},1215 L${x + 70},1250 L${x - 70},1250Z" fill="${c}"/>`;
    for (let i = 0; i < 3; i++) { const p = (t * .7 + i / 3 + x) % 1; s += `<circle cx="${x + Math.sin(p * 8 + i) * 10}" cy="${1100 - p * 120}" r="${8 + i * 2}" fill="none" stroke="${c}" stroke-width="4" opacity="${(1 - p).toFixed(2)}"/>`; } }
  s += `<rect x="620" y="200" width="380" height="260" rx="16" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/><path d="M660,400 Q720,260 780,340 T900,260 T960,300" stroke="#D9645A" stroke-width="7" fill="none"/>`; // pizarrón con gráfica
  return s;
}
// ---- Cocina (comida, ciencia de la cocina) ----
function cocina(t) {
  let s = `<rect width="${W}" height="${H}" fill="#F3E2C7"/>`;
  for (let y = 700; y < 1250; y += 70) for (let x = (y / 70) % 2 ? 0 : -60; x < W; x += 120) s += `<rect x="${x}" y="${y}" width="112" height="62" rx="6" fill="#FBF4E6" stroke="#E0CBA8" stroke-width="3"/>`;
  s += `<rect x="0" y="120" width="${W}" height="300" fill="#C66A33" stroke="${INK}" stroke-width="7"/>` + [120, 480, 840].map(x => `<rect x="${x}" y="150" width="300" height="240" rx="10" fill="#D98345" stroke="${INK}" stroke-width="5"/><circle cx="${x + 150}" cy="370" r="10" fill="${INK}"/>`).join('');
  s += `<rect x="0" y="1250" width="${W}" height="60" fill="#8A6A40" stroke="${INK}" stroke-width="7"/><rect x="0" y="1310" width="${W}" height="610" fill="#C66A33" stroke="${INK}" stroke-width="7"/>`;
  s += [60, 400, 740].map(x => `<rect x="${x}" y="1360" width="280" height="460" rx="12" fill="#D98345" stroke="${INK}" stroke-width="5"/><rect x="${x + 110}" y="1400" width="60" height="14" rx="7" fill="${INK}"/>`).join('');
  // olla con vapor sobre la barra
  s += `<path d="M640,1110 L920,1110 L900,1250 L660,1250Z" fill="#B9B4C8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="620" y="1095" width="320" height="22" rx="10" fill="#8F96A8" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 3; i++) { const p = (t * .5 + i / 3) % 1; s += `<path d="M${700 + i * 80},${1080 - p * 160} q22,-24 0,-48 q-22,-24 0,-48" stroke="#FBF4E6" stroke-width="9" fill="none" stroke-linecap="round" opacity="${Math.sin(p * Math.PI).toFixed(2)}"/>`; }
  return s;
}
// ---- Nieve / polo (frío, clima, animales del ártico) ----
function nieve(t) {
  let s = _bandas(['#A9C7E8', '#B7D1EC', '#C6DBF0', '#D5E5F4', '#E3EEF8'], 0, 1300);
  s += _colina(1150, 160, '#EEF4FB', 2.2) + _colina(1320, 110, '#F7FAFD', 4.1) + `<rect x="-20" y="1450" width="${W + 40}" height="490" fill="#FFFFFF"/>`;
  for (const [x, y, k] of [[180, 1300, 1], [900, 1260, .8]]) s += G(x, y, k, `<path d="M0,-260 L-110,0 L110,0Z" fill="#5E9E8B" stroke="${INK}" stroke-width="5"/><path d="M0,-260 L-40,-170 L40,-170Z" fill="#FFFFFF"/><rect x="-14" y="0" width="28" height="40" fill="#7A5A3A" stroke="${INK}" stroke-width="4"/>`);
  const r = rnd(31); for (let i = 0; i < 50; i++) { const x0 = r() * W, sp = 50 + r() * 70, sz = 4 + r() * 7, ph = r() * H; const y = (ph + t * sp) % (H + 40) - 20;
    s += `<circle cx="${(x0 + Math.sin(t + i) * 20).toFixed(1)}" cy="${y.toFixed(1)}" r="${sz.toFixed(1)}" fill="#FFFFFF" opacity=".9"/>`; }
  return s;
}
// ---- Sistema solar (panorama del espacio) ----
function sistemaSolar(t) {
  let s = `<rect width="${W}" height="${H}" fill="#1E2242"/>` + fondo(t);
  s += `<circle cx="-120" cy="960" r="420" fill="url(#glow)" opacity=".55"/><circle cx="-120" cy="960" r="300" fill="#F7D774" stroke="${INK}" stroke-width="8"/>`;
  [[260, 90, 'luna', 14, .9], [400, 300, 'venus', 30, .5], [560, 1500, 'tierra', 34, .35], [720, 700, 'marte', 26, .25]].forEach(([d, ang, tipo, r, w]) => {
    const a = ang * Math.PI / 180 + t * w * .2, x = -120 + Math.cos(a) * (d + 200), y = 960 + Math.sin(a) * (d + 200) * .9;
    s += `<ellipse cx="-120" cy="960" rx="${d + 200}" ry="${(d + 200) * .9}" fill="none" stroke="#FBF4E6" stroke-width="3" stroke-dasharray="10 14" opacity=".35"/>` + G(x, y, 1, planeta(tipo, r, t)); });
  s += G(930, 300, 1, `${planeta('venus', 70)}<ellipse rx="130" ry="26" fill="none" stroke="${INK}" stroke-width="10" transform="rotate(-18)"/><ellipse rx="130" ry="26" fill="none" stroke="#F7DC9C" stroke-width="5" transform="rotate(-18)"/>`); // Saturno
  return s;
}
// ---- Consultorio (salud, médico) ----
function consultorio(t) {
  let s = `<rect width="${W}" height="${H}" fill="#DCEBF0"/><rect y="1480" width="${W}" height="440" fill="#B7CED6"/><path d="M0,1480 L${W},1480" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="0" y="900" width="${W}" height="20" fill="#9CC8E6"/>`;
  // camilla
  s += `<rect x="80" y="1250" width="520" height="70" rx="20" fill="#5FA8A0" stroke="${INK}" stroke-width="6"/><rect x="80" y="1250" width="520" height="22" rx="10" fill="#FBF4E6" stroke="${INK}" stroke-width="5"/><rect x="120" y="1320" width="24" height="160" fill="#8F96A8" stroke="${INK}" stroke-width="5"/><rect x="540" y="1320" width="24" height="160" fill="#8F96A8" stroke="${INK}" stroke-width="5"/>`;
  // tabla de la vista y cruz de primeros auxilios (cruz verde para no usar el emblema de la Cruz Roja)
  s += `<rect x="700" y="260" width="260" height="380" rx="12" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/>` + ['E', 'F P', 'T O Z', 'L P E D'].map((r, i) => big(r, 830, 360 + i * 80, 60 - i * 10, INK, 0)).join('');
  s += `<rect x="120" y="300" width="200" height="200" rx="30" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/><path d="M220,340 L220,460 M160,400 L280,400" stroke="#6DB37A" stroke-width="34" stroke-linecap="round"/>`;
  // pantalla de latidos
  const ph = (t * .6) % 1; let p = 'M760,1150'; for (let x = 0; x <= 220; x += 10) { const k = ((x / 220) + ph) % 1; p += ` L${760 + x},${(1150 - (k > .45 && k < .55 ? Math.sin((k - .45) / .1 * Math.PI * 2) * 50 : 0)).toFixed(1)}`; }
  s += `<rect x="740" y="1060" width="260" height="180" rx="16" fill="#2E3250" stroke="${INK}" stroke-width="7"/><path d="${p}" stroke="#7CC26A" stroke-width="6" fill="none"/>`;
  return s;
}

// ---- Ep15 · Cielos con aurora (noche polar y desierto de México) ----
// cortina de aurora: rayos verticales que ondulan; abajo un color y arriba otro
function _cortinaAurora(t, yBase, h, colBajo, colAlto, seed = 1, amp = 60, op = 1) {
  let s = ''; const ph = seed * 1.7;
  for (let x = -20; x <= W + 20; x += 13) {
    const y = yBase + Math.sin(x * .006 + t * .5 + ph) * amp + Math.sin(x * .017 - t * .9 + ph) * amp * .35;
    const k = .55 + .45 * Math.sin(x * .03 + t * 1.6 + ph), hh = h * (.6 + .4 * k);
    s += `<path d="M${x},${y.toFixed(1)} L${x},${(y - hh * .55).toFixed(1)}" stroke="${colBajo}" stroke-width="15" stroke-linecap="round" opacity="${(.55 * k * op).toFixed(2)}"/>`
      + `<path d="M${x},${(y - hh * .5).toFixed(1)} L${x},${(y - hh).toFixed(1)}" stroke="${colAlto}" stroke-width="15" stroke-linecap="round" opacity="${(.35 * k * op).toFixed(2)}"/>`;
  }
  let p = ''; for (let x = -20; x <= W + 20; x += 30) p += `${p ? 'L' : 'M'}${x},${(yBase + Math.sin(x * .006 + t * .5 + ph) * amp + Math.sin(x * .017 - t * .9 + ph) * amp * .35).toFixed(1)}`;
  return s + `<path d="${p}" stroke="#E6FBE0" stroke-width="7" fill="none" opacity="${(.5 * op).toFixed(2)}" stroke-linecap="round"/>`;
}
function _estrellasNoche(t, n = 70, y1 = 1100, seed = 52) {
  const r = rnd(seed); let s = '';
  for (let i = 0; i < n; i++) { const x = r() * W, y = r() * y1, k = .4 + .6 * (.5 + .5 * Math.sin(t * (1 + r() * 2) + i)); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.5 + r() * 2.5).toFixed(1)}" fill="#FBF4E6" opacity="${k.toFixed(2)}"/>`; }
  return s;
}
// Noche polar con aurora verde (y un toque rojo arriba)
function polarNoche(t) {
  let s = _bandas(['#121838', '#16204A', '#1B2A57', '#213563', '#28406E'], 0, 1300) + _estrellasNoche(t);
  s += _cortinaAurora(t, 620, 420, '#7CE0A0', '#C9506F', 1, 70) + _cortinaAurora(t, 860, 300, '#5FD0B0', '#9B7AD9', 3, 50, .8);
  s += _colina(1150, 160, '#C9D8EA', 2.2) + _colina(1320, 110, '#DCE6F2', 4.1) + `<rect x="-20" y="1450" width="${W + 40}" height="490" fill="#E6EEF7"/>`;
  for (const [x, y, k] of [[170, 1310, 1], [910, 1270, .8], [790, 1330, .6]]) s += G(x, y, k, `<path d="M0,-260 L-110,0 L110,0Z" fill="#2E5A5E" stroke="${INK}" stroke-width="5"/><path d="M0,-260 L-40,-170 L40,-170Z" fill="#E6EEF7"/><path d="M0,0 L0,40" stroke="#5E4A3A" stroke-width="22"/>`);
  return s;
}
// Desierto del norte de México de noche, con aurora roja y rosa (como en mayo de 2024)
function desiertoNoche(t) {
  let s = _bandas(['#1A1638', '#241A46', '#33204F', '#472556', '#5A2B58'], 0, 1300) + _estrellasNoche(t, 60, 900, 61);
  s += _cortinaAurora(t, 700, 520, '#E8637A', '#B079C9', 2, 80) + _cortinaAurora(t, 900, 300, '#F2A7B5', '#C9506F', 5, 40, .7);
  s += _colina(1080, 140, '#3E2A4A', 1.4, t, false) + _colina(1220, 120, '#4E3350', 2.7) + `<rect x="-20" y="1400" width="${W + 40}" height="540" fill="#3A2840"/>`;
  const saguaro = (x, y, k) => G(x, y, k, `<path d="M0,0 L0,-260 M0,-120 Q-70,-120 -70,-190 L-70,-210 M0,-160 Q60,-160 60,-220 L60,-240" stroke="${INK}" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M0,0 L0,-260 M0,-120 Q-70,-120 -70,-190 L-70,-210 M0,-160 Q60,-160 60,-220 L60,-240" stroke="#2C3A3A" stroke-width="34" fill="none" stroke-linecap="round"/>`);
  return s + saguaro(150, 1420, 1.1) + saguaro(930, 1380, .8) + saguaro(760, 1300, .45);
}

// ---- Kit v3 · fondos con profundidad (capas de estrellas que se desplazan a distinta velocidad) ----
// Dejan libre la esquina de abajo a la derecha, donde TikTok pone sus botones.
function _capasEstrellas(t, vel = 1, seed = 70) {
  let s = ''; [[60, 2, 6, .45], [35, 3.2, 16, .7], [14, 4.6, 34, 1]].forEach(([n, r0, v, op], c) => {
    const R = rnd(seed + c * 13); for (let i = 0; i < n; i++) { const x = ((R() * (W + 60) - t * v * vel) % (W + 60) + W + 60) % (W + 60) - 30, y = R() * H, tw = .6 + .4 * Math.sin(t * (1.5 + R() * 2) + i);
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r0 * (.6 + .5 * R())).toFixed(1)}" fill="#FBF4E6" opacity="${(op * tw).toFixed(2)}"/>`; } });
  return s;
}
// variante: 'nebulosa' (nubes de color), 'galaxia' (espiral que gira al fondo), 'orbita' (la curva de la Tierra abajo, vista desde órbita)
function espacioProfundo(t, variante = 'nebulosa') {
  const cols = { nebulosa: ['#141634', '#1B1A44', '#241D52', '#2C2059'], galaxia: ['#0F1636', '#132045', '#182A55', '#1E3363'], orbita: ['#0E1430', '#121B3E', '#16244D', '#1B2D5C'] }[variante];
  let s = _bandas(cols, 0, H);
  if (variante === 'nebulosa') s += G(700, 520, 1.6, nebulosa(t, 300), 0, .9) + G(260, 1250, 1.1, nebulosa(t + 7, 260), 0, .55);
  if (variante === 'galaxia') s += G(720, 560, 1.3, galaxia(t * .5, 300), -18, .8);
  s += _capasEstrellas(t);
  if (variante === 'orbita') {
    s += `<circle cx="300" cy="3150" r="1700" fill="#9EC9F0" opacity=".25"/><circle cx="300" cy="3150" r="1660" fill="#4F8FD6"/>`;
    const R = rnd(5); for (let i = 0; i < 5; i++) { const a = -1.9 + i * .16 + t * .004, q = 1660; s += `<g transform="translate(${(300 + Math.cos(a) * q * .97).toFixed(1)},${(3150 + Math.sin(a) * q * .97).toFixed(1)}) rotate(${(a * 57.3 + 90).toFixed(1)})">${_mancha(0, 30, 120 + R() * 80, 40, i + 2, '#7CC26A')}</g>`; }
    s += `<path d="M-200,1560 Q300,1420 1280,1640" stroke="#F4F1EA" stroke-width="16" fill="none" opacity=".35" stroke-linecap="round"/>`
      + `<circle cx="300" cy="3150" r="1660" fill="none" stroke="#CFEAF8" stroke-width="10" opacity=".8"/>`;
  }
  return s;
}
// Torrente sanguíneo: el fondo "dentro del cuerpo" con glóbulos que pasan en tres capas (da movimiento constante)
function cuerpoVivo(t) {
  let s = _bandas(['#5A1E2A', '#6A2230', '#7A2836', '#86303C'], 0, H);
  [[10, .5, 26, .35], [8, .8, 60, .6], [5, 1.3, 120, .9]].forEach(([n, k, v, op], c) => { const R = rnd(40 + c * 7);
    for (let i = 0; i < n; i++) { const x = ((R() * (W + 300) + t * v) % (W + 300)) - 150, y = R() * H, rot = R() * 180 + t * 20 * (R() - .5);
      s += `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${k})" opacity="${op}"><ellipse rx="46" ry="34" fill="#C9534A" stroke="${INK}" stroke-width="4"/><ellipse rx="22" ry="14" fill="#A93D37"/></g>`; } });
  return s;
}
