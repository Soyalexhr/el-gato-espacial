// Utilería: personajes y objetos para las ideas pendientes. Cada función dibuja centrada en (0,0); se coloca con G(x, y, escala, ...).
// Requiere base.js y gato.mjs cargados antes.

// ---- Gato visto de perfil (para diagramas, por ejemplo el reflejo de caer de pie) ----
function gatoPerfil(t = 0, pose = 'parado') { // pose: 'parado' | 'boca_arriba' | 'girando'
  const tail = `<path d="M-90,-10 C-150,-20 -160,-90 -130,-120" stroke="${INK}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M-90,-10 C-150,-20 -160,-90 -130,-120" stroke="#E9914F" stroke-width="17" fill="none" stroke-linecap="round"/>`;
  const legs = [-60, -30, 40, 70].map((x, i) => `<rect x="${x - 11}" y="0" width="22" height="${pose === 'parado' ? 62 : 48}" rx="11" fill="#E9914F" stroke="${INK}" stroke-width="5" transform="rotate(${pose === 'girando' ? (i < 2 ? 25 : -25) : 0} ${x} 0)"/>`).join('');
  const body = `<ellipse cx="0" cy="-10" rx="105" ry="52" fill="#E9914F" stroke="${INK}" stroke-width="6"/>
    <path d="M-50,-58 L-44,-30 M-10,-62 L-8,-34 M30,-60 L28,-32" stroke="#C66A33" stroke-width="7" stroke-linecap="round"/>`;
  const head = `<g transform="translate(110,-60)"><path d="M-30,-30 L-36,-82 L4,-46Z M20,-38 L36,-86 L44,-34Z" fill="#E9914F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle r="50" fill="#E9914F" stroke="${INK}" stroke-width="6"/><ellipse cx="34" cy="14" rx="24" ry="16" fill="#FBF4E6"/>
    <circle cx="20" cy="-8" r="8" fill="${INK}"/><path d="M50,8 L58,4" stroke="#C9667A" stroke-width="6" stroke-linecap="round"/>
    <path d="M40,22 L90,16 M40,28 L88,34" stroke="${INK}" stroke-width="3"/></g>`;
  return tail + legs + body + head;
}
// ---- Animales ----
function pez(col = '#F2C14E', t = 0) {
  const w = Math.sin(t * 8) * 10;
  return `<path d="M-70,0 L${-120},${-40 + w} L${-120},${40 + w}Z" fill="${col}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse rx="90" ry="54" fill="${col}" stroke="${INK}" stroke-width="6"/><path d="M-10,-50 Q10,-90 40,-48" fill="${col}" stroke="${INK}" stroke-width="5"/>
    <path d="M10,-30 Q0,0 10,30" stroke="${INK}" stroke-width="4" fill="none" opacity=".6"/>
    <circle cx="48" cy="-12" r="14" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/><circle cx="52" cy="-12" r="7" fill="${INK}"/>
    <path d="M70,18 Q80,24 88,16" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
}
function avestruz(t = 0, cabezaEnTierra = false) {
  const neck = cabezaEnTierra ? 'M30,-60 Q120,-40 150,80' : 'M30,-60 Q40,-200 70,-260';
  const head = cabezaEnTierra ? `<ellipse cx="152" cy="92" rx="24" ry="16" fill="#D8C48E" stroke="${INK}" stroke-width="4"/>` :
    `<g transform="translate(72,-270)"><ellipse rx="30" ry="24" fill="#B9B4C8" stroke="${INK}" stroke-width="5"/><path d="M24,-2 L62,6 L24,12Z" fill="#E9914F" stroke="${INK}" stroke-width="4"/><circle cx="6" cy="-6" r="6" fill="${INK}"/></g>`;
  return `<path d="M-30,40 L-40,200 M30,40 L46,200" stroke="#E9C9A0" stroke-width="16" stroke-linecap="round"/><path d="M-30,40 L-40,200 M30,40 L46,200" stroke="${INK}" stroke-width="4" fill="none" opacity=".0"/>
    <path d="M-62,200 L-20,200 M24,200 L70,200" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="0" cy="-10" rx="120" ry="80" fill="#3A3540" stroke="${INK}" stroke-width="6"/><path d="M-110,-30 Q-160,-60 -140,0 Q-170,10 -120,30" fill="#FBF4E6" stroke="${INK}" stroke-width="5"/>
    <path d="${neck}" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${neck}" stroke="#E9C9A0" stroke-width="20" fill="none" stroke-linecap="round"/>${head}`;
}
function pulpo(t = 0, corazones = false) {
  let arms = ''; for (let i = 0; i < 8; i++) { const x0 = -90 + i * 26, sw = Math.sin(t * 3 + i) * 30;
    arms += `<path d="M${x0},40 Q${x0 + sw},140 ${x0 - sw * .5 + (i - 3.5) * 14},230" stroke="${INK}" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M${x0},40 Q${x0 + sw},140 ${x0 - sw * .5 + (i - 3.5) * 14},230" stroke="#B079C9" stroke-width="22" fill="none" stroke-linecap="round"/>`; }
  let s = arms + `<path d="M-120,50 Q-130,-170 0,-180 Q130,-170 120,50 Q0,80 -120,50Z" fill="#B079C9" stroke="${INK}" stroke-width="6"/>
    <circle cx="-40" cy="-20" r="20" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/><circle cx="40" cy="-20" r="20" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/>
    <circle cx="-36" cy="-16" r="10" fill="${INK}"/><circle cx="44" cy="-16" r="10" fill="${INK}"/><path d="M-14,16 Q0,28 14,16" stroke="${INK}" stroke-width="5" fill="none"/>
    <circle cx="-60" cy="-90" r="12" fill="#C99AE0"/><circle cx="50" cy="-110" r="8" fill="#C99AE0"/>`;
  if (corazones) { const b = 1 + .12 * Math.max(0, Math.sin(t * 6)); for (const [x, y] of [[-55, -110], [0, -130], [55, -110]]) s += G(x, y, b, `<path d="M0,16 C-26,0 -16,-20 0,-8 C16,-20 26,0 0,16Z" fill="#D9645A" stroke="${INK}" stroke-width="4"/>`); }
  return s;
}
// ---- Cuerpo ----
function pulmonesDiafragma(inflado = 0, hipo = 0) { // hipo: sacudida del diafragma 0..1
  const k = 1 + .25 * inflado, dy = -30 * inflado + 26 * hipo;
  return `<g transform="scale(${k.toFixed(3)})"><path d="M-12,-90 L-12,-20 M12,-90 L12,-20" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M-20,-30 Q-60,-70 -100,-20 Q-130,60 -90,110 Q-40,130 -20,80Z" fill="#EE9AA6" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M20,-30 Q60,-70 100,-20 Q130,60 90,110 Q40,130 20,80Z" fill="#EE9AA6" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>
    <path d="M-170,${170 + dy} Q0,${60 + dy} 170,${170 + dy}" stroke="${INK}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-170,${170 + dy} Q0,${60 + dy} 170,${170 + dy}" stroke="#D9645A" stroke-width="13" fill="none" stroke-linecap="round"/>`;
}
function termometro(nivel, col = '#D9645A') { // nivel 0..1
  const h = 300;
  return `<rect x="-34" y="${-h - 30}" width="68" height="${h + 40}" rx="34" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/>
  <rect x="-16" y="${(-30 - (h - 40) * nivel).toFixed(1)}" width="32" height="${(40 + (h - 40) * nivel).toFixed(1)}" rx="16" fill="${col}"/>
  <circle cx="0" cy="40" r="58" fill="${col}" stroke="${INK}" stroke-width="7"/>
  ${[0, 1, 2, 3, 4].map(i => `<path d="M34,${-60 - i * 55} L54,${-60 - i * 55}" stroke="${INK}" stroke-width="5"/>`).join('')}`;
}
function termostatoCerebro(valor = 37) { // el "termostato" del hipotálamo, con perilla
  const a = -120 + (valor - 35) / 6 * 240;
  return `<circle r="120" fill="#FBF4E6" stroke="${INK}" stroke-width="8"/><path d="M-90,60 A110,110 0 1,1 90,60" stroke="#9CC8E6" stroke-width="18" fill="none"/>
    <path d="M60,-80 A110,110 0 0,1 90,60" stroke="#D9645A" stroke-width="18" fill="none"/>
    <path d="M0,0 L${(Math.sin(a * Math.PI / 180) * 90).toFixed(1)},${(-Math.cos(a * Math.PI / 180) * 90).toFixed(1)}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><circle r="14" fill="${INK}"/>
    ${big(valor.toFixed(1) + '°', 0, 80, 46, '#F2C14E', 8)}`;
}
function despertador(hora = 7, t = 0, sonando = false) {
  const sh = sonando ? Math.sin(t * 60) * 6 : 0, a = (hora % 12) / 12 * 360, m = (hora % 1) * 360;
  return `<g transform="rotate(${sh.toFixed(1)})"><circle cx="-70" cy="-90" r="34" fill="#F2C14E" stroke="${INK}" stroke-width="6"/><circle cx="70" cy="-90" r="34" fill="#F2C14E" stroke="${INK}" stroke-width="6"/>
    <path d="M-60,100 L-80,140 M60,100 L80,140" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <circle r="120" fill="#D9645A" stroke="${INK}" stroke-width="8"/><circle r="96" fill="#FBF4E6" stroke="${INK}" stroke-width="5"/>
    <path d="M0,0 L0,-52" stroke="${INK}" stroke-width="10" stroke-linecap="round" transform="rotate(${a})"/><path d="M0,0 L0,-78" stroke="${INK}" stroke-width="6" stroke-linecap="round" transform="rotate(${m})"/><circle r="9" fill="${INK}"/></g>`;
}
function cama() {
  return `<rect x="-260" y="40" width="520" height="56" rx="16" fill="#8A5A3A" stroke="${INK}" stroke-width="6"/><rect x="-260" y="-150" width="56" height="300" rx="14" fill="#8A5A3A" stroke="${INK}" stroke-width="6"/>
    <rect x="-190" y="-40" width="160" height="76" rx="32" fill="#FBF4E6" stroke="${INK}" stroke-width="6"/><path d="M-190,20 Q0,-30 260,10 L260,110 Q0,130 -190,110Z" fill="#E9914F" stroke="${INK}" stroke-width="6"/>`;
}
function regla(marca = .5) { // regla de estatura con una marca móvil 0..1
  let s = `<rect x="-50" y="-420" width="100" height="840" rx="12" fill="#F2C14E" stroke="${INK}" stroke-width="7"/>`;
  for (let i = 0; i <= 20; i++) s += `<path d="M-50,${-400 + i * 40} L${i % 5 ? -20 : 0},${-400 + i * 40}" stroke="${INK}" stroke-width="5"/>`;
  return s + `<path d="M-90,${(400 - 800 * marca).toFixed(1)} L90,${(400 - 800 * marca).toFixed(1)}" stroke="#D9645A" stroke-width="10" stroke-linecap="round"/>`;
}
function columna(comprimida = 0) { // vértebras que se aplastan un poco durante el día
  let s = ''; const gap = 22 - 14 * comprimida;
  for (let i = 0; i < 7; i++) { const y = -300 + i * (64 + gap);
    s += `<rect x="-60" y="${y.toFixed(1)}" width="120" height="64" rx="18" fill="#FBF4E6" stroke="${INK}" stroke-width="6"/>`;
    if (i < 6) s += `<rect x="-46" y="${(y + 64).toFixed(1)}" width="92" height="${gap.toFixed(1)}" rx="6" fill="#9CC8E6" stroke="${INK}" stroke-width="4"/>`; }
  return s;
}
// ---- Espacio ----
function planeta(tipo = 'tierra', r = 120, t = 0) {
  const P = { tierra: ['#4F8FD6', '#6FAE6C'], venus: ['#E8B35C', '#F7DC9C'], marte: ['#C46A3D', '#A4553A'], sol: ['#F7D774', '#F2C14E'], luna: ['#CFD3EA', '#B9B4C8'] }[tipo];
  let s = tipo === 'sol' ? `<circle r="${r * 1.7}" fill="url(#glow)" opacity=".6"/>` : '';
  s += `<circle r="${r}" fill="${P[0]}" stroke="${INK}" stroke-width="${r * .05}"/>`;
  if (tipo === 'tierra') s += `<path d="M${-r * .6},${-r * .3} q${r * .3},${-r * .3} ${r * .6},${-r * .1} q${r * .1},${r * .3} ${-r * .2},${r * .5}Z M${r * .2},${r * .2} q${r * .3},${-r * .1} ${r * .4},${r * .3} q${-r * .2},${r * .3} ${-r * .4},${r * .1}Z" fill="${P[1]}" stroke="${INK}" stroke-width="${r * .03}"/>`;
  if (tipo === 'venus') for (let i = -2; i <= 2; i++) s += `<path d="M${-r * .9},${i * r * .3} Q0,${i * r * .3 + r * .12} ${r * .9},${i * r * .3}" stroke="${P[1]}" stroke-width="${r * .1}" fill="none" stroke-linecap="round"/>`;
  if (tipo === 'marte' || tipo === 'luna') for (const [x, y, k] of [[-.35, -.3, .18], [.3, .1, .22], [-.1, .45, .13]]) s += `<circle cx="${x * r}" cy="${y * r}" r="${k * r}" fill="${P[1]}" stroke="${INK}" stroke-width="${r * .025}"/>`;
  if (tipo === 'sol') for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + t * .3; s += `<path d="M${Math.cos(a) * r * 1.15},${Math.sin(a) * r * 1.15} L${Math.cos(a) * r * 1.45},${Math.sin(a) * r * 1.45}" stroke="#F2C14E" stroke-width="${r * .1}" stroke-linecap="round"/>`; }
  return s + `<path d="M${-r * .55},${-r * .45} Q${-r * .4},${-r * .7} ${-r * .1},${-r * .75}" stroke="#FBF4E6" stroke-width="${r * .08}" fill="none" stroke-linecap="round" opacity=".6"/>`;
}
function filete(t = 0) { // "huele a carne asada"
  let s = `<ellipse cx="0" cy="20" rx="160" ry="40" fill="#E6E1EF" stroke="${INK}" stroke-width="6"/>
    <path d="M-110,10 Q-120,-60 -30,-70 Q60,-90 110,-40 Q140,10 90,30 Q0,50 -110,10Z" fill="#9C4A3A" stroke="${INK}" stroke-width="6"/>
    <path d="M-60,-20 L60,-50 M-50,10 L80,-20" stroke="#6E2E26" stroke-width="10" stroke-linecap="round"/><path d="M60,-50 Q90,-40 96,-10" stroke="#FBF4E6" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 3; i++) { const p = (t * .6 + i / 3) % 1; s += `<path d="M${-40 + i * 40},${-90 - p * 120} q20,-20 0,-40 q-20,-20 0,-40" stroke="#FBF4E6" stroke-width="8" fill="none" stroke-linecap="round" opacity="${(1 - p).toFixed(2)}"/>`; }
  return s;
}
function nariz(t = 0) { // nariz olfateando, con líneas de olor
  let s = `<path d="M-60,40 Q-70,-40 0,-60 Q70,-40 60,40 Q0,70 -60,40Z" fill="#EE9AA6" stroke="${INK}" stroke-width="6"/><ellipse cx="-22" cy="22" rx="12" ry="9" fill="#C9667A"/><ellipse cx="22" cy="22" rx="12" ry="9" fill="#C9667A"/>`;
  for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; s += `<path d="M${-80 - p * 80},${-20 + i * 30} q-20,-12 -40,0" stroke="#F2C14E" stroke-width="6" fill="none" stroke-linecap="round" opacity="${(1 - p).toFixed(2)}"/>`; }
  return s;
}
function lupa() {
  return `<path d="M60,60 L150,150" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M60,60 L150,150" stroke="#8A5A3A" stroke-width="22" stroke-linecap="round"/>
    <circle r="90" fill="#CFEAF3" fill-opacity=".55" stroke="${INK}" stroke-width="14"/><path d="M-50,-30 Q-40,-60 -10,-66" stroke="#FBF4E6" stroke-width="10" fill="none" stroke-linecap="round"/>`;
}

// ================= Utilería nueva (para ep14+) =================
// ---- Cuerpo ----
function globuloRojo(r = 28) { return `<ellipse rx="${r}" ry="${r * .8}" fill="#D9574F" stroke="${INK}" stroke-width="4"/><ellipse rx="${r * .5}" ry="${r * .36}" fill="#B8433D"/>`; }
function plaqueta(r = 22, seed = 0) { let p = ''; for (let i = 0; i <= 8; i++) { const a = i / 8 * 6.283, k = 1 + .18 * Math.sin(a * 3 + seed); p += `${i ? 'L' : 'M'}${(Math.cos(a) * r * 1.25 * k).toFixed(1)},${(Math.sin(a) * r * .85 * k).toFixed(1)}`; }
  return `<path d="${p}Z" fill="#F4C84A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="${-r * .32}" cy="${-r * .1}" r="${r * .13}" fill="${INK}"/><circle cx="${r * .32}" cy="${-r * .1}" r="${r * .13}" fill="${INK}"/>`; }
function globuloBlanco(r = 70, t = 0) { let p = ''; for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, k = 1 + .06 * Math.sin(a * 5 + t * 3); p += `${i ? 'L' : 'M'}${(Math.cos(a) * r * k).toFixed(1)},${(Math.sin(a) * r * k).toFixed(1)}`; }
  return `<path d="${p}Z" fill="#F6F0F5" stroke="${INK}" stroke-width="5"/><path d="M${-r * .45},${r * .35} Q${-r * .2},${r * .1} 0,${r * .4} Q${r * .2},${r * .1} ${r * .45},${r * .38}" stroke="#B79CE0" stroke-width="${r * .18}" fill="none" stroke-linecap="round"/>
  <path d="M${-r * .45},${-r * .42} L${-r * .12},${-r * .3} M${r * .45},${-r * .42} L${r * .12},${-r * .3}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="${-r * .28}" cy="${-r * .12}" r="${r * .1}" fill="${INK}"/><circle cx="${r * .28}" cy="${-r * .12}" r="${r * .1}" fill="${INK}"/>`; }
