// DEMO del kit v5 (25 s, sin narración): compañero Cometa con globos de diálogo, «¡Comenta tu respuesta!», reacciones exageradas,
// fuente en pantalla y número de misión. La boca por vocales necesita voz real: ver episodios/_prueba de cualquier ep con v5: true.
const T = { fin: 25 };
const CORTES = [3.2, 9.4, 14.2, 20.2];
const cuadro = (t, E) => {
  const fondoS = t < 3.2 ? escenarioShow(t) : t < 9.4 ? parqueJuegos(t) : t < 14.2 ? escenarioShow(t) : t < 20.2 ? salonClases(t) : espacioProfundo(t, 'nebulosa');
  let L = '';
  L += gancho(t, 3.2, '¡TENGO', 'COMPAÑERO!') + estallido(t, 0, 540, 440, '#F2C14E', 12, 320);
  L += etiquetaMision(t, 3.4, 9.2, 'MISIÓN: ANIMALES', 17, '#6DB37A');
  // diálogo
  L += globoDialogo(t, 3.5, 6.2, '¿Es verdad que los gatos tienen 9 vidas?', 680, 720, 800, 1290, '#DDE8F4')
     + globoDialogo(t, 6.3, 9.2, '¡Mentira! Pero sí caen de pie.', 400, 790, 300, 1290);
  L += efectoReaccion(t, 6.3, 'sorpresa', 780, 980);
  // participación
  L += etiquetaGrande(t, 9.5, 14.1, '¿VERDAD O MENTIRA?', 300, 68, '#F2C14E') + comentaTuRespuesta(t, 10, 13.2, 640) + sello(t, 13.2, 14.1, '¡MENTIRA!', '#D9645A', 560) + estallido(t, 13.2, 540, 560, '#D9645A', 14, 360);
  // reacciones
  const R = [['sorpresa', 14.4], ['mente', 15.6], ['risa', 16.8], ['asco', 18], ['susto', 19.1]];
  R.forEach(([tipo, t0]) => L += efectoReaccion(t, t0, tipo, 540, 760, 1.15) + (t >= t0 && t < t0 + 1.15 ? big(tipo.toUpperCase(), 540, 360, 60, '#FBF4E6', 10) : ''));
  // fuente y cierre
  L += fuente(t, 20.4, 22.4, 'NASA (ejemplo)', 300) + cierreCorto(t, 22.4, T.fin, '¿QUÉ OTRA', 'MISIÓN?', 24.3);
  const gatos = companeroVivo(t, E) + gatoVivo(t, E);
  const esc = camaraViva(t, E.camara, fondoS + gatos);
  const tr = CORTES.map((c, i) => barrido(t, c, ['#9B7AD9', '#5FA8A0', '#F2C14E', '#E9914F'][i])).join('');
  return esc + L + tr + progreso(t);
};
window.EP = {
  v2: true, v3: true, v5: true, normalizar: false, claves: [],
  look: t => t < 9.4 ? 'explorer' : t < 14.2 ? 'detective' : t < 20.2 ? 'profesor' : 'astro',
  stage: [[0, ...POS.intro], [3.2, ...POS.intro], [3.6, 300, 1540, 1.3], [9.3, 300, 1540, 1.3], [9.6, 300, 1560, 1.05], [14.1, 300, 1560, 1.05], [14.4, ...POS.intro], [20.1, ...POS.intro], [20.5, ...POS.centro], [24.3, ...POS.centro], [24.9, 540, -420, 1.6]],
  sacudidas: [[19.1, .9]],
  reacciones: [],
  mood: [[0, 3.2, { eye: 'happy', mouthT: 'open', arms: 'wave', emoteT: 'sparkles' }], [3.2, 6.3, { eye: 'up', arms: 'chin' }], [6.3, 9.4, { eye: 'open', mouthT: 'open', arms: 'point' }],
    [9.4, 13.2, { eye: 'half', brow: 'skeptic', arms: 'chin', emoteT: 'question' }], [13.2, 14.4, REACCION.orgullo], [14.4, 15.6, REACCION.sorpresa], [15.6, 16.8, REACCION.mente], [16.8, 18, REACCION.risa],
    [18, 19.1, REACCION.asco], [19.1, 20.2, REACCION.susto], [20.2, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  companero: {
    stage: [[0, 1300, 1560, 1], [3.2, 1300, 1560, 1], [3.6, 800, 1550, 1.25], [9.3, 800, 1550, 1.25], [9.7, 800, 1580, .95], [14.1, 800, 1580, .95], [14.4, 1350, 1580, .95], [99, 1350, 1580, .95]],
    look: t => t < 9.4 ? 'explorer' : 'detective', mira: 'izq', habla: [[3.5, 6.1]], nombreDesde: 3.6, nombreHasta: 6.2,
    mood: [[0, 6.3, { eye: 'big', arms: 'shrug', emoteT: 'question' }], [6.3, 9.4, REACCION.sorpresa], [9.4, 13.2, { eye: 'up', arms: 'chin' }], [13.2, 99, REACCION.susto]],
  },
  flyOut: 24.3,
  camara: [[0, 1.08, 540, 1000], [3.2, 1, 540, 960], [25, 1, 540, 960]],
  sfx: [...sfxAuto({ barridos: CORTES, pops: [3.5, 6.3, 10, 20.4, 14.4, 15.6, 16.8, 18, 19.1], sellos: [13.2], boings: [24.3] }), ...ticsCuenta(10, 13.2), [13.25, 'error', .45]],
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },
};
window.portada = () => portadaBase(escenarioShow(2), 'MISIÓN: ANIMALES #17', '#6DB37A', '¿LOS GATOS', 'TIENEN', '9 VIDAS?', { look: 'explorer', eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'question' });
