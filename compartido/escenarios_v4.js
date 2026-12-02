// Escenarios v4 (50 fondos nuevos, 1080x1920). Funciones puras del tiempo t. Requiere base.js, escenarios.js y utileria_hd.js.
// El suelo queda cerca de y≈1500–1560 para que el gato (POS.presentador / esquina) se pare encima.
// Catálogo: compartido/muestras/v4_escenarios_*.png  (node herramientas/catalogo_v4.mjs)
// NATURALEZA: bosquePinos, playa, arrecife, abismo, cueva, volcan, glaciar, cuevaHielo, montanas, sabana, dunas, tormenta,
//   arcoiris, campoFlores, granja, cascada, pantano, bosqueOtono, bosqueNoche, sobreNubes
// LUGARES: ciudadDia, ciudadNoche, salonClases, biblioteca, museo, hospital, gimnasio, estadio, supermercado, parqueJuegos,
//   taller, observatorio, carretera, calleMexicana, escenarioShow, prehistoria
// CUERPO: alveolos, estomagoDentro, redNeuronal, intestinoDentro, bocaDentro, huesoDentro, celulaDentro, arteriaTunel, vistaMicroscopio
// ESPACIO Y FUTURO: lunaSuperficie, estacionInterior, anillosSaturno, superficieSol, rejillaFuturo
// Lista para menús y catálogos: ESCENARIOS_V4 (al final del archivo).

// ---------- Piezas comunes ----------
const _o = (sw = 5) => `stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"`;
const _wrap = (v, L) => ((v % L) + L) % L;
function _nube(x, y, s = 1, col = '#FBF4E6', op = 1) {
  return G(x, y, s, `<path d="M-120,30 Q-130,-20 -80,-28 Q-70,-80 -10,-70 Q30,-110 80,-60 Q140,-60 130,0 Q150,30 110,40 L-100,40 Q-130,40 -120,30Z" fill="${col}" ${_o(5)}/>`
    + `<path d="M-70,-30 Q-50,-56 -20,-50" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="10" fill="none" stroke-linecap="round"/>`, 0, op);
}
function _nubesDeriva(t, lista, vel = 14, col = '#FBF4E6') { // lista: [x, y, escala, opacidad]
  return lista.map(([x, y, s, op = 1], i) => _nube(_wrap(x + t * vel * s, W + 400) - 200, y + Math.sin(t * .5 + i) * 6, s, col, op)).join('');
}
const _sol = (x, y, r, col = '#F7D774', halo = .5) => `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="url(#glow)" opacity="${halo}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" ${_o(5)}/>`;
const _lunaC = (x, y, r, col = '#F4EBCB') => `<circle cx="${x}" cy="${y}" r="${r * 2}" fill="url(#glow)" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" ${_o(5)}/>`
  + `<circle cx="${x - r * .3}" cy="${y - r * .2}" r="${r * .18}" fill="#E2D6AE"/><circle cx="${x + r * .35}" cy="${y + r * .3}" r="${r * .12}" fill="#E2D6AE"/><circle cx="${x + r * .1}" cy="${y - r * .45}" r="${r * .08}" fill="#E2D6AE"/>`;
function _ola(y, amp, col, t, vel = 1, frec = .012, ink = true, alto = H + 60) {
  let p = `M-40,${alto} L-40,${_f(y)}`;
  for (let x = -40; x <= W + 40; x += 24) p += ` L${x},${_f(y + amp * Math.sin(x * frec + t * vel) + amp * .4 * Math.sin(x * frec * 2.3 - t * vel * 1.3))}`;
  return `<path d="${p} L${W + 40},${alto}Z" fill="${col}" ${ink ? _o(5) : ''}/>`;
}
function _montana(x, base, w, h, col, nieve = '', sombra = '') {
  let s = `<path d="M${x - w / 2},${base} L${x},${base - h} L${x + w / 2},${base}Z" fill="${col}" ${_o(5)}/>`;
  if (sombra) s += `<path d="M${x},${base - h} L${x + w / 2},${base} L${x + w * .08},${base}Z" fill="${sombra}" opacity=".7"/>`;
  if (nieve) s += `<path d="M${x - w * .14},${base - h * .72} L${x},${base - h} L${x + w * .14},${base - h * .72} L${x + w * .06},${base - h * .66} L${x},${base - h * .74} L${x - w * .07},${base - h * .65}Z" fill="${nieve}" ${_o(4)}/>`;
  return s;
}
function _pino(x, y, s = 1, col = '#3F7A5A', nieve = false, t = 0) {
  const sw = Math.sin(t * 1.1 + x * .01) * 2; let p = `<rect x="-12" y="-40" width="24" height="60" fill="#6B4A32" ${_o(4)}/>`;
  [[-40, 120, 110], [-120, 95, 100], [-195, 70, 90]].forEach(([yy, w, h]) => { p += `<path d="M${-w},${yy} L0,${yy - h} L${w},${yy}Z" fill="${col}" ${_o(5)}/>`;
    if (nieve) p += `<path d="M${-w * .55},${yy - h * .45} L0,${yy - h} L${w * .55},${yy - h * .45} Q0,${yy - h * .35} ${-w * .55},${yy - h * .45}Z" fill="#EEF6FB"/>`; });
  return G(x, y, s, `<g transform="rotate(${sw.toFixed(2)} 0 0)">${p}</g>`);
}
function _palmera(x, y, s = 1, t = 0) {
  const sw = Math.sin(t * 1.3 + x) * 4; let p = `<path d="M-14,0 Q-30,-150 10,-300 L30,-296 Q-4,-150 14,0Z" fill="#B8865A" ${_o(5)}/>`;
  for (let i = 0; i < 6; i++) p += `<path d="M20,${-50 - i * 42} l22,-6" stroke="#8E6440" stroke-width="5"/>`;
  let h = ''; for (let i = 0; i < 6; i++) { const a = -160 + i * 30 + sw * (i % 2 ? 1 : -1);
    h += `<g transform="rotate(${a.toFixed(1)})"><path d="M0,0 Q90,-40 190,10 Q100,-10 0,8Z" fill="${i % 2 ? '#5E9E5B' : '#4E8A4A'}" ${_o(4)}/></g>`; }
  return G(x, y, s, p + `<g transform="translate(20,-300)">${h}<circle cx="-8" cy="14" r="16" fill="#7A5A3A" ${_o(4)}/><circle cx="16" cy="18" r="16" fill="#8E6440" ${_o(4)}/></g>`);
}
function _cactus(x, y, s = 1, col = '#5FA05A') {
  return G(x, y, s, `<path d="M-30,0 L-30,-220 Q-30,-260 0,-260 Q30,-260 30,-220 L30,0Z" fill="${col}" ${_o(5)}/>`
    + `<path d="M-30,-110 L-70,-110 Q-90,-110 -90,-130 L-90,-180 Q-90,-196 -76,-196 Q-62,-196 -62,-180 L-62,-138 L-30,-138Z" fill="${col}" ${_o(5)}/>`
    + `<path d="M30,-80 L70,-80 Q88,-80 88,-100 L88,-150 Q88,-166 74,-166 Q60,-166 60,-150 L60,-108 L30,-108Z" fill="${col}" ${_o(5)}/>`
    + `<path d="M-10,-240 L-10,-20 M10,-240 L10,-20" stroke="#4A8A48" stroke-width="5"/><circle cx="0" cy="-262" r="12" fill="#EE9AA6" ${_o(3)}/>`);
}
const _roca = (x, y, s = 1, col = '#8C8498', claro = '#A59DB0') => G(x, y, s, `<path d="M-90,0 L-70,-60 L-20,-90 L40,-80 L85,-30 L95,0Z" fill="${col}" ${_o(5)}/><path d="M-60,-55 L-20,-80 L30,-72" stroke="${claro}" stroke-width="8" fill="none" stroke-linecap="round"/>`);
function _flor(x, y, s = 1, col = '#EE9AA6', t = 0) {
  const sw = Math.sin(t * 2 + x * .05) * 6;
  let p = `<path d="M0,0 Q${sw / 2},-40 ${sw},-80" stroke="#4E8A4A" stroke-width="7" fill="none"/><path d="M0,-30 Q-26,-40 -30,-56 Q-8,-52 0,-36Z" fill="#6FAE6C" ${_o(3)}/>`;
  let pe = ''; for (let i = 0; i < 5; i++) pe += `<ellipse cx="0" cy="-20" rx="12" ry="20" fill="${col}" ${_o(3)} transform="rotate(${i * 72})"/>`;
  return G(x, y, s, p + `<g transform="translate(${sw},-90)">${pe}<circle r="11" fill="#F2C14E" ${_o(3)}/></g>`);
}
function _pasto(t, y0, y1, n, col = '#3F7A3C', seed = 8, alto = 30) {
  let g = ''; const r = rnd(seed); for (let i = 0; i < n; i++) { const x = r() * W, y = y0 + r() * (y1 - y0), h = alto * (.6 + r() * .6), b = Math.sin(t * 2 + x * .02) * 6;
    g += `M${x.toFixed(0)},${y.toFixed(0)} q${(b / 2).toFixed(1)},${(-h / 2).toFixed(1)} ${b.toFixed(1)},${(-h).toFixed(1)} `; }
  return `<path d="${g}" stroke="${col}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
}
function _caen(t, n, seed, vel, dibujo, y0 = -60, y1 = H + 60, deriva = 40) { // partículas que caen en bucle
  let s = ''; const r = rnd(seed); for (let i = 0; i < n; i++) { const x0 = r() * W, f = r(), v = vel * (.6 + r() * .8), L = y1 - y0;
    const y = y0 + _wrap(f * L + t * v, L), x = x0 + Math.sin(t * (.8 + r()) + i) * deriva; s += dibujo(x, y, r(), i); }
  return s;
}
function _suben(t, n, seed, vel, dibujo, y0 = H + 60, y1 = -60, deriva = 20) {
  let s = ''; const r = rnd(seed); for (let i = 0; i < n; i++) { const x0 = r() * W, f = r(), v = vel * (.6 + r() * .8), L = y0 - y1;
    const y = y0 - _wrap(f * L + t * v, L), x = x0 + Math.sin(t * (1 + r()) + i) * deriva; s += dibujo(x, y, r(), i); }
  return s;
}
const _burbuja = (x, y, r, op = .7) => `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(r)}" fill="#CFEAF3" fill-opacity=".18" stroke="#E6F4FA" stroke-width="3" opacity="${op}"/><path d="M${_f(x - r * .5)},${_f(y - r * .2)} q${_f(r * .15)},${_f(-r * .35)} ${_f(r * .45)},${_f(-r * .4)}" stroke="#FBF4E6" stroke-width="2.5" fill="none" opacity="${op}"/>`;
function _rayosLuz(t, x, y, n = 6, largo = 1600, col = '#FBF4E6', op = .12, abre = 50) {
  let s = ''; for (let i = 0; i < n; i++) { const a = (-abre / 2 + abre * i / (n - 1) + Math.sin(t * .4 + i) * 2) * Math.PI / 180 + Math.PI / 2, w = 40 + (i % 3) * 25;
    const x1 = x + Math.cos(a) * largo, y1 = y + Math.sin(a) * largo, nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
    s += `<path d="M${x},${y} L${_f(x1 + nx)},${_f(y1 + ny)} L${_f(x1 - nx)},${_f(y1 - ny)}Z" fill="${col}" opacity="${(op * (.6 + .4 * Math.sin(t * .8 + i * 2))).toFixed(3)}"/>`; }
  return s;
}
const _suelo = (y, col, borde = '') => `<rect x="-20" y="${y}" width="${W + 40}" height="${H - y + 40}" fill="${col}"/>` + (borde ? `<path d="M-20,${y} L${W + 20},${y}" stroke="${borde}" stroke-width="10"/>` : '') + `<path d="M-20,${y} L${W + 20},${y}" ${_o(5)}/>`;
const _luciernaga = (x, y, k, t, col = '#F7E27A') => `<circle cx="${_f(x)}" cy="${_f(y)}" r="16" fill="url(#glow)" opacity="${(.5 + .5 * Math.sin(t * 3 + k * 20)).toFixed(2)}"/><circle cx="${_f(x)}" cy="${_f(y)}" r="4" fill="${col}"/>`;

