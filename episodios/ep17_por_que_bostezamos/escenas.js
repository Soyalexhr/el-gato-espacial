// EP17 · ¿Por qué bostezamos? — Misión: dentro del cuerpo #17. Primer episodio con Cometa (kit v5). Audio: 63.16 s.
// El audio original traía primero todas las líneas del gato y al final las de Cometa; se reordenó en diálogo (turnos.json).
const T = {
  fin: 63.16, hola: 3.74, presenta: 6.78,
  c1: 9.12, c1b: 10.66, c1fin: 14.6,
  mentira: 15.0, exp: 16.5, igual: 21.06, g3fin: 23.18,
  c2: 23.48, c2fin: 25.58,
  idea: 25.98, calienta: 28.32, ventila: 30.19, fresco: 32.78, enfria: 35.42, g4fin: 37.12,
  c3: 37.42, c3fin: 39.6, contagio: 39.98, ver: 42.0, oir: 43.38, leer: 44.3, palabra: 45.22, g5fin: 46.7,
  bigotes: 47.08, perros: 48.15, estudio: 50.65, bebes: 52.73, nacer: 56.05, g6fin: 57.22,
  ya: 57.6, comenta: 58.9, miau: 61.58,
};
const CORTES = [T.mentira - .1, T.idea - .1, T.c3 - .1, T.bigotes - .1, T.estudio, T.ya - .1];
const COMETA_HABLA = [[T.c1, T.c1fin], [T.c2, T.c2fin], [T.c3, T.c3fin]];

// ---- Utilería propia (nombres con 17 para no chocar) ----
const ventilador17 = t => `<g transform="rotate(${_f(t * 720)})">${[0, 120, 240].map(a => `<path d="M0,0 Q40,-30 90,-14 Q70,20 0,0Z" fill="#9EC9F0" stroke="${INK}" stroke-width="6" stroke-linejoin="round" transform="rotate(${a})"/>`).join('')}</g><circle r="20" fill="#5E6475" stroke="${INK}" stroke-width="6"/>`
  + `<path d="M0,22 L0,150" stroke="${INK}" stroke-width="16"/><path d="M0,22 L0,150" stroke="#9EA3B5" stroke-width="8"/><rect x="-60" y="146" width="120" height="24" rx="10" fill="#5E6475" stroke="${INK}" stroke-width="6"/>`
  + [0, 1, 2].map(i => { const k = _wrap(t * 1.2 + i / 3, 1); return `<path d="M${_f(110 + k * 160)},${-40 + i * 40} q30,-14 60,0" stroke="#CFEAF3" stroke-width="8" fill="none" stroke-linecap="round" opacity="${_f(1 - k)}"/>`; }).join('');
const tanqueO2_17 = t => `<rect x="-60" y="-170" width="120" height="300" rx="50" fill="#7FD4F5" stroke="${INK}" stroke-width="7"/><rect x="-22" y="-210" width="44" height="46" rx="8" fill="#9EA3B5" stroke="${INK}" stroke-width="6"/>`
  + `<path d="M-40,-140 L-40,100" stroke="#FBF4E6" stroke-width="10" stroke-linecap="round" opacity=".5"/>` + big('O₂', 0, 10, 72, '#FBF4E6', 9)
  + `<path d="M22,-190 Q120,-230 150,-120" stroke="${INK}" stroke-width="12" fill="none"/><path d="M22,-190 Q120,-230 150,-120" stroke="#9EC9F0" stroke-width="6" fill="none"/>`
  + _suben(t, 5, 7, 60, (x, y) => `<g transform="translate(${_f(150 + (x / W - .5) * 80)},${_f(y)})"><circle cx="-10" r="12" fill="#7FD4F5" stroke="${INK}" stroke-width="3"/><circle cx="10" r="12" fill="#7FD4F5" stroke="${INK}" stroke-width="3"/></g>`, -110, -320, 10);
