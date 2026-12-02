// EP23 · Misión: espacio #23 · Los astronautas crecen en el espacio (kit v6, solo el gato)
const lata23 = () => `<rect x="-60" y="-75" width="120" height="150" rx="12" fill="#7FA6E0" stroke="${INK}" stroke-width="7"/><ellipse cy="-75" rx="60" ry="16" fill="#D8D4E0" stroke="${INK}" stroke-width="7"/>${big('ATÚN', 0, 12, 34, '#FBF4E6', 6)}`;
const columna23 = k => { // k = 0 apretada → 1 estirada (vértebras con cojines)
  const d = mix(10, 34, k), h = 50; let s = '', y = -(7 * h + 6 * d) / 2;
  for (let i = 0; i < 7; i++) { s += `<rect x="-85" y="${y.toFixed(1)}" width="170" height="${h}" rx="18" fill="#F3E3C3" stroke="${INK}" stroke-width="7"/><path d="M-120,${(y + h / 2).toFixed(1)} L-85,${(y + h / 2).toFixed(1)} M85,${(y + h / 2).toFixed(1)} L120,${(y + h / 2).toFixed(1)}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`; y += h;
    if (i < 6) { s += `<ellipse cy="${(y + d / 2).toFixed(1)}" rx="70" ry="${(d / 2 + 2).toFixed(1)}" fill="#7FD4F5" stroke="${INK}" stroke-width="5"/>`; y += d; } }
  return s;
};
const flechas23 = (t, k) => [-170, 0, 170].map((x, i) => G(x, -40 + 20 * Math.sin(t * 4 + i), k, `<path d="M0,-70 L0,40 M-34,8 L0,46 L34,8" stroke="#D9645A" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)).join('');

const T = { aplasta: tRen(2), torre: tRen(3), espacio: tPal('en el espacio no hay'), estira: tPal('se relajan'), bigotes: tRen(4), nasa: tPal('segun la nasa'),
  cm: tPal('si mides'), atun: tPal('mas que una lata'), volver: tRen(5), regresa: tPal('regresan a su estatura'), manana: tRen(6), cierre: tRen(7), miau: tPal('miau y fuera') };
const estira = t => t < T.estira ? 1 : t < T.volver + 1 ? 1 - eio(lin(t, T.estira, T.estira + 1.4)) : eio(lin(t, T.volver + 1, T.regresa));

episodioV6({
  fin: DUR, gancho: ['SI VAS AL ESPACIO...', '¡REGRESAS MÁS ALTO!'], serie: { txt: 'MISIÓN: ESPACIO', col: '#7FA6E0', n: 23 },
  look: 'astro', fondoBase: t => espacioProfundo(t, 'orbita'),
  intro: t => G(540, 600, popVivo(t, tRen(1) + .5, T.aplasta - .2) * .9, flotar(t, cohetePequeno(t), 1)),
  tramos: [
    { a: T.aplasta, b: T.torre, gato: 'presentador', fondo: t => cieloTierra(t, 0), dib: t => bloque(t, T.aplasta + .1, T.torre - .2,
      G(540, 860, 1.1, columna23(0)) + G(540, 650, 1, flechas23(t, popVivo(t, T.aplasta + .5, T.torre - .3)))
      + etiquetaGrande(t, T.aplasta + .3, T.torre - .3, 'LA GRAVEDAD APLASTA', 450, 62, '#FBF4E6'), 380, 1100) },
    { a: T.torre, b: T.espacio, gato: 'presentador', fondo: t => cieloTierra(t, 0), dib: t => bloque(t, T.torre + .1, T.espacio - .2,
      G(540, 790, 1.3, flotar(t, columna23(0), 1, .4)) + etiquetaGrande(t, T.torre + .3, T.espacio - .3, 'HUESOS Y COJINES', 450, 66, '#F2C14E')
      + nota(t, T.torre + 1.4, T.espacio - .3, 'tu columna', 540, 1050, 50, '#7FD4F5'), 380, 1100) },
    { a: T.espacio, b: T.bigotes, gato: 'presentador', fondo: t => estacionInterior(t), dib: t => bloque(t, T.espacio + .1, T.bigotes - .2,
      G(540, 790, 1.3, flotar(t, columna23(1 - estira(t)), 1, .6)) + etiquetaGrande(t, T.espacio + .3, T.estira - .1, 'SIN NADA QUE LA APRIETE', 450, 56, '#FBF4E6')
      + etiquetaGrande(t, T.estira, T.bigotes - .3, '¡LA COLUMNA SE ESTIRA!', 450, 58, '#8FD18A'), 380, 1100) },
    { a: T.nasa, b: T.volver, gato: 'presentador', fondo: t => estacionInterior(t), dib: t => bloque(t, T.nasa + .1, T.volver - .2,
      (t < T.cm ? G(540, 790, 1, big('+' + contarNumero(t, T.nasa + .8, T.nasa + 2.4, 0, 3) + ' %', 0, 40, 210, '#F2C14E', 14))
        : G(380, 800, .62, regla(.85)) + G(760, 820, popVivo(t, T.atun, T.volver - .3) * 1.2, flotar(t, lata23(), 2)))
      + etiquetaGrande(t, T.nasa + .2, T.cm - .1, 'SEGÚN LA NASA', 450, 66, '#7FD4F5')
      + etiquetaGrande(t, T.cm, T.volver - .3, '¡UNOS 5 CM MÁS!', 450, 68, '#F2C14E'), 380, 1100) },
    { a: T.volver, b: T.manana, gato: 'presentador', fondo: t => cieloTierra(t, 0), mood: { eye: 'happy', arms: 'point', emoteT: 'idea' }, dib: t => bloque(t, T.volver + .1, T.manana - .2,
      G(540, 790, 1.3, flotar(t, columna23(1 - estira(t)), 1, .4)) + etiquetaGrande(t, T.volver + .2, T.regresa - .1, 'DATO MIAU-RAVILLOSO', 450, 62, '#F2C14E')
      + etiquetaGrande(t, T.regresa, T.manana - .3, 'VUELVEN A SU ESTATURA', 450, 60, '#FBF4E6'), 380, 1100) },
    { a: T.manana, b: T.cierre, gato: 'presentador', look: 'pajamas', fondo: t => dormitorio(t), mood: REACCION.sorpresa, dib: t => bloque(t, T.manana + .1, T.cierre - .2,
      G(330, 800, .9, flotar(t, despertador(7, t, true), 1)) + G(760, 820, .6, regla(.9))
      + etiquetaGrande(t, T.manana + .2, T.cierre - .3, '¡MÁS ALTO EN LA MAÑANA!', 450, 58, '#F2C14E'), 380, 1100) },
  ],
  reacciones: [[T.bigotes, .9, 'primerPlano', REACCION.sorpresa]], sacudidas: [[T.bigotes, .5]],
  claves: ['espacio', 'alto', 'gravedad', 'columna', 'cojines', 'estira', 'nasa', 'tres', 'cinco', 'atún', 'estatura', 'mañana'],
  dings: [T.estira, T.cm, T.regresa], destellos: [T.nasa + 2.4],
  fuente: 'NASA', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿QUÉ OTRA', 'MISIÓN?'],
  portada: { fondo: espacioProfundo(2, 'orbita'), l1: 'EN EL ESPACIO', l2: '¡CRECES', l3: 'MÁS ALTO!', gestos: { look: 'astro', eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' } },
});
