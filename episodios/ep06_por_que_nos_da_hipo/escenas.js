// Ep. 06 · Misión: dentro del cuerpo — ¿Por qué nos da hipo? (tiempos medidos en narracion.mp3)
function estomago(k = 1) { const s = .8 + .25 * k;
  return `<g transform="scale(${s.toFixed(3)})"><path d="M-40,-110 Q-30,-60 -70,-20 Q-130,60 -40,110 Q60,140 110,60 Q140,0 90,-30 Q40,-50 10,-20 Q0,-70 0,-110Z" fill="#EE9AA6" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M-60,40 Q0,70 60,30" stroke="#C9667A" stroke-width="8" fill="none" stroke-linecap="round"/></g>`; }
function lata(t) { let b = ''; for (let i = 0; i < 5; i++) { const p = (t * .9 + i / 5) % 1; b += `<circle cx="${-20 + i * 10 + Math.sin(p * 9 + i) * 10}" cy="${-110 - p * 120}" r="${6 + i % 2 * 4}" fill="none" stroke="#DDEFFF" stroke-width="4" opacity="${(1 - p).toFixed(2)}"/>`; }
  return b + `<rect x="-60" y="-100" width="120" height="200" rx="18" fill="#D9645A" stroke="${INK}" stroke-width="7"/><rect x="-60" y="-40" width="120" height="70" fill="#FBF4E6" stroke="${INK}" stroke-width="5"/><ellipse cx="0" cy="-100" rx="60" ry="14" fill="#B9B4C8" stroke="${INK}" stroke-width="5"/>`; }
function bebePanza(t) { const k = Math.max(0, Math.sin(t * 5)) ** 8;
  return `<circle r="170" fill="#E9C9A0" stroke="${INK}" stroke-width="8"/><circle r="130" fill="#F6D9DE" stroke="${INK}" stroke-width="5"/>
  <g transform="translate(0,${(-8 * k).toFixed(1)})"><circle cx="-30" cy="-30" r="46" fill="#F2C9A6" stroke="${INK}" stroke-width="5"/><path d="M-10,0 Q60,-10 60,50 Q40,90 -20,70 Q-50,40 -10,0Z" fill="#F2C9A6" stroke="${INK}" stroke-width="5"/>
  <path d="M-46,-34 Q-40,-28 -34,-34 M-22,-34 Q-16,-28 -10,-34" stroke="${INK}" stroke-width="4" fill="none"/></g>${k > .3 ? big('hic', 70, -110, 40, '#F2C14E', 6) : ''}`; }
function puerta(cerrada) { const a = 35 * (1 - cerrada);
  return `<rect x="-70" y="-20" width="140" height="40" rx="10" fill="#C96F6A" stroke="${INK}" stroke-width="5"/>
  <path d="M-60,0 L-6,0" stroke="#FBF4E6" stroke-width="14" stroke-linecap="round" transform="rotate(${-a} -60 0)"/><path d="M60,0 L6,0" stroke="#FBF4E6" stroke-width="14" stroke-linecap="round" transform="rotate(${a} 60 0)"/>`; }
function reloj(t, vel = 1) { const a = t * 360 * vel; return `<circle r="90" fill="#FBF4E6" stroke="${INK}" stroke-width="8"/><path d="M0,0 L0,-60" stroke="${INK}" stroke-width="9" stroke-linecap="round" transform="rotate(${a / 12})"/><path d="M0,0 L0,-78" stroke="#D9645A" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/><circle r="9" fill="${INK}"/>`; }