const ecografia17 = t => { const b = Math.sin(t * 1.6) * 3, bost = .5 + .5 * Math.sin(t * 1.3);
  return `<path d="M0,-210 L-230,150 Q0,230 230,150Z" fill="#2E3A4E" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`
    + `<g opacity=".92" transform="translate(0,${_f(30 + b)})"><ellipse cx="25" cy="40" rx="95" ry="70" fill="#B9C3D2"/><circle cx="-70" cy="-20" r="62" fill="#C9D2DE"/><ellipse cx="-92" cy="-12" rx="${_f(6 + bost * 4)}" ry="${_f(4 + bost * 12)}" fill="#3E4A66"/>`
    + `<path d="M-60,-48 q8,-6 16,0" stroke="#3E4A66" stroke-width="4" fill="none"/><path d="M60,90 q30,10 50,-10" stroke="#C9D2DE" stroke-width="22" stroke-linecap="round" fill="none"/></g>`
    + `<path d="M0,-210 L-230,150 Q0,230 230,150Z" fill="none" stroke="#9EC9F0" stroke-width="3" opacity=".5"/>`; };
const ojoOidoLibro17 = (t, a) => [[-300, T.ver, ojoHD(t, Math.sin(t) * .4, .4, '#5FA8A0'), 'VER', .75], [0, T.oir, orejaHD(t), 'OÍR', .62], [300, T.leer, libroAbierto(t), 'LEER', .52]]
  .map(([x, t0, d, n, k]) => G(540 + x, 690, popVivo(t, t0, T.g5fin), G(0, 0, k, d) + big(n, 0, 175, 58, '#F2C14E', 10)) + estallido(t, t0, 540 + x, 690, '#F2C14E', 9, 160)).join('');

