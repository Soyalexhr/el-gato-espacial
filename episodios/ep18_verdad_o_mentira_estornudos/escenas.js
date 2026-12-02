// EP18 · ¿Verdad o mentira? Edición estornudos (kit v5, solo el gato). Audio: 62.51 s (voz Camilo, Eleven v4).
// Mitos: 1) el corazón se detiene (MENTIRA) · 2) con los ojos abiertos se salen (MENTIRA) · 3) el sol te hace estornudar (VERDAD)
// Tiempos comprobados por tramos de voz (turnos.json) y por comparación acústica del primer «¡Mentira!» (ver frases.txt).
const T = {
  fin: 62.51,
  serie: 5.26, juego: 6.09, edicion: 7.83, estornudos: 10.01,
  m1: 11.38, m1pre: 12.95, m1resp: 14.82, m1exp: 16.06, m1raro: 18.45, m1sigue: 20.77,
  m2: 22.92, m2pre: 24.3, m2risa: 26.88, m2resp: 27.7, m2exp: 28.76, m2nosalen: 30.02,
  m3: 33.32, m3dice: 34.22, m3pre: 36.54, m3bigotes: 41.0, m3resp: 42.43, m3exp: 43.68, m3hereda: 45.2, m3tres: 46.68, m3achu: 48.06,
  dato: 50.96, aristoteles: 51.93, anios: 54.66,
  publico: 58.0, miau: 60.86,
};
const CORTES = [T.m1, T.m1exp, T.m2, T.m2exp, T.m3, T.m3exp, T.dato, T.publico];
const enExp = t => (t >= T.m1exp && t < T.m2) || (t >= T.m2exp && t < T.m3) || (t >= T.m3exp && t < T.dato);

