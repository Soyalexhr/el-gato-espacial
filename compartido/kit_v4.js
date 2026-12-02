// Kit v4: efectos y transiciones nuevas. Todo es función pura del tiempo t y se dibuja ENCIMA del fondo (o de todo).
// Clima y partículas: lluvia, nevada, confeti, hojasCaen, burbujasSuben, corazonesFlotan, polvoMagico, humoPuff
// Movimiento y énfasis: lineasVelocidad, ondaExpansiva, onomatopeya, resaltar, subrayar, flechaAnimada, estrellasMareo,
//   chispaElectrica, flashPantalla, vinetaColor, rayosFondo
// Datos: temporizador, barrasComparar, pantallaDividida, lupaZoom, contadorGrande
// Transiciones: irisCierre (círculo que cierra y abre), persiana, zoomGiro, cortinaDiagonal
// Catálogo: compartido/muestras/v4_efectos.jpg (node herramientas/catalogo_v4.mjs --solo=efectos)

// ---------- Clima y partículas ----------
const lluvia = (t, k = 1, ang = 12) => _caen(t, Math.round(110 * k), 501, 1500, (x, y, r) => `<path d="M${_f(x)},${_f(y)} l${_f(-ang)},${_f(46 + r * 20)}" stroke="#E6EEF8" stroke-width="${_f(3 + r * 3)}" opacity="${_f(.45 + r * .4)}" stroke-linecap="round"/>`, -80, H + 80, 0);
const nevada = (t, k = 1) => _caen(t, Math.round(70 * k), 502, 90, (x, y, r) => r > .7 ? `<g transform="translate(${_f(x)},${_f(y)}) rotate(${_f(t * 50 * (r - .5) * 4)})" opacity=".9">${flake(6 + r * 8, '#FBFDFF')}</g>` : `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(3 + r * 5)}" fill="#FBFDFF" opacity="${_f(.5 + r * .5)}"/>`, -40, H + 40, 50);
function confeti(t, t0, dur = 3, n = 70, x0 = 540, y0 = 700) {
  const k = t - t0; if (k < 0 || k > dur) return ''; const R = rnd(503); n = Math.round(n * 1.4), cols = ['#D9645A', '#F2C14E', '#7CC26A', '#4F8FD6', '#F29BC4', '#9B7AD9', '#7FD4F5'], o = 1 - lin(k, dur - .6, dur); let s = '';
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (R() - .5) * 2.4, v = 900 + R() * 900, x = x0 + Math.cos(a) * v * k * .7, y = y0 + Math.sin(a) * v * k * .9 + 900 * k * k, rot = R() * 360 + k * 720 * (R() - .5), w = 22 + R() * 16;
    s += `<rect x="${_f(x - w / 2)}" y="${_f(y - 5)}" width="${_f(w)}" height="${_f(w * .45 * Math.abs(Math.cos(k * 8 + i)) + 3)}" fill="${cols[i % 7]}" transform="rotate(${_f(rot)} ${_f(x)} ${_f(y)})" opacity="${_f(o)}"/>`; }
  return s;
}
const hojasCaen = (t, k = 1, cols = ['#D9645A', '#E8A04A', '#F2C14E', '#7CC26A']) => _caen(t, Math.round(18 * k), 504, 120, (x, y, q, i) => `<g transform="translate(${_f(x)},${_f(y)}) rotate(${_f(t * 140 * (q - .5) + q * 360)}) scale(${_f(.8 + q * .8)},${_f(.6 + .4 * Math.abs(Math.sin(t * 3 + i)))})"><path d="M0,-18 Q16,0 0,18 Q-16,0 0,-18Z" fill="${cols[i % cols.length]}" ${_o(2.5)}/><path d="M0,-14 L0,14" stroke="${INK}" stroke-width="2"/></g>`, -60, H + 60, 90);
const burbujasSuben = (t, k = 1) => _suben(t, Math.round(24 * k), 505, 140, (x, y, r) => _burbuja(x, y, 8 + r * 26, .75), H + 60, -60, 30);
function corazonesFlotan(t, x, y, n = 6, col = '#EE7A8E') { let s = ''; for (let i = 0; i < n; i++) { const k = _wrap(t * .5 + i / n, 1), xx = x + Math.sin(t * 2 + i * 2) * 50 + (i - n / 2) * 18, yy = y - k * 380, sc = .5 + k * .7;
  s += `<g transform="translate(${_f(xx)},${_f(yy)}) scale(${_f(sc)})" opacity="${_f(1 - k)}"><path d="M0,22 C-34,0 -20,-26 0,-10 C20,-26 34,0 0,22Z" fill="${col}" ${_o(3)}/></g>`; } return s; }
