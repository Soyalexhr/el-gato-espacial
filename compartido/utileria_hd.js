// Utilería detallada (HD): planetas, espacio, cuerpo humano y ciencia. Se carga después de utileria.js.
// Todas son funciones puras: devuelven SVG centrado en (0,0). Úsalas con G(x, y, escala, prop(...)) y, si quieres
// el trazo que "hierve", envuélvelas con conBoil(t, ...). Catálogo: compartido/muestras/00_hd_*.png
// Nombres reservados de este archivo (no declares un const con ellos en un episodio): planetaHD, lunaFase, cometa, asteroide,
// galaxia, nebulosa, estrellaHD, telescopio, roverMarte, constelacion, rotulo, corazonHD, pulmonesHD, cerebroHD, ojoHD, ojoCorte,
// rinon, higado, digestivo, craneo, esqueleto, neurona, musculo, pielCapas, oidoHD, dienteCorte, vasoSanguineo, virusProp,
// anticuerpo, celulaHD, siluetaHumana, atomo, moleculaAgua, prismaHD, ondaHD.

let _uidN = 0;
const _uid = p => 'hd' + p + (++_uidN);
const _f = v => (+v).toFixed(1);
const _pulso = (x, c, w) => Math.exp(-Math.pow((x - c) / w, 2));

// ---------- Esfera pintada: base + detalle recortado + sombra en dos pasos + brillo + contorno ----------
function _esfera(r, base, detalle = '', o = {}) {
  const id = _uid('e'), sh = o.sombra ?? .34, sw = Math.max(3, r * .035);
  const crec = (R, cx, cy, op) => `<path d="M${-2 * r},${-2 * r}H${2 * r}V${2 * r}H${-2 * r}Z M${_f(cx - R)},${_f(cy)} a${_f(R)},${_f(R)} 0 1,0 ${_f(2 * R)},0 a${_f(R)},${_f(R)} 0 1,0 ${_f(-2 * R)},0Z" fill="#1E2242" fill-rule="evenodd" opacity="${op}"/>`;
  return `<clipPath id="${id}"><circle r="${r}"/></clipPath>`
    + (o.atm ? `<circle r="${_f(r * 1.07)}" fill="${o.atm}" opacity=".35"/><circle r="${_f(r * 1.035)}" fill="${o.atm}" opacity=".45"/>` : '')
    + `<circle r="${r}" fill="${base}"/><g clip-path="url(#${id})">${detalle}`
    + (sh ? crec(r * 1.0, -r * .2, -r * .22, sh * .45) + crec(r * 1.1, -r * .22, -r * .25, sh) : '')
    + `</g><circle r="${r}" fill="none" stroke="${INK}" stroke-width="${_f(sw)}"/>`
    + (o.brillo === false ? '' : `<path d="M${_f(-r * .64)},${_f(-r * .36)} Q${_f(-r * .52)},${_f(-r * .68)} ${_f(-r * .2)},${_f(-r * .8)}" stroke="#FBF4E6" stroke-width="${_f(r * .07)}" fill="none" stroke-linecap="round" opacity=".55"/>`);
}
// cráter: hueco oscuro con borde claro abajo a la derecha
const _crater = (x, y, k, osc, cla) => `<ellipse cx="${_f(x)}" cy="${_f(y)}" rx="${_f(k)}" ry="${_f(k * .86)}" fill="${osc}"/>`
  + `<path d="M${_f(x - k * .8)},${_f(y + k * .35)} Q${_f(x)},${_f(y + k * 1.05)} ${_f(x + k * .85)},${_f(y + k * .2)}" stroke="${cla}" stroke-width="${_f(k * .22)}" fill="none" stroke-linecap="round"/>`
  + `<ellipse cx="${_f(x)}" cy="${_f(y)}" rx="${_f(k)}" ry="${_f(k * .86)}" fill="none" stroke="${INK}" stroke-width="${_f(Math.max(1.5, k * .1))}" opacity=".45"/>`;
// mancha irregular (continentes, mares, nubes) a partir de una semilla
function _mancha(cx, cy, rx, ry, seed, col, op = 1, n = 9) {
  const R = rnd(seed * 7 + 3), pts = Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, k = .7 + .45 * R(); return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; });
  let d = `M${_f((pts[0][0] + pts[n - 1][0]) / 2)},${_f((pts[0][1] + pts[n - 1][1]) / 2)}`;
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; d += ` Q${_f(p[0])},${_f(p[1])} ${_f((p[0] + q[0]) / 2)},${_f((p[1] + q[1]) / 2)}`; }
  return `<path d="${d}Z" fill="${col}" opacity="${op}"/>`;
}
// posición en un planeta que gira: x en "radios", da la vuelta cada 4 radios; devuelve [x, compresión]
const _giro = (x0, t, vel) => { const L = 4, x = ((x0 + L / 2 - t * vel) % L + L * 10) % L - L / 2; return [x, Math.sqrt(Math.max(.06, 1 - Math.min(.94, x * x)))]; };

