// EP25 · Dato rápido · Las nutrias duermen tomadas de la mano (kit v6, solo el gato)
const nutria25 = (t, s = 1, mano = 0) => { // nutria marina flotando boca arriba; s = 1 mira a la derecha, -1 a la izquierda; mano = brazo extendido
  const b = Math.sin(t * 2) * 6;
  return `<g transform="scale(${s},1)"><ellipse cx="-10" cy="${b}" rx="150" ry="62" fill="#8A6248" stroke="${INK}" stroke-width="8"/><ellipse cx="-10" cy="${b - 14}" rx="110" ry="36" fill="#C9A07E"/>`
    + `<path d="M-150,${b} Q-215,${b - 30} -230,${b + 10}" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-150,${b} Q-215,${b - 30} -230,${b + 10}" stroke="#8A6248" stroke-width="18" fill="none" stroke-linecap="round"/>`
    + `<circle cx="150" cy="${b - 30}" r="62" fill="#C9A07E" stroke="${INK}" stroke-width="8"/><circle cx="130" cy="${b - 82}" r="16" fill="#8A6248" stroke="${INK}" stroke-width="6"/>`
    + `<path d="M120,${b - 40} q8,-8 16,0 M160,${b - 40} q8,-8 16,0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="185" cy="${b - 18}" rx="12" ry="9" fill="${INK}"/>`
    + `<path d="M190,${b - 8} l45,-6 M190,${b - 2} l45,8" stroke="${INK}" stroke-width="3"/>`
    + `<path d="M60,${b - 40} Q${mano ? 150 : 80},${b - (mano ? 120 : 110)} ${mano ? 230 : 110},${b - (mano ? 100 : 120)}" stroke="${INK}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M60,${b - 40} Q${mano ? 150 : 80},${b - (mano ? 120 : 110)} ${mano ? 230 : 110},${b - (mano ? 100 : 120)}" stroke="#8A6248" stroke-width="14" fill="none" stroke-linecap="round"/></g>`;
};
const alga25 = (t, x, h) => `<path d="M${x},140 Q${x + 30 * Math.sin(t * 2 + x)},${140 - h / 2} ${x - 10},${140 - h}" stroke="#4F8A4C" stroke-width="22" fill="none" stroke-linecap="round"/>`
  + [.3, .55, .8].map(k => `<ellipse cx="${x + 20}" cy="${(140 - h * k).toFixed(0)}" rx="26" ry="11" fill="#6FAE6C" stroke="${INK}" stroke-width="4" transform="rotate(-30 ${x + 20} ${(140 - h * k).toFixed(0)})"/>`).join('');
const agua25 = t => `<path d="M-420,30 Q-300,${10 + 10 * Math.sin(t * 2)} -180,30 T60,30 T300,30 T420,30 L420,150 L-420,150Z" fill="#5FA8C8" opacity=".85"/>`;
const pareja25 = (t, sep, mano) => G(-sep, 0, .85, nutria25(t, 1, mano)) + G(sep, 0, .85, nutria25(t, -1, mano));

const T = { flotan: tRen(2), olas: tPal('pero las olas'), patitas: tRen(3), algas: tPal('y muchas se enrollan'), ternura: tRen(4), cierre: tRen(5), miau: tPal('miau y fuera') };
const sep25 = t => t < T.olas ? 190 : t < T.patitas ? mix(190, 235, eio(lin(t, T.olas, T.olas + 2))) : mix(235, 168, eio(lin(t, T.patitas, T.patitas + 1)));

episodioV6({
  fin: DUR, gancho: ['DUERMEN TOMADOS', 'DE LA MANO'], serie: { txt: 'DATO RÁPIDO', col: '#E9914F' },
  look: 'diver', fondoBase: t => oceano(t),
  intro: t => G(540, 650, popVivo(t, tRen(1) + .4, T.flotan - .2) * 1.05, pareja25(t, 168, 1) + agua25(t)),
  tramos: [
    { a: T.flotan, b: T.patitas, gato: 'presentador', dib: t => bloque(t, T.flotan + .1, T.patitas - .2,
      G(540, 770, 1.1, pareja25(t, sep25(t), 0) + agua25(t))
      + etiquetaGrande(t, T.flotan + .2, T.olas - .1, 'DUERMEN FLOTANDO', 450, 66, '#FBF4E6')
      + etiquetaGrande(t, T.olas, T.patitas - .3, '¡LAS OLAS LAS SEPARAN!', 450, 58, '#7FD4F5'), 380, 1100) },
    { a: T.patitas, b: T.ternura, gato: 'presentador', dib: t => bloque(t, T.patitas + .1, T.ternura - .2,
      G(540, 770, 1.1, pareja25(t, sep25(t), 1) + agua25(t) + (t > T.algas ? [-380, -20, 360].map((x, i) => alga25(t, x, 210 + 30 * (i % 2))).join('') : ''))
      + etiquetaGrande(t, T.patitas + .2, T.algas - .1, '¡DE LAS PATITAS!', 450, 66, '#F29BC4')
      + etiquetaGrande(t, T.algas, T.ternura - .3, 'ALGAS = ANCLA', 450, 70, '#8FD18A'), 380, 1100) },
    { a: T.ternura, b: T.cierre, gato: 'centro', mood: REACCION.amor },
  ],
  encima: t => efectoReaccion(t, T.ternura + .2, 'amor', 540, 760),
  reacciones: [[T.ternura, 1.6, 'primerPlano', REACCION.amor]],
  claves: ['mano', 'nutrias', 'flotando', 'olas', 'patitas', 'algas', 'ancla', 'ternura'],
  dings: [T.patitas + .4, T.algas], destellos: [T.patitas + .4],
  fuente: 'IFAW', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿DE LA MANO', 'CON QUIÉN?'],
  portada: { fondo: oceano(2), l1: 'DUERMEN', l2: 'TOMADAS', l3: 'DE LA MANO', gestos: { look: 'diver', ...REACCION.amor } },
});