// ===================== NATURALEZA =====================
function bosquePinos(t) {
  let s = _bandas(['#B9DDE8', '#C6E3E4', '#D3E9E0', '#DDEDDA'], 0, 1300) + _sol(800, 330, 80, '#F7E2A0', .4);
  s += _montana(250, 1150, 700, 480, '#9DB8C6', '#EEF6FB', '#86A3B3') + _montana(780, 1150, 820, 620, '#8FAFC0', '#EEF6FB', '#7896A8');
  s += _nubesDeriva(t, [[120, 260, .8, .9], [620, 520, .6, .8]], 10);
  [[60, 1180, .7], [220, 1200, .8], [380, 1170, .65], [560, 1190, .75], [740, 1175, .7], [920, 1200, .8], [1060, 1185, .7]].forEach(([x, y, k], i) => s += _pino(x, y, k, '#6E9C7E', false, t + i));
  s += `<rect x="-20" y="1180" width="${W + 40}" height="80" fill="#E8F1EE" opacity=".55"/>`; // neblina
  s += _colina(1330, 60, '#5E8F5E', 2.4) + _suelo(1500, '#4E7E4E');
  [[90, 1420, 1.15], [330, 1400, 1.0], [1000, 1440, 1.25], [800, 1390, .9]].forEach(([x, y, k], i) => s += _pino(x, y, k, i % 2 ? '#3F7A5A' : '#356C4E', false, t + i * 2));
  s += _pasto(t, 1520, 1880, 50, '#3E6E3E', 21);
  return s + _caen(t, 8, 31, 60, (x, y, r) => `<path d="M${_f(x)},${_f(y)} l6,14" stroke="#6B4A32" stroke-width="4" stroke-linecap="round" opacity=".7"/>`);
}
function playa(t) {
  let s = _bandas(['#7FC3E6', '#93CDEA', '#A9D8EC', '#C3E3EE'], 0, 1080) + _sol(830, 300, 95, '#F9D96A', .6);
  s += _nubesDeriva(t, [[100, 220, .9], [540, 420, .6, .9], [900, 160, .5, .8]], 12);
  s += _ola(1080, 8, '#3F9FC8', t, .6, .01, true) + _ola(1150, 10, '#4FB0D4', t * 1.2, .8, .014, false);
  for (let i = 0; i < 4; i++) { const x = _wrap(150 + i * 300 - t * 20, W + 200) - 100; s += `<path d="M${_f(x)},${1120 + i * 25} q30,-10 60,0" stroke="#FBF4E6" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`; }
  s += G(260, 1060, .5, `<path d="M-60,0 L60,0 L40,24 L-40,24Z" fill="#D9645A" ${_o(4)}/><path d="M0,0 L0,-120 M0,-120 L60,-30 L0,-30Z" fill="#FBF4E6" ${_o(4)}/>`, Math.sin(t) * 3);
  const orilla = 1330 + Math.sin(t * 1.2) * 18;
  s += `<path d="M-40,${H + 40} L-40,1300 Q300,1270 600,1310 T1120,1290 L1120,${H + 40}Z" fill="#F2D9A6" ${_o(5)}/>`;
  s += `<path d="M-40,${_f(orilla)} Q300,${_f(orilla - 30)} 600,${_f(orilla + 10)} T1120,${_f(orilla - 20)}" stroke="#FBF4E6" stroke-width="14" fill="none" opacity=".8" stroke-linecap="round"/>`;
  s += _palmera(980, 1560, 1.2, t) + _palmera(110, 1480, .9, t + 2);
  s += G(720, 1650, .9, `<path d="M-30,0 Q-30,-40 0,-40 Q30,-40 30,0Z" fill="#EE9AA6" ${_o(4)}/><path d="M-16,-34 L-8,0 M0,-40 L0,0 M16,-34 L8,0" stroke="${INK}" stroke-width="3"/>`); // concha
  s += G(420, 1720, .8, `<path d="M0,-30 L8,-8 L32,-8 L12,6 L20,30 L0,16 L-20,30 L-12,6 L-32,-8 L-8,-8Z" fill="#F29B6A" ${_o(4)}/>`, 12); // estrella de mar
  return s;
}
function arrecife(t) {
  let s = _bandas(['#3FA9C9', '#3698BC', '#2E86AD', '#26739B', '#1F6189'], 0, H) + _rayosLuz(t, 600, -80, 7, 1700, '#E6F7FB', .1, 60);
  const pez = (x, y, s, col, dir) => G(x, y, s, `<g transform="scale(${dir},1)"><path d="M-50,0 Q-10,-38 40,0 Q-10,38 -50,0Z" fill="${col}" ${_o(4)}/><path d="M-48,0 L-80,-24 L-76,0 L-80,24Z" fill="${col}" ${_o(4)}/><circle cx="20" cy="-6" r="6" fill="${INK}"/><path d="M-10,-24 L-10,24" stroke="#FBF4E6" stroke-width="6" opacity=".6"/></g>`);
  [[0, 520, .9, '#F2C14E', 1, 60], [1, 760, .7, '#F29B6A', -1, 45], [2, 960, 1, '#EE9AA6', 1, 70], [3, 380, .6, '#9EC9F0', -1, 40], [4, 1100, .8, '#F2C14E', -1, 55]].forEach(([i, y, k, c, d, v]) => {
    const x = d > 0 ? _wrap(i * 260 + t * v, W + 300) - 150 : W + 150 - _wrap(i * 260 + t * v, W + 300); s += pez(x, y + Math.sin(t * 2 + i) * 14, k, c, d); });
  s += `<path d="M-40,${H + 40} L-40,1450 Q200,1400 450,1440 T1120,1420 L1120,${H + 40}Z" fill="#E7CF9A" ${_o(5)}/>`;
  const coral = (x, y, k, col) => { let p = ''; [[0, -160, 0], [-50, -110, -30], [50, -120, 30], [-80, -60, -50], [70, -70, 45]].forEach(([dx, dy, a]) => p += `<path d="M0,0 Q${dx / 2},${dy / 2} ${dx},${dy}" stroke="${INK}" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M0,0 Q${dx / 2},${dy / 2} ${dx},${dy}" stroke="${col}" stroke-width="20" stroke-linecap="round" fill="none"/>`); return G(x, y, k, p); };
  s += coral(140, 1470, 1.2, '#EE7A8E') + coral(360, 1500, .8, '#F29B6A') + coral(860, 1460, 1.3, '#B079C9') + coral(1010, 1520, .7, '#EE7A8E');
  const alga = (x, y, h, col, i) => { let p = `M${x},${y}`; for (let k = 1; k <= 8; k++) p += ` L${_f(x + Math.sin(t * 1.5 + k * .7 + i) * 14 * k / 8)},${y - h * k / 8}`; return `<path d="${p}" stroke="${INK}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${p}" stroke="${col}" stroke-width="13" fill="none" stroke-linecap="round"/>`; };
  [[560, 1480, 260], [620, 1490, 200], [700, 1470, 300], [250, 1520, 180]].forEach(([x, y, h], i) => s += alga(x, y, h, i % 2 ? '#5FA05A' : '#6FAE6C', i));
  s += G(470, 1610, 1, `<ellipse rx="60" ry="34" fill="#D9C08A" ${_o(4)}/><path d="M-40,-10 Q0,-40 40,-10" stroke="#B89A62" stroke-width="5" fill="none"/>`);
  return s + _suben(t, 18, 77, 90, (x, y, r) => _burbuja(x, y, 6 + r * 14, .6));
}
function abismo(t) {
  let s = _bandas(['#10233F', '#0D1E38', '#0B1932', '#09152B', '#07112A'], 0, H);
  s += _caen(t, 40, 91, 12, (x, y, r) => `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(1.5 + r * 2)}" fill="#CFEAF3" opacity="${_f(.2 + r * .4)}"/>`, -60, H + 60, 15); // nieve marina
  const medusa = (x, y, k, col, i) => { let p = `<path d="M-60,0 Q-60,-70 0,-70 Q60,-70 60,0 Q30,-10 0,0 Q-30,-10 -60,0Z" fill="${col}" fill-opacity=".55" stroke="${col}" stroke-width="4"/>`;
    for (let j = 0; j < 5; j++) { const xx = -40 + j * 20; let d = `M${xx},0`; for (let q = 1; q <= 6; q++) d += ` L${_f(xx + Math.sin(t * 2 + q + j + i) * 8)},${q * 26}`; p += `<path d="${d}" stroke="${col}" stroke-width="4" fill="none" opacity=".7"/>`; }
    return G(x, y + Math.sin(t * .9 + i) * 30, k, `<circle r="140" fill="url(#glow)" opacity=".18"/>` + p); };
  s += medusa(250, 600, 1, '#9EE6F2', 0) + medusa(820, 900, .7, '#E6A6F2', 1) + medusa(600, 380, .5, '#9EF2C4', 2);
  // pez linterna (rape abisal)
  const lx = 700 + Math.sin(t * .4) * 60, ly = 1260 + Math.sin(t * .7) * 30;
  s += G(lx, ly, 1.1, `<path d="M-30,-60 Q-10,-150 60,-150" stroke="#5E6E8A" stroke-width="6" fill="none"/><circle cx="60" cy="-150" r="70" fill="url(#glow)" opacity=".8"/><circle cx="60" cy="-150" r="13" fill="#F7E27A" ${_o(3)}/>`
    + `<path d="M-120,0 Q-110,-90 0,-80 Q110,-70 120,0 Q110,80 0,80 Q-110,90 -120,0Z" fill="#3E4A66" ${_o(5)}/><path d="M-120,0 L-180,-50 L-170,0 L-180,50Z" fill="#3E4A66" ${_o(5)}/>`
    + `<path d="M40,20 L110,20 L104,50 Q60,70 40,50Z" fill="#1E2242" ${_o(4)}/><path d="M50,20 l6,14 l6,-14 l6,14 l6,-14 l6,14 l6,-14 M54,50 l6,-12 l6,12 l6,-12 l6,12" stroke="#EEF2F6" stroke-width="3" fill="none"/>`
    + `<circle cx="50" cy="-20" r="14" fill="#F7E27A" ${_o(3)}/><circle cx="54" cy="-20" r="6" fill="${INK}"/>`);
  s += `<path d="M-40,${H + 40} L-40,1620 Q250,1570 520,1610 T1120,1590 L1120,${H + 40}Z" fill="#1B2A44" ${_o(5)}/>`;
  s += _suben(t, 6, 13, 40, (x, y, r) => _burbuja(x, y, 4 + r * 8, .4));
  return s;
}
function cueva(t) {
  let s = _bandas(['#3A3046', '#41364F', '#493C58', '#4F4260'], 0, H);
  // boca de luz al fondo
  s += `<ellipse cx="540" cy="900" rx="260" ry="330" fill="#7E6F93" opacity=".55"/><ellipse cx="540" cy="900" rx="180" ry="250" fill="#A596B8" opacity=".5"/>` + _rayosLuz(t, 540, 650, 5, 1100, '#FBF4E6', .08, 30);
  let tech = `M-40,-40 L-40,260`; for (let x = 0; x <= W + 40; x += 90) { const h = 180 + ((x * 37) % 200); tech += ` L${x - 30},${200 + (x % 3) * 30} L${x},${h + 120} L${x + 30},${210 + (x % 2) * 30}`; }
  s += `<path d="${tech} L${W + 40},-40Z" fill="#2E2638" ${_o(5)}/>`;
  s += `<path d="M-40,0 L180,0 Q120,600 160,1500 L-40,1500Z" fill="#2E2638" ${_o(5)}/><path d="M1120,0 L900,0 Q960,700 920,1500 L1120,1500Z" fill="#2E2638" ${_o(5)}/>`;
  const gota = _wrap(t * 1.4, 3); if (gota < 1) s += `<ellipse cx="610" cy="${_f(330 + gota * 1100)}" rx="6" ry="10" fill="#9EC9F0"/>`;
  s += _suelo(1500, '#3A3046');
  const cristal = (x, y, k, col, i) => G(x, y, k, `<circle cy="-60" r="120" fill="url(#glow)" opacity="${(.25 + .15 * Math.sin(t * 2 + i)).toFixed(2)}"/>`
    + `<path d="M-30,0 L-40,-90 L-10,-150 L10,-90 L0,0Z" fill="${col}" ${_o(4)}/><path d="M0,0 L20,-120 L45,-170 L60,-100 L40,0Z" fill="${col}" ${_o(4)}/><path d="M-60,0 L-70,-50 L-50,-80 L-35,-40 L-35,0Z" fill="${col}" ${_o(4)}/>`
    + `<path d="M-22,-110 L-14,-140 M30,-130 L42,-160" stroke="#FBF4E6" stroke-width="5" stroke-linecap="round" opacity=".7"/>`);
  s += cristal(120, 1520, 1.1, '#9B7AD9', 0) + cristal(1000, 1530, 1.3, '#7FD4F5', 1) + cristal(780, 1510, .6, '#B079C9', 2);
  s += _roca(380, 1520, 1.2, '#5A4C6A', '#6E5F80') + _roca(640, 1700, .9, '#5A4C6A', '#6E5F80');
  return s;
}
function volcan(t) {
  let s = _bandas(['#5A2E3E', '#7A3A40', '#9A4A42', '#C0644A', '#D98A5A'], 0, 1320);
  s += _suben(t, 10, 5, 50, (x, y, r) => `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(30 + r * 50)}" fill="#6E5A64" opacity="${_f(.15 + r * .2)}"/>`, 900, 0, 60); // ceniza
  // humo del cráter
  for (let i = 0; i < 6; i++) { const k = _wrap(t * .25 + i / 6, 1); s += `<circle cx="${_f(540 + Math.sin(i * 2 + t) * 40 + k * 120 * (i % 2 ? 1 : -1))}" cy="${_f(640 - k * 600)}" r="${_f(60 + k * 160)}" fill="#7E6F7A" ${_o(4)} opacity="${_f(.9 - k * .8)}"/>`; }
  s += `<path d="M120,1300 L440,660 Q540,620 640,660 L960,1300Z" fill="#5E4A52" ${_o(6)}/><path d="M540,650 L640,660 L960,1300 L700,1300Z" fill="#4A3A42"/>`;
  s += `<ellipse cx="540" cy="660" rx="100" ry="22" fill="#F2843A" ${_o(5)}/>`;
  // ríos de lava que brillan
  const lava = (d, w) => `<path d="${d}" stroke="${INK}" stroke-width="${w + 10}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#F2843A" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#F9D96A" stroke-width="${w * .35}" fill="none" stroke-linecap="round" stroke-dasharray="40 60" stroke-dashoffset="${_f(-t * 60)}"/>`;
  s += lava('M500,670 Q470,800 420,900 Q380,1000 330,1150', 26) + lava('M590,670 Q620,820 680,950 Q720,1060 760,1200', 22);
  // bombas de lava
  for (let i = 0; i < 5; i++) { const k = _wrap(t * .6 + i * .21, 1), vx = (i - 2) * 160, x = 540 + vx * k, y = 650 - 900 * k + 1100 * k * k; if (k < .95) s += `<circle cx="${_f(x)}" cy="${_f(y)}" r="14" fill="#F2843A" ${_o(4)}/>`; }
  s += _suelo(1300, '#4A3A42') + _colina(1480, 50, '#3A2E36', 5.1) + _roca(180, 1560, 1, '#5E4A52', '#7A6470') + _roca(900, 1600, 1.4, '#5E4A52', '#7A6470');
  return s + `<rect width="${W}" height="${H}" fill="#F2843A" opacity="${(.04 + .03 * Math.sin(t * 3)).toFixed(3)}"/>`;
}
function glaciar(t) {
  let s = _bandas(['#BFE1F0', '#CDE7F2', '#DAEEF4', '#E6F3F6'], 0, 1300) + _sol(250, 300, 70, '#FBF0C2', .5);
  s += _nubesDeriva(t, [[400, 250, .8, .9], [900, 450, .5, .8]], 8);
  const iceberg = (x, y, k, i) => G(x, y + Math.sin(t * .8 + i) * 6, k, `<path d="M-200,0 L-160,-120 L-90,-180 L-40,-320 L30,-220 L90,-260 L170,-100 L210,0Z" fill="#EEF6FB" ${_o(5)}/>`
    + `<path d="M-40,-320 L-10,-200 L30,-220 M90,-260 L60,-120 L170,-100" stroke="#B8D8EA" stroke-width="8" fill="none"/><path d="M-10,-200 L60,-120 L210,0 L-10,0Z" fill="#CFE6F3"/>`
    + `<path d="M-200,0 L210,0 L150,140 L-140,160Z" fill="#9FD0E6" opacity=".55"/>`);
  s += iceberg(260, 1120, .9, 0) + iceberg(840, 1080, .6, 1);
  s += _ola(1120, 6, '#5FA8C8', t, .5, .01, true) + _ola(1250, 8, '#4F96BA', t * 1.1, .7, .013, false);
  s += `<path d="M-40,${H + 40} L-40,1450 L200,1420 L400,1460 L700,1430 L1120,1460 L1120,${H + 40}Z" fill="#EEF6FB" ${_o(5)}/><path d="M100,1500 L260,1540 M600,1520 L780,1490 M840,1600 L1000,1580" stroke="#B8D8EA" stroke-width="6"/>`;
  s += G(880, 1500, .9, `<ellipse cx="0" cy="-40" rx="38" ry="54" fill="#3E4A66" ${_o(4)}/><ellipse cx="0" cy="-30" rx="24" ry="40" fill="#F4F1EA"/><circle cx="0" cy="-100" r="28" fill="#3E4A66" ${_o(4)}/><circle cx="-9" cy="-104" r="5" fill="#FBF4E6"/><circle cx="9" cy="-104" r="5" fill="#FBF4E6"/><path d="M-8,-90 L8,-90 L0,-80Z" fill="#F2C14E" ${_o(2)}/><path d="M-20,12 L-6,12 M6,12 L20,12" stroke="#F2C14E" stroke-width="8" stroke-linecap="round"/>`, Math.sin(t * 3) * 3); // pingüino
  return s + _caen(t, 25, 44, 50, (x, y, r) => `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(2 + r * 4)}" fill="#FBF4E6" opacity=".8"/>`);
}
function cuevaHielo(t) {
  let s = _bandas(['#5E9EC8', '#6FAED2', '#82BDDA', '#97CBE2'], 0, H);
  s += `<ellipse cx="540" cy="820" rx="300" ry="380" fill="#CFEAF8" opacity=".6"/><ellipse cx="540" cy="820" rx="190" ry="260" fill="#EEF8FC" opacity=".6"/>` + _rayosLuz(t, 540, 520, 5, 1200, '#FFFFFF', .1, 34);
  let arco = 'M-40,-40 L-40,1500 L60,1500 Q20,700 200,330 Q540,40 880,330 Q1060,700 1020,1500 L1120,1500 L1120,-40Z';
  s += `<path d="${arco}" fill="#4A88B8" ${_o(6)}/>`;
  for (const [x, y, a] of [[120, 500, 20], [960, 620, -20], [200, 1100, 10], [880, 1200, -8]]) s += `<path d="M${x - 60},${y} Q${x},${y - 140} ${x + 60},${y}" stroke="#7FB8DE" stroke-width="18" fill="none" opacity=".7" transform="rotate(${a} ${x} ${y})"/>`;
  // carámbanos
  for (let i = 0; i < 9; i++) { const x = 230 + i * 75, l = 60 + ((i * 53) % 90), y0 = 170 + Math.abs(i - 4) * 38; s += `<path d="M${x - 16},${y0} L${x},${y0 + l} L${x + 16},${y0}Z" fill="#DDF0FA" ${_o(4)}/>`; }
  s += _suelo(1500, '#CFE6F3') + `<path d="M80,1560 L300,1600 L520,1570 M640,1640 L900,1610" stroke="#9FC9E3" stroke-width="7" fill="none"/>`;
  s += G(170, 1520, 1, `<path d="M-50,0 L-30,-140 L0,-200 L30,-120 L50,0Z" fill="#BFE3F6" ${_o(5)}/><path d="M-10,-170 L5,-90" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".7"/>`);
  s += G(940, 1520, 1.2, `<path d="M-40,0 L-24,-120 L4,-170 L30,-110 L44,0Z" fill="#BFE3F6" ${_o(5)}/>`);
  return s + _caen(t, 14, 61, 30, (x, y, r) => `<g transform="translate(${_f(x)},${_f(y)}) rotate(${_f(t * 40 * (r - .5))})">${flake(5 + r * 6, '#FFFFFF')}</g>`);
}
function montanas(t) {
  let s = _bandas(['#8FC3E6', '#A3CEEA', '#B8D9EE', '#CDE4F0'], 0, 1300) + _sol(860, 260, 70, '#F9E3A0', .4);
  s += _montana(180, 1250, 640, 760, '#8E9BB8', '#F4F7FB', '#7A87A6') + _montana(560, 1250, 900, 1000, '#7F8CAE', '#F4F7FB', '#6B789A') + _montana(980, 1250, 600, 640, '#8E9BB8', '#F4F7FB', '#7A87A6');
  s += _nubesDeriva(t, [[200, 760, 1.1, .95], [700, 900, .9, .9], [-100, 1000, 1, .9]], 16);
  s += G(560, 250, .6, `<path d="M0,0 L0,-90 M0,-90 L60,-70 L0,-50" fill="#D9645A" ${_o(4)}/>`); // bandera en la cima
  s += _colina(1350, 80, '#7FAE6C', 1.7) + _colina(1460, 60, '#6A9C5A', 3.3) + _suelo(1540, '#5E8F50');
  s += _pino(80, 1500, .8, '#3F7A5A', false, t) + _pino(1010, 1520, .9, '#3F7A5A', false, t + 1) + _pasto(t, 1550, 1880, 40, '#4A7A40', 12);
  const ave = (x, y, k) => `<path d="M${_f(x - 20 * k)},${_f(y)} q${_f(10 * k)},${_f(-12 * k)} ${_f(20 * k)},0 q${_f(10 * k)},${_f(-12 * k)} ${_f(20 * k)},0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 3; i++) s += ave(_wrap(200 + i * 70 + t * 40, W + 200) - 100, 500 + i * 30 + Math.sin(t * 3 + i) * 6, 1 + Math.sin(t * 6 + i) * .1);
  return s;
}
function sabana(t) {
  let s = _bandas(['#F2B26A', '#F4C27A', '#F6D08C', '#F8DC9E'], 0, 1250) + _sol(540, 900, 230, '#F7A64A', .6);
  s += `<path d="M-40,1050 L1120,1050" stroke="#D98A5A" stroke-width="3"/>` + _colina(1100, 50, '#D9A660', 4, t, false);
  const acacia = (x, y, k) => G(x, y, k, `<path d="M-10,0 L-6,-160 Q-40,-200 -90,-210 M-6,-160 Q30,-200 80,-220 M-6,-120 L-8,-140" stroke="${INK}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-10,0 L-6,-160 Q-40,-200 -90,-210 M-6,-160 Q30,-200 80,-220" stroke="#6B4A32" stroke-width="12" fill="none" stroke-linecap="round"/>`
    + `<path d="M-200,-220 Q-160,-290 -40,-280 Q40,-310 140,-280 Q230,-270 200,-220 Q0,-200 -200,-220Z" fill="#6E8A3A" ${_o(5)}/>`);
  s += acacia(780, 1180, 1.3) + acacia(200, 1130, .7);
  // jirafa en silueta y manada a lo lejos
  s += G(940, 1120, .6, `<path d="M-60,0 L-50,-90 L40,-90 L50,0 M40,-90 L80,-260 L110,-270 L100,-250 L70,-90" fill="none" stroke="#5A3E2A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`);
  for (let i = 0; i < 5; i++) { const x = _wrap(100 + i * 60 - t * 8, W + 200) - 100; s += `<ellipse cx="${_f(x)}" cy="1095" rx="22" ry="12" fill="#5A3E2A"/><path d="M${_f(x - 14)},1100 l0,16 M${_f(x + 14)},1100 l0,16" stroke="#5A3E2A" stroke-width="5"/>`; }
  s += _suelo(1300, '#D9A660') + _pasto(t, 1300, 1900, 90, '#B8863A', 5, 45) + _roca(150, 1560, .9, '#B08A62', '#C9A57A');
  return s;
}
function dunas(t) {
  let s = _bandas(['#F4D6A0', '#F6DFAE', '#F8E8BE', '#FAF0CE'], 0, 1500) + _sol(820, 330, 110, '#FBE38A', .8);
  // ondas de calor
  for (let i = 0; i < 4; i++) { let d = `M-20,${980 + i * 40}`; for (let x = 0; x <= W + 40; x += 30) d += ` L${x},${_f(980 + i * 40 + Math.sin(x * .03 + t * 3 + i) * 5)}`; s += `<path d="${d}" stroke="#FBF4E6" stroke-width="4" fill="none" opacity=".35"/>`; }
  const duna = (y, amp, col, sh, seed) => { let p = `M-40,${H + 40} L-40,${y}`; for (let x = -40; x <= W + 40; x += 30) p += ` L${x},${_f(y - amp * Math.sin(x * .004 + seed))}`; return `<path d="${p} L${W + 40},${H + 40}Z" fill="${col}" ${_o(5)}/><path d="${p.replace(/^M-40,\d+ L/, 'M')}" stroke="${sh}" stroke-width="16" fill="none" opacity=".5" transform="translate(0,14)"/>`; };
  s += duna(1150, 90, '#E8B878', '#D9A060', 1) + duna(1300, 110, '#E2A866', '#C98E50', 3.2) + duna(1500, 70, '#DB9E5A', '#C08548', 5);
  s += _cactus(160, 1560, 1, '#6FAE6C') + _cactus(900, 1300, .55, '#7FBE7C');
  s += G(_wrap(t * 30, W + 300) - 150, 1640, .8, `<circle r="40" fill="none" stroke="#B08A62" stroke-width="6" stroke-dasharray="20 12"/><circle r="22" fill="none" stroke="#B08A62" stroke-width="5"/>`, t * 200); // planta rodadora
  s += G(700, 1700, .6, `<path d="M-60,0 Q-50,-30 -10,-34 L40,-34 Q70,-30 80,-10 L100,-6 L80,0Z" fill="#B8C56A" ${_o(4)}/><circle cx="50" cy="-24" r="4" fill="${INK}"/><path d="M-60,0 Q-110,10 -130,-10" stroke="${INK}" stroke-width="8" fill="none"/>`); // lagartija
  return s;
}
function tormenta(t) {
  const rayo = _wrap(t, 4.2) < .18; // relámpago cada ~4 s
  let s = _bandas(rayo ? ['#7E7BA6', '#8A88B0', '#9896BB', '#A6A4C4'] : ['#2E3350', '#363C5A', '#3F4664', '#48506E'], 0, H);
  s += _nubesDeriva(t, [[0, 160, 1.6], [500, 120, 1.8], [900, 260, 1.4], [250, 380, 1.3], [750, 460, 1.2]], 18, '#5A5F80');
  if (rayo) s += `<path d="M640,420 L580,640 L650,650 L560,900 L700,620 L630,610 L690,420Z" fill="#F7E27A" ${_o(5)}/><rect width="${W}" height="${H}" fill="#FBF4E6" opacity=".18"/>`;
  s += _colina(1300, 80, '#3A4A44', 2.2) + _suelo(1480, '#2E3E38');
  s += _arbol(160, 1480, 1.1, '#3F5E4A', t * 3) + _arbol(950, 1500, .9, '#3F5E4A', t * 3 + 1);
  // charcos con gotas
  s += `<ellipse cx="600" cy="1640" rx="200" ry="34" fill="#5A6E86" ${_o(4)}/>`;
  for (let i = 0; i < 3; i++) { const k = _wrap(t * 1.5 + i / 3, 1); s += `<ellipse cx="${560 + i * 50}" cy="1640" rx="${_f(10 + k * 40)}" ry="${_f(3 + k * 8)}" fill="none" stroke="#CFE0F0" stroke-width="3" opacity="${_f(1 - k)}"/>`; }
  return s + _caen(t, 90, 17, 1400, (x, y) => `<path d="M${_f(x)},${_f(y)} l-10,40" stroke="#B8C8E0" stroke-width="3" opacity=".6"/>`, -60, H + 60, 0);
}
function arcoiris(t) {
  let s = _bandas(['#A9D8EC', '#B8DFEE', '#C8E6EF', '#D8EDEF'], 0, 1300) + _sol(880, 280, 70, '#F9D96A', .5);
  const cols = ['#D9645A', '#F29B6A', '#F2C14E', '#7CC26A', '#5E9ED6', '#9B7AD9'];
  cols.forEach((c, i) => { const r = 620 - i * 34; s += `<path d="M${540 - r},1250 A${r},${r} 0 0 1 ${540 + r},1250" stroke="${c}" stroke-width="36" fill="none" opacity=".85"/>`; });
  s += `<path d="M${540 - 638},1250 A638,638 0 0 1 ${540 + 638},1250 M${540 - 432},1250 A432,432 0 0 1 ${540 + 432},1250" stroke="${INK}" stroke-width="5" fill="none"/>`;
  s += _nubesDeriva(t, [[60, 1150, 1.2], [880, 1170, 1.1], [400, 330, .6, .9]], 6);
  s += _colina(1350, 70, '#8CC08A', 1.1) + _colina(1480, 50, '#6FAE6C', 2.7) + _suelo(1560, '#5E9E5B');
  for (let i = 0; i < 8; i++) s += _flor(90 + i * 130, 1620 + (i % 3) * 60, .8, ['#EE9AA6', '#F2C14E', '#9B7AD9', '#FBF4E6'][i % 4], t + i);
  return s + _caen(t, 10, 23, 300, (x, y) => `<ellipse cx="${_f(x)}" cy="${_f(y)}" rx="4" ry="9" fill="#9EC9F0" opacity=".5"/>`, -60, 1000, 0);
}
function campoFlores(t) {
  let s = _bandas(['#BFE2F0', '#CDE8EF', '#DAEDEC', '#E6F1E6'], 0, 1200) + _sol(200, 280, 80, '#F9D96A', .5) + _nubesDeriva(t, [[500, 300, .8], [900, 520, .6, .9]], 10);
  s += _colina(1150, 90, '#A6D08E', 1.5, t, false) + _colina(1260, 70, '#8CC08A', 3) + _suelo(1360, '#7DB66E');
  const r = rnd(9); for (let i = 0; i < 26; i++) { const y = 1380 + r() * 520, k = .5 + (y - 1380) / 520 * .6; s += _flor(r() * W, y, k, ['#EE9AA6', '#F2C14E', '#9B7AD9', '#F29B6A', '#FBF4E6'][i % 5], t + i); }
  const mariposa = (x, y, k, col) => G(x, y, k, `<g transform="scale(${(.4 + .6 * Math.abs(Math.sin(t * 9 + x))).toFixed(2)},1)"><path d="M0,0 Q-50,-50 -40,-10 Q-50,30 0,6 Q50,30 40,-10 Q50,-50 0,0Z" fill="${col}" ${_o(4)}/></g><path d="M0,-12 L0,14" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`);
  s += mariposa(300 + Math.sin(t * .7) * 200, 900 + Math.sin(t * 1.3) * 80, .9, '#F29B6A') + mariposa(800 + Math.cos(t * .5) * 150, 1100 + Math.sin(t * 1.1) * 60, .7, '#9B7AD9');
  const abeja = (x, y) => G(x, y, .8, `<ellipse rx="26" ry="20" fill="#F2C14E" ${_o(4)}/><path d="M-8,-18 L-8,18 M8,-18 L8,18" stroke="${INK}" stroke-width="6"/><ellipse cx="-4" cy="-26" rx="14" ry="10" fill="#E6F4FA" ${_o(3)} opacity=".9"/><ellipse cx="10" cy="-24" rx="12" ry="9" fill="#E6F4FA" ${_o(3)} opacity=".9"/>`);
  s += abeja(_wrap(t * 90, W + 200) - 100, 1250 + Math.sin(t * 4) * 30);
  return s;
}
function granja(t) {
  let s = _bandas(['#A9D8EC', '#B8DFEE', '#C8E6EF', '#D8EDEF'], 0, 1200) + _sol(860, 300, 85, '#F9D96A', .5) + _nubesDeriva(t, [[200, 280, .9], [700, 480, .6]], 10);
  s += _colina(1150, 60, '#B8D88A', 2, t, false);
  for (let i = 0; i < 6; i++) s += `<path d="M-40,${1170 + i * 22} L1120,${1150 + i * 26}" stroke="#A6C878" stroke-width="10" opacity=".8"/>`;
  // granero
  s += G(330, 1360, 1, `<path d="M-200,0 L-200,-260 L0,-400 L200,-260 L200,0Z" fill="#C9534A" ${_o(6)}/><path d="M-220,-250 L0,-410 L220,-250" stroke="#FBF4E6" stroke-width="18" fill="none" stroke-linejoin="round"/><path d="M-220,-250 L0,-410 L220,-250" ${_o(5)} fill="none"/>`
    + `<rect x="-80" y="-170" width="160" height="170" fill="#A93D37" ${_o(5)}/><path d="M-80,-170 L80,0 M80,-170 L-80,0" stroke="#FBF4E6" stroke-width="10"/><rect x="-40" y="-310" width="80" height="70" fill="#F2D9A6" ${_o(4)}/>`);
  s += G(800, 1330, 1, `<rect x="-60" y="-320" width="120" height="320" fill="#B9B4C8" ${_o(5)}/><path d="M-60,-320 Q0,-400 60,-320" fill="#8F89A3" ${_o(5)}/><path d="M-60,-220 L60,-220 M-60,-120 L60,-120" stroke="#8F89A3" stroke-width="6"/>`); // silo
  // molino que gira
  s += G(980, 1180, .6, `<path d="M-10,0 L-20,300 M10,0 L20,300" stroke="${INK}" stroke-width="10"/>` + `<g transform="rotate(${_f(t * 60)})">${[0, 90, 180, 270].map(a => `<path d="M0,0 L-14,-120 L14,-120Z" fill="#FBF4E6" ${_o(4)} transform="rotate(${a})"/>`).join('')}</g><circle r="12" fill="#D9645A" ${_o(4)}/>`);
  // cerca
  s += _suelo(1480, '#7DB66E'); let cerca = ''; for (let x = 20; x < W; x += 110) cerca += `<rect x="${x}" y="1400" width="22" height="130" fill="#E8D2A8" ${_o(4)}/>`;
  s += `<rect x="0" y="1425" width="${W}" height="18" fill="#E8D2A8" ${_o(4)}/><rect x="0" y="1475" width="${W}" height="18" fill="#E8D2A8" ${_o(4)}/>` + cerca;
  s += _pasto(t, 1540, 1890, 50, '#5E9E5B', 33);
  s += G(720, 1700, .8, `<ellipse rx="70" ry="46" fill="#FBF4E6" ${_o(5)}/><circle cx="-60" cy="-30" r="30" fill="#FBF4E6" ${_o(4)}/><circle cx="-68" cy="-34" r="5" fill="${INK}"/><path d="M-10,-30 Q20,-10 10,20" fill="#3A3046" opacity=".8"/><path d="M-40,40 L-40,70 M40,40 L40,70" ${_o(10)}/><ellipse cx="-78" cy="-18" rx="14" ry="10" fill="#EE9AA6" ${_o(3)}/>`, Math.sin(t * 2) * 2); // borrego/vaquita
  return s;
}
function cascada(t) {
  let s = _bandas(['#A9D8EC', '#B5DDE8', '#C2E2E2', '#CFE6DC'], 0, 1000) + _nubesDeriva(t, [[200, 200, .7, .9]], 8);
  s += `<path d="M-40,300 L320,280 Q360,600 330,1150 L-40,1150Z" fill="#8C8498" ${_o(6)}/><path d="M1120,320 L740,280 Q700,600 730,1150 L1120,1150Z" fill="#8C8498" ${_o(6)}/>`;
  s += `<path d="M-40,300 L320,280 L300,330 L-40,360Z M1120,320 L740,280 L760,340 L1120,370Z" fill="#6FAE6C" ${_o(5)}/>`;
  // agua que cae (rayas que bajan)
  s += `<rect x="330" y="280" width="410" height="880" fill="#7FC3E6" ${_o(5)}/>`;
  for (let i = 0; i < 10; i++) { const x = 350 + i * 40; s += `<path d="M${x},280 L${x},1160" stroke="#E6F4FA" stroke-width="${8 + (i % 3) * 4}" stroke-dasharray="70 50" stroke-dashoffset="${_f(-t * 400 - i * 37)}" opacity=".7"/>`; }
  s += _ola(1150, 10, '#5FA8C8', t * 2, 1, .02, true);
  for (let i = 0; i < 7; i++) { const k = _wrap(t * .9 + i / 7, 1); s += `<circle cx="${_f(360 + i * 60)}" cy="${_f(1160 - k * 120)}" r="${_f(30 + k * 40)}" fill="#FBF4E6" opacity="${_f(.7 - k * .6)}"/>`; }
  s += _ola(1330, 6, '#4F96BA', t, .6, .012, false) + `<path d="M-40,${H + 40} L-40,1450 Q300,1410 600,1460 T1120,1440 L1120,${H + 40}Z" fill="#6FAE6C" ${_o(5)}/>`;
  s += _roca(150, 1480, 1.1) + _roca(950, 1500, 1.3) + _pasto(t, 1500, 1880, 40, '#4E8A4A', 4);
  return s + `<path d="M330,700 Q540,560 740,720" stroke="#F2C14E" stroke-width="10" fill="none" opacity=".25"/><path d="M330,730 Q540,590 740,750" stroke="#EE9AA6" stroke-width="10" fill="none" opacity=".25"/>`;
}
function pantano(t) {
  let s = _bandas(['#5E7A6A', '#6A8670', '#779278', '#859E80'], 0, 1200);
  s += `<rect x="-20" y="700" width="${W + 40}" height="300" fill="#C8D8C0" opacity=".25"/>`;
  const arbolSeco = (x, y, k) => G(x, y, k, `<path d="M-20,0 Q-30,-200 -10,-400 M-14,-250 Q-80,-300 -120,-290 M-10,-330 Q40,-380 90,-370 M-16,-160 Q30,-190 60,-180" stroke="${INK}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M-20,0 Q-30,-200 -10,-400 M-14,-250 Q-80,-300 -120,-290 M-10,-330 Q40,-380 90,-370 M-16,-160 Q30,-190 60,-180" stroke="#4A4A3A" stroke-width="16" fill="none" stroke-linecap="round"/>`
    + `<path d="M-110,-290 q-6,40 4,90 M84,-370 q6,50 -4,100 M55,-180 q4,30 0,60" stroke="#7E9A6A" stroke-width="7" fill="none" stroke-linecap="round"/>`);
  s += arbolSeco(120, 1250, 1.2) + arbolSeco(900, 1220, 1) + _colina(1230, 30, '#4E6A52', 1);
  s += `<rect x="-20" y="1250" width="${W + 40}" height="700" fill="#4E6E5A" ${_o(5)}/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M${_f(_wrap(80 + i * 230 + t * 15, W + 200) - 100)},${1320 + i * 90} q60,-10 120,0" stroke="#8EB08A" stroke-width="5" fill="none" opacity=".5"/>`;
  [[250, 1420], [700, 1520], [480, 1700]].forEach(([x, y], i) => s += G(x, y, 1, `<ellipse rx="90" ry="22" fill="#6FAE6C" ${_o(4)}/><path d="M0,0 L80,-6 L60,14Z" fill="#4E6E5A"/>` + (i === 1 ? `<circle cx="-20" cy="-30" r="16" fill="#EE9AA6" ${_o(3)}/>` : '')));
  s += G(250, 1390, .7, `<ellipse rx="40" ry="30" fill="#7CC26A" ${_o(4)}/><circle cx="-18" cy="-28" r="13" fill="#7CC26A" ${_o(4)}/><circle cx="18" cy="-28" r="13" fill="#7CC26A" ${_o(4)}/><circle cx="-18" cy="-28" r="5" fill="${INK}"/><circle cx="18" cy="-28" r="5" fill="${INK}"/><path d="M-14,0 Q0,8 14,0" stroke="${INK}" stroke-width="4" fill="none"/>`, 0, 1); // rana
  s += `<path d="M960,1600 l0,-160 M990,1610 l0,-200 M1020,1600 l0,-150" stroke="#5E7A4A" stroke-width="8"/><ellipse cx="990" cy="1405" rx="10" ry="30" fill="#7A5A3A" ${_o(3)}/><ellipse cx="960" cy="1435" rx="9" ry="26" fill="#7A5A3A" ${_o(3)}/>`;
  return s + _caen(t, 12, 66, 0, (x, y, r, i) => _luciernaga(x, 500 + r * 900 + Math.sin(t + i) * 40, r, t), 0, 1, 60);
}
function bosqueOtono(t) {
  let s = _bandas(['#F2C89A', '#F4D2A6', '#F6DCB2', '#F8E5BE'], 0, 1250) + _sol(800, 330, 80, '#F9D96A', .5);
  const ot = (x, y, k, col) => _arbol(x, y, k, col, t);
  s += ot(150, 1200, .8, '#E8A04A') + ot(450, 1180, .7, '#D9645A') + ot(780, 1210, .85, '#F2C14E') + ot(1020, 1190, .7, '#E8A04A');
  s += _colina(1300, 50, '#C99A5A', 3) + _suelo(1440, '#B8864A');
  s += ot(60, 1500, 1.3, '#D9645A') + ot(990, 1520, 1.2, '#E8843A');
  const r = rnd(4); for (let i = 0; i < 30; i++) s += `<ellipse cx="${_f(r() * W)}" cy="${_f(1460 + r() * 440)}" rx="16" ry="8" fill="${['#D9645A', '#E8A04A', '#F2C14E'][i % 3]}" ${_o(2)} transform="rotate(${_f(r() * 180)} ${_f(r() * W)} 1600)"/>`;
  return s + _caen(t, 16, 81, 90, (x, y, q) => `<g transform="translate(${_f(x)},${_f(y)}) rotate(${_f(t * 120 * (q - .5) + q * 200)})"><path d="M0,-14 Q12,0 0,14 Q-12,0 0,-14Z" fill="${['#D9645A', '#E8A04A', '#F2C14E'][Math.floor(q * 3)]}" ${_o(2)}/></g>`, -60, H + 60, 80);
}
function bosqueNoche(t) {
  let s = _bandas(['#1A1F40', '#20284A', '#283256', '#2E3A60'], 0, 1300) + _estrellasNoche(t, 60, 900, 12) + _lunaC(780, 330, 90);
  s += _montana(250, 1250, 800, 380, '#2E3656', '', '') + _montana(850, 1250, 700, 300, '#2A3250', '', '');
  [[60, 1260, .9], [250, 1290, 1], [460, 1250, .8], [700, 1280, 1], [900, 1260, .85], [1060, 1290, .95]].forEach(([x, y, k], i) => s += _pino(x, y, k, '#22304A', false, t + i));
  s += _suelo(1460, '#1E2A40') + _pino(90, 1520, 1.3, '#1A2438', false, t) + _pino(1000, 1540, 1.4, '#1A2438', false, t + 2);
  s += G(820, 1470, .7, `<circle cx="0" cy="-60" r="34" fill="#5E5A70" ${_o(4)}/><circle cx="-12" cy="-66" r="11" fill="#F7E27A" ${_o(3)}/><circle cx="12" cy="-66" r="11" fill="#F7E27A" ${_o(3)}/><circle cx="-12" cy="-66" r="4" fill="${INK}"/><circle cx="12" cy="-66" r="4" fill="${INK}"/><ellipse cx="0" cy="0" rx="36" ry="46" fill="#5E5A70" ${_o(4)}/><path d="M-26,-90 L-20,-110 L-10,-92 M26,-90 L20,-110 L10,-92" fill="#5E5A70" ${_o(3)}/>`); // búho
  return s + _caen(t, 20, 15, 0, (x, y, r, i) => _luciernaga(x, 900 + r * 900 + Math.sin(t * .8 + i) * 50, r, t), 0, 1, 80);
}
function sobreNubes(t) {
  let s = _bandas(['#7FB8E6', '#93C6EA', '#A9D3EE', '#C3E1F2'], 0, H) + _sol(820, 360, 90, '#FBE38A', .8);
  s += _nubesDeriva(t, [[0, 300, .7, .9], [600, 560, .6, .85]], 30);
  const marNubes = (y, col, vel, seed) => { let p = `M-40,${H + 40} L-40,${y}`; for (let x = -40; x <= W + 200; x += 90) { const xx = x - _wrap(t * vel, 180); p += ` Q${_f(xx + 45)},${_f(y - 70 - 20 * Math.sin(x * .02 + seed))} ${_f(xx + 90)},${y}`; } return `<path d="${p} L${W + 40},${H + 40}Z" fill="${col}" ${_o(5)}/>`; };
  s += marNubes(1100, '#E6F0F8', 20, 1) + marNubes(1300, '#F2F6FA', 40, 2) + marNubes(1520, '#FBF8F2', 70, 3);
  for (let i = 0; i < 5; i++) { const y = 700 + i * 140, x = W - _wrap(t * 500 + i * 300, W + 600); s += `<path d="M${_f(x)},${y} l220,0" stroke="#FBF4E6" stroke-width="5" opacity=".5" stroke-linecap="round"/>`; }
  return s;
}

