// Ep. 09 · Misión: animales — ¿Por qué ronronean los gatos? (tiempos medidos en narracion.mp3)
function pizarra(t, a, b) { const p = Math.min(lin(t, a, a + .4), 1 - lin(t, b - .3, b)); return p > 0 ? `<rect x="50" y="380" width="980" height="1000" rx="50" fill="#232848" fill-opacity="${(.9 * p).toFixed(2)}" stroke="${INK}" stroke-width="8" stroke-opacity="${p.toFixed(2)}"/>` : ''; }
function ondasRrr(t, x, y, s) { let o = ''; for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; o += `<path d="M${-80 - p * 160},${-40} q${-30 - p * 20},40 0,80 M${80 + p * 160},${-40} q${30 + p * 20},40 0,80" stroke="#F2C14E" stroke-width="10" fill="none" stroke-linecap="round" opacity="${(1 - p).toFixed(2)}"/>`; } return G(x, y, s, o); }
function pliegues(t, vib, pads) {
  const g = 18 + vib * (10 + 10 * Math.sin(t * 50));
  const lado = d => `<path d="M${d * 280},-50 L${d * (g + 30)},-36 Q${d * g},0 ${d * (g + 30)},36 L${d * 280},50Z" fill="#EE9AA6" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    (pads ? `<ellipse cx="${d * (g + 46)}" cy="0" rx="34" ry="26" fill="#F2C14E" stroke="${INK}" stroke-width="5"/>` : '');
  return `<rect x="-300" y="-120" width="600" height="240" rx="40" fill="#C96F6A" stroke="${INK}" stroke-width="7"/>${lado(-1)}${lado(1)}`;
}
function flechasAire(t) { let s = ''; for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i / 3) % 1; s += `<path d="M${-30 + i * 30},${220 - p * 320} l0,-60 m-18,18 l18,-18 l18,18" stroke="#9CC8E6" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${Math.sin(p * Math.PI).toFixed(2)}"/>`; } return s; }
function onda(f, amp, w, col, t) { let p = ''; for (let x = 0; x <= w; x += 6) p += `${x ? 'L' : 'M'}${x - w / 2},${(Math.sin((x / w) * f * 6.283 - t * 6) * amp).toFixed(1)}`; return `<path d="${p}" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="round"/>`; }
function rayo() { return `<path d="M-20,-60 L20,-60 L0,-10 L30,-10 L-20,70 L-5,10 L-35,10Z" fill="#F2C14E" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`; }

window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [6.6, 540, 1180, 2.3], [7.2, 540, 1290, 1.9], [9.9, 540, 1290, 1.9], [10.6, 190, 1610, .9], [66.8, 190, 1610, .9], [67.4, 540, 1260, 2.0], [71.6, 540, 1260, 2.0], [73.3, 540, -700, 2.0]],
  mood: [[0, 3.28, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [3.28, 6.7, { eye: 'happy', mouthT: 'open', arms: 'up', emoteT: 'hearts' }], [6.7, 10.3, { eye: 'closed', arms: 'down', mouthT: 'w' }],
    [10.3, 42.0, { eye: 'open', arms: 'wave' }], [42.0, 58.8, { eye: 'happy', arms: 'wave' }], [58.8, 62.1, { eye: 'up', arms: 'chin', emoteT: 'dots' }], [62.1, 67.2, { eye: 'wink', mouthT: 'tongue', arms: 'hips' }],
    [67.2, 71.5, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [71.5, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  look: () => 'explorer', flyOut: 71.8,
  draw(t) {
    let s = selva(t) + iris(t, 41.6, 42.4, 66.3, 67.0, dormitorio, 540, 900), L = '';
    // ---- Intro y pregunta ----
    L += etiquetaSerie(t, 3.28, 6.6, 'MISIÓN: ANIMALES', '#7CC26A', 360) + titulo(t, 5.18, 6.7, '¡HABLAMOS DE MÍ!', 520, 96, '#F2C14E', 2);
    L += titulo(t, 6.74, 10.4, '¿CÓMO Y POR QUÉ', 360, 96) + titulo(t, 7.0, 10.4, 'RONRONEAMOS?', 500, 110, '#F2C14E', 2);
    if (t > 6.7 && t < 10.4) L += ondasRrr(t, 540, 1050, pop(t, 6.8, 10.3)) + G(860, 820, pop(t, 7.2, 10.3, .2), big('rrrr...', 0, 0, 60, '#F2C14E', 8), 10);
    // ---- ¿Cómo? Pizarra ----
    L += pizarra(t, 10.3, 41.7);
    if (t > 10.3 && t < 17.9) {
      L += titulo(t, 10.4, 17.8, 'ANTES SE CREÍA:', 470, 76, '#B79CE0', 0);
      L += G(540, 720, pop(t, 11.0, 17.8), `${big('CEREBRO', -250, 20, 52, '#EE9AA6', 8)}${big('MÚSCULOS', 250, 20, 52, '#E9914F', 8)}<path d="M-50,0 L50,0 M30,-18 L52,0 L30,18" stroke="#FBF4E6" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
      for (let i = 0; i < 3; i++) L += G(400 + i * 140, 930 + Math.sin(t * 8 + i) * 10, pop(t, 12.5 + i * .3, 17.8) * (Math.floor(t * 4 + i) % 2 ? 1 : .8), rayo());
      L += etiqueta(t, 13.0, 17.8, 'órdenes sin parar para vibrar', 1150, 48);
    }
    if (t > 18.0 && t < 33.5) {
      L += titulo(t, 18.24, 33.4, '2023 · UNIVERSIDAD DE VIENA', 470, 54, '#F2C14E', 0);
      L += conBoil(t, G(540, 800, pop(t, 23.6, 33.4) * 1.3, pliegues(t, t > 27.9 ? 1 : 0, t > 24.4)) + (t < 23.6 ? G(540, 800, pop(t, 18.5, 23.5), lupa()) : ''));
      L += G(820, 640, pop(t, 24.6, 27.9), `${hand('almohadillas', 0, 0, 46, '#F2C14E')}<path d="M-40,20 L-150,110" stroke="#F2C14E" stroke-width="8" stroke-linecap="round"/>`);
      L += etiqueta(t, 23.7, 27.8, 'en las cuerdas vocales', 1120, 52) + (t > 27.9 ? G(540, 800, pop(t, 27.9, 33.4) * 1.3, flechasAire(t)) : '');
      L += etiqueta(t, 28.0, 33.4, 'vibran solo con el paso del aire', 1120, 48, '#9CC8E6');
    }
    if (t > 33.5 && t < 41.8) {
      L += titulo(t, 33.9, 41.7, 'UN SONIDO GRAVE', 470, 80, '#FBF4E6', 0);
      L += G(540, 720, pop(t, 35.9, 41.7), `${hand('gato', -380, 10, 46, '#F2C14E', 'start')}${G(80, 0, 1, onda(2, 60, 560, '#F2C14E', t))}`);
      L += G(540, 920, pop(t, 38.6, 41.7), `${hand('persona', -380, 10, 46, '#9CC8E6', 'start')}${G(80, 0, 1, onda(7, 40, 560, '#9CC8E6', t))}`);
      L += G(540, 1140, pop(t, 36.3, 41.7), big('≈ 25 VIBRACIONES', 0, 0, 66, '#F2C14E', 9)) + etiqueta(t, 36.5, 41.7, 'por segundo', 1220, 50);
    }
    // ---- ¿Por qué? (en el cuarto) ----
    if (t > 42.0 && t < 58.8) {
      L += titulo(t, 42.02, 58.7, '¿Y POR QUÉ?', 330, 110) + G(540, 470, pop(t, 45.56, 58.7), big('NO SOLO DE FELICIDAD', 0, 0, 62, '#F2C14E', 9), 1);
      L += conBoil(t, G(230, 790, pop(t, 47.5, 58.7) * 1.7, headMini('#E9914F', 0, 70)) + G(540, 790, pop(t, 50.2, 58.7) * 1.4, `${headMini('#B79CE0', 0, 80)}${G(-90, 100, .5, headMini('#E9914F', 0, 60))}${G(90, 100, .5, headMini('#8FA3B8', 0, 60))}`) + G(850, 790, pop(t, 54.98, 58.7) * 1.7, headMini('#E9914F', 1, 70)));
      L += G(230, 1010, pop(t, 47.6, 58.7), hand('tranquilos', 0, 0, 42, '#FBF4E6')) + G(540, 1080, pop(t, 50.3, 58.7), hand('mamás con gatitos', 0, 0, 42, '#FBF4E6')) + G(850, 1010, pop(t, 55.0, 58.7), hand('se sienten mal', 0, 0, 42, '#FBF4E6'));
      if (t > 47.5) L += ondasRrr(t, 230, 790, .7 * pop(t, 47.6, 58.7));
    }
    L += titulo(t, 58.86, 62.1, 'LA CIENCIA AÚN', 360, 96) + titulo(t, 59.1, 62.1, 'NO LO SABE TODO', 490, 90, '#B79CE0', 1) + G(540, 720, pop(t, 59.4, 62.1), lupa());
    L += titulo(t, 62.14, 66.9, 'ES...', 360, 100) + titulo(t, 64.0, 66.9, '¡NUESTRO SECRETO!', 500, 90, '#F2C14E', 2);
    // ---- Cierre ----
    L += cierre(t, { t0: 67.26, l1: '¿QUÉ MISTERIO', l2: 'GATUNO SIGUE?', tCard: 69.9, cl1: '¿Por qué amasan?', cl2: '¿Por qué tiran cosas?', tMiau: 71.54, fin: 73.4 });
    return s + L + gatoEp(t, this);
  },
};
window.portada = () => portadaBase(selva(2), 'MISIÓN: ANIMALES', '#7CC26A', '¿POR QUÉ', 'RONRONEAN', 'LOS GATOS?', { look: 'explorer', eye: 'closed', mouthT: 'w', arms: 'down', emoteT: 'hearts' },
  ondasRrr(1.3, 540, 1300, 1.4) + G(860, 1000, 1, big('rrrr...', 0, 0, 70, '#F2C14E', 9), 10));
