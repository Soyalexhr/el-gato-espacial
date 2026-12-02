// Vehículos del gato (v4): el gato va montado y sigue gesticulando mientras explica.
// Uso:  enVehiculo(t, 'carrito', { look: 'piloto', eye: 'big', arms: 'wave' })      → SVG centrado en (0,0), ~500 px de ancho
//       G(x, y, escala, enVehiculo(t, 'avioneta', gestos, { sinMovimiento: true }))
//       viaje(t, [[t0, x, y, escala], [t1, x, y, escala], ...], 'cohete', gestos)  → lo mueve por la pantalla y lo inclina hacia donde va
// Tipos (VEHICULOS_V4): carrito, convertible, avioneta, cohete, ovni, submarino, globo, helicoptero, velero, patineta, scooter, tren, jetpack
// Requiere base.js, gato.mjs, escenarios_v4.js y utileria_v4.js. Catálogo: compartido/muestras/v4_vehiculos.png

const _rueda = (x, y, r, t, vel = 1, col = '#3A3046') => `<g transform="translate(${x},${y}) rotate(${_f(t * 360 * vel)})">${_C(0, 0, r, col, 5)}${_C(0, 0, r * .5, '#C9CBD3', 4)}${_L(`M${-r * .5},0 L${r * .5},0 M0,${-r * .5} L0,${r * .5}`, INK, 4)}</g>`;
const _humo = (t, x, y, dir = -1, n = 4, col = '#E6E2DA') => Array.from({ length: n }, (_, i) => { const k = _wrap(t * 1.4 + i / n, 1); return `<circle cx="${_f(x + dir * k * 120)}" cy="${_f(y - k * 40)}" r="${_f(10 + k * 26)}" fill="${col}" ${_o(3)} opacity="${_f(.9 - k * .9)}"/>`; }).join('');
const _helice = (t, x, y, r, vertical = true) => { const k = Math.abs(Math.cos(t * 40)); return vertical ? _E(x, y, 10, _f(r * (.2 + .8 * k)), '#C9CBD3', 4) + `<ellipse cx="${x}" cy="${y}" rx="14" ry="${r}" fill="#FBF4E6" opacity=".18"/>` : _E(x, y, _f(r * (.2 + .8 * k)), 8, '#C9CBD3', 4) + `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="12" fill="#FBF4E6" opacity=".18"/>`; };
const _fuego = (t, x, y, ang = 0, largo = 120) => { const f = 1 + .18 * Math.sin(t * 30) + .1 * Math.sin(t * 47); return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${f.toFixed(2)},1)"><path d="M0,-34 Q${-largo * .6},-30 ${-largo},0 Q${-largo * .6},30 0,34Z" fill="#F29B3A" ${_o(4)}/><path d="M0,-18 Q${-largo * .4},-16 ${-largo * .62},0 Q${-largo * .4},16 0,18Z" fill="#F9E38A"/></g>`; };