// ---------- Planetas ----------
// planetaHD(nombre, r, t): mercurio, venus, tierra, luna, marte, jupiter, saturno, urano, neptuno, pluton, sol
function planetaHD(nombre = 'tierra', r = 160, t = 0) {
  const R = rnd(({ mercurio: 3, venus: 5, tierra: 7, luna: 11, marte: 13, jupiter: 17, saturno: 19, urano: 23, neptuno: 29, pluton: 31, sol: 37 })[nombre] || 41);
  let d = '';
  switch (nombre) {
    case 'mercurio':
      d += _mancha(-r * .3, -r * .2, r * .5, r * .35, 2, '#9D959C', .8) + _mancha(r * .4, r * .4, r * .45, r * .3, 3, '#C7C0C4', .7);
      for (let i = 0; i < 16; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * r * .9, k = r * (.04 + .1 * R() * R() + .02); d += _crater(Math.cos(a) * q, Math.sin(a) * q, k, '#8E868D', '#CFC8CC'); }
      return _esfera(r, '#B3ABB0', d);
    case 'venus':
      for (let i = -4; i <= 4; i++) { const y = i * r * .24, ph = t * .25 + i * .7, c = i % 2 ? '#F5DDA4' : '#D7A85F';
        d += `<path d="M${-r * 1.2},${_f(y)} Q${_f(-r * .4 + Math.sin(ph) * r * .2)},${_f(y - r * .16)} 0,${_f(y + r * .05)} T${r * 1.2},${_f(y - r * .02)}" stroke="${c}" stroke-width="${_f(r * .11)}" fill="none" stroke-linecap="round" opacity=".85"/>`; }
      d += `<path d="M${-r * .9},${-r * .1} Q0,${r * .35} ${r * .9},${-r * .1}" stroke="#F8E6BC" stroke-width="${_f(r * .06)}" fill="none" opacity=".7"/>`;
      return _esfera(r, '#E8C27E', d, { atm: '#F5DDA4' });
    case 'tierra': {
      const CONT = [ // [x, y, rx, ry, semilla, color] en radios: América, Europa-África, Asia, Oceanía (más manchas de selva y desierto)
        [-1.5, -.38, .48, .36, 1, '#7CC26A'], [-1.62, -.42, .18, .12, 11, '#5E9E57'], [-1.3, -.75, .2, .12, 12, '#EEF3F7'], [-1.22, .36, .22, .44, 2, '#7CC26A'], [-1.2, .25, .12, .16, 13, '#5E9E57'],
        [-.08, -.5, .24, .16, 3, '#7CC26A'], [.02, .14, .32, .45, 4, '#7CC26A'], [-.02, .0, .2, .16, 9, '#E3C27A'], [.08, .35, .13, .12, 14, '#5E9E57'],
        [.72, -.42, .62, .34, 5, '#7CC26A'], [.55, -.18, .2, .14, 15, '#E3C27A'], [.7, -.05, .12, .14, 16, '#7CC26A'], [1.0, -.08, .16, .12, 10, '#5E9E57'], [1.42, .48, .26, .17, 6, '#E3C27A'], [1.38, .45, .12, .08, 17, '#7CC26A']];
      for (const [x0, y, rx, ry, s, c] of CONT) { const [x, k] = _giro(x0, t, .06); if (Math.abs(x) < 1.6) d += `<g transform="translate(${_f(x * r)},0) scale(${k.toFixed(3)},1)">${_mancha(0, y * r, rx * r, ry * r, s, c)}</g>`; }
      d += `<ellipse cx="0" cy="${-r * .98}" rx="${r * .75}" ry="${r * .2}" fill="#EEF3F7"/><ellipse cx="0" cy="${r * 1.0}" rx="${r * .85}" ry="${r * .22}" fill="#EEF3F7"/>`;
      for (const [x0, y, w, s] of [[-1.7, -.6, .5, 1], [-.9, .1, .7, 2], [-.2, -.2, .45, 3], [.6, .3, .8, 4], [1.3, -.05, .5, 5], [.2, .65, .6, 6]]) {
        const [x, k] = _giro(x0, t, .1); if (Math.abs(x) < 1.6) d += `<g transform="translate(${_f(x * r)},${_f(y * r)}) scale(${k.toFixed(3)},1)"><path d="M${_f(-w * r / 2)},0 q${_f(w * r * .25)},${_f(-r * .08)} ${_f(w * r * .5)},0 t${_f(w * r * .5)},0" stroke="#F4F1EA" stroke-width="${_f(r * .07)}" fill="none" stroke-linecap="round" opacity=".9"/></g>`; }
      return _esfera(r, '#4F8FD6', d, { atm: '#9EC9F0' });
    }
    case 'luna':
      for (const [x, y, rx, ry, s] of [[-.3, -.3, .32, .24, 1], [.15, -.1, .28, .2, 2], [-.05, .25, .22, .15, 3], [.45, .2, .16, .2, 4], [-.5, .15, .14, .12, 5]]) d += _mancha(x * r, y * r, rx * r, ry * r, s, '#A9A3B8', .9);
      for (let i = 0; i < 12; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * r * .85; d += _crater(Math.cos(a) * q, Math.sin(a) * q, r * (.03 + .08 * R()), '#B4AEC0', '#E6E2EC'); }
      for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; d += `<path d="M${_f(-r * .1)},${_f(r * .62)} l${_f(Math.cos(a) * r * .35)},${_f(Math.sin(a) * r * .35)}" stroke="#ECE8F1" stroke-width="${_f(r * .025)}" opacity=".7"/>`; }
      d += _crater(-r * .1, r * .62, r * .07, '#BDB7C8', '#F1EEF5');
      return _esfera(r, '#D3CFDA', d);
    case 'marte':
      d += _mancha(-r * .25, r * .05, r * .45, r * .22, 1, '#A7533A', .9) + _mancha(r * .45, -r * .25, r * .3, r * .2, 2, '#A7533A', .8) + _mancha(r * .1, r * .55, r * .5, r * .18, 3, '#DD8A57', .8) + _mancha(-r * .5, -r * .45, r * .3, r * .16, 4, '#DD8A57', .7);
      d += `<path d="M${-r * .55},${-r * .05} q${r * .2},${-r * .08} ${r * .35},${r * .02} t${r * .35},${-r * .03} t${r * .3},${r * .04}" stroke="#7E3B2A" stroke-width="${_f(r * .045)}" fill="none" stroke-linecap="round"/>`;
      d += `<circle cx="${-r * .62}" cy="${-r * .22}" r="${r * .1}" fill="#D87B4D" stroke="#8E4630" stroke-width="${_f(r * .02)}"/><circle cx="${-r * .62}" cy="${-r * .22}" r="${r * .035}" fill="#8E4630"/>`;
      for (let i = 0; i < 7; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * r * .85; d += _crater(Math.cos(a) * q, Math.sin(a) * q, r * (.03 + .05 * R()), '#A9583B', '#E39A6B'); }
      d += `<ellipse cx="${-r * .05}" cy="${-r * .97}" rx="${r * .5}" ry="${r * .17}" fill="#F4EEE6"/><ellipse cx="${r * .1}" cy="${r * .99}" rx="${r * .3}" ry="${r * .1}" fill="#F4EEE6" opacity=".85"/>`;
      return _esfera(r, '#C9683E', d, { atm: '#E9A77E' });
    case 'jupiter': {
      const B = [[-1, -.62, '#C9A27A'], [-.62, -.5, '#F1DFC0'], [-.5, -.32, '#B9845A'], [-.32, -.18, '#F3E4C8'], [-.12, .06, '#C98E5E'], [.06, .2, '#F3E4C8'], [.2, .4, '#B9845A'], [.4, .55, '#E6CFA6'], [.55, 1, '#C9A27A']];
      B.forEach(([a, b, c], i) => { const w = (y, s) => `${_f(y * r + Math.sin(s + t * .6 + i) * r * .025)}`;
        let p = `M${-r * 1.1},${w(a, 0)}`; for (let x = -1.1; x <= 1.12; x += .2) p += ` L${_f(x * r)},${w(a, x * 6)}`; for (let x = 1.1; x >= -1.12; x -= .2) p += ` L${_f(x * r)},${w(b, x * 6 + 2)}`;
        d += `<path d="${p}Z" fill="${c}"/>`; });
      for (let i = 0; i < 6; i++) { const [x, k] = _giro(i * .7, t, .08); d += `<ellipse cx="${_f(x * r)}" cy="${_f((i % 2 ? .47 : -.4) * r)}" rx="${_f(r * .06 * k)}" ry="${_f(r * .035)}" fill="#F7EEDD" opacity=".9"/>`; }
      const [gx, gk] = _giro(.4, t, .08);
      if (Math.abs(gx) < 1.3) d += `<g transform="translate(${_f(gx * r)},${_f(r * .3)}) scale(${gk.toFixed(3)},1)"><ellipse rx="${_f(r * .24)}" ry="${_f(r * .13)}" fill="#E39B7A" stroke="#9E4B33" stroke-width="${_f(r * .015)}"/><ellipse rx="${_f(r * .16)}" ry="${_f(r * .08)}" fill="#C9553F"/><path d="M${_f(-r * .1)},${_f(-r * .02)} q${_f(r * .1)},${_f(-r * .05)} ${_f(r * .2)},0" stroke="#E39B7A" stroke-width="${_f(r * .02)}" fill="none"/></g>`;
      return _esfera(r, '#E9D2AE', d, { atm: '#F3E4C8' });
    }
    case 'saturno': {
      for (const [a, b, c] of [[-1, -.55, '#D9B878'], [-.55, -.35, '#F3E4BE'], [-.35, -.1, '#E3C68C'], [-.1, .15, '#F3E4BE'], [.15, .45, '#D9B878'], [.45, 1, '#C9A468']]) d += `<rect x="${-r * 1.1}" y="${_f(a * r)}" width="${r * 2.2}" height="${_f((b - a) * r)}" fill="${c}"/>`;
      const idB = _uid('sb'), idF = _uid('sf'), anillos = `<ellipse rx="${_f(r * 1.32)}" ry="${_f(r * 1.32 * .26)}" fill="none" stroke="#BFA77E" stroke-width="${_f(r * .12)}" opacity=".55"/>`
        + `<ellipse rx="${_f(r * 1.62)}" ry="${_f(r * 1.62 * .26)}" fill="none" stroke="#EAD7A8" stroke-width="${_f(r * .3)}"/>`
        + `<ellipse rx="${_f(r * 1.8)}" ry="${_f(r * 1.8 * .26)}" fill="none" stroke="#5E556B" stroke-width="${_f(r * .045)}" opacity=".8"/>`
        + `<ellipse rx="${_f(r * 1.98)}" ry="${_f(r * 1.98 * .26)}" fill="none" stroke="#D6BE8C" stroke-width="${_f(r * .26)}"/>`
        + `<ellipse rx="${_f(r * 2.12)}" ry="${_f(r * 2.12 * .26)}" fill="none" stroke="${INK}" stroke-width="${_f(r * .025)}"/><ellipse rx="${_f(r * 1.25)}" ry="${_f(r * 1.25 * .26)}" fill="none" stroke="${INK}" stroke-width="${_f(r * .02)}" opacity=".6"/>`;
      const rot = -16;
      return `<clipPath id="${idB}"><rect x="${-r * 3}" y="${-r * 3}" width="${r * 6}" height="${r * 3}"/></clipPath><clipPath id="${idF}"><rect x="${-r * 3}" y="0" width="${r * 6}" height="${r * 3}"/></clipPath>`
        + `<g transform="rotate(${rot})"><g clip-path="url(#${idB})">${anillos}</g></g>`
        + _esfera(r, '#E9D3A0', d + `<g transform="rotate(${rot})"><ellipse cy="${_f(r * .18)}" rx="${_f(r * 1.6)}" ry="${_f(r * .16)}" fill="#5E556B" opacity=".3"/></g>`)
        + `<g transform="rotate(${rot})"><g clip-path="url(#${idF})">${anillos}</g></g>`;
    }
    case 'urano': {
      for (const [y, c] of [[-.6, '#C3EBEA'], [-.2, '#B2E2E2'], [.25, '#98D2D6'], [.65, '#8CC8CF']]) d += `<rect x="${-r * 1.1}" y="${_f(y * r)}" width="${r * 2.2}" height="${_f(r * .22)}" fill="${c}" opacity=".7"/>`;
      const idB = _uid('ub'), idF = _uid('uf'), an = `<ellipse rx="${_f(r * 1.55)}" ry="${_f(r * .32)}" fill="none" stroke="#7FA9BC" stroke-width="${_f(r * .05)}"/><ellipse rx="${_f(r * 1.7)}" ry="${_f(r * .36)}" fill="none" stroke="#A9CBD8" stroke-width="${_f(r * .03)}"/>`;
      return `<clipPath id="${idB}"><rect x="${-r * 3}" y="${-r * 3}" width="${r * 3}" height="${r * 6}"/></clipPath><clipPath id="${idF}"><rect x="0" y="${-r * 3}" width="${r * 3}" height="${r * 6}"/></clipPath>`
        + `<g transform="rotate(82)"><g clip-path="url(#${idB})">${an}</g></g>` + _esfera(r, '#A8DCDE', d, { atm: '#CFF0EF' }) + `<g transform="rotate(82)"><g clip-path="url(#${idF})">${an}</g></g>`;
    }
    case 'neptuno':
      for (const [y, c] of [[-.7, '#3D63BE'], [-.3, '#5A86DD'], [.15, '#3D63BE'], [.55, '#5A86DD']]) d += `<path d="M${-r * 1.1},${_f(y * r)} Q0,${_f(y * r - r * .08)} ${r * 1.1},${_f(y * r)} L${r * 1.1},${_f(y * r + r * .2)} Q0,${_f(y * r + r * .12)} ${-r * 1.1},${_f(y * r + r * .2)}Z" fill="${c}" opacity=".8"/>`;
      { const [x, k] = _giro(-.3, t, .1); d += `<g transform="translate(${_f(x * r)},${_f(-r * .18)}) scale(${k.toFixed(3)},1)"><ellipse rx="${_f(r * .2)}" ry="${_f(r * .11)}" fill="#2E4C9A"/><path d="M${_f(-r * .05)},${_f(r * .16)} q${_f(r * .15)},${_f(-r * .04)} ${_f(r * .32)},0" stroke="#E3EEFA" stroke-width="${_f(r * .04)}" fill="none" stroke-linecap="round"/></g>`; }
      { const [x, k] = _giro(.6, t, .14); d += `<g transform="translate(${_f(x * r)},${_f(r * .4)}) scale(${k.toFixed(3)},1)"><path d="M${_f(-r * .15)},0 q${_f(r * .15)},${_f(-r * .05)} ${_f(r * .3)},0" stroke="#E3EEFA" stroke-width="${_f(r * .035)}" fill="none" stroke-linecap="round"/></g>`; }
      return _esfera(r, '#4A78D6', d, { atm: '#8FB4F0' });
    case 'pluton':
      d += _mancha(-r * .55, r * .1, r * .45, r * .3, 1, '#8E6650', .95) + _mancha(-r * .2, r * .55, r * .3, r * .15, 2, '#A57A5E', .8);
      d += `<path d="M${r * .32},${r * .5} C${r * .05},${r * .25} ${-r * .02},${-r * .12} ${r * .15},${-r * .2} C${r * .25},${-r * .25} ${r * .32},${-r * .15} ${r * .34},${-r * .08} C${r * .38},${-r * .2} ${r * .55},${-r * .2} ${r * .62},${-r * .08} C${r * .72},${r * .1} ${r * .5},${r * .35} ${r * .32},${r * .5}Z" fill="#F3E7D8"/>`;
      for (let i = 0; i < 6; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * r * .8; d += _crater(Math.cos(a) * q, Math.sin(a) * q, r * (.03 + .04 * R()), '#B8977C', '#EBD9C3'); }
      return _esfera(r, '#D9BC9E', d);
    case 'sol': {
      let s = `<circle r="${_f(r * 1.9)}" fill="url(#glow)" opacity=".75"/>`;
      for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283 + t * .08, w = .16, h = r * (1.16 + .07 * Math.sin(t * 3 + i * 1.7));
        s += `<path d="M${_f(Math.cos(a - w) * r * .96)},${_f(Math.sin(a - w) * r * .96)} Q${_f(Math.cos(a) * h * .98)},${_f(Math.sin(a) * h * .98)} ${_f(Math.cos(a + w * .3) * h)},${_f(Math.sin(a + w * .3) * h)} L${_f(Math.cos(a + w) * r * .96)},${_f(Math.sin(a + w) * r * .96)}Z" fill="${i % 2 ? '#F2C14E' : '#E9914F'}" stroke="${INK}" stroke-width="${_f(r * .015)}" stroke-linejoin="round"/>`; }
      s += `<path d="M${_f(r * .55)},${_f(-r * .78)} C${_f(r * .75)},${_f(-r * 1.25 - Math.sin(t) * r * .05)} ${_f(r * 1.15)},${_f(-r * .95)} ${_f(r * .92)},${_f(-r * .4)}" stroke="#E9914F" stroke-width="${_f(r * .07)}" fill="none" stroke-linecap="round"/>`;
      for (let i = 0; i < 70; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * r * .95, k = r * (.03 + .03 * R()) * (1 + .15 * Math.sin(t * 2 + i)); d += `<circle cx="${_f(Math.cos(a) * q)}" cy="${_f(Math.sin(a) * q)}" r="${_f(k)}" fill="${i % 3 ? '#F9DD7A' : '#E9AE3A'}" opacity=".8"/>`; }
      d += _mancha(-r * .3, r * .25, r * .09, r * .07, 1, '#B9752F') + _mancha(-r * .15, r * .3, r * .05, r * .04, 2, '#B9752F') + _mancha(r * .35, -r * .1, r * .07, r * .06, 3, '#B9752F');
      d += `<circle r="${r}" fill="none" stroke="#E9AE3A" stroke-width="${_f(r * .16)}" opacity=".6"/>`;
      return s + _esfera(r, '#F7C948', d, { sombra: 0 });
    }
  }
  return _esfera(r, '#9C8F8A', d);
}
// Fases de la Luna: f = 0 nueva, .25 cuarto creciente, .5 llena, .75 cuarto menguante
function lunaFase(f = .25, r = 140, t = 0) {
  const k = Math.cos(((f % 1) + 1) % 1 * 6.283), ph = ((f % 1) + 1) % 1;
  const p = `M0,${-r} A${r},${r} 0 0,0 0,${r} A${_f(Math.abs(k) * r)},${r} 0 0,${k > 0 ? 0 : 1} 0,${-r}Z`;
  const id = _uid('lf');
  return planetaHD('luna', r, t) + `<clipPath id="${id}"><circle r="${r}"/></clipPath><g clip-path="url(#${id})"><path d="${p}" fill="#1E2242" opacity=".86" transform="scale(${ph > .5 ? -1 : 1},1)"/></g><circle r="${r}" fill="none" stroke="${INK}" stroke-width="${_f(r * .035)}"/>`;
}