function polvoMagico(t, x, y, r = 140, col = '#F2C14E') { let s = ''; for (let i = 0; i < 14; i++) { const a = i * 2.4 + t * (1 + (i % 3) * .4), d = r * (.4 + .6 * _wrap(i * .37 + t * .3, 1)), b = .5 + .5 * Math.sin(t * 6 + i);
  s += G(x + Math.cos(a) * d, y + Math.sin(a) * d * .8, .4 + b * .6, sparkle(0, 0, 14, i % 3 ? col : '#FBF4E6'), 0, .4 + b * .6); } return s; }
function humoPuff(t, t0, x, y, col = '#E6E2DA', dur = 1.4) { const k = (t - t0) / dur; if (k < 0 || k > 1) return ''; let s = ''; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, d = eo(k) * 150;
  s += `<circle cx="${_f(x + Math.cos(a) * d)}" cy="${_f(y + Math.sin(a) * d * .7 - k * 40)}" r="${_f(30 + k * 50)}" fill="${col}" ${_o(4)} opacity="${_f(1 - k)}"/>`; } return s; }

// ---------- Movimiento y énfasis ----------
function lineasVelocidad(t, dir = 'h', k = 1, col = '#FBF4E6') { let s = ''; const R = rnd(506); for (let i = 0; i < Math.round(22 * k); i++) { const p = R() * (dir === 'h' ? H : W), largo = 180 + R() * 420, v = 2400 + R() * 1600, q = _wrap(R() + t * v / 3000, 1);
  if (dir === 'h') { const x = W + 200 - q * (W + 800); s += `<path d="M${_f(x)},${_f(p)} l${_f(largo)},0" stroke="${col}" stroke-width="${_f(3 + R() * 5)}" opacity="${_f(.25 + R() * .4)}" stroke-linecap="round"/>`; }
  else { const y = -200 + q * (H + 800); s += `<path d="M${_f(p)},${_f(y)} l0,${_f(-largo)}" stroke="${col}" stroke-width="${_f(3 + R() * 5)}" opacity="${_f(.25 + R() * .4)}" stroke-linecap="round"/>`; } } return s; }
function ondaExpansiva(t, t0, x, y, col = '#FBF4E6', dur = 1, rMax = 520) { const k = (t - t0) / dur; if (k < 0 || k > 1) return ''; return [0, .18].map(d => { const q = cl((k - d) / (1 - d)); return q <= 0 ? '' : `<circle cx="${x}" cy="${y}" r="${_f(eo(q) * rMax)}" fill="none" stroke="${col}" stroke-width="${_f(26 * (1 - q) + 2)}" opacity="${_f(1 - q)}"/>`; }).join(''); }
function onomatopeya(t, t0, txt, x, y, col = '#F2C14E', dur = 1.2, size = 110) { if (t < t0 || t > t0 + dur) return ''; const k = popVivo(t, t0, t0 + dur), sh = (1 - lin(t, t0, t0 + .4)) * 10;
  return G(x + Math.sin(t * 90) * sh, y, k, burst('', size * .62, col) + big(txt, 0, size * .36, size * .78, '#FBF4E6', 12), -8 + Math.sin(t * 7) * 3); }
function resaltar(t, a, b, x, y, r = 90, col = '#F2C14E') { if (t < a || t > b) return ''; const k = popVivo(t, a, b), p = 1 + .08 * Math.sin(t * 8);
  return `<g opacity="${_f(Math.min(1, k))}"><circle cx="${x}" cy="${y}" r="${_f(r * p * (2 - k))}" fill="none" stroke="${INK}" stroke-width="16"/><circle cx="${x}" cy="${y}" r="${_f(r * p * (2 - k))}" fill="none" stroke="${col}" stroke-width="9" stroke-dasharray="26 14" stroke-dashoffset="${_f(-t * 60)}"/></g>`; }
