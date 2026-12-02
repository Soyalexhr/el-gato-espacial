// EP28 · Misión: dentro del cuerpo #28 · ¿Por qué se congela el cerebro con el helado? (kit v6, solo el gato)
// Cierre ajustado a mano en subs.json: «¡Miau y fuera!» = 54.83–56.41 (comparación acústica con el cierre de otros episodios).
const vaso28 = (t, k) => `<g transform="scale(1,${k.toFixed(3)})">${vasoSanguineo(t, 640)}</g>`;
const frio28 = t => [-200, 0, 200].map((x, i) => G(x, -150 + 15 * Math.sin(t * 3 + i), .45, copoNieveHD(t + i))).join('');

const T = { nombre: tRen(2), mejor: tPal('mejor le decimos'), paladar: tRen(3), frio: tPal('el frio hace'), abren: tPal('se abran de golpe'),
  nervio: tRen(4), frente: tPal('y tu cerebro cree'), bigotes: tRen(5), dato: tPal('dato miau ravilloso'), segundos: tPal('y el dolor casi'),
  estudio: tRen(6), doble: tPal('duplico'), atun: tPal('calma con el helado'), cierre: tRen(7), miau: tPal('miau y fuera') };
const kVaso = t => t < T.frio + .3 ? 1 : t < T.abren ? mix(1, .45, eio(lin(t, T.frio + .3, T.frio + 1.5))) : mix(.45, 1.35, eo(lin(t, T.abren, T.abren + .4)));

episodioV6({
  fin: DUR, gancho: ['COMES HELADO RÁPIDO', 'Y... ¡ZAS!'], serie: { txt: 'DENTRO DEL CUERPO', col: '#D9645A', n: 28 },
  look: 'doctor', fondoBase: t => (t < tRen(2) || t >= T.cierre ? calleMexicana(t) : bocaDentro(t)),
  intro: t => G(540, 620, popVivo(t, tRen(1) + .5, T.nombre - .2) * .9, flotar(t, heladoHD(t), 1)),
  tramos: [
    { a: T.nombre, b: T.paladar, gato: 'presentador', mood: { eye: 'big', mouthT: 'wavy', arms: 'shrug', emoteT: 'sweat' }, dib: t => bloque(t, T.nombre + .1, T.paladar - .2,
      G(540, 860, .8, flotar(t, heladoHD(t), 1)) + frio28(t).replace(/^/, '')
      + (t < T.mejor ? G(540, 540, popVivo(t, T.nombre + 1, T.mejor - .1), big('GANGLIONEURALGIA', 0, 0, 58, '#7FD4F5', 10) + big('ESFENOPALATINA', 0, 80, 62, '#7FD4F5', 10))
        : G(540, 540, popVivo(t, T.mejor, T.paladar - .3), big('CONGELAMIENTO', 0, 0, 70, '#F2C14E', 12) + big('CEREBRAL', 0, 86, 78, '#F2C14E', 12))), 380, 1100) },
    { a: T.paladar, b: T.nervio, gato: 'presentador', dib: t => bloque(t, T.paladar + .1, T.nervio - .2,
      G(540, 820, 1, flotar(t, vaso28(t, kVaso(t)), 1, .3)) + (t > T.frio ? G(540, 680, 1, frio28(t)) : '')
      + etiquetaGrande(t, T.paladar + .2, T.frio - .1, 'EMPIEZA EN EL PALADAR', 450, 58, '#FBF4E6')
      + etiquetaGrande(t, T.frio, T.abren - .1, 'EL FRÍO LOS APRIETA', 450, 62, '#7FD4F5')
      + etiquetaGrande(t, T.abren, T.nervio - .3, '¡Y SE ABREN DE GOLPE!', 450, 60, '#D9645A'), 380, 1100) },
    { a: T.nervio, b: T.bigotes, gato: 'presentador', fondo: t => redNeuronal(t), dib: t => bloque(t, T.nervio + .1, T.bigotes - .2,
      (t < T.frente ? G(540, 800, 1, flotar(t, neurona(t), 1, .3)) : G(540, 800, 1, flotar(t, cerebroHD(t, 'frontal'), 1, .3)))
      + etiquetaGrande(t, T.nervio + .2, T.frente - .1, 'UN NERVIO AVISA', 450, 66, '#FBF4E6')
      + etiquetaGrande(t, T.frente, T.bigotes - .3, '¡DOLOR EN LA FRENTE!', 450, 62, '#F2C14E'), 380, 1100) },
    { a: T.dato, b: T.estudio, gato: 'presentador', fondo: t => redNeuronal(t), dib: t => bloque(t, T.dato + .1, T.estudio - .2,
      (t < T.segundos ? G(420, 800, .85, flotar(t, cerebroHD(t), 1)) + G(800, 800, .7, termometroHD(.55, t)) : G(540, 800, 1.2, relojArena(t)))
      + etiquetaGrande(t, T.dato + .2, T.segundos - .1, '¡NO SE CONGELA!', 450, 68, '#8FD18A')
      + etiquetaGrande(t, T.segundos, T.estudio - .3, 'SE VA EN SEGUNDOS', 450, 64, '#FBF4E6'), 380, 1100) },
    { a: T.estudio, b: T.cierre, gato: 'presentador', look: 'chef', fondo: t => calleMexicana(t), dib: t => bloque(t, T.estudio + .1, T.cierre - .2,
      (t < T.atun ? G(320, 800, .8, flotar(t, heladoHD(t), 1)) + G(740, 760, 1, big('< 5 s', 0, 0, 110, '#7FD4F5', 12)) + G(740, 900, popVivo(t, T.doble, T.atun - .2), big('×2', 0, 0, 130, '#D9645A', 12))
        : G(540, 800, 1, flotar(t, heladoHD(t), 1)) + G(700, 640, .8, `<rect x="-60" y="-40" width="120" height="80" rx="10" fill="#7FA6E0" stroke="${INK}" stroke-width="7"/>${big('ATÚN', 0, 14, 32, '#FBF4E6', 5)}`, 15))
      + etiquetaGrande(t, T.estudio + .2, T.doble - .1, 'COMER EN MENOS DE 5 S...', 450, 58, '#FBF4E6')
      + etiquetaGrande(t, T.doble, T.atun - .1, '¡EL DOBLE DE PROBABLE!', 450, 58, '#D9645A')
      + etiquetaGrande(t, T.atun, T.cierre - .3, '¡CALMA CON EL HELADO!', 450, 58, '#F2C14E'), 380, 1100) },
  ],
  encima: t => efectoReaccion(t, T.atun + .2, 'amor', 760, 1000),
  reacciones: [[T.bigotes, .9, 'primerPlano', REACCION.sorpresa]], sacudidas: [[T.bigotes, .5], [T.abren, .4]],
  claves: ['helado', 'frente', 'cabeza', 'congelamiento', 'paladar', 'frío', 'vasos', 'golpe', 'nervio', 'cerebro', 'segundos', 'cinco', 'atún'],
  dings: [T.abren, T.frente, T.doble], destellos: [T.dato + .3],
  fuente: 'JOHNS HOPKINS', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿TU HELADO', 'FAVORITO?'],
  portada: { fondo: calleMexicana(2), l1: '¿SE CONGELA', l2: 'TU CEREBRO', l3: 'CON HELADO?', gestos: { look: 'doctor', eye: 'big', mouthT: 'wavy', arms: 'shrug', emoteT: 'sweat' } },
});
