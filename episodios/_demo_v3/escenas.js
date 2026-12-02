// DEMO del kit v3 (30 s, sin narración). Muestra: gato vivo (rebote, estirón, reacciones), cámara viva con golpes al inicio
// de cada frase, subtítulos karaoke con palabras clave, bloques que entran completos, fondos con profundidad, números que
// cuentan, destellos, cierre corto y bucle al primer cuadro. Render: node ../../herramientas/render_ep.mjs --video --fps=60
const T = { fin: 30 };
const CORTES = [3.0, 6.4, 10.4, 14.4, 18.4, 22.4];
const cuadro = (t, E) => {
  // ---- fondos ----
  const fondoS = t < CORTES[0] ? espacioProfundo(t, 'nebulosa') : t < CORTES[1] ? espacioProfundo(t, 'galaxia') : t < CORTES[2] ? espacioProfundo(t, 'nebulosa')
    : t < CORTES[3] ? cuerpoVivo(t) : t < CORTES[4] ? espacioProfundo(t, 'orbita') : t < CORTES[5] ? espacioProfundo(t, 'galaxia') : espacioProfundo(t, 'nebulosa');
  let L = '';
  // 0–3 · gancho visible desde el primer cuadro
  L += gancho(t, 3.0, '¡EL GATO', 'SE ACTUALIZÓ!') + estallido(t, 0, 540, 470, '#F2C14E', 12, 260);
  // 3–6.4 · gato vivo y reacciones
  L += etiquetaGrande(t, 3.2, 6.3, '¡ME MUEVO CON ESTILO!', 470, 66, '#F2C14E');
  // 6.4–10.4 · bloques completos con utilería que flota
  L += bloque(t, 6.55, 10.25, G(560, 720, 1, flotar(t, planetaHD('saturno', 150, t), 1)) + rotulo(t, 7.6, 10.2, 850, 680, 880, 470, 'ANILLOS', '#F2C14E', 58)
    + estallido(t, 6.6, 560, 720, '#F2C14E', 12, 330));
  // 10.4–14.4 · fondo de torrente sanguíneo + corazón
  L += bloque(t, 10.55, 14.25, G(560, 760, 1.15, flotar(t, corazonHD(t, 90), 2, .6)) + estallido(t, 11.2, 560, 760, '#EE9AA6', 12, 300)
    + etiquetaGrande(t, 11.2, 14.2, '¡LATE!', 310, 72, '#EE9AA6'));
  // 14.4–18.4 · número que cuenta + destello
  L += bloque(t, 14.55, 18.25, G(540, 640, 1, big(contarNumero(t, 15.0, 16.6, 0, 1560), 0, 40, 170, '#F2C14E', 16))
    + G(540, 790, popVivo(t, 15.0, 18.2), big('AÑOS LUZ', 0, 0, 84, '#FBF4E6', 11)) + estallido(t, 16.6, 540, 640, '#F2C14E', 14, 380)
    + nota(t, 16.9, 18.2, 'al agujero negro más cercano', 540, 950, 46, '#9EC9F0'), 420, 1060);
  // 18.4–22.4 · subtítulos karaoke y textos con fondo
  L += tituloVivo(t, 18.5, 22.3, 'SUBTÍTULOS', 400, 110) + tituloVivo(t, 18.7, 22.3, 'KARAOKE', 530, 120, '#F2C14E', 2)
    + nota(t, 19.6, 22.3, 'y textos siempre legibles', 540, 660, 50, '#7FD4F5');
  // 22.4–26.6 · ¿Verdad o mentira?
  L += contador(t, 22.6, 26.5, 1, 3, 540, 290) + tituloVivo(t, 22.6, 24.5, '¿VERDAD', 420, 112) + tituloVivo(t, 22.75, 24.5, 'O MENTIRA?', 545, 112, '#F2C14E', 2);
  L += sello(t, 24.6, 26.5, '¡MENTIRA!', '#D9645A', 470) + estallido(t, 24.6, 540, 470, '#D9645A', 14, 360);
  // 26.6–30 · cierre corto
  L += cierreCorto(t, 26.7, 29.9, '¿QUÉ OTRA MISIÓN?', '¡COMÉNTALA!', 28.1);
  const esc = camaraViva(t, E.camara, fondoS + gatoVivo(t, E));
  const tr = barrido(t, CORTES[0], '#9B7AD9') + barrido(t, CORTES[1]) + barrido(t, CORTES[2], '#E9914F') + barrido(t, CORTES[3], '#5FA8A0') + barrido(t, CORTES[4], '#7FD4F5') + barrido(t, CORTES[5], '#B079C9');
  return esc + L + tr + destello(t, 16.6) + subtitulosKaraoke(t) + progreso(t);
};

window.EP = {
  v2: true, v3: true, normalizar: false, // sin voz: no se normaliza (subiría demasiado los efectos)
  claves: ['superpoderes', 'estilo', 'reacciono', 'completos', 'movimiento', 'fondos', 'sangre', 'números', 'destellos', 'karaoke', 'palabra', 'clave', 'color', 'nueve', 'vidas', 'misión'],
  look: t => t < 10.4 ? 'astro' : t < 14.4 ? 'doctor' : t < 22.4 ? 'astro' : t < 26.6 ? 'detective' : 'astro',
  stage: [[0, ...POS.intro], [3.0, ...POS.intro], [3.5, ...POS.presentador], [18.4, ...POS.presentador], [18.9, ...POS.centro], [28.8, ...POS.centro], [29.6, 540, -420, 1.6]],
  reacciones: [[4.3, 1.5, 'primerPlano', { eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' }],
    [24.6, 1.4, 'primerPlano', { eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'exclaim' }]],
  mood: [[0, 3, { eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' }], [3, 6.4, { eye: 'happy', arms: 'wave' }], [6.4, 18.4, { eye: 'open', arms: 'point' }],
    [18.4, 22.4, { eye: 'happy', arms: 'hips', emoteT: 'sparkles' }], [22.4, 24.6, { eye: 'half', brow: 'skeptic', arms: 'chin', emoteT: 'question' }],
    [24.6, 26.6, { eye: 'happy', arms: 'hips' }], [26.6, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  flyOut: 28.8,
  camara: [[0, 1.1, 540, 1000], [3, 1, 540, 960], [30, 1, 540, 960]],
  sfx: [...sfxAuto({ barridos: CORTES, pops: [4.3, 6.6, 7.6, 11.2, 15.0, 22.6, 24.6 + 1.4], dings: [16.6, 19.6], brillos: [0.05, 18.6], sellos: [24.6], boings: [28.1] }), [28.8, 'whoosh', .45]],
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },
};
window.portada = () => portadaBase(espacioProfundo(2, 'nebulosa'), 'KIT NUEVO', '#E9914F', '¡EL GATO', 'SE', 'ACTUALIZÓ!', { look: 'astro', eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' });
