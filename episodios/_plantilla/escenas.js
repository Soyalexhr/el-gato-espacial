// PLANTILLA de episodio (kit v2, desde el ep14). Copia esta carpeta como episodios/epNN_tema/ y cambia lo marcado con ►.
// Pasos: narracion.mp3 → node ../../herramientas/analizar_audio.mjs narracion.mp3 → node ../../herramientas/subtitulos.mjs
//        → ajusta los tiempos de T con frases.txt → node ../../herramientas/render_ep.mjs --hasta=15 (vista previa)
//        → --stills=... → --video → --portada
// Reglas: el cuadro t=0 ya muestra al gato y el gancho en grande; textos de 56 px o más y unas 5 palabras por etiqueta;
// panel oscuro detrás de cada diagrama; el gato a POS.presentador mientras explica, POS.centro en preguntas y cierre.

// ► Tiempos (segundos) tomados de frases.txt
const T = {
  gancho: 2.6,        // fin de la frase gancho
  serie: 3.1,         // «¡Hola, terrícolas! Aquí el Gato Espacial...»
  pregunta: 6.2,      // la pregunta del episodio
  diagrama: 9.2,      // empieza la explicación
  dato1: 10.4, dato2: 12.0,
  cierre: 74.0, tarjeta: 75.6, miau: 77.5, fin: 79.3,
};

window.EP = {
  v2: true,                                         // parpadeo natural, cejas en preguntas y saltito en los énfasis
  look: () => 'astro',                              // ► traje: astro, doctor, cosmic, explorer, scientist, pajamas, detective, diver, chef, sport, winter
  stage: [
    [0, ...POS.intro],                              // visible desde el primer cuadro
    [T.pregunta - .3, ...POS.intro], [T.pregunta + .3, ...POS.centro],
    [T.diagrama - .3, ...POS.centro], [T.diagrama + .4, ...POS.presentador],
    [T.cierre - .3, ...POS.presentador], [T.cierre + .4, ...POS.centro],
  ],
  mood: [
    [0, T.gancho, { eye: 'big', mouthT: 'o', arms: 'up', emoteT: 'exclaim' }],
    [T.gancho, T.pregunta, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
    [T.pregunta, T.diagrama, { eye: 'up', arms: 'chin', emoteT: 'question' }],
    [T.diagrama, T.cierre, { eye: 'open', arms: 'point' }],
    [T.cierre, 999, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }],
  ],
  flyOut: T.miau + .4,
  // ► Efectos: [tiempo, nombre, volumen]. Disponibles: pop, whoosh, sello, ding, brillo, boing, tic, acierto, error
  sfx: [[0.05, 'brillo', .45], [T.pregunta, 'whoosh', .5], [T.diagrama - .35, 'whoosh', .45], [T.dato1, 'pop', .5], [T.dato2, 'ding', .45], [T.miau, 'boing', .5]],
  // ► Cámara: [t, zoom, x, y] = punto que queda al centro. Empuje lento en el gancho y acercamiento suave en el diagrama.
  camara: [[0, 1.08, 540, 1000], [T.gancho, 1, 540, 960], [T.diagrama, 1, 540, 960], [T.diagrama + 2.5, 1.04, 540, 900]],
  draw(t) {
    const fondo = sistemaSolar(t);                  // ► escenario
    let L = '';
    // ---- Gancho (ya visible en t = 0) ----
    L += gancho(t, T.gancho, '► FRASE GANCHO', '► LÍNEA 2');
    // ---- Presentación y pregunta ----
    L += etiquetaSerie(t, T.serie, T.pregunta, 'MISIÓN: ESPACIO', '#4F8FD6');
    L += titulo(t, T.pregunta, T.diagrama - .2, '¿► PREGUNTA', 380, 100) + titulo(t, T.pregunta + .25, T.diagrama - .2, '► CLAVE?', 510, 120, '#F2C14E', 2);
    // ---- Diagrama con panel oscuro: el gato explica a la izquierda ----
    L += panel(t, T.diagrama, T.cierre - .2, 380, 1120);
    L += conBoil(t, G(540, 640, 1.2 * pop(t, T.diagrama + .2, T.cierre - .3), planeta('tierra', 170, t)));
    L += etiqueta(t, T.dato1, T.cierre - .3, '► dato corto uno', 900, 60, '#F2C14E');
    L += etiqueta(t, T.dato2, T.cierre - .3, '► dato corto dos', 1000, 56, '#FBF4E6');
    // ---- Cierre fijo ----
    L += cierre(t, { t0: T.cierre, l1: '¿QUÉ OTRA MISIÓN', l2: 'QUIERES VER?', tCard: T.tarjeta, cl1: '► idea 1', cl2: '► idea 2', tMiau: T.miau, fin: T.fin });
    const escena = conCamara(t, this.camara, fondo + gatoEp(t, this));
    return escena + L + barrido(t, T.diagrama) + subtitulos(t) + progreso(t);
  },
};
window.portada = () => portadaBase(sistemaSolar(2), 'MISIÓN: ESPACIO', '#4F8FD6', '► LÍNEA 1', '► LÍNEA 2', '► LÍNEA 3',
  { look: 'astro', eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' });
