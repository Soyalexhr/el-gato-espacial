// Kit v6 (ep19+): tiempos por palabra y por renglón, y episodios armados por configuración.
// Se carga solo con render_ep.mjs (después de kit_v5). Necesita subs.json y turnos.json (herramientas/alinear_turnos.py).
//   tPal('mentira', 2)  → segundo en que se dice la 2.ª «mentira» (busca frases de varias palabras; desde= limita la búsqueda)
//   tRen(i) / fRen(i)   → inicio / fin del renglón i del guion (0 = gancho)
//   episodioV6(C)       → arma window.EP y window.portada (ver campos abajo)
//   mitoV6(t, m)        → un mito de ¿Verdad o mentira? completo (tarjeta, pregunta, sello y explicación)
const _nrm6 = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]+/g, ' ').trim();
let _PAL6 = null;
function _palabras6() {
  if (_PAL6) return _PAL6; _PAL6 = [];
  for (const [a, b, txt] of (window.SUBS || [])) {
    const w = _nrm6(txt).split(' ').filter(Boolean), L = w.reduce((s, x) => s + x.length + 1, 0) || 1; let c = 0;
    for (const x of w) { _PAL6.push([x, a + (b - a) * c / L]); c += x.length + 1; }
  }
  return _PAL6;
}
function tPal(frase, n = 1, desde = 0) {
  const P = _palabras6(), q = _nrm6(frase).split(' '); let k = 0;
  for (let i = 0; i + q.length <= P.length; i++)
    if (P[i][1] >= desde - .01 && q.every((x, j) => P[i + j][0] === x) && ++k === n) return +P[i][1].toFixed(2);
  console.warn(`no encontré «${frase}» en subs.json`); return desde;
}
const tRen = i => ((window.TURNOS || [])[i] || [0, 0, 0])[1];
const fRen = i => ((window.TURNOS || [])[i] || [0, 0, 0])[2];

const COL_VEREDICTO = { '¡MENTIRA!': '#D9645A', '¡VERDAD!': '#6DB37A', '¡A MEDIAS!': '#F2C14E' };
// m = { n, a, resp, exp, b, l1, l2, veredicto, pregunta: t => svg (zona 580–1100), explica: t => svg (zona 380–1100), comenta: [a, b] }
function mitoV6(t, m) {
  const col = COL_VEREDICTO[m.veredicto] || '#D9645A', finPreg = (m.comenta ? m.comenta[0] : m.resp) - .1;
  let L = contador(t, m.a, m.b - .1, m.n, 3, 540, 220);
  L += tarjetaMito(t, m.a + .05, 999, m.resp - .1, m.n, m.l1, m.l2);
  if (m.pregunta) L += bloque(t, m.a + .4, finPreg, m.pregunta(t), 580, 1100);
  if (m.comenta) L += comentaTuRespuesta(t, m.comenta[0], m.comenta[1], 780);
  L += sello(t, m.resp, m.exp - .1, m.veredicto, col, 470) + estallido(t, m.resp, 540, 470, col, 14, 360);
  if (m.explica) L += bloque(t, m.exp + .1, m.b - .2, m.explica(t), 380, 1100);
  return L;
}

// C = { fin, gancho: [l1, l2], serie: { txt, col, n? }, look, fondoBase: t => svg,
//       tramos: [{ a, b, fondo?, look?, gato?: 'presentador'|'centro'|'esquina', mood?, dib?: t => svg }],
//       intro?: t => svg (presentación), reacciones, sacudidas, claves, fuente, tCierre, tMiau, cierre: [l1, l2],
//       pops, dings, sellos, sfx, destellos, encima?: t => svg, portada: { fondo, l1, l2, l3, gestos } }
function episodioV6(C) {
  const P = POS, TR = C.tramos, fin = C.fin, fg = C.finGancho ?? fRen(0);
  const tramo = t => TR.find(s => t >= s.a && t < s.b);
  const fondoDe = t => ((tramo(t) || {}).fondo || C.fondoBase)(t);
  const cortes = []; let prev = C.fondoBase;
  for (const s of TR) { const f = s.fondo || C.fondoBase; if (f !== prev) cortes.push(s.a); prev = f; }
  if (C.fondoBase !== prev) cortes.push(C.tCierre);
  const colores = ['#D9645A', '#5FA8A0', '#F2C14E', '#9B7AD9', '#E9914F', '#7FD4F5', '#B079C9'];
  const serieTxt = C.serie.n ? `${C.serie.txt} #${C.serie.n}` : C.serie.txt;
  const cuadro = (t, E) => {
    let L = gancho(t, fg, C.gancho[0], C.gancho[1]) + estallido(t, 0, 540, 440, '#F2C14E', 12, 300);
    const a0 = tRen(1), b0 = TR[0].a - .1;
    L += etiquetaSerie(t, a0, b0, serieTxt, C.serie.col);
    if (C.intro) L += C.intro(t);
    for (const s of TR) if (s.dib && t > s.a - .5 && t < s.b + .5) L += s.dib(t);
    L += cierreCorto(t, C.tCierre, fin, C.cierre[0], C.cierre[1], C.tMiau);
    if (C.fuente) L += fuente(t, C.tCierre + .2, C.tMiau - .1, C.fuente, 590);
    const esc = camaraViva(t, E.camara, fondoDe(t) + gatoVivo(t, E));
    const br = cortes.map((c, i) => barrido(t, c, colores[i % colores.length])).join('');
    const de = (C.destellos || []).map(d => destello(t, d)).join('');
    return esc + L + br + de + (C.encima ? C.encima(t) : '') + subtitulosKaraoke(t) + progreso(t);
  };
  const st = [[0, ...P.intro], [fg, ...P.intro], [fg + .4, ...P.centro]];
  for (const s of TR) { const p = P[s.gato || 'presentador']; st.push([s.a + .3, ...p], [Math.max(s.a + .35, s.b - .2), ...p]); }
  st.push([C.tCierre + .3, ...P.centro], [C.tMiau + .2, ...P.centro], [fin - .4, 540, -420, 1.6]);
  st.sort((x, y) => x[0] - y[0]);
  const moodDef = s => (s.gato === 'centro' ? { eye: 'happy', arms: 'up' } : { eye: 'open', arms: 'point' });
  const mood = [[0, tRen(1), { eye: 'big', mouthT: 'o', arms: 'up', emoteT: 'exclaim' }], [tRen(1), TR[0].a, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }],
    ...TR.map(s => [s.a, s.b, s.mood || moodDef(s)]), [C.tCierre, 999, { eye: 'happy', arms: 'up', emoteT: 'question' }]];
  window.EP = {
    v2: true, v3: true, v5: true, claves: C.claves || [],
    look: t => ((tramo(t) || {}).look || C.look),
    stage: st, reacciones: C.reacciones || [], sacudidas: C.sacudidas || [], mood, flyOut: C.tMiau + .2,
    camara: [[0, 1.08, 540, 1000], [fg, 1, 540, 960], [fin, 1, 540, 960]],
    sfx: [...sfxAuto({ barridos: cortes, pops: [tRen(1), ...TR.map(s => s.a + .3), ...(C.pops || [])], dings: C.dings || [], brillos: [0.05],
      sellos: C.sellos || [], boings: [C.tMiau] }), [C.tMiau + .2, 'whoosh', .45], ...(C.sfx || [])],
    draw(t) { return cuadro(t, this) + bucle(t, fin, cuadro(0, this)); },
  };
  const p = C.portada;
  window.portada = () => portadaBase(p.fondo, serieTxt, C.serie.col, p.l1, p.l2, p.l3, p.gestos);
}
