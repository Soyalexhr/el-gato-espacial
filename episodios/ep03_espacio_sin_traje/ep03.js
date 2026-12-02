// Episodio 3 · Misión: espacio — ¿Qué te pasa en el espacio sin traje? Se carga después de base.js.

// ---------- Dibujos ----------
function dummy(t, inflate = 0, eyes = 'dot') { // maniquí de prueba
  const s = 1 + .16 * inflate, wob = inflate > 0 ? 1 + .03 * Math.sin(t * 9) * inflate : 1;
  let e = eyes === 'dizzy'
    ? [-28, 28].map(x => `<path d="M${x},-118 m-12,0 a12,12 0 1,1 12,12 a7,7 0 1,1 -7,-7" stroke="${INK}" stroke-width="5" fill="none" transform="rotate(${t * 300} ${x} -118)"/>`).join('')
    : `<circle cx="-28" cy="-118" r="9" fill="${INK}"/><circle cx="28" cy="-118" r="9" fill="${INK}"/>`;
  const mouth = eyes === 'dizzy' ? `<path d="M-16,-86 Q-8,-94 0,-86 Q8,-78 16,-86" stroke="${INK}" stroke-width="5" fill="none"/>` : `<path d="M-14,-88 Q0,-78 14,-88" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  return `<g transform="scale(${(s * wob).toFixed(3)},${(s / wob).toFixed(3)})">
    <rect x="-82" y="60" width="56" height="90" rx="26" fill="#EDE3D0" stroke="${INK}" stroke-width="6"/><rect x="26" y="60" width="56" height="90" rx="26" fill="#EDE3D0" stroke="${INK}" stroke-width="6"/>
    <rect x="-150" y="-40" width="70" height="44" rx="22" fill="#EDE3D0" stroke="${INK}" stroke-width="6" transform="rotate(-20 -115 -18)"/><rect x="80" y="-40" width="70" height="44" rx="22" fill="#EDE3D0" stroke="${INK}" stroke-width="6" transform="rotate(20 115 -18)"/>
    <rect x="-95" y="-60" width="190" height="150" rx="60" fill="#EDE3D0" stroke="${INK}" stroke-width="6"/>
    <circle cx="0" cy="12" r="30" fill="#F2C14E" stroke="${INK}" stroke-width="5"/><path d="M0,-18 L0,42 M-30,12 L30,12" stroke="${INK}" stroke-width="5"/><path d="M0,-18 A30,30 0 0,1 30,12 L0,12Z M0,42 A30,30 0 0,1 -30,12 L0,12Z" fill="${INK}"/>
    <circle cx="0" cy="-112" r="70" fill="#EDE3D0" stroke="${INK}" stroke-width="6"/>${e}${mouth}</g>`;
}
function thermo(level, col = '#D9645A') { // level 0..1
  const h = 300, top = -h;
  return `<rect x="-34" y="${top - 30}" width="68" height="${h + 40}" rx="34" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/>
  <rect x="-16" y="${(-30 - (h - 40) * level).toFixed(1)}" width="32" height="${(40 + (h - 40) * level).toFixed(1)}" rx="16" fill="${col}"/>
  <circle cx="0" cy="40" r="58" fill="${col}" stroke="${INK}" stroke-width="7"/>
  ${[0, 1, 2, 3, 4].map(i => `<path d="M34,${-60 - i * 55} L54,${-60 - i * 55}" stroke="${INK}" stroke-width="5"/>`).join('')}`;
}
function snail(t) {
  return `<path d="M-90,30 Q-100,0 -60,0 L60,0 Q90,0 95,30Z" fill="#B7C98A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M70,4 L80,-40 M86,8 L102,-34" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="-42" r="7" fill="${INK}"/><circle cx="102" cy="-36" r="7" fill="${INK}"/>
  <circle cx="-10" cy="-30" r="58" fill="#E9914F" stroke="${INK}" stroke-width="6"/>
  <path d="M-10,-30 m0,0 a10,10 0 1,1 10,-10 a22,22 0 1,1 -26,24 a36,36 0 1,1 40,-36" stroke="${INK}" stroke-width="5" fill="none" transform="rotate(${t * 20} -10 -30)"/>`;
}
function pot(label, temp, boil, t) {
  let b = ''; if (boil > 0) for (let i = 0; i < 7; i++) { const p = (t * .8 + i / 7) % 1; b += `<circle cx="${-90 + i * 30 + Math.sin(p * 9 + i) * 8}" cy="${-20 - p * 90}" r="${(6 + i % 3 * 3) * (1 - p * .4)}" fill="#DDEFFF" stroke="${INK}" stroke-width="3" opacity="${(boil * (1 - p)).toFixed(2)}"/>`; }
  return `${b}<path d="M-140,-20 L140,-20 L120,110 Q118,130 98,130 L-98,130 Q-118,130 -120,110Z" fill="#9CC8E6" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-160,-20 L160,-20" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  ${hand(label, 0, 200, 40, '#FBF4E6')}${big(temp, 0, 280, 64, '#F2C14E', 10)}`;
}
function lungs(k) { // k: inflado
  const s = 1 + .35 * k;
  return `<g transform="scale(${s.toFixed(3)})"><path d="M-12,-90 L-12,-20 M12,-90 L12,-20" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <path d="M-20,-30 Q-60,-70 -100,-20 Q-130,60 -90,110 Q-40,130 -20,80Z" fill="#EE9AA6" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M20,-30 Q60,-70 100,-20 Q130,60 90,110 Q40,130 20,80Z" fill="#EE9AA6" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
}
function stopwatch(sec, max = 15, col = '#F2C14E') {
  const a = sec / max * 6.283;
  return `<rect x="-20" y="-150" width="40" height="30" rx="8" fill="#B9B4C8" stroke="${INK}" stroke-width="6"/>
  <circle r="120" fill="#FBF4E6" stroke="${INK}" stroke-width="8"/>
  <path d="M0,0 L0,-100 A100,100 0 ${a > Math.PI ? 1 : 0},1 ${(Math.sin(a) * 100).toFixed(1)},${(-Math.cos(a) * 100).toFixed(1)}Z" fill="${col}" opacity=".55"/>
  <path d="M0,0 L${(Math.sin(a) * 92).toFixed(1)},${(-Math.cos(a) * 92).toFixed(1)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle r="10" fill="${INK}"/>`;
}
function balloon() { return `<path d="M0,70 Q-10,90 4,120" stroke="${INK}" stroke-width="4" fill="none"/><ellipse cy="0" rx="62" ry="74" fill="#D9645A" stroke="${INK}" stroke-width="6"/><path d="M-8,70 L8,70 L0,58Z" fill="#D9645A" stroke="${INK}" stroke-width="4"/><path d="M-30,-40 Q-20,-58 0,-60" stroke="#FBF4E6" stroke-width="8" fill="none" stroke-linecap="round"/>`; }
function iceCube() { return `<path d="M-60,-30 L0,-60 L60,-30 L60,50 L0,80 L-60,50Z" fill="#CFEAF3" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-60,-30 L0,0 L60,-30 M0,0 L0,80" stroke="${INK}" stroke-width="5" fill="none"/><path d="M-40,-20 L-20,-10" stroke="#FBF4E6" stroke-width="7" stroke-linecap="round"/>`; }
function o2(level) {
  return `<circle r="90" fill="#9CC8E6" fill-opacity="${(.25 + .6 * level).toFixed(2)}" stroke="${INK}" stroke-width="7"/>${big('O₂', 0, 26, 80, '#FBF4E6', 9)}`;
}
function chamber(t, leak = 0) { // cámara de vacío de los años 60
  let s = `<rect x="-300" y="-260" width="600" height="520" rx="60" fill="#8F96A8" stroke="${INK}" stroke-width="8"/>
  <rect x="-300" y="-260" width="600" height="80" rx="30" fill="#7A8093" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 8; i++) s += `<circle cx="${-260 + i * 74}" cy="-220" r="8" fill="#5E6475"/><circle cx="${-260 + i * 74}" cy="230" r="8" fill="#5E6475"/>`;
  s += `<circle cx="0" cy="40" r="170" fill="#2E3250" stroke="${INK}" stroke-width="10"/><circle cx="0" cy="40" r="150" fill="#3A4170"/>`;
  // técnico con traje antiguo dentro
  s += `<g transform="translate(0,${60 + Math.sin(t * 2) * 4})"><rect x="-55" y="-10" width="110" height="120" rx="40" fill="#F1ECE2" stroke="${INK}" stroke-width="6"/>
    <circle cx="0" cy="-60" r="58" fill="#F1ECE2" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-60" r="40" fill="#9CC8E6" stroke="${INK}" stroke-width="5"/>
    <path d="M-20,-75 Q-10,-85 0,-84" stroke="#FBF4E6" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  if (leak > 0) for (let i = 0; i < 6; i++) { const p = (t * 1.5 + i / 6) % 1, a = -2.4 + i * .25;
    s += `<path d="M${50 + Math.cos(a) * (20 + p * 90)},${40 + Math.sin(a) * (20 + p * 90)} l${Math.cos(a) * 30},${Math.sin(a) * 30}" stroke="#FBF4E6" stroke-width="6" stroke-linecap="round" opacity="${(leak * (1 - p)).toFixed(2)}"/>`; }
  s += `<path d="M-120,-60 Q-100,-120 -40,-130" stroke="#FBF4E6" stroke-width="10" fill="none" stroke-linecap="round" opacity=".35"/>`;
  return s;
}
function photoFrame(inner) { return `<rect x="-380" y="-330" width="760" height="680" rx="12" fill="#F3E6C8" stroke="${INK}" stroke-width="8"/><rect x="-350" y="-300" width="700" height="560" rx="8" fill="#3B3A55"/>${inner}`; }

