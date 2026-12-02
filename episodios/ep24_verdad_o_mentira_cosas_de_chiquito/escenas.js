// EP24 · ¿Verdad o mentira? Mitos de casa (kit v6, solo el gato): poca luz (MENTIRA), sangre azul (MENTIRA), zanahoria (A MEDIAS)
const gotaAzul24 = () => `<path d="M0,-120 Q80,0 70,50 Q55,120 0,120 Q-55,120 -70,50 Q-80,0 0,-120Z" fill="#7FA6E0" stroke="${INK}" stroke-width="8"/><ellipse cx="-25" cy="30" rx="14" ry="26" fill="#FBF4E6" opacity=".6"/>`;
const ojoCansado24 = (t, k) => ojoHD(t, 0, .4, '#8FB8A0') + `<clipPath id="oc24"><path d="M-175,0 Q-60,-125 175,0 Q60,125 -175,0Z"/></clipPath><g clip-path="url(#oc24)"><rect x="-190" y="-150" width="380" height="${(150 * k + 40).toFixed(1)}" fill="#F2C3A0"/></g>`
  + `<path d="M-190,${(150 * k - 110).toFixed(1)} L190,${(150 * k - 110).toFixed(1)}" stroke="${INK}" stroke-width="9"/>`;
const vitaminaA24 = () => `<rect x="-130" y="-60" width="260" height="120" rx="60" fill="#F2C14E" stroke="${INK}" stroke-width="8"/><path d="M0,-60 L0,60" stroke="${INK}" stroke-width="6"/>${big('VIT A', 0, 18, 54, '#FBF4E6', 8)}`;
const radar24 = t => { const a = t * 2.5;
  return `<circle r="210" fill="#173A2A" stroke="${INK}" stroke-width="9"/><circle r="140" fill="none" stroke="#3F8A5C" stroke-width="4"/><circle r="70" fill="none" stroke="#3F8A5C" stroke-width="4"/>`
    + `<path d="M-210,0 L210,0 M0,-210 L0,210" stroke="#3F8A5C" stroke-width="3"/><path d="M0,0 L${(Math.cos(a) * 205).toFixed(1)},${(Math.sin(a) * 205).toFixed(1)}" stroke="#8FE0A0" stroke-width="10" stroke-linecap="round"/>`
    + `<circle cx="90" cy="-60" r="13" fill="#8FE0A0" opacity="${(.4 + .6 * Math.abs(Math.sin(t * 2))).toFixed(2)}"/><circle cx="-70" cy="110" r="11" fill="#8FE0A0" opacity="${(.4 + .6 * Math.abs(Math.cos(t * 2))).toFixed(2)}"/>`;
};

const T = { resp1: tPal('mentira', 1, tRen(3) - .3), exp1: tPal('los ojos se cansan'), noDana: tPal('pero no hay pruebas'), q2: tRen(4),
  resp2: tPal('mentira', 1, tRen(5) - .3), exp2: tPal('tu sangre siempre'), luz: tPal('las venas se ven'), q3: tRen(6), comenta: tPal('verdad o mentira', 1, tRen(6)),
  resp3: tPal('a medias'), exp3: tPal('tu cuerpo convierte'), sinVit: tPal('y sin esa vitamina'), pero: tPal('pero si ya tienes'),
  bigotes: tRen(8), mito: tPal('el mito se hizo'), radar: tPal('para esconder'), cierre: tRen(9), miau: tPal('miau y fuera') };

