// EP16 · ¿Verdad o mentira? Edición cuerpo humano (kit v3). Audio: 86.83 s.
// Mitos: 1) el chicle se queda 7 años (MENTIRA) · 2) los bebés tienen más huesos (VERDAD) · 3) rasurarse engrosa el vello (MENTIRA)
const T = {
  fin: 86.83,
  serie: 4.7, juego: 6.1, edicion: 10.06,
  m1: 11.72, m1dice: 12.92, m1pre: 19.82, m1resp: 20.6, m1exp: 22.5, m1pero: 26.72, m1sale: 28.64, m1ojo: 33.12,
  m2: 36.52, m2pre: 40.74, m2resp: 43.32, m2exp: 44.4, m2300: 45.63, m2junta: 49.56, m2adulto: 53.16, m2206: 54.68,
  m3: 56.84, m3pre: 61.82, m3resp: 62.62, m3exp: 64.1, m3raiz: 67.08, m3punta: 70.96, m3aspera: 73.38, m3truco: 77.6,
  cierre: 79.85, miau: 85.86,
};
const CORTES = [T.m1, T.m1exp, T.m2, T.m2exp, T.m3, T.m3exp, T.cierre];
const enExplicacion = t => (t >= T.m1exp && t < T.m2) || (t >= T.m2exp && t < T.m3) || (t >= T.m3exp && t < T.cierre);

// ---- Utilería propia del episodio (nombres con 16 para no chocar con funciones compartidas) ----
const chicle16 = (r = 60) => `<circle r="${r}" fill="#F29BC4" stroke="${INK}" stroke-width="7"/><path d="M${-r * .45},${-r * .1} q${r * .25},${-r * .35} ${r * .55},${-r * .2} M${-r * .1},${r * .35} q${r * .3},${-r * .15} ${r * .5},${r * .1}" stroke="#D96FA3" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="${-r * .35}" cy="${-r * .45}" rx="${r * .2}" ry="${r * .12}" fill="#FBD3E6"/>`;
const navaja16 = () => `<rect x="-26" y="0" width="52" height="250" rx="24" fill="#5E86C9" stroke="${INK}" stroke-width="7"/><rect x="-14" y="40" width="28" height="160" rx="12" fill="#7FA6E0"/>`
  + `<rect x="-120" y="-70" width="240" height="78" rx="20" fill="#CFC8D6" stroke="${INK}" stroke-width="7"/><path d="M-104,-56 L104,-56 M-104,-40 L104,-40" stroke="#FBF4E6" stroke-width="6" stroke-linecap="round"/>`;
const pieza16 = (sg, col) => { // pieza de rompecabezas con forma de hueso; sg = -1 (izquierda, con perilla) o 1 (derecha, con hueco)
  const d = sg < 0 ? 'M-150,-80 L0,-80 L0,-36 C40,-50 52,40 0,28 L0,80 L-150,80Z' : 'M0,-80 L150,-80 L150,80 L0,80 L0,28 C40,40 40,-50 0,-36Z';
  return `<path d="${d}" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
};
const rompe16 = k => G(mix(90, 0, k), 0, 1, pieza16(1, '#F3E6CF')) + G(-mix(90, 0, k), 0, 1, pieza16(-1, '#F7EEDC'));
const pelos16 = t => { // vello natural (punta fina) vs vello rasurado (punta chata), saliendo de la piel
  const v = Math.sin(t * 2) * 4;
  return `<rect x="-260" y="150" width="520" height="80" rx="24" fill="#F2C3A0" stroke="${INK}" stroke-width="8"/>`
    + G(-35, 0, 1, `<path d="M-152,155 L-150,-120 Q${-142 + v},-250 ${-130 + v},-300 Q${-118 + v},-250 -110,-120 L-108,155Z" fill="#7A5A48" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`)
    + G(35, 0, 1, `<path d="M108,155 L110,-130 L150,-130 L152,155Z" fill="#7A5A48" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M104,-130 L156,-130" stroke="#D9645A" stroke-width="8" stroke-dasharray="10 8"/>`);
};