function bacteriaProp(r = 30, t = 0) { return `<path d="M${-r * 1.3},${-r * .2} q${-r * .5},${-r * .6 + Math.sin(t * 9) * 8} ${-r * .9},${-r * .2}" stroke="${INK}" stroke-width="3" fill="none"/><rect x="${-r * 1.3}" y="${-r * .55}" width="${r * 2.6}" height="${r * 1.1}" rx="${r * .55}" fill="#8BC34A" stroke="${INK}" stroke-width="4"/><circle cx="${r * .4}" cy="${-r * .1}" r="${r * .12}" fill="${INK}"/><circle cx="${r * .85}" cy="${-r * .1}" r="${r * .12}" fill="${INK}"/>`; }
function cerebroProp(brillo = 0) {
  let s = `<path d="M-150,40 Q-180,-60 -100,-110 Q-40,-160 30,-140 Q120,-150 160,-70 Q200,10 140,70 Q60,120 -30,100 Q-120,110 -150,40Z" fill="#F2A7B5" stroke="${INK}" stroke-width="8"/>`;
  for (const d of ['M-110,-40 Q-70,-80 -30,-40', 'M10,-100 Q50,-60 10,-20', 'M60,10 Q110,-20 140,30', 'M-90,50 Q-40,20 0,60']) s += `<path d="${d}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
  return s + (brillo > 0 ? `<circle cx="10" cy="40" r="${40 * brillo + 20}" fill="url(#glow)"/>` : '') + `<path d="M-20,100 Q-10,160 20,170 Q40,160 30,100Z" fill="#E58E9E" stroke="${INK}" stroke-width="6"/>`;
}
function corazonProp(latido = 0) { const k = 1 + .08 * latido; return `<g transform="scale(${k.toFixed(3)})"><path d="M-20,-110 L-20,-150 M20,-110 Q30,-150 60,-150" stroke="${INK}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-20,-110 L-20,-150 M20,-110 Q30,-150 60,-150" stroke="#C96F6A" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M0,120 C-150,40 -130,-110 -40,-110 Q0,-110 10,-80 Q30,-120 80,-110 C150,-90 140,40 0,120Z" fill="#D9645A" stroke="${INK}" stroke-width="8"/><path d="M-60,-60 Q-80,-20 -60,20" stroke="#EE9AA6" stroke-width="10" fill="none" stroke-linecap="round"/></g>`; }
function estomagoProp(lleno = .5) { const s = .8 + .25 * lleno; return `<g transform="scale(${s.toFixed(3)})"><path d="M-40,-110 Q-30,-60 -70,-20 Q-130,60 -40,110 Q60,140 110,60 Q140,0 90,-30 Q40,-50 10,-20 Q0,-70 0,-110Z" fill="#EE9AA6" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-60,40 Q0,70 60,30" stroke="#C9667A" stroke-width="8" fill="none" stroke-linecap="round"/></g>`; }
function ojoProp(mirada = 0) { const m = mirada * 30; return `<ellipse rx="120" ry="70" fill="#FBF4E6" stroke="${INK}" stroke-width="8"/><circle cx="${m}" r="46" fill="#7CC26A" stroke="${INK}" stroke-width="5"/><circle cx="${m}" r="20" fill="${INK}"/><circle cx="${m - 14}" cy="-18" r="9" fill="#FBF4E6"/>`; }
function diente(sano = true) { return `<path d="M-70,-90 Q-80,-130 -40,-130 Q0,-110 40,-130 Q80,-130 70,-90 Q60,0 40,80 Q30,120 15,80 L0,30 L-15,80 Q-30,120 -40,80 Q-60,0 -70,-90Z" fill="#FBF8F0" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${sano ? `<path d="M-40,-100 Q-30,-112 -14,-110" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round"/>` : `<circle cx="20" cy="-70" r="20" fill="#5E4A3A"/>`}`; }
function hueso() { const e = x => `<circle cx="${x}" cy="-22" r="30" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/><circle cx="${x}" cy="22" r="30" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/>`; return `${e(-140)}${e(140)}<rect x="-150" y="-26" width="300" height="52" fill="#FBF4E6"/><path d="M-130,-26 L130,-26 M-130,26 L130,26" stroke="${INK}" stroke-width="7"/>`; }
function estornudo(t, k = 1) { let s = ''; const r = rnd(7); for (let i = 0; i < 26; i++) { const a = -.5 + r() * 1, d = (40 + r() * 360) * k, sz = 4 + r() * 9; s += `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d * .6).toFixed(1)}" r="${sz.toFixed(1)}" fill="#9CC8E6" stroke="${INK}" stroke-width="2" opacity="${(1 - k * .3).toFixed(2)}"/>`; } return s + big('¡ACHÚ!', 120 * k, -120, 60, '#FBF4E6', 8); }
// ---- Ciencia ----
function microscopio() { return `<rect x="-120" y="150" width="240" height="40" rx="14" fill="#5E6475" stroke="${INK}" stroke-width="7"/><path d="M60,150 Q120,40 40,-60" stroke="${INK}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M60,150 Q120,40 40,-60" stroke="#8F96A8" stroke-width="22" fill="none" stroke-linecap="round"/>
  <rect x="-90" y="40" width="160" height="22" rx="6" fill="#B9B4C8" stroke="${INK}" stroke-width="5"/><g transform="rotate(-25 0 -60)"><rect x="-30" y="-190" width="60" height="170" rx="14" fill="#E6E1EF" stroke="${INK}" stroke-width="7"/><rect x="-22" y="-215" width="44" height="30" rx="8" fill="#5E6475" stroke="${INK}" stroke-width="5"/><rect x="-18" y="-25" width="36" height="40" rx="6" fill="#5E6475" stroke="${INK}" stroke-width="5"/></g>`; }
function matraz(col = '#7CC26A', t = 0) { let b = ''; for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; b += `<circle cx="${Math.sin(p * 8 + i) * 12}" cy="${-120 - p * 110}" r="${7 + i * 2}" fill="none" stroke="${col}" stroke-width="4" opacity="${(1 - p).toFixed(2)}"/>`; }
  return `${b}<path d="M-25,-120 L-25,-50 L-100,90 Q-104,110 -80,110 L80,110 Q104,110 100,90 L25,-50 L25,-120Z" fill="#FBF4E6" fill-opacity=".7" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-70,40 L70,40 L98,96 Q100,108 80,108 L-80,108 Q-100,108 -98,96Z" fill="${col}"/><rect x="-34" y="-136" width="68" height="20" rx="6" fill="#B9B4C8" stroke="${INK}" stroke-width="5"/>`; }
function adn(t = 0, h = 420) { let s = ''; for (let i = 0; i <= 16; i++) { const y = -h / 2 + i * h / 16, a = i * .55 + t * 2, x1 = Math.sin(a) * 90, x2 = -x1;
  s += `<path d="M${x1.toFixed(1)},${y} L${x2.toFixed(1)},${y}" stroke="${i % 2 ? '#F2C14E' : '#7CC26A'}" stroke-width="8" stroke-linecap="round"/>`; }
  let p1 = '', p2 = ''; for (let i = 0; i <= 32; i++) { const y = -h / 2 + i * h / 32, a = i * .275 + t * 2; p1 += `${i ? 'L' : 'M'}${(Math.sin(a) * 90).toFixed(1)},${y.toFixed(1)}`; p2 += `${i ? 'L' : 'M'}${(-Math.sin(a) * 90).toFixed(1)},${y.toFixed(1)}`; }
  return s + `<path d="${p1}" stroke="#D9645A" stroke-width="14" fill="none" stroke-linecap="round"/><path d="${p2}" stroke="#4F8FD6" stroke-width="14" fill="none" stroke-linecap="round"/>`; }
function celula() { return `<ellipse rx="220" ry="170" fill="#BFE3D0" stroke="${INK}" stroke-width="8"/><circle cx="-20" cy="-10" r="62" fill="#B079C9" stroke="${INK}" stroke-width="6"/><circle cx="-10" cy="-20" r="18" fill="#7A5AC9"/>
  <ellipse cx="110" cy="60" rx="46" ry="22" fill="#E9914F" stroke="${INK}" stroke-width="5" transform="rotate(20 110 60)"/><ellipse cx="-120" cy="80" rx="40" ry="20" fill="#E9914F" stroke="${INK}" stroke-width="5"/>${[[100, -80], [140, -20], [-130, -60], [40, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#5FA8A0"/>`).join('')}`; }
function iman() { return `<path d="M-90,-80 L-90,20 A90,90 0 0,0 90,20 L90,-80 L40,-80 L40,20 A40,40 0 0,1 -40,20 L-40,-80Z" fill="#D9645A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><rect x="-90" y="-120" width="50" height="40" fill="#E6E1EF" stroke="${INK}" stroke-width="7"/><rect x="40" y="-120" width="50" height="40" fill="#E6E1EF" stroke="${INK}" stroke-width="7"/>`; }
function foco(encendido = 1) { return `${encendido ? `<circle cy="-40" r="${120 * encendido}" fill="url(#glow)"/>` : ''}<path d="M-60,-30 Q-90,-130 0,-140 Q90,-130 60,-30 Q36,0 32,40 L-32,40 Q-36,0 -60,-30Z" fill="${encendido ? '#FBE38A' : '#E6E1EF'}" stroke="${INK}" stroke-width="7"/><rect x="-34" y="40" width="68" height="50" rx="8" fill="#B9B4C8" stroke="${INK}" stroke-width="6"/><path d="M-20,0 L-10,-60 L10,-30 L20,-60 L30,0" stroke="${INK}" stroke-width="5" fill="none"/>`; }
// ---- Espacio ----
function cohete(t = 0, fuego = 1) { const f = 1 + .2 * Math.sin(t * 30); return `${fuego ? `<path d="M-34,150 Q0,${(150 + 140 * f * fuego).toFixed(0)} 34,150Z" fill="#F2C14E" stroke="${INK}" stroke-width="5"/><path d="M-18,150 Q0,${(150 + 80 * f * fuego).toFixed(0)} 18,150Z" fill="#D9645A"/>` : ''}
  <path d="M-60,90 L-110,160 L-60,140Z M60,90 L110,160 L60,140Z" fill="#D9645A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0,-200 Q70,-120 64,40 L60,150 L-60,150 L-64,40 Q-70,-120 0,-200Z" fill="#E6E1EF" stroke="${INK}" stroke-width="8"/>
  <path d="M0,-200 Q40,-160 52,-110 L-52,-110 Q-40,-160 0,-200Z" fill="#D9645A" stroke="${INK}" stroke-width="6"/><circle cy="-30" r="34" fill="#9CC8E6" stroke="${INK}" stroke-width="7"/>`; }