// ===================== LUGARES =====================
function _edificio(x, base, w, h, col, ventana, luzOn = .5, seed = 1, t = 0, techo = '') {
  let s = `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}" ${_o(5)}/>`;
  const r = rnd(seed), cols = Math.max(2, Math.floor(w / 46)), filas = Math.floor((h - 40) / 60);
  for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) { const on = r() < luzOn; const vx = x + 14 + c * ((w - 28) / cols), vy = base - h + 26 + f * 60;
    s += `<rect x="${_f(vx)}" y="${vy}" width="${_f((w - 28) / cols - 12)}" height="34" rx="4" fill="${on ? ventana : '#00000022'}" opacity="${on ? (.75 + .25 * Math.sin(t * 2 + f + c)).toFixed(2) : 1}"/>`; }
  if (techo === 'antena') s += `<path d="M${x + w / 2},${base - h} l0,-80" stroke="${INK}" stroke-width="6"/><circle cx="${x + w / 2}" cy="${base - h - 84}" r="8" fill="#D9645A" opacity="${(.5 + .5 * Math.sin(t * 4)).toFixed(2)}"/>`;
  if (techo === 'tanque') s += `<rect x="${x + 20}" y="${base - h - 60}" width="60" height="60" fill="#8E6440" ${_o(4)}/>`;
  return s;
}
function _auto(x, y, k, col, t, dir = 1) {
  const g = `<path d="M-90,0 L-90,-40 Q-80,-50 -50,-52 L-30,-88 L40,-88 L64,-52 L92,-46 Q100,-30 96,0Z" fill="${col}" ${_o(5)}/><path d="M-22,-80 L-6,-56 L-6,-80Z M8,-80 L8,-56 L52,-56 L36,-80Z" fill="#CFEAF3" ${_o(3)}/>`
    + [-54, 56].map(wx => `<g transform="translate(${wx},0) rotate(${_f(t * 400 * dir)})"><circle r="22" fill="#3A3046" ${_o(4)}/><circle r="9" fill="#B9B4C8"/><path d="M-9,0 L9,0" stroke="${INK}" stroke-width="3"/></g>`).join('')
    + `<circle cx="88" cy="-30" r="7" fill="#F7E27A"/>`;
  return G(x, y, k, `<g transform="scale(${dir},1)">${g}</g>`);
}
function ciudadDia(t) {
  let s = _bandas(['#9ED2EC', '#AED9EE', '#BFE0EF', '#CFE7EF'], 0, 1300) + _sol(880, 280, 70, '#F9D96A', .4) + _nubesDeriva(t, [[150, 250, .8], [700, 420, .6, .9]], 10);
  [[20, 260, 520, '#B8C3D8'], [230, 200, 640, '#A7B3CC'], [420, 240, 480, '#B8C3D8'], [640, 180, 700, '#9FAAC4'], [820, 240, 560, '#B8C3D8']].forEach(([x, w, h, c], i) => s += _edificio(x, 1250, w, h, c, '#E6F0F8', .55, 10 + i, t, i === 3 ? 'antena' : ''));
  [[-20, 260, 400, '#D9A07A'], [250, 200, 520, '#E8C27A'], [460, 240, 360, '#8FB8C9'], [700, 220, 460, '#D98A7A'], [920, 200, 380, '#E8C27A']].forEach(([x, w, h, c], i) => s += _edificio(x, 1420, w, h, c, '#FBF4E6', .7, 30 + i, t, i % 2 ? 'tanque' : ''));
  s += `<rect x="-20" y="1420" width="${W + 40}" height="80" fill="#C9C2D2" ${_o(5)}/>` + _suelo(1500, '#5E5A6E');
  for (let i = 0; i < 6; i++) s += `<rect x="${_f(_wrap(i * 200 - t * 300, W + 200) - 100)}" y="1690" width="90" height="14" fill="#F4F1EA"/>`;
  s += _auto(_wrap(t * 260, W + 400) - 200, 1650, .9, '#D9645A', t) + _auto(W + 200 - _wrap(t * 200 + 500, W + 400), 1820, .9, '#4F8FD6', t, -1);
  s += G(980, 1420, 1, `<rect x="-6" y="-200" width="12" height="200" fill="#5E6475" ${_o(3)}/><rect x="-28" y="-300" width="56" height="110" rx="10" fill="#3A3046" ${_o(4)}/><circle cy="-270" r="12" fill="${_wrap(t, 6) < 3 ? '#D9645A' : '#5A3A3A'}"/><circle cy="-240" r="12" fill="#5A5A3A"/><circle cy="-210" r="12" fill="${_wrap(t, 6) >= 3 ? '#6DB37A' : '#3A5A3A'}"/>`);
  return s;
}
function ciudadNoche(t) {
  let s = _bandas(['#1C1A3C', '#262248', '#302A56', '#3A3262'], 0, 1300) + _estrellasNoche(t, 40, 600, 33) + _lunaC(200, 260, 60);
  [[20, 260, 560, '#2E2C50'], [230, 200, 700, '#34325A'], [420, 240, 520, '#2E2C50'], [640, 180, 760, '#3A3862'], [820, 240, 600, '#2E2C50']].forEach(([x, w, h, c], i) => s += _edificio(x, 1250, w, h, c, '#F7E27A', .45, 50 + i, t, i === 3 ? 'antena' : ''));
  [[-20, 260, 420, '#42406A'], [250, 200, 520, '#4A4472'], [460, 240, 380, '#42406A'], [700, 220, 480, '#4A4472'], [920, 200, 400, '#42406A']].forEach(([x, w, h, c], i) => s += _edificio(x, 1420, w, h, c, '#F9D98A', .6, 70 + i, t));
  // letreros de neón
  const neon = (x, y, txt, col, i) => { const on = .75 + .25 * Math.sin(t * 7 + i * 3) * (Math.sin(t * 1.3 + i) > -.8 ? 1 : 0); return `<g opacity="${on.toFixed(2)}">${big(txt, x, y, 54, col, 0)}<text x="${x}" y="${y}" text-anchor="middle" font-family="Archivo Black" font-size="54" fill="none" stroke="${col}" stroke-width="10" opacity=".3">${txt}</text></g>`; };
  s += neon(380, 1130, 'TACOS', '#F29BC4', 0) + neon(820, 1000, 'CAFÉ', '#7FD4F5', 1) + neon(140, 1300, '24 H', '#F7E27A', 2);
  s += _suelo(1500, '#2A2840');
  for (let i = 0; i < 6; i++) s += `<rect x="${_f(_wrap(i * 200 - t * 300, W + 200) - 100)}" y="1690" width="90" height="14" fill="#8E89A6"/>`;
  s += `<path d="M-20,1520 L${W + 20},1520" stroke="#F29BC4" stroke-width="3" opacity=".4"/>`;
  s += _auto(_wrap(t * 260, W + 400) - 200, 1650, .9, '#9B7AD9', t) + _auto(W + 200 - _wrap(t * 200 + 500, W + 400), 1820, .9, '#5FA8A0', t, -1);
  [120, 600].forEach(x => s += `<rect x="${x - 5}" y="1300" width="10" height="200" fill="#5E6475"/><circle cx="${x}" cy="1300" r="70" fill="url(#glow)" opacity=".6"/><circle cx="${x}" cy="1300" r="14" fill="#F9E3A0" ${_o(3)}/>`);
  return s;
}
function salonClases(t) {
  let s = `<rect width="${W}" height="1300" fill="#E8D8B8"/>` + `<rect width="${W}" height="1300" fill="#D9C8A6" opacity=".5" y="1000"/>`;
  s += `<rect x="100" y="300" width="880" height="560" rx="16" fill="#3F6E5A" stroke="#8E6440" stroke-width="26"/><rect x="100" y="300" width="880" height="560" rx="16" fill="none" ${_o(5)}/>`;
  s += hand('E = mc²', 300, 440, 64, '#EEF2E6') + hand('2 + 2 = 4', 760, 420, 52, '#EEF2E6') + `<path d="M180,600 Q300,500 420,600 T660,600" stroke="#EEF2E6" stroke-width="5" fill="none" opacity=".8"/><circle cx="800" cy="650" r="70" fill="none" stroke="#EEF2E6" stroke-width="5" opacity=".8"/><path d="M730,650 L870,650 M800,580 L800,720" stroke="#EEF2E6" stroke-width="3" opacity=".6"/>`;
  s += `<rect x="140" y="860" width="800" height="22" fill="#A8794E" ${_o(4)}/><rect x="300" y="852" width="60" height="12" fill="#FBF4E6" ${_o(2)}/>`;
  // reloj de pared que corre
  s += G(940, 200, .8, relojProp ? `<circle r="70" fill="#FBF4E6" ${_o(6)}/><path d="M0,0 L0,-46" stroke="${INK}" stroke-width="7" stroke-linecap="round" transform="rotate(${_f(t * 30)})"/><path d="M0,0 L32,0" stroke="${INK}" stroke-width="8" stroke-linecap="round" transform="rotate(${_f(t * 2.5)})"/><circle r="7" fill="#D9645A"/>` : '');
  s += G(140, 170, .9, `<rect x="-80" y="-60" width="160" height="110" fill="#F4F1EA" ${_o(4)}/><path d="M-60,-30 L60,-30 M-60,0 L40,0 M-60,30 L50,30" stroke="#9EC9F0" stroke-width="6"/>`, -4);
  s += _suelo(1300, '#B8864A') + `<path d="M-20,1380 L${W + 20},1380 M-20,1470 L${W + 20},1470" stroke="#A8794E" stroke-width="4"/>`;
  const pupitre = (x, y, k) => G(x, y, k, `<rect x="-150" y="-110" width="300" height="34" fill="#C9955E" ${_o(5)}/><path d="M-130,-76 L-130,40 M130,-76 L130,40" ${_o(12)}/><rect x="-90" y="-140" width="70" height="30" fill="#4F8FD6" ${_o(3)}/><rect x="40" y="-136" width="40" height="26" fill="#F2C14E" ${_o(3)}/>`);
  s += pupitre(220, 1560, 1) + pupitre(860, 1560, 1);
  return s;
}
function biblioteca(t) {
  let s = `<rect width="${W}" height="${H}" fill="#6E4A3A"/>`;
  const estante = (y) => { let e = `<rect x="-20" y="${y}" width="${W + 40}" height="24" fill="#8E6440" ${_o(5)}/>`; const r = rnd(y); let x = 20;
    while (x < W - 20) { const w = 26 + r() * 34, h = 120 + r() * 70, c = ['#D9645A', '#4F8FD6', '#6DB37A', '#F2C14E', '#9B7AD9', '#E8A04A', '#5FA8A0'][Math.floor(r() * 7)], incl = r() < .08;
      e += `<rect x="${_f(x)}" y="${_f(y - h)}" width="${_f(w)}" height="${_f(h)}" fill="${c}" ${_o(4)} ${incl ? `transform="rotate(12 ${_f(x)} ${y})"` : ''}/><path d="M${_f(x + 4)},${_f(y - h + 20)} l${_f(w - 8)},0 M${_f(x + 4)},${_f(y - 20)} l${_f(w - 8)},0" stroke="#FBF4E6" stroke-width="3" opacity=".6"/>`; x += w + 4 + (incl ? 20 : 0); }
    return e; };
  for (const y of [330, 620, 910, 1200]) s += estante(y);
  s += `<rect x="-20" y="0" width="60" height="1500" fill="#5A3A2E" ${_o(5)}/><rect x="1040" y="0" width="60" height="1500" fill="#5A3A2E" ${_o(5)}/>`;
  s += _suelo(1500, '#8E6440') + `<path d="M-20,1600 L${W + 20},1600 M-20,1720 L${W + 20},1720" stroke="#7A5434" stroke-width="5"/>`;
  s += G(820, 1520, 1, `<rect x="-160" y="-120" width="320" height="26" fill="#A8794E" ${_o(5)}/><path d="M-140,-94 L-140,40 M140,-94 L140,40" ${_o(14)}/><path d="M-80,-120 L-80,-170 Q-40,-190 0,-170 Q40,-190 80,-170 L80,-120Z" fill="#FBF4E6" ${_o(4)}/><path d="M0,-170 L0,-120" stroke="${INK}" stroke-width="3"/>`
    + `<path d="M110,-120 L110,-210 M80,-210 L140,-210 L120,-250 L100,-250Z" fill="#F2C14E" ${_o(4)}/><circle cx="110" cy="-200" r="80" fill="url(#glow)" opacity="${(.5 + .1 * Math.sin(t * 2)).toFixed(2)}"/>`);
  return s + _suben(t, 10, 9, 15, (x, y, r) => `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(2 + r * 3)}" fill="#F9E3A0" opacity=".35"/>`, 1500, 300, 30);
}
function museo(t) {
  let s = `<rect width="${W}" height="1450" fill="#E6DCCB"/>` + `<rect y="0" width="${W}" height="120" fill="#D2C6B2" ${_o(5)}/>`;
  for (const x of [90, 990]) s += `<rect x="${x - 50}" y="120" width="100" height="1330" fill="#EFE8DA" ${_o(5)}/><rect x="${x - 70}" y="120" width="140" height="50" fill="#D2C6B2" ${_o(4)}/><path d="M${x - 30},180 L${x - 30},1440 M${x},180 L${x},1440 M${x + 30},180 L${x + 30},1440" stroke="#D8CDB9" stroke-width="6"/>`;
  s += _rayosLuz(t, 540, 0, 4, 1500, '#FFF6DA', .1, 30);
  // esqueleto de dinosaurio (T-rex) en plataforma
  const hueso = (d, w = 18) => `<path d="${d}" stroke="${INK}" stroke-width="${w + 10}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#F3E6CF" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  let dino = hueso('M-300,-200 Q-150,-320 0,-300 Q120,-290 180,-380') + hueso('M-300,-200 Q-420,-150 -480,-60', 14);
  for (let i = 0; i < 9; i++) { const x = -260 + i * 50, y = -230 - Math.sin(i / 8 * 3) * 70; dino += hueso(`M${x},${_f(y)} l0,-46`, 8); }
  for (let i = 0; i < 6; i++) dino += hueso(`M${-90 + i * 30},-290 q-10,80 10,130`, 9);
  dino += hueso('M-60,-260 L-80,-120 L-40,0 M40,-270 L30,-130 L70,0', 22) + hueso('M150,-340 L200,-300 M140,-330 L170,-270', 8);
  dino += `<path d="M160,-400 Q220,-470 320,-440 L360,-400 Q340,-360 300,-350 L230,-340 Q180,-350 160,-400Z" fill="#F3E6CF" ${_o(6)}/><circle cx="250" cy="-415" r="12" fill="${INK}"/><path d="M250,-360 l8,10 l8,-10 l8,10 l8,-10 l8,10" stroke="${INK}" stroke-width="4" fill="none"/>`;
  s += G(560, 1180, 1, `<g transform="rotate(${_f(Math.sin(t * .6) * .6)})">${dino}</g>`) + `<rect x="200" y="1180" width="700" height="60" fill="#B9B4C8" ${_o(5)}/><rect x="460" y="1200" width="180" height="30" rx="4" fill="#F2C14E" ${_o(3)}/>`;
  s += _suelo(1450, '#C9B898') + `<path d="M-20,1450 L540,1900 L1100,1450" stroke="#B8A684" stroke-width="5" fill="none"/>`;
  s += G(180, 1500, .8, `<path d="M-60,0 L-60,-40 L60,-40 L60,0 M-60,-40 Q0,-60 60,-40" stroke="#D9645A" stroke-width="10" fill="none"/>`);
  return s;
}
function hospital(t) {
  let s = `<rect width="${W}" height="1450" fill="#DDEFEA"/>` + `<rect y="900" width="${W}" height="550" fill="#C6E3DC"/><path d="M0,900 L${W},900" stroke="#9FCFC2" stroke-width="10"/>`;
  // pasillo en perspectiva
  s += `<path d="M300,450 L780,450 L780,1050 L300,1050Z" fill="#EAF5F2" ${_o(5)}/><path d="M0,0 L300,450 M${W},0 L780,450 M0,1450 L300,1050 M${W},1450 L780,1050" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 3; i++) { const y = 160 + i * 110 - i * i * 12; s += `<rect x="${380 - i * 30}" y="${y}" width="${320 + i * 60}" height="26" rx="12" fill="#FBF8F0" opacity="${(.8 + .2 * Math.sin(t * 3 + i)).toFixed(2)}"/>`; }
  s += `<rect x="440" y="560" width="200" height="400" fill="#9FCFC2" ${_o(4)}/><rect x="440" y="560" width="200" height="60" fill="#6DB37A" ${_o(4)}/>`;
  // cruz verde (no roja: emblema protegido)
  s += G(540, 300, 1, `<rect x="-70" y="-70" width="140" height="140" rx="16" fill="#FBF8F0" ${_o(5)}/><path d="M-18,-50 L18,-50 L18,-18 L50,-18 L50,18 L18,18 L18,50 L-18,50 L-18,18 L-50,18 L-50,-18 L-18,-18Z" fill="#6DB37A" ${_o(4)}/>`);
  // puertas laterales
  s += `<path d="M60,240 L200,330 L200,1180 L60,1300Z" fill="#9FCFC2" ${_o(5)}/><path d="M1020,240 L880,330 L880,1180 L1020,1300Z" fill="#9FCFC2" ${_o(5)}/><circle cx="180" cy="780" r="10" fill="#F2C14E"/><circle cx="900" cy="780" r="10" fill="#F2C14E"/>`;
  s += _suelo(1450, '#B8D8CF') + `<path d="M-20,1450 L540,1050 L1100,1450" stroke="#9FCFC2" stroke-width="5" fill="none"/>`;
  // camilla y monitor
  s += G(850, 1600, 1, `<rect x="-160" y="-80" width="320" height="40" rx="14" fill="#F4F1EA" ${_o(5)}/><rect x="-160" y="-110" width="80" height="34" rx="12" fill="#FBF8F0" ${_o(4)}/><path d="M-130,-40 L-130,40 M130,-40 L130,40" ${_o(10)}/><circle cx="-130" cy="50" r="14" fill="#5E6475" ${_o(3)}/><circle cx="130" cy="50" r="14" fill="#5E6475" ${_o(3)}/>`);
  let ecg = 'M-80,0'; for (let x = -80; x <= 80; x += 4) { const k = _wrap(x / 160 * 2 - t, 1); ecg += ` L${x},${_f(k > .45 && k < .5 ? -40 : k > .5 && k < .55 ? 30 : 0)}`; }
  s += G(200, 1180, 1, `<rect x="-110" y="-80" width="220" height="160" rx="16" fill="#3A3046" ${_o(5)}/><path d="${ecg}" stroke="#7CF2A0" stroke-width="5" fill="none"/><path d="M0,80 L0,320" ${_o(10)}/>`);
  return s;
}
function gimnasio(t) {
  let s = `<rect width="${W}" height="1450" fill="#D9E2EC"/>` + `<rect y="0" width="${W}" height="200" fill="#B8C6D6"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${60 + i * 260}" y="260" width="200" height="300" rx="10" fill="#9ED2EC" ${_o(5)}/><path d="M${160 + i * 260},260 L${160 + i * 260},560 M${60 + i * 260},410 L${260 + i * 260},410" stroke="#FBF4E6" stroke-width="8"/>`;
  s += `<rect x="-20" y="640" width="${W + 40}" height="90" fill="#F2C14E" ${_o(4)}/>` + big('¡TÚ PUEDES!', 420, 708, 60, '#D9645A', 8);
  // estante de pesas
  s += G(600, 1300, 1, `<rect x="-200" y="-260" width="20" height="260" fill="#5E6475" ${_o(4)}/><rect x="180" y="-260" width="20" height="260" fill="#5E6475" ${_o(4)}/><rect x="-200" y="-120" width="400" height="18" fill="#5E6475" ${_o(4)}/><rect x="-200" y="-240" width="400" height="18" fill="#5E6475" ${_o(4)}/>`
    + [-140, -60, 20, 100].map((x, i) => `<rect x="${x}" y="-160" width="60" height="40" rx="10" fill="${['#D9645A', '#4F8FD6', '#6DB37A', '#F2C14E'][i]}" ${_o(4)}/>`).join('') + [-120, 0, 120].map(x => `<circle cx="${x}" cy="-275" r="30" fill="#3A3046" ${_o(4)}/>`).join(''));
  s += _suelo(1450, '#C98E50') + `<rect x="-20" y="1450" width="${W + 40}" height="460" fill="#B8864A" opacity=".3"/><path d="M200,1450 L100,1920 M540,1450 L540,1920 M880,1450 L980,1920" stroke="#A8794E" stroke-width="5"/>`;
  // costal de box que se mueve
  s += G(940, 300, 1, `<path d="M0,0 L0,380" stroke="#5E6475" stroke-width="6"/><g transform="rotate(${_f(Math.sin(t * 2.4) * 6)} 0 0)"><rect x="-70" y="380" width="140" height="420" rx="50" fill="#D9645A" ${_o(6)}/><path d="M-70,460 L70,460 M-70,720 L70,720" stroke="#B04A44" stroke-width="10"/></g>`);
  return s + G(560, 1640, 1, `<rect x="-200" y="-10" width="400" height="20" rx="10" fill="#9EA3B5" ${_o(4)}/><rect x="-230" y="-60" width="40" height="120" rx="12" fill="#3A3046" ${_o(4)}/><rect x="190" y="-60" width="40" height="120" rx="12" fill="#3A3046" ${_o(4)}/>`);
}
function estadio(t) {
  let s = _bandas(['#7FB8E6', '#93C6EA', '#A9D3EE'], 0, 600) + _nubesDeriva(t, [[200, 180, .7]], 10);
  // gradas con público que se mueve
  s += `<path d="M-40,520 L1120,520 L1120,1050 L-40,1050Z" fill="#5E5A80" ${_o(5)}/>`;
  const r = rnd(5); let pub = ''; for (let f = 0; f < 8; f++) for (let c = 0; c < 22; c++) { const x = c * 50 + (f % 2) * 25, y = 560 + f * 60, ola = Math.max(0, Math.sin(t * 3 - c * .4)) * 18;
    pub += `<circle cx="${x}" cy="${_f(y - ola)}" r="16" fill="${['#D9645A', '#F2C14E', '#4F8FD6', '#FBF4E6', '#6DB37A', '#E9914F'][Math.floor(r() * 6)]}"/><rect x="${x - 16}" y="${_f(y + 12 - ola)}" width="32" height="30" rx="10" fill="#8A86A6"/>`; }
  s += pub + `<rect x="-40" y="1030" width="${W + 40}" height="50" fill="#3A3862" ${_o(4)}/>`;
  for (let i = 0; i < 5; i++) s += `<rect x="${i * 230 - 20}" y="1030" width="200" height="40" fill="${['#D9645A', '#4F8FD6', '#F2C14E', '#6DB37A', '#9B7AD9'][i]}" opacity=".8"/>`;
  s += _suelo(1080, '#5FA05A');
  for (let i = 0; i < 6; i++) s += `<rect x="-20" y="${1080 + i * 140}" width="${W + 40}" height="70" fill="#6DB37A" opacity=".6"/>`;
  s += `<ellipse cx="540" cy="1450" rx="260" ry="90" fill="none" stroke="#FBF4E6" stroke-width="10"/><path d="M-20,1450 L${W + 20},1450" stroke="#FBF4E6" stroke-width="10"/>`;
  // reflectores
  [120, 960].forEach(x => s += `<path d="M${x},80 L${x},500" stroke="#5E6475" stroke-width="16"/><rect x="${x - 70}" y="40" width="140" height="80" rx="10" fill="#FBF8F0" ${_o(5)}/>`);
  // balón que rueda
  const bx = 540 + Math.sin(t * .8) * 300; s += G(bx, 1690, 1, `<circle r="40" fill="#FBF8F0" ${_o(5)}/><path d="M0,-16 L15,-5 L9,13 L-9,13 L-15,-5Z" fill="#3A3046"/>`, t * 120 * Math.cos(t * .8));
  return s;
}
function supermercado(t) {
  let s = `<rect width="${W}" height="1450" fill="#EEF2E6"/>` + `<rect y="0" width="${W}" height="140" fill="#6DB37A" ${_o(5)}/>` + big('SÚPER', 540, 100, 72, '#FBF4E6', 10);
  for (let i = 0; i < 4; i++) s += `<rect x="${80 + i * 250}" y="170" width="170" height="24" rx="12" fill="#FBF8F0" opacity="${(.85 + .15 * Math.sin(t * 4 + i)).toFixed(2)}"/>`;
  const repisa = (y, items) => { let e = `<rect x="40" y="${y}" width="1000" height="22" fill="#B9B4C8" ${_o(4)}/>`; items.forEach((d, i) => e += G(100 + i * 125, y, 1, d)); return e; };
  const lata = c => `<rect x="-30" y="-110" width="60" height="110" rx="8" fill="${c}" ${_o(4)}/><rect x="-30" y="-80" width="60" height="40" fill="#FBF4E6" opacity=".7"/>`;
  const caja = c => `<rect x="-40" y="-150" width="80" height="150" fill="${c}" ${_o(4)}/><circle cy="-90" r="22" fill="#FBF4E6" opacity=".7"/>`;
  const botella = c => `<path d="M-14,-170 L14,-170 L14,-140 Q34,-120 34,-90 L34,0 L-34,0 L-34,-90 Q-34,-120 -14,-140Z" fill="${c}" ${_o(4)}/><rect x="-34" y="-80" width="68" height="40" fill="#FBF4E6" opacity=".7"/>`;
  s += repisa(470, [caja('#D9645A'), caja('#F2C14E'), caja('#4F8FD6'), caja('#D9645A'), caja('#6DB37A'), caja('#F2C14E'), caja('#9B7AD9'), caja('#E8A04A')]);
  s += repisa(720, [lata('#D9645A'), lata('#D9645A'), lata('#6DB37A'), lata('#6DB37A'), lata('#4F8FD6'), lata('#F2C14E'), lata('#F2C14E'), lata('#9B7AD9')]);
  s += repisa(990, [botella('#7FD4F5'), botella('#7FD4F5'), botella('#F29B6A'), botella('#6DB37A'), botella('#F2C14E'), botella('#7FD4F5'), botella('#EE9AA6'), botella('#F29B6A')]);
  s += repisa(1250, Array.from({ length: 8 }, (_, i) => `<circle cx="-20" cy="-30" r="30" fill="${['#D9645A', '#F2C14E', '#7CC26A', '#E8A04A'][i % 4]}" ${_o(4)}/><circle cx="20" cy="-34" r="30" fill="${['#D9645A', '#F2C14E', '#7CC26A', '#E8A04A'][(i + 1) % 4]}" ${_o(4)}/>`));
  s += _suelo(1450, '#DCE3D2');
  for (let i = 0; i < 6; i++) s += `<path d="M${i * 220 - 40},1450 L${i * 260 - 200},1920" stroke="#C6CFBC" stroke-width="5"/>`;
  s += G(850, 1640, 1, `<path d="M-150,-170 L120,-170 L100,-40 L-130,-40Z" fill="#B9B4C8" fill-opacity=".5" ${_o(5)}/><path d="M-110,-170 L-100,-40 M-60,-170 L-55,-40 M-10,-170 L-10,-40 M40,-170 L35,-40 M90,-170 L80,-40 M-140,-120 L110,-120" stroke="${INK}" stroke-width="3"/><path d="M120,-170 L170,-220" ${_o(8)}/><circle cx="-110" cy="0" r="18" fill="#5E6475" ${_o(4)}/><circle cx="90" cy="0" r="18" fill="#5E6475" ${_o(4)}/><path d="M-130,-40 L-110,-18 M100,-40 L90,-18" ${_o(6)}/>`);
  return s;
}
function parqueJuegos(t) {
  let s = _bandas(['#A9D8EC', '#B8DFEE', '#C8E6EF', '#D8EDEF'], 0, 1300) + _sol(860, 260, 70, '#F9D96A', .5) + _nubesDeriva(t, [[150, 280, .8], [650, 440, .6, .9]], 10);
  s += _arbol(110, 1250, 1, '#5E9E5B', t) + _arbol(980, 1240, 1.1, '#4E8A4A', t + 1) + _colina(1250, 40, '#8CC08A', 2, t, false) + _suelo(1330, '#7DB66E');
  // columpio
  const sw = Math.sin(t * 2) * 25;
  s += G(320, 1330, 1, `<path d="M-160,0 L-110,-420 L110,-420 L160,0 M-110,-420 L-150,0 M110,-420 L150,0" fill="none" stroke="${INK}" stroke-width="22" stroke-linejoin="round"/><path d="M-160,0 L-110,-420 L110,-420 L160,0" fill="none" stroke="#D9645A" stroke-width="13" stroke-linejoin="round"/>`
    + `<g transform="rotate(${_f(sw)} 0 -420)"><path d="M-40,-420 L-40,-130 M40,-420 L40,-130" stroke="${INK}" stroke-width="5"/><rect x="-55" y="-140" width="110" height="20" rx="6" fill="#F2C14E" ${_o(4)}/></g>`);
  // resbaladilla
  s += G(800, 1330, 1, `<path d="M-120,0 L-120,-360 M-60,0 L-60,-360" ${_o(12)}/><path d="M-130,-360 L-50,-360" ${_o(10)}/>${[0, 1, 2, 3, 4].map(i => `<path d="M-120,${-60 - i * 65} L-60,${-60 - i * 65}" ${_o(7)}/>`).join('')}`
    + `<path d="M-60,-360 Q40,-300 100,-120 Q130,-30 220,0 L220,30 Q110,0 70,-110 Q20,-260 -60,-320Z" fill="#4F8FD6" ${_o(5)}/>`);
  s += `<rect x="380" y="1600" width="320" height="90" rx="12" fill="#E8D2A8" ${_o(5)}/><path d="M400,1600 Q540,1560 680,1600" fill="#F2D9A6" ${_o(4)}/>` + _pasto(t, 1360, 1890, 50, '#5E9E5B', 77);
  return s + G(540 + Math.sin(t) * 140, 1420 - Math.abs(Math.sin(t * 3)) * 160, .7, `<circle r="40" fill="#D9645A" ${_o(5)}/><path d="M-40,0 Q0,-20 40,0" stroke="#FBF4E6" stroke-width="8" fill="none"/>`);
}
function taller(t) {
  let s = `<rect width="${W}" height="1450" fill="#8E7A66"/>`;
  s += `<rect x="60" y="200" width="960" height="760" fill="#C9A57A" ${_o(6)}/>`;
  const r = rnd(3); for (let i = 0; i < 120; i++) s += `<circle cx="${_f(80 + (i % 20) * 47)}" cy="${_f(220 + Math.floor(i / 20) * 125)}" r="6" fill="#8E6440" opacity=".6"/>`;
  // herramientas colgadas
  const martillo = `<rect x="-8" y="-20" width="16" height="170" rx="6" fill="#A8794E" ${_o(4)}/><path d="M-60,-40 L40,-40 Q60,-30 60,-10 L-60,-10Z" fill="#9EA3B5" ${_o(4)}/>`;
  const llave = `<path d="M0,-130 L0,110" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M0,-130 L0,110" stroke="#9EA3B5" stroke-width="20" stroke-linecap="round"/><path d="M-30,-160 Q-40,-120 0,-110 Q40,-120 30,-160 L14,-150 L14,-130 L-14,-130 L-14,-150Z" fill="#9EA3B5" ${_o(4)}/>`;
  const desarm = `<rect x="-14" y="-140" width="28" height="90" rx="10" fill="#D9645A" ${_o(4)}/><path d="M0,-50 L0,90" stroke="${INK}" stroke-width="14"/><path d="M0,-50 L0,90" stroke="#C9CBD3" stroke-width="8"/>`;
  const sierra = `<path d="M-120,-20 L120,-20 L120,40 L-100,40Z" fill="#C9CBD3" ${_o(4)}/><path d="M-100,40 ${Array.from({ length: 11 }, (_, i) => `L${-100 + i * 20 + 10},55 L${-100 + i * 20 + 20},40`).join(' ')}" fill="#C9CBD3" ${_o(3)}/><path d="M120,-30 L190,-30 L190,60 L120,60Z" fill="#A8794E" ${_o(4)}/>`;
  s += G(220, 470, 1, martillo, -10) + G(420, 470, 1, llave, 5) + G(580, 470, 1, desarm, -4) + G(800, 420, 1, sierra) + G(800, 720, 1, `<circle r="60" fill="none" stroke="${INK}" stroke-width="16"/><circle r="60" fill="none" stroke="#F2C14E" stroke-width="8"/>`) + G(300, 780, .9, desarm, 20);
  s += `<rect x="-20" y="1080" width="${W + 40}" height="60" fill="#A8794E" ${_o(5)}/><path d="M80,1140 L80,1450 M1000,1140 L1000,1450" ${_o(16)}/>`;
  s += G(300, 1080, 1, `<rect x="-90" y="-120" width="180" height="120" fill="#D9645A" ${_o(5)}/><rect x="-100" y="-140" width="200" height="30" fill="#B04A44" ${_o(4)}/><path d="M-40,-140 Q0,-190 40,-140" fill="none" ${_o(8)}/>`) + G(760, 1080, 1, `<rect x="-60" y="-80" width="120" height="80" rx="10" fill="#F2C14E" ${_o(5)}/><circle cx="0" cy="-40" r="20" fill="#5E6475" ${_o(4)}/>`);
  s += _suelo(1450, '#6E6A72') + `<ellipse cx="300" cy="1700" rx="120" ry="30" fill="#5A565E" opacity=".6"/>`;
  return s + _suben(t, 8, 7, 20, (x, y, q) => `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(2 + q * 3)}" fill="#F9E3A0" opacity=".3"/>`, 1400, 200, 30);
}
function observatorio(t) {
  let s = _bandas(['#141A3A', '#1A2246', '#222C54', '#2A3660'], 0, 1300) + _estrellasNoche(t, 90, 1100, 77);
  s += G(300, 380, 1, constelacion(1, t));
  s += _colina(1280, 60, '#2A3050', 2) + _suelo(1440, '#232A46');
  s += G(640, 1320, 1, `<rect x="-260" y="-200" width="520" height="220" fill="#C9CBD3" ${_o(6)}/><path d="M-260,-200 A260,260 0 0 1 260,-200Z" fill="#E6E8EE" ${_o(6)}/>`
    + `<path d="M-40,-450 L40,-450 L40,-200 L-40,-200Z" fill="#3A3046"/><g transform="rotate(${_f(-25 + Math.sin(t * .3) * 6)} 0 -230)"><rect x="-30" y="-470" width="60" height="250" rx="10" fill="#9EA3B5" ${_o(5)}/><rect x="-36" y="-480" width="72" height="40" rx="8" fill="#5E6475" ${_o(4)}/></g>`
    + `<rect x="-60" y="-100" width="120" height="120" fill="#5E6475" ${_o(5)}/><rect x="-180" y="-120" width="70" height="60" fill="#F9E3A0" ${_o(4)} opacity=".9"/>`);
  for (let i = 0; i < 2; i++) { const k = _wrap(t * .3 + i * .5, 1); if (k < .25) { const q = k / .25; s += `<path d="M${_f(900 - q * 500)},${_f(200 + q * 250)} l${_f(80)},${_f(-40)}" stroke="#FBF4E6" stroke-width="4" stroke-linecap="round" opacity="${_f(1 - q)}"/>`; } }
  return s;
}
function carretera(t) {
  let s = _bandas(['#9ED2EC', '#AED9EE', '#C2E3EF', '#D6EBEE'], 0, 1100) + _sol(200, 300, 70, '#F9D96A', .4);
  // fondo que se desplaza (parallax)
  const desp = (vel, L) => -_wrap(t * vel, L);
  for (let k = 0; k < 3; k++) s += G(desp(30, 900) + k * 900, 0, 1, _montana(300, 1100, 900, 420, '#9DB8C6', '#EEF6FB', '#86A3B3'));
  s += _nubesDeriva(t, [[0, 260, .7], [500, 400, .5, .8]], -20);
  for (let k = 0; k < 4; k++) s += G(desp(120, 500) + k * 500, 0, 1, _arbol(120, 1220, .8, '#5E9E5B', t) + _arbol(380, 1240, .6, '#6FAE6C', t + 1));
  s += `<rect x="-20" y="1240" width="${W + 40}" height="60" fill="#7DB66E" ${_o(5)}/>`;
  s += `<rect x="-20" y="1300" width="${W + 40}" height="420" fill="#5E5A6E" ${_o(5)}/>`;
  for (let k = 0; k < 7; k++) s += `<rect x="${_f(desp(600, 220) + k * 220)}" y="1500" width="120" height="18" fill="#F2C14E"/>`;
  s += `<path d="M-20,1330 L${W + 20},1330 M-20,1690 L${W + 20},1690" stroke="#FBF4E6" stroke-width="8"/>` + _suelo(1720, '#7DB66E');
  for (let k = 0; k < 5; k++) { const x = desp(700, 300) + k * 300; s += `<rect x="${_f(x)}" y="1740" width="16" height="90" fill="#FBF4E6" ${_o(3)}/><rect x="${_f(x)}" y="1745" width="16" height="16" fill="#D9645A"/>`; }
  return s;
}
function calleMexicana(t) {
  let s = _bandas(['#8FD0EE', '#A4D9EF', '#B8E1EF'], 0, 900) + _sol(880, 220, 60, '#F9D96A', .5);
  const casas = [['#E8843A', 260], ['#F2C14E', 230], ['#5FA8A0', 280], ['#EE7A8E', 240], ['#4F8FD6', 250]];
  let x = -20; casas.forEach(([c, w], i) => { const h = 560 + (i % 2) * 80;
    s += `<rect x="${x}" y="${1450 - h}" width="${w}" height="${h}" fill="${c}" ${_o(5)}/><rect x="${x}" y="${1450 - h}" width="${w}" height="30" fill="#FBF4E6" opacity=".5"/>`;
    s += `<path d="M${x + w / 2 - 50},1450 L${x + w / 2 - 50},1300 Q${x + w / 2},1240 ${x + w / 2 + 50},1300 L${x + w / 2 + 50},1450Z" fill="#8E6440" ${_o(4)}/>`;
    s += `<rect x="${x + 40}" y="${1450 - h + 90}" width="${w - 80}" height="120" rx="6" fill="#CFEAF3" ${_o(4)}/><rect x="${x + 30}" y="${1450 - h + 210}" width="${w - 60}" height="18" fill="#3A3046"/>`;
    s += `<rect x="${x + 30}" y="${1450 - h + 196}" width="${w - 60}" height="10" fill="#5E9E5B"/>` + _flor(x + 60, 1450 - h + 200, .5, '#EE9AA6', t + i) + _flor(x + w - 60, 1450 - h + 200, .5, '#F2C14E', t + i + 1);
    x += w; });
  // papel picado
  for (let fila = 0; fila < 2; fila++) { const y0 = 640 + fila * 160; s += `<path d="M-20,${y0} Q540,${y0 + 60} ${W + 20},${y0}" stroke="${INK}" stroke-width="4" fill="none"/>`;
    for (let i = 0; i < 9; i++) { const px = 30 + i * 120, py = y0 + 60 * (1 - Math.pow((px - 540) / 560, 2)) * .9, sw = Math.sin(t * 2.5 + i + fila) * 6, c = ['#EE7A8E', '#F2C14E', '#7CC26A', '#9B7AD9', '#4F8FD6', '#F29B6A'][(i + fila * 2) % 6];
      s += `<g transform="translate(${_f(px)},${_f(py)}) rotate(${_f(sw)})"><path d="M-46,0 L46,0 L46,90 L34,104 L23,90 L11,104 L0,90 L-11,104 L-23,90 L-34,104 L-46,90Z" fill="${c}" ${_o(3)}/><circle cy="40" r="14" fill="#FBF4E6" opacity=".55"/><path d="M-26,66 L-14,54 M26,66 L14,54" stroke="#FBF4E6" stroke-width="6" opacity=".55"/></g>`; } }
  s += _suelo(1450, '#C9B898');
  for (let f = 0; f < 6; f++) for (let c = 0; c < 9; c++) s += `<rect x="${c * 130 - (f % 2) * 65}" y="${1470 + f * 75}" width="120" height="65" rx="8" fill="#B8A684" opacity=".6"/>`;
  return s;
}
function escenarioShow(t) {
  let s = `<rect width="${W}" height="${H}" fill="#2A1E3A"/>`;
  // focos que se mueven
  [[200, 1], [540, -1], [880, 1]].forEach(([x, d], i) => { const a = Math.sin(t * .8 * d + i) * 18; s += `<g transform="rotate(${_f(a)} ${x} 0)"><path d="M${x - 30},0 L${x - 220},1550 L${x + 220},1550 L${x + 30},0Z" fill="${['#F9E3A0', '#F29BC4', '#7FD4F5'][i]}" opacity=".16"/><ellipse cx="${x}" cy="1550" rx="220" ry="40" fill="${['#F9E3A0', '#F29BC4', '#7FD4F5'][i]}" opacity=".25"/></g>`; });
  // telón
  const tela = (x0, x1, lado) => { let p = ''; for (let i = 0; i < 6; i++) { const x = x0 + (x1 - x0) * i / 6, w = (x1 - x0) / 6; p += `<path d="M${x},0 Q${x + w / 2},${_f(700 + Math.sin(t + i) * 20)} ${x + lado * 30},1500 L${x + w + lado * 30},1500 Q${x + w / 2},${_f(700 + Math.sin(t + i) * 20)} ${x + w},0Z" fill="${i % 2 ? '#B04A44' : '#C9534A'}" ${_o(4)}/>`; } return p; };
  s += tela(-40, 200, 1) + tela(880, 1120, -1);
  s += `<path d="M-40,0 L1120,0 L1120,160 Q900,240 540,200 Q180,240 -40,160Z" fill="#C9534A" ${_o(5)}/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${i * 95},${180 + Math.abs(i - 5.5) * -4} l0,40" stroke="#F2C14E" stroke-width="8"/>`;
  // estrellas de decoración
  for (const [x, y, r] of [[300, 400, 26], [780, 360, 30], [540, 280, 20]]) s += G(x, y, .9 + .1 * Math.sin(t * 3 + x), sparkle(0, 0, r, '#F2C14E'));
  s += `<path d="M-40,1450 L1120,1450 L1120,1600 L-40,1600Z" fill="#8E6440" ${_o(5)}/><rect x="-40" y="1600" width="${W + 80}" height="400" fill="#5A3A2E"/>`;
  for (let i = 0; i < 12; i++) s += `<circle cx="${i * 95 + 40}" cy="1525" r="10" fill="#F9E3A0" opacity="${(.5 + .5 * Math.sin(t * 6 + i)).toFixed(2)}"/>`;
  return s;
}
function prehistoria(t) {
  let s = _bandas(['#F2B88A', '#F4C89A', '#F6D6AA', '#F8E2BA'], 0, 1200) + _sol(860, 360, 90, '#F9D96A', .5);
  s += `<path d="M80,1100 L260,700 Q300,680 340,700 L520,1100Z" fill="#8E6A5A" ${_o(5)}/>`;
  for (let i = 0; i < 4; i++) { const k = _wrap(t * .3 + i / 4, 1); s += `<circle cx="${_f(300 + k * 60)}" cy="${_f(690 - k * 400)}" r="${_f(30 + k * 70)}" fill="#9A8A8A" opacity="${_f(.8 - k * .7)}" ${_o(4)}/>`; }
  s += G(_wrap(t * 50, W + 400) - 200, 420 + Math.sin(t * 2) * 20, .8, `<path d="M-80,0 L0,-20 L80,0 L40,-60 L0,-30 L-40,-60Z" fill="#8E6A9A" ${_o(4)}/><path d="M0,-20 L50,-40 L70,-30" fill="none" ${_o(5)}/>`); // pterodáctilo
  // helechos gigantes
  const helecho = (x, y, k, a) => { let p = `<path d="M0,0 Q20,-200 120,-320" stroke="${INK}" stroke-width="14" fill="none"/><path d="M0,0 Q20,-200 120,-320" stroke="#4E8A4A" stroke-width="8" fill="none"/>`;
    for (let i = 1; i < 9; i++) { const q = i / 9, px = 120 * q * q + 20 * q, py = -320 * q; p += `<path d="M${_f(px)},${_f(py)} q-50,-10 -70,10 M${_f(px)},${_f(py)} q40,-30 70,-10" stroke="#5E9E5B" stroke-width="14" fill="none" stroke-linecap="round"/>`; }
    return G(x, y, k, p, a + Math.sin(t + x) * 2); };
  s += _colina(1180, 60, '#8CA85A', 1.4, t, false);
  s += G(720, 1160, .7, `<path d="M-200,0 Q-200,-90 -80,-110 Q60,-130 120,-80 Q160,-220 200,-300 Q230,-330 250,-300 Q230,-200 200,-60 Q240,0 200,0Z" fill="#7E9A6A" ${_o(5)}/><path d="M-200,-40 Q-300,-40 -360,-10" stroke="${INK}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M-200,-40 Q-300,-40 -360,-10" stroke="#7E9A6A" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-120,0 l0,60 M-40,0 l0,60 M80,0 l0,60 M150,0 l0,60" ${_o(26)}/><circle cx="235" cy="-300" r="5" fill="${INK}"/>`); // braquiosaurio
  s += _suelo(1400, '#A68A5A') + helecho(60, 1500, 1.2, -10) + helecho(1000, 1520, 1.1, -170 + 180) + helecho(980, 1480, .9, 0);
  s += G(400, 1650, .9, `<ellipse rx="60" ry="46" fill="#F4EBD5" ${_o(5)}/><path d="M-30,-20 l12,12 l10,-14 l12,10" stroke="${INK}" stroke-width="4" fill="none"/><ellipse cx="90" cy="10" rx="40" ry="32" fill="#F4EBD5" ${_o(4)}/>`); // huevos
  return s + _pasto(t, 1420, 1880, 40, '#7E8A4A', 99, 40);
}

