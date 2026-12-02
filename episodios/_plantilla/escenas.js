// PLANTILLA LARGA de episodio (75–90 s; kit v3 + v5). Para la mayoría de videos usa mejor _plantilla_corta (45–60 s).
// Kit v5 activado (boca por vocales). Puedes agregar: companero (Cometa), globoDialogo, comentaTuRespuesta, REACCION + efectoReaccion,
// fuente(t, a, b, 'NASA') antes del cierre y etiquetaMision(t, a, b, serie, número, color). Ver _plantilla_corta y _demo_v5.
// (kit v3) Copia esta carpeta como episodios/epNN_tema/ y cambia lo marcado con ►.
// Pasos: narracion.mp3 → node ../../herramientas/analizar_audio.mjs narracion.mp3 → node ../../herramientas/subtitulos.mjs
//        → llena T con frases.txt → node ../../herramientas/render_ep.mjs --revisar (primer cuadro, tramos quietos, textos chicos)
//        → --hasta=15 (vista previa) → --stills=... → --video --fps=60 (más fluido; tarda el doble) → --portada
// Reglas v3: t = 0 ya muestra al gato y el gancho; algo nuevo en pantalla cada 3–5 s; textos de 56 px o más (notas: 44+, siempre con
// fondo); cada diagrama con bloque() (recuadro y contenido entran juntos); 1–2 reacciones del gato en primer plano; cierre corto.
// Usa fondos con profundidad: espacioProfundo(t, 'nebulosa'|'galaxia'|'orbita'), cuerpoVivo(t), polarNoche(t), desiertoNoche(t)...

// ► Tiempos (segundos) tomados de frases.txt
const T = {
  gancho: 2.6, serie: 3.1, pregunta: 6.2,
  parte1: 9.2, dato1: 10.4, parte2: 20.0, dato2: 22.0, sorpresa: 30.0,
  cierre: 74.0, miau: 75.6, fin: 77.0,   // fin = duración del audio
};
const CORTES = [T.parte1, T.parte2];       // cambios de escena (barrido + whoosh automático)

const cuadro = (t, E) => {
  const fondoS = t < T.parte1 ? espacioProfundo(t, 'nebulosa') : t < T.parte2 ? espacioProfundo(t, 'galaxia') : espacioProfundo(t, 'orbita'); // ► fondos
  let L = '';
  // ---- Gancho (visible en t = 0) y presentación ----
  L += gancho(t, T.gancho, '► FRASE GANCHO', '► LÍNEA 2');
  L += etiquetaSerie(t, T.serie, T.pregunta, 'MISIÓN: ESPACIO', '#4F8FD6');
  L += tituloVivo(t, T.pregunta, T.parte1 - .2, '¿► PREGUNTA', 400, 100) + tituloVivo(t, T.pregunta + .2, T.parte1 - .2, '► CLAVE?', 530, 118, '#F2C14E', 2);
  // ---- Parte 1: un bloque = recuadro + contenido que entran juntos ----
  L += bloque(t, T.parte1 + .1, T.parte2 - .2,
    G(560, 720, 1, flotar(t, planetaHD('tierra', 170, t * 4), 1))
    + rotulo(t, T.dato1, T.parte2 - .3, 640, 600, 860, 450, '► PARTE', '#F2C14E', 56)
    + etiquetaGrande(t, T.dato1 + .5, T.parte2 - .3, '► dato corto', 1040, 64, '#F2C14E'));
  // ---- Parte 2: número que cuenta + destello en el dato sorprendente ----
  L += bloque(t, T.parte2 + .1, T.cierre - .2,
    G(540, 650, 1, big(contarNumero(t, T.dato2, T.dato2 + 1.6, 0, 150), 0, 40, 170, '#F2C14E', 16)) + G(540, 800, popVivo(t, T.dato2, T.cierre - .3), big('► UNIDAD', 0, 0, 80, '#FBF4E6', 11))
    + estallido(t, T.dato2 + 1.6, 540, 650) + nota(t, T.dato2 + 2, T.cierre - .3, '► aclaración corta', 540, 960), 420, 1060);
  // ---- Cierre corto (≈3 s) ----
  L += cierreCorto(t, T.cierre, T.fin, '¿QUÉ OTRA MISIÓN?', '¡COMÉNTALA!', T.miau);
  const esc = camaraViva(t, E.camara, fondoS + gatoVivo(t, E));
  const tr = CORTES.map((c, i) => barrido(t, c, ['#F2C14E', '#9B7AD9', '#5FA8A0', '#E9914F'][i % 4])).join('');
  return esc + L + tr + destello(t, T.sorpresa) + subtitulosKaraoke(t) + progreso(t);
};

window.EP = {
  v2: true, v3: true, v5: true,                            // v3: gato vivo, subtítulos karaoke, audio normalizado a −14 LUFS
  claves: ['► palabra', '► clave'],               // ► palabras que se pintan de otro color en los subtítulos
  look: () => 'astro',                            // ► traje
  stage: [[0, ...POS.intro], [T.pregunta - .3, ...POS.intro], [T.pregunta + .2, ...POS.centro], [T.parte1 - .2, ...POS.centro], [T.parte1 + .3, ...POS.presentador],
    [T.cierre - .2, ...POS.presentador], [T.cierre + .3, ...POS.centro], [T.miau + .2, ...POS.centro], [T.fin - .4, 540, -420, 1.6]],
  // ► reacciones en primer plano (1–2 por video, en momentos sin diagrama): [tiempo, duración, pose, gesto]
  reacciones: [[T.sorpresa, 1.4, 'primerPlano', { eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'exclaim' }]],
  mood: [[0, T.gancho, { eye: 'big', mouthT: 'o', arms: 'up', emoteT: 'exclaim' }], [T.gancho, T.pregunta, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
    [T.pregunta, T.parte1, { eye: 'up', arms: 'chin', emoteT: 'question' }], [T.parte1, T.cierre, { eye: 'open', arms: 'point' }], [T.cierre, 999, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  flyOut: T.miau + .2,
  camara: [[0, 1.08, 540, 1000], [T.gancho, 1, 540, 960], [T.fin, 1, 540, 960]],
  sfx: [...sfxAuto({ barridos: CORTES, pops: [T.dato1, T.parte2 + .1], dings: [T.dato2 + 1.6], brillos: [0.05], boings: [T.miau] }), [T.miau + .2, 'whoosh', .45]],
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },  // el final se funde con el primer cuadro (bucle)
};
window.portada = () => portadaBase(espacioProfundo(2, 'nebulosa'), 'MISIÓN: ESPACIO', '#4F8FD6', '► LÍNEA 1', '► LÍNEA 2', '► LÍNEA 3',
  { look: 'astro', eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' });