function subrayar(t, a, b, x0, x1, y, col = '#F2C14E') { if (t < a || t > b) return ''; const k = eo(lin(t, a, a + .5)), o = 1 - lin(t, b - .25, b), xm = mix(x0, x1, k);
  return `<path d="M${x0},${y} Q${_f((x0 + xm) / 2)},${y + 14} ${_f(xm)},${y - 4}" stroke="${col}" stroke-width="14" fill="none" stroke-linecap="round" opacity="${_f(o)}"/>`; }
function flechaAnimada(t, a, b, x0, y0, x1, y1, col = '#F2C14E', curva = 80) { if (t < a || t > b) return ''; const k = eo(lin(t, a, a + .6)), o = 1 - lin(t, b - .25, b), mx = (x0 + x1) / 2 - (y1 - y0) * curva / 400, my = (y0 + y1) / 2 + (x1 - x0) * curva / 400;
  const px = (1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * mx + k * k * x1, py = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * my + k * k * y1, tx = 2 * (1 - k) * (mx - x0) + 2 * k * (x1 - mx), ty = 2 * (1 - k) * (my - y0) + 2 * k * (y1 - my), ang = Math.atan2(ty, tx) * 57.3;
  const d = `M${x0},${y0} Q${_f(mx)},${_f(my)} ${x1},${y1}`, L = Math.hypot(x1 - x0, y1 - y0) * 1.2;
  return `<g opacity="${_f(o)}"><path d="${d}" stroke="${INK}" stroke-width="22" fill="none" stroke-linecap="round" stroke-dasharray="${_f(L * k)} 9999"/><path d="${d}" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="${_f(L * k)} 9999"/>`
    + `<g transform="translate(${_f(px)},${_f(py)}) rotate(${_f(ang)})"><path d="M10,0 L-34,-28 L-24,0 L-34,28Z" fill="${col}" ${_o(5)}/></g></g>`; }
function estrellasMareo(t, x, y, r = 110) { let s = ''; for (let i = 0; i < 4; i++) { const a = t * 3 + i * 1.57; s += G(x + Math.cos(a) * r, y + Math.sin(a) * r * .3, .8 + .2 * Math.sin(a), sparkle(0, 0, 18, i % 2 ? '#F2C14E' : '#FBF4E6')); } return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${_f(r * .3)}" fill="none" stroke="#FBF4E6" stroke-width="3" opacity=".4" stroke-dasharray="10 10"/>` + s; }
function chispaElectrica(t, x0, y0, x1, y1, col = '#9EE6F2') { const R = rnd(Math.floor(t * 20)); let d = `M${x0},${y0}`; const n = 9; for (let i = 1; i < n; i++) { const q = i / n, nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny) || 1, j = (R() - .5) * 60;
  d += ` L${_f(x0 + (x1 - x0) * q + nx / L * j)},${_f(y0 + (y1 - y0) * q + ny / L * j)}`; } d += ` L${x1},${y1}`;
  return `<path d="${d}" stroke="${col}" stroke-width="34" fill="none" opacity=".45" stroke-linejoin="round"/><path d="${d}" stroke="#FBFDFF" stroke-width="9" fill="none" stroke-linejoin="round"/>`; }
const flashPantalla = (t, t0, col = '#FBF4E6', dur = .35, fuerza = .7) => t < t0 || t > t0 + dur ? '' : `<rect width="${W}" height="${H}" fill="${col}" opacity="${_f(fuerza * (1 - (t - t0) / dur))}"/>`;
function vinetaColor(t, a, b, col = '#D9645A', fuerza = .5) { if (t < a || t > b) return ''; const o = Math.min(lin(t, a, a + .3), 1 - lin(t, b - .3, b)) * fuerza * (.8 + .2 * Math.sin(t * 6)), id = 'vc' + (++_uidN);
  return `<radialGradient id="${id}" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="${col}" stop-opacity="0"/><stop offset="1" stop-color="${col}" stop-opacity="1"/></radialGradient><rect width="${W}" height="${H}" fill="url(#${id})" opacity="${_f(o)}"/>`; }
function rayosFondo(t, x, y, col = '#F2C14E', n = 14, op = .22) { let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + t * .25, b = a + 6.283 / n / 2; s += `<path d="M${x},${y} L${_f(x + Math.cos(a) * 2400)},${_f(y + Math.sin(a) * 2400)} L${_f(x + Math.cos(b) * 2400)},${_f(y + Math.sin(b) * 2400)}Z" fill="${col}" opacity="${op}"/>`; } return s; }

