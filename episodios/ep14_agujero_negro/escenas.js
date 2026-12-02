// Ep. 14 · Misión: espacio — ¿Qué pasa si caes en un agujero negro? (kit v2)
// ► Tiempos ESTIMADOS por número de palabras (2.56 pal/s). Cuando llegue narracion.mp3:
//   node ../../herramientas/analizar_audio.mjs narracion.mp3 && node ../../herramientas/subtitulos.mjs
//   y ajusta T con frases.txt. Lo peligroso lo hace el maniquí, nunca el gato.
const T = {
  gancho: 6.4,                     // fin de «...o no sentir absolutamente nada»
  serie: 6.6, pregunta: 11.4, finPregunta: 15.3,
  queEs: 15.6, horizonte: 22.5, finQueEs: 27.8,
  pies: 28.1, estira: 32.5, espagueti: 36.0, palabra: 38.5, finEspag: 42.7,
  tamano: 43.0, pequeno: 46.5, super: 51.0, alPrincipio: 58.6, finTam: 60.2,
  amigo: 60.5, lento: 65.0, rojo: 67.6, congelado: 70.0, finAmigo: 73.1,
  lejos: 73.4, distancia: 76.6, finLejos: 80.9,
  cierre: 81.2, tarjeta: 82.4, miau: 84.3, fin: 86.0,
};
const flecha = (len, col, w = 18) => `<path d="M0,${-len / 2} L0,${len / 2 - 20}" stroke="${INK}" stroke-width="${w + 8}" stroke-linecap="round"/><path d="M0,${-len / 2} L0,${len / 2 - 20}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`
  + `<path d="M${-w * 1.6},${len / 2 - 34} L0,${len / 2 + 6} L${w * 1.6},${len / 2 - 34}Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;

window.EP = {
  v2: true,
  look: () => 'astro',
  stage: [[0, ...POS.intro], [T.gancho, ...POS.intro], [T.serie + .3, ...POS.centro], [T.queEs - .2, ...POS.centro], [T.queEs + .3, ...POS.presentador],
    [T.alPrincipio - .3, ...POS.presentador], [T.alPrincipio, 230, 1500, 1.4], [T.finTam, 230, 1500, 1.4], [T.amigo + .3, ...POS.presentador],
    [T.cierre - .2, ...POS.presentador], [T.cierre + .3, ...POS.centro], [T.miau + .6, ...POS.centro], [T.fin, 540, -500, 1.6]],
  mood: [
    [0, T.gancho, { eye: 'big', mouthT: 'o', arms: 'up', emoteT: 'exclaim' }],
    [T.gancho, T.pregunta, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
    [T.pregunta, T.queEs, { eye: 'up', arms: 'chin', emoteT: 'question' }],
    [T.queEs, T.pies, { eye: 'open', brow: 'raised', arms: 'point' }],
    [T.pies, T.espagueti, { eye: 'big', arms: 'point', emoteT: 'sweat' }],
    [T.espagueti, T.tamano, { eye: 'happy', mouthT: 'open', arms: 'shrug' }],
    [T.tamano, T.alPrincipio, { eye: 'open', arms: 'point' }],
    [T.alPrincipio, T.amigo, { eye: 'half', brow: 'skeptic', mouthT: 'smirk', arms: 'chin', emoteT: 'dots' }],
    [T.amigo, T.lejos, { eye: 'big', arms: 'point', emoteT: 'exclaim' }],
    [T.lejos, T.cierre, { eye: 'happy', arms: 'hips', emoteT: 'check' }],
    [T.cierre, 999, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  flyOut: T.miau + .5,
  sfx: [[0.05, 'brillo', .5], [3.2, 'pop', .45], [T.queEs - .35, 'whoosh', .5], [T.horizonte, 'ding', .45], [T.pies + .4, 'pop', .4], [T.pies + 1.2, 'pop', .4],
    [T.estira, 'boing', .5], [T.espagueti, 'pop', .45], [T.palabra, 'ding', .45], [T.tamano - .35, 'whoosh', .5], [T.pequeno, 'pop', .45], [T.super, 'pop', .45],
    [T.amigo - .35, 'whoosh', .5], [T.lento, 'tic', .5], [T.rojo, 'tic', .5], [T.congelado, 'tic', .5], [T.lejos - .35, 'whoosh', .5], [T.distancia, 'ding', .45],
    [T.miau, 'boing', .5], [T.miau + .5, 'whoosh', .45]],
  camara: [[0, 1.08, 540, 1000], [T.gancho, 1, 540, 960], [T.queEs, 1, 540, 960], [T.finQueEs, 1.04, 540, 900], [T.pies, 1, 540, 960], [T.fin, 1, 540, 960]],
  draw(t) {
    let L = '';
    // ---- Gancho (visible desde t = 0) y presentación: agujero negro de fondo ----
    const bhFondo = G(880, 900, pop(t, -1, T.pregunta + .2, .01, .4), agujeroNegroHD(t, 85));
    L += gancho(t, T.gancho, '¿Y SI CAES EN UN', 'AGUJERO NEGRO?');
    L += etiqueta(t, 2.3, T.gancho, '¿espagueti... o nada?', 650, 64, '#F2C14E');
    L += G(180, 860, .45 * pop(t, 3.2, T.gancho), espagueti(t), -8);
    L += etiquetaSerie(t, T.serie, T.pregunta, 'MISIÓN: ESPACIO', '#4F8FD6');
    L += titulo(t, T.pregunta, T.finPregunta, '¿QUÉ PASA SI', 420, 100) + titulo(t, T.pregunta + .25, T.finPregunta, 'CAES EN UNO?', 550, 108, '#F2C14E', 2);
    // ---- ¿Qué es? La luz no escapa; el horizonte de eventos ----
    L += panel(t, T.queEs + .1, T.finQueEs, 380, 1150);
    if (t > T.queEs && t < T.finQueEs) {
      L += G(560, 720, 1.05 * pop(t, T.queEs + .2, T.finQueEs - .1), agujeroNegroHD(t, 120, { luz: true, horizonte: t > T.horizonte }));
      L += etiqueta(t, T.queEs + 3.2, T.finQueEs - .1, '¡ni la luz escapa!', 460, 64, '#F2C14E');
      L += rotulo(t, T.horizonte, T.finQueEs - .1, 470, 800, 300, 1040, 'HORIZONTE DE EVENTOS', '#9EC9F0', 46);
    }
    // ---- Espaguetificación: el maniquí cae de pies ----
    L += panel(t, T.pies + .1, T.finEspag, 380, 1150);
    if (t > T.pies && t < T.finEspag) {
      const k = lin(t, T.pies + .3, T.finEspag), e = .62 * eio(lin(t, T.estira, T.estira + 2.2));
      L += G(540, 1050, pop(t, T.pies + .2, T.finEspag - .1), agujeroNegroHD(t, 80));
      L += G(470, mix(560, 640, k), .62 * pop(t, T.pies + .3, T.finEspag - .1), maniqui(t, e, 0));
      L += G(760, 900, pop(t, T.pies + 1.2, T.espagueti), flecha(170, '#F2C14E', 22)) + G(760, 520, pop(t, T.pies + .4, T.espagueti), flecha(80, '#9EC9F0', 12));
      L += G(860, 905, pop(t, T.pies + 1.2, T.espagueti), big('MÁS', 0, 0, 52, '#F2C14E', 8)) + G(860, 525, pop(t, T.pies + .4, T.espagueti), big('menos', 0, 0, 44, '#9EC9F0', 7));
      L += G(800, 560, .42 * pop(t, T.espagueti, T.finEspag - .1), espagueti(t), 8);
      L += titulo(t, T.palabra, T.finEspag - .1, 'ESPAGUETIFICACIÓN', 330, 70, '#F2C14E', -2);
    }
    // ---- Todo depende del tamaño ----
    L += panel(t, T.tamano + .1, T.finTam, 380, 1150) + titulo(t, T.tamano + .2, T.finTam, 'DEPENDE DEL TAMAÑO', 305, 68, '#FBF4E6', -1);
    if (t > T.tamano && t < T.finTam) {
      const p1 = pop(t, T.pequeno, T.finTam - .1), p2 = pop(t, T.super, T.finTam - .1);
      L += G(300, 600, p1, agujeroNegroHD(t, 42)) + G(300, 860, .5 * p1, ciudadProp(420)) + G(300, 455, .3 * p1, maniqui(t, .6, 0));
      L += G(300, 1080, p1, big('PEQUEÑO', 0, 0, 58, '#FBF4E6', 8));
      L += G(770, 660, p2, agujeroNegroHD(t, 150, { disco: false, horizonte: true })) + G(640, 470, .9 * p2, planetaHD('sol', 18, t)) + G(770, 900, .3 * p2, maniqui(t, 0, 0));
      L += G(770, 1080, p2, big('SUPERMASIVO', 0, 0, 56, '#F2C14E', 8)) + G(640, 430, p2, hand('el Sol', 0, -30, 42, '#FBF4E6'));
      L += etiqueta(t, T.super + 1.6, T.finTam - .1, 'millones de veces el Sol', 1000, 50, '#F2C14E');
    }
    // ---- Visto por un amigo desde lejos: más lento, más rojo, congelado ----
    L += panel(t, T.amigo + .1, T.finAmigo, 380, 1150);
    if (t > T.amigo && t < T.finAmigo) {
      const dt = t - T.amigo, x = 560 - 240 * Math.exp(-dt * .55), rojo = lin(t, T.rojo - .5, T.congelado), fade = 1 - .85 * lin(t, T.congelado, T.finAmigo - .3);
      const tau = T.amigo + 3.2 * (1 - Math.exp(-dt * .45));
      L += G(720, 640, pop(t, T.amigo + .2, T.finAmigo - .1), agujeroNegroHD(t, 105));
      L += G(x, 630, .36 * pop(t, T.amigo + .3, T.finAmigo - .1), maniqui(tau, 0, rojo), 0, fade);
      L += G(x, 470, .5 * pop(t, T.amigo + .5, T.finAmigo - .1), relojProp(tau, 1), 0, fade);
      L += G(300, 990, .62 * pop(t, T.amigo + .8, T.finAmigo - .1), telescopio(-24)) + G(160, 1010, .55 * pop(t, T.amigo + .8, T.finAmigo - .1), cat({ look: 'astro', fur: 'bluegrey', eye: 'big', mouthT: 'o', arms: 'chin', filter: boil(t) }));
      const [txt, col, a, b] = t < T.rojo ? ['MÁS LENTO...', '#9EC9F0', T.lento, T.rojo] : t < T.congelado ? ['MÁS ROJO...', '#D9645A', T.rojo, T.congelado] : ['¡CONGELADO!', '#FBF4E6', T.congelado, T.finAmigo - .1];
      L += G(700, 1060, pop(t, a, b, .25, .12), big(txt, 0, 0, 58, col, 8));
    }
    // ---- Tranquilo: el más cercano está muy lejos ----
    L += panel(t, T.lejos + .1, T.finLejos, 380, 1150);
    if (t > T.lejos && t < T.finLejos) {
      const p = pop(t, T.lejos + .2, T.finLejos - .1), k = lin(t, T.lejos + .6, T.distancia);
      L += G(230, 760, p, planetaHD('tierra', 95, t * 4)) + G(870, 760, p, agujeroNegroHD(t, 42));
      L += `<path d="M330,760 L${_f(mix(330, 760, k))},760" stroke="#FBF4E6" stroke-width="8" stroke-dasharray="4 22" stroke-linecap="round" opacity="${p.toFixed(2)}"/>`;
      L += G(540, 560, pop(t, T.distancia, T.finLejos - .1), big('1 560 AÑOS LUZ', 0, 0, 74, '#F2C14E', 10)) + etiqueta(t, T.distancia + 1.2, T.finLejos - .1, 'muy, muy lejos', 980, 64, '#FBF4E6');
    }
    // ---- Cierre fijo ----
    L += cierre(t, { t0: T.cierre, l1: '¿QUÉ OTRA MISIÓN', l2: 'QUIERES VER?', tCard: T.tarjeta, cl1: '¿Agujeros de gusano?', cl2: '¿Estrellas de neutrones?', tMiau: T.miau, fin: T.fin + .2 });
    const escena = conCamara(t, this.camara, fondo(t) + bhFondo + gatoEp(t, this));
    const tr = barrido(t, T.queEs) + barrido(t, T.tamano, '#E9914F') + barrido(t, T.amigo, '#5FA8A0') + barrido(t, T.lejos, '#B079C9');
    return escena + L + tr + subtitulos(t) + progreso(t);
  },
};
window.portada = () => portadaBase('<rect width="1080" height="1920" fill="#1E2242"/>' + fondo(2) + G(850, 1180, 1, agujeroNegroHD(2, 115)), 'MISIÓN: ESPACIO', '#4F8FD6', '¿QUÉ PASA SI', 'CAES EN UN', 'AGUJERO NEGRO?',
  { look: 'astro', eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'exclaim' }, G(230, 1250, .45, maniqui(1, .45, 0), -15));