const fondoEn = t => t < CORTES[0] ? dormitorio(t) : t < CORTES[1] ? laboratorio(t) : t < CORTES[2] ? redNeuronal(t) : t < CORTES[3] ? dormitorio(t) : t < CORTES[4] ? parqueJuegos(t) : t < CORTES[5] ? hospital(t) : dormitorio(t);
const cuadro = (t, E) => {
  let L = '';
  // 0–3.6 · gancho
  L += gancho(t, 3.5, 'TE APUESTO A QUE', '¡VAS A BOSTEZAR!') + estallido(t, 0, 540, 440, '#F2C14E', 12, 320);
  // presentación y serie
  L += etiquetaMision(t, T.hola, T.c1 - .1, 'DENTRO DEL CUERPO', 17, '#C9667A');
  // Cometa 1: «nos falta oxígeno»
  L += globoDialogo(t, T.c1 + .05, T.c1fin, '¡Fácil! Nos falta oxígeno.', 700, 760, 800, 1290, '#DDE8F4');
  // ¡Mentira! + el experimento
  L += sello(t, T.mentira, T.exp, '¡MENTIRA!', '#D9645A', 520) + estallido(t, T.mentira, 540, 520, '#D9645A', 14, 360);
  L += bloque(t, T.exp, T.g3fin - .1, G(380, 770, 1, flotar(t, tanqueO2_17(t))) + G(740, 760, .9, flotar(t, bostezoBoca(t), 2))
    + etiquetaGrande(t, T.exp + .2, T.igual - .1, 'MÁS OXÍGENO...', 450, 64, '#7FD4F5')
    + etiquetaGrande(t, T.igual, T.g3fin - .2, '...¡Y BOSTEZABAN IGUAL!', 450, 60, '#F2C14E') + estallido(t, T.igual, 540, 450, '#F2C14E', 12, 300), 380, 1090);
  // Cometa 2: «¿para qué sirve?»
  L += globoDialogo(t, T.c2 + .05, T.c2fin, '¿Entonces para qué sirve?', 640, 820, 880, 1430, '#DDE8F4');
  // el cerebro se enfría
  const temp = 1 - eio(lin(t, T.fresco, T.enfria + 1.2));
  L += bloque(t, T.idea + .1, T.g4fin - .1,
    `<circle cx="470" cy="760" r="${_f(230 + 20 * Math.sin(t * 3))}" fill="${temp > .5 ? '#D9645A' : '#7FD4F5'}" opacity="${_f(.18 + .14 * Math.abs(temp - .5))}"/>`
    + G(470, 760, 1.05, flotar(t, cerebroHD(t))) + G(880, 790, .9, termometroHD(.25 + .6 * temp, t))
    + (t > T.ventila ? G(190, 640, .8 * popVivo(t, T.ventila, T.g4fin - .2), ventilador17(t)) : '')
    + etiquetaGrande(t, T.idea + .2, T.calienta - .05, 'LA IDEA MÁS ESTUDIADA', 450, 58, '#FBF4E6')
    + etiquetaGrande(t, T.calienta, T.ventila - .05, '¡CEREBRO CALIENTE!', 450, 60, '#F29B6A')
    + etiquetaGrande(t, T.ventila, T.fresco - .05, 'BOSTEZO = VENTILADOR', 450, 60, '#9EC9F0')
    + etiquetaGrande(t, T.fresco, T.g4fin - .2, '¡CEREBRO MÁS FRESCO!', 450, 60, '#7FD4F5'), 380, 1090);
  // Cometa bosteza y contagia
  // ver, oír, leer
  L += tituloVivo(t, T.contagio, T.ver - .05, '¡SE CONTAGIA!', 560, 110, '#F2C14E', 2);
  L += bloque(t, T.ver - .05, T.g5fin - .05, ojoOidoLibro17(t) + (t > T.palabra ? G(540, 1010, popVivo(t, T.palabra, T.g5fin - .1), big('«BOSTEZO»', 0, 0, 86, '#FBF4E6', 12), -3) : ''), 420, 1090);
  // ¡Por mis bigotes! perros y bebés
  L += efectoReaccion(t, T.bigotes, 'sorpresa', 540, 640, 1.1);
  L += bloque(t, T.perros, T.estudio - .1, G(540, 820, 1.2, flotar(t, perroHD(t))) + G(760, 620, popVivo(t, T.perros + .6, T.estudio - .2), burst('¡AAAUM!', 56, '#F2C14E'), -8)
    + etiquetaGrande(t, T.perros + .1, T.estudio - .2, 'LOS PERROS TAMBIÉN', 450, 60, '#FBF4E6'), 380, 1090);
  L += bloque(t, T.estudio + .1, T.g6fin - .1, G(540, 760, 1.15, ecografia17(t)) + etiquetaGrande(t, T.estudio + .3, T.nacer - .05, 'ESTUDIO RECIENTE', 450, 58, '#FBF4E6')
    + etiquetaGrande(t, T.nacer, T.g6fin - .2, '¡ANTES DE NACER!', 450, 66, '#F2C14E'), 380, 1090);
  // participación, fuente y cierre
  L += tituloVivo(t, T.ya, T.fin - .3, '¿YA BOSTEZASTE?', 360, 100, '#F2C14E', 2) + comentaTuRespuesta(t, T.comenta - .2, T.miau, 650) + fuente(t, T.comenta, T.fin - .3, 'Frontiers in Neuroscience', 960);
  L += G(540, 640, popVivo(t, T.miau, T.fin), burst('¡MIAU Y FUERA!', 76, '#E9914F'), -4);
  const esc = camaraViva(t, E.camara, fondoEn(t) + companeroVivo(t, E) + gatoVivo(t, E));
  const tr = CORTES.map((c, i) => barrido(t, c, ['#D9645A', '#9B7AD9', '#5FA8A0', '#F2C14E', '#7FD4F5', '#E9914F'][i])).join('');
  return esc + L + tr + destello(t, T.igual) + destello(t, T.nacer) + subtitulosKaraoke(t) + progreso(t);
};

