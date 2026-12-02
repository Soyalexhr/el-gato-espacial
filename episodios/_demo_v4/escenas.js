// DEMO del kit v4 (30 s, sin narración): 50 escenarios, 21 trajes, 13 vehículos, +160 objetos y efectos nuevos.
// Render: node ../../herramientas/render_ep.mjs --video --fps=60   (narracion.mp3 es silencio de 30 s; amp.json de prueba)
const T = { fin: 30 };
const CORTES = [3, 9, 11.6, 14, 16, 18, 22, 26, 28];
const MONTAJE = [['playa', playa, 'surfista'], ['volcan', volcan, 'bombero'], ['cuevaHielo', cuevaHielo, 'winter'], ['arrecife', arrecife, 'diver'], ['ciudadNoche', ciudadNoche, 'ninja'],
  ['salonClases', salonClases, 'profesor'], ['alveolos', alveolos, 'doctor'], ['redNeuronal', redNeuronal, 'scientist'], ['lunaSuperficie', lunaSuperficie, 'astro'], ['calleMexicana', calleMexicana, 'mariachi']];
const iMont = t => Math.min(9, Math.max(0, Math.floor((t - 3) / .6)));
const DESFILE = ['pirata', 'mago', 'caballero', 'superheroe', 'luchador', 'dino', 'robot', 'faraon', 'vaquero', 'rey'];
const SETS = [[platanoHD, fresaHD, sandiaRebanada, pinaHD, aguacateCorte, uvasHD, tacoHD, donaHD, panConcha], [martilloHD, llaveInglesa, taladroHD, brujulaHD, relojArena, engranesHD, lupaHD, focoLed, cohetePequeno],
  [perroHD, buhoHD, tiburonHD, pulpitoHD, ranaHD, abejaHD, corazonHD ? t => corazonHD(t, 80) : manoHD, cerebroHD ? t => cerebroHD(t) : manoHD, ojoHD ? t => ojoHD(t, .2, .4) : manoHD]];