// ---------- Espacio ----------
function cometa(t = 0, r = 50) {
  let s = '';
  for (let i = 0; i < 3; i++) s += `<path d="M0,${_f(-r * .3 + i * r * .3)} L${_f(r * 9)},${_f(-r * 3.2 + i * r * .5 + Math.sin(t * 2 + i) * r * .15)}" stroke="#9EC9F0" stroke-width="${_f(r * (.5 - i * .12))}" stroke-linecap="round" opacity=".45"/>`;
  s += `<path d="M${_f(-r * .3)},${_f(-r * .8)} C${_f(r * 3)},${_f(-r * 2.2)} ${_f(r * 6)},${_f(-r * 1.2 + Math.sin(t) * r * .2)} ${_f(r * 8)},${_f(r * .6)} C${_f(r * 5.5)},${_f(r * .6)} ${_f(r * 3)},${_f(r * 1.2)} ${_f(r * -.2)},${_f(r * .8)}Z" fill="#F7E3A8" opacity=".55"/>`;
  s += `<path d="M${_f(-r * .1)},${_f(-r * .45)} C${_f(r * 2.5)},${_f(-r * 1.3)} ${_f(r * 4.5)},${_f(-r * .6)} ${_f(r * 6)},${_f(r * .3)} C${_f(r * 4)},${_f(r * .3)} ${_f(r * 2)},${_f(r * .7)} 0,${_f(r * .45)}Z" fill="#FBF4E6" opacity=".55"/>`;
  s += `<circle r="${_f(r * 1.6)}" fill="url(#glow)"/><circle r="${_f(r * 1.05)}" fill="#EAF4FB" opacity=".45"/>`;
  return s + `<g transform="rotate(${_f(t * 20)})">${_mancha(0, 0, r * .55, r * .45, 5, '#8E8494')}</g><circle r="${_f(r * .5)}" fill="none" stroke="${INK}" stroke-width="${_f(r * .08)}" opacity=".8"/>`;
}
function asteroide(seed = 1, r = 90, t = 0) {
  const R = rnd(seed * 13 + 1), n = 11, pts = Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, k = .72 + .35 * R(); return [Math.cos(a) * r * k, Math.sin(a) * r * k * .85]; });
  let d = `M${_f((pts[0][0] + pts[n - 1][0]) / 2)},${_f((pts[0][1] + pts[n - 1][1]) / 2)}`;
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; d += ` Q${_f(p[0])},${_f(p[1])} ${_f((p[0] + q[0]) / 2)},${_f((p[1] + q[1]) / 2)}`; }
  const id = _uid('as');
  let c = ''; for (let i = 0; i < 5; i++) c += _crater((R() - .5) * r, (R() - .5) * r * .8, r * (.08 + .1 * R()), '#7E726E', '#BDB2AC');
  return `<g transform="rotate(${_f(t * 12 + seed * 40)})"><clipPath id="${id}"><path d="${d}Z"/></clipPath><path d="${d}Z" fill="#9C8F8A"/><g clip-path="url(#${id})">${c}<circle cx="${_f(-r * .3)}" cy="${_f(-r * .3)}" r="${_f(r * 1.1)}" fill="none" stroke="#5E556B" stroke-width="${_f(r * .7)}" opacity=".3" transform="translate(${_f(r * .8)},${_f(r * .8)})"/></g><path d="${d}Z" fill="none" stroke="${INK}" stroke-width="${_f(r * .05)}" stroke-linejoin="round"/></g>`;
}
function galaxia(t = 0, r = 260) {
  const R = rnd(77); let s = `<g transform="scale(1,.58) rotate(${_f(t * 6)})"><circle r="${_f(r * 1.1)}" fill="#3A3F7A" opacity=".35"/>`;
  for (let arm = 0; arm < 2; arm++) for (let i = 0; i < 90; i++) {
    const th = i / 90 * 9.4, q = r * .12 * Math.exp(.19 * th), a = th + arm * Math.PI + (R() - .5) * .35, d = q + (R() - .5) * r * .08;
    if (d > r * 1.05) continue; const c = ['#CFE3F7', '#F2A7B5', '#FBF4E6', '#B9A2E0'][Math.floor(R() * 4)];
    s += `<circle cx="${_f(Math.cos(a) * d)}" cy="${_f(Math.sin(a) * d)}" r="${_f(r * (.008 + .022 * R()))}" fill="${c}" opacity="${(.6 + .4 * R()).toFixed(2)}"/>`; }
  for (let arm = 0; arm < 2; arm++) { let p = ''; for (let th = 0; th <= 8.5; th += .25) { const q = r * .12 * Math.exp(.19 * th), a = th + arm * Math.PI + .25; p += `${p ? 'L' : 'M'}${_f(Math.cos(a) * q)},${_f(Math.sin(a) * q)}`; }
    s += `<path d="${p}" stroke="#9B7AD9" stroke-width="${_f(r * .06)}" fill="none" stroke-linecap="round" opacity=".35"/>`; }
  return s + `<circle r="${_f(r * .32)}" fill="url(#glow)"/><circle r="${_f(r * .13)}" fill="#F7E3A8"/><circle r="${_f(r * .07)}" fill="#FBF4E6"/></g>`;
}
function nebulosa(t = 0, r = 300) {
  const R = rnd(91); let s = '';
  for (let i = 0; i < 26; i++) { const x = (R() - .5) * r * 1.4 + Math.sin(t * .2 + i) * r * .03, y = (R() - .5) * r * .9, c = ['#E88FB0', '#9B7AD9', '#5F9FE0', '#5FA8A0', '#F2A7B5'][i % 5];
    s += _mancha(x, y, r * (.15 + .3 * R()), r * (.12 + .22 * R()), i + 3, c, .16); }
  s += `<circle r="${_f(r * .35)}" fill="url(#glow)" opacity=".6"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${_f((R() - .5) * r * 1.5)},${_f((R() - .5) * r)} q${_f(r * .3)},${_f(-r * .2)} ${_f(r * .6)},0" stroke="#F7D3E3" stroke-width="${_f(r * .025)}" fill="none" opacity=".4" stroke-linecap="round"/>`;
  for (let i = 0; i < 22; i++) { const x = (R() - .5) * r * 1.6, y = (R() - .5) * r * 1.1, k = r * (.006 + .012 * R()) * (1 + .5 * Math.sin(t * 3 + i)); s += `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(k)}" fill="#FBF4E6"/>`; }
  return s;
}
function estrellaHD(t = 0, r = 90, col = '#F7C948') {
  let s = `<circle r="${_f(r * 2)}" fill="url(#glow)"/>`, p = '';
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + t * .2, q = i % 2 ? r * .55 : r * (i % 4 ? 1.15 : 1.55); p += `${i ? 'L' : 'M'}${_f(Math.cos(a) * q)},${_f(Math.sin(a) * q)}`; }
  return s + `<path d="${p}Z" fill="${col}" stroke="${INK}" stroke-width="${_f(r * .05)}" stroke-linejoin="round"/><circle r="${_f(r * .42)}" fill="#FBF4E6" opacity=".7"/>`;
}
function telescopio(ang = -28) {
  const leg = (x2) => `<path d="M0,40 L${x2},260" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M0,40 L${x2},260" stroke="#8E8494" stroke-width="10" stroke-linecap="round"/>`;
  return leg(-120) + leg(120) + leg(15) + `<rect x="-26" y="10" width="52" height="46" rx="10" fill="#5E556B" stroke="${INK}" stroke-width="6"/>`
    + `<g transform="rotate(${ang})"><rect x="-170" y="-40" width="330" height="80" rx="18" fill="#4F8FD6" stroke="${INK}" stroke-width="7"/><rect x="140" y="-52" width="60" height="104" rx="14" fill="#2F6F7A" stroke="${INK}" stroke-width="7"/>`
    + `<ellipse cx="200" cy="0" rx="10" ry="44" fill="#CFEAF3" stroke="${INK}" stroke-width="5"/><rect x="-60" y="-40" width="26" height="80" fill="#F2C14E" stroke="${INK}" stroke-width="5"/>`
    + `<rect x="-215" y="-16" width="50" height="32" rx="8" fill="#5E556B" stroke="${INK}" stroke-width="6"/><rect x="-20" y="-78" width="120" height="26" rx="10" fill="#F4F1EA" stroke="${INK}" stroke-width="5"/>`
    + `<path d="M-120,-22 L100,-22" stroke="#9EC9F0" stroke-width="8" stroke-linecap="round" opacity=".6"/></g>`;
}
function roverMarte(t = 0) {
  const rueda = (x) => { let s = `<circle cx="${x}" cy="110" r="42" fill="#5E556B" stroke="${INK}" stroke-width="7"/><circle cx="${x}" cy="110" r="16" fill="#B3ABB0" stroke="${INK}" stroke-width="4"/>`;
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + t * 2.5; s += `<path d="M${_f(x + Math.cos(a) * 20)},${_f(110 + Math.sin(a) * 20)} L${_f(x + Math.cos(a) * 38)},${_f(110 + Math.sin(a) * 38)}" stroke="#8E8494" stroke-width="5"/>`; } return s; };
  return `<path d="M-190,110 L-120,40 L-40,110 M-120,40 L-60,40 M60,40 L140,40 L200,110 M140,40 L120,110" stroke="${INK}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-190,110 L-120,40 L-40,110 M-120,40 L-60,40 M60,40 L140,40 L200,110 M140,40 L120,110" stroke="#B3ABB0" stroke-width="8" fill="none" stroke-linecap="round"/>`
    + rueda(-190) + rueda(-40) + rueda(200) + `<rect x="-160" y="-30" width="320" height="80" rx="14" fill="#E6E1EF" stroke="${INK}" stroke-width="7"/>`
    + `<rect x="-200" y="-56" width="400" height="34" rx="8" fill="#4F8FD6" stroke="${INK}" stroke-width="6"/><path d="M-150,-56 v34 M-100,-56 v34 M-50,-56 v34 M0,-56 v34 M50,-56 v34 M100,-56 v34 M150,-56 v34" stroke="#2F5E9E" stroke-width="4"/>`
    + `<path d="M110,-56 L110,-200" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M110,-56 L110,-200" stroke="#F4F1EA" stroke-width="10" stroke-linecap="round"/>`
    + `<g transform="rotate(${_f(Math.sin(t * .8) * 18)} 110 -215)"><rect x="70" y="-245" width="90" height="50" rx="12" fill="#F4F1EA" stroke="${INK}" stroke-width="6"/><circle cx="96" cy="-220" r="12" fill="#2F6F7A" stroke="${INK}" stroke-width="4"/><circle cx="134" cy="-220" r="12" fill="#2F6F7A" stroke="${INK}" stroke-width="4"/></g>`
    + `<path d="M-120,-56 L-140,-110" stroke="${INK}" stroke-width="8"/><ellipse cx="-140" cy="-118" rx="34" ry="12" fill="#F4F1EA" stroke="${INK}" stroke-width="5" transform="rotate(-20 -140 -118)"/>`
    + `<rect x="-110" y="-12" width="60" height="30" rx="6" fill="#F2C14E" stroke="${INK}" stroke-width="4"/>`;
}
// Constelación con líneas que se dibujan con k (0 → 1). Por defecto, la Osa Mayor (el Cucharón).
function constelacion(k = 1, t = 0, P = [[-300, -60], [-180, -90], [-70, -60], [30, -10], [60, 110], [220, 120], [240, 0]], unir = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]) {
  let s = '', tot = unir.length;
  unir.forEach(([a, b], i) => { const kk = cl(k * tot - i); if (kk <= 0) return; const [x1, y1] = P[a], [x2, y2] = P[b];
    s += `<path d="M${x1},${y1} L${_f(mix(x1, x2, kk))},${_f(mix(y1, y2, kk))}" stroke="#9EC9F0" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14" opacity=".9"/>`; });
  P.forEach(([x, y], i) => { s += G(x, y, 1 + .15 * Math.sin(t * 3 + i), `<circle r="26" fill="url(#glow)"/>` + sparkle(0, 0, 16, '#FBF4E6')); });
  return s;
}