// ---------- Datos ----------
function temporizador(t, a, b, x, y, total = 10, col = '#F2C14E', r = 90) { if (t < a || t > b) return ''; const k = cl((t - a) / (b - a)), queda = Math.ceil(total * (1 - k)), ang = k * 359.9, rad = (ang - 90) / 57.3;
  const arco = `M${x},${y - r} A${r},${r} 0 ${ang > 180 ? 1 : 0} 1 ${_f(x + Math.cos(rad) * r)},${_f(y + Math.sin(rad) * r)}`;
  return G(0, 0, 1, `<circle cx="${x}" cy="${y}" r="${r + 16}" fill="#1E2242" fill-opacity=".85" ${_o(6)}/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3A3862" stroke-width="18"/><path d="${arco}" stroke="${queda <= 3 ? '#D9645A' : col}" stroke-width="18" fill="none" stroke-linecap="round"/>` + big(String(queda), x, y + 30, 84, '#FBF4E6', 10), 0, Math.min(1, popVivo(t, a, b))); }
function barrasComparar(t, a, b, datos, x = 140, y = 1000, w = 800, h = 480) { if (t < a || t > b) return ''; const max = Math.max(...datos.map(d => d[1])), n = datos.length, bw = w / n * .62; let s = `<path d="M${x},${y} L${x + w},${y}" ${_o(6)}/>`;
  datos.forEach(([txt, v, col], i) => { const k = eo(lin(t, a + .2 + i * .25, a + 1 + i * .25)), bh = h * v / max * k, bx = x + w / n * (i + .5) - bw / 2;
    s += `<rect x="${_f(bx)}" y="${_f(y - bh)}" width="${_f(bw)}" height="${_f(bh)}" rx="12" fill="${col}" ${_o(5)}/>` + (k > .1 ? big(contarNumero(t, a + .2 + i * .25, a + 1 + i * .25, 0, v), bx + bw / 2, y - bh - 20, 54, '#FBF4E6', 9) : '') + hand(txt, bx + bw / 2, y + 56, 44, '#FBF4E6'); });
  return G(0, 0, 1, s, 0, 1 - lin(t, b - .25, b)); }
function pantallaDividida(t, a, b, izq, der, txtIzq = '', txtDer = '', colIzq = '#4F8FD6', colDer = '#D9645A', y0 = 380, y1 = 1150) { if (t < a || t > b) return ''; const k = eo(lin(t, a, a + .5)), o = 1 - lin(t, b - .25, b), h = y1 - y0;
  return `<g opacity="${_f(o)}"><rect x="${_f(-540 + 580 * k)}" y="${y0}" width="500" height="${h}" rx="40" fill="${colIzq}" fill-opacity=".85" ${_o(6)}/><rect x="${_f(W + 40 - 580 * k)}" y="${y0}" width="500" height="${h}" rx="40" fill="${colDer}" fill-opacity=".85" ${_o(6)}/>`
    + G(-250 + 540 * k, y0 + h * .48, 1, izq) + G(W + 250 - 540 * k, y0 + h * .48, 1, der) + (txtIzq ? big(txtIzq, 290, y1 - 50, 56, '#FBF4E6', 10) : '') + (txtDer ? big(txtDer, 790, y1 - 50, 56, '#FBF4E6', 10) : '')
    + G(540, y0 + h / 2, popVivo(t, a + .4, b), `<circle r="74" fill="#F2C14E" ${_o(7)}/>` + big('VS', 0, 22, 62, '#FBF4E6', 9)) + '</g>'; }