const VEH = {
  carrito: { gato: [-20, -40, .9], mueve: t => [0, Math.abs(Math.sin(t * 9)) * -4, Math.sin(t * 3) * 1.5],
    atras: t => _humo(t, -250, 60) + _R(-110, -60, 60, 110, 14, '#3A3046'),
    frente: t => _P('M-230,70 Q-230,10 -160,10 L-70,10 Q-40,36 10,36 L150,36 Q236,36 236,80 L236,104 L-230,104Z', '#D9645A') + _br('M-200,30 L-90,30', 7) + _C(-120, 62, 26, '#FBF8F0', 4) + big('1', -120, 78, 40, '#D9645A', 0)
      + _T('M60,40 L90,-10', '#5E6475', 8) + `<ellipse cx="92" cy="-14" rx="30" ry="10" fill="none" ${_o(9)}/>` + _rueda(-150, 112, 52, t, 1.6) + _rueda(160, 112, 46, t, 1.8) + _R(170, 20, 60, 16, 6, '#F2C14E', 3) },
  convertible: { gato: [-30, -50, .85], mueve: t => [0, Math.sin(t * 7) * 2, 0],
    atras: t => _humo(t, -290, 70, -1, 3) + _P('M-150,-10 Q-150,-70 -90,-70 L-60,-70 L-60,40 L-150,40Z', '#B04A44'),
    frente: t => _P('M-280,90 Q-286,20 -200,10 L-60,4 Q0,30 60,10 L120,-30 L140,-30 L150,16 Q270,24 290,70 L290,110 L-280,110Z', '#4F8FD6') + _P('M120,-30 L150,-90 L164,-86 L140,-30Z', '#CFEAF3', 4) + _L('M-260,60 L270,60', '#3A6FAE', 6) + _br('M-240,30 L-80,26', 7) + _C(270, 50, 12, '#F9E38A', 4) + _rueda(-170, 116, 52, t, 1.4) + _rueda(180, 116, 52, t, 1.4) },
  avioneta: { gato: [10, -80, .78], mueve: t => [0, Math.sin(t * 2) * 12, Math.sin(t * 2 + 1) * 3],
    atras: t => _P('M-140,-130 L240,-130 L240,-110 L-140,-110Z', '#F2C14E') + _L('M-80,-110 L-80,-20 M180,-110 L180,-20', INK, 7) + _P('M-300,-30 L-330,-140 L-270,-140 L-230,-30Z', '#D9645A'),
    frente: t => _P('M-300,-40 Q-200,-60 -60,-30 L60,-30 Q130,-60 250,-40 Q300,-20 300,10 Q300,50 230,60 L-200,40 Q-300,30 -300,-40Z', '#D9645A') + _P('M-60,-30 Q0,-10 60,-30 L60,-16 Q0,6 -60,-16Z', '#B04A44', 0)
      + _P('M-160,10 L260,10 L260,34 L-160,34Z', '#F2C14E') + _br('M-240,-30 L-80,-24', 8) + _C(-130, -8, 22, '#FBF8F0', 4) + big('7', -130, 6, 30, '#D9645A', 0) + _R(296, -30, 26, 70, 8, '#5E6475') + _helice(t, 330, 6, 110)
      + _L('M60,50 L40,110 M180,50 L190,110', INK, 7) + _rueda(40, 120, 26, t, 0) + _rueda(190, 120, 26, t, 0) },
  cohete: { gato: [40, -120, .7], mueve: t => [Math.sin(t * 13) * 2, Math.sin(t * 2.4) * 10, -3 + Math.sin(t * 1.6) * 2],
    atras: t => _fuego(t, -280, 10, 0, 220) + _E(40, -60, 110, 104, '#CFEAF3', 5),
    frente: t => `<ellipse cx="40" cy="-60" rx="110" ry="104" fill="#CFEAF3" opacity=".25"/>` + _br('M-30,-120 Q-10,-150 30,-160', 9) + _P('M-280,-40 L180,-40 Q300,-40 360,10 Q300,60 180,60 L-280,60Z', '#FBF8F0') + _P('M300,-16 Q340,0 360,10 Q340,20 300,36 Q290,10 300,-16Z', '#D9645A', 4)
      + _P('M-280,-40 L-330,-110 L-200,-40Z M-280,60 L-330,130 L-200,60Z', '#D9645A') + _L('M-120,-40 L-120,60 M120,-40 L120,60', '#D9D3C6', 5) + [-60, 0, 60].map(x => _C(x + 140, 10, 14, '#4F8FD6', 4)).join('') + _br('M-260,-20 L160,-20', 7) + _R(-290, -30, 20, 80, 6, '#5E6475') },
  ovni: { gato: [0, -90, .7], mueve: t => [Math.sin(t * .9) * 20, Math.sin(t * 2.2) * 14, Math.sin(t * 1.4) * 4],
    atras: t => `<path d="M-90,60 L-180,520 L180,520 L90,60Z" fill="#F9E38A" opacity="${_f(.32 + .1 * Math.sin(t * 5))}"/>` + _E(0, -40, 130, 120, '#CFEAF3', 5),
    frente: t => `<ellipse cx="0" cy="-40" rx="130" ry="120" fill="#CFEAF3" opacity=".28"/>` + _br('M-90,-90 Q-70,-140 -20,-152', 10) + _E(0, 30, 280, 64, '#9EA3B5', 6) + _E(0, 14, 250, 40, '#C9CBD3', 0) + _E(0, 62, 130, 30, '#7A7F90', 5)
      + Array.from({ length: 8 }, (_, i) => { const x = -220 + i * 63, on = Math.sin(t * 8 - i) > 0; return _C(x, 36 + Math.abs(x) * -.06 + 10, 13, on ? ['#F2C14E', '#7FD4F5', '#F29BC4'][i % 3] : '#5E6475', 3); }).join('') },
  submarino: { gato: [-10, -150, .72], mueve: t => [0, Math.sin(t * 1.6) * 10, Math.sin(t * 1.2) * 2],
    atras: t => _suben(t, 6, 3, 60, (x, y, r) => _burbuja(-300 + (x / W) * 120, y, 6 + r * 10, .7), 60, -320, 10),
    frente: t => _R(-90, -110, 160, 120, 20, '#F2C14E') + _L('M30,-110 L30,-230 L80,-230', INK, 12) + _L('M30,-110 L30,-230 L80,-230', '#9EA3B5', 6) + _E(-10, -110, 90, 14, '#D9A030', 4)
      + _P('M-300,40 Q-300,-40 -180,-40 L200,-40 Q320,-40 320,40 Q320,120 200,120 L-180,120 Q-300,120 -300,40Z', '#F2C14E') + [-140, -30, 80, 190].map(x => _C(x, 40, 30, '#7FD4F5', 6) + _br(`M${x - 14},30 Q${x - 8},18 ${x + 4},16`, 5)).join('')
      + _P('M-300,40 L-360,-20 L-350,40 L-360,100Z', '#D9A030') + _helice(t, -372, 40, 50) + _br('M-250,0 L180,-16', 8) },
  globo: { gato: [0, 150, .62], mueve: t => [Math.sin(t * .6) * 16, Math.sin(t * 1.1) * 14, Math.sin(t * .8) * 3],
    atras: t => { let s = ''; const cols = ['#D9645A', '#F2C14E', '#4F8FD6', '#F2C14E', '#D9645A']; for (let i = 0; i < 5; i++) { const x0 = -200 + i * 80; s += `<path d="M0,-470 Q${x0 - 40},-380 ${x0 + 40 * (i < 2 ? -1 : i > 2 ? 1 : 0)},-200 Q${x0 + 40},-20 ${x0 * .3 + 12},40 L${x0 * .3 + 12 + 40 * .3},40 Q${x0 + 120},-20 ${x0 + 80},-200 Q${x0 + 80},-380 0,-470Z" fill="${cols[i]}" ${_o(4)}/>`; }
      return `<path d="M0,-470 Q-240,-470 -240,-210 Q-240,-40 -60,40 L60,40 Q240,-40 240,-210 Q240,-470 0,-470Z" fill="#D9645A" ${_o(6)}/>` + s + _br('M-170,-330 Q-130,-420 -50,-440', 12) + _L('M-60,40 L-80,180 M60,40 L80,180 M0,40 L0,180', INK, 4) + _fuego(t, 0, 90, -90, 60); },
    frente: t => _P('M-110,180 L110,180 L96,300 L-96,300Z', '#C9955E') + _L('M-104,220 L104,220 M-100,260 L100,260 M-50,180 L-46,300 M0,180 L0,300 M50,180 L46,300', '#A8794E', 4) + _R(-120, 170, 240, 24, 10, '#A8794E') },
  helicoptero: { gato: [-20, -60, .72], mueve: t => [Math.sin(t * 1.3) * 8, Math.sin(t * 3) * 8, -4 + Math.sin(t * 1.3) * 3],
    atras: t => _T('M120,10 L380,-20', '#4F8FD6', 34) + _P('M360,-20 L400,-110 L420,-110 L400,-10Z', '#3A6FAE') + _helice(t, 400, -30, 60) + _E(-20, -40, 160, 140, '#CFEAF3', 5),
    frente: t => `<ellipse cx="-20" cy="-40" rx="160" ry="140" fill="#CFEAF3" opacity=".25"/>` + _br('M-130,-100 Q-110,-150 -60,-168', 10) + _P('M-180,40 Q-180,120 -40,120 L120,120 Q200,120 200,40 L200,10 L-180,10Z', '#4F8FD6') + _br('M-150,40 L140,40', 7)
      + _L('M-120,120 L-140,180 M100,120 L120,180 M-200,186 L200,186', INK, 10) + _L('M-200,186 L200,186', '#9EA3B5', 4) + _R(-30, -200, 40, 30, 6, '#5E6475') + _helice(t, -10, -210, 300, false) },
  velero: { gato: [-30, -30, .8], mueve: t => [0, Math.sin(t * 1.5) * 10, Math.sin(t * 1.1) * 5],
    atras: t => _L('M60,60 L60,-440', '#8E6440', 12) + _P(`M70,-420 Q${_f(260 + Math.sin(t * 2) * 20)},-200 70,-10Z`, '#FBF8F0', 5) + _P('M50,-380 Q-120,-220 50,-40Z', '#F2D9A6', 5) + _P('M60,-440 L140,-420 L60,-400Z', '#D9645A', 4),
    frente: t => _P('M-280,40 L300,40 Q260,150 180,160 L-200,160 Q-260,150 -280,40Z', '#A8794E') + _L('M-270,70 L290,70', '#F2C14E', 8) + _br('M-240,56 L240,56', 6) + [-160, -60, 40, 140].map(x => _C(x, 110, 16, '#7FD4F5', 4)).join('') + _L('M-300,168 Q-200,150 -100,168 T100,168 T300,168', '#9EC9F0', 8) },
  patineta: { gato: [0, -110, 1], mueve: t => [Math.sin(t * 1.5) * 6, Math.abs(Math.sin(t * 2.5)) * -10, Math.sin(t * 1.5) * 5],
    atras: t => '',
    frente: t => _P('M-190,10 Q-200,-10 -170,-12 L170,-12 Q200,-10 190,10 Q180,24 150,24 L-150,24 Q-180,24 -190,10Z', '#9B7AD9') + _L('M-160,0 L160,0', '#B79AE6', 6) + _rueda(-110, 46, 22, t, 2, '#F2C14E') + _rueda(110, 46, 22, t, 2, '#F2C14E') },
  scooter: { gato: [-50, -70, .8], mueve: t => [0, Math.sin(t * 8) * 2, Math.sin(t * 2) * 1],
    atras: t => _humo(t, -260, 70, -1, 3),
    frente: t => _P('M-220,80 Q-230,20 -160,10 L-20,10 Q10,30 60,30 L80,-60 L110,-60 L130,40 Q220,50 230,90 L230,110 L-220,110Z', '#7CC26A') + _P('M80,-60 L60,-140 M44,-140 L100,-150', 'none', 0) + _L('M90,-60 L70,-150 M50,-150 L100,-160', INK, 9) + _br('M-190,40 L-30,36', 7)
      + _C(230, 70, 12, '#F9E38A', 4) + _rueda(-150, 118, 44, t, 1.6) + _rueda(170, 118, 44, t, 1.6) },
  tren: { gato: [140, -150, .7], mueve: t => [0, Math.sin(t * 10) * 2, 0],
    atras: t => _humo(t, -120, -330, 1, 5, '#C9CBD3') + _R(-150, -300, 60, 120, 6, '#3A3046') + _R(60, -260, 200, 150, 0, '#F4E6CF', 0),
    frente: t => `<path d="M40,-300 L280,-300 L280,60 L40,60Z M90,-240 L250,-240 L250,-110 L90,-110Z" fill="#D9645A" fill-rule="evenodd" ${_o(6)}/>` + _P('M20,-320 L300,-320 L290,-296 L30,-296Z', '#3A3046') + _P('M-260,-160 L40,-160 L40,60 L-260,60Z', '#4F8FD6') + _P('M-300,-130 Q-300,-170 -260,-170 L-260,60 L-300,60Z', '#3A3046')
      + _C(-300, -50, 28, '#F9E38A', 5) + _P('M-330,60 L-260,110 L-330,110Z', '#9EA3B5') + _R(-270, 40, 560, 30, 6, '#3A3046') + [-200, -80, 60, 200].map((x, i) => _rueda(x, 110, i % 3 === 2 || i === 3 ? 56 : 40, t, 1.2, '#D9645A')).join('') + _L('M-200,110 L200,110', '#C9CBD3', 10) + _br('M-240,-140 L20,-140', 7) },
  jetpack: { gato: [0, -40, 1], mueve: t => [Math.sin(t * 1.2) * 16, Math.sin(t * 3) * 10 - 10, Math.sin(t * 1.2) * 6],
    atras: t => _R(-90, -60, 70, 150, 26, '#9EA3B5') + _R(20, -60, 70, 150, 26, '#9EA3B5') + _br('M-74,-40 L-74,60', 6) + _br('M36,-40 L36,60', 6) + _fuego(t, -55, 100, -90, 150) + _fuego(t, 55, 100, -90, 150) + _R(-30, -50, 60, 40, 8, '#D9645A'),
    frente: t => '' },
};
const VEHICULOS_V4 = [['carrito', 'carrito'], ['auto convertible', 'convertible'], ['avioneta (hélice)', 'avioneta'], ['cohete', 'cohete'], ['ovni', 'ovni'], ['submarino', 'submarino'], ['globo aerostático', 'globo'],
  ['helicóptero', 'helicoptero'], ['velero', 'velero'], ['patineta', 'patineta'], ['scooter', 'scooter'], ['tren', 'tren'], ['jetpack', 'jetpack']];