// ===================== CUERPO (por dentro) =====================
function alveolos(t) {
  let s = _bandas(['#F2B7B4', '#EEA9A8', '#E99C9C', '#E48F92'], 0, H);
  const resp = .5 + .5 * Math.sin(t * 1.6);
  const racimo = (x, y, k, i) => { let p = `<path d="M0,0 L0,-260" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M0,0 L0,-260" stroke="#E8A3A0" stroke-width="28" stroke-linecap="round"/>`;
    for (let j = 0; j < 9; j++) { const a = j / 9 * 6.283, rr = 70 + 18 * Math.sin(j * 2), r0 = (38 + 10 * Math.sin(j)) * (.85 + .25 * resp);
      p += `<circle cx="${_f(Math.cos(a) * rr)}" cy="${_f(-300 + Math.sin(a) * rr)}" r="${_f(r0)}" fill="#F6C4C0" ${_o(5)}/><path d="M${_f(Math.cos(a) * rr - r0 * .4)},${_f(-300 + Math.sin(a) * rr - r0 * .3)} q${_f(r0 * .3)},${_f(-r0 * .3)} ${_f(r0 * .6)},${_f(-r0 * .2)}" stroke="#FBF4E6" stroke-width="5" fill="none" opacity=".7"/>`; }
    p += `<circle cy="-300" r="60" fill="#F6C4C0" ${_o(5)}/>`;
    // capilares rojo/azul alrededor
    p += `<path d="M-120,-260 Q-60,-420 60,-400 Q140,-380 120,-250" stroke="#D9645A" stroke-width="7" fill="none" opacity=".8"/><path d="M-110,-330 Q0,-200 110,-330" stroke="#5E86C9" stroke-width="7" fill="none" opacity=".8"/>`;
    return G(x, y, k, p, i * 8); };
  s += racimo(220, 700, 1.1, -1) + racimo(820, 560, .9, 1) + racimo(560, 1200, 1.2, 0) + racimo(140, 1650, 1, 2) + racimo(980, 1500, 1, -2);
  // moléculas de oxígeno (O2 azul) y CO2
  s += _suben(t, 10, 21, 70, (x, y) => `<g transform="translate(${_f(x)},${_f(y)})"><circle cx="-10" r="12" fill="#7FD4F5" ${_o(3)}/><circle cx="10" r="12" fill="#7FD4F5" ${_o(3)}/></g>`, H + 40, -40, 30);
  return s + _caen(t, 6, 37, 50, (x, y) => `<g transform="translate(${_f(x)},${_f(y)})"><circle cx="-16" r="10" fill="#B9B4C8" ${_o(3)}/><circle r="12" fill="#5E6475" ${_o(3)}/><circle cx="16" r="10" fill="#B9B4C8" ${_o(3)}/></g>`);
}
function estomagoDentro(t) {
  let s = _bandas(['#C9667A', '#C05E72', '#B8566A', '#AE4E62'], 0, H);
  for (let i = 0; i < 8; i++) { let d = `M-40,${150 + i * 150}`; for (let x = -40; x <= W + 40; x += 40) d += ` Q${x + 20},${_f(150 + i * 150 + Math.sin(x * .01 + i + t * .8) * 40 - 30)} ${x + 40},${_f(150 + i * 150 + Math.sin((x + 40) * .01 + i + t * .8) * 40)}`; s += `<path d="${d}" stroke="#E08A9A" stroke-width="22" fill="none" opacity=".55"/>`; } // pliegues (rugosidades)
  // ácido burbujeante abajo
  s += _ola(1250, 22, '#C9D85A', t * 1.5, 1, .01, true);
  s += `<rect x="-20" y="1300" width="${W + 40}" height="640" fill="#B8C84A" opacity=".5"/>`;
  s += _suben(t, 24, 3, 90, (x, y, r) => _burbuja(x, y, 8 + r * 20, .8), H + 40, 1240, 20);
  // trocitos de comida flotando
  [[260, 1320, '#E8A04A'], [700, 1360, '#7CC26A'], [480, 1420, '#F2D9A6']].forEach(([x, y, c], i) => s += G(x, y + Math.sin(t * 1.5 + i) * 14, 1, `<path d="M-40,-20 L30,-30 L46,10 L-10,30 L-44,14Z" fill="${c}" ${_o(4)}/>`, Math.sin(t + i) * 10));
  return s + `<text x="880" y="1700" font-family="Archivo Black" font-size="64" fill="#FBF4E6" opacity=".18">pH 2</text>`;
}
function redNeuronal(t) {
  let s = _bandas(['#2A1E46', '#30224E', '#372656', '#3E2A5E'], 0, H);
  const N = []; const r = rnd(12); for (let i = 0; i < 16; i++) N.push([80 + r() * 920, 120 + r() * 1700]);
  let conex = ''; N.forEach(([x, y], i) => { const [x2, y2] = N[(i * 7 + 3) % N.length], [x3, y3] = N[(i + 1) % N.length];
    for (const [a, b] of [[x2, y2], [x3, y3]]) { conex += `<path d="M${_f(x)},${_f(y)} Q${_f((x + a) / 2 + 60)},${_f((y + b) / 2 - 60)} ${_f(a)},${_f(b)}" stroke="#7E6AA6" stroke-width="6" fill="none"/>`;
      const k = _wrap(t * .6 + i * .13, 1); const qx = (1 - k) * (1 - k) * x + 2 * (1 - k) * k * ((x + a) / 2 + 60) + k * k * a, qy = (1 - k) * (1 - k) * y + 2 * (1 - k) * k * ((y + b) / 2 - 60) + k * k * b;
      conex += `<circle cx="${_f(qx)}" cy="${_f(qy)}" r="22" fill="url(#glow)"/><circle cx="${_f(qx)}" cy="${_f(qy)}" r="6" fill="#F7E27A"/>`; } });
  s += conex;
  N.forEach(([x, y], i) => { const b = .5 + .5 * Math.sin(t * 2 + i); s += `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(60 + b * 20)}" fill="url(#glow)" opacity="${_f(.2 + b * .3)}"/>`
    + `<path d="M${_f(x - 30)},${_f(y)} Q${_f(x - 30)},${_f(y - 32)} ${_f(x)},${_f(y - 32)} Q${_f(x + 34)},${_f(y - 30)} ${_f(x + 30)},${_f(y + 4)} Q${_f(x + 26)},${_f(y + 34)} ${_f(x - 4)},${_f(y + 30)} Q${_f(x - 32)},${_f(y + 28)} ${_f(x - 30)},${_f(y)}Z" fill="#B079C9" ${_o(5)}/><circle cx="${_f(x)}" cy="${_f(y)}" r="10" fill="#E6C2F2"/>`; });
  return s;
}
function intestinoDentro(t) {
  let s = _bandas(['#E8A39A', '#E4978F', '#DF8B84', '#DA7F79'], 0, H);
  // vellosidades (dedos) a los lados y abajo que se mecen
  const vello = (x, y, h, a, i) => { const sw = Math.sin(t * 1.4 + i) * 8; return `<g transform="translate(${x},${y}) rotate(${_f(a + sw)})"><path d="M-26,0 L-26,${-h} Q-26,${-h - 30} 0,${-h - 30} Q26,${-h - 30} 26,${-h} L26,0Z" fill="#F2B7A8" ${_o(5)}/><path d="M-6,-10 L-6,${-h} M8,-10 L8,${-h + 10}" stroke="#D9645A" stroke-width="4" opacity=".6"/></g>`; };
  for (let i = 0; i < 12; i++) s += vello(i * 95 + 20, 1920, 260 + (i % 3) * 60, 0, i);
  for (let i = 0; i < 12; i++) s += vello(i * 95 + 60, 0, 200 + (i % 2) * 70, 180, i + 3);
  for (let i = 0; i < 9; i++) s += vello(i * 120 + 40, 1500, 160, 0, i + 7);
  // nutrientes que pasan
  s += _caen(t, 14, 55, 0, (x, y, r, i) => { const xx = _wrap(r * W + t * 120, W + 100) - 50, yy = 500 + r * 700; return `<g transform="translate(${_f(xx)},${_f(yy)}) rotate(${_f(t * 60 + i * 30)})">${i % 3 === 0 ? `<path d="M-14,-12 L14,-12 L20,8 L0,20 L-20,8Z" fill="#F2C14E" ${_o(3)}/>` : i % 3 === 1 ? `<circle r="12" fill="#7CC26A" ${_o(3)}/>` : `<rect x="-14" y="-10" width="28" height="20" rx="6" fill="#9EC9F0" ${_o(3)}/>`}</g>`; }, 0, 1, 0);
  return s;
}
function bocaDentro(t) {
  let s = `<rect width="${W}" height="${H}" fill="#7A2E3A"/>`;
  const ab = .5 + .5 * Math.sin(t * .9);
  // paladar y dientes de arriba
  s += `<path d="M-40,-40 L1120,-40 L1120,${_f(420 - ab * 60)} Q540,${_f(560 - ab * 60)} -40,${_f(420 - ab * 60)}Z" fill="#C9667A" ${_o(6)}/>`;
  for (let i = 0; i < 8; i++) { const x = 90 + i * 128, y = 470 - ab * 60 + Math.sin((i - 3.5) * .4) * -30 + 30; s += `<path d="M${x - 52},${_f(y - 90)} L${x + 52},${_f(y - 90)} L${x + 50},${_f(y)} Q${x},${_f(y + 34)} ${x - 50},${_f(y)}Z" fill="#FBF8F0" ${_o(5)}/>`; }
  // lengua
  s += `<path d="M-40,${H + 40} L-40,1300 Q100,${_f(1050 + ab * 60)} 540,${_f(1040 + ab * 60)} Q980,${_f(1050 + ab * 60)} 1120,1300 L1120,${H + 40}Z" fill="#E08A9A" ${_o(6)}/><path d="M540,${_f(1100 + ab * 60)} L540,1600" stroke="#C9667A" stroke-width="10"/>`;
  const r = rnd(2); for (let i = 0; i < 30; i++) s += `<circle cx="${_f(80 + r() * 920)}" cy="${_f(1180 + ab * 60 + r() * 500)}" r="6" fill="#EEA9B4"/>`;
  for (let i = 0; i < 8; i++) { const x = 90 + i * 128, y = 1360 + ab * 60 - Math.sin((i - 3.5) * .4) * -30; s += `<path d="M${x - 50},${_f(y + 80)} L${x + 50},${_f(y + 80)} L${x + 48},${_f(y)} Q${x},${_f(y - 30)} ${x - 48},${_f(y)}Z" fill="#FBF8F0" ${_o(5)}/>`; }
  // campanilla y garganta
  s += `<ellipse cx="540" cy="820" rx="150" ry="200" fill="#4A1A26"/><path d="M510,${_f(500 - ab * 60)} Q540,${_f(720 - ab * 30)} 570,${_f(500 - ab * 60)}" fill="#C9667A" ${_o(5)}/><circle cx="540" cy="${_f(700 - ab * 30)}" r="26" fill="#D97F8E" ${_o(5)}/>`;
  return s + _caen(t, 8, 71, 80, (x, y, q) => _burbuja(x, y, 6 + q * 10, .5), 600, 1300, 20);
}
function huesoDentro(t) {
  let s = _bandas(['#F3E6CF', '#EFDFC4', '#EBD8BA', '#E7D1AF'], 0, H);
  // hueso esponjoso: celdas con médula roja
  const r = rnd(66); for (let i = 0; i < 42; i++) { const x = r() * W, y = r() * H, rx = 40 + r() * 70, ry = 30 + r() * 60;
    s += `<ellipse cx="${_f(x)}" cy="${_f(y)}" rx="${_f(rx)}" ry="${_f(ry)}" fill="${r() < .5 ? '#E08A7A' : '#EBA08A'}" ${_o(4)} transform="rotate(${_f(r() * 180)} ${_f(x)} ${_f(y)})"/>`; }
  // células sanguíneas nuevas saliendo de la médula
  return s + _suben(t, 14, 8, 60, (x, y, q, i) => i % 4 === 0 ? `<circle cx="${_f(x)}" cy="${_f(y)}" r="20" fill="#F4F1EA" ${_o(3)}/><circle cx="${_f(x - 4)}" cy="${_f(y - 2)}" r="7" fill="#B079C9"/>` : `<ellipse cx="${_f(x)}" cy="${_f(y)}" rx="20" ry="14" fill="#C9534A" ${_o(3)}/><ellipse cx="${_f(x)}" cy="${_f(y)}" rx="9" ry="5" fill="#A93D37"/>`, H + 40, -40, 30);
}
function celulaDentro(t) {
  let s = _bandas(['#CDEAD8', '#C2E4CF', '#B7DEC6', '#ACD8BD'], 0, H);
  // núcleo gigante al fondo
  s += `<circle cx="760" cy="520" r="360" fill="#B79AD9" ${_o(6)}/><circle cx="760" cy="520" r="330" fill="#C8B0E2"/><circle cx="820" cy="470" r="110" fill="#9B7AD9" ${_o(4)}/>`;
  for (let i = 0; i < 8; i++) s += `<path d="M${560 + i * 50},${380 + (i % 3) * 60} q30,-30 60,0 t60,0" stroke="#7E5AB8" stroke-width="6" fill="none"/>`; // cromatina
  // mitocondrias
  const mito = (x, y, k, a) => G(x, y, k, `<ellipse rx="110" ry="50" fill="#F29B6A" ${_o(5)}/><path d="M-80,0 Q-70,-30 -55,0 Q-40,30 -25,0 Q-10,-30 5,0 Q20,30 35,0 Q50,-30 65,0 Q75,20 85,0" stroke="#C9683A" stroke-width="7" fill="none"/>`, a + Math.sin(t + x) * 4);
  s += mito(220, 980, 1, 20) + mito(780, 1180, .9, -30) + mito(300, 1560, 1.1, 10);
  // retículo
  for (let i = 0; i < 4; i++) s += `<path d="M${100 + i * 30},${1250 + i * 40} q80,-60 160,0 t160,0 t160,0" stroke="#5FA8A0" stroke-width="14" fill="none" opacity=".7"/>`;
  // ribosomas y vesículas
  s += _caen(t, 30, 18, 20, (x, y) => `<circle cx="${_f(x)}" cy="${_f(y)}" r="7" fill="#5E6475"/>`, -20, H + 20, 20);
  [[900, 1550, 50], [560, 1700, 34], [120, 420, 44]].forEach(([x, y, r0], i) => s += `<circle cx="${x}" cy="${_f(y + Math.sin(t + i) * 20)}" r="${r0}" fill="#F2C14E" fill-opacity=".6" ${_o(4)}/>`);
  return s;
}
function arteriaTunel(t) {
  let s = `<rect width="${W}" height="${H}" fill="#5A1E2A"/>`;
  // anillos que se acercan (túnel en perspectiva)
  for (let i = 9; i >= 0; i--) { const k = _wrap(i / 10 + t * .25, 1), r = 30 + Math.pow(k, 2.2) * 1400;
    s += `<ellipse cx="540" cy="900" rx="${_f(r)}" ry="${_f(r * 1.25)}" fill="${i % 2 ? '#7A2836' : '#86303C'}" stroke="#A84A54" stroke-width="${_f(4 + k * 20)}" opacity="${_f(.4 + k * .6)}"/>`; }
  s += `<circle cx="540" cy="900" r="60" fill="url(#glow)" opacity=".4"/>`;
  // glóbulos que vienen hacia la cámara
  const r = rnd(33); for (let i = 0; i < 14; i++) { const a = r() * 6.283, k = _wrap(r() + t * .35, 1), d = Math.pow(k, 2) * 900, sc = .1 + Math.pow(k, 2) * 1.6;
    s += `<g transform="translate(${_f(540 + Math.cos(a) * d)},${_f(900 + Math.sin(a) * d * 1.2)}) rotate(${_f(a * 57 + t * 40)}) scale(${_f(sc)})" opacity="${_f(Math.min(1, k * 3))}"><ellipse rx="60" ry="44" fill="#C9534A" ${_o(5)}/><ellipse rx="28" ry="18" fill="#A93D37"/></g>`; }
  return s;
}
function vistaMicroscopio(t) {
  let s = `<rect width="${W}" height="${H}" fill="#2B2530"/>`;
  s += `<circle cx="540" cy="860" r="500" fill="#E6F2D6"/><circle cx="540" cy="860" r="500" fill="#CFE6B8" opacity=".5"/>`;
  s += `<clipPath id="mic4"><circle cx="540" cy="860" r="500"/></clipPath><g clip-path="url(#mic4)">`;
  const bac = (x, y, k, a, col) => G(x, y, k, `<rect x="-60" y="-22" width="120" height="44" rx="22" fill="${col}" ${_o(4)}/><path d="M60,0 q20,-14 34,0 t30,0" stroke="${INK}" stroke-width="3" fill="none"/><circle cx="-20" cy="-4" r="6" fill="#4A8A48" opacity=".6"/><circle cx="16" cy="6" r="5" fill="#4A8A48" opacity=".6"/>`, a);
  const r = rnd(4); for (let i = 0; i < 12; i++) { const x = 140 + r() * 800 + Math.sin(t * .7 + i) * 40, y = 460 + r() * 800 + Math.cos(t * .6 + i) * 30;
    s += i % 3 === 0 ? G(x, y, .8, `<circle r="44" fill="#F2C14E" fill-opacity=".7" ${_o(4)}/><circle r="16" fill="#E8843A"/>`) : bac(x, y, .8 + r() * .4, r() * 180 + t * 20 * (r() - .5), i % 2 ? '#9ED07A' : '#7FC3B0'); }
  s += `<circle cx="540" cy="860" r="500" fill="none" stroke="#FBF4E6" stroke-width="40" opacity=".08"/></g>`;
  s += `<circle cx="540" cy="860" r="500" fill="none" stroke="#5E6475" stroke-width="30"/><circle cx="540" cy="860" r="500" fill="none" ${_o(6)}/>`;
  s += `<path d="M540,330 L540,390 M540,1330 L540,1390 M10,860 L70,860 M1010,860 L1070,860" stroke="#9EA3B5" stroke-width="6"/>`;
  s += big('x 1000', 540, 1500, 64, '#F2C14E', 10);
  return s;
}

