// Ep. 15 · Misión: espacio — ¿Por qué hay auroras? (kit v2). Tiempos medidos en narracion.mp3 (91.3 s) con frases.txt.
const T = {
  gancho: 9.1, sol0: 4.8, km: 6.2,
  serie: 9.5, pregunta: 14.4, finPres: 17.3,
  sol: 17.5, particulas: 20.8, viento: 25.06,
  escudo: 27.28, campo: 29.6, polos: 34.86, finEsc: 39.9,
  arriba: 40.26, brillan: 43.9, neon: 46.4, verde: 49.32, rojo: 51.0, nitro: 53.14, finAtm: 56.2,
  boreal: 56.48, austral: 59.0, normal: 61.68, tormenta: 64.68, lejos: 68.27, finTorm: 70.1,
  mexico: 70.34, hubo: 73.5, desde: 75.07, finMex: 78.5,
  jupiter: 78.82, brillantes: 81.43, finJup: 85.4,
  cierre: 85.62, tarjeta: 87.32, miau: 88.9, fin: 91.32,
};
const CORTES = { polar: 9.3, espacio: 17.35, atm: 40.05, mexico: 70.2, jupiter: 78.65 };

window.EP = {
  v2: true,
  look: t => t < CORTES.polar ? 'astro' : t < CORTES.espacio ? 'winter' : 'astro',
  stage: [[0, ...POS.intro], [T.gancho, ...POS.intro], [CORTES.polar + .1, ...POS.centro], [CORTES.espacio - .1, ...POS.centro], [CORTES.espacio + .3, ...POS.presentador],
    [CORTES.mexico, ...POS.presentador], [CORTES.mexico + .4, ...POS.centro], [CORTES.jupiter - .1, ...POS.centro], [CORTES.jupiter + .3, ...POS.presentador],
    [T.cierre - .2, ...POS.presentador], [T.cierre + .3, ...POS.centro], [T.miau + .2, ...POS.centro], [T.fin, 540, -300, 1.6]],
  mood: [
    [0, T.sol0, { eye: 'up', mouthT: 'o', arms: 'up', emoteT: 'exclaim' }],
    [T.sol0, CORTES.polar, { eye: 'half', brow: 'skeptic', arms: 'chin', emoteT: 'question' }],
    [CORTES.polar, T.pregunta, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
    [T.pregunta, CORTES.espacio, { eye: 'up', arms: 'chin', emoteT: 'question' }],
    [CORTES.espacio, CORTES.atm, { eye: 'open', arms: 'point' }],
    [CORTES.atm, T.verde, { eye: 'big', arms: 'point', emoteT: 'sparkles' }],
    [T.verde, CORTES.mexico, { eye: 'open', arms: 'point' }],
    [CORTES.mexico, CORTES.jupiter, { eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' }],
    [CORTES.jupiter, T.cierre, { eye: 'big', arms: 'point', emoteT: 'exclaim' }],
    [T.cierre, 999, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  flyOut: T.miau + .25,
  sfx: [[0.05, 'brillo', .5], [T.sol0, 'pop', .45], [CORTES.polar - .35, 'whoosh', .5], [T.pregunta, 'ding', .45], [CORTES.espacio - .35, 'whoosh', .5],
    [T.viento, 'pop', .45], [T.campo, 'ding', .45], [T.polos, 'pop', .45], [CORTES.atm - .35, 'whoosh', .5], [T.brillan, 'brillo', .45], [T.neon, 'tic', .5],
    [T.verde, 'pop', .4], [T.rojo, 'pop', .4], [T.nitro, 'pop', .4], [T.boreal, 'pop', .4], [T.austral, 'pop', .4], [T.tormenta, 'whoosh', .5], [T.lejos, 'brillo', .45],
    [CORTES.mexico - .35, 'whoosh', .5], [T.hubo, 'ding', .45], [T.desde, 'acierto', .45], [CORTES.jupiter - .35, 'whoosh', .5], [T.brillantes, 'brillo', .45],
    [T.miau, 'boing', .5], [T.miau + .25, 'whoosh', .45]],
  camara: [[0, 1.08, 540, 1000], [T.gancho, 1, 540, 960], [CORTES.mexico, 1, 540, 960], [T.finMex, 1.06, 540, 900], [CORTES.jupiter, 1, 540, 960], [T.fin, 1, 540, 960]],
  draw(t) {
    const fondoS = t < CORTES.polar ? desiertoNoche(t) : t < CORTES.espacio ? polarNoche(t) : t < CORTES.mexico || t >= CORTES.jupiter ? fondo(t) : desiertoNoche(t);
    let L = '', extraFondo = '';
    // ---- Gancho: el cielo de México en rojo (visible desde t = 0) ----
    L += gancho(t, T.gancho, 'EL CIELO DE MÉXICO', '¡SE PINTÓ DE ROJO!', '#F2C14E');
    if (t < T.gancho + .3) extraFondo += G(170, 800, pop(t, T.sol0, T.gancho + .2), planetaHD('sol', 50, t));
    L += etiqueta(t, T.sol0, T.gancho, '¿el culpable?', 650, 66, '#F2C14E') + G(170, 900, pop(t, T.km, T.gancho), hand('150 millones', 0, 0, 38, '#FBF4E6') + hand('de km', 0, 42, 38, '#FBF4E6'));
    // ---- Presentación en la noche polar ----
    L += etiquetaSerie(t, T.serie, T.pregunta, 'MISIÓN: ESPACIO', '#4F8FD6');
    L += titulo(t, T.pregunta, T.finPres, '¿POR QUÉ HAY', 400, 100) + titulo(t, T.pregunta + .25, T.finPres, 'AURORAS?', 530, 124, '#F2C14E', 2);
    // ---- El Sol y el viento solar ----
    L += panel(t, T.sol, T.finEsc, 380, 1150);
    if (t > T.sol && t < T.escudo) {
      const p = pop(t, T.sol + .1, T.escudo - .1);
      L += G(240, 760, p, planetaHD('sol', 150, t)) + G(700, 760, pop(t, T.particulas - 1.5, T.escudo - .1), vientoSolar(t, 560, 300));
      L += etiqueta(t, T.particulas, T.escudo - .1, 'partículas con carga', 1060, 58, '#F2C14E');
      L += rotulo(t, T.viento, T.escudo - .1, 700, 700, 760, 480, 'VIENTO SOLAR', '#F2C14E', 58);
    }
    // ---- El escudo: campo magnético; algunas partículas entran por los polos ----
    if (t > T.escudo && t < T.finEsc) {
      const k = eio(lin(t, T.polos, T.polos + 2.2)), p = pop(t, T.escudo + .1, T.finEsc - .1);
      L += G(80, 760, p, planetaHD('sol', 70, t)) + G(620, 760, p, magnetosfera(t, 80, k));
      L += etiqueta(t, T.escudo + .4, T.finEsc - .1, 'escudo invisible', 1070, 60, '#9EC9F0');
      L += rotulo(t, T.campo, T.finEsc - .1, 780, 700, 820, 470, 'CAMPO MAGNÉTICO', '#9EC9F0', 50);
      L += rotulo(t, T.polos, T.finEsc - .1, 620, 675, 420, 470, 'POLOS', '#7CE0A0', 54);
    }
    // ---- A más de 100 km: colores (oxígeno verde y rojo, nitrógeno azul-morado) ----
    L += panel(t, CORTES.atm + .1, T.finAtm, 380, 1150) + titulo(t, T.arriba, T.finAtm, 'A MÁS DE 100 KM', 320, 70, '#FBF4E6', -1);
    if (t > CORTES.atm && t < T.finAtm) {
      const fase = t < T.brillan ? 0 : t < T.rojo ? 1 : t < T.nitro ? 2 : 3;
      L += G(540, 765, pop(t, CORTES.atm + .2, T.finAtm - .1), capasAtmosfera(t, 860, 700, fase));
      L += G(540, 760, .9 * pop(t, T.neon, T.verde - .15), letreroNeon(t, 'NEÓN', '#7CE0A0'));
      L += G(800, 800, pop(t, T.verde, T.finAtm - .1), big('OXÍGENO', 0, 0, 56, '#7CE0A0', 9)) + G(800, 570, pop(t, T.rojo, T.finAtm - .1), big('OXÍGENO', 0, 0, 56, '#E8637A', 9))
        + G(780, 1010, pop(t, T.nitro, T.finAtm - .1), big('NITRÓGENO', 0, 0, 52, '#B9A2F0', 9));
    }
    // ---- Boreales y australes; tormentas solares ----
    L += panel(t, T.boreal, T.finTorm, 380, 1150);
    if (t > T.boreal && t < T.finTorm) {
      const m = eio(lin(t, T.normal - .3, T.normal + .5)), ex = mix(540, 820, m), r = mix(230, 125, m), p = pop(t, T.boreal + .1, T.finTorm - .1);
      const tam = mix(.35, .78, eio(lin(t, T.lejos, T.lejos + 1.4)));
      L += G(ex, 770, p, planetaHD('tierra', r, t * 4) + auroraPolar(t, r, -1, '#7CE0A0', tam) + auroraPolar(t, r, 1, '#7CE0A0', tam));
      L += G(540, 470, pop(t, T.boreal + .3, T.normal), big('NORTE: BOREALES', 0, 0, 60, '#7CE0A0', 9)) + G(540, 1080, pop(t, T.austral, T.normal), big('SUR: AUSTRALES', 0, 0, 60, '#7CE0A0', 9));
      if (t > T.normal) {
        L += G(200, 770, pop(t, T.normal + .2, T.finTorm - .1), planetaHD('sol', 110, t)) + G(260, 770, 1, eyeccionSolar(t, lin(t, T.tormenta + .2, T.lejos), 430));
        L += etiqueta(t, T.tormenta, T.finTorm - .1, '¡tormenta solar!', 470, 64, '#F2C14E') + etiqueta(t, T.lejos + .3, T.finTorm - .1, 'llegan más lejos', 1070, 60, '#7CE0A0');
      }
    }
    // ---- México, 10 de mayo de 2024 ----
    L += titulo(t, T.mexico + .1, T.finMex, '10 DE MAYO DE 2024', 370, 78) + titulo(t, T.hubo, T.finMex, '¡AURORAS EN MÉXICO!', 500, 74, '#E8637A', 2);
    L += G(540, 640, pop(t, T.desde, T.finMex), `<rect x="-400" y="-58" width="800" height="116" rx="58" fill="#F2C14E" stroke="${INK}" stroke-width="7"/>${big('PRIMERA VEZ DESDE 1989', 0, 20, 50, '#FBF4E6', 8)}`, -2);
    // ---- Júpiter ----
    L += panel(t, T.jupiter, T.finJup, 380, 1150) + titulo(t, T.jupiter + .1, T.finJup, 'JÚPITER', 320, 80, '#F2C98A', -1);
    if (t > T.jupiter && t < T.finJup) {
      const p = pop(t, T.jupiter + .2, T.finJup - .1), b = .4 + .25 * lin(t, T.brillantes, T.brillantes + 1);
      L += G(560, 740, p, planetaHD('jupiter', 230, t) + auroraPolar(t, 230, -1, '#A9DDFB', b) + auroraPolar(t, 230, 1, '#A9DDFB', b));
      L += etiqueta(t, T.brillantes, T.finJup - .1, 'cientos de veces más brillantes', 1070, 54, '#9EC9F0');
    }
    // ---- Cierre fijo ----
    L += cierre(t, { t0: T.cierre, l1: '¿QUÉ OTRA MISIÓN', l2: 'QUIERES VER?', tCard: T.tarjeta, cl1: '¿Estrellas fugaces?', cl2: '¿El Sol se apagará?', tMiau: T.miau, fin: T.fin + .2 });
    const escena = conCamara(t, this.camara, fondoS + extraFondo + gatoEp(t, this));
    const tr = barrido(t, CORTES.polar, '#7CE0A0') + barrido(t, CORTES.espacio) + barrido(t, CORTES.atm, '#9B7AD9') + barrido(t, CORTES.mexico, '#E8637A') + barrido(t, CORTES.jupiter, '#F2C98A');
    return escena + L + tr + subtitulos(t) + progreso(t);
  },
};
window.portada = () => portadaBase(polarNoche(2), 'MISIÓN: ESPACIO', '#4F8FD6', '¿POR QUÉ', 'HAY', 'AURORAS?',
  { look: 'winter', eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' });
