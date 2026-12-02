// EP19 · Misión: dentro del cuerpo #19 · ¿Por qué se arrugan los dedos en el agua? (kit v6, solo el gato)
// Tiempos: turnos.json por renglón y subs.json por frase (herramientas/alinear_turnos.py). Renglón 0 = gancho.
const dedo19 = (k, t = 0) => { // dedo visto de frente; k = 0 liso → 1 arrugado
  let r = ''; for (let i = 0; i < 7; i++) { const y = -150 + i * 42, w = 4 * Math.sin(t * 2 + i);
    r += `<path d="M-62,${y} q31,${(-16 - w) * k} 62,0 q31,${(16 + w) * k} 62,0" stroke="#C9825C" stroke-width="${6 * k}" fill="none" stroke-linecap="round" opacity="${k}"/>`; }
  return `<rect x="-95" y="-230" width="190" height="430" rx="95" fill="#F2C3A0" stroke="${INK}" stroke-width="9"/>`
    + `<rect x="-55" y="-205" width="110" height="95" rx="40" fill="#F7DCC4" stroke="${INK}" stroke-width="6"/>` + r;
};
const canicas19 = t => { // canicas que pasan de un tazón a otro
  let s = ''; const cols = ['#7FD4F5', '#F29BC4', '#F2C14E', '#8FD18A', '#B079C9'];
  for (let i = 0; i < 5; i++) { const u = ((t * .6 + i / 5) % 1), x = mix(-230, 230, u), y = -40 - 170 * Math.sin(Math.PI * u);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="30" fill="${cols[i]}" stroke="${INK}" stroke-width="6"/><circle cx="${(x - 9).toFixed(1)}" cy="${(y - 10).toFixed(1)}" r="8" fill="#FBF4E6" opacity=".8"/>`; }
  const taz = x => `<path d="M${x - 120},20 Q${x},150 ${x + 120},20Z" fill="#5FA8A0" stroke="${INK}" stroke-width="8"/><ellipse cx="${x}" cy="20" rx="120" ry="22" fill="#7FD4F5" stroke="${INK}" stroke-width="6"/>`;
  return taz(-230) + taz(230) + s;
};
const llanta19 = t => { // llanta con surcos que sacan el agua
  let d = '', g = '';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 3; d += `<path d="M${(Math.cos(a) * 120).toFixed(1)},${(Math.sin(a) * 120).toFixed(1)} L${(Math.cos(a) * 165).toFixed(1)},${(Math.sin(a) * 165).toFixed(1)}" stroke="#4A4452" stroke-width="16"/>`; }
  for (let i = 0; i < 8; i++) { const u = (t * 1.5 + i / 8) % 1; g += `<ellipse cx="${(190 + u * 200).toFixed(1)}" cy="${(130 - u * 160 + 120 * u * u).toFixed(1)}" rx="14" ry="20" fill="#7FD4F5" opacity="${(1 - u).toFixed(2)}"/>`; }
  return `<circle r="185" fill="#3A3442" stroke="${INK}" stroke-width="9"/>` + d + `<circle r="85" fill="#B8B4C4" stroke="${INK}" stroke-width="8"/><circle r="25" fill="#6E6A7A"/>` + g
    + `<path d="M-320,190 L320,190" stroke="#5FA8A0" stroke-width="14" stroke-linecap="round"/>`;
};

const T = { mito: tRen(2), pista: tRen(3), sinArrugas: tPal('ese dedo no se arruga'), bigotes: tRen(4), nervioso: tPal('eso quiere decir'),
  vasos: tPal('los vasos sanguineos'), surcos: tPal('y la piel se hunde'), dato: tRen(5), canicas: tPal('saco canicas'), llantas: tPal('los surcos sacan'),
  dudas: tRen(6), cierre: tRen(7), miau: tPal('miau y fuera') };
const gotas19 = t => [-260, -150, 170, 280].map((x, i) => G(540 + x, 760 + 50 * Math.sin(t * 2 + i), .55, gotaAgua(t + i))).join('');

episodioV6({
  fin: DUR, gancho: ['¿POR QUÉ TUS DEDOS', 'PARECEN PASA?'], serie: { txt: 'DENTRO DEL CUERPO', col: '#D9645A', n: 19 },
  look: 'doctor', fondoBase: t => cuerpoVivo(t),
  intro: t => G(540, 600, popVivo(t, tRen(1) + .6, T.mito - .2) * .9, flotar(t, dedo19(1, t), 1)),
  tramos: [
    { a: T.mito, b: T.pista, gato: 'presentador', mood: REACCION.duda, dib: t => bloque(t, T.mito + .1, T.pista - .2,
      gotas19(t) + G(540, 800, .95, flotar(t, dedo19(0, t), 1)) + etiquetaGrande(t, T.mito + .3, T.pista - .3, '¿SE LLENA DE AGUA?', 450, 66, '#7FD4F5'), 380, 1100) },
    { a: T.pista, b: T.bigotes, gato: 'presentador', dib: t => bloque(t, T.pista + .1, T.bigotes - .2,
      G(300, 790, .85, flotar(t, dedo19(1, t), 1)) + G(780, 790, .85, flotar(t, dedo19(0, t), 2)) + G(780, 600, 1, big('✗', 0, 0, 90, '#D9645A', 10))
      + etiquetaGrande(t, T.pista + .3, T.sinArrugas - .1, 'UNA PISTA...', 450, 66, '#F2C14E')
      + etiquetaGrande(t, T.sinArrugas, T.bigotes - .3, 'SIN NERVIOS, NO SE ARRUGA', 450, 58, '#FBF4E6')
      + nota(t, T.pista + 1.2, T.bigotes - .3, 'nervio sano', 300, 1050, 46, '#8FD18A') + nota(t, T.pista + 1.6, T.bigotes - .3, 'nervio dañado', 780, 1050, 46, '#D9645A'), 380, 1100) },
    { a: T.nervioso, b: T.dato, gato: 'presentador', dib: t => bloque(t, T.nervioso + .1, T.dato - .2,
      (t < T.vasos ? G(540, 790, .9, flotar(t, cerebroHD(t), 1)) : '')
      + (t >= T.vasos && t < T.surcos ? G(540, 790, 1, flotar(t, `<g transform="scale(1,${mix(1, .5, eio(lin(t, T.vasos + .2, T.vasos + 1.4))).toFixed(3)})">${vasoSanguineo(t, 700)}</g>`, 1)) : '')
      + (t >= T.surcos ? G(540, 800, .95, flotar(t, dedo19(eio(lin(t, T.surcos, T.surcos + 1.2)), t), 1)) : '')
      + etiquetaGrande(t, T.nervioso + .3, T.vasos - .1, '¡LO CONTROLAN TUS NERVIOS!', 450, 58, '#F2C14E')
      + etiquetaGrande(t, T.vasos, T.surcos - .1, 'LOS VASOS SE APRIETAN', 450, 62, '#FBF4E6')
      + etiquetaGrande(t, T.surcos, T.dato - .3, '¡SE FORMAN SURCOS!', 450, 64, '#8FD18A'), 380, 1100) },
    { a: T.dato, b: T.dudas, gato: 'presentador', look: 'scientist', fondo: t => laboratorio(t), dib: t => bloque(t, T.dato + .1, T.dudas - .2,
      (t < T.llantas ? G(540, 830, .95, canicas19(t)) : G(540, 800, .9, llanta19(t)))
      + etiquetaGrande(t, T.dato + .3, T.canicas - .1, 'DATO MIAU-RAVILLOSO', 450, 62, '#F2C14E')
      + etiquetaGrande(t, T.canicas, T.llantas - .1, '¡CANICAS MÁS RÁPIDO!', 450, 62, '#FBF4E6')
      + etiquetaGrande(t, T.llantas, T.dudas - .3, 'COMO UNA LLANTA', 450, 66, '#7FD4F5'), 380, 1100) },
    { a: T.dudas, b: T.cierre, gato: 'presentador', look: 'scientist', fondo: t => laboratorio(t), mood: REACCION.duda, dib: t => bloque(t, T.dudas + .1, T.cierre - .2,
      G(540, 790, 1.1, flotar(t, microscopio(), 1)) + etiquetaGrande(t, T.dudas + .3, T.cierre - .3, 'SIGUEN INVESTIGANDO', 450, 64, '#FBF4E6')
      + nota(t, T.dudas + 1, T.cierre - .3, 'no todos los estudios coinciden', 540, 1050, 46, '#F2C14E'), 380, 1100) },
  ],
  reacciones: [[T.bigotes, .9, 'primerPlano', REACCION.sorpresa]], sacudidas: [[T.bigotes, .5]],
  claves: ['dedos', 'pasa', 'agua', 'nervios', 'arruga', 'nervioso', 'vasos', 'surcos', 'canicas', 'llantas', 'lluvia', 'investigando'],
  dings: [T.sinArrugas, T.surcos, T.canicas], destellos: [T.canicas],
  fuente: 'U. DE NEWCASTLE', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿QUÉ OTRA', 'MISIÓN?'],
  portada: { fondo: cuerpoVivo(2), l1: '¿POR QUÉ SE', l2: 'ARRUGAN TUS', l3: 'DEDOS?', gestos: { look: 'doctor', eye: 'big', mouthT: 'o', arms: 'shrug', emoteT: 'question' } },
});
