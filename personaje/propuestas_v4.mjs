// 10 propuestas de estilo para un "nuevo" Gato Espacial (solo diseño; el gato actual sigue igual).
// Cada propuesta dibuja al mismo gato naranja con traje de astronauta en otra técnica. Hoja: personaje/out/v4_propuestas_estilo.png
// Uso desde el catálogo: hojaPropuestas()  ·  cada estilo por separado: PROPUESTAS[i].dibujo()
const _K = '#2B2530', _NAR = '#E9914F', _NAR2 = '#C66A33', _CRE = '#FBF4E6', _ROS = '#EE9AA6', _TEA = '#5FA8A0';
const _s = (d, f, w = 6, c = _K, ex = '') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${ex}/>`;
const _e = (x, y, rx, ry, f, w = 6, c = _K, ex = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${w ? c : 'none'}" stroke-width="${w}" ${ex}/>`;
const _l = (d, w = 6, c = _K, ex = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;

// 1 · Bolita (chibi)
function estiloBolita() {
  return _e(0, 290, 120, 18, '#000', 0, _K, 'opacity=".12"') + _s('M150,170 C260,160 250,40 200,20', 'none', 26) + _l('M150,170 C260,160 250,40 200,20', 16, _NAR)
    + _e(-48, 270, 40, 24, _TEA) + _e(48, 270, 40, 24, _TEA) + _e(0, 190, 110, 95, _CRE) + _e(0, 215, 70, 55, '#E6DCCB', 0) + `<rect x="-26" y="170" width="52" height="34" rx="9" fill="${_TEA}" stroke="${_K}" stroke-width="5"/>` + _l('M-18,187 L-6,187 L-1,176 L5,198 L10,187 L18,187', 4, _CRE)
    + _e(-108, 170, 28, 40, _CRE, 6, _K, 'transform="rotate(30 -108 170)"') + _e(108, 160, 28, 40, _CRE, 6, _K, 'transform="rotate(-40 108 160)"')
    + _s('M-150,-130 L-150,-300 L-40,-210Z', _NAR, 7) + _s('M150,-130 L150,-300 L40,-210Z', _NAR, 7) + _s('M-132,-170 L-134,-262 L-74,-212Z', _ROS, 0) + _s('M132,-170 L134,-262 L74,-212Z', _ROS, 0)
    + _e(0, -60, 190, 165, _NAR, 8) + _l('M-30,-218 L-24,-185 M0,-224 L0,-188 M30,-218 L24,-185', 9, _NAR2) + _l('M-186,-60 L-156,-58 M186,-60 L156,-58', 8, _NAR2)
    + _e(0, 10, 66, 44, _CRE, 0) + [-1, 1].map(s => _e(s * 72, -40, 36, 44, _K, 0) + `<circle cx="${s * 72 - 12}" cy="-56" r="13" fill="${_CRE}"/><circle cx="${s * 72 + 10}" cy="-24" r="6" fill="${_CRE}"/>`).join('')
    + _e(-128, 10, 28, 16, _ROS, 0, _K, 'opacity=".7"') + _e(128, 10, 28, 16, _ROS, 0, _K, 'opacity=".7"') + _s('M-12,-8 L12,-8 L0,6Z', '#C9667A', 4) + _l('M-22,18 Q-11,32 0,18 Q11,32 22,18', 6)
    + `<path d="M-143,100 A215,215 0 1 1 143,100" fill="#CFEAF3" fill-opacity=".16" stroke="${_K}" stroke-width="6"/>` + _e(0, 100, 150, 18, '#B9B4C8', 6) + _l('M-130,-180 Q-90,-240 -20,-256', 12, _CRE, 'opacity=".75"');
}
// 2 · Anime brillante
function estiloAnime() {
  const ojo = s => `<g transform="translate(${s * 62},-40)">${_e(0, 0, 44, 58, _CRE, 6)}${_e(0, 8, 36, 48, 'url(#anIris)', 0)}${_e(0, 14, 16, 22, _K, 0)}<circle cx="-14" cy="-12" r="13" fill="#FFFFFF"/><circle cx="12" cy="26" r="6" fill="#FFFFFF"/>${_l('M-46,-30 Q0,-74 46,-34', 10)}${_l(`M${s * 40},-40 l${s * 14},-12`, 6)}</g>`;
  return `<defs><linearGradient id="anIris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E5E9A"/><stop offset=".6" stop-color="#5FA8D6"/><stop offset="1" stop-color="#9EE6F2"/></linearGradient></defs>`
    + _e(0, 300, 110, 16, '#000', 0, _K, 'opacity=".12"') + _s('M60,230 C180,230 200,80 150,40 Q140,30 150,20', 'none', 22) + _l('M60,230 C180,230 200,80 150,40', 13, _NAR)
    + _s('M-60,290 L-70,200 L-20,200 L-20,290Z M60,290 L70,200 L20,200 L20,290Z', '#3E4A7A', 6) + _s('M-110,220 Q-120,60 -40,40 L40,40 Q120,60 110,220Z', _TEA, 6) + _s('M-40,40 L0,110 L40,40', 'none', 5) + _s('M-6,60 L6,60 L4,200 L-4,200Z', _CRE, 3)
    + _s('M-90,40 Q0,90 90,40 L120,60 Q190,80 230,50 Q200,110 130,100 Q0,120 -100,70Z', '#D9645A', 6) + _s('M-170,-120 L-140,-330 L-50,-200Z', _NAR, 7) + _s('M170,-120 L140,-330 L50,-200Z', _NAR, 7) + _s('M-150,-160 L-140,-290 L-80,-200Z', _ROS, 0) + _s('M150,-160 L140,-290 L80,-200Z', _ROS, 0)
    + _e(0, -60, 165, 140, _NAR, 7) + _s('M-60,-190 L-40,-240 L-20,-196 L0,-252 L20,-196 L40,-240 L60,-190Z', _NAR, 6) + _e(0, 20, 50, 32, _CRE, 0) + ojo(-1) + ojo(1)
    + _s('M-8,8 L8,8 L0,18Z', '#C9667A', 3) + _s('M-16,30 Q0,48 16,30 Q0,36 -16,30Z', '#8E3B46', 4) + _l('M-112,12 l40,6 M112,12 l-40,6', 6, _ROS, 'opacity=".9"') + _l('M-170,10 L-110,14 M-170,34 L-112,30 M170,10 L110,14 M170,34 L112,30', 3);
}
// 3 · Plano geométrico (sin contorno)
function estiloPlano() {
  const N = '#F08A4B', D = '#C9622F', C = '#FFE8CC', T = '#2EA39A';
  return `<rect x="-200" y="-310" width="400" height="600" rx="200" fill="#F6D9B8" opacity=".35"/>` + `<path d="M90,250 A110,110 0 0 0 200,140 L170,140 A80,80 0 0 1 90,220Z" fill="${N}"/>`
    + `<rect x="-100" y="40" width="200" height="230" rx="100" fill="${T}"/><rect x="-100" y="150" width="200" height="120" rx="60" fill="#22857D"/><circle cx="0" cy="140" r="34" fill="${C}"/><rect x="-70" y="250" width="56" height="40" rx="20" fill="${D}"/><rect x="14" y="250" width="56" height="40" rx="20" fill="${D}"/>`
    + `<polygon points="-150,-90 -150,-300 -30,-190" fill="${N}"/><polygon points="150,-90 150,-300 30,-190" fill="${N}"/><polygon points="-130,-130 -130,-250 -60,-190" fill="#F4A3A6"/><polygon points="130,-130 130,-250 60,-190" fill="#F4A3A6"/>`
    + `<circle cx="0" cy="-60" r="160" fill="${N}"/><path d="M-160,-60 A160,160 0 0 0 160,-60Z" fill="${D}" opacity=".25"/><rect x="-14" y="-222" width="28" height="60" rx="14" fill="${D}"/><rect x="-60" y="-210" width="22" height="44" rx="11" fill="${D}"/><rect x="38" y="-210" width="22" height="44" rx="11" fill="${D}"/>`
    + `<ellipse cx="0" cy="10" rx="70" ry="48" fill="${C}"/><circle cx="-62" cy="-50" r="24" fill="#2B2530"/><circle cx="62" cy="-50" r="24" fill="#2B2530"/><circle cx="-54" cy="-58" r="8" fill="${C}"/><circle cx="70" cy="-58" r="8" fill="${C}"/>`
    + `<polygon points="-14,-6 14,-6 0,10" fill="#D9647A"/><circle cx="-120" cy="0" r="22" fill="#F4A3A6" opacity=".8"/><circle cx="120" cy="0" r="22" fill="#F4A3A6" opacity=".8"/><path d="M-20,24 A10,10 0 0 0 0,24 A10,10 0 0 0 20,24" fill="none" stroke="#2B2530" stroke-width="6" stroke-linecap="round"/>`;
}
// 4 · Acuarela suave
function estiloAcuarela() {
  const acu = (d, f, op = .8) => `<path d="${d}" fill="${f}" opacity="${op}" filter="url(#acuarela)"/>`;
  return `<defs><filter id="acuarela" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="16"/><feGaussianBlur stdDeviation="2.4"/></filter></defs>`
    + `<circle cx="0" cy="-20" r="260" fill="#CFE6F0" opacity=".45" filter="url(#acuarela)"/>` + acu('M80,230 C210,230 220,90 160,50 C200,110 170,200 80,200Z', '#F0A46A')
    + acu('M-110,260 Q-120,60 0,40 Q120,60 110,260Z', '#BFD6E8', .9) + acu('M-90,250 Q-80,160 0,150 Q80,160 90,250Z', '#9EBCD8', .6) + acu('M-40,90 L40,90 L40,130 L-40,130Z', '#7FC2B8')
    + acu('M-160,-100 L-150,-300 L-40,-200Z', '#F0A46A') + acu('M160,-100 L150,-300 L40,-200Z', '#F0A46A') + acu('M-140,-150 L-136,-260 L-70,-200Z', '#F4B8C0') + acu('M140,-150 L136,-260 L70,-200Z', '#F4B8C0')
    + acu('M-170,-60 Q-170,-220 0,-225 Q170,-220 170,-60 Q170,90 0,95 Q-170,90 -170,-60Z', '#F0A46A') + acu('M-170,-40 Q-100,40 0,50 Q100,40 170,-40 Q170,90 0,95 Q-170,90 -170,-40Z', '#D98050', .5)
    + acu('M-60,0 Q0,-30 60,0 Q60,50 0,52 Q-60,50 -60,0Z', '#FBF1E4', .95) + acu('M-120,-10 a26,16 0 1 0 1,0Z', '#F4A6B0', .7) + acu('M120,-10 a26,16 0 1 0 1,0Z', '#F4A6B0', .7)
    + `<g stroke="#6E4A3A" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"><path d="M-168,-58 Q-166,-218 2,-223 Q168,-216 168,-58 Q166,92 0,93 Q-168,90 -168,-58Z"/><path d="M-158,-102 L-150,-298 L-44,-200 M158,-102 L150,-298 L44,-200"/><path d="M-12,-4 L12,-4 L0,8Z M-20,20 Q-10,30 0,20 Q10,30 20,20 M-90,10 L-150,0 M-90,22 L-148,30 M90,10 L150,0 M90,22 L148,30"/></g>`
    + `<ellipse cx="-62" cy="-50" rx="16" ry="22" fill="#4A3A40"/><ellipse cx="62" cy="-50" rx="16" ry="22" fill="#4A3A40"/><circle cx="-67" cy="-58" r="6" fill="#FFF8EC"/><circle cx="57" cy="-58" r="6" fill="#FFF8EC"/>`
    + `<path d="M-200,-90 A220,220 0 1 1 200,-90" fill="none" stroke="#9EC9E0" stroke-width="6" opacity=".7" filter="url(#acuarela)"/>`;
}
// 5 · Pixel art (16 bits): el dibujo vectorial se "pixela" automáticamente y se le pone contorno
function estiloPixel() {
  const P = 18, cols = 22, rows = 32, x0 = -cols * P / 2, y0 = -330;
  const col = (x, y) => { // x, y en coordenadas del dibujo (aprox. el gato bolita)
    const enE = (cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, enT = (ax, ay, bx, by, cx, cy) => { const s = (p, q, r, u, v, w) => (p - v) * (u - w) - (r - v) * (q - w); const d1 = s(x, y, ax, ay, bx, by), d2 = s(x, y, bx, by, cx, cy), d3 = s(x, y, cx, cy, ax, ay); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); };
    if (enE(-62, -50, 22, 30) || enE(62, -50, 22, 30)) return (enE(-70, -62, 8, 8) || enE(54, -62, 8, 8)) ? _CRE : _K;
    if (enT(-12, 0, 12, 0, 0, 14)) return '#C9667A';
    if (enE(0, 14, 60, 36)) return _CRE; if (enE(-118, 6, 22, 12) || enE(118, 6, 22, 12)) return _ROS;
    if (enE(0, -60, 170, 150)) return (y < -170 && Math.abs(x) < 40 && Math.floor((x + 200) / P) % 2 === 0) ? _NAR2 : _NAR;
    if (enT(-150, -110, -150, -300, -40, -200)) return enT(-136, -150, -136, -262, -74, -205) ? _ROS : _NAR;
    if (enT(150, -110, 150, -300, 40, -200)) return enT(136, -150, 136, -262, 74, -205) ? _ROS : _NAR;
    if (enE(0, 180, 110, 100)) return Math.abs(x) < 26 && y > 150 && y < 200 ? _TEA : '#C9D6E4';
    if (enE(-50, 270, 40, 22) || enE(50, 270, 40, 22)) return _TEA;
    if (x > 110 && x < 200 && y > 40 && y < 200 && enE(160, 120, 50, 100) && !enE(140, 110, 26, 80)) return _NAR;
    return null; };
  const G2 = []; for (let r = 0; r < rows; r++) { G2[r] = []; for (let c = 0; c < cols; c++) G2[r][c] = col(x0 + c * P + P / 2, y0 + r * P + P / 2); }
  let s = ''; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { let f = G2[r][c];
    if (!f) { const vec = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dc, dr]) => G2[r + dr] && G2[r + dr][c + dc]); if (vec) f = _K; }
    if (f) s += `<rect x="${x0 + c * P}" y="${y0 + r * P}" width="${P + .5}" height="${P + .5}" fill="${f}"/>`; }
  return `<g shape-rendering="crispEdges">${s}</g>`;
}
// 6 · Peluche tejido (amigurumi)
function estiloAmigurumi() {
  const id = 'tej'; const tejido = `<pattern id="${id}" width="22" height="18" patternUnits="userSpaceOnUse"><path d="M2,4 Q6,14 11,4 Q16,14 20,4" fill="none" stroke="#2B2530" stroke-width="2" opacity=".22"/></pattern>`;
  const parte = (d, f) => `<path d="${d}" fill="${f}" stroke="${_K}" stroke-width="5"/><path d="${d}" fill="url(#${id})"/>`;
  const boton = x => `<circle cx="${x}" cy="-50" r="26" fill="#3A3046" stroke="${_K}" stroke-width="4"/><circle cx="${x}" cy="-50" r="19" fill="none" stroke="#5E5A70" stroke-width="3"/>` + [[-6, -6], [6, -6], [-6, 6], [6, 6]].map(([a, b]) => `<circle cx="${x + a}" cy="${-50 + b}" r="3.2" fill="#8E89A6"/>`).join('');
  return `<defs>${tejido}</defs>` + parte('M90,230 C220,240 230,90 170,60 Q150,80 170,110 C190,170 150,200 90,200Z', '#E89A5A')
    + parte('M-115,265 Q-130,60 0,45 Q130,60 115,265 Q0,285 -115,265Z', '#F4EBDC') + parte('M-80,290 Q-80,250 -40,250 Q0,250 0,290Z M0,290 Q0,250 40,250 Q80,250 80,290Z', _TEA)
    + parte('M-160,-110 L-150,-300 L-40,-200Z', '#E89A5A') + parte('M160,-110 L150,-300 L40,-200Z', '#E89A5A') + parte('M-175,-60 Q-175,-225 0,-230 Q175,-225 175,-60 Q175,95 0,100 Q-175,95 -175,-60Z', '#E89A5A')
    + _l('M0,-228 L0,98', 4, '#C66A33', 'stroke-dasharray="10 9" opacity=".6"') + parte('M-62,10 Q0,-26 62,10 Q62,60 0,62 Q-62,60 -62,10Z', _CRE) + boton(-70) + boton(70)
    + `<circle cx="-126" cy="20" r="24" fill="${_ROS}" opacity=".85"/><circle cx="126" cy="20" r="24" fill="${_ROS}" opacity=".85"/>` + _s('M-14,0 L14,0 L0,16Z', '#C9667A', 4) + _l('M0,16 L0,30 M-22,32 Q-11,44 0,32 Q11,44 22,32', 5, '#3A3046')
    + _l('M-90,20 L-160,10 M-90,34 L-160,44 M90,20 L160,10 M90,34 L160,44', 4, '#8E6A5A') + `<rect x="-30" y="110" width="60" height="40" rx="8" fill="${_TEA}" stroke="${_K}" stroke-width="4"/>` + _l('M-30,118 L30,118 M-30,142 L30,142', 3, _CRE, 'stroke-dasharray="6 5"');
}
// 7 · Caricatura retro (años 30, brazos de manguera, ojos de pastel)
function estiloRetro() {
  const guante = (x, y, a) => `<g transform="translate(${x},${y}) rotate(${a})"><path d="M-26,-10 Q-34,-40 -12,-40 Q-4,-56 10,-44 Q28,-50 30,-30 Q42,-10 24,8 Q0,24 -22,10Z" fill="${_CRE}" stroke="${_K}" stroke-width="6"/>${_l('M-6,-30 L-4,-14 M10,-30 L8,-14', 4)}</g>`;
  const ojo = x => `<g transform="translate(${x},-70)"><ellipse rx="34" ry="54" fill="${_CRE}" stroke="${_K}" stroke-width="6"/><path d="M-20,-10 Q-18,40 0,44 Q18,40 20,-10 Q0,6 -20,-10Z" fill="${_K}"/><path d="M-6,0 L6,16 L-8,18Z" fill="${_CRE}"/></g>`;
  return `<rect x="-200" y="-320" width="400" height="620" rx="30" fill="#EBDDBE"/><rect x="-200" y="-320" width="400" height="620" rx="30" fill="none" stroke="#C9B28A" stroke-width="14"/>`
    + _l('M70,180 C200,200 200,40 120,30 C90,28 90,70 120,60', 16) + _l('M-40,200 Q-60,250 -90,280 M40,200 Q60,250 90,280', 18) + _e(-110, 286, 46, 20, '#3A3046') + _e(110, 286, 46, 20, '#3A3046')
    + _s('M-100,90 Q-130,240 0,240 Q130,240 100,90 Q0,40 -100,90Z', '#D98A4A') + _s('M-60,120 Q-70,220 0,224 Q70,220 60,120 Q0,100 -60,120Z', _CRE, 0)
    + _l('M-90,110 Q-180,120 -190,30', 16) + guante(-196, 20, -20) + _l('M90,110 Q170,160 200,100', 16) + guante(206, 90, 40)
    + _s('M-150,-130 Q-190,-280 -120,-300 Q-80,-220 -60,-200Z', '#D98A4A') + _s('M150,-130 Q190,-280 120,-300 Q80,-220 60,-200Z', '#D98A4A')
    + _s('M-160,-80 Q-170,-240 0,-240 Q170,-240 160,-80 Q150,60 0,70 Q-150,60 -160,-80Z', '#D98A4A') + _s('M-110,-20 Q-120,70 0,72 Q120,70 110,-20 Q60,-50 0,-30 Q-60,-50 -110,-20Z', _CRE, 6)
    + ojo(-40) + ojo(40) + _e(0, -2, 26, 18, _K, 0) + _s('M-70,20 Q0,80 70,20 Q40,60 0,62 Q-40,60 -70,20Z', '#8E3B46', 5) + _l('M-80,0 L-160,-16 M-80,14 L-160,20 M80,0 L160,-16 M80,14 L160,20', 4)
    + `<rect x="-200" y="-320" width="400" height="620" rx="30" fill="url(#vigRetro)"/><defs><radialGradient id="vigRetro" cx=".5" cy=".5" r=".7"><stop offset=".6" stop-color="#5A4630" stop-opacity="0"/><stop offset="1" stop-color="#5A4630" stop-opacity=".45"/></radialGradient></defs>`;
}
// 8 · Línea continua (minimalista)
function estiloLinea() {
  return `<circle cx="10" cy="-40" r="200" fill="${_NAR}" opacity=".9"/>` + _l('M-150,-110 L-150,-290 L-50,-205 Q0,-222 50,-205 L150,-290 L150,-110 Q190,-20 140,50 Q80,110 0,110 Q-80,110 -140,50 Q-190,-20 -150,-110', 7)
    + _l('M-80,-60 a10,10 0 1 0 0.1,0 M80,-60 a10,10 0 1 0 0.1,0', 16) + _l('M-14,-10 L14,-10 L0,4Z M0,4 Q-6,26 -22,22 M0,4 Q6,26 22,22', 6) + _l('M-60,0 L-170,-14 M-60,14 L-170,24 M60,0 L170,-14 M60,14 L170,24', 4)
    + _l('M-90,110 Q-140,200 -110,280 L110,280 Q140,200 90,110', 7) + _l('M-40,280 L-40,230 M40,280 L40,230', 7) + _l('M110,250 Q220,250 220,160 Q220,100 170,100 Q140,100 140,130 Q140,160 170,160', 7)
    + _l('M-190,-110 A230,230 0 0 1 190,-110', 5, _K, 'stroke-dasharray="2 18"');
}
// 9 · Plastilina / arcilla 3D
function estiloArcilla() {
  const g = (id, a, b) => `<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const brillo = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FFFFFF" opacity=".55" filter="url(#arcBl)"/>`;
  return `<defs>${g('arN', '#FFB57A', '#C9622F')}${g('arC', '#FFFBF2', '#D9CBB2')}${g('arT', '#8EE0D6', '#2E8078')}${g('arO', '#4A4458', '#1E1A26')}<filter id="arcBl"><feGaussianBlur stdDeviation="6"/></filter><filter id="arcSh"><feGaussianBlur stdDeviation="14"/></filter></defs>`
    + `<ellipse cx="10" cy="300" rx="150" ry="24" fill="#000" opacity=".3" filter="url(#arcSh)"/>` + `<path d="M80,230 C220,240 230,80 170,50 Q150,70 170,100 C190,170 150,200 80,200Z" fill="url(#arN)"/>`
    + `<ellipse cx="-50" cy="275" rx="48" ry="28" fill="url(#arT)"/><ellipse cx="50" cy="275" rx="48" ry="28" fill="url(#arT)"/><ellipse cx="0" cy="170" rx="118" ry="110" fill="url(#arC)"/>` + brillo(-50, 120, 30, 18)
    + `<path d="M-160,-110 Q-170,-280 -140,-300 Q-60,-240 -40,-200Z" fill="url(#arN)"/><path d="M160,-110 Q170,-280 140,-300 Q60,-240 40,-200Z" fill="url(#arN)"/><path d="M-140,-150 Q-146,-250 -128,-262 Q-84,-226 -72,-204Z" fill="#F4A6B0"/><path d="M140,-150 Q146,-250 128,-262 Q84,-226 72,-204Z" fill="#F4A6B0"/>`
    + `<ellipse cx="0" cy="-60" rx="182" ry="162" fill="url(#arN)"/>` + brillo(-80, -150, 60, 30) + `<ellipse cx="0" cy="14" rx="70" ry="46" fill="url(#arC)"/>`
    + `<ellipse cx="-64" cy="-48" rx="28" ry="36" fill="url(#arO)"/><ellipse cx="64" cy="-48" rx="28" ry="36" fill="url(#arO)"/><circle cx="-74" cy="-62" r="10" fill="#FFFFFF"/><circle cx="54" cy="-62" r="10" fill="#FFFFFF"/>`
    + `<path d="M-14,-6 Q0,-10 14,-6 Q8,10 0,12 Q-8,10 -14,-6Z" fill="#D9647A"/><path d="M-22,24 Q-11,36 0,24 Q11,36 22,24" fill="none" stroke="#5A3A3A" stroke-width="6" stroke-linecap="round"/><ellipse cx="-124" cy="10" rx="26" ry="16" fill="#F4A6B0" opacity=".7"/><ellipse cx="124" cy="10" rx="26" ry="16" fill="#F4A6B0" opacity=".7"/>`
    + `<rect x="-30" y="140" width="60" height="38" rx="12" fill="url(#arT)"/>`;
}
// 10 · Semirealista ilustrado
function estiloRealista() {
  let pelo = ''; const r = (() => { let s = 17; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  for (let i = 0; i < 140; i++) { const a = r() * 6.283, d = Math.sqrt(r()), x = Math.cos(a) * 140 * d, y = -50 + Math.sin(a) * 118 * d, l = 10 + r() * 14; pelo += `M${x.toFixed(1)},${y.toFixed(1)} l${(Math.cos(a) * l * .4).toFixed(1)},${(Math.sin(a) * l * .4 + l * .5).toFixed(1)} `; }
  let rayas = ''; for (let i = 0; i < 6; i++) rayas += `M${-50 + i * 20},-170 q${i % 2 ? 6 : -6},30 0,${50 - Math.abs(i - 2.5) * 10} `;
  return `<defs><radialGradient id="reN" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#F4A86A"/><stop offset="1" stop-color="#B8622F"/></radialGradient><radialGradient id="reO" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#F7D46A"/><stop offset=".7" stop-color="#D99A30"/><stop offset="1" stop-color="#8E6A2A"/></radialGradient></defs>`
    + `<ellipse cx="0" cy="300" rx="150" ry="18" fill="#000" opacity=".15"/>` + _s('M100,280 C240,280 250,150 200,80 Q180,60 190,40', 'none', 30, '#6E3A1E') + _l('M100,280 C240,280 250,150 200,80 Q180,60 190,40', 20, '#D98040')
    + _s('M-130,290 Q-160,150 -90,60 Q0,20 90,60 Q160,150 130,290Z', 'url(#reN)', 4, '#6E3A1E') + _s('M-60,80 Q0,60 60,80 Q70,180 0,240 Q-70,180 -60,80Z', '#F4E6D0', 0) + _l('M-40,120 l8,14 M-10,110 l4,16 M20,120 l-6,14 M-30,170 l8,12 M10,170 l-4,14', 3, '#D9C2A6')
    + _s('M-70,290 Q-70,250 -40,250 Q-10,250 -10,290Z M10,290 Q10,250 40,250 Q70,250 70,290Z', '#F4E6D0', 4, '#6E3A1E')
    + _s('M-130,-110 L-120,-260 L-50,-180Z', 'url(#reN)', 4, '#6E3A1E') + _s('M130,-110 L120,-260 L50,-180Z', 'url(#reN)', 4, '#6E3A1E') + _s('M-116,-140 L-110,-226 L-70,-180Z', '#E8A0A0', 0) + _s('M116,-140 L110,-226 L70,-180Z', '#E8A0A0', 0)
    + _s('M-150,-60 Q-150,-190 0,-195 Q150,-190 150,-60 Q150,60 60,80 Q0,90 -60,80 Q-150,60 -150,-60Z', 'url(#reN)', 4, '#6E3A1E') + `<path d="${pelo}" stroke="#B8622F" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>` + `<path d="${rayas}" stroke="#8E4A22" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + _s('M-60,10 Q0,-14 60,10 Q50,70 0,74 Q-50,70 -60,10Z', '#F4E6D0', 0) + [-1, 1].map(s => `<g transform="translate(${s * 58},-48)"><path d="M-34,0 Q0,-30 34,0 Q0,30 -34,0Z" fill="url(#reO)" stroke="#3A2A20" stroke-width="4"/><ellipse rx="6" ry="22" fill="#1E1A1A"/><circle cx="-10" cy="-8" r="5" fill="#FFFFFF"/></g>`).join('')
    + _s('M-14,4 L14,4 L0,20Z', '#C9727A', 3, '#6E3A1E') + _l('M0,20 L0,34 M-18,40 Q-8,46 0,34 Q8,46 18,40', 4, '#5A3A2A') + _l('M-56,26 L-170,12 M-56,38 L-168,46 M-54,48 L-150,74 M56,26 L170,12 M56,38 L168,46 M54,48 L150,74', 2, '#FBF4E6');
}

export const PROPUESTAS = [
  { nombre: '1 · BOLITA (CHIBI)', nota: 'cabeza enorme, más tierno · ideal para miniaturas', dibujo: estiloBolita },
  { nombre: '2 · ANIME BRILLANTE', nota: 'ojos grandes con reflejos · muy expresivo', dibujo: estiloAnime },
  { nombre: '3 · PLANO GEOMÉTRICO', nota: 'figuras limpias, sin contorno · moderno', dibujo: estiloPlano },
  { nombre: '4 · ACUARELA SUAVE', nota: 'bordes de pintura, colores pastel · cálido', dibujo: estiloAcuarela },
  { nombre: '5 · PIXEL ART', nota: 'estilo videojuego de 16 bits · retro gamer', dibujo: estiloPixel },
  { nombre: '6 · PELUCHE TEJIDO', nota: 'amigurumi con ojos de botón · acogedor', dibujo: estiloAmigurumi },
  { nombre: '7 · CARICATURA RETRO', nota: 'brazos de manguera, años 30 · clásico', dibujo: estiloRetro },
  { nombre: '8 · LÍNEA CONTINUA', nota: 'mínimo de trazos · elegante y rápido de animar', dibujo: estiloLinea },
  { nombre: '9 · PLASTILINA 3D', nota: 'volumen y brillos · como animación stop-motion', dibujo: estiloArcilla },
  { nombre: '10 · SEMIREALISTA', nota: 'pelaje y ojos detallados · más serio y científico', dibujo: estiloRealista },
];
export function hojaPropuestas() {
  const big2 = (t, x, y, s, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Archivo Black" font-size="${s}" fill="${c}" stroke="#2B2530" stroke-width="9" paint-order="stroke">${t}</text>`;
  const txt = (t, x, y, s, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Comic Relief" font-weight="700" font-size="${s}" fill="${c}">${t}</text>`;
  let s = defs() + '<rect width="1920" height="2300" fill="#EEE7D7"/>' + big2('10 PROPUESTAS DE ESTILO PARA EL GATO', 960, 90, 56, '#F2C14E') + txt('el mismo gato naranja astronauta, dibujado con otra técnica · el actual sigue igual', 960, 140, 30, '#6E5A70');
  PROPUESTAS.forEach((p, i) => { const c = i % 5, r = Math.floor(i / 5), x = 192 + c * 384, y = 640 + r * 1050;
    s += `<rect x="${x - 180}" y="${y - 440}" width="360" height="880" rx="30" fill="#FBF6EA" stroke="#D9CBB2" stroke-width="4"/>` + `<g transform="translate(${x},${y + 10}) scale(.78)">${p.dibujo()}</g>` + txt(p.nombre, x, y + 340, 27, '#3B3240') + txt(p.nota.split(' · ')[0], x, y + 378, 21, '#C66A33') + txt(p.nota.split(' · ')[1] || '', x, y + 406, 21, '#C66A33'); });
  return s;
}
