// Ep. 11 · Misión: dentro del cuerpo — ¿Qué pasa cuando te da fiebre? (tiempos medidos en narracion.mp3)
function cerebroSimple(t, brillo = 0) {
  let s = `<path d="M-150,40 Q-180,-60 -100,-110 Q-40,-160 30,-140 Q120,-150 160,-70 Q200,10 140,70 Q60,120 -30,100 Q-120,110 -150,40Z" fill="#F2A7B5" stroke="${INK}" stroke-width="8"/>`;
  for (const d of ['M-110,-40 Q-70,-80 -30,-40', 'M10,-100 Q50,-60 10,-20', 'M60,10 Q110,-20 140,30', 'M-90,50 Q-40,20 0,60']) s += `<path d="${d}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
  return s + `<circle cx="10" cy="40" r="${36 + 8 * brillo}" fill="url(#glow)" opacity="${(.4 + .6 * brillo).toFixed(2)}"/><circle cx="10" cy="40" r="26" fill="#F2C14E" stroke="${INK}" stroke-width="5"/>`;
}
function escudo() { return `<path d="M0,-110 L90,-70 Q90,50 0,110 Q-90,50 -90,-70Z" fill="#5FA8A0" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-40,0 L-8,32 L46,-30" stroke="#FBF4E6" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }
function barraTemp(v, max = 42, min = 35, col = '#D9645A', lab = '') { const k = cl((v - min) / (max - min));
  return `<rect x="-40" y="-260" width="80" height="320" rx="40" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/><rect x="-22" y="${(40 - 280 * k).toFixed(1)}" width="44" height="${(280 * k).toFixed(1)}" rx="20" fill="${col}"/>${big(v.toFixed(0) + ' °C', 0, 140, 60, col, 8)}${hand(lab, 0, 200, 40, '#FBF4E6')}`; }
const dormi = t => dormitorio(t);

window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [6.5, 540, 1180, 2.3], [7.1, 540, 1290, 1.9], [9.6, 540, 1290, 1.9], [10.3, 190, 1610, .9], [52.2, 190, 1610, .9], [52.9, 540, 1330, 1.7], [66.4, 540, 1330, 1.7], [67.0, 540, 1260, 2.0], [70.3, 540, 1260, 2.0], [71.8, 540, -700, 2.0]],
  mood: [[0, 3.18, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [3.18, 6.8, { eye: 'big', arms: 'up', emoteT: 'sparkles' }], [6.8, 9.7, { eye: 'half', brow: 'sad', mouthT: 'wavy', arms: 'down', emoteT: 'sweat' }],
    [9.7, 27.3, { eye: 'open', arms: 'wave' }], [27.3, 42.2, { eye: 'open', brow: 'sad', mouthT: 'wavy', arms: 'down' }], [42.2, 52.5, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }],
    [52.5, 66.8, { eye: 'open', brow: 'raised', arms: 'wave' }], [66.8, 70.0, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [70.0, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  look: t => (t >= 9.6 ? 'doctor' : 'pajamas'), poofs: [9.6], shiver: [[27.4, 42.2]], flyOut: 70.4,
  draw(t) {
    let s = dormi(t) + iris(t, 9.7, 10.5, 51.8, 52.6, cuerpo, 540, 900), L = '';
    // ---- Intro y pregunta ----
    L += titulo(t, 3.18, 6.7, 'MISIÓN:', 360, 104) + titulo(t, 3.4, 6.7, 'DENTRO DEL', 490, 100, '#F2C14E', 1) + titulo(t, 3.6, 6.7, 'CUERPO', 620, 116, '#F2C14E', -1);
    L += titulo(t, 6.8, 9.7, '¿QUÉ PASA CUANDO', 330, 86) + titulo(t, 7.0, 9.7, 'TE DA FIEBRE?', 450, 100, '#D9645A', 2) + conBoil(t, G(880, 830, .55 * pop(t, 7.2, 9.6), termometro(.3 + .6 * lin(t, 7.3, 9.3))));
    // ---- El termostato del cerebro ----
    if (t > 9.7 && t < 27.4) {
      const br = t > 18.4 && t < 27 ? .5 + .5 * Math.sin(t * 8) : 0;
      L += conBoil(t, G(540, t < 12.6 ? 760 : 560, pop(t, 9.8, 27.3) * (t < 12.6 ? 1.6 : 1.0), cerebroSimple(t, br)));
      L += titulo(t, 10.0, 12.6, 'HIPOTÁLAMO', 1100, 90, '#F2C14E', 0);
      const val = t < 24 ? 37 : 37 + 2 * eo(lin(t, 24.2, 26.6));
      L += conBoil(t, G(540, 1000, pop(t, 12.68, 18.3) * 1.3, termostatoCerebro(val))) + titulo(t, 12.8, 18.3, 'COMO UN TERMOSTATO', 300, 70, '#FBF4E6', 0);
      L += G(540, 1260, pop(t, 15.1, 18.3), big('≈ 37 °C', 0, 0, 84, '#9CC8E6', 10));
      if (t > 18.3) { L += titulo(t, 18.44, 27.3, 'VIRUS O BACTERIA', 300, 76, '#7CC26A', 0) + conBoil(t, G(230, 980, pop(t, 18.5, 27.3), virus(70, t)));
        for (let i = 0; i < 5; i++) { const p = ((t - 20.4) * .5 + i / 5) % 1; if (t > 20.4) L += G(mix(300, 520, p), mix(940, 620, p), pop(t, 20.5, 23.5), `<circle r="14" fill="#F2C14E" stroke="${INK}" stroke-width="4"/>`); }
        L += G(660, 1000, pop(t, 20.5, 23.5), `${hand('pirógenos', 0, 0, 56, '#F2C14E')}`);
        L += conBoil(t, G(760, 1060, pop(t, 23.66, 27.3) * 1.1, termostatoCerebro(val))) + G(540, 1300, pop(t, 24.0, 27.3), big('¡SUBE LA TEMPERATURA!', 0, 0, 64, '#D9645A', 9)); }
    }
    // ---- ¿Por qué tiemblas? ----
    if (t > 27.3 && t < 45.4) {
      const ocultaBarras = t > 42.1;
      L += titulo(t, 27.38, 45.3, '¿POR QUÉ TIEMBLAS?', 300, 78) + conBoil(t, G(860, 520, pop(t, 27.6, 31.3), flake(60)));
      const pb = ocultaBarras ? 0 : pop(t, 31.44, 41.9);
      L += conBoil(t, G(330, 860, pb * 1.3, barraTemp(39, 42, 35, '#D9645A', 'el termostato pide')) + G(750, 860, pop(t, 34.3, 41.9) * 1.3, barraTemp(37, 42, 35, '#9CC8E6', 'tu cuerpo está')));
      L += G(540, 1260, pop(t, 36.74, 41.9), `${big('→ SE SIENTE FRÍO', 0, 0, 62, '#9CC8E6', 9)}`) + G(540, 1350, pop(t, 40.14, 41.9), hand('y tiembla para hacer calor', 0, 0, 46, '#FBF4E6'));
      L += G(540, 780, pop(t, 42.28, 45.3, .25), `${big('¡ESCALOFRÍOS =', 0, 0, 76, '#9CC8E6', 10)}${big('MÚSCULOS', 0, 100, 96, '#E9914F', 12)}${big('TRABAJANDO!', 0, 200, 96, '#E9914F', 12)}`, -3);
    }
    // ---- No es tu enemiga ----
    if (t > 45.6 && t < 52.4) {
      L += titulo(t, 45.74, 52.3, 'LA FIEBRE NO ES', 330, 92) + titulo(t, 46.0, 52.3, 'TU ENEMIGA', 460, 110, '#7CC26A', 2);
      L += conBoil(t, G(420, 860, pop(t, 48.42, 52.3) * 1.3, escudo()) + G(720, 860, pop(t, 48.8, 52.3) * (1 - .3 * lin(t, 50, 52)), virus(60, t)));
      L += etiqueta(t, 48.6, 52.3, 'ayuda a pelear contra los microbios', 1130, 46);
    }
    // ---- Cuándo ir al médico (de vuelta al cuarto) ----
    L += aviso(t, 52.62, 61.0, 'Adulto: 39.4 °C o más,', 'o más de 3 días con fiebre', 'VE AL MÉDICO', 57.2);
    L += aviso(t, 61.24, 66.7, 'Bebé de menos de 3 meses', 'con fiebre', '¡AL MÉDICO YA!', 63.0);
    // ---- Cierre ----
    L += cierre(t, { t0: 67.0, l1: '¿QUÉ OTRA MISIÓN', l2: 'QUIERES VER?', tCard: 68.46, cl1: '¿Estornudos?', cl2: '¿Bostezos?', tMiau: 70.1, fin: 71.9 });
    return s + L + gatoEp(t, this);
  },
};
window.portada = () => portadaBase(cuerpo(2), 'MISIÓN: DENTRO DEL CUERPO', '#5FA8A0', '¿QUÉ PASA', 'CUANDO TE DA', 'FIEBRE?', { look: 'doctor', eye: 'half', brow: 'sad', mouthT: 'wavy', arms: 'down', emoteT: 'sweat' },
  conBoil(2, G(880, 1000, .5, termometro(.95))) + conBoil(2, G(190, 1060, .8, termostatoCerebro(39))));
