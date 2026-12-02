// EP22 · Misión: dentro del cuerpo #22 · ¿Por qué no puedes hacerte cosquillas? (kit v6, solo el gato)
const pluma22 = t => { let b = ''; for (let i = 0; i < 9; i++) { const y = -150 + i * 34, w = 70 - Math.abs(i - 3) * 7;
    b += `<path d="M0,${y} Q${-w * .6},${y - 18} ${-w},${y - 4} M0,${y} Q${w * .6},${y - 18} ${w},${y - 4}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  return G(0, 0, 1, `<path d="M0,-190 Q90,-120 70,40 Q40,150 0,170 Q-40,150 -70,40 Q-90,-120 0,-190Z" fill="#F29BC4" stroke="${INK}" stroke-width="8"/>` + b
    + `<path d="M0,-190 L0,240" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`, Math.sin(t * 7) * 18);
};
const volumen22 = k => { let s = ''; for (let i = 0; i < 6; i++) { const h = 50 + i * 38, on = i < Math.round(k * 6);
    s += `<rect x="${-250 + i * 90}" y="${120 - h}" width="64" height="${h}" rx="12" fill="${on ? ['#8FD18A', '#8FD18A', '#F2C14E', '#F2C14E', '#E9914F', '#D9645A'][i] : '#3A3646'}" stroke="${INK}" stroke-width="6"/>`; }
  return s + big('🔊', -330, 100, 90, '#FBF4E6', 0);
};

const T = { cerebelo: tRen(2), vigila: tPal('un vigilante'), mano: tRen(3), sabe: tPal('el cerebelo ya sabe'), tranq: tPal('tranquilo soy yo'),
  vol: tRen(4), sorpresa: tPal('sin sorpresa'), bigotes: tRen(5), dato: tPal('dato miau ravilloso'), robot: tPal('unos cientificos'), retraso: tPal('si la maquina'),
  aparecen: tPal('las cosquillas si'), cierre: tRen(6), miau: tPal('miau y fuera') };
const volK = t => t < T.vol + .5 ? 1 : t < T.sorpresa ? mix(1, .17, eio(lin(t, T.vol + .5, T.sorpresa - .3))) : .17;

episodioV6({
  fin: DUR, gancho: ['¿POR QUÉ NO PUEDES', 'HACERTE COSQUILLAS?'], serie: { txt: 'DENTRO DEL CUERPO', col: '#D9645A', n: 22 },
  look: 'doctor', fondoBase: t => redNeuronal(t),
  intro: t => G(540, 620, popVivo(t, tRen(1) + .5, T.cerebelo - .2) * .9, pluma22(t)),
  tramos: [
    { a: T.cerebelo, b: T.mano, gato: 'presentador', dib: t => bloque(t, T.cerebelo + .1, T.mano - .2,
      G(540, 790, 1, flotar(t, cerebroHD(t, 'cerebelo'), 1, .4)) + etiquetaGrande(t, T.cerebelo + .3, T.mano - .3, 'EL CEREBELO', 450, 72, '#F2C14E')
      + nota(t, T.vigila, T.mano - .3, 'el vigilante del movimiento', 540, 1050, 48, '#7FD4F5'), 380, 1100) },
    { a: T.mano, b: T.vol, gato: 'presentador', dib: t => bloque(t, T.mano + .1, T.vol - .2,
      (t < T.tranq ? G(330, 800, .8, flotar(t, manoHD(t, 1), 1)) + G(740, 790, .75, pluma22(t)) :
        G(400, 830, .75, flotar(t, cerebroHD(t, 'cerebelo'), 1)) + globoDialogo(t, T.tranq, T.vol - .2, '¡SOY YO!', 760, 640, 520, 760))
      + etiquetaGrande(t, T.mano + .3, T.sabe - .1, 'MUEVES TU MANO...', 450, 66, '#FBF4E6')
      + etiquetaGrande(t, T.sabe, T.tranq - .1, 'YA SABE DÓNDE Y CUÁNDO', 450, 58, '#F2C14E')
      + etiquetaGrande(t, T.tranq, T.vol - .3, 'Y AVISA AL CEREBRO', 450, 62, '#7FD4F5'), 380, 1100) },
    { a: T.vol, b: T.bigotes, gato: 'presentador', dib: t => bloque(t, T.vol + .1, T.bigotes - .2,
      G(580, 800, 1.2, volumen22(volK(t)))
      + etiquetaGrande(t, T.vol + .3, T.sorpresa - .1, 'LE BAJA EL VOLUMEN', 450, 64, '#FBF4E6')
      + etiquetaGrande(t, T.sorpresa, T.bigotes - .3, '¡SIN SORPRESA...', 450, 70, '#F2C14E')
      + nota(t, T.sorpresa + .9, T.bigotes - .3, '...no hay cosquillas!', 540, 1050, 52, '#D9645A'), 380, 1100) },
    { a: T.dato, b: T.cierre, gato: 'presentador', look: 'scientist', fondo: t => laboratorio(t), dib: t => bloque(t, T.dato + .1, T.cierre - .2,
      G(330, 810, .9, flotar(t, robotProp(t), 1)) + (t > T.retraso ? G(760, 790, .8, pluma22(t - .4)) + temporizador(t, T.retraso, T.aparecen, 760, 1020) : '')
      + etiquetaGrande(t, T.dato + .2, T.robot - .1, 'DATO MIAU-RAVILLOSO', 450, 62, '#F2C14E')
      + etiquetaGrande(t, T.robot, T.retraso - .1, '¡ENGAÑARON AL CEREBRO!', 450, 58, '#FBF4E6')
      + etiquetaGrande(t, T.retraso, T.aparecen - .1, 'UN ROBOT CON RETRASO', 450, 60, '#7FD4F5')
      + etiquetaGrande(t, T.aparecen, T.cierre - .3, '¡SÍ HAY COSQUILLAS!', 450, 66, '#8FD18A'), 380, 1100) },
  ],
  encima: t => efectoReaccion(t, T.aparecen + .3, 'risa', 780, 1000),
  reacciones: [[T.bigotes, .9, 'primerPlano', REACCION.sorpresa]], sacudidas: [[T.bigotes, .5]],
  claves: ['cosquillas', 'cerebelo', 'cerebro', 'vigilante', 'tranquilo', 'volumen', 'sorpresa', 'robot'],
  dings: [T.sabe, T.sorpresa, T.aparecen], destellos: [T.aparecen],
  fuente: 'UCL (LONDRES)', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿DÓNDE TIENES', 'COSQUILLAS?'],
  portada: { fondo: redNeuronal(2), l1: '¿NO PUEDES', l2: 'HACERTE', l3: 'COSQUILLAS?', gestos: { look: 'doctor', eye: 'happy', mouthT: 'open', arms: 'shrug', emoteT: 'question' } },
});