function lupaZoom(t, a, b, x, y, r, contenido, zoom = 2.5, cx = 0, cy = 0) { if (t < a || t > b) return ''; const k = popVivo(t, a, b), id = 'lz' + (++_uidN);
  return G(x, y, k, `<clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r}" fill="#EEF6FB"/><g clip-path="url(#${id})"><g transform="scale(${zoom}) translate(${-cx},${-cy})">${contenido}</g></g>`
    + `<circle r="${r}" fill="none" stroke="${INK}" stroke-width="30"/><circle r="${r}" fill="none" stroke="#C9955E" stroke-width="20"/>` + `<path d="M${_f(r * .72)},${_f(r * .72)} L${_f(r * 1.4)},${_f(r * 1.4)}" stroke="${INK}" stroke-width="52" stroke-linecap="round"/><path d="M${_f(r * .72)},${_f(r * .72)} L${_f(r * 1.4)},${_f(r * 1.4)}" stroke="#C9955E" stroke-width="38" stroke-linecap="round"/>`
    + `<path d="M${_f(-r * .6)},${_f(-r * .3)} Q${_f(-r * .5)},${_f(-r * .66)} ${_f(-r * .16)},${_f(-r * .76)}" stroke="#FBF4E6" stroke-width="14" fill="none" stroke-linecap="round" opacity=".7"/>`); }
function contadorGrande(t, a, b, de, hasta, sufijo = '', y = 700, col = '#F2C14E', size = 190) { if (t < a || t > b) return ''; const k = popVivo(t, a, b), fin = a + 1.6;
  return G(540, y, k * (1 + .06 * Math.max(0, 1 - Math.abs(t - fin) * 4)), big(contarNumero(t, a + .1, fin, de, hasta) + sufijo, 0, size * .35, size, col, 18)) + estallido(t, fin, 540, y, col, 14, 360); }

// ---------- Transiciones (dibújalas al final, encima de todo) ----------
function irisCierre(t, tc, x = 540, y = 960, col = '#1E2242', dur = .7) { const k = Math.abs(t - tc) / (dur / 2); if (k >= 1) return ''; const r = eio(k) * 1500, id = 'ir' + (++_uidN);
  return `<mask id="${id}"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${_f(r)}" fill="#000"/></mask><rect width="${W}" height="${H}" fill="${col}" mask="url(#${id})"/><circle cx="${x}" cy="${y}" r="${_f(r)}" fill="none" ${_o(10)}/>`; }
function persiana(t, tc, col = '#F2C14E', n = 8, dur = .8) { const k = 1 - Math.abs(t - tc) / (dur / 2); if (k <= 0) return ''; const h = H / n; let s = '';
  for (let i = 0; i < n; i++) { const q = cl(k * 1.6 - i * .06); s += `<rect x="0" y="${_f(i * h + h / 2 * (1 - q))}" width="${W}" height="${_f(h * q + 1)}" fill="${i % 2 ? col : '#FBF4E6'}"/>`; } return s; }
function zoomGiro(t, tc, dur = .8, col = '#9B7AD9') { const k = 1 - Math.abs(t - tc) / (dur / 2); if (k <= 0) return ''; let s = ''; for (let i = 0; i < 6; i++) { const r = eo(k) * (1700 - i * 230), a = (t - tc) * 400 + i * 30;
  s += `<rect x="${_f(540 - r / 2)}" y="${_f(960 - r / 2)}" width="${_f(r)}" height="${_f(r)}" rx="${_f(r * .12)}" fill="${i % 2 ? col : '#F2C14E'}" ${_o(8)} transform="rotate(${_f(a)} 540 960)"/>`; } return s; }
function cortinaDiagonal(t, tc, col = '#5FA8A0', dur = .7) { const k = (t - tc) / dur + .5; if (k <= 0 || k >= 1) return ''; const x = -1400 + k * 3600;
  return `<path d="M${_f(x)},-100 L${_f(x + 1100)},-100 L${_f(x + 600)},${H + 100} L${_f(x - 500)},${H + 100}Z" fill="${col}" ${_o(10)}/><path d="M${_f(x + 1100)},-100 L${_f(x + 1180)},-100 L${_f(x + 680)},${H + 100} L${_f(x + 600)},${H + 100}Z" fill="#FBF4E6"/>`; }