// ---------- Rótulo con línea: señala una parte (x0,y0) y pone el nombre en (x1,y1). Úsalo en coordenadas de pantalla. ----------
// La línea crece en 0.4 s desde a y todo se desvanece al llegar a b. Si el texto no cabe, se recorre para no salirse de la pantalla.
function rotulo(t, a, b, x0, y0, x1, y1, txt, col = '#FBF4E6', size = 46) {
  if (t < a || t > b) return ''; const k = eo(lin(t, a, a + .4)), o = 1 - lin(t, b - .25, b), xm = mix(x0, x1, k), ym = mix(y0, y1, k), an = x1 < x0 ? 'end' : 'start';
  const ancho = txt.length * size * .78; // el texto nunca se sale de la pantalla (márgenes de 50 px)
  const tx = an === 'end' ? Math.max(x1 - 16, 50 + ancho) : Math.min(x1 + 16, 1030 - ancho);
  return `<g opacity="${o.toFixed(2)}"><path d="M${x0},${y0} L${_f(xm)},${_f(ym)}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M${x0},${y0} L${_f(xm)},${_f(ym)}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`
    + `<circle cx="${x0}" cy="${y0}" r="12" fill="${col}" stroke="${INK}" stroke-width="5"/>${k > .55 ? big(txt, _f(tx), y1 + size * .36, size, col, 8, an) : ''}</g>`;
}
// trazo con contorno de tinta (tubos, vasos, nervios)
const _tubo = (d, w, col, extra = '') => `<path d="${d}" stroke="${INK}" stroke-width="${w + 8}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
// árbol que se ramifica (bronquios, dendritas, vasos): segmentos con tinta debajo
function _rama(x, y, ang, len, prof, w, col, seed, abre = .5) {
  const R = rnd(seed * 31 + 7), segs = [];
  const go = (x, y, a, l, d, w) => { const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; segs.push([x, y, x2, y2, w]);
    if (d > 0) { go(x2, y2, a - abre * (.7 + .6 * R()), l * (.62 + .15 * R()), d - 1, w * .68); go(x2, y2, a + abre * (.7 + .6 * R()), l * (.62 + .15 * R()), d - 1, w * .68); } };
  go(x, y, ang, len, prof, w);
  const seg = (c, add) => segs.map(([a, b, c2, d, w]) => `<path d="M${_f(a)},${_f(b)} L${_f(c2)},${_f(d)}" stroke="${c}" stroke-width="${_f(w + add)}" stroke-linecap="round"/>`).join('');
  return seg(INK, 6) + seg(col, 0);
}
const _latido = (t, lpm = 72) => { const ph = (t % (60 / lpm)) / (60 / lpm); return _pulso(ph, .06, .05) + .6 * _pulso(ph, .3, .05); };

// ---------- Cuerpo humano ----------
function corazonHD(t = 0, lpm = 72) {
  const k = 1 + .05 * _latido(t, lpm);
  return `<g transform="scale(${k.toFixed(3)})">`
    + _tubo('M-95,-60 L-95,-215', 54, '#5E86C9') + _tubo('M-80,150 L-80,215', 44, '#5E86C9')
    + _tubo('M-15,-70 C-25,-210 85,-245 115,-110', 58, '#D9645A') + _tubo('M5,-175 L-5,-262 M40,-196 L45,-275 M75,-188 L95,-262', 22, '#D9645A')
    + _tubo('M30,-60 C35,-120 40,-140 55,-160 M50,-150 C10,-170 -30,-175 -60,-160 M55,-155 C90,-170 140,-160 165,-140', 40, '#5E86C9')
    + `<ellipse cx="-140" cy="-40" rx="52" ry="66" fill="#E07A6E" stroke="${INK}" stroke-width="7"/><path d="M150,-75 q40,-5 35,35 q-25,10 -40,-10Z" fill="#E07A6E" stroke="${INK}" stroke-width="6"/>`
    + `<path d="M-145,-50 C-185,10 -170,110 -105,165 C-45,215 50,245 120,250 C160,180 195,70 178,-5 C165,-60 115,-90 60,-82 L-60,-82 C-100,-86 -130,-72 -145,-50Z" fill="#C9534A" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`
    + `<path d="M-145,-50 C-185,10 -170,110 -105,165 C-70,195 -20,212 25,222 C-20,150 -10,40 25,-80 L-60,-82 C-100,-86 -130,-72 -145,-50Z" fill="#D9645A"/>`
    + `<path d="M25,-80 C-10,40 -20,150 25,222" stroke="#F2D49A" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M25,-80 C-10,40 -20,150 25,222" stroke="#A93D37" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + `<path d="M5,20 q40,10 70,-5 M0,110 q35,15 75,0 M-40,-20 q-30,40 -70,40" stroke="#A93D37" stroke-width="5" fill="none" stroke-linecap="round"/>`
    + `<path d="M-120,40 Q-125,100 -90,140" stroke="#EE9AA6" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>`
    + `<path d="M-145,-50 C-185,10 -170,110 -105,165 C-45,215 50,245 120,250 C160,180 195,70 178,-5 C165,-60 115,-90 60,-82 L-60,-82 C-100,-86 -130,-72 -145,-50Z" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
}
function pulmonesHD(t = 0, periodo = 4) {
  const k = 1 + .06 * (.5 - .5 * Math.cos(t / periodo * 6.283));
  const der = `M-38,-150 C-90,-172 -172,-112 -192,0 C-207,92 -202,172 -172,202 C-130,222 -70,204 -42,172 C-30,90 -34,-60 -38,-150Z`;
  const izq = `M38,-150 C90,-172 172,-112 192,0 C207,92 202,172 172,202 C130,222 82,206 56,182 C82,142 88,110 62,92 C46,42 40,-60 38,-150Z`;
  const pulmon = (d, cx, lobs, seed, dir) => `<g transform="translate(${cx},30) scale(${k.toFixed(3)},${(1 + (k - 1) * .6).toFixed(3)}) translate(${-cx},-30)"><path d="${d}" fill="#EE9AA6" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`
    + `<path d="${d}" fill="#F6B9C3" transform="translate(${cx * .1},-14) scale(.86)" opacity=".7"/>${lobs}${_rama(dir * 70, -10, dir > 0 ? 1.0 : 2.14, 70, 3, 14, '#F8E3E6', seed, .45)}</g>`;
  return `<path d="M-24,-240 L-24,-70 M24,-240 L24,-70" stroke="${INK}" stroke-width="8"/><rect x="-24" y="-240" width="48" height="175" fill="#F3D9D0"/>`
    + Array.from({ length: 7 }, (_, i) => `<path d="M-24,${-228 + i * 24} q24,10 48,0" stroke="#D9B6AE" stroke-width="8" fill="none"/>`).join('')
    + pulmon(der, -110, `<path d="M-185,-20 Q-120,-5 -45,-35 M-170,150 Q-120,60 -40,10" stroke="#C97A88" stroke-width="6" fill="none"/>`, 3, -1)
    + pulmon(izq, 110, `<path d="M180,140 Q120,40 45,-20" stroke="#C97A88" stroke-width="6" fill="none"/>`, 5, 1)
    + _tubo('M0,-75 L0,-62 M0,-62 L-70,-10 M0,-62 L70,-10', 26, '#F3D9D0');
}
// cerebroHD(t, foco, colores): foco = 'frontal' | 'parietal' | 'occipital' | 'temporal' | 'cerebelo' | 'tronco'
function cerebroHD(t = 0, foco = null, colores = true) {
  const out = `M-215,30 C-245,-60 -180,-160 -50,-165 C60,-172 190,-130 220,-30 C235,30 200,72 150,62 C110,92 40,100 -20,82 C-80,96 -170,92 -215,30Z`, id = _uid('br');
  const L = { frontal: ['M-300,-300 L-5,-300 L-45,-40 L-115,22 L-160,300 L-300,300Z', '#F2A7B5'], parietal: ['M-5,-300 L135,-300 L125,-35 L-45,-40Z', '#F2C98A'],
    occipital: ['M135,-300 L300,-300 L300,300 L175,300 L175,45 L125,-35Z', '#A9C7EE'], temporal: ['M-160,300 L-115,22 L-45,-40 L125,-35 L175,45 L175,300Z', '#B9E0A5'] };
  const c = (n, col) => foco && foco !== n ? '#CFC8D6' : colores ? col : '#F2A7B5', op = n => 1, glow = n => foco === n ? .5 + .5 * Math.sin(t * 5) : 0;
  let s = `<path d="M30,60 C40,120 55,170 70,215" stroke="${INK}" stroke-width="66" stroke-linecap="round"/><path d="M30,60 C40,120 55,170 70,215" stroke="${c('tronco', '#E9B8A0')}" stroke-width="52" stroke-linecap="round" opacity="${op('tronco')}"/>`;
  s += `<g opacity="${op('cerebelo')}"><ellipse cx="140" cy="92" rx="82" ry="50" fill="${c('cerebelo', '#C9A7E0')}" stroke="${INK}" stroke-width="8"/>` + [0, 1, 2, 3].map(i => `<path d="M${72 + i * 6},${70 + i * 14} Q140,${58 + i * 16} ${210 - i * 4},${76 + i * 12}" stroke="${INK}" stroke-width="4" fill="none" opacity=".5"/>`).join('') + `</g>`;
  s += `<clipPath id="${id}"><path d="${out}"/></clipPath><path d="${out}" fill="#F2A7B5"/><g clip-path="url(#${id})">`;
  for (const [n, [d, col]] of Object.entries(L)) s += `<path d="${d}" fill="${c(n, col)}" opacity="${op(n)}"/>` + (glow(n) ? `<path d="${d}" fill="#FBF4E6" opacity="${(glow(n) * .25).toFixed(2)}"/>` : '');
  const R = rnd(5); for (let i = 0; i < 26; i++) { const x = -200 + R() * 400, y = -150 + R() * 210; s += `<path d="M${_f(x)},${_f(y)} q${_f(12 + R() * 14)},${_f(-14 - R() * 10)} ${_f(28 + R() * 10)},${_f(-2 + R() * 6)} q${_f(8)},${_f(14)} ${_f(22)},${_f(4)}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".35"/>`; }
  s += `</g><path d="M-5,-168 C-15,-110 -30,-70 -45,-40" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-125,28 C-80,-10 -10,-40 125,-35" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  return s + `<path d="${out}" fill="none" stroke="${INK}" stroke-width="9"/>`;
}
function ojoHD(t = 0, mirada = 0, pupila = .4, col = '#5FA8A0') {
  const id = _uid('oj'), alm = 'M-175,0 Q-60,-125 175,0 Q60,125 -175,0Z', x = mirada * 55, pr = 18 + 30 * cl(pupila);
  let ir = ''; for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283; ir += `<path d="M${_f(x + Math.cos(a) * (pr + 4))},${_f(Math.sin(a) * (pr + 4))} L${_f(x + Math.cos(a) * 66)},${_f(Math.sin(a) * 66)}" stroke="${i % 2 ? '#FBF4E6' : '#2F6F7A'}" stroke-width="3" opacity=".45"/>`; }
  return `<clipPath id="${id}"><path d="${alm}"/></clipPath><path d="${alm}" fill="#F7F1E8"/><g clip-path="url(#${id})">`
    + `<path d="M-170,-5 q30,-10 50,5 q15,-15 35,-5 M170,8 q-30,5 -45,-8 q-20,10 -35,0" stroke="#E2766C" stroke-width="3" fill="none" opacity=".5"/>`
    + `<circle cx="${_f(x)}" r="72" fill="${col}" stroke="${INK}" stroke-width="6"/>${ir}<circle cx="${_f(x)}" r="72" fill="none" stroke="#2B4F57" stroke-width="10" opacity=".6"/>`
    + `<circle cx="${_f(x)}" r="${_f(pr)}" fill="${INK}"/><circle cx="${_f(x - 24)}" cy="-26" r="15" fill="#FBF4E6"/><circle cx="${_f(x + 20)}" cy="20" r="7" fill="#FBF4E6" opacity=".8"/>`
    + `<path d="M-180,-40 Q-60,-150 180,-40 L180,-160 L-180,-160Z" fill="#E9914F" opacity=".0"/><path d="${alm}" fill="none" stroke="#1E2242" stroke-width="40" opacity=".12"/></g>`
    + `<path d="${alm}" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`
    + [-.75, -.45, -.15, .15, .45].map(u => { const px = u * 175, py = -125 * (1 - u * u) * .72 - 6; return `<path d="M${_f(px)},${_f(py)} q${_f(u * 12)},-24 ${_f(u * 22 + 6)},-34" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }).join('');
}
// Ojo en corte: córnea, iris, cristalino, retina y nervio óptico; con rayos de luz que llegan a la retina
function ojoCorte(t = 0, luz = true) {
  const id = _uid('oc');
  let s = _tubo('M140,0 C190,-5 220,10 270,0', 46, '#F2C98A') + `<clipPath id="${id}"><circle r="150"/></clipPath><circle r="150" fill="#F7F1E8" stroke="${INK}" stroke-width="9"/>`
    + `<g clip-path="url(#${id})"><circle r="150" fill="none" stroke="#E2766C" stroke-width="30" stroke-dasharray="620 400" stroke-dashoffset="-160"/><circle r="128" fill="#EAF4F7"/>`
    + `<path d="M138,-20 L60,-60 M138,20 L70,70 M140,0 L50,5" stroke="#D9645A" stroke-width="5" opacity=".6"/></g>`
    + `<path d="M-128,-78 Q-205,0 -128,78" fill="#CFEAF3" fill-opacity=".8" stroke="${INK}" stroke-width="7"/>`
    + `<path d="M-118,-92 L-118,-40 M-118,40 L-118,92" stroke="#5FA8A0" stroke-width="18" stroke-linecap="round"/>`
    + `<ellipse cx="-92" rx="28" ry="56" fill="#F2E3B0" stroke="${INK}" stroke-width="6"/><circle cx="144" r="10" fill="#F2C14E" stroke="${INK}" stroke-width="4"/>`;
  if (luz) { const k = (t * .8) % 1; for (const y0 of [-60, 60]) s += `<path d="M-330,${y0} L-95,${y0 * .7} L140,0" stroke="#F2C14E" stroke-width="7" fill="none" stroke-dasharray="40 22" stroke-dashoffset="${_f(-k * 62)}" stroke-linecap="round"/>`; }
  return s;
}
function rinon() {
  const p = 'M-30,-150 C60,-172 122,-90 116,0 C110,100 52,172 -30,152 C-90,137 -106,82 -70,42 C-50,20 -50,-20 -70,-42 C-106,-82 -95,-140 -30,-150Z';
  let s = _tubo('M-60,-20 C-120,-30 -160,-40 -210,-40', 26, '#D9645A') + _tubo('M-60,10 C-120,15 -160,20 -210,25', 30, '#5E86C9') + _tubo('M-62,30 C-95,60 -85,140 -80,235', 24, '#F2C98A');
  s += `<path d="${p}" fill="#B5544C" stroke="${INK}" stroke-width="9"/><path d="${p}" fill="#C96A5E" transform="translate(12,0) scale(.78)"/>`;
  for (let i = 0; i < 7; i++) { const a = -1.25 + i * .42, x0 = -10 + Math.cos(a) * 90, y0 = Math.sin(a) * 110; s += `<path d="M${_f(x0 + Math.cos(a + 1.57) * 16)},${_f(y0 + Math.sin(a + 1.57) * 16)} L${_f(x0 - Math.cos(a + 1.57) * 16)},${_f(y0 - Math.sin(a + 1.57) * 16)} L${_f(-35 + Math.cos(a) * 25)},${_f(Math.sin(a) * 30)}Z" fill="#9E4038" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`; }
  return s + `<path d="M-30,-60 Q-80,-30 -70,0 Q-80,30 -30,60 Q-45,0 -30,-60Z" fill="#F2C98A" stroke="${INK}" stroke-width="5"/><path d="M30,-110 Q70,-80 80,-30" stroke="#E08A7E" stroke-width="10" fill="none" stroke-linecap="round"/>`;
}
function higado() {
  return `<path d="M-205,-60 C-150,-130 60,-142 192,-92 C225,-76 212,-40 170,-10 C90,50 -40,100 -140,92 C-212,82 -232,-12 -205,-60Z" fill="#A9473F" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`
    + `<path d="M-205,-60 C-150,-130 -40,-138 30,-130 C10,-60 -10,20 -40,85 C-80,96 -120,95 -140,92 C-212,82 -232,-12 -205,-60Z" fill="#B9564C"/>`
    + `<path d="M30,-130 C10,-60 -10,20 -40,85" stroke="#8A3A33" stroke-width="6" fill="none"/><path d="M-160,-70 Q-120,-100 -60,-105" stroke="#D07A6E" stroke-width="12" fill="none" stroke-linecap="round"/>`
    + `<path d="M15,62 C-5,95 0,140 35,145 C70,148 75,105 60,70Z" fill="#7CC26A" stroke="${INK}" stroke-width="7"/>`
    + `<path d="M-205,-60 C-150,-130 60,-142 192,-92 C225,-76 212,-40 170,-10 C90,50 -40,100 -140,92 C-212,82 -232,-12 -205,-60Z" fill="none" stroke="${INK}" stroke-width="9"/>`;
}
// Aparato digestivo con un bocado que avanza (t)
function digestivo(t = 0) {
  let int = 'M-95,10'; for (let i = 0; i < 5; i++) { const y = 10 + i * 42, dir = i % 2 ? -1 : 1; int += ` C${dir * -40},${y - 30} ${dir * 40},${y + 30} ${dir * 95},${y} q${dir * 30},21 0,42`; }
  const colon = 'M-30,270 Q-150,270 -150,200 L-150,-25 Q-150,-45 -125,-45 L125,-45 Q150,-45 150,-25 L150,210 Q150,250 110,255 L40,262 Q15,265 15,300';
  const bolo = (d, w, v, off = 0) => `<path d="${d}" pathLength="1000" stroke="#C9783C" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="14 986" stroke-dashoffset="${_f(-((t * v + off) % 1000))}"/>`;
  const estomago = `<path d="M10,-185 C30,-160 15,-120 -5,-95 C-40,-50 0,-15 60,-25 C125,-35 150,-100 130,-150 C110,-200 60,-205 40,-175Z" fill="#EE9AA6" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`
    + `<path d="M20,-140 Q60,-120 110,-140 M5,-100 Q60,-80 120,-105" stroke="#D97F8E" stroke-width="5" fill="none"/>`;
  return `<g transform="translate(-95,-195) scale(.5)">${higado()}</g>`
    + _tubo(colon, 44, '#D9A07A', 'stroke-dasharray="6 26"') + `<path d="${colon}" stroke="#D9A07A" stroke-width="38" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`
    + _tubo('M-10,-60 C-50,-55 -115,-30 -95,10', 22, '#F2B7A8') + _tubo(int, 26, '#F2B7A8') + bolo(int, 20, 160, 300)
    + _tubo('M-5,-360 C-5,-300 5,-240 10,-180', 30, '#E8A3A0') + bolo('M-5,-360 C-5,-300 5,-240 10,-180', 22, 260) + estomago;
}
function craneo() {
  return `<path d="M-150,-20 C-165,-185 165,-185 150,-20 C150,40 122,72 112,112 L-112,112 C-122,72 -150,40 -150,-20Z" fill="#F3E6CF" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`
    + `<path d="M-112,112 Q-122,195 -42,222 L42,222 Q122,195 112,112Z" fill="#EADBC0" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`
    + `<path d="M-60,-135 q15,-12 25,0 t25,0 t25,0 t25,0" stroke="#C9B79A" stroke-width="5" fill="none"/>`
    + `<path d="M-105,-10 C-110,-55 -20,-60 -18,-12 C-16,30 -100,35 -105,-10Z M105,-10 C110,-55 20,-60 18,-12 C16,30 100,35 105,-10Z" fill="#5E556B" stroke="${INK}" stroke-width="7"/>`
    + `<path d="M0,35 L-24,82 Q0,92 24,82Z" fill="#5E556B" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M-140,40 Q-110,60 -80,50 M140,40 Q110,60 80,50" stroke="#C9B79A" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + Array.from({ length: 8 }, (_, i) => `<rect x="${-80 + i * 20}" y="108" width="20" height="30" rx="5" fill="#F7F1E8" stroke="${INK}" stroke-width="4"/><rect x="${-80 + i * 20}" y="140" width="20" height="28" rx="5" fill="#F7F1E8" stroke="${INK}" stroke-width="4"/>`).join('')
    + `<path d="M-120,-90 Q-100,-130 -60,-140" stroke="#FBF4E6" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>`;
}
// hueso entre dos puntos con extremos redondeados
const _hueso = (x1, y1, x2, y2, w = 16) => { const a = Math.atan2(y2 - y1, x2 - x1), px = Math.cos(a + 1.57) * w * .45, py = Math.sin(a + 1.57) * w * .45;
  const knob = (x, y) => `<circle cx="${_f(x + px)}" cy="${_f(y + py)}" r="${_f(w * .55)}" fill="#F3E6CF" stroke="${INK}" stroke-width="4"/><circle cx="${_f(x - px)}" cy="${_f(y - py)}" r="${_f(w * .55)}" fill="#F3E6CF" stroke="${INK}" stroke-width="4"/>`;
  return knob(x1, y1) + knob(x2, y2) + `<path d="M${_f(x1)},${_f(y1)} L${_f(x2)},${_f(y2)}" stroke="${INK}" stroke-width="${w + 8}" stroke-linecap="round"/><path d="M${_f(x1)},${_f(y1)} L${_f(x2)},${_f(y2)}" stroke="#F3E6CF" stroke-width="${w}" stroke-linecap="round"/>`; };
function esqueleto(t = 0) {
  const sw = Math.sin(t * 1.5) * 4; let s = '';
  for (const sg of [-1, 1]) { // piernas y brazos
    s += _hueso(sg * 55, 120, sg * 66, 335, 20) + `<circle cx="${sg * 66}" cy="340" r="15" fill="#F3E6CF" stroke="${INK}" stroke-width="5"/>` + _hueso(sg * 60, 355, sg * 62, 560, 14) + _hueso(sg * 78, 360, sg * 80, 555, 8)
      + `<path d="M${sg * 55},575 L${sg * 120},585" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M${sg * 55},575 L${sg * 120},585" stroke="#F3E6CF" stroke-width="20" stroke-linecap="round"/>`;
    const ex = sg * 150 + sg * sw, wx = sg * 160 + sg * sw * 2;
    s += _hueso(sg * 128, -225, ex, -60, 16) + _hueso(ex, -50, wx - sg * 8, 90, 9) + _hueso(ex + sg * 12, -50, wx + sg * 8, 90, 9)
      + `<circle cx="${wx}" cy="110" r="20" fill="#F3E6CF" stroke="${INK}" stroke-width="5"/>` + [-12, -4, 4, 12].map(d => _hueso(wx + d, 125, wx + d * 1.6, 165, 5)).join('');
    s += _hueso(0, -235, sg * 128, -228, 10);
  }
  for (let i = 0; i < 6; i++) { const y = -215 + i * 26, w = 95 + i * 6; s += `<path d="M0,${y} C${-w},${y - 15} ${-w - 10},${y + 40} ${-w + 30},${y + 50} M0,${y} C${w},${y - 15} ${w + 10},${y + 40} ${w - 30},${y + 50}" stroke="${INK}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M0,${y} C${-w},${y - 15} ${-w - 10},${y + 40} ${-w + 30},${y + 50} M0,${y} C${w},${y - 15} ${w + 10},${y + 40} ${w - 30},${y + 50}" stroke="#F3E6CF" stroke-width="9" fill="none" stroke-linecap="round"/>`; }
  for (let i = 0; i < 14; i++) s += `<ellipse cx="0" cy="${-240 + i * 22}" rx="${13 + i * .6}" ry="10" fill="#F3E6CF" stroke="${INK}" stroke-width="4"/>`;
  s += `<rect x="-12" y="-225" width="24" height="120" rx="10" fill="#F3E6CF" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-20,75 C-60,60 -110,70 -100,110 C-90,140 -40,135 -15,130 L15,130 C40,135 90,140 100,110 C110,70 60,60 20,75Z" fill="#F3E6CF" stroke="${INK}" stroke-width="7"/><ellipse cx="0" cy="112" rx="22" ry="16" fill="#5E556B" opacity=".5"/>`;
  return s + `<g transform="translate(0,-330) scale(.5)">${craneo()}</g>`;
}
function neurona(t = 0) {
  const ax = x => 20 * Math.sin(x * .012);
  let a = 'M-200,0'; for (let x = -200; x <= 280; x += 20) a += ` L${x},${_f(ax(x))}`;
  let s = '';
  for (let i = 0; i < 6; i++) { const ang = 1.57 + (i - 2.5) * .5 + (i > 2 ? 0 : 3.14) * 0; s += _rama(-260, 0, Math.PI + (i - 2.5) * .55, 70, 3, 18, '#C9A7E0', i + 2, .5); }
  s += _tubo(a, 18, '#C9A7E0');
  for (let x = -170; x < 250; x += 70) s += `<rect x="${x}" y="${_f(ax(x + 25) - 22)}" width="50" height="44" rx="20" fill="#F3E6CF" stroke="${INK}" stroke-width="5" transform="rotate(${_f(Math.atan(Math.cos((x + 25) * .012) * .24) * 57.3)} ${x + 25} ${_f(ax(x + 25))})"/>`;
  for (const ang of [-.6, -.2, .2, .6]) { const x2 = 280 + Math.cos(ang) * 80, y2 = ax(280) + Math.sin(ang) * 80; s += _tubo(`M280,${_f(ax(280))} L${_f(x2)},${_f(y2)}`, 10, '#C9A7E0') + `<circle cx="${_f(x2)}" cy="${_f(y2)}" r="16" fill="#F2C14E" stroke="${INK}" stroke-width="5"/>`; }
  s += _mancha(-260, 0, 68, 58, 3, '#B993D8') + `<path d="M-322,-20 C-330,-60 -220,-75 -200,-25 C-185,20 -240,62 -280,50 C-320,40 -315,10 -322,-20Z" fill="none" stroke="${INK}" stroke-width="0"/>`;
  s += `<circle cx="-260" r="62" fill="none" stroke="${INK}" stroke-width="7" opacity="0"/><circle cx="-262" cy="2" r="28" fill="#8E6FC0" stroke="${INK}" stroke-width="5"/><circle cx="-268" cy="-4" r="9" fill="#5E4A9A"/>`;
  const px = -200 + ((t * 320) % 520); s += `<circle cx="${_f(px)}" cy="${_f(ax(px))}" r="34" fill="url(#glow)"/><circle cx="${_f(px)}" cy="${_f(ax(px))}" r="12" fill="#F2C14E" stroke="${INK}" stroke-width="4"/>`;
  return s;
}
// músculo que se contrae: c = 0 (relajado) → 1 (contraído)
function musculo(c = 0) {
  const L = 230 * (1 - .22 * c), h = 70 * (1 + .45 * c), body = `M${-L},0 C${-L * .6},${-h * 1.3} ${L * .6},${-h * 1.3} ${L},0 C${L * .6},${h * 1.3} ${-L * .6},${h * 1.3} ${-L},0Z`;
  let f = ''; for (let i = -3; i <= 3; i++) f += `<path d="M${_f(-L * .92)},${_f(i * 4)} C${_f(-L * .5)},${_f(i * h * .3)} ${_f(L * .5)},${_f(i * h * .3)} ${_f(L * .92)},${_f(i * 4)}" stroke="#B5483F" stroke-width="5" fill="none" opacity=".7"/>`;
  return _tubo(`M-300,0 L${_f(-L + 10)},0`, 22, '#F3E6CF') + _tubo(`M${_f(L - 10)},0 L300,0`, 22, '#F3E6CF') + `<path d="${body}" fill="#D9645A" stroke="${INK}" stroke-width="9"/>${f}`
    + `<path d="M${_f(-L * .5)},${_f(-h * .7)} Q0,${_f(-h * 1.0)} ${_f(L * .4)},${_f(-h * .72)}" stroke="#EE9AA6" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>`;
}
function pielCapas(t = 0) {
  const W2 = 270, id = _uid('pc'), top = x => -230 + 8 * Math.sin(x * .03);
  let surf = `M${-W2},${_f(top(-W2))}`; for (let x = -W2; x <= W2; x += 15) surf += ` L${x},${_f(top(x))}`;
  let s = `<clipPath id="${id}"><path d="${surf} L${W2},230 L${-W2},230Z"/></clipPath><g clip-path="url(#${id})">`
    + `<rect x="${-W2}" y="-260" width="${W2 * 2}" height="100" fill="#F2C3A0"/><rect x="${-W2}" y="-170" width="${W2 * 2}" height="230" fill="#F6D9C4"/><rect x="${-W2}" y="60" width="${W2 * 2}" height="180" fill="#F7E3A8"/>`
    + `<path d="${surf}" stroke="#E7AE8A" stroke-width="20" fill="none"/>`;
  for (let i = 0; i < 20; i++) s += `<path d="M${-W2 + i * 28},-200 l0,30" stroke="#E3A983" stroke-width="3"/>`;
  const R = rnd(4); for (let i = 0; i < 18; i++) s += `<path d="M${_f(-W2 + R() * W2 * 2)},${_f(-140 + R() * 180)} q15,-12 30,0 t30,0" stroke="#E9BFA6" stroke-width="4" fill="none"/>`;
  for (let i = 0; i < 16; i++) s += `<circle cx="${-W2 + 30 + (i % 8) * 70 + (Math.floor(i / 8) % 2) * 35}" cy="${100 + Math.floor(i / 8) * 70}" r="33" fill="#F9EBC0" stroke="#D9B86A" stroke-width="4"/>`;
  s += _tubo(`M${-W2},80 C-150,60 -50,95 60,75 S200,90 ${W2},70`, 16, '#D9645A') + _tubo(`M${-W2},110 C-150,92 -40,125 60,105 S200,120 ${W2},100`, 16, '#5E86C9');
  s += _tubo('M-40,78 C-40,10 20,10 20,-150 M20,-150 C30,-120 60,-60 60,72', 7, '#D9645A');
  s += _tubo('M160,-50 L180,-230', 9, '#F2C98A') + _tubo('M-260,40 C-150,30 -60,40 60,30', 6, '#F2C14E');
  s += `<path d="M135,-40 q30,-15 45,10 q-10,25 -40,15 q-25,20 -45,-5 q15,-25 40,-20" stroke="#9EC9F0" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
  s += `<path d="M-120,40 C-150,0 -110,-150 -118,-230" stroke="${INK}" stroke-width="40" fill="none"/><path d="M-120,40 C-150,0 -110,-150 -118,-230" stroke="#F6D9C4" stroke-width="30" fill="none"/>`
    + `<ellipse cx="-122" cy="36" rx="24" ry="20" fill="#E9A07A" stroke="${INK}" stroke-width="5"/>` + _tubo(`M-122,30 C-130,-50 -112,-180 -118,-250 C-120,-300 -95,-340 -60,${_f(-360 + Math.sin(t * 2) * 6)}`, 10, '#7A5A48')
    + `<ellipse cx="-90" cy="-80" rx="22" ry="30" fill="#F2C14E" stroke="${INK}" stroke-width="5"/>`;
  return s + `<path d="${surf} L${W2},230 L${-W2},230Z" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M${-W2},-160 L${W2},-160 M${-W2},60 L${W2},60" stroke="${INK}" stroke-width="4" stroke-dasharray="14 10" opacity=".5"/>`;
}
// Oído en corte: pabellón, conducto, tímpano, huesecillos, cóclea y nervio, con ondas de sonido (t)
function oidoHD(t = 0) {
  let s = `<rect x="-120" y="-200" width="420" height="400" rx="60" fill="#E9DFCF" stroke="${INK}" stroke-width="8"/>`;
  for (let i = 0; i < 3; i++) { const k = ((t * .9 + i / 3) % 1), x = -330 + k * 90; s += `<path d="M${_f(x)},-70 Q${_f(x + 30)},0 ${_f(x)},70" stroke="#9EC9F0" stroke-width="10" fill="none" stroke-linecap="round" opacity="${(1 - k).toFixed(2)}"/>`; }
  s += `<path d="M-150,-170 C-260,-160 -270,20 -200,90 C-170,120 -150,140 -150,170 C-130,180 -110,160 -120,120 C-140,70 -170,40 -175,-10 C-180,-90 -130,-110 -120,-150Z" fill="#F2B7A8" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`
    + `<rect x="-160" y="-22" width="140" height="44" fill="#F6D9C4" stroke="${INK}" stroke-width="6"/><ellipse cx="-20" rx="9" ry="40" fill="#F2C98A" stroke="${INK}" stroke-width="5"/>`
    + `<path d="M-12,-10 L15,-30 L35,-15 M35,-15 L50,0 L45,20 M45,20 L70,15" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-12,-10 L15,-30 L35,-15 M35,-15 L50,0 L45,20 M45,20 L70,15" stroke="#F3E6CF" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + _tubo('M70,-30 C40,-60 50,-120 95,-125 C135,-128 140,-70 110,-40', 12, '#EE9AA6') + _tubo('M95,-35 C105,-80 150,-110 180,-85 C205,-60 175,-25 140,-25', 12, '#EE9AA6')
    + _tubo('M60,-20 C40,-30 45,-75 85,-70', 12, '#EE9AA6') + `<ellipse cx="95" cy="-22" rx="34" ry="22" fill="#EE9AA6" stroke="${INK}" stroke-width="6"/>`;
  let sp = ''; for (let a = 0; a < 15; a += .25) { const q = 50 - a * 3, x = 130 + Math.cos(a) * q, y = 40 + Math.sin(a) * q * .85; sp += `${sp ? 'L' : 'M'}${_f(x)},${_f(y)}`; }
  return s + _tubo('M80,40 L180,40 Q240,40 280,80', 14, '#F2C14E') + `<circle cx="130" cy="40" r="58" fill="#EE9AA6" stroke="${INK}" stroke-width="7"/><path d="${sp}" stroke="#C96A7A" stroke-width="7" fill="none" stroke-linecap="round"/>`;
}
function dienteCorte(caries = false) {
  const d = 'M-110,-150 C-120,-200 -60,-210 -40,-185 Q0,-170 40,-185 C60,-210 120,-200 110,-150 L100,-20 C95,60 90,140 60,200 Q45,215 30,200 L12,60 Q0,40 -12,60 L-30,200 Q-45,215 -60,200 C-90,140 -95,60 -100,-20Z', id = _uid('dc');
  let s = `<rect x="-200" y="-10" width="400" height="250" rx="30" fill="#E9DFCF" stroke="${INK}" stroke-width="7"/>`
    + `<clipPath id="${id}"><rect x="-300" y="-300" width="600" height="270"/></clipPath>`
    + `<path d="${d}" fill="#EFE3C8" stroke="${INK}" stroke-width="8"/><path d="${d}" fill="#F7F1E8" clip-path="url(#${id})"/>`
    + `<path d="${d}" fill="#F3D9A4" transform="translate(0,-12) scale(.8,.9)"/>`
    + `<path d="${d}" fill="#EE9AA6" stroke="#C96A7A" stroke-width="5" transform="translate(0,15) scale(.42,.74)"/>`
    + `<path d="M-14,-40 L-24,150 M14,-40 L24,150" stroke="#D9645A" stroke-width="4"/><path d="M-6,-40 L-14,150 M6,-40 L14,150" stroke="#5E86C9" stroke-width="4"/><path d="M0,-40 L0,40" stroke="#F2C14E" stroke-width="4"/>`
    + `<path d="M-200,-10 L-200,30 Q-160,25 -110,-25 Q-100,-40 -102,-50 Q-150,-30 -200,-10Z M200,-10 L200,30 Q160,25 110,-25 Q100,-40 102,-50 Q150,-30 200,-10Z" fill="#E58C97" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M-80,-165 Q-70,-190 -45,-180" stroke="#FBF4E6" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  if (caries) s += `<path d="M45,-185 C55,-170 75,-150 60,-120 C50,-100 30,-110 28,-130 C25,-150 30,-175 45,-185Z" fill="#6B4E3D" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="-150" r="10" fill="#8E6650"/>`;
  return s;
}
// Vaso sanguíneo en corte con glóbulos que fluyen (t)
function vasoSanguineo(t = 0, w = 640) {
  const id = _uid('vs'), h = 110, R = rnd(8);
  let cel = ''; for (let i = 0; i < 18; i++) { const y = (R() - .5) * h * 1.5, v = 160 * (1 - Math.pow(y / h, 2)), x = ((R() * (w + 120) + t * v) % (w + 120)) - w / 2 - 60, rot = R() * 60 - 30;
    cel += i % 9 === 4 ? G(x, y, .5, globuloBlanco(70, t)) : i % 7 === 3 ? G(x, y, .8, plaqueta(16, i)) : `<g transform="translate(${_f(x)},${_f(y)}) rotate(${_f(rot)})"><ellipse rx="30" ry="22" fill="#D9574F" stroke="${INK}" stroke-width="4"/><ellipse rx="15" ry="9" fill="#B8433D"/></g>`; }
  return `<clipPath id="${id}"><rect x="${-w / 2}" y="${-h + 4}" width="${w}" height="${2 * h - 8}"/></clipPath>`
    + `<rect x="${-w / 2}" y="${-h - 34}" width="${w}" height="${2 * h + 68}" rx="30" fill="#C9534A" stroke="${INK}" stroke-width="8"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="${2 * h}" fill="#F2C3B8"/>`
    + `<g clip-path="url(#${id})">${cel}</g><path d="M${-w / 2 + 20},${-h - 18} L${w / 2 - 20},${-h - 18}" stroke="#E07A6E" stroke-width="8" stroke-linecap="round"/>`
    + `<ellipse cx="${-w / 2}" rx="36" ry="${h + 34}" fill="#B5483F" stroke="${INK}" stroke-width="7"/><ellipse cx="${-w / 2}" rx="22" ry="${h}" fill="#F2C3B8"/>`;
}
function virusProp(t = 0, r = 90, col = '#9B7AD9', esp = '#7CC26A') {
  let s = ''; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + t * .4, x = Math.cos(a) * r, y = Math.sin(a) * r;
    s += _tubo(`M${_f(x * .9)},${_f(y * .9)} L${_f(x * 1.3)},${_f(y * 1.3)}`, 8, esp) + `<circle cx="${_f(x * 1.38)}" cy="${_f(y * 1.38)}" r="${_f(r * .13)}" fill="${esp}" stroke="${INK}" stroke-width="5"/>`; }
  const R = rnd(12); let d = ''; for (let i = 0; i < 10; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * r * .75; d += `<circle cx="${_f(Math.cos(a) * q)}" cy="${_f(Math.sin(a) * q)}" r="${_f(r * .07)}" fill="#C9A7E0" opacity=".8"/>`; }
  return s + _esfera(r, col, d);
}
function anticuerpo() {
  return _tubo('M-14,180 L-14,20 M14,180 L14,20', 26, '#5F9FE0') + _tubo('M-14,20 L-120,-100 M14,20 L120,-100', 30, '#5F9FE0') + _tubo('M-60,-15 L-160,-125 M60,-15 L160,-125', 22, '#9EC9F0')
    + `<path d="M-14,40 L14,40 M-14,60 L14,60" stroke="${INK}" stroke-width="4"/><circle cx="-150" cy="-125" r="22" fill="#F2C14E" stroke="${INK}" stroke-width="6"/><circle cx="150" cy="-125" r="22" fill="#F2C14E" stroke="${INK}" stroke-width="6"/>`;
}
function celulaHD(t = 0) {
  const m = k => `M${-260 * k},0 C${-260 * k},${-180 * k} ${260 * k},${-200 * k} ${260 * k},${-10 * k} C${265 * k},${170 * k} ${-255 * k},${200 * k} ${-260 * k},0Z`, R = rnd(21);
  let s = `<g transform="scale(${(1 + .015 * Math.sin(t * 2)).toFixed(4)},${(1 - .015 * Math.sin(t * 2)).toFixed(4)})"><path d="${m(1)}" fill="#CDEFE0" stroke="${INK}" stroke-width="9"/><path d="${m(.95)}" fill="none" stroke="#9FD3BE" stroke-width="8"/></g>`;
  for (let i = 0; i < 4; i++) s += `<path d="M${-150 - i * 14},${-30 + i * 8} C${-160 - i * 14},${-120 - i * 10} ${40 + i * 10},${-140 - i * 12} ${80 + i * 14},${-70 + i * 6}" stroke="#F2A7B5" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="40 8"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M${120 + i * 6},${20 + i * 22} q40,${-20 + i * 2} ${80 - i * 8},${4}" stroke="#F2C14E" stroke-width="13" fill="none" stroke-linecap="round" stroke-dasharray="${i === 0 ? '0' : 'none'}"/><path d="M${120 + i * 6},${20 + i * 22} q40,${-20 + i * 2} ${80 - i * 8},${4}" stroke="${INK}" stroke-width="2" fill="none" opacity=".5"/>`;
  for (const [x, y, a] of [[-150, 80, 20], [30, 105, -15], [130, -65, 35]]) s += `<g transform="translate(${x},${y}) rotate(${a})"><rect x="-55" y="-26" width="110" height="52" rx="26" fill="#E9914F" stroke="${INK}" stroke-width="6"/><path d="M-40,0 l12,-14 l12,28 l12,-28 l12,28 l12,-28 l12,28 l10,-14" stroke="#F7C9A0" stroke-width="5" fill="none" stroke-linejoin="round"/></g>`;
  for (let i = 0; i < 40; i++) { const a = R() * 6.283, q = 105 + R() * 85; s += `<circle cx="${_f(Math.cos(a) * q * 1.05)}" cy="${_f(Math.sin(a) * q * .7)}" r="4" fill="#6B5A6E"/>`; }
  s += `<circle cx="-110" cy="60" r="18" fill="#D9645A" stroke="${INK}" stroke-width="4"/><circle cx="210" cy="60" r="12" fill="#9EC9F0" stroke="${INK}" stroke-width="4"/>`;
  s += `<circle cx="-40" cy="-10" r="88" fill="#B9A2E0" stroke="${INK}" stroke-width="8"/><circle cx="-40" cy="-10" r="88" fill="none" stroke="#8E6FC0" stroke-width="4" stroke-dasharray="6 16"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${-90 + i * 18},${-40 + (i % 3) * 25} q10,-15 20,0 t20,0" stroke="#8E6FC0" stroke-width="5" fill="none"/>`;
  return s + `<circle cx="-20" cy="5" r="26" fill="#7E5FB8" stroke="${INK}" stroke-width="5"/>`;
}
// Silueta humana con órganos; foco = 'cerebro' | 'pulmones' | 'corazon' | 'higado' | 'estomago' | 'intestinos' | 'rinones' | 'vejiga'
function siluetaHumana(t = 0, foco = null) {
  const op = n => foco && foco !== n ? .3 : 1;
  const cuerpo = `M0,-470 C-62,-470 -78,-420 -76,-380 C-74,-330 -50,-300 -30,-290 L-30,-265 C-90,-255 -150,-240 -165,-200 C-185,-120 -200,-20 -215,80 C-220,105 -195,112 -185,90 C-170,10 -150,-80 -130,-140 C-125,-60 -120,0 -118,60 C-120,120 -110,200 -100,330 C-95,400 -95,440 -100,470 C-102,490 -40,492 -42,470 C-45,400 -35,280 -15,140 L15,140 C35,280 45,400 42,470 C40,492 102,490 100,470 C95,440 95,400 100,330 C110,200 120,120 118,60 C120,0 125,-60 130,-140 C150,-80 170,10 185,90 C195,112 220,105 215,80 C200,-20 185,-120 165,-200 C150,-240 90,-255 30,-265 L30,-290 C50,-300 74,-330 76,-380 C78,-420 62,-470 0,-470Z`;
  return `<path d="${cuerpo}" fill="#F2C3A0" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="${cuerpo}" fill="#FBF4E6" opacity=".25" transform="translate(-6,-6)"/>`
    + `<g opacity="${op('cerebro')}" transform="translate(0,-405) scale(.25)">${cerebroHD(t, null, false)}</g>`
    + `<g opacity="${op('rinones')}"><g transform="translate(-62,30) scale(-.17,.17)">${rinon()}</g><g transform="translate(62,30) scale(.17)">${rinon()}</g></g>`
    + `<g opacity="${op('intestinos')}" transform="translate(0,20) scale(.42)">${_tubo('M-30,270 Q-150,270 -150,200 L-150,-25 Q-150,-45 -125,-45 L125,-45 Q150,-45 150,-25 L150,210 Q150,250 110,255 L40,262 Q15,265 15,300', 44, '#D9A07A')}${(() => { let p = 'M-95,10'; for (let i = 0; i < 5; i++) { const y = 10 + i * 42, d = i % 2 ? -1 : 1; p += ` C${d * -40},${y - 30} ${d * 40},${y + 30} ${d * 95},${y} q${d * 30},21 0,42`; } return _tubo(p, 26, '#F2B7A8'); })()}</g>`
    + `<g opacity="${op('vejiga')}"><ellipse cx="0" cy="128" rx="30" ry="22" fill="#F2C98A" stroke="${INK}" stroke-width="5"/></g>`
    + `<g opacity="${op('higado')}" transform="translate(-35,-75) scale(.33)">${higado()}</g>`
    + `<g opacity="${op('estomago')}" transform="translate(40,-70) scale(.45)"><path d="M10,-185 C30,-160 15,-120 -5,-95 C-40,-50 0,-15 60,-25 C125,-35 150,-100 130,-150 C110,-200 60,-205 40,-175Z" fill="#EE9AA6" stroke="${INK}" stroke-width="10"/></g>`
    + `<g opacity="${op('pulmones')}" transform="translate(0,-170) scale(.38)">${pulmonesHD(t)}</g>`
    + `<g opacity="${op('corazon')}" transform="translate(14,-150) scale(.2)">${corazonHD(t)}</g>`
    + (foco ? `<circle cx="0" cy="${({ cerebro: -405, pulmones: -165, corazon: -150, higado: -100, estomago: -125, intestinos: 50, rinones: 30, vejiga: 128 })[foco] || 0}" r="${_f(70 + 10 * Math.sin(t * 5))}" fill="none" stroke="#F2C14E" stroke-width="8" stroke-dasharray="18 12" opacity=".9"/>` : '');
}