const yawn = { eye: 'closed', mouthT: 'open', arms: 'up', emoteT: 'zzz' };
window.EP = {
  v2: true, v3: true, v5: true,
  claves: ['bostezas', 'bostezo', 'bostezamos', 'oxígeno', 'mentira', 'cerebro', 'ventilador', 'enfría', 'contagia', 'perros', 'bebés', 'nacer', 'bostezaste'],
  look: t => 'doctor',
  stage: [[0, ...POS.intro], [3.5, ...POS.intro], [3.95, 300, 1540, 1.3], [T.mentira - .3, 300, 1540, 1.3], [T.mentira + .2, ...POS.presentador],
    [T.ya - .3, ...POS.presentador], [T.ya + .1, 320, 1560, 1.2], [T.miau, 320, 1560, 1.2], [T.fin - .35, 540, -420, 1.4]],
  reacciones: [[T.bigotes, 1.05, 'primerPlano', REACCION.sorpresa]],
  sacudidas: [[T.bigotes, .5]],
  mood: [[0, T.hola, { eye: 'wink', mouthT: 'smirk', arms: 'hips', emoteT: 'sparkles' }], [T.hola, T.c1, { eye: 'happy', arms: 'wave' }],
    [T.c1, T.mentira, { eye: 'half', brow: 'skeptic', arms: 'hips' }], [T.mentira, T.c2, { eye: 'open', arms: 'point' }], [T.c2, T.idea, { eye: 'open', arms: 'chin' }],
    [T.idea, T.c3, { eye: 'open', arms: 'point' }], [T.c3, 39.15, { eye: 'big', arms: 'down' }], [39.15, T.contagio, yawn],
    [T.contagio, T.g5fin, { eye: 'happy', arms: 'point', emoteT: 'exclaim' }], [T.g5fin, T.ya, { eye: 'open', arms: 'point' }],
    [T.ya, 99, { eye: 'happy', arms: 'up', emoteT: 'question' }]],
  companero: {
    stage: [[0, 1350, 1560, 1.25], [T.hola + .3, 1350, 1560, 1.25], [T.hola + .8, 800, 1550, 1.25], [T.mentira - .3, 800, 1550, 1.25], [T.mentira + .2, 900, 1600, .95],
      [T.c3 - .25, 900, 1600, .95], [T.c3 + .15, 760, 1440, 1.55], [T.c3fin, 760, 1440, 1.55], [T.contagio + .3, 900, 1600, .95], [T.ya - .3, 900, 1600, .95], [T.ya + .1, 780, 1570, 1.1], [99, 780, 1570, 1.1]],
    look: t => 'pajamas', mira: 'izq', habla: COMETA_HABLA, nombreDesde: T.hola + .8, nombreHasta: T.c1 - .1,
    mood: [[0, T.c1, { eye: 'happy', arms: 'wave' }], [T.c1, T.mentira, REACCION.orgullo], [T.mentira, 17.2, REACCION.susto], [17.2, T.c2, { eye: 'up', arms: 'chin' }],
      [T.c2, T.idea, REACCION.duda], [T.idea, T.c3, { eye: 'half', arms: 'down' }], [T.c3, T.c3fin, yawn], [T.c3fin, T.bigotes, { eye: 'happy', mouthT: 'smirk', arms: 'shrug' }],
      [T.bigotes, T.ya, { eye: 'big', mouthT: 'o', arms: 'up' }], [T.ya, 99, { eye: 'happy', arms: 'wave' }]],
  },
  flyOut: T.miau + .3,
  camara: [[0, 1.08, 540, 1000], [3.5, 1, 540, 960], [T.fin, 1, 540, 960]],
  sfx: [...sfxAuto({ barridos: CORTES, pops: [T.hola, T.c1, T.exp, T.igual, T.c2, T.idea, T.ventila, T.fresco, T.ver, T.oir, T.leer, T.perros, T.estudio, T.nacer], sellos: [T.mentira], dings: [T.igual, T.nacer], brillos: [0.05, T.contagio], boings: [T.miau] }),
    [T.mentira + .05, 'error', .4], [T.bigotes, 'boing', .5], ...ticsCuenta(T.comenta - .2, T.miau), [T.miau + .3, 'whoosh', .45]],
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },
};
window.portada = () => portadaBase(dormitorio(2), 'MISIÓN: DENTRO DEL CUERPO #17', '#C9667A', '¿POR QUÉ', 'BOSTEZAMOS?', '¡SE CONTAGIA!',
  { look: 'doctor', fur: 'orange', eye: 'closed', mouthT: 'open', arms: 'up', emoteT: 'zzz' }, G(850, 1490, 1.05, cat({ look: 'pajamas', fur: 'bluegrey', eye: 'closed', mouthT: 'open', arms: 'up', filter: 'wob2' })));
