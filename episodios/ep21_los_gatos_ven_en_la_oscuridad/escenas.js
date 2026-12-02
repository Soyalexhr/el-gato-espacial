// EP21 · Misión: animales #21 · ¿Los gatos ven en la oscuridad? (kit v6, solo el gato)
const ojosBrillo21 = (t, k = 1) => { // ojos de gato que brillan en la oscuridad (k = intensidad)
  const ojo = x => `<circle cx="${x}" r="${95 + 10 * Math.sin(t * 3)}" fill="#C8F07A" opacity="${(.18 * k).toFixed(2)}"/>`
    + `<path d="M${x - 75},0 Q${x},-70 ${x + 75},0 Q${x},70 ${x - 75},0Z" fill="${k > .5 ? '#D8F27A' : '#8FA86A'}" stroke="${INK}" stroke-width="8"/>`
    + `<ellipse cx="${x}" rx="${10 + 8 * (1 - k)}" ry="48" fill="${INK}"/><circle cx="${x - 22}" cy="-18" r="9" fill="#FBF4E6" opacity=".85"/>`;
  return ojo(-130) + ojo(130);
};
const focos21 = (t, n, x0, on = 1) => { let s = ''; for (let i = 0; i < n; i++) s += G(x0 + (i % 3) * 95, 700 + Math.floor(i / 3) * 150, .45, focoLed(t + i, on)); return s; };
const nitido21 = (blur, x) => `<filter id="bl21${x}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${blur}"/></filter>`
  + G(x, 770, 1.35, `<g filter="url(#bl21${x})">${florHD(0, '#EE9AA6')}</g>`);

const T = { nada: tRen(2), niyo: tPal('ni yo'), poca: tRen(3), sexta: tPal('un gato necesita'), truco: tRen(4), espejo: tPal('detras de la retina'),
  rebota: tPal('la luz que pasa'), flash: tRen(5), dato: tRen(6), cierre: tRen(7), miau: tPal('miau y fuera') };
const oscuro21 = t => `<rect width="1080" height="1920" fill="#0E0C14"/>` + G(540, 1300, 1, `<ellipse rx="420" ry="90" fill="#1A1724"/>`);

episodioV6({
  fin: DUR, gancho: ['¿TU GATO VE EN LA', 'OSCURIDAD TOTAL?'], serie: { txt: 'MISIÓN: ANIMALES', col: '#6DB37A', n: 21 },
  look: 'explorer', fondoBase: t => bosqueNoche(t),
  intro: t => G(540, 640, popVivo(t, tRen(1) + .5, T.nada - .2) * .9, ojosBrillo21(t)),
  tramos: [
    { a: T.nada, b: T.poca, gato: 'presentador', fondo: oscuro21, mood: { eye: 'half', mouthT: 'flat', arms: 'shrug', emoteT: 'dots' }, dib: t => bloque(t, T.nada + .1, T.poca - .2,
      G(540, 800, 1, big('?', 0, 0, 220, '#3A3646', 10)) + etiquetaGrande(t, T.nada + .3, T.poca - .3, '¡NO VE NADA!', 450, 70, '#FBF4E6')
      + nota(t, T.niyo, T.poca - .3, '¡ni yo!', 540, 1040, 52, '#F2C14E'), 380, 1100) },
    { a: T.poca, b: T.truco, gato: 'presentador', mood: REACCION.orgullo, dib: t => bloque(t, T.poca + .1, T.truco - .2,
      (t < T.sexta ? G(540, 780, 1.1, flotar(t, ojosBrillo21(t), 1)) :
        focos21(t, 6, 230, 1) + G(780, 775, .6, focoLed(t, 1)) + nota(t, T.sexta, T.truco - .3, 'TÚ', 325, 1040, 52, '#FBF4E6') + nota(t, T.sexta, T.truco - .3, 'GATO', 780, 1040, 52, '#F2C14E'))
      + etiquetaGrande(t, T.poca + .3, T.sexta - .1, '¡CAMPEONES CON POCA LUZ!', 450, 58, '#8FD18A')
      + etiquetaGrande(t, T.sexta, T.truco - .3, '1/6 DE TU LUZ', 450, 70, '#F2C14E'), 380, 1100) },
    { a: T.truco, b: T.flash, gato: 'presentador', look: 'scientist', fondo: t => laboratorio(t), dib: t => bloque(t, T.truco + .1, T.flash - .2,
      G(540, 790, 1, flotar(t, ojoCorte(t, t > T.rebota ? 1 : .5), 1, .4))
      + etiquetaGrande(t, T.truco + .2, T.espejo - .1, 'EL TRUCO...', 450, 70, '#F2C14E')
      + etiquetaGrande(t, T.espejo, T.rebota - .1, 'UN ESPEJO EN EL OJO', 450, 62, '#FBF4E6')
      + etiquetaGrande(t, T.rebota, T.flash - .3, '¡LA LUZ REBOTA!', 450, 70, '#7FD4F5')
      + nota(t, T.espejo + 1.2, T.flash - .3, 'tapetum lúcidum', 540, 1050, 50, '#8FD18A'), 380, 1100) },
    { a: T.flash, b: T.dato, gato: 'presentador', mood: REACCION.sorpresa, dib: t => bloque(t, T.flash + .1, T.dato - .2,
      G(270, 800, .9, flotar(t, camaraFoto(t), 1)) + G(730, 790, .95, ojosBrillo21(t, popVivo(t, tPal('con flash'), T.dato))) + flashPantalla(t, tPal('con flash'), '#FBF4E6', .5, .5)
      + etiquetaGrande(t, T.flash + .2, T.dato - .3, '¡OJOS QUE BRILLAN!', 450, 66, '#D8F27A'), 380, 1100) },
    { a: T.dato, b: T.cierre, gato: 'presentador', fondo: t => campoFlores(t), mood: { eye: 'half', mouthT: 'smirk', arms: 'chin', emoteT: 'idea' }, dib: t => bloque(t, T.dato + .1, T.cierre - .2,
      nitido21(0, 330) + nitido21(9, 760) + nota(t, T.dato + .8, T.cierre - .3, 'TÚ', 330, 1050, 52, '#FBF4E6') + nota(t, T.dato + .8, T.cierre - .3, 'GATO', 760, 1050, 52, '#F2C14E')
      + etiquetaGrande(t, T.dato + .2, T.cierre - .3, 'DE DÍA: MENOS NÍTIDO', 450, 62, '#F2C14E'), 380, 1100) },
  ],
  reacciones: [[T.niyo - .2, .9, 'primerPlano', { eye: 'half', mouthT: 'sad', arms: 'shrug', emoteT: 'sweat' }]],
  claves: ['gato', 'oscuridad', 'luz', 'campeones', 'sexta', 'espejo', 'retina', 'tapetum', 'brillan', 'flash', 'nítido'],
  dings: [T.sexta, T.rebota], destellos: [T.sexta],
  fuente: 'U. DE ILLINOIS', tCierre: T.cierre, tMiau: T.miau, cierre: ['¿TU GATO', 'BRILLA?'],
  portada: { fondo: bosqueNoche(2), l1: '¿TU GATO', l2: 'VE EN LA', l3: 'OSCURIDAD?', gestos: { look: 'explorer', eye: 'big', mouthT: 'o', arms: 'shrug', emoteT: 'question' } },
});
