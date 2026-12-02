// EP27 · Misión: animales #27 · ¿Por qué los perros mueven la cola? (kit v6, solo el gato)
const perroAtras27 = (t, sesgo = 0, col = '#D9A066') => { // perro visto por detrás; sesgo +1 = cola más a SU derecha (derecha de la pantalla)
  const a = sesgo * 35 + 28 * Math.sin(t * 12);
  return `<path d="M-90,120 L-100,250 M90,120 L100,250" stroke="${INK}" stroke-width="52" stroke-linecap="round"/><path d="M-90,120 L-100,250 M90,120 L100,250" stroke="${col}" stroke-width="38" stroke-linecap="round"/>`
    + `<g transform="translate(0,-60)"><circle cy="-110" r="88" fill="${col}" stroke="${INK}" stroke-width="9"/>`
    + `<path d="M-70,-170 Q-140,-120 -110,-40 Q-80,-90 -50,-150Z M70,-170 Q140,-120 110,-40 Q80,-90 50,-150Z" fill="#8A5A3C" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`
    + `<ellipse cy="90" rx="150" ry="130" fill="${col}" stroke="${INK}" stroke-width="9"/><ellipse cy="60" rx="18" ry="12" fill="#8A5A3C"/>`
    + `<g transform="rotate(${a.toFixed(1)} 0 20)"><path d="M0,20 Q22,-70 0,-150" stroke="${INK}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M0,20 Q22,-70 0,-150" stroke="${col}" stroke-width="26" fill="none" stroke-linecap="round"/></g>`;
};
const pantalla27 = (t, sesgo) => `<rect x="-200" y="-150" width="400" height="300" rx="24" fill="#2B2E3A" stroke="${INK}" stroke-width="9"/>` + G(0, 0, .55, perroAtras27(t, sesgo, '#B8B4C4'));

const T = { cuerpo: tRen(2), emociones: tPal('puede ser alegria'), italia: tRen(3), dueno: tPal('cuando un perro ve'), extrano: tPal('y frente a un perro'),
  bigotes: tRen(4), dato: tPal('dato miau ravilloso'), corazon: tPal('al ver colas'), tendencia: tRen(5), orejas: tPal('asi que fijate'), cierre: tRen(6), miau: tPal('miau y fuera') };

episodioV6({
  fin: DUR, gancho: ['MUEVE LA COLA...', '¿ESTÁ FELIZ?'], serie: { txt: 'MISIÓN: ANIMALES', col: '#6DB37A', n: 27 },
  look: 'explorer', fondoBase: t => parqueJuegos(t),
  intro: t => G(540, 640, popVivo(t, tRen(1) + .5, T.cuerpo - .2) * .9, flotar(t, perroHD(t), 1)),
  tramos: [
    { a: T.cuerpo, b: T.italia, gato: 'presentador', dib: t => bloque(t, T.cuerpo + .1, T.italia - .2,
      G(540, 800, 1, flotar(t, perroHD(t), 1)) + etiquetaGrande(t, T.cuerpo + .3, T.italia - .3, 'HABLA CON EL CUERPO', 450, 62, '#FBF4E6')
      + nota(t, T.emociones, T.italia - .3, 'alegría · nervios · alerta', 540, 1050, 48, '#F2C14E'), 380, 1100) },
    { a: T.italia, b: T.bigotes, gato: 'presentador', look: 'scientist', fondo: t => laboratorio(t), dib: t => bloque(t, T.italia + .1, T.bigotes - .2,
      (t < T.dueno ? G(540, 790, 1, flotar(t, lupaHD(t), 1)) : G(540, 820, .8, perroAtras27(t, t < T.extrano ? 1 : -1))
        + G(t < T.extrano ? 840 : 240, 640, popVivo(t, t < T.extrano ? T.dueno + .8 : T.extrano + .6, t < T.extrano ? T.extrano - .1 : T.bigotes - .3), big(t < T.extrano ? '♥' : '!', 0, 0, 120, t < T.extrano ? '#F29BC4' : '#D9645A', 10)))
      + etiquetaGrande(t, T.italia + .3, T.dueno - .1, 'ESTUDIO EN ITALIA', 450, 66, '#F2C14E')
      + etiquetaGrande(t, T.dueno, T.extrano - .1, 'SU DUEÑO: A LA DERECHA', 450, 58, '#8FD18A')
      + etiquetaGrande(t, T.extrano, T.bigotes - .3, 'EXTRAÑO: A LA IZQUIERDA', 450, 56, '#D9645A'), 380, 1100) },
    { a: T.dato, b: T.tendencia, gato: 'presentador', dib: t => bloque(t, T.dato + .1, T.tendencia - .2,
      G(370, 800, .9, pantalla27(t, -1)) + G(790, 800, popVivo(t, T.corazon, T.tendencia - .3) * .55, corazonHD(t, 140))
      + etiquetaGrande(t, T.dato + .2, T.corazon - .1, '¡OTROS PERROS LO NOTAN!', 450, 58, '#F2C14E')
      + etiquetaGrande(t, T.corazon, T.tendencia - .3, '¡SU CORAZÓN SE ACELERA!', 450, 56, '#F29BC4'), 380, 1100) },
    { a: T.tendencia, b: T.cierre, gato: 'presentador', mood: { eye: 'open', arms: 'chin', emoteT: 'idea' }, dib: t => bloque(t, T.tendencia + .1, T.cierre - .2,
      G(540, 800, 1, flotar(t, perroHD(t), 1)) + (t > T.orejas ? G(700, 700, .7, lupaHD(t)) : '')
      + etiquetaGrande(t, T.tendencia + .2, T.orejas - .1, 'ES SOLO UNA TENDENCIA', 450, 58, '#FBF4E6')
      + etiquetaGrande(t, T.orejas, T.cierre - .3, 'MIRA OREJAS Y CUERPO', 450, 60, '#7FD4F5'), 380, 1100) },
  ],
  reacciones: [[T.bigotes, .9, 'primerPlano', REACCION.sorpresa]], sacudidas: [[T.bigotes, .5]],
  claves: ['perro', 'cola', 'feliz', 'cuerpo', 'italia', 'dueño', 'derecho', 'izquierdo', 'izquierda', 'corazón', 'tendencia', 'orejas'],
  dings: [T.dueno, T.extrano, T.corazon], destellos: [T.dueno],
  fuente: 'CURRENT BIOLOGY', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿HACIA DÓNDE', 'LA MUEVE?'],
  portada: { fondo: parqueJuegos(2), l1: '¿COLA QUE', l2: 'SE MUEVE =', l3: 'PERRO FELIZ?', gestos: { look: 'explorer', eye: 'big', mouthT: 'o', arms: 'shrug', emoteT: 'question' } },
});
