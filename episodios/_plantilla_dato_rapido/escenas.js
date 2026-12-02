// PLANTILLA «Dato rápido del Gato» (30–45 s, kit v3). Un solo dato con mucho ritmo: gancho → dato con número que cuenta → reacción → cierre.
// Guion sugerido (≈ 70–100 palabras): gancho (1 frase) · «¡Dato rápido del Gato!» · el dato y por qué pasa · remate · «¡Miau y fuera!»
const T = { gancho: 2.4, titulo: 2.6, dato: 6.0, numero: 8.0, porque: 13.0, remate: 22.0, cierre: 27.0, fin: 30.0 }; // ► de frases.txt
const cuadro = (t, E) => {
  const fondoS = t < T.dato ? espacioProfundo(t, 'nebulosa') : espacioProfundo(t, 'galaxia'); // ► fondo
  let L = gancho(t, T.gancho, '► GANCHO', '► LÍNEA 2');
  L += G(540, 420, popVivo(t, T.titulo, T.dato - .2), burst('¡DATO RÁPIDO!', 74, '#E9914F'), -4) + estallido(t, T.titulo, 540, 420);
  L += bloque(t, T.dato + .1, T.remate - .2,
    G(540, 640, 1, big(contarNumero(t, T.numero, T.numero + 1.5, 0, 100), 0, 40, 180, '#F2C14E', 16)) + G(540, 790, popVivo(t, T.numero, T.remate - .3), big('► UNIDAD', 0, 0, 80, '#FBF4E6', 11))
    + estallido(t, T.numero + 1.5, 540, 640) + etiquetaGrande(t, T.porque, T.remate - .3, '► por qué, en corto', 960, 60, '#7FD4F5'), 420, 1060);
  L += etiquetaGrande(t, T.remate, T.cierre - .2, '► REMATE', 430, 76, '#F2C14E');
  L += G(540, 640, popVivo(t, T.cierre, T.fin), burst('¡MIAU Y FUERA!', 76, '#E9914F'), -4);
  const esc = camaraViva(t, E.camara, fondoS + gatoVivo(t, E));
  return esc + L + barrido(t, T.dato) + destello(t, T.numero + 1.5) + subtitulosKaraoke(t) + progreso(t);
};
window.EP = {
  v2: true, v3: true, claves: ['► clave'], look: () => 'astro',
  stage: [[0, ...POS.intro], [T.dato - .2, ...POS.intro], [T.dato + .3, ...POS.presentador], [T.remate - .2, ...POS.presentador], [T.remate + .3, ...POS.centro], [T.fin - .5, ...POS.centro], [T.fin, 540, -420, 1.6]],
  reacciones: [[T.remate, 1.4, 'primerPlano', { eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'exclaim' }]],
  mood: [[0, T.dato, { eye: 'big', mouthT: 'o', arms: 'up', emoteT: 'exclaim' }], [T.dato, T.remate, { eye: 'open', arms: 'point' }], [T.remate, 999, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  flyOut: T.fin - .5, camara: [[0, 1.08, 540, 1000], [T.gancho, 1, 540, 960], [T.fin, 1, 540, 960]],
  sfx: sfxAuto({ barridos: [T.dato], pops: [T.titulo], dings: [T.numero + 1.5], brillos: [0.05], boings: [T.cierre] }),
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },
};
window.portada = () => portadaBase(espacioProfundo(2, 'nebulosa'), 'DATO RÁPIDO', '#E9914F', '► LÍNEA 1', '► LÍNEA 2', '► LÍNEA 3', { look: 'astro', eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' });