episodioV6({
  fin: DUR, gancho: ['¿LEER CON POCA LUZ', 'ARRUINA TU VISTA?'], serie: { txt: '¿VERDAD O MENTIRA?', col: '#D9645A' },
  look: 'detective', fondoBase: t => escenarioShow(t),
  intro: t => botonesVoM(t, tRen(1) + .6, tRen(2) - .15) + tituloVivo(t, tPal('con un'), tRen(2) - .1, 'EDICIÓN', 470, 96)
    + tituloVivo(t, tPal('de mitos de casa'), tRen(2) - .1, 'MITOS DE CASA', 590, 104, '#F2C14E', 2)
    + mitoV6(t, { n: 1, a: tRen(2), resp: T.resp1, exp: T.exp1, b: T.q2, l1: 'LEER CON POCA LUZ', l2: '¿DAÑA TUS OJOS?', veredicto: '¡MENTIRA!',
      pregunta: t => G(400, 840, .8, flotar(t, libroAbierto(t), 1)) + G(760, 840, .7, velaHD(t)),
      explica: t => G(540, 790, 1, flotar(t, ojoCansado24(t, t < T.noDana ? .45 + .1 * Math.sin(t * 3) : .15), 1, .4))
        + etiquetaGrande(t, T.exp1 + .2, T.noDana - .1, 'SE CANSAN Y SE RESECAN', 450, 58, '#FBF4E6')
        + etiquetaGrande(t, T.noDana, T.q2 - .3, '¡PERO NO SE DAÑAN!', 450, 64, '#8FD18A') })
    + mitoV6(t, { n: 2, a: T.q2, resp: T.resp2, exp: T.exp2, b: T.q3, l1: 'DENTRO DE TUS VENAS', l2: '¿LA SANGRE ES AZUL?', veredicto: '¡MENTIRA!',
      pregunta: t => G(540, 830, 1, flotar(t, gotaAzul24(), 1)) + G(700, 700, 1, big('?', 0, 0, 120, '#F2C14E', 10)),
      explica: t => (t < T.luz ? G(540, 790, 1.4, flotar(t, gotaSangre(t), 1)) : G(540, 800, .9, flotar(t, pielCapas(t), 1, .4)))
        + etiquetaGrande(t, T.exp2 + .2, T.luz - .1, '¡SIEMPRE ES ROJA!', 450, 66, '#D9645A')
        + etiquetaGrande(t, T.luz, T.q3 - .3, 'ES UN TRUCO DE LUZ', 450, 64, '#7FD4F5') })
    + mitoV6(t, { n: 3, a: T.q3, resp: T.resp3, exp: T.exp3, b: T.bigotes, l1: 'COMER ZANAHORIA', l2: '¿DA SÚPER VISTA?', veredicto: '¡A MEDIAS!', comenta: [T.comenta, T.resp3 - .15],
      pregunta: t => G(400, 840, 1, flotar(t, zanahoriaHD(), 1)) + G(760, 820, .8, lunaFaseProp(t)),
      explica: t => G(330, 800, .95, flotar(t, zanahoriaHD(), 1)) + G(540, 800, 1, big('→', 0, 20, 90, '#FBF4E6', 8)) + G(770, 800, popVivo(t, T.exp3 + .6, T.bigotes - .3) * .9, vitaminaA24())
        + etiquetaGrande(t, T.exp3 + .2, T.sinVit - .1, 'SE VUELVE VITAMINA A', 450, 60, '#F2C14E')
        + etiquetaGrande(t, T.sinVit, T.pero - .1, 'SIN ELLA: MAL DE NOCHE', 450, 58, '#FBF4E6')
        + etiquetaGrande(t, T.pero, T.bigotes - .3, 'PERO NO DA SÚPER VISTA', 450, 58, '#7FD4F5') }),
  tramos: [
    { a: tRen(2), b: T.exp1, gato: 'presentador', mood: REACCION.duda },
    { a: T.exp1, b: T.q2, gato: 'presentador', look: 'profesor', fondo: t => biblioteca(t) },
    { a: T.q2, b: T.exp2, gato: 'presentador', mood: REACCION.duda },
    { a: T.exp2, b: T.q3, gato: 'presentador', look: 'doctor', fondo: t => hospital(t) },
    { a: T.q3, b: T.exp3, gato: 'presentador', mood: REACCION.duda },
    { a: T.exp3, b: T.bigotes, gato: 'presentador', look: 'granjero', fondo: t => granja(t) },
    { a: T.mito, b: T.cierre, gato: 'presentador', look: 'piloto', fondo: t => sobreNubes(t), dib: t => bloque(t, T.mito + .1, T.cierre - .2,
      G(540, 800, 1, radar24(t)) + G(800, 640, .7, zanahoriaHD(), 25)
      + etiquetaGrande(t, T.mito + .2, T.radar - .1, 'MITO DE LA 2.ª GUERRA', 450, 60, '#F2C14E')
      + etiquetaGrande(t, T.radar, T.cierre - .3, '¡ESCONDÍAN EL RADAR!', 450, 62, '#8FE0A0'), 380, 1100) },
  ],
  reacciones: [[T.resp1, 1, 'primerPlano', { eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'cross' }], [T.resp2, 1, 'primerPlano', { eye: 'happy', mouthT: 'open', arms: 'hips', emoteT: 'cross' }],
    [T.resp3, 1, 'primerPlano', { eye: 'half', mouthT: 'smirk', arms: 'shrug', emoteT: 'half' }], [T.bigotes, .9, 'primerPlano', REACCION.sorpresa]],
  sacudidas: [[T.bigotes, .5]],
  claves: ['luz', 'vista', 'ojos', 'dañen', 'sangre', 'azul', 'roja', 'venas', 'zanahoria', 'vitamina', 'noche', 'guerra', 'radar', 'mentira', 'medias'],
  sellos: [T.resp1, T.resp2, T.resp3], dings: [T.noDana, T.luz, T.radar], destellos: [T.radar],
  sfx: [...ticsCuenta(T.comenta, T.resp3 - .15), [T.resp1 + .05, 'error', .45], [T.resp2 + .05, 'error', .45], [T.resp3 + .05, 'ding', .45]],
  fuente: 'CLEVELAND CLINIC', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿CUÁNTAS', 'ACERTASTE?'],
  portada: { fondo: escenarioShow(2), l1: '¿LEER CON', l2: 'POCA LUZ', l3: 'DAÑA LA VISTA?', gestos: { look: 'detective', eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'question' } },
});
