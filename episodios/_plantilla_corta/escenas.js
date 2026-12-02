// PLANTILLA CORTA (45–60 s, kit v5) — USAR ESTA POR DEFECTO para videos nuevos.
// Guion ≈ 110–140 palabras: gancho (1 frase) · «¡Hola, terrícolas! Aquí el Gato Espacial» · pregunta (la puede hacer Cometa con otra voz)
//   · explicación en 2 pasos · dato sorprendente («¡Por mis bigotes!») · pregunta al público · «¡Miau y fuera!»
// Copia esta carpeta como episodios/epNN_tema/, pon narracion.mp3, corre analizar_audio.mjs y subtitulos.mjs, y llena T con frases.txt.
// Todo lo marcado con ► se cambia. Si no hay compañero, borra EP.companero y los globos.
const T = { gancho: 2.8, hola: 3.0, pregunta: 6.5, paso1: 10.0, paso2: 22.0, dato: 33.0, publico: 41.0, cierre: 47.0, fin: 50.0 }; // ► de frases.txt
const N = 17, SERIE = 'MISIÓN: ESPACIO', COL = '#5FA8A0'; // ► número y serie
const CORTES = [T.paso1, T.paso2, T.publico];
const cuadro = (t, E) => {
  const fondoS = t < T.paso1 ? espacioProfundo(t, 'nebulosa') : t < T.publico ? espacioProfundo(t, 'galaxia') : espacioProfundo(t, 'nebulosa'); // ► fondos (ver ESCENARIOS_V4)
  let L = gancho(t, T.gancho, '► GANCHO LÍNEA 1', '► LÍNEA 2') + estallido(t, 0, 540, 440, '#F2C14E', 12, 320);
  L += etiquetaMision(t, T.hola, T.paso1 - .2, SERIE, N, COL);
  L += globoDialogo(t, T.pregunta, T.paso1 - .2, '► ¿Pregunta de Cometa?', 680, 760, 800, 1290, '#DDE8F4');
  L += bloque(t, T.paso1 + .1, T.paso2 - .2, G(540, 760, 1.4, flotar(t, planetaHD('tierra', 160, t))) + etiquetaGrande(t, T.paso1 + .4, T.paso2 - .3, '► PASO 1', 450, 64, '#FBF4E6'), 380, 1150);
  L += bloque(t, T.paso2 + .1, T.dato - .2, G(540, 780, 1.3, flotar(t, cohetePequeno(t), 2)) + etiquetaGrande(t, T.paso2 + .4, T.dato - .3, '► PASO 2', 450, 64, '#7FD4F5'), 380, 1150);
  L += contadorGrande(t, T.dato, T.publico - .2, 0, 100, ' ►', 640) + efectoReaccion(t, T.dato + 1.6, 'mente', 540, 700);
  L += comentaTuRespuesta(t, T.publico + .3, T.cierre - .3, 640);
  L += fuente(t, T.cierre, T.fin - .3, '► NASA');
  L += cierreCorto(t, T.cierre, T.fin, '¿QUÉ OTRA', 'MISIÓN?', T.fin - 1);
  const esc = camaraViva(t, E.camara, fondoS + companeroVivo(t, E) + gatoVivo(t, E));
  return esc + L + CORTES.map(c => barrido(t, c)).join('') + destello(t, T.dato + 1.6) + subtitulosKaraoke(t) + progreso(t);
};
window.EP = {
  v2: true, v3: true, v5: true, claves: ['► palabra clave'],
  look: t => 'astro', // ► traje (ver TRAJES_V4)
  stage: [[0, ...POS.intro], [T.pregunta - .2, ...POS.intro], [T.pregunta + .2, 300, 1540, 1.3], [T.paso1 - .2, 300, 1540, 1.3], [T.paso1 + .3, ...POS.presentador], [T.dato - .2, ...POS.presentador],
    [T.dato + .2, ...POS.intro], [T.publico - .2, ...POS.intro], [T.publico + .2, ...POS.presentador], [T.cierre - .2, ...POS.presentador], [T.cierre + .3, ...POS.centro], [T.fin - .6, ...POS.centro], [T.fin, 540, -420, 1.6]],
  reacciones: [],
  sacudidas: [],
  mood: [[0, T.hola, { eye: 'big', mouthT: 'o', arms: 'up', emoteT: 'exclaim' }], [T.hola, T.pregunta, { eye: 'happy', arms: 'wave' }], [T.pregunta, T.paso1, { eye: 'up', arms: 'chin' }],
    [T.paso1, T.dato, { eye: 'open', arms: 'point' }], [T.dato, T.publico, REACCION.mente], [T.publico, T.cierre, { eye: 'open', arms: 'point', emoteT: 'question' }], [T.cierre, 999, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  companero: { // ► opcional: Cometa (gato gris) entra para preguntar y se va
    stage: [[0, 1350, 1560, 1.25], [T.pregunta - .3, 1350, 1560, 1.25], [T.pregunta + .1, 800, 1550, 1.25], [T.paso1 - .3, 800, 1550, 1.25], [T.paso1 + .1, 1350, 1560, 1.25], [999, 1350, 1560, 1.25]],
    look: t => 'astro', mira: 'izq', habla: [[T.pregunta, T.paso1 - .3]], nombreDesde: T.pregunta, nombreHasta: T.paso1 - .3,
    mood: [[0, 999, { eye: 'big', arms: 'shrug', emoteT: 'question' }]],
  },
  flyOut: T.fin - 1,
  camara: [[0, 1.08, 540, 1000], [T.gancho, 1, 540, 960], [T.fin, 1, 540, 960]],
  sfx: [...sfxAuto({ barridos: CORTES, pops: [T.hola, T.pregunta, T.paso1 + .1, T.paso2 + .1, T.cierre], dings: [T.dato + 1.6], brillos: [0.05], boings: [T.fin - 1] }), ...ticsCuenta(T.publico + .3, T.cierre - .3)],
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },
};
window.portada = () => portadaBase(espacioProfundo(2, 'nebulosa'), `${SERIE} #${N}`, COL, '► LÍNEA 1', '► LÍNEA 2', '► LÍNEA 3', { look: 'astro', eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' });
