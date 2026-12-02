// EP20 · ¿Verdad o mentira? Animales 2 (kit v6, solo el gato): murciélagos (MENTIRA), flamencos (VERDAD), toro y rojo (MENTIRA)
const mezcla20 = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(mix(v, B[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const murcielago20 = t => { const f = Math.sin(t * 9) * .35;
  const ala = s => `<path d="M${s * 40},-10 Q${s * 150},${-120 + f * 140} ${s * 260},${-40 + f * 120} Q${s * 220},${10 + f * 60} ${s * 200},${40 + f * 40} Q${s * 170},${10 + f * 40} ${s * 140},${50 + f * 30} Q${s * 110},${20 + f * 20} ${s * 60},40Z" fill="#5B4A6E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  return ala(-1) + ala(1) + `<ellipse cy="10" rx="70" ry="85" fill="#6E5C82" stroke="${INK}" stroke-width="8"/>`
    + `<path d="M-48,-55 L-60,-125 L-15,-75Z M48,-55 L60,-125 L15,-75Z" fill="#6E5C82" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`
    + `<circle cx="-26" cy="-20" r="20" fill="#FBF4E6" stroke="${INK}" stroke-width="5"/><circle cx="26" cy="-20" r="20" fill="#FBF4E6" stroke="${INK}" stroke-width="5"/>`
    + `<circle cx="-22" cy="-18" r="10" fill="${INK}"/><circle cx="30" cy="-18" r="10" fill="${INK}"/><path d="M-14,22 l7,14 l7,-14 M7,22 l7,14 l7,-14" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/>`;
};
const flamenco20 = (k, t = 0) => { const c = mezcla20('#B8B4C4', '#F29BC4', k), c2 = mezcla20('#9C98A8', '#E9789F', k), b = Math.sin(t * 2) * 6;
  return `<path d="M10,120 L10,330 M-20,120 L-30,230 L20,250" stroke="#E9A0B4" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<ellipse cx="0" cy="80" rx="130" ry="80" fill="${c}" stroke="${INK}" stroke-width="8"/><path d="M-60,70 Q20,30 110,80" stroke="${c2}" stroke-width="14" fill="none" stroke-linecap="round"/>`
    + `<path d="M90,40 Q160,-60 90,-130 Q40,-190 110,-250" stroke="${INK}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M90,40 Q160,-60 90,-130 Q40,-190 110,-250" stroke="${c}" stroke-width="26" fill="none" stroke-linecap="round"/>`
    + `<circle cx="125" cy="${-262 + b}" r="40" fill="${c}" stroke="${INK}" stroke-width="7"/><circle cx="135" cy="${-272 + b}" r="7" fill="${INK}"/>`
    + `<path d="M158,${-262 + b} Q215,${-250 + b} 200,${-205 + b} L188,${-218 + b} Q190,${-240 + b} 152,${-240 + b}Z" fill="#FBF4E6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M200,${-205 + b} L188,${-218 + b} L205,${-228 + b}Z" fill="${INK}"/>`;
};
const camaron20 = (t, s = 0) => G(0, 0, 1, `<path d="M-40,0 Q-30,-45 15,-35 Q45,-25 40,5 Q30,30 0,20" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M-40,0 Q-30,-45 15,-35 Q45,-25 40,5 Q30,30 0,20" fill="none" stroke="#F29070" stroke-width="16" stroke-linecap="round"/><circle cx="22" cy="-28" r="5" fill="${INK}"/>`, Math.sin(t * 3 + s) * 15);
const toro20 = (t = 0) => { const r = Math.sin(t * 5) * 4;
  return `<path d="M-150,60 L-160,190 M-80,70 L-80,190 M80,70 L90,190 M150,60 L150,190" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M-150,60 L-160,190 M-80,70 L-80,190 M80,70 L90,190 M150,60 L150,190" stroke="#7A4A30" stroke-width="22" stroke-linecap="round"/>`
    + `<path d="M-200,0 Q-260,-30 -250,60" stroke="${INK}" stroke-width="10" fill="none"/><ellipse cx="-10" cy="20" rx="210" ry="105" fill="#8A5A3C" stroke="${INK}" stroke-width="9"/>`
    + `<g transform="translate(200,-40) rotate(${r})"><path d="M-30,-50 Q-90,-80 -100,-140 Q-50,-100 0,-80Z M30,-50 Q90,-80 100,-140 Q50,-100 0,-80Z" fill="#F3E3C3" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`
    + `<ellipse rx="85" ry="95" fill="#8A5A3C" stroke="${INK}" stroke-width="9"/><ellipse cy="55" rx="62" ry="42" fill="#C98A6C" stroke="${INK}" stroke-width="7"/><circle cx="-20" cy="55" r="8" fill="${INK}"/><circle cx="20" cy="55" r="8" fill="${INK}"/>`
    + `<path d="M-30,-15 l20,10 M30,-15 l-20,10" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="-26" cy="8" r="9" fill="${INK}"/><circle cx="26" cy="8" r="9" fill="${INK}"/><circle cy="92" r="18" fill="none" stroke="#F2C14E" stroke-width="7"/></g>`;
};
const capa20 = (col, t = 0) => { const w = Math.sin(t * 6) * 40;
  return `<path d="M-10,-200 L-10,180" stroke="#8A5A3C" stroke-width="12" stroke-linecap="round"/><path d="M-10,-190 Q${120 + w},-120 ${150 + w},${10 + w / 2} Q${140 - w / 2},120 ${200 + w},170 L-10,170Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
};
const lataAtun20 = col => `<rect x="-90" y="-45" width="180" height="90" rx="12" fill="${col}" stroke="${INK}" stroke-width="7"/><ellipse cy="-45" rx="90" ry="22" fill="#D8D4E0" stroke="${INK}" stroke-width="7"/>${big('ATÚN', 0, 22, 40, '#FBF4E6', 6)}`;

const T = { resp1: tPal('mentira', 1, tRen(3) - .3), exp1: tPal('todos los murcielagos'), ecos: tPal('muchos cazan'),
  q2: tRen(4), resp2: tPal('verdad', 1, tRen(5) - .3), exp2: tPal('nacen grises'), pigm: tPal('de rosa con'), atun: tPal('con todo el atun'),
  q3: tRen(6), comenta: tPal('verdad o mentira', 1, tRen(6)), resp3: tPal('mentira', 1, tRen(7) - .3), exp3: tPal('los toros casi'), mov: tPal('lo que los provoca'),
  cierre: tRen(8), miau: tPal('miau y fuera') };

episodioV6({
  fin: DUR, gancho: ['¿UN TORO SE ENOJA', 'CON EL ROJO?'], serie: { txt: '¿VERDAD O MENTIRA?', col: '#D9645A' },
  look: 'detective', fondoBase: t => escenarioShow(t),
  intro: t => botonesVoM(t, tRen(1) + .6, tRen(2) - .15) + tituloVivo(t, tPal('con un'), tRen(2) - .1, 'EDICIÓN', 470, 96)
    + tituloVivo(t, tPal('de animales'), tRen(2) - .1, 'ANIMALES', 590, 116, '#8FD18A', 2)
    + mitoV6(t, { n: 1, a: tRen(2), resp: T.resp1, exp: T.exp1, b: T.q2, l1: 'LOS MURCIÉLAGOS', l2: '¿SON CIEGOS?', veredicto: '¡MENTIRA!',
      pregunta: t => G(540, 820, 1, flotar(t, murcielago20(t), 1)),
      explica: t => G(540, 800, 1.1, flotar(t, murcielago20(t), 1)) + (t > T.ecos ? G(820, 760, popVivo(t, T.ecos, T.q2 - .3), ondaSonido(t)) : '')
        + etiquetaGrande(t, T.exp1 + .2, T.ecos - .1, '¡TODOS PUEDEN VER!', 450, 66, '#8FD18A')
        + etiquetaGrande(t, T.ecos, T.q2 - .3, 'USAN ECOS... Y OJOS', 450, 62, '#FBF4E6') })
    + mitoV6(t, { n: 2, a: T.q2, resp: T.resp2, exp: T.exp2, b: T.atun, l1: 'LOS FLAMENCOS SON', l2: '¿ROSAS POR COMER?', veredicto: '¡VERDAD!',
      pregunta: t => G(540, 860, .95, flotar(t, flamenco20(1, t), 1)),
      explica: t => G(420, 820, 1, flotar(t, flamenco20(eio(lin(t, T.pigm - .3, T.pigm + 1.5)), t), 1))
        + (t > T.pigm ? [0, 1, 2].map(i => G(800, 650 + i * 150, popVivo(t, T.pigm + i * .3, T.atun - .2) * 2, camaron20(t, i))).join('') : '')
        + etiquetaGrande(t, T.exp2 + .2, T.pigm - .1, 'NACEN GRISES', 450, 70, '#D8D4E0')
        + etiquetaGrande(t, T.pigm, T.atun - .3, 'SU COMIDA LOS PINTA', 450, 62, '#F29BC4') })
    + G(540, 560, popVivo(t, T.atun + .2, T.q3 - .2) * 1.5, flotar(t, lataAtun20('#F29BC4'), 1), Math.sin(t * 3) * 8)
    + efectoReaccion(t, T.atun + .2, 'risa', 540, 760)
    + mitoV6(t, { n: 3, a: T.q3, resp: T.resp3, exp: T.exp3, b: T.cierre, l1: 'EL ROJO DE LA CAPA', l2: '¿ENOJA AL TORO?', veredicto: '¡MENTIRA!', comenta: [T.comenta, T.resp3 - .15],
      pregunta: t => G(330, 860, .62, flotar(t, toro20(t), 1)) + G(720, 840, .75, capa20('#D9645A', t)),
      explica: t => (t < T.mov ? G(540, 800, .95, flotar(t, toro20(t), 1)) : G(300, 840, .5, toro20(t)) + ['#7FA6E0', '#8FD18A', '#D9645A'].map((c, i) => G(530 + i * 140, 830, .5, capa20(c, t + i))).join(''))
        + etiquetaGrande(t, T.exp3 + .2, T.mov - .1, 'CASI NO VE EL ROJO', 450, 66, '#FBF4E6')
        + etiquetaGrande(t, T.mov, T.cierre - .3, '¡ES EL MOVIMIENTO!', 450, 66, '#F2C14E') }),
  tramos: [
    { a: tRen(2), b: T.exp1, gato: 'presentador', mood: REACCION.duda },
    { a: T.exp1, b: T.q2, gato: 'presentador', look: 'explorer', fondo: t => bosqueNoche(t) },
    { a: T.q2, b: T.exp2, gato: 'presentador', mood: REACCION.duda },
    { a: T.exp2, b: T.atun, gato: 'presentador', look: 'explorer', fondo: t => pantano(t) },
    { a: T.atun, b: T.q3, gato: 'centro', look: 'explorer', fondo: t => pantano(t), mood: REACCION.risa },
    { a: T.q3, b: T.exp3, gato: 'presentador', mood: REACCION.duda },
    { a: T.exp3, b: T.cierre, gato: 'presentador', look: 'vaquero', fondo: t => granja(t) },
  ],
  reacciones: [[T.resp1, 1, 'primerPlano', { eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'cross' }],
    [T.resp2, 1, 'primerPlano', { ...REACCION.orgullo, emoteT: 'check' }], [T.resp3, 1, 'primerPlano', { eye: 'happy', mouthT: 'open', arms: 'hips', emoteT: 'cross' }]],
  claves: ['toro', 'rojo', 'murcielagos', 'murciélagos', 'ciegos', 'ver', 'ojos', 'ecos', 'flamencos', 'rosas', 'rosa', 'grises', 'atún', 'movimiento', 'mentira', 'verdad'],
  sellos: [T.resp1, T.resp2, T.resp3], dings: [T.ecos, T.pigm, T.mov], destellos: [T.mov],
  sfx: [...ticsCuenta(T.comenta, T.resp3 - .15), [T.resp1 + .05, 'error', .45], [T.resp2 + .05, 'acierto', .45], [T.resp3 + .05, 'error', .45]],
  fuente: 'BRITANNICA', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿CUÁNTAS', 'ACERTASTE?'],
  portada: { fondo: escenarioShow(2), l1: '¿EL ROJO', l2: 'ENOJA AL', l3: 'TORO?', gestos: { look: 'detective', eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'question' } },
});