const cuadro = (t, E) => {
  const fondoS = t < T.m1 || t >= T.cierre ? espacioProfundo(t, 'nebulosa') : enExplicacion(t) ? cuerpoVivo(t) : espacioProfundo(t, 'galaxia');
  let L = '';
  // ---- 0–4.6 · Gancho visible desde el primer cuadro ----
  L += gancho(t, 4.6, '¿TIENES MENOS HUESOS', 'QUE UN BEBÉ?') + estallido(t, 0, 540, 440, '#F2C14E', 12, 300);
  // ---- 4.7–11.6 · Presentación ----
  L += etiquetaSerie(t, T.serie, T.m1 - .1, '¿VERDAD O MENTIRA?', '#D9645A');
  L += botonesVoM(t, T.juego, T.m1 - .15);
  L += tituloVivo(t, T.edicion, T.m1 - .1, 'EDICIÓN', 400, 96) + tituloVivo(t, T.edicion + .15, T.m1 - .1, 'CUERPO HUMANO', 515, 112, '#F2C14E', 2);

  // ---- MITO 1 · el chicle ----
  L += contador(t, T.m1, T.m2 - .1, 1, 3, 540, 220);
  L += tarjetaMito(t, T.m1 + .05, 999, T.m1resp - .1, 1, 'SI TE TRAGAS UN CHICLE', '¿SE QUEDA 7 AÑOS?');
  L += bloque(t, T.m1dice, T.m1resp - .1,
    G(540, 790, 1.05, flotar(t, estomagoProp(.6) + G(10, 10, 1, chicle16(42)), 1))
    + G(540, 1015, popVivo(t, T.m1dice + 1.6, T.m1resp - .2), big('¿7 AÑOS?', 0, 0, 84, '#F29BC4', 12)), 580, 1100);
  L += botonesVoM(t, T.m1pre, T.m1resp - .05);
  L += sello(t, T.m1resp, T.m1exp - .1, '¡MENTIRA!', '#D9645A', 470) + estallido(t, T.m1resp, 540, 470, '#D9645A', 14, 360);
  L += bloque(t, T.m1exp + .1, T.m2 - .2,
    G(540, 800, .74, flotar(t, digestivo(t), 2, .6))
    + etiquetaGrande(t, T.m1exp + .3, T.m1pero - .1, 'TU CUERPO NO LO DIGIERE', 450, 58, '#FBF4E6')
    + etiquetaGrande(t, T.m1pero, T.m1sale - .1, '...PERO NO LO GUARDA', 450, 58, '#F2C14E')
    + etiquetaGrande(t, T.m1sale, T.m1ojo - .1, 'SALE EN UNOS DÍAS', 450, 66, '#8FD18A') + estallido(t, T.m1sale, 540, 450, '#8FD18A', 12, 300)
    + etiquetaGrande(t, T.m1ojo, T.m2 - .3, '¡NO TRAGUES MUCHOS!', 450, 58, '#F29BC4'), 380, 1100);

  // ---- MITO 2 · los huesos del bebé ----
  L += contador(t, T.m2, T.m3 - .1, 2, 3, 540, 220);
  L += tarjetaMito(t, T.m2 + .05, 999, T.m2resp - .1, 2, 'LOS BEBÉS TIENEN', 'MÁS HUESOS QUE TÚ');
  L += bloque(t, T.m2 + .6, T.m2resp - .1,
    G(380, 800, 1.1, flotar(t, hueso(), 1)) + G(700, 800, 1.1, flotar(t, hueso(), 3), 30) + G(540, 1010, popVivo(t, T.m2 + 1.2, T.m2resp - .2), big('¿QUIÉN GANA?', 0, 0, 76, '#F2C14E', 12)), 580, 1100);
  L += botonesVoM(t, T.m2pre, T.m2resp - .05);
  L += sello(t, T.m2resp, T.m2exp - .1, '¡VERDAD!', '#6DB37A', 470) + estallido(t, T.m2resp, 540, 470, '#6DB37A', 14, 360);
  const pz = eio(lin(t, T.m2junta + .4, T.m2junta + 1.8));
  L += bloque(t, T.m2exp + .1, T.m3 - .2,
    nota(t, T.m2exp + .3, T.m3 - .3, 'BEBÉ', 290, 455, 56, '#F2C14E')
    + G(290, 715, .42, flotar(t, esqueleto(t), 1, .5))
    + G(290, 1045, popVivo(t, T.m2300 - .1, T.m3 - .3), big(contarNumero(t, T.m2300, T.m2300 + 1.5, 0, 300, v => '≈' + Math.round(v)), 0, 0, 92, '#FBF4E6', 12))
    + estallido(t, T.m2300 + 1.5, 290, 1040, '#F2C14E', 10, 180)
    + (t < T.m2adulto ? nota(t, T.m2junta, T.m2adulto - .05, 'SE JUNTAN', 780, 455, 56, '#7FD4F5')
      + G(780, 740, popVivo(t, T.m2junta, T.m2adulto - .05) * .95, rompe16(pz)) + estallido(t, T.m2junta + 1.8, 780, 740, '#7FD4F5', 10, 220) : '')
    + nota(t, T.m2adulto, T.m3 - .3, 'ADULTO', 780, 455, 56, '#8FD18A')
    + G(780, 700, popVivo(t, T.m2adulto, T.m3 - .3) * .5, flotar(t, esqueleto(t), 3, .5))
    + G(780, 1045, popVivo(t, T.m2206 - .1, T.m3 - .3), big(contarNumero(t, T.m2206, T.m2206 + 1.1, 300, 206), 0, 0, 92, '#8FD18A', 12))
    + estallido(t, T.m2206 + 1.1, 780, 1040, '#8FD18A', 12, 220), 380, 1100);

  // ---- MITO 3 · rasurarse ----
  L += contador(t, T.m3, T.cierre - .1, 3, 3, 540, 220);
  L += tarjetaMito(t, T.m3 + .05, 999, T.m3resp - .1, 3, 'SI TE RASURAS, EL VELLO', '¿SALE MÁS GRUESO?');
  L += bloque(t, T.m3 + .6, T.m3resp - .1,
    G(540, 830, 1, flotar(t, G(0, -120, 1, navaja16(), -35), 2)) + G(540, 1015, popVivo(t, T.m3 + 1.4, T.m3resp - .2), big('¿MÁS GRUESO?', 0, 0, 76, '#F2C14E', 12)), 580, 1100);
  L += botonesVoM(t, T.m3pre, T.m3resp - .05);
  L += sello(t, T.m3resp, T.m3exp - .1, '¡MENTIRA!', '#D9645A', 470) + estallido(t, T.m3resp, 540, 470, '#D9645A', 14, 360);
  const corte = popVivo(t, T.m3exp + .6, T.m3punta - .3);
  L += bloque(t, T.m3exp + .1, T.m3punta - .2,
    G(540, 800, 1, pielCapas(t))
    + (corte > 0 ? `<path d="M355,570 L490,570" stroke="#D9645A" stroke-width="10" stroke-dasharray="16 10" opacity="${Math.min(1, corte).toFixed(2)}"/>` : '')
    + estallido(t, T.m3exp + .6, 422, 570, '#D9645A', 10, 160)
    + rotulo(t, T.m3exp + .6, T.m3punta - .3, 432, 568, 700, 470, 'CORTA AQUÍ', '#F2C14E', 56)
    + rotulo(t, T.m3raiz, T.m3punta - .3, 440, 836, 820, 1045, 'RAÍZ', '#8FD18A', 60)
    + nota(t, T.m3raiz + .3, T.m3punta - .3, 'la raíz no se toca', 540, 400, 48, '#8FD18A'), 340, 1100);
  L += bloque(t, T.m3punta + .1, T.cierre - .2,
    G(540, 790, 1.1, flotar(t, pelos16(t), 2, .4))
    + nota(t, T.m3punta + .3, T.cierre - .3, 'NATURAL', 355, 430, 48, '#FBF4E6') + nota(t, T.m3punta + .6, T.cierre - .3, 'RASURADO', 725, 430, 48, '#F2C14E')
    + rotulo(t, T.m3aspera, T.m3truco - .1, 745, 650, 860, 760, 'ÁSPERO', '#F29BC4', 58)
    + etiquetaGrande(t, T.m3truco, T.cierre - .3, '¡PURO TRUCO VISUAL!', 720, 68, '#F2C14E') + estallido(t, T.m3truco, 540, 720, '#F2C14E', 14, 380), 380, 1100);

  // ---- Cierre corto ----
  L += cierreCorto(t, T.cierre, T.fin, '¿CUÁNTAS ACERTASTE?', '¡COMÉNTALO!', T.miau);
  const esc = camaraViva(t, E.camara, fondoS + gatoVivo(t, E));
  const tr = CORTES.map((c, i) => barrido(t, c, ['#D9645A', '#5FA8A0', '#F2C14E', '#9B7AD9', '#E9914F', '#7FD4F5', '#B079C9'][i % 7])).join('');
  return esc + L + tr + destello(t, T.m2206 + 1.1) + destello(t, T.m3truco) + subtitulosKaraoke(t) + progreso(t);
};