window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [7.6, 540, 1180, 2.3], [8.2, 540, 1290, 1.9], [10.2, 540, 1290, 1.9], [10.9, 190, 1610, .9], [63.8, 190, 1610, .9], [64.5, 540, 1330, 1.7], [74.8, 540, 1330, 1.7], [75.4, 540, 1260, 2.0], [78.6, 540, 1260, 2.0], [80.2, 540, -700, 2.0]],
  mood: [[0, 3.14, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [3.14, 8.4, { eye: 'big', arms: 'up', emoteT: 'sparkles' }], [8.4, 10.6, { eye: 'up', arms: 'chin', emoteT: 'question' }],
    [10.6, 29.0, { eye: 'open', arms: 'wave' }], [29.0, 29.9, { eye: 'big', mouthT: 'o', brow: 'raised', arms: 'shrug', emoteT: 'exclaim' }], [29.9, 46.4, { eye: 'open', arms: 'wave' }],
    [46.4, 56.3, { eye: 'up', arms: 'chin', emoteT: 'dots' }], [56.3, 64.2, { eye: 'big', brow: 'raised', arms: 'shrug' }], [64.2, 71.3, { eye: 'open', brow: 'raised', arms: 'wave' }],
    [71.3, 75.3, { eye: 'half', brow: 'skeptic', arms: 'hips', mouthT: 'smirk' }], [75.3, 78.4, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [78.4, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  look: t => (t >= 6.4 && t < 75.0 ? 'doctor' : 'astro'), poofs: [6.4, 75.0], flyOut: 78.8,
  draw(t) {
    const [sx, sy] = sacudida(t, [29.1]);
    let s = fondo(t) + iris(t, 6.7, 7.6, 63.4, 64.2, cuerpo), L = '';
    // ---- Intro y pregunta ----
    L += titulo(t, 3.14, 8.3, 'MISIÓN:', 360, 104) + titulo(t, 3.4, 8.3, 'DENTRO DEL', 490, 100, '#F2C14E', 1) + titulo(t, 3.6, 8.3, 'CUERPO', 620, 116, '#F2C14E', -1);
    L += titulo(t, 8.44, 10.8, '¿POR QUÉ NOS DA', 380, 90) + titulo(t, 8.7, 10.8, 'HIPO?', 520, 150, '#F2C14E', 3);
    // ---- Diafragma y respiración ----
    if (t > 10.3 && t < 34.9) {
      let inf = 0, hip = 0;
      if (t > 14.1 && t < 19.7) inf = .5 + .5 * Math.sin((t - 14.1) * 2.2 - 1.57);
      for (const tj of [20.6, 22.9, 29.15]) { const k = lin(t, tj, tj + .35); if (k > 0 && k < 1) hip = Math.max(hip, Math.sin(k * Math.PI)); }
      if (hip > 0) inf = Math.max(inf, hip * .6);
      const cerr = t > 24.8 ? eo(lin(t, 24.8, 25.6)) * (t < 33 ? 1 : 1 - lin(t, 33, 34)) : 0;
      L += conBoil(t, G(540, 880, 1.5 * pop(t, 10.4, 34.8), pulmonesDiafragma(inf, hip)));
      L += conBoil(t, G(540, 600, 1.7 * pop(t, 23.4, 34.8), puerta(cerr)));
      L += pasoCard(t, 10.4, 20.0, 1, 'EL DIAFRAGMA', '#5FA8A0') + pasoCard(t, 20.1, 28.6, 2, '¡DE GOLPE!', '#D9645A') + pasoCard(t, 29.9, 34.8, 3, '¡HIC!', '#E0A93A');
      L += G(820, 1180, pop(t, 13.3, 19.8), `<path d="M-60,-20 L-170,-60" stroke="#F2C14E" stroke-width="10" stroke-linecap="round"/>${hand('diafragma', 40, 0, 50, '#F2C14E')}`);
      L += etiqueta(t, 14.2, 19.8, 'al respirar, baja y entra el aire', 1350, 46);
      L += etiqueta(t, 20.2, 23.0, 'sin avisar...', 1350, 54, '#FBF4E6');
      L += G(820, 560, pop(t, 23.4, 28.6), `${hand('cuerdas', 0, 0, 44, '#FBF4E6')}${hand('vocales', 0, 50, 44, '#FBF4E6')}`);
      L += etiqueta(t, 23.3, 28.6, '...y una fracción de segundo después, ¡se cierran!', 1350, 40, '#F2C14E');
      L += etiqueta(t, 29.9, 34.8, 'el aire choca contra la puerta cerrada', 1350, 44);
    }
    L += G(540, 760, pop(t, 29.1, 30.6, .12, .3) * 1.5, burst('¡HIC!', 70, '#F2C14E'), -8);
    // ---- ¿Qué lo provoca? ----
    if (t > 34.8 && t < 46.5) {
      L += titulo(t, 34.85, 46.4, '¿QUÉ LO PROVOCA?', 300, 92);
      L += conBoil(t, G(320, 700, pop(t, 36.7, 46.4) * 1.3, estomago(.6 + .4 * Math.sin(t * 3) ** 2)) + G(760, 720, pop(t, 39.0, 46.4) * 1.2, lata(t)));
      L += G(320, 930, pop(t, 36.8, 46.4), hand('estómago', 0, 0, 44, '#FBF4E6') + hand('muy lleno', 0, 50, 44, '#FBF4E6')) + G(760, 930, pop(t, 39.2, 46.4), hand('comer rápido o', 0, 0, 44, '#FBF4E6') + hand('refresco con gas', 0, 50, 44, '#FBF4E6'));
      L += G(540, 1180, pop(t, 43.0, 46.4), `${big('NERVIOS', -170, 0, 66, '#B79CE0', 9)}${big('EMOCIÓN', 190, 0, 66, '#EE9AA6', 9)}${hand('también', 0, -80, 46, '#FBF4E6')}`);
    }
    // ---- Misterio y bebés ----
    if (t > 46.4 && t < 56.4) {
      L += titulo(t, 46.51, 56.3, '¿PARA QUÉ SIRVE?', 300, 92) + G(540, 460, pop(t, 47.4, 51.2), big('¡MISTERIO!', 0, 0, 96, '#B79CE0', 12), 2);
      L += conBoil(t, G(540, 820, pop(t, 51.3, 56.3) * 1.3, bebePanza(t))) + etiqueta(t, 51.5, 56.3, 'los bebés tienen hipo antes de nacer', 1150, 46, '#FBF4E6');
    }
    // ---- El récord ----
    if (t > 56.3 && t < 64.0) {
      L += titulo(t, 56.33, 63.9, '¿EL RÉCORD?', 300, 104);
      L += G(540, 520, pop(t, 57.4, 63.9), `${hand('Charles Osborne', 0, 0, 58, '#FBF4E6')}`);
      L += G(540, 720, pop(t, 58.2, 63.9), big(Math.round(68 * eo(lin(t, 58.4, 61.0))) + ' AÑOS', 0, 0, 140, '#F2C14E', 15), -2);
      L += G(540, 900, pop(t, 61.6, 63.9), big('1922 → 1990', 0, 0, 80, '#FBF4E6', 11));
      L += conBoil(t, G(540, 1120, pop(t, 61.7, 63.9) * .9, reloj(t, 3)));
    }
    // ---- De vuelta afuera: cuándo preocuparse ----
    if (t > 64.2 && t < 71.3) { L += titulo(t, 64.28, 71.2, 'NORMALMENTE:', 300, 90) + titulo(t, 64.5, 66.8, 'UNOS MINUTOS', 430, 96, '#7CC26A', 1) + conBoil(t, G(540, 640, pop(t, 64.6, 66.8) * .8, reloj(t, 1))); }
    L += aviso(t, 66.84, 71.3, 'Pero si te dura', 'más de dos días...', 'VE AL MÉDICO', 69.0);
    L += titulo(t, 71.42, 75.3, '¿UN SUSTO LO QUITA?', 320, 82) + G(540, 560, pop(t, 72.4, 75.3), `${badge('no', 70)}${hand('probablemente no', 0, 140, 52, '#FBF4E6')}`);
    // ---- Cierre ----
    L += cierre(t, { t0: 75.4, l1: '¿QUÉ OTRA MISIÓN', l2: 'QUIERES VER?', tCard: 77.0, cl1: '¿Estornudos?', cl2: '¿Bostezos?', tMiau: 78.46, fin: 80.3 });
    return s + `<g transform="translate(${sx.toFixed(1)},${sy.toFixed(1)})">${L}${gatoEp(t, this)}</g>`;
  },
};
window.portada = () => portadaBase(cuerpo(2), 'MISIÓN: DENTRO DEL CUERPO', '#5FA8A0', '¿POR QUÉ', 'NOS DA', 'HIPO?', { look: 'doctor', eye: 'big', mouthT: 'o', brow: 'raised', arms: 'shrug', emoteT: '' },
  G(820, 1000, 1.1, burst('¡HIC!', 60, '#F2C14E'), 10));