// ===================== ESPACIO Y FUTURO =====================
function lunaSuperficie(t) {
  let s = `<rect width="${W}" height="${H}" fill="#10142E"/>` + _capasEstrellas(t, .3, 21);
  s += G(760, 520, 1, planetaHD('tierra', 170, t));
  s += `<path d="M-40,${H + 40} L-40,1250 Q200,1180 420,1230 Q700,1300 1120,1200 L1120,${H + 40}Z" fill="#B9B4C8" ${_o(6)}/>`;
  s += `<path d="M-40,${H + 40} L-40,1450 Q300,1400 600,1440 T1120,1420 L1120,${H + 40}Z" fill="#CFCAD9" ${_o(6)}/>`;
  for (const [x, y, k] of [[200, 1320, 70], [760, 1300, 50], [480, 1620, 110], [920, 1720, 80], [140, 1780, 60]]) s += _crater(x, y, k, '#A39EB5', '#E6E2EE');
  s += G(820, 1440, 1, `<path d="M0,0 L0,-220" stroke="#9EA3B5" stroke-width="8"/><path d="M0,-220 L120,-220 L120,-150 L0,-150Z" fill="#FBF8F0" ${_o(4)}/><path d="M0,-200 L120,-200 M0,-180 L120,-180 M0,-160 L120,-160" stroke="#D9645A" stroke-width="6"/><rect x="0" y="-220" width="50" height="40" fill="#4F8FD6"/>`);
  return s + `<path d="M300,1520 l20,8 l-6,14 l20,6 M380,1560 l20,8 l-6,14 l20,6" stroke="#9E99B0" stroke-width="6" fill="none"/>`;
}
function estacionInterior(t) {
  let s = `<rect width="${W}" height="${H}" fill="#C9CBD3"/>`;
  // paredes con paneles y cables
  for (let i = 0; i < 6; i++) s += `<rect x="20" y="${60 + i * 300}" width="200" height="260" rx="14" fill="#B9BCC6" ${_o(4)}/><rect x="860" y="${60 + i * 300}" width="200" height="260" rx="14" fill="#B9BCC6" ${_o(4)}/>`;
  for (let i = 0; i < 10; i++) s += `<circle cx="${70 + (i % 2) * 80}" cy="${120 + i * 160}" r="10" fill="${['#6DB37A', '#D9645A', '#F2C14E'][i % 3]}" opacity="${(.5 + .5 * Math.sin(t * 5 + i)).toFixed(2)}"/>`;
  s += `<path d="M240,0 L240,${H} M840,0 L840,${H}" stroke="#9EA3B5" stroke-width="16"/><path d="M240,200 Q540,300 840,200" stroke="#D9645A" stroke-width="8" fill="none"/><path d="M240,260 Q540,380 840,260" stroke="#4F8FD6" stroke-width="8" fill="none"/>`;
  s += `<rect x="260" y="380" width="560" height="560" rx="280" fill="#10142E" ${_o(6)}/><clipPath id="vent4"><rect x="260" y="380" width="560" height="560" rx="280"/></clipPath><g clip-path="url(#vent4)">${_capasEstrellas(t, .5, 9)}${G(540, 1200, 1, planetaHD('tierra', 460, t))}</g><rect x="260" y="380" width="560" height="560" rx="280" fill="none" stroke="#9EA3B5" stroke-width="22"/>`;
  // objetos flotando sin gravedad
  const flota = (x, y, a, d, i) => G(x + Math.sin(t * .6 + i) * 40, y + Math.cos(t * .5 + i) * 40, 1, d, a + t * 15 * (i % 2 ? 1 : -1));
  s += flota(380, 1150, 10, `<rect x="-40" y="-60" width="80" height="120" rx="10" fill="#F4F1EA" ${_o(4)}/><path d="M-26,-30 L26,-30 M-26,-6 L26,-6 M-26,18 L10,18" stroke="#9EA3B5" stroke-width="5"/>`, 0)
    + flota(700, 1250, -20, `<path d="M-14,-50 L14,-50 L14,-30 Q30,-20 30,0 L30,50 L-30,50 L-30,0 Q-30,-20 -14,-30Z" fill="#7FD4F5" ${_o(4)}/>`, 1)
    + flota(540, 1600, 30, `<circle r="34" fill="#E9914F" ${_o(4)}/><path d="M-34,0 Q0,-14 34,0" stroke="#C66A33" stroke-width="5" fill="none"/>`, 2)
    + flota(300, 1700, 0, `<path d="M-50,-10 L50,-10 L40,10 L-40,10Z" fill="#5E6475" ${_o(4)}/><circle r="10" fill="#F2C14E"/>`, 3);
  return s + `<rect x="-20" y="1840" width="${W + 40}" height="100" fill="#9EA3B5" ${_o(5)}/>`;
}
function anillosSaturno(t) {
  let s = `<rect width="${W}" height="${H}" fill="#120F2A"/>` + _capasEstrellas(t, .4, 31);
  s += G(540, 650, 1, planetaHD('saturno', 260, t));
  // anillo en primer plano lleno de rocas y hielo que pasan
  s += `<path d="M-40,1250 Q540,1150 1120,1250 L1120,1900 Q540,1800 -40,1900Z" fill="#C9B07A" opacity=".25"/>`;
  const r = rnd(41); for (let i = 0; i < 40; i++) { const y = 1200 + r() * 700, k = .3 + (y - 1200) / 700 * 1.2, x = _wrap(r() * (W + 300) + t * 60 * k, W + 300) - 150;
    s += G(x, y, k, r() < .5 ? `<path d="M-30,-10 L-10,-28 L22,-22 L32,6 L10,26 L-24,18Z" fill="#B8A684" ${_o(4)}/>` : `<path d="M-24,-14 L0,-30 L26,-10 L18,20 L-16,22Z" fill="#E6F0F8" ${_o(4)}/>`, r() * 180 + t * 20); }
  return s;
}
function superficieSol(t) {
  let s = _bandas(['#3A1430', '#5A1E30', '#7A2A30'], 0, 700);
  s += `<path d="M-40,${H + 40} L-40,900 Q540,700 1120,900 L1120,${H + 40}Z" fill="#D9642A" ${_o(6)}/>`;
  const r = rnd(7); for (let i = 0; i < 26; i++) { const x = r() * W, y = 920 + r() * 1000, rr = 40 + r() * 60, b = .5 + .5 * Math.sin(t * 2 + i);
    s += `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(rr)}" fill="${b > .5 ? '#F29B3A' : '#E8843A'}" stroke="#C0542A" stroke-width="4" opacity=".75"/>`; } // granulación
  // fulguraciones / protuberancias
  const arco = (x0, x1, h, ph) => { const k = .7 + .3 * Math.sin(t * 1.2 + ph); return `<path d="M${x0},${_f(880 - (x0 - 540) ** 2 / 3000)} Q${(x0 + x1) / 2},${_f(880 - h * k)} ${x1},${_f(880 - (x1 - 540) ** 2 / 3000)}" stroke="#F9D96A" stroke-width="40" fill="none" opacity=".35"/><path d="M${x0},${_f(880 - (x0 - 540) ** 2 / 3000)} Q${(x0 + x1) / 2},${_f(880 - h * k)} ${x1},${_f(880 - (x1 - 540) ** 2 / 3000)}" stroke="#F2843A" stroke-width="18" fill="none"/>`; };
  s += arco(150, 450, 600, 0) + arco(620, 950, 800, 2);
  return s + _suben(t, 16, 4, 120, (x, y, q) => `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(3 + q * 5)}" fill="#F9E3A0" opacity=".7"/>`, 1100, 100, 30) + `<rect width="${W}" height="${H}" fill="#F2843A" opacity="${(.05 + .03 * Math.sin(t * 2)).toFixed(3)}"/>`;
}
function rejillaFuturo(t) {
  let s = _bandas(['#1A0F3A', '#2A1248', '#3E1656', '#541A60'], 0, 1100);
  s += `<circle cx="540" cy="900" r="320" fill="#F29BC4"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="200" y="${820 + i * 30}" width="680" height="${6 + i * 3}" fill="#2A1248"/>`;
  s += `<rect x="-20" y="1100" width="${W + 40}" height="840" fill="#1A0F3A"/>`;
  for (let i = -10; i <= 10; i++) s += `<path d="M540,1100 L${540 + i * 260},1920" stroke="#7FD4F5" stroke-width="3" opacity=".8"/>`;
  for (let i = 0; i < 10; i++) { const k = _wrap(i / 10 + t * .4, 1), y = 1100 + Math.pow(k, 2) * 820; s += `<path d="M-20,${_f(y)} L${W + 20},${_f(y)}" stroke="#7FD4F5" stroke-width="${_f(1 + k * 4)}" opacity="${_f(.3 + k * .7)}"/>`; }
  s += `<path d="M-20,1100 L${W + 20},1100" stroke="#F29BC4" stroke-width="6"/>`;
  return s + _capasEstrellas(t, .2, 88).replace(/fill="#FBF4E6"/g, 'fill="#F9E3F2"');
}