function agujeroNegro(t = 0) { let s = ''; for (let i = 0; i < 5; i++) { const r = 240 - i * 36, a = t * (20 + i * 12); s += `<ellipse rx="${r}" ry="${r * .32}" fill="none" stroke="${['#F2C14E', '#E9914F', '#D9645A', '#B079C9', '#7A5AC9'][i]}" stroke-width="${16 - i * 2}" transform="rotate(${-12 + Math.sin(a / 60) * 2})" opacity=".85"/>`; }
  return `<circle r="260" fill="url(#glow)" opacity=".5"/>${s}<circle r="110" fill="#0E0F1E" stroke="#F2C14E" stroke-width="6"/>`; }
function aurora(t = 0, w = 1000) { // cortinas de luz: rayos verticales + banda brillante con núcleo claro
  let s = ''; ['#7CC26A', '#5FA8A0', '#B079C9'].forEach((c, k) => { const yf = x => Math.sin(x * .008 + t * .8 + k) * 70 - k * 60; let p = `M${-w / 2},${yf(-w / 2).toFixed(1)}`;
    for (let x = -w / 2; x <= w / 2; x += 40) p += ` L${x},${yf(x).toFixed(1)}`;
    for (let x = -w / 2 + 15; x < w / 2; x += 30) { const y = yf(x), h = 150 + 60 * Math.sin(x * .05 + t * 2 + k); s += `<path d="M${x},${y.toFixed(1)} L${x},${(y + h).toFixed(1)}" stroke="${c}" stroke-width="16" stroke-linecap="round" opacity=".28"/>`; }
    s += `<path d="${p}" stroke="${c}" stroke-width="${60 - k * 12}" fill="none" stroke-linecap="round" opacity=".75"/><path d="${p}" stroke="#E6FBE0" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`; });
  return s; }