function enVehiculo(t, tipo, gestos = {}, opc = {}) {
  const V = VEH[tipo]; if (!V) return '';
  const [gx, gy, gs] = V.gato, [mx, my, mr] = opc.sinMovimiento ? [0, 0, 0] : V.mueve(t);
  const gato = G(gx, gy, gs, cat({ look: 'piloto', fur: 'orange', filter: typeof boil === 'function' ? boil(t) : 'wob1', ...gestos }));
  return `<g transform="translate(${_f(mx)},${_f(my)}) rotate(${_f(mr)})">${V.atras(t)}${gato}${V.frente(t)}</g>`;
}
// Recorre una trayectoria [[t, x, y, escala], ...] con suavizado; voltea el vehículo si va hacia la izquierda e inclina en subidas
function viaje(t, puntos, tipo, gestos = {}, opc = {}) {
  let i = 0; while (i < puntos.length - 2 && t > puntos[i + 1][0]) i++;
  const [t0, x0, y0, s0] = puntos[i], [t1, x1, y1, s1] = puntos[Math.min(i + 1, puntos.length - 1)];
  const k = t1 > t0 ? eio(cl((t - t0) / (t1 - t0))) : 1, x = mix(x0, x1, k), y = mix(y0, y1, k), s = mix(s0, s1, k);
  const dir = x1 < x0 ? -1 : 1, incl = cl(Math.atan2(y1 - y0, Math.abs(x1 - x0) + 1) * 57.3 * .35, -18, 18) * (k > 0 && k < 1 ? 1 : 0);
  return `<g transform="translate(${_f(x)},${_f(y)}) rotate(${_f(incl * dir)}) scale(${_f(s * dir)},${_f(s)})">${enVehiculo(t, tipo, gestos, opc)}</g>`;
}