// ---------- Ciencia ----------
function atomo(t = 0, n = 3) {
  let s = ''; const orb = [];
  for (let i = 0; i < n; i++) { const rot = i * 180 / n; s += `<ellipse rx="230" ry="80" fill="none" stroke="#9EC9F0" stroke-width="7" opacity=".7" transform="rotate(${rot})"/>`; orb.push(rot); }
  for (const [x, y, c] of [[-22, -18, '#D9645A'], [20, -22, '#CFD3EA'], [0, 10, '#D9645A'], [-26, 22, '#CFD3EA'], [26, 18, '#D9645A'], [0, -40, '#CFD3EA'], [-2, 38, '#D9645A']]) s += `<circle cx="${x}" cy="${y}" r="24" fill="${c}" stroke="${INK}" stroke-width="5"/>`;
  orb.forEach((rot, i) => { const a = t * (2 + i * .4) + i * 2, x = Math.cos(a) * 230, y = Math.sin(a) * 80, r = rot * Math.PI / 180, X = x * Math.cos(r) - y * Math.sin(r), Y = x * Math.sin(r) + y * Math.cos(r);
    s += `<circle cx="${_f(X)}" cy="${_f(Y)}" r="40" fill="url(#glow)"/><circle cx="${_f(X)}" cy="${_f(Y)}" r="16" fill="#F2C14E" stroke="${INK}" stroke-width="5"/>`; });
  return s;
}
function moleculaAgua(t = 0) {
  const v = Math.sin(t * 6) * 4, a = 52 * Math.PI / 180, hx = Math.sin(a) * 120, hy = Math.cos(a) * 120 + v;
  return _tubo(`M0,0 L${_f(-hx)},${_f(hy)} M0,0 L${_f(hx)},${_f(hy)}`, 26, '#F3EFF7')
    + `<circle r="85" fill="#D9645A" stroke="${INK}" stroke-width="8"/><path d="M-50,-40 Q-35,-65 -5,-70" stroke="#EE9AA6" stroke-width="12" fill="none" stroke-linecap="round"/>${big('O', 0, 30, 84, '#FBF4E6', 10)}`
    + [-1, 1].map(sg => `<circle cx="${_f(sg * hx)}" cy="${_f(hy)}" r="52" fill="#E6E9F4" stroke="${INK}" stroke-width="7"/>${big('H', sg * hx, hy + 20, 56, '#5E86C9', 0)}`).join('');
}
function prismaHD(t = 0) {
  const C = ['#D9645A', '#E9914F', '#F2C14E', '#7CC26A', '#4F8FD6', '#9B7AD9'];
  let s = _tubo('M-420,40 L-60,10', 18, '#FBF4E6');
  C.forEach((c, i) => { const sp = Math.sin(t * 2) * 4; s += `<path d="M60,${-10 + i * 6} L420,${_f(-120 + i * 52 + sp)} L420,${_f(-120 + (i + 1) * 52 + sp)} L60,${-4 + i * 6}Z" fill="${c}" opacity=".9"/>`; });
  return s + `<path d="M0,-160 L150,110 L-150,110Z" fill="#CFEAF3" fill-opacity=".75" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-60,10 L60,-10" stroke="#FBF4E6" stroke-width="10" opacity=".7"/><path d="M-20,-90 L-80,60" stroke="#FBF4E6" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
}
// onda: tipo 'luz' (senoide de color) o 'sonido' (compresiones que avanzan)
function ondaHD(t = 0, tipo = 'luz', w = 700, col = '#F2C14E') {
  if (tipo === 'sonido') { let s = ''; for (let x = -w / 2; x <= w / 2; x += 20) { const X = x + 14 * Math.sin(x * .02 - t * 6); s += `<path d="M${_f(X)},-110 L${_f(X)},110" stroke="#9EC9F0" stroke-width="7" stroke-linecap="round"/>`; } return s; }
  let p = ''; for (let x = -w / 2; x <= w / 2; x += 8) p += `${p ? 'L' : 'M'}${x},${_f(Math.sin(x * .025 - t * 5) * 90)}`;
  return _tubo(p, 14, col) + `<path d="M${-w / 2},0 L${w / 2},0" stroke="#CFD3EA" stroke-width="4" stroke-dasharray="10 12" opacity=".6"/>`;
}

// ---------- Ep14 · Agujero negro ----------
const _hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const _mixCol = (a, b, k) => '#' + _hex(a).map((v, i) => Math.round(v + (_hex(b)[i] - v) * cl(k)).toString(16).padStart(2, '0')).join('');
// agujeroNegroHD(t, r, { disco, luz, horizonte, tilt }): sombra, anillo de fotones, disco que gira (parte de atrás curvada
// por encima, como en las simulaciones de la NASA) y, opcionales, rayos de luz que caen y el horizonte marcado.
function agujeroNegroHD(t = 0, r = 140, o = {}) {
  const disco = o.disco !== false, tilt = o.tilt ?? -8, idB = _uid('ab'), idF = _uid('af');
  const C = ['#FBF4E6', '#F7E3A8', '#F2C14E', '#E9914F', '#D9645A', '#B5504A'];
  const anillos = () => C.map((c, i) => { const k = 1.32 + i * .25, rx = r * k * 1.04, ry = r * k * .22;
    return `<ellipse rx="${_f(rx)}" ry="${_f(ry)}" fill="none" stroke="${c}" stroke-width="${_f(r * .23)}" opacity="${(1 - i * .08).toFixed(2)}"/>`
      + `<ellipse rx="${_f(rx)}" ry="${_f(ry)}" fill="none" stroke="#FBF4E6" stroke-width="${_f(r * .05)}" stroke-dasharray="${_f(r * .7)} ${_f(r * .5)}" stroke-dashoffset="${_f(-t * r * (2.4 - i * .3))}" opacity=".45"/>`; }).join('')
    + `<ellipse rx="${_f(r * 2.72)}" ry="${_f(r * .6)}" fill="none" stroke="${INK}" stroke-width="${_f(r * .03)}" opacity=".6"/>`;
  let s = `<circle r="${_f(r * 3.3)}" fill="url(#glow)" opacity="${disco ? .6 : .25}"/>`
    + `<clipPath id="${idB}"><rect x="${-r * 4}" y="${-r * 4}" width="${r * 8}" height="${r * 4}"/></clipPath><clipPath id="${idF}"><rect x="${-r * 4}" y="0" width="${r * 8}" height="${r * 4}"/></clipPath>`;
  if (disco) s += `<g transform="rotate(${tilt})"><g clip-path="url(#${idB})">${anillos()}</g></g>`
    + [[1.24, .2, '#F7E3A8'], [1.42, .15, '#F2C14E'], [1.58, .1, '#E9914F']].map(([k, w, c]) => `<path d="M${_f(-r * k)},0 A${_f(r * k)},${_f(r * k)} 0 0,1 ${_f(r * k)},0" transform="rotate(${tilt})" stroke="${c}" stroke-width="${_f(r * w)}" fill="none" stroke-linecap="round"/>`).join('')
    + `<path d="M${_f(-r * 1.16)},0 A${_f(r * 1.16)},${_f(r * 1.16)} 0 0,0 ${_f(r * 1.16)},0" transform="rotate(${tilt})" stroke="#F7E3A8" stroke-width="${_f(r * .06)}" fill="none" opacity=".85"/>`;
  if (o.luz) for (const [y0, d] of [[-.9, 0], [-.35, .33], [.4, .66]]) { const k = ((t * .7 + d) % 1);
    s += `<path d="M${_f(-r * 6)},${_f(r * y0)} Q${_f(-r * 2)},${_f(r * y0 * .9)} ${_f(-r * .7)},${_f(r * y0 * .25)}" stroke="#F2C14E" stroke-width="${_f(r * .07)}" fill="none" stroke-linecap="round" stroke-dasharray="${_f(r * .6)} ${_f(r * .35)}" stroke-dashoffset="${_f(-k * r * .95 * 6)}"/>`; }
  s += `<circle r="${_f(r * 1.06)}" fill="none" stroke="#FBF4E6" stroke-width="${_f(r * .045)}" opacity=".9"/><circle r="${r}" fill="#14132A" stroke="${INK}" stroke-width="${_f(r * .04)}"/>`;
  if (o.horizonte) s += `<circle r="${_f(r * .99)}" fill="none" stroke="#9EC9F0" stroke-width="${_f(r * .05)}" stroke-dasharray="${_f(r * .18)} ${_f(r * .12)}" stroke-dashoffset="${_f(-t * r * .4)}"/>`;
  if (disco) s += `<g transform="rotate(${tilt})"><g clip-path="url(#${idF})">${anillos()}</g></g>`;
  return s;
}
// Maniquí de prueba (para todo lo peligroso: nunca el gato). estira 0→1 = espaguetificación; rojo 0→1 = corrimiento al rojo.
function maniqui(t = 0, estira = 0, rojo = 0, mareado = false) {
  const base = _mixCol('#EDE3D0', '#C9503F', rojo), ama = _mixCol('#F2C14E', '#B8483A', rojo), e = cl(estira), sx = 1 - .55 * e, sy = 1 + 2.3 * e, sk = Math.sin(t * 7) * 6 * e;
  const ojos = mareado || e > .45 ? [-28, 28].map(x => `<path d="M${x},-118 m-12,0 a12,12 0 1,1 12,12 a7,7 0 1,1 -7,-7" stroke="${INK}" stroke-width="5" fill="none" transform="rotate(${_f(t * 300)} ${x} -118)"/>`).join('')
    : `<circle cx="-28" cy="-118" r="9" fill="${INK}"/><circle cx="28" cy="-118" r="9" fill="${INK}"/>`;
  const boca = e > .2 ? `<ellipse cx="0" cy="-84" rx="12" ry="${_f(8 + 6 * e)}" fill="${INK}"/>` : `<path d="M-14,-88 Q0,-78 14,-88" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  let lineas = ''; if (e > .15) for (const x of [-150, -125, 125, 150]) lineas += `<path d="M${x},${_f(-160 * sy)} L${x},${_f(160 * sy)}" stroke="#FBF4E6" stroke-width="6" stroke-linecap="round" stroke-dasharray="30 26" stroke-dashoffset="${_f(t * 160)}" opacity="${(e * .8).toFixed(2)}"/>`;
  return lineas + `<g transform="skewX(${_f(sk)}) scale(${_f(sx)},${_f(sy)})">
    <rect x="-82" y="60" width="56" height="90" rx="26" fill="${base}" stroke="${INK}" stroke-width="6"/><rect x="26" y="60" width="56" height="90" rx="26" fill="${base}" stroke="${INK}" stroke-width="6"/>
    <rect x="-150" y="-40" width="70" height="44" rx="22" fill="${base}" stroke="${INK}" stroke-width="6" transform="rotate(-20 -115 -18)"/><rect x="80" y="-40" width="70" height="44" rx="22" fill="${base}" stroke="${INK}" stroke-width="6" transform="rotate(20 115 -18)"/>
    <rect x="-95" y="-60" width="190" height="150" rx="60" fill="${base}" stroke="${INK}" stroke-width="6"/>
    <circle cx="0" cy="12" r="30" fill="${ama}" stroke="${INK}" stroke-width="5"/><path d="M0,-18 L0,42 M-30,12 L30,12" stroke="${INK}" stroke-width="5"/><path d="M0,-18 A30,30 0 0,1 30,12 L0,12Z M0,42 A30,30 0 0,1 -30,12 L0,12Z" fill="${INK}"/>
    <circle cx="0" cy="-112" r="70" fill="${base}" stroke="${INK}" stroke-width="6"/>${ojos}${boca}</g>`;
}
// Malla del espacio-tiempo que se hunde (prof 0 = plana → 1 = embudo profundo)
function mallaEspacio(t = 0, prof = 1, w = 900, h = 560, col = '#5F9FE0') {
  const N = 14, P = (u, v) => { const d = Math.hypot(u, v * 1.4); let z = 1.25 * Math.tanh(Math.max(0, prof * .42 / (d + .16) - prof * .3) / 1.25); z += .015 * Math.sin(t * 3 - d * 10) * prof;
    return [u * w / 2 * (1 - .18 * v), v * h * .3 + Math.max(0, z) * h * .55]; };
  let s = '';
  for (let i = 0; i <= N; i++) { const a = -1 + 2 * i / N; let p1 = '', p2 = '';
    for (let j = 0; j <= 40; j++) { const b = -1 + 2 * j / 40, [x1, y1] = P(b, a), [x2, y2] = P(a, b); p1 += `${j ? 'L' : 'M'}${_f(x1)},${_f(y1)}`; p2 += `${j ? 'L' : 'M'}${_f(x2)},${_f(y2)}`; }
    s += `<path d="${p1}" stroke="${col}" stroke-width="3.5" fill="none" opacity=".85"/><path d="${p2}" stroke="${col}" stroke-width="3.5" fill="none" opacity=".85"/>`; }
  const [cx, cy] = P(0, 0); return s + (prof > .2 ? `<circle cx="${_f(cx)}" cy="${_f(cy)}" r="${_f(20 + 30 * prof)}" fill="#14132A" stroke="#FBF4E6" stroke-width="4"/>` : '');
}
// Plato de espagueti (para el chiste de la espaguetificación)
function espagueti(t = 0) {
  const id = _uid('es'), mont = 'M-150,10 C-150,-70 -80,-95 0,-95 C80,-95 150,-70 150,10 Z';
  let fid = ''; for (let i = 0; i < 9; i++) { const y = -85 + i * 12; fid += `<path d="M-160,${y} q20,-14 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="${i % 2 ? '#E9B77A' : '#F7D9A4'}" stroke-width="7" fill="none"/>`; }
  return `<ellipse cx="0" cy="20" rx="210" ry="60" fill="#E6E9F4" stroke="${INK}" stroke-width="7"/><ellipse cx="0" cy="14" rx="160" ry="40" fill="#D8DCEA"/>`
    + `<clipPath id="${id}"><path d="${mont}"/></clipPath><path d="${mont}" fill="#F2C98A"/><g clip-path="url(#${id})">${fid}</g><path d="${mont}" fill="none" stroke="${INK}" stroke-width="6"/>`
    + `<path d="M-150,5 q-15,25 5,40 M140,0 q25,20 5,45" stroke="#F2C98A" stroke-width="8" fill="none" stroke-linecap="round"/>`
    + `<path d="M-70,-62 C-50,-100 50,-100 70,-62 C40,-44 -40,-44 -70,-62Z" fill="#D9645A" stroke="${INK}" stroke-width="5"/><circle cx="-20" cy="-70" r="9" fill="#B5483F"/><circle cx="25" cy="-62" r="7" fill="#B5483F"/><ellipse cx="20" cy="-88" rx="22" ry="10" fill="#7CC26A" stroke="${INK}" stroke-width="4" transform="rotate(-20 20 -88)"/>`
    + `<g transform="translate(150,-60) rotate(${_f(25 + Math.sin(t * 3) * 4)})"><rect x="-8" y="-20" width="16" height="170" rx="8" fill="#B3ABB0" stroke="${INK}" stroke-width="5"/><path d="M-22,-20 L-22,-80 M-8,-20 L-8,-85 M8,-20 L8,-85 M22,-20 L22,-80" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-22,-20 L-22,-80 M-8,-20 L-8,-85 M8,-20 L8,-85 M22,-20 L22,-80" stroke="#B3ABB0" stroke-width="6" stroke-linecap="round"/><path d="M-26,-20 L26,-20" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M-26,-20 L26,-20" stroke="#B3ABB0" stroke-width="8" stroke-linecap="round"/></g>`;
}
// Silueta de ciudad (para comparar tamaños: "del tamaño de una ciudad")
function ciudadProp(w = 520) {
  const R = rnd(44); let s = '', x = -w / 2;
  while (x < w / 2 - 20) { const bw = 40 + R() * 40, bh = 80 + R() * 200, c = ['#5E86C9', '#8E8494', '#6B5A6E', '#4F8FD6'][Math.floor(R() * 4)];
    s += `<rect x="${_f(x)}" y="${_f(-bh)}" width="${_f(bw)}" height="${_f(bh)}" fill="${c}" stroke="${INK}" stroke-width="5"/>`;
    for (let yy = -bh + 18; yy < -14; yy += 28) for (let xx = x + 10; xx < x + bw - 14; xx += 20) s += `<rect x="${_f(xx)}" y="${_f(yy)}" width="9" height="12" fill="#F7E3A8" opacity="${(.4 + .6 * R()).toFixed(2)}"/>`;
    x += bw + 6; }
  return s + `<path d="M${-w / 2 - 20},0 L${w / 2 + 20},0" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
}

// ---------- Ep15 · Auroras ----------
// Chorro de viento solar: partículas que viajan hacia la derecha en una franja de ancho w y alto h
function vientoSolar(t, w = 700, h = 300, n = 26, vel = 260) {
  const R = rnd(71); let s = '';
  for (let i = 0; i < n; i++) { const y = (R() - .5) * h, x = ((R() * w + t * vel * (.8 + .4 * R())) % w) - w / 2;
    s += `<circle cx="${_f(x)}" cy="${_f(y)}" r="16" fill="url(#glow)"/><circle cx="${_f(x)}" cy="${_f(y)}" r="6" fill="${i % 3 ? '#F2C14E' : '#F7E3A8'}"/>`; }
  return s;
}
// Magnetosfera: la Tierra con su campo magnético; el viento solar llega por la izquierda y lo rodea.
// k (0→1): cuántas partículas se cuelan por los polos y encienden los óvalos de aurora.
function magnetosfera(t, R = 110, k = 0) {
  let s = '';
  const borde = x => x < -3.1 * R ? 0 : Math.min(4.6 * R, 3.0 * R * Math.sqrt((x + 3.1 * R) / (2.4 * R)));
  { let up = '', dn = ''; for (let x = -3.1 * R; x <= 6 * R; x += R * .2) { up += `${up ? 'L' : 'M'}${_f(x)},${_f(-borde(x))}`; dn += `${dn ? 'L' : 'M'}${_f(x)},${_f(borde(x))}`; }
    let fillP = up; for (let x = 6 * R; x >= -3.1 * R; x -= R * .2) fillP += `L${_f(x)},${_f(borde(x))}`;
    s += `<path d="${fillP}Z" fill="#5F9FE0" opacity=".1"/><path d="${up}" stroke="#9EC9F0" stroke-width="5" fill="none" stroke-dasharray="14 12"/><path d="${dn}" stroke="#9EC9F0" stroke-width="5" fill="none" stroke-dasharray="14 12"/>`; }
  for (const L of [1.7, 2.3, 3.0]) for (const sg of [-1, 1]) { let p = '';
    for (let th = .12; th <= 3.03; th += .06) { const r = L * R * Math.sin(th) ** 2, x0 = r * Math.sin(th), y = -r * Math.cos(th), x = sg * x0 * (sg < 0 ? .78 : 1.5); p += `${p ? 'L' : 'M'}${_f(x)},${_f(y)}`; }
    s += `<path d="${p}" stroke="#9EC9F0" stroke-width="5" fill="none" opacity=".8"/>`; }
  const Rr = rnd(81);
  for (let i = 0; i < 26; i++) { const y0 = (Rr() - .5) * 9 * R, ph = Rr(), x = -7 * R + ((ph * 13 + t * 2.4) % 1.3) / 1.3 * 13 * R, yy = Math.sign(y0 || 1) * Math.max(Math.abs(y0), borde(x) + 14);
    if (Math.abs(yy) < 5.2 * R) s += `<circle cx="${_f(x)}" cy="${_f(yy)}" r="13" fill="url(#glow)"/><circle cx="${_f(x)}" cy="${_f(yy)}" r="5.5" fill="#F2C14E"/>`; }
  if (k > 0) for (const sg of [-1, 1]) { const P0 = [-2.6 * R, sg * 2.9 * R], P1 = [-1.4 * R, sg * 1.2 * R], P2 = [-.2 * R, sg * .98 * R];
    s += `<path d="M${_f(P0[0])},${_f(P0[1])} Q${_f(P1[0])},${_f(P1[1])} ${_f(P2[0])},${_f(P2[1])}" stroke="#F7E3A8" stroke-width="5" fill="none" stroke-dasharray="10 10" stroke-dashoffset="${_f(-t * 60)}" opacity="${(.8 * k).toFixed(2)}"/>`;
    for (let i = 0; i < 3; i++) { const u = (t * .45 + i / 3) % 1, x = (1 - u) ** 2 * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], y = (1 - u) ** 2 * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1];
      s += `<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(26 * k)}" fill="url(#glow)"/><circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(9 * k)}" fill="#F7E3A8" stroke="${INK}" stroke-width="2"/>`; } }
  s += planetaHD('tierra', R, t * 3);
  if (k > 0) s += [-1, 1].map(sg => auroraPolar(t, R, sg, '#7CE0A0', .45)).join('').replace(/<ellipse/g, `<ellipse opacity-k="1"`).replace(/opacity-k="1"/g, '');
  return s;
}
// Óvalo de aurora para ponerlo sobre un planeta (polo norte o sur). r = radio del planeta; tam = 0.3 normal → 0.8 tormenta fuerte
function auroraPolar(t, r = 150, polo = -1, col = '#7CE0A0', tam = .35) {
  const cy = polo * r * Math.cos(Math.asin(cl(tam, .05, .95))) * .98, rx = r * tam, ry = r * tam * .3;
  let s = ''; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283 + t * .8, x = Math.cos(a) * rx, y = cy + Math.sin(a) * ry, h = r * .12 * (.6 + .4 * Math.sin(t * 5 + i * 2));
    s += `<path d="M${_f(x)},${_f(y)} L${_f(x)},${_f(y - polo * -h)}" stroke="${col}" stroke-width="${_f(r * .035)}" stroke-linecap="round" opacity=".55"/>`; }
  return `<ellipse cx="0" cy="${_f(cy)}" rx="${_f(rx)}" ry="${_f(ry)}" fill="none" stroke="${col}" stroke-width="${_f(r * .2)}" opacity=".25"/><ellipse cx="0" cy="${_f(cy)}" rx="${_f(rx)}" ry="${_f(ry)}" fill="none" stroke="${col}" stroke-width="${_f(r * .07)}" opacity="${(.8 + .2 * Math.sin(t * 4)).toFixed(2)}"/><ellipse cx="0" cy="${_f(cy)}" rx="${_f(rx)}" ry="${_f(ry)}" fill="none" stroke="#F2FBEF" stroke-width="${_f(r * .02)}" opacity=".8"/>` + s;
}
// Altura de la aurora: suelo abajo, verde (oxígeno) 100–200 km, rojo (oxígeno) arriba de 200 km, borde azul-morado (nitrógeno)
function capasAtmosfera(t, w = 860, h = 700, fase = 1) {
  const y0 = h / 2, yk = km => y0 - (km / 320) * h, id = _uid('ca');
  let s = `<clipPath id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="30"/></clipPath><g clip-path="url(#${id})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#141A3A"/>`;
  const R = rnd(9); for (let i = 0; i < 40; i++) s += `<circle cx="${_f((R() - .5) * w)}" cy="${_f((R() - .5) * h)}" r="2.5" fill="#FBF4E6" opacity=".6"/>`;
  for (let x = -w / 2 + 20; x < w / 2; x += 18) { const k = .6 + .4 * Math.sin(x * .04 + t * 1.8), b = yk(100) - 10 * Math.sin(x * .02 + t);
    if (fase >= 1) s += `<path d="M${x},${_f(b)} L${x},${_f(yk(195))}" stroke="#7CE0A0" stroke-width="13" stroke-linecap="round" opacity="${(.6 * k).toFixed(2)}"/>`;
    if (fase >= 2) s += `<path d="M${x},${_f(yk(205))} L${x},${_f(yk(290))}" stroke="#E8637A" stroke-width="13" stroke-linecap="round" opacity="${(.45 * k).toFixed(2)}"/>`;
    if (fase >= 3) s += `<path d="M${x},${_f(b + 4)} L${x},${_f(b - 28)}" stroke="#9B7AD9" stroke-width="13" stroke-linecap="round" opacity="${(.75 * k).toFixed(2)}"/>`; }
  s += `<path d="M${-w / 2},${y0 - 30} Q${-w / 4},${y0 - 70} 0,${y0 - 40} T${w / 2},${y0 - 50} L${w / 2},${y0} L${-w / 2},${y0}Z" fill="#2E5A5E"/>`;
  for (const km of [100, 200, 300]) s += `<path d="M${-w / 2 + 120},${_f(yk(km))} L${w / 2},${_f(yk(km))}" stroke="#CFD3EA" stroke-width="3" stroke-dasharray="10 12" opacity=".5"/>` + big(`${km} km`, -w / 2 + 16, yk(km) + 14, 36, '#CFD3EA', 6, 'start');
  return s + `</g><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="30" fill="none" stroke="${INK}" stroke-width="8"/>`;
}
// Letrero de neón que parpadea (la comparación de la aurora)
function letreroNeon(t, txt = 'AURORA', col = '#7CE0A0') {
  const on = Math.sin(t * 23) > -.85 ? 1 : .35, wd = txt.length * 62 + 80;
  return `<rect x="${-wd / 2}" y="-80" width="${wd}" height="160" rx="30" fill="#1E2242" stroke="${INK}" stroke-width="8"/><rect x="${-wd / 2 + 14}" y="-66" width="${wd - 28}" height="132" rx="22" fill="none" stroke="#5E556B" stroke-width="5"/>`
    + `<text x="0" y="30" text-anchor="middle" font-family="Archivo Black" font-size="84" fill="none" stroke="${col}" stroke-width="20" opacity="${(.3 * on).toFixed(2)}" stroke-linejoin="round">${txt}</text>`
    + `<text x="0" y="30" text-anchor="middle" font-family="Archivo Black" font-size="84" fill="none" stroke="${col}" stroke-width="7" opacity="${on}" stroke-linejoin="round">${txt}</text>`
    + `<text x="0" y="30" text-anchor="middle" font-family="Archivo Black" font-size="84" fill="none" stroke="#F2FBEF" stroke-width="2.5" opacity="${on}">${txt}</text>`;
}
// Tormenta solar: nube de partículas que sale del Sol (k = 0 → 1 recorre la distancia d)
function eyeccionSolar(t, k = 0, d = 600) {
  const R = rnd(91), x = d * eo(cl(k)); let s = '';
  for (let i = 0; i < 40; i++) { const a = (R() - .5) * 1.6, q = 40 + R() * 110 * (.4 + k), px = x + Math.cos(a) * q * .8, py = Math.sin(a) * q;
    s += `<circle cx="${_f(px)}" cy="${_f(py)}" r="${_f(5 + 4 * R())}" fill="${i % 3 ? '#F2C14E' : '#E9914F'}" opacity="${(.9 - .3 * R()).toFixed(2)}"/>`; }
  return `<ellipse cx="${_f(x)}" cy="0" rx="${_f(90 + 120 * k)}" ry="${_f(80 + 150 * k)}" fill="url(#glow)" opacity=".8"/>` + s;
}