// Lista para catálogos y menús: [nombre, función, grupo]
const ESCENARIOS_V4 = [
  ['bosquePinos', bosquePinos, 'naturaleza'], ['playa', playa, 'naturaleza'], ['arrecife', arrecife, 'naturaleza'], ['abismo', abismo, 'naturaleza'], ['cueva', cueva, 'naturaleza'],
  ['volcan', volcan, 'naturaleza'], ['glaciar', glaciar, 'naturaleza'], ['cuevaHielo', cuevaHielo, 'naturaleza'], ['montanas', montanas, 'naturaleza'], ['sabana', sabana, 'naturaleza'],
  ['dunas', dunas, 'naturaleza'], ['tormenta', tormenta, 'naturaleza'], ['arcoiris', arcoiris, 'naturaleza'], ['campoFlores', campoFlores, 'naturaleza'], ['granja', granja, 'naturaleza'],
  ['cascada', cascada, 'naturaleza'], ['pantano', pantano, 'naturaleza'], ['bosqueOtono', bosqueOtono, 'naturaleza'], ['bosqueNoche', bosqueNoche, 'naturaleza'], ['sobreNubes', sobreNubes, 'naturaleza'],
  ['ciudadDia', ciudadDia, 'lugares'], ['ciudadNoche', ciudadNoche, 'lugares'], ['salonClases', salonClases, 'lugares'], ['biblioteca', biblioteca, 'lugares'], ['museo', museo, 'lugares'],
  ['hospital', hospital, 'lugares'], ['gimnasio', gimnasio, 'lugares'], ['estadio', estadio, 'lugares'], ['supermercado', supermercado, 'lugares'], ['parqueJuegos', parqueJuegos, 'lugares'],
  ['taller', taller, 'lugares'], ['observatorio', observatorio, 'lugares'], ['carretera', carretera, 'lugares'], ['calleMexicana', calleMexicana, 'lugares'], ['escenarioShow', escenarioShow, 'lugares'],
  ['prehistoria', prehistoria, 'lugares'],
  ['alveolos', alveolos, 'cuerpo'], ['estomagoDentro', estomagoDentro, 'cuerpo'], ['redNeuronal', redNeuronal, 'cuerpo'], ['intestinoDentro', intestinoDentro, 'cuerpo'], ['bocaDentro', bocaDentro, 'cuerpo'],
  ['huesoDentro', huesoDentro, 'cuerpo'], ['celulaDentro', celulaDentro, 'cuerpo'], ['arteriaTunel', arteriaTunel, 'cuerpo'], ['vistaMicroscopio', vistaMicroscopio, 'cuerpo'],
  ['lunaSuperficie', lunaSuperficie, 'espacio'], ['estacionInterior', estacionInterior, 'espacio'], ['anillosSaturno', anillosSaturno, 'espacio'], ['superficieSol', superficieSol, 'espacio'], ['rejillaFuturo', rejillaFuturo, 'espacio'],
];
