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
