// DEMO del kit v2 + utilería HD (30 s, sin narración). Sirve también como ejemplo de uso de todo lo nuevo.
// Render: desde esta carpeta, con un narracion.mp3 mudo de 30 s y el amp.json/subs.json de prueba:
//   node ../../herramientas/render_ep.mjs --video
const LOOKS = [[3.4, 'detective', 'DETECTIVE', 'dormitorio', d => dormitorio(d)], [4.2, 'diver', 'BUZO', 'océano', d => oceano(d)], [5.0, 'chef', 'CHEF', 'cocina', d => cocina(d)],
  [5.8, 'sport', 'DEPORTISTA', 'selva', d => selva(d)], [6.6, 'winter', 'INVIERNO', 'nieve', d => nieve(d)]];
const CORTES = { espacio: 7.4, cuerpo: 13.6, ciencia: 20.8, vom: 24.6, cierre: 27.0 };

window.EP = {
  v2: true,
  look: t => t < 3.4 ? 'astro' : t < 7.4 ? [...LOOKS].reverse().find(([a]) => t >= a)[1] : t < 13.6 ? 'astro' : t < 20.8 ? 'doctor' : t < 24.6 ? 'scientist' : t < 27 ? 'detective' : 'astro',
  stage: [[0, ...POS.intro], [3.2, ...POS.intro], [3.5, ...POS.centro], [7.4, ...POS.centro], [7.42, ...POS.presentador], [24.6, ...POS.presentador], [24.62, ...POS.centro],
    [29.0, ...POS.centro], [29.9, 540, -500, 1.6]],
  mood: [[0, 3.2, { eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' }], [3.2, 7.4, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
    [7.4, 20.8, { eye: 'open', arms: 'point' }], [20.8, 24.6, { eye: 'big', arms: 'point', emoteT: 'idea' }],
    [24.6, 25.8, { eye: 'half', brow: 'skeptic', arms: 'chin', emoteT: 'question' }], [25.8, 27, { eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'exclaim' }],
    [27, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  poofs: LOOKS.map(([a]) => a), flyOut: 29.0,
  sfx: [[0.05, 'brillo', .5], ...LOOKS.map(([a]) => [a - .1, 'pop', .45]), [7.05, 'whoosh', .5], [8.4, 'pop', .4], [9.0, 'pop', .4], [10.5, 'brillo', .45],
    [13.25, 'whoosh', .5], [14.4, 'pop', .4], [15.0, 'pop', .4], [17.2, 'tic', .5], [18.3, 'tic', .5], [19.4, 'tic', .5], [20.45, 'whoosh', .5], [22.4, 'ding', .45],
    [24.25, 'whoosh', .5], [24.8, 'pop', .45], [25.8, 'sello', .6], [26.0, 'error', .4], [28.6, 'boing', .5], [29.0, 'whoosh', .45]],
  camara: [[0, 1.08, 540, 1000], [3.2, 1, 540, 960], [7.4, 1, 540, 960], [13.4, 1.05, 540, 900], [13.6, 1, 540, 960], [20.6, 1.04, 540, 920], [20.8, 1, 540, 960], [30, 1, 540, 960]],
  draw(t) {
    // ---- fondo según el tramo ----
    let fondoS;
    if (t < 3.4) fondoS = fondo(t);
    else if (t < CORTES.espacio) fondoS = [...LOOKS].reverse().find(([a]) => t >= a)[4](t);
    else if (t < CORTES.cuerpo) fondoS = fondo(t);
    else if (t < CORTES.ciencia) fondoS = consultorio(t);
    else if (t < CORTES.vom) fondoS = laboratorio(t);
    else fondoS = fondo(t);
    let L = '';
    // ---- 0–3.2: gancho visible desde el primer cuadro ----
    L += gancho(t, 3.2, '¡KIT NUEVO', 'DEL GATO!');
    // ---- 3.2–6.6: trajes y escenarios ----
    L += etiquetaSerie(t, 3.25, 7.2, 'PRUEBA DEL KIT', '#E9914F');
    LOOKS.forEach(([a, , nombre, esc], i) => { const b = i < 4 ? LOOKS[i + 1][0] : 7.25;
      L += titulo(t, a, b, nombre, 520, 104, '#F2C14E', i % 2 ? 2 : -2) + etiqueta(t, a + .05, b, 'escenario: ' + esc, 630, 58); });
    // ---- 6.6–13.6: espacio ----
    L += panel(t, 7.55, 13.4, 380, 1150);
    if (t > 7.55 && t < 10.5) {
      L += G(560, 700, pop(t, 7.6, 10.4), planetaHD('saturno', 150, t)) + G(250, 1010, pop(t, 7.9, 10.4), planetaHD('tierra', 72, t * 6));
      L += rotulo(t, 8.4, 10.4, 850, 660, 880, 460, 'ANILLOS', '#F2C14E', 52) + rotulo(t, 9.0, 10.4, 320, 990, 470, 1010, 'TIERRA', '#9EC9F0', 50);
    }
    if (t > 10.4 && t < 13.4) {
      L += G(540, 640, 1.15 * pop(t, 10.45, 13.3), constelacion(eio(lin(t, 10.6, 11.9)), t));
      L += G(mix(1400, -350, lin(t, 10.6, 13.3)), 960, 1, cometa(t, 42), -8);
    }
    // ---- 13.6–20.8: cuerpo ----
    L += panel(t, 13.75, 20.6, 380, 1150);
    if (t > 13.75 && t < 17.0) {
      L += G(560, 780, 1.12 * pop(t, 13.8, 16.95), corazonHD(t, 80));
      L += rotulo(t, 14.4, 16.9, 615, 505, 860, 430, 'AORTA', '#F2C14E', 54) + rotulo(t, 15.0, 16.9, 680, 870, 860, 990, 'VENTRÍCULO', '#FBF4E6', 50);
    }
    if (t > 17.0 && t < 20.6) {
      const foco = t < 18.3 ? 'frontal' : t < 19.4 ? 'temporal' : 'occipital';
      L += G(540, 720, 1.55 * pop(t, 17.05, 20.5), cerebroHD(t, foco));
      const [nom, col] = { frontal: ['LÓBULO FRONTAL', '#F2A7B5'], temporal: ['LÓBULO TEMPORAL', '#B9E0A5'], occipital: ['LÓBULO OCCIPITAL', '#A9C7EE'] }[foco];
      const a = { frontal: 17.2, temporal: 18.3, occipital: 19.4 }[foco];
      L += G(540, 1070, pop(t, a, a + 1.1, .25, .12), big(nom, 0, 0, 64, col, 9));
    }
    // ---- 20.8–24.6: ciencia ----
    L += panel(t, 20.9, 24.4, 380, 1150);
    if (t > 20.9 && t < 24.4) {
      L += G(330, 680, .8 * pop(t, 21.0, 24.3), atomo(t)) + G(785, 690, .82 * pop(t, 21.5, 24.3), moleculaAgua(t));
      L += G(540, 1010, .7 * pop(t, 22.4, 24.3), prismaHD(t));
    }
    // ---- 24.6–27: ¿Verdad o mentira? con contador y sello ----
    L += contador(t, 24.75, 26.9, 2, 3, 540, 300) + titulo(t, 24.7, 26.9, '¿VERDAD', 430, 110) + titulo(t, 24.85, 26.9, 'O MENTIRA?', 560, 110, '#F2C14E', 2);
    L += sello(t, 25.8, 26.9, '¡MENTIRA!', '#D9645A', 760);
    // ---- 27–30: cierre fijo ----
    L += cierre(t, { t0: 27.0, l1: '¿QUÉ OTRA MISIÓN', l2: 'QUIERES VER?', tCard: 27.5, cl1: '¡Pídela en', cl2: 'los comentarios!', tMiau: 28.6, fin: 30.1 });
    const escena = conCamara(t, this.camara, fondoS + gatoEp(t, this));
    const tr = barrido(t, CORTES.espacio) + barrido(t, CORTES.cuerpo, '#E9914F') + barrido(t, CORTES.ciencia, '#5FA8A0') + barrido(t, CORTES.vom, '#B079C9');
    return escena + L + tr + subtitulos(t) + progreso(t);
  },
};
window.portada = () => portadaBase(fondo(2), 'PRUEBA DEL KIT', '#E9914F', '¡KIT NUEVO', 'DEL GATO', 'ESPACIAL!', { look: 'astro', eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' });