// ---- Utilería propia del episodio (nombres con 18 para no chocar con funciones compartidas) ----
const ecg18 = t => { // electrocardiograma que avanza: el corazón nunca deja de latir
  let p = '';
  for (let i = 0; i <= 160; i++) {
    const x = -400 + i * 5, q = (((x + 400) / 800) * 1.6 - t * 1.2) % 1, u = (q + 1) % 1;
    const g = (c, w) => Math.exp(-(((u - c) / w) ** 2));
    const y = -120 * g(.46, .009) + 40 * g(.48, .009) - 20 * g(.38, .02) - 28 * g(.62, .03);
    p += `${i ? 'L' : 'M'}${x},${y.toFixed(1)}`;
  }
  return `<rect x="-430" y="-150" width="860" height="230" rx="30" fill="#14233A" stroke="${INK}" stroke-width="7"/>`
    + `<path d="M-400,-100 L400,-100 M-400,0 L400,0 M-400,60 L400,60" stroke="#2E4A5E" stroke-width="3"/>`
    + `<path d="${p}" stroke="#8FD18A" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
};
const parpado18 = k => { // párpado de piel que baja sobre ojoHD (0 abierto → 1 cerrado)
  const y = mix(-140, 128, cl(k));
  return `<clipPath id="par18"><path d="M-175,0 Q-60,-125 175,0 Q60,125 -175,0Z"/></clipPath>`
    + `<g clip-path="url(#par18)"><rect x="-190" y="-150" width="380" height="${(y + 150).toFixed(1)}" fill="#F2C3A0"/>`
    + `<path d="M-190,${y.toFixed(1)} L190,${y.toFixed(1)}" stroke="${INK}" stroke-width="9"/></g>`;
};
const ojoVivo18 = (t, k, sem) => ojoHD(t, Math.sin(t * 1.3 + sem) * .4, .45, '#5FA8A0') + (k > 0 ? parpado18(k) : '');
const persona18 = (col, achu = false) => `<path d="M-95,150 Q-95,10 0,10 Q95,10 95,150Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`
  + `<circle cy="-60" r="62" fill="#F2C3A0" stroke="${INK}" stroke-width="8"/>`
  + (achu ? `<path d="M-30,-70 q10,-12 20,0 M10,-70 q10,-12 20,0" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cy="-28" rx="16" ry="20" fill="${INK}"/>`
    : `<circle cx="-22" cy="-66" r="8" fill="${INK}"/><circle cx="22" cy="-66" r="8" fill="${INK}"/><path d="M-18,-34 q18,14 36,0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`);
const busto18 = () => { // busto de mármol de un filósofo griego (genérico)
  let rizos = ''; for (let i = 0; i < 9; i++) { const a = Math.PI * (.08 + i * .105); rizos += `<circle cx="${(Math.cos(a) * 92).toFixed(1)}" cy="${(-150 - Math.sin(a) * 92 * .9).toFixed(1)}" r="26" fill="#E3DACB" stroke="${INK}" stroke-width="5"/>`; }
  let barba = ''; for (let i = 0; i < 7; i++) barba += `<circle cx="${-66 + i * 22}" cy="${-60 + Math.abs(i - 3) * -8 + 20}" r="24" fill="#E3DACB" stroke="${INK}" stroke-width="5"/>`;
  return `<rect x="-150" y="170" width="300" height="70" rx="10" fill="#CFC8D6" stroke="${INK}" stroke-width="7"/><rect x="-110" y="130" width="220" height="50" fill="#DDD6E2" stroke="${INK}" stroke-width="7"/>`
    + `<path d="M-200,135 Q-190,10 -60,-10 L60,-10 Q190,10 200,135Z" fill="#EDE6DA" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`
    + `<path d="M-150,40 Q-40,110 120,0 M-120,90 Q0,140 160,60" stroke="#CFC8D6" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + `<rect x="-40" y="-60" width="80" height="70" fill="#EDE6DA" stroke="${INK}" stroke-width="7"/>`
    + `<ellipse cy="-140" rx="88" ry="100" fill="#EDE6DA" stroke="${INK}" stroke-width="8"/>` + rizos + barba
    + `<path d="M-48,-150 q16,-10 32,0 M16,-150 q16,-10 32,0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + `<path d="M0,-140 l-10,34 l14,2" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M-26,-82 q26,10 52,0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
};

const cuadro = (t, E) => {
  const fondoS = (t >= T.m1exp && t < T.m2) ? cuerpoVivo(t) : (t >= T.m2exp && t < T.m3) ? consultorio(t) : (t >= T.m3exp && t < T.dato) ? playa(t)
    : (t >= T.dato && t < T.publico) ? biblioteca(t) : escenarioShow(t);
  let L = '';
  // ---- 0–4.8 · Gancho visible desde el primer cuadro ----
  L += gancho(t, 4.82, '¿TU CORAZÓN SE DETIENE', 'AL ESTORNUDAR?') + estallido(t, 0, 540, 440, '#F2C14E', 12, 300);
  // ---- 5.3–11.3 · Presentación ----
  L += etiquetaSerie(t, T.serie, T.m1 - .1, '¿VERDAD O MENTIRA?', '#D9645A');
  L += botonesVoM(t, T.juego, T.m1 - .15);
  L += tituloVivo(t, T.edicion, T.m1 - .1, 'EDICIÓN', 440, 96) + tituloVivo(t, T.estornudos, T.m1 - .1, 'ESTORNUDOS', 560, 116, '#7FD4F5', 2);

  // ---- MITO 1 · el corazón ----
  L += contador(t, T.m1, T.m2 - .1, 1, 3, 540, 220);
  L += tarjetaMito(t, T.m1 + .05, 999, T.m1resp - .1, 1, 'TU CORAZÓN SE DETIENE', '¿AL ESTORNUDAR?');
  L += bloque(t, T.m1 + .4, T.m1resp - .1,
    G(540, 790, .95, flotar(t, corazonHD(t, 80), 1)) + G(540, 1015, popVivo(t, T.m1pre, T.m1resp - .2), big('¿SE DETIENE?', 0, 0, 80, '#F29BC4', 12)), 580, 1100);
  L += sello(t, T.m1resp, T.m1exp - .1, '¡MENTIRA!', '#D9645A', 470) + estallido(t, T.m1resp, 540, 470, '#D9645A', 14, 360);
  L += bloque(t, T.m1exp + .1, T.m2 - .2,
    G(540, 690, .8, flotar(t, corazonHD(t, 80), 2, .5))
    + G(540, 1000, .95, ecg18(t))
    + etiquetaGrande(t, T.m1exp + .3, T.m1sigue - .1, 'CAMBIA LA PRESIÓN', 450, 62, '#FBF4E6')
    + etiquetaGrande(t, T.m1sigue, T.m2 - .3, '¡SIGUE LATIENDO!', 450, 70, '#8FD18A') + estallido(t, T.m1sigue, 540, 450, '#8FD18A', 12, 320), 380, 1100);

  // ---- MITO 2 · los ojos ----
  L += contador(t, T.m2, T.m3 - .1, 2, 3, 540, 220);
  L += tarjetaMito(t, T.m2 + .05, 999, T.m2risa - .05, 2, 'CON LOS OJOS ABIERTOS', '¿SE TE SALEN?');
  const sal = Math.max(0, Math.sin(t * 7)) * 40 * popVivo(t, T.m2pre, T.m2resp - .2);
  L += bloque(t, T.m2 + .4, T.m2risa - .1,
    G(330 - sal, 790, .82, ojoVivo18(t, 0, 0)) + G(750 + sal, 790, .82, ojoVivo18(t, 0, 1))
    + G(540, 1015, popVivo(t, T.m2pre, T.m2resp - .2), big('¿SALEN VOLANDO?', 0, 0, 74, '#F2C14E', 12)), 580, 1100);
  L += sello(t, T.m2resp, T.m2exp - .1, '¡MENTIRA!', '#D9645A', 470) + estallido(t, T.m2resp, 540, 470, '#D9645A', 14, 360);
  const cierra = eio(lin(t, T.m2exp + .3, T.m2exp + .6)) * (1 - eio(lin(t, T.m2nosalen - .1, T.m2nosalen + .2)));
  L += bloque(t, T.m2exp + .1, T.m3 - .2,
    G(320, 760, .9, flotar(t, ojoVivo18(t, cierra, 0), 1, .5)) + G(760, 760, .9, flotar(t, ojoVivo18(t, cierra, 1), 2, .5))
    + etiquetaGrande(t, T.m2exp + .3, T.m2nosalen - .1, 'CERRARLOS ES UN REFLEJO', 450, 58, '#FBF4E6')
    + etiquetaGrande(t, T.m2nosalen, T.m3 - .3, '¡NO SE SALEN!', 450, 70, '#8FD18A') + estallido(t, T.m2nosalen, 540, 450, '#8FD18A', 12, 320)
    + nota(t, T.m2nosalen + .3, T.m3 - .3, 'se quedan en su lugar', 540, 1010, 48, '#7FD4F5'), 380, 1100);

  // ---- MITO 3 · el sol ----
  L += contador(t, T.m3, T.dato - .1, 3, 3, 540, 220);
  L += tarjetaMito(t, T.m3 + .05, 999, T.m3bigotes - .1, 3, 'LA LUZ DEL SOL', '¿TE HACE ESTORNUDAR?');
  L += bloque(t, T.m3dice, T.m3pre - .15,
    G(330, 800, 1, flotar(t, planetaHD('sol', 130, t), 1)) + G(760, 800, 1.3, flotar(t, nariz(t), 2))
    + G(540, 1020, popVivo(t, T.m3dice + .3, T.m3pre - .2), big('¿ACHÚ?', 0, 0, 84, '#F2C14E', 12)), 580, 1100);
  L += comentaTuRespuesta(t, T.m3pre + .05, T.m3bigotes - .1, 780);
  L += efectoReaccion(t, T.m3bigotes, 'sorpresa', 540, 760);
  L += sello(t, T.m3resp, T.m3exp - .1, '¡VERDAD!', '#6DB37A', 470) + estallido(t, T.m3resp, 540, 470, '#6DB37A', 14, 360);
  L += bloque(t, T.m3exp + .1, T.m3tres - .2,
    G(320, 780, 1, flotar(t, rayosFondo(t, 0, 0, '#F2C14E', 12, .3) + planetaHD('sol', 125, t), 1))
    + G(780, 780, popVivo(t, T.m3hereda - .1, T.m3tres - .3) * .95, flotar(t, adnHelice(t), 2, .5))
    + etiquetaGrande(t, T.m3exp + .3, T.m3tres - .3, 'REFLEJO FÓTICO', 450, 70, '#F2C14E')
    + nota(t, T.m3hereda, T.m3tres - .3, 'SE HEREDA', 780, 1068, 56, '#7FD4F5'), 380, 1100);
  const ach = popVivo(t, T.m3achu, T.dato - .3);
  L += bloque(t, T.m3tres + .1, T.dato - .2,
    G(270, 800, .95, persona18('#7FA6E0')) + G(540, 800, .95, persona18('#8FD18A')) + G(810, 800, .95 * (1 + .08 * ach), persona18('#F2C14E', ach > .5), ach * 6)
    + (ach > 0 ? G(700, 640, .8, estornudo(t, eo(lin(t, T.m3achu, T.m3achu + .6)))) : '')
    + etiquetaGrande(t, T.m3tres + .3, T.dato - .3, 'HASTA 1 DE CADA 3', 450, 70, '#F2C14E')
    + nota(t, T.m3achu + .4, T.dato - .3, 'al salir al sol', 540, 1030, 52, '#FBF4E6'), 380, 1100);

  // ---- Dato miau-ravilloso · Aristóteles ----
  L += bloque(t, T.dato + .1, T.publico - .2,
    G(540, 800, .95, flotar(t, busto18(), 1, .4))
    + G(800, 600, popVivo(t, T.aristoteles + .3, T.publico - .3), big('?', 0, 0, 120, '#F2C14E', 12), 10)
    + etiquetaGrande(t, T.dato + .3, T.anios - .1, 'DATO MIAU-RAVILLOSO', 450, 62, '#F2C14E')
    + etiquetaGrande(t, T.anios, T.publico - .3, 'HACE MÁS DE ' + contarNumero(t, T.anios, T.anios + 1.2, 0, 2000) + ' AÑOS', 450, 60, '#FBF4E6')
    + nota(t, T.aristoteles, T.publico - .3, 'ARISTÓTELES', 540, 1070, 56, '#7FD4F5'), 380, 1100);
  L += efectoReaccion(t, T.anios + 1.2, 'mente', 540, 980);

  // ---- Cierre corto con pregunta al público ----
  L += cierreCorto(t, T.publico, T.fin, '¿TE PASA', 'CON EL SOL?', T.miau);
  L += fuente(t, T.publico + .2, T.miau - .1, 'CLEVELAND CLINIC', 590);
  const esc = camaraViva(t, E.camara, fondoS + gatoVivo(t, E));
  const tr = CORTES.map((c, i) => barrido(t, c, ['#D9645A', '#5FA8A0', '#F2C14E', '#9B7AD9', '#E9914F', '#7FD4F5', '#B079C9', '#D9645A'][i % 8])).join('');
  return esc + L + tr + destello(t, T.m3tres) + destello(t, T.anios + 1.2) + subtitulosKaraoke(t) + progreso(t);
};

const P = POS;
window.EP = {
  v2: true, v3: true, v5: true,
  claves: ['corazón', 'detiene', 'latiendo', 'presión', 'ojos', 'reflejo', 'salen', 'sol', 'fótico', 'hereda', 'tres', 'aristóteles', 'mil', 'verdad', 'mentira', 'estornudos'],
  look: t => (t >= T.m1exp && t < T.m2) || (t >= T.m2exp && t < T.m3) ? 'doctor' : (t >= T.m3exp && t < T.dato) ? 'scientist' : (t >= T.dato && t < T.publico) ? 'profesor' : 'detective',
  stage: [[0, ...P.intro], [4.82, ...P.intro], [5.2, ...P.centro], [T.m1 - .2, ...P.centro], [T.m1 + .3, ...P.presentador],
    [T.publico - .2, ...P.presentador], [T.publico + .3, ...P.centro], [T.miau + .2, ...P.centro], [T.fin - .4, 540, -420, 1.6]],
  reacciones: [[T.m1resp, 1.0, 'primerPlano', { eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'cross' }],
    [T.m2risa, 1.5, 'primerPlano', { ...REACCION.risa, emoteT: 'cross' }],
    [T.m3bigotes, 1.4, 'primerPlano', REACCION.sorpresa]],
  sacudidas: [[T.m3bigotes, .6]],
  mood: [[0, T.serie, { eye: 'big', mouthT: 'o', arms: 'up', emoteT: 'exclaim' }], [T.serie, T.m1, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
    [T.m1, T.m1resp, REACCION.duda], [T.m1resp, T.m1exp, { eye: 'happy', arms: 'hips', emoteT: 'cross' }],
    [T.m1exp, T.m1sigue, { eye: 'open', arms: 'point' }], [T.m1sigue, T.m2, { eye: 'happy', arms: 'up', emoteT: 'check' }],
    [T.m2, T.m2risa, REACCION.duda], [T.m2risa, T.m2exp, REACCION.risa],
    [T.m2exp, T.m3, { eye: 'open', arms: 'point' }],
    [T.m3, T.m3bigotes, REACCION.duda], [T.m3bigotes, T.m3exp, REACCION.sorpresa],
    [T.m3exp, T.dato, { eye: 'open', arms: 'point' }],
    [T.dato, T.anios + 1.2, { eye: 'up', arms: 'chin', emoteT: 'idea' }], [T.anios + 1.2, T.publico, REACCION.mente],
    [T.publico, 999, { eye: 'happy', arms: 'up', emoteT: 'question' }]],
  flyOut: T.miau + .2,
  camara: [[0, 1.08, 540, 1000], [4.82, 1, 540, 960], [T.fin, 1, 540, 960]],
  sfx: [...sfxAuto({
    barridos: CORTES,
    pops: [T.juego, T.edicion, T.estornudos, T.m1 + .05, T.m1 + .4, T.m1exp + .3, T.m1sigue, T.m2 + .05, T.m2 + .4, T.m2exp + .3, T.m2nosalen,
      T.m3 + .05, T.m3dice, T.m3exp + .3, T.m3hereda, T.m3tres + .3, T.dato + .3, T.aristoteles, T.publico],
    dings: [T.m1sigue, T.m2nosalen, T.m3tres, T.anios + 1.2], brillos: [0.05, T.estornudos],
    sellos: [T.m1resp, T.m2resp, T.m3resp], boings: [T.miau],
  }), ...ticsCuenta(T.m3pre + .05, T.m3bigotes - .1), [T.m1resp + .05, 'error', .45], [T.m2resp + .05, 'error', .45], [T.m3resp + .05, 'acierto', .45], [T.miau + .2, 'whoosh', .45]],
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },
};
window.portada = () => portadaBase(escenarioShow(2), '¿VERDAD O MENTIRA?', '#D9645A', '¿TU CORAZÓN', 'SE DETIENE AL', 'ESTORNUDAR?',
  { look: 'detective', eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'question' });