const enVehiculos = t => t >= 9 && t < 18;
const cuadro = (t, E) => {
  let fondoS;
  if (t < 3) fondoS = rejillaFuturo(t); else if (t < 9) fondoS = MONTAJE[iMont(t)][1](t); else if (t < 11.6) fondoS = carretera(t); else if (t < 14) fondoS = sobreNubes(t);
  else if (t < 16) fondoS = espacioProfundo(t, 'galaxia'); else if (t < 18) fondoS = arrecife(t); else if (t < 22) fondoS = escenarioShow(t); else if (t < 26) fondoS = supermercado(t); else if (t < 28) fondoS = tormenta(t); else fondoS = espacioProfundo(t, 'nebulosa');
  let L = '', V = '';
  // 0–3 · gancho
  L += gancho(t, 3, '¡50 MUNDOS', 'NUEVOS!') + estallido(t, 0, 540, 440, '#F2C14E', 12, 320);
  // 3–9 · montaje de escenarios
  if (t >= 3 && t < 9) { const i = iMont(t), t0 = 3 + i * .6; L += etiquetaGrande(t, 3.05, 8.95, '50 ESCENARIOS', 300, 72, '#F2C14E') + big(MONTAJE[i][0], 540, 470, 64, '#FBF4E6', 12) + flashPantalla(t, t0, '#FBF4E6', .15, .25); }
  // 9–18 · vehículos (el gato va montado)
  if (t >= 9 && t < 11.6) V += viaje(t, [[9, -280, 1500, 1.05], [11.6, 1360, 1500, 1.05]], 'carrito', { look: 'piloto', eye: 'big', mouthT: 'open', arms: 'wave' });
  if (t >= 11.6 && t < 14) V += lineasVelocidad(t, 'h', 1.2) + viaje(t, [[11.6, -320, 900, 1.1], [14, 1400, 700, 1.1]], 'avioneta', { look: 'piloto', eye: 'happy', mouthT: 'open', arms: 'up' });
  if (t >= 14 && t < 16) V += viaje(t, [[14, -300, 1500, .9], [16, 1400, 500, 1.1]], 'cohete', { look: 'astro', eye: 'star', mouthT: 'open', arms: 'up' });
  if (t >= 16 && t < 18) V += burbujasSuben(t, .8) + viaje(t, [[16, 1400, 1150, 1.0], [18, -300, 1050, 1.0]], 'submarino', { look: 'diver', eye: 'big', mouthT: 'o', arms: 'wave' });
  L += etiquetaGrande(t, 9.1, 17.9, '13 VEHÍCULOS', 300, 76, '#F2C14E');
  // 18–22 · desfile de trajes
  L += tituloVivo(t, 18.15, 21.9, '21 TRAJES', 330, 120, '#F2C14E', 2) + confeti(t, 18.2, 3.2) + (t > 18 && t < 22 ? polvoMagico(t, 540, 900, 300) : '');
  // 22–26 · utilería
  if (t >= 22 && t < 26) { const k = Math.max(0, Math.min(2, Math.floor((t - 22.1) / 1.3))), set = SETS[k], t0 = 22.1 + k * 1.3;
    L += etiquetaGrande(t, 22.1, 25.9, '+160 OBJETOS', 300, 76, '#F2C14E') + bloque(t, 22.15, 25.85, set.map((f, j) => G(250 + (j % 3) * 290, 520 + Math.floor(j / 3) * 220, .55 * popVivo(t, t0 + j * .05, t0 + 1.3), `<g class="fitp">${f(t)}</g>`)).join(''), 380, 1160); }
  // 26–28 · efectos
  if (t >= 26 && t < 28) L += lluvia(t, 1.1) + etiquetaGrande(t, 26.1, 27.9, 'EFECTOS NUEVOS', 300, 72, '#F2C14E') + onomatopeya(t, 26.5, '¡BUM!', 760, 640, '#F29B3A', 1.3) + chispaElectrica(t, 160, 560, 520, 760) + ondaExpansiva(t, 26.5, 760, 640, '#F2C14E');
  // 28–30 · cierre
  L += cierreCorto(t, 28, T.fin, '¿QUÉ VIDEO', 'HACEMOS?', 29.1);
  const esc = camaraViva(t, E.camara, fondoS + (enVehiculos(t) ? V : gatoVivo(t, E)));
  const tr = barrido(t, 3, '#9B7AD9') + cortinaDiagonal(t, 9) + barrido(t, 11.6, '#7FD4F5') + irisCierre(t, 14) + barrido(t, 16, '#5FA8A0') + zoomGiro(t, 18) + persiana(t, 22) + barrido(t, 26, '#E9914F') + barrido(t, 28, '#F2C14E');
  return esc + L + tr + flashPantalla(t, 26.5) + subtitulosKaraoke(t) + progreso(t);
};
window.EP = {
  v2: true, v3: true, normalizar: false,
  claves: [],
  look: t => t < 3 ? 'astro' : t < 9 ? MONTAJE[iMont(t)][2] : t < 18 ? 'astro' : t < 22 ? DESFILE[Math.min(9, Math.floor((t - 18) / .4))] : t < 26 ? 'chef' : t < 28 ? 'superheroe' : 'astro',
  stage: [[0, ...POS.intro], [3, ...POS.intro], [3.4, ...POS.presentador], [8.9, ...POS.presentador], [18, ...POS.intro], [21.9, ...POS.intro], [22.3, ...POS.presentador], [25.9, ...POS.presentador], [26.3, ...POS.centro], [29.2, ...POS.centro], [29.8, 540, -420, 1.6]],
  reacciones: [],
  mood: [[0, 3, { eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' }], [3, 9, { eye: 'happy', mouthT: 'open', arms: 'point' }], [18, 22, { eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' }],
    [22, 26, { eye: 'happy', arms: 'point' }], [26, 28, { eye: 'big', mouthT: 'open', arms: 'hips', emoteT: 'exclaim' }], [28, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  flyOut: 29.2,
  camara: [[0, 1.08, 540, 1000], [3, 1, 540, 960], [30, 1, 540, 960]],
  sfx: [...sfxAuto({ barridos: CORTES, tics: Array.from({ length: 10 }, (_, i) => 3 + i * .6), pops: [22.15, 23.4, 24.7, 9.1], brillos: [0.05, 18.2], boings: [29.1] }), [26.5, 'sello', .6], [18.2, 'acierto', .5], [29.3, 'whoosh', .45]],
  draw(t) { return cuadro(t, this) + bucle(t, T.fin, cuadro(0, this)); },
};
window.portada = () => portadaBase(rejillaFuturo(2), 'KIT v4', '#9B7AD9', '¡50', 'MUNDOS', 'NUEVOS!', { look: 'astro', eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' });