const P = POS;
window.EP = {
  v2: true, v3: true,
  claves: ['chicle', 'siete', 'años', 'días', 'montón', 'bebés', 'bebé', 'huesos', 'trescientos', 'rompecabezas', 'doscientos', 'seis', 'rasuras', 'grueso', 'navaja', 'raíz', 'áspera', 'truco', 'verdad', 'mentira'],
  look: t => enExplicacion(t) ? 'doctor' : 'detective',
  stage: [[0, ...P.intro], [4.6, ...P.intro], [5.0, ...P.centro], [T.m1 - .2, ...P.centro], [T.m1 + .3, ...P.presentador],
    [T.cierre - .2, ...P.presentador], [T.cierre + .3, ...P.centro], [T.miau + .2, ...P.centro], [T.fin - .4, 540, -420, 1.6]],
  reacciones: [[T.m1resp, 1.6, 'primerPlano', { eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'cross' }],
    [T.m2resp, 1.0, 'primerPlano', { eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'check' }]],
  mood: [[0, 4.6, { eye: 'big', mouthT: 'o', arms: 'up', emoteT: 'exclaim' }], [4.6, T.m1, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
    [T.m1, T.m1resp, { eye: 'half', brow: 'skeptic', arms: 'chin', emoteT: 'question' }], [T.m1resp, T.m1exp, { eye: 'happy', arms: 'hips' }],
    [T.m1exp, T.m1ojo, { eye: 'open', arms: 'point' }], [T.m1ojo, T.m2, { eye: 'big', mouthT: 'wavy', arms: 'shrug', emoteT: 'sweat' }],
    [T.m2, T.m2resp, { eye: 'half', brow: 'skeptic', arms: 'chin', emoteT: 'question' }], [T.m2resp, T.m2exp, { eye: 'happy', arms: 'hips' }],
    [T.m2exp, T.m2206 + 1.1, { eye: 'open', arms: 'point' }], [T.m2206 + 1.1, T.m3, { eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' }],
    [T.m3, T.m3resp, { eye: 'half', brow: 'skeptic', arms: 'chin', emoteT: 'question' }], [T.m3resp, T.m3exp, { eye: 'happy', arms: 'hips', emoteT: 'cross' }],
    [T.m3exp, T.m3truco, { eye: 'open', arms: 'point' }], [T.m3truco, T.cierre, { eye: 'wink', mouthT: 'smirk', arms: 'hips', emoteT: 'idea' }],
    [T.cierre, 999, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  flyOut: T.miau + .2,
  camara: [[0, 1.08, 540, 1000], [4.6, 1, 540, 960], [T.fin, 1, 540, 960]],
  sfx: [...sfxAuto({
    barridos: CORTES,
    pops: [T.juego, T.edicion, T.m1 + .05, T.m1dice, T.m1pre, T.m1exp + .3, T.m1pero, T.m1ojo, T.m2 + .05, T.m2 + .6, T.m2pre, T.m2exp + .3, T.m2300, T.m2junta, T.m2adulto,
      T.m3 + .05, T.m3 + .6, T.m3pre, T.m3exp + .6, T.m3raiz, T.m3punta + .3, T.m3aspera],
    dings: [T.m1sale, T.m2300 + 1.5, T.m2206 + 1.1, T.m3truco], brillos: [0.05, T.edicion + .15],
    sellos: [T.m1resp, T.m2resp, T.m3resp], boings: [T.miau],
  }), [T.m1resp + .05, 'error', .45], [T.m2resp + .05, 'acierto', .45], [T.m3resp + .05, 'error', .45], [T.miau + .2, 'whoosh', .45]],
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },
};
window.portada = () => portadaBase(espacioProfundo(2, 'galaxia'), '¿VERDAD O MENTIRA?', '#D9645A', '¿TIENES MENOS', 'HUESOS QUE', 'UN BEBÉ?',
  { look: 'detective', eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'question' });