// ---------- Guion (tiempos medidos en el audio) ----------
const STAGE = [
  [0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [7.0, 540, 1180, 2.3], [7.6, 540, 1290, 1.9], [15.4, 540, 1290, 1.9],
  [16.2, 190, 1610, .9], [70.4, 190, 1610, .9], [71.1, 540, 1290, 1.9], [77.0, 540, 1290, 1.9],
  [77.6, 540, 1260, 2.0], [81.0, 540, 1260, 2.0], [82.7, 540, -700, 2.0]];
function stage(t) {
  for (let i = 0; i < STAGE.length - 1; i++) { const [a, ...p] = STAGE[i], [b, ...q] = STAGE[i + 1];
    if (t <= b) { const k = eio(lin(t, a, b)); return p.map((v, j) => mix(v, q[j], k)); } }
  return STAGE[STAGE.length - 1].slice(1);
}
const MOOD = [
  [0, 3.4, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
  [3.4, 7.4, { eye: 'big', arms: 'up', emoteT: 'sparkles' }],
  [7.4, 11.5, { eye: 'up', arms: 'chin', emoteT: 'question' }],
  [11.5, 14.8, { eye: 'open', brow: 'raised', arms: 'shrug' }],
  [14.8, 16.4, { eye: 'half', arms: 'hips', mouthT: 'smirk', emoteT: 'cross' }],
  [16.4, 26.7, { eye: 'open', arms: 'wave' }],
  [26.7, 37.0, { eye: 'big', brow: 'raised', arms: 'shrug' }],
  [37.0, 50.5, { eye: 'open', brow: 'angry', arms: 'hips' }],
  [50.5, 67.6, { eye: 'open', arms: 'wave' }],
  [67.6, 71.0, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }],
  [71.0, 74.1, { eye: 'half', brow: 'skeptic', arms: 'hips', mouthT: 'smirk' }],
  [74.1, 77.5, { eye: 'happy', arms: 'up', emoteT: 'hearts' }],
  [77.5, 81.0, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
  [81.0, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]];
function gato(t) {
  const f = Math.round(t * FPS), amp = (window.AMP[f] || 0);
  const m = { ...(MOOD.find(([a, b]) => t >= a && t < b) || MOOD[0])[2] };
  const o = { look: 'astro', fur: 'orange', filter: boil(t), ...m };
  if (amp > .14) o.mouthT = amp > .62 ? 'open' : amp > .36 ? 'o' : 'w';
  if (['open', 'big', 'up'].includes(o.eye) && (t % 3.7) < .11) o.eye = 'closed';
  let [x, y, s] = stage(t);
  y += Math.sin(t * 2.1) * 9 * s;
  return G(x, y, s, cat(o), Math.sin(t * 1.3) * 2.5);
}

function draw(t) {
  let s = defs() + fondo(t);
  let L = '';
  const B = boil(t);
  let sx = 0, sy = 0; { const k = lin(t, 14.92, 15.3); if (t > 14.92 && k < 1) { sx = Math.sin(t * 95) * 12 * (1 - k); sy = Math.cos(t * 83) * 9 * (1 - k); } }

  // ---- Intro ----
  L += G(540, 380, pop(t, 3.4, 7.2), big('NUEVA MISIÓN:', 0, 0, 96, '#FBF4E6', 13), -2);
  L += G(540, 540, pop(t, 5.7, 7.2), big('¡EL ESPACIO!', 0, 0, 120, '#F2C14E', 14), 2);
  // ---- La pregunta ----
  L += G(540, 330, pop(t, 7.5, 16.2), big('¿Y SIN TRAJE?', 0, 0, 116, '#FBF4E6', 14), -2);
  L += G(270, 640, pop(t, 11.5, 16.2), `<g filter="url(#${B})">${G(0, -40, 1 + .05 * Math.sin(t * 8), balloon())}</g>${big('¿EXPLOTAS?', 0, 120, 52, '#FBF4E6', 9)}`, -4);
  L += G(810, 640, pop(t, 12.9, 16.2), `<g filter="url(#${B})">${G(0, -30, 1, iceCube())}</g>${big('¿TE CONGELAS?', 0, 120, 52, '#CFEAF3', 9)}`, 4);
  L += G(330, 560, pop(t, 14.9, 16.2, .2), badge('no', 50)) + G(870, 560, pop(t, 15.05, 16.2, .2), badge('no', 50));
  if (t > 14.8 && t < 16.3) { const k = lin(t, 14.8, 15.02); L += G(540, 680, mix(2.6, 1, eo(k)) * pop(t, 14.8, 16.25, .01, .3), stamp('¡NINGUNA!', '#D9645A', 760), -8, cl(k * 3)); }

  // ---- Piel elástica ----
  if (t > 16.3 && t < 21.1) { const p = pop(t, 16.44, 21.0, .4, .3), inf = eo(lin(t, 18.0, 19.6));
    L += `<g filter="url(#${B})">${G(540, 950, p * 1.5, dummy(t, inf))}</g>`;
    L += G(540, 380, p, big('PIEL ELÁSTICA', 0, 0, 96, '#FBF4E6', 12), -1);
    L += G(540, 500, pop(t, 18.1, 21.0), hand('maniquí de prueba: se hincha un poco...', 0, 0, 42, '#CFD3EA'));
    L += G(540, 1330, pop(t, 19.6, 21.0), big('¡PERO NO EXPLOTA!', 0, 0, 78, '#7CC26A', 11)) + G(820, 820, pop(t, 19.7, 21.0), badge('si', 55)); }
  // ---- El calor se escapa despacio ----
  if (t > 21.1 && t < 26.7) { const p = pop(t, 21.2, 26.6, .4, .3), lev = .85 - .08 * lin(t, 21.5, 26.0);
    L += `<g filter="url(#${B})">${G(360, 960, p * 1.3, thermo(lev))}${G(mix(560, 680, lin(t, 22.5, 26.5)), 1150, pop(t, 22.6, 26.6), snail(t))}</g>`;
    L += G(540, 380, p, big('¿TE CONGELAS?', 0, 0, 90, '#CFEAF3', 12), -1);
    L += G(540, 500, pop(t, 21.5, 26.6), big('TAMPOCO', 0, 0, 80, '#D9645A', 11), 1);
    L += G(720, 860, pop(t, 23.5, 26.6), `${hand('el calor se', 0, 0, 50, '#FBF4E6')}${hand('escapa muy', 0, 58, 50, '#FBF4E6')}${big('DESPACIO', 0, 130, 64, '#F2C14E', 10)}`); }
  // ---- Saliva que hierve ----
  if (t > 26.7 && t < 37.1) {
    L += G(540, 360, pop(t, 26.78, 37.0), big('LO RARO...', 0, 0, 104, '#B79CE0', 13), -2);
    // gota de saliva que burbujea
    const pd = pop(t, 28.6, 33.0, .4, .3);
    if (pd) { let b = `<path d="M0,-120 Q90,10 0,90 Q-90,10 0,-120Z" fill="#CFEAF3" stroke="${INK}" stroke-width="7"/><path d="M-30,-10 Q-30,-50 -10,-70" stroke="#FBF4E6" stroke-width="9" fill="none" stroke-linecap="round"/>`;
      for (let i = 0; i < 8; i++) { const p = (t * .9 + i / 8) % 1; b += `<circle cx="${-40 + i * 12 + Math.sin(p * 8 + i) * 12}" cy="${20 - p * 220}" r="${7 + i % 3 * 4}" fill="#DDEFFF" stroke="${INK}" stroke-width="3" opacity="${(lin(t, 28.8, 29.4) * (1 - p)).toFixed(2)}"/>`; }
      L += `<g filter="url(#${B})">${G(380, 930, pd * 1.9, b)}${G(780, 960, pop(t, 31.0, 33.0) * 1.2, thermo(.35, '#5FA8A0'))}</g>`;
      L += G(540, 560, pd, big('TU SALIVA HIERVE', 0, 0, 74, '#FBF4E6', 11));
      L += G(540, 1330, pop(t, 31.0, 33.0), big('¡SIN ESTAR CALIENTE!', 0, 0, 70, '#5FA8A0', 11)); }
    const pp = pop(t, 33.0, 37.0, .4, .3);
    if (pp) L += `<g filter="url(#${B})">${G(285, 900, pp * 1.25, pot('en tu cocina:', '100 °C', 1, t))}${G(795, 900, pp * 1.25, pot('sin presión:', '¡37 °C!', 1, t + .5))}</g>`
      + G(540, 560, pp, big('EL AGUA HIERVE...', 0, 0, 74, '#FBF4E6', 11));
  }
  // ---- Oxígeno ----
  if (t > 37.5 && t < 50.5) {
    L += G(540, 360, pop(t, 37.62, 50.4), big('EL PELIGRO REAL', 0, 0, 92, '#D9645A', 12), -2);
    const po = pop(t, 37.8, 44.3, .4, .3);
    if (po) { const lev = 1 - lin(t, 41.0, 43.9); const sec = 15 * lin(t, 41.0, 43.9);
      L += `<g filter="url(#${B})">${G(300, 880, po * 1.3, o2(lev))}${G(760, 900, pop(t, 40.96, 44.3), stopwatch(sec))}${G(540, 1160, pop(t, 41.5, 44.3) * .9, dummy(t, 0, 'dizzy'))}</g>`;
      L += G(760, 1090, pop(t, 40.96, 44.3), big('10–15 s', 0, 0, 70, '#F2C14E', 10));
      L += G(540, 560, po, big('¡FALTA OXÍGENO!', 0, 0, 80, '#9CC8E6', 11)); }
    const pl = pop(t, 44.34, 50.3, .4, .3);
    if (pl) { const k = eo(lin(t, 46.7, 49.0));
      L += `<g filter="url(#${B})">${G(540, 960, pl * 1.5, lungs(k))}</g>`;
      L += G(540, 560, pl, `${big('¡NUNCA AGUANTES', 0, 0, 72, '#FBF4E6', 11)}${big('LA RESPIRACIÓN!', 0, 90, 72, '#FBF4E6', 11)}`);
      L += G(800, 800, pop(t, 47.5, 50.3, .25), burst('¡SE EXPANDE!', 44, '#D9645A'), 8);
      L += G(540, 1330, pop(t, 48.0, 50.3), hand('el aire de los pulmones crece y los daña', 0, 0, 44, '#FBF4E6')); }
  }
  // ---- La historia de 1966 ----
  if (t > 50.4 && t < 70.7) {
    L += G(540, 350, pop(t, 50.54, 70.6), big('¿CÓMO LO SABEMOS?', 0, 0, 84, '#FBF4E6', 12), -2);
    const pf = pop(t, 52.3, 70.5, .45, .3);
    const leak = t > 57.5 ? Math.min(lin(t, 57.5, 58.0), 1 - lin(t, 67.6, 68.2)) : 0;
    if (pf) L += `<g filter="url(#${B})">${G(540, 900, pf * .95, photoFrame(G(0, -20, .95, chamber(t, leak))))}</g>`;
    L += G(300, 540, pop(t, 52.4, 70.5), big('1966', 0, 0, 96, '#F2C14E', 12), -6);
    L += G(760, 540, pop(t, 53.8, 57.4), big('NASA', 0, 0, 76, '#FBF4E6', 11), 4);
    L += G(780, 560, pop(t, 57.6, 59.9, .2), burst('¡PSSSS!', 46, '#9CC8E6'), 8);
    if (t > 60.0 && t < 63.2) { const sec = Math.round(14 * lin(t, 60.1, 62.6)); L += G(800, 1180, pop(t, 60.0, 63.1) * .75, stopwatch(sec, 15)) + G(540, 1330, pop(t, 60.0, 63.1), big(sec + ' SEGUNDOS', 0, 0, 74, '#F2C14E', 11)); }
    L += G(540, 1330, pop(t, 63.2, 67.5), `${hand('su último recuerdo:', 0, -60, 46, '#CFD3EA')}${big('SALIVA BURBUJEANDO', 0, 20, 62, '#CFEAF3', 10)}`);
    L += G(540, 1330, pop(t, 67.7, 70.5), big('¡SOBREVIVIÓ!', 0, 0, 90, '#7CC26A', 12)) + G(820, 700, pop(t, 67.8, 70.5), badge('si', 60));
    L += G(540, 1395, pop(t, 53.0, 70.5), hand('Jim LeBlanc · NASA, 1966', 0, 0, 30, '#CFD3EA'));
  }
  // ---- Moraleja ----
  L += G(540, 360, pop(t, 71.06, 77.4), `${big('EL TRAJE NO ES', 0, 0, 86, '#FBF4E6', 12)}${big('PARA VERSE BIEN...', 0, 100, 76, '#FBF4E6', 11)}`, -2);
  L += G(540, 640, pop(t, 74.2, 77.4, .3), big('¡TE MANTIENE VIVO!', 0, 0, 86, '#F2C14E', 12), 2);
  // ---- Cierre ----
  L += G(540, 320, pop(t, 77.6, 82.8), big('¿QUÉ OTRA MISIÓN', 0, 0, 92, '#FBF4E6', 13), -2);
  L += G(540, 440, pop(t, 77.8, 82.8), big('ESPACIAL QUIERES?', 0, 0, 84, '#F2C14E', 13), 2);
  L += G(540, 650, pop(t, 79.4, 81.1), card('COMÉNTALO ABAJO', '¿Venus? ¿Marte?', '¿Agujeros negros?', 900, 250, '#5FA8A0'), -1);
  L += G(540, 700, pop(t, 81.0, 82.8, .25), burst('¡MIAU Y FUERA!', 72, '#E9914F'), -4);
  if (t > 81.0) { const [x, y] = stage(t); let tr = ''; for (let i = 0; i < 8; i++) tr += G(x + Math.sin(i * 2.3) * 40, y + 260 + i * 70, 1 - i / 9, sparkle(0, 0, 22 - i * 2, i % 2 ? '#F2C14E' : '#FBF4E6')); L += tr; }

  return s + `<g transform="translate(${sx.toFixed(1)},${sy.toFixed(1)})">${L}${gato(t)}</g>`;
}
window.draw = draw;