function estacionEspacial() { const panel = x => `<rect x="${x}" y="-70" width="150" height="140" fill="#4F8FD6" stroke="${INK}" stroke-width="5"/><path d="M${x + 50},-70 L${x + 50},70 M${x + 100},-70 L${x + 100},70 M${x},0 L${x + 150},0" stroke="#2E3250" stroke-width="4"/>`;
  return `${panel(-330)}${panel(180)}<path d="M-180,0 L180,0" stroke="#B9B4C8" stroke-width="16"/><rect x="-120" y="-50" width="240" height="100" rx="40" fill="#E6E1EF" stroke="${INK}" stroke-width="6"/><rect x="-40" y="-90" width="80" height="180" rx="34" fill="#D9D3C6" stroke="${INK}" stroke-width="6"/><circle cx="-70" r="14" fill="#9CC8E6" stroke="${INK}" stroke-width="4"/><circle cx="70" r="14" fill="#9CC8E6" stroke="${INK}" stroke-width="4"/>`; }
function satelite(t = 0) { return `<g transform="rotate(${(Math.sin(t) * 8).toFixed(1)})"><rect x="-200" y="-40" width="120" height="80" fill="#4F8FD6" stroke="${INK}" stroke-width="5"/><rect x="80" y="-40" width="120" height="80" fill="#4F8FD6" stroke="${INK}" stroke-width="5"/><path d="M-80,0 L80,0" stroke="#B9B4C8" stroke-width="10"/><rect x="-50" y="-50" width="100" height="100" rx="14" fill="#F2C14E" stroke="${INK}" stroke-width="6"/><path d="M0,-50 L0,-100 M-30,-120 Q0,-90 30,-120" stroke="${INK}" stroke-width="6" fill="none"/></g>`; }
// ---- Objetos cotidianos ----
function relojProp(t = 0, vel = 1) { const a = t * 360 * vel; return `<circle r="90" fill="#FBF4E6" stroke="${INK}" stroke-width="8"/><path d="M0,0 L0,-60" stroke="${INK}" stroke-width="9" stroke-linecap="round" transform="rotate(${a / 12})"/><path d="M0,0 L0,-78" stroke="#D9645A" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/><circle r="9" fill="${INK}"/>`; }
function celularProp() { return `<rect x="-80" y="-140" width="160" height="280" rx="26" fill="#2E3250" stroke="${INK}" stroke-width="8"/><rect x="-62" y="-110" width="124" height="210" rx="10" fill="#9CC8E6"/><circle cy="118" r="10" fill="#5E6475"/>`; }
function libro(col = '#5FA8A0') { return `<path d="M0,-90 Q-80,-120 -170,-90 L-170,100 Q-80,70 0,100 Q80,70 170,100 L170,-90 Q80,-120 0,-90Z" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/><path d="M0,-90 L0,100" stroke="${INK}" stroke-width="5"/>${[-60, -30, 0, 30].map(y => `<path d="M-140,${y} L-30,${y - 6} M30,${y - 6} L140,${y}" stroke="#B9B4C8" stroke-width="6"/>`).join('')}<path d="M-170,100 L-170,120 Q-80,92 0,122 Q80,92 170,120 L170,100" fill="${col}" stroke="${INK}" stroke-width="6"/>`; }
function manzana() { return `<path d="M0,-70 C-90,-110 -140,0 -90,80 C-60,130 -20,120 0,104 C20,120 60,130 90,80 C140,0 90,-110 0,-70Z" fill="#D9645A" stroke="${INK}" stroke-width="8"/><path d="M0,-70 Q6,-110 26,-124" stroke="#7A5A3A" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M10,-100 Q50,-130 70,-96 Q40,-80 10,-100Z" fill="#7CC26A" stroke="${INK}" stroke-width="5"/><path d="M-60,-30 Q-74,0 -64,30" stroke="#EE9AA6" stroke-width="10" fill="none" stroke-linecap="round"/>`; }
function vasoAgua(nivel = .7) { return `<path d="M-80,-120 L80,-120 L64,120 L-64,120Z" fill="#CFEAF3" fill-opacity=".45" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M${-80 + 16 * (1 - nivel)},${(120 - 240 * nivel).toFixed(1)} L${80 - 16 * (1 - nivel)},${(120 - 240 * nivel).toFixed(1)} L64,120 L-64,120Z" fill="#4F8FD6" opacity=".8"/>`; }