// ---------- Hoja de muestra de todos los efectos (catálogo) ----------
const EFECTOS_V4 = [
  ['lluvia', t => cieloTierra(t, 0) + lluvia(t, 1.2)], ['nevada', t => bosquePinos(t) + nevada(t, 1.3)], ['confeti', t => escenarioShow(t) + confeti(t, t - 1.1, 3)], ['hojasCaen', t => parqueJuegos(t) + hojasCaen(t, 2)],
  ['burbujasSuben', t => arrecife(t) + burbujasSuben(t)], ['corazonesFlotan', t => campoFlores(t) + corazonesFlotan(t, 540, 1100, 8)], ['polvoMagico', t => bosqueNoche(t) + polvoMagico(t, 540, 760, 220)], ['humoPuff', t => taller(t) + humoPuff(t, t - .5, 540, 900)],
  ['lineasVelocidad', t => sobreNubes(t) + lineasVelocidad(t, 'h', 1.4)], ['ondaExpansiva', t => espacioProfundo(t, 'nebulosa') + ondaExpansiva(t, t - .4, 540, 860, '#F2C14E')], ['onomatopeya', t => ciudadDia(t) + onomatopeya(t, t - .4, '¡ZAS!', 540, 760)], ['resaltar + flecha', t => salonClases(t) + resaltar(t, t - 1, t + 2, 300, 440, 120) + flechaAnimada(t, t - 1, t + 2, 820, 1100, 380, 560)],
  ['chispaElectrica', t => laboratorio(t) + chispaElectrica(t, 200, 600, 880, 900)], ['estrellasMareo', t => cuevaHielo(t) + estrellasMareo(t, 540, 800, 180)], ['rayosFondo', t => rayosFondo(t, 540, 860, '#F2C14E', 14, .3) + G(540, 860, 2.2, trofeoHD(t))], ['vinetaColor', t => ciudadNoche(t) + vinetaColor(t, t - 1, t + 1, '#D9645A', .8)],
  ['temporizador', t => salonClases(t) + temporizador(t, t - 3.2, t + 6.8, 540, 760, 10)], ['barrasComparar', t => espacioProfundo(t, 'galaxia') + barrasComparar(t, t - 3, t + 2, [['TIERRA', 1, '#4F8FD6'], ['MARTE', 2, '#D9645A'], ['JÚPITER', 10, '#E8A04A']], 140, 1150, 800, 600)],
  ['pantallaDividida', t => cocina(t) + pantallaDividida(t, t - 2, t + 2, G(0, 0, 1.4, manzana()), G(0, 0, 1.6, donaHD()), 'SANO', 'DULCE')], ['lupaZoom', t => vistaMicroscopio(t) + lupaZoom(t, t - 1, t + 2, 540, 820, 260, G(0, 0, 1, bacteriaProp(60, t)), 1.6)],
  ['irisCierre (transición)', t => volcan(t) + irisCierre(t, t + .12, 540, 900)], ['persiana', t => playa(t) + persiana(t, t + .12)], ['zoomGiro', t => estadio(t) + zoomGiro(t, t + .12)], ['cortinaDiagonal', t => granja(t) + cortinaDiagonal(t, t)],
];
window.hojaEfectos = t => { let s = defs() + '<rect width="1920" height="3700" fill="#1E2242"/>' + big('EFECTOS v4 (' + EFECTOS_V4.length + ')', 960, 86, 60, '#F2C14E', 10);
  EFECTOS_V4.forEach(([n, f], i) => { const c = i % 5, r = Math.floor(i / 5), x = 30 + c * 376, y = 140 + r * 700, sc = 356 / 1080;
    s += '<clipPath id="ef' + i + '"><rect width="1080" height="1920" rx="40"/></clipPath><g transform="translate(' + x + ',' + y + ') scale(' + sc + ')"><g clip-path="url(#ef' + i + ')">' + f(t + i * .3) + '</g><rect width="1080" height="1920" rx="40" fill="none" stroke="#2B2530" stroke-width="12"/></g>'
      + hand(n, x + 178, y + 680, 28, '#FBF4E6'); });
  return s; };
