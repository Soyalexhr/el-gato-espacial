// EP26 · Misión: dentro del cuerpo #26 · ¿Por qué te suena la panza? (kit v6, solo el gato)
const grrr26 = (t, s = 1) => G(0, 0, s * (1 + .06 * Math.sin(t * 18)), big('GRRR', 0, 30, 150, '#F2C14E', 14), 4 * Math.sin(t * 23));
const olas26 = (t, k = 1) => [0, 1, 2].map(i => `<path d="M-300,${-60 + i * 60} Q-150,${-60 + i * 60 - 40 * k * Math.sin(t * 5 + i)} 0,${-60 + i * 60} T300,${-60 + i * 60}" stroke="#F29BC4" stroke-width="14" fill="none" stroke-linecap="round" opacity="${(.9 - i * .2).toFixed(1)}"/>`).join('');

const T = { nombre: tRen(2), griego: tPal('viene del griego'), tubos: tRen(3), olas: tPal('que se aprietan'), grrr: tPal('ese movimiento'), bigotes: tRen(4),
  dato: tPal('dato miau ravilloso'), horas: tPal('unas dos horas'), limpia: tPal('hace limpieza'), vacia: tRen(5), hambre: tPal('por eso se oye'), cierre: tRen(6), miau: tPal('miau y fuera') };

episodioV6({
  fin: DUR, gancho: ['¿TU PANZA RUGE', 'EN PLENA CLASE?'], serie: { txt: 'DENTRO DEL CUERPO', col: '#D9645A', n: 26 },
  look: 'doctor', fondoBase: t => (t < tRen(2) ? salonClases(t) : estomagoDentro(t)),
  intro: t => G(540, 620, popVivo(t, tRen(1) + .5, T.nombre - .2) * .8, flotar(t, estomagoProp(.3), 1)),
  tramos: [
    { a: T.nombre, b: T.tubos, gato: 'presentador', fondo: t => estomagoDentro(t), dib: t => bloque(t, T.nombre + .1, T.tubos - .2,
      G(540, 800, 1, grrr26(t)) + etiquetaGrande(t, T.nombre + .3, T.griego - .1, '¡BORBORIGMOS!', 450, 72, '#F29BC4')
      + etiquetaGrande(t, T.griego, T.tubos - .3, 'SUENA COMO EL RUIDO', 450, 62, '#FBF4E6') + nota(t, T.griego + .3, T.tubos - .3, 'viene del griego', 540, 1040, 50, '#7FD4F5'), 380, 1100) },
    { a: T.tubos, b: T.bigotes, gato: 'presentador', fondo: t => intestinoDentro(t), dib: t => bloque(t, T.tubos + .1, T.bigotes - .2,
      (t < T.grrr ? G(540, 790, .95, flotar(t, digestivo(t), 1, .4)) : G(540, 780, .9, grrr26(t)))
      + (t > T.olas && t < T.grrr ? G(540, 980, .8, olas26(t)) : '')
      + etiquetaGrande(t, T.tubos + .3, T.olas - .1, 'TUBOS CON MÚSCULOS', 450, 62, '#FBF4E6')
      + etiquetaGrande(t, T.olas, T.grrr - .1, 'SE APRIETAN EN OLAS', 450, 62, '#F29BC4')
      + etiquetaGrande(t, T.grrr, T.bigotes - .3, '¡ESO HACE EL GRRR!', 450, 66, '#F2C14E'), 380, 1100) },
    { a: T.dato, b: T.vacia, gato: 'presentador', fondo: t => estomagoDentro(t), dib: t => bloque(t, T.dato + .1, T.vacia - .2,
      (t < T.limpia ? G(380, 800, .9, flotar(t, relojArena(t), 1)) + G(740, 800, .9, flotar(t, estomagoProp(0), 2)) : G(540, 790, 1, olas26(t, 1.6)) + G(540, 920, .8, estomagoProp(0)))
      + etiquetaGrande(t, T.dato + .2, T.horas - .1, 'DATO MIAU-RAVILLOSO', 450, 62, '#F2C14E')
      + etiquetaGrande(t, T.horas, T.limpia - .1, 'UNAS 2 HORAS VACÍO...', 450, 60, '#FBF4E6')
      + etiquetaGrande(t, T.limpia, T.vacia - .3, '¡LIMPIEZA CON OLAS!', 450, 64, '#8FD18A'), 380, 1100) },
    { a: T.vacia, b: T.cierre, gato: 'presentador', fondo: t => estomagoDentro(t), dib: t => bloque(t, T.vacia + .1, T.cierre - .2,
      G(320, 800, .8, estomagoProp(1)) + G(320, 640, .5, grrr26(t, .7)) + G(760, 800, .8, estomagoProp(0)) + G(760, 640, 1, grrr26(t, 1.1))
      + nota(t, T.vacia + .5, T.cierre - .3, 'llena', 320, 1040, 50, '#FBF4E6') + nota(t, T.vacia + .7, T.cierre - .3, 'vacía', 760, 1040, 50, '#F2C14E')
      + etiquetaGrande(t, T.vacia + .2, T.hambre - .1, 'VACÍA SUENA MÁS', 450, 66, '#FBF4E6')
      + etiquetaGrande(t, T.hambre, T.cierre - .3, '¡POR ESO CON HAMBRE!', 450, 60, '#F2C14E'), 380, 1100) },
  ],
  reacciones: [[T.bigotes, .9, 'primerPlano', REACCION.sorpresa]], sacudidas: [[T.bigotes, .5], [T.grrr, .4]],
  claves: ['panza', 'hambre', 'borborigmos', 'griego', 'estómago', 'intestinos', 'músculos', 'olas', 'gruñido', 'limpieza', 'sonido'],
  dings: [T.grrr, T.limpia, T.hambre], destellos: [T.limpia],
  fuente: 'HARVARD HEALTH', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿TE HA RUGIDO', 'EN CLASE?'],
  portada: { fondo: salonClases(2), l1: '¿POR QUÉ', l2: 'TE SUENA', l3: 'LA PANZA?', gestos: { look: 'doctor', eye: 'big', mouthT: 'o', arms: 'shrug', emoteT: 'exclaim' } },
});
