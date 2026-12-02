// PLANTILLA RESPUESTA A COMENTARIO (20–30 s, kit v5). Se sube con «Responder con video» de TikTok: TikTok pone la burbuja del comentario
// encima del video. Por eso la franja de arriba (y 250–620) se deja LIBRE para que Señor Alex coloque ahí la burbuja.
// Guion ≈ 50–70 palabras: reacción al comentario · respuesta corta y divertida · dato que la sostiene · «¡Sigan preguntando! ¡Miau y fuera!»
const T = { reaccion: 0, respuesta: 2.5, dato: 9.0, remate: 17.0, cierre: 21.5, fin: 24.0 }; // ► de frases.txt
const cuadro = (t, E) => {
  const fondoS = espacioProfundo(t, 'nebulosa'); // ► fondo
  let L = efectoReaccion(t, .1, 'duda', 540, 900);
  L += bloque(t, T.respuesta + .1, T.remate - .2, G(540, 900, 1.3, flotar(t, planetaHD('sol', 150, t))) + etiquetaGrande(t, T.dato, T.remate - .3, '► DATO CLAVE', 1080, 64, '#F2C14E'), 680, 1160);
  L += etiquetaGrande(t, T.remate, T.cierre - .2, '► REMATE', 760, 72, '#F2C14E') + efectoReaccion(t, T.remate, 'risa', 540, 900);
  L += cierreCorto(t, T.cierre, T.fin, '¡SIGAN', 'PREGUNTANDO!', T.fin - .9);
  const esc = camaraViva(t, E.camara, fondoS + gatoVivo(t, E));
  return esc + L + subtitulosKaraoke(t) + progreso(t);
};
window.EP = {
  v2: true, v3: true, v5: true, claves: ['► palabra clave'], look: t => 'astro',
  stage: [[0, 540, 1350, 1.8], [T.respuesta - .2, 540, 1350, 1.8], [T.respuesta + .3, ...POS.presentador], [T.remate - .2, ...POS.presentador], [T.remate + .3, 540, 1380, 1.7], [T.fin - .6, 540, 1380, 1.7], [T.fin, 540, -420, 1.6]],
  reacciones: [],
  mood: [[0, T.respuesta, REACCION.duda], [T.respuesta, T.remate, { eye: 'open', arms: 'point' }], [T.remate, 999, REACCION.risa]],
  flyOut: T.fin - .9, camara: [[0, 1.04, 540, 1000], [2, 1, 540, 960], [T.fin, 1, 540, 960]],
  sfx: [...sfxAuto({ pops: [T.respuesta + .1, T.remate], boings: [T.fin - .9] }), [0.1, 'boing', .4]],
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },
};
window.portada = () => portadaBase(espacioProfundo(2, 'nebulosa'), 'RESPUESTA DEL GATO', '#9B7AD9', '► LÍNEA 1', '► LÍNEA 2', '► LÍNEA 3', { look: 'astro', eye: 'up', mouthT: 'o', arms: 'chin', emoteT: 'question' });
