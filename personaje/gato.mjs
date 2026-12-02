// El Gato Espacial: generador de hojas de diseño en SVG con estilo pintado a mano
// (contorno de tinta que tiembla, color plano, papel con grano). Imita el look de ClaudeAnimationBase.

export const PAL = {
  ink: '#2B2530', paper: '#EEE7D7', cream: '#FBF4E6', pink: '#EE9AA6', pinkDk: '#C9667A',
  mouth: '#8E3B46', glass: '#CFEAF3', ring: '#B9B4C8', ringDk: '#8F89A3', star: '#F4C84A',
  teal: '#5FA8A0', tealDk: '#3F7F7A', orange: '#E9914F', orangeDk: '#C66A33',
  blueGrey: '#8FA3B8', blueGreyDk: '#677C93', indigo: '#3E4A7A', indigoDk: '#2C3560',
  gold: '#F2C14E', silver: '#C9CBD3', green: '#6DB37A', red: '#D9645A', night: '#232848',
};

const S = (d, fill, sw = 4, extra = '') =>
  `<path d="${d}" fill="${fill}" stroke="${PAL.ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const E = (cx, cy, rx, ry, fill, sw = 4, extra = '') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${sw ? PAL.ink : 'none'}" stroke-width="${sw}" ${extra}/>`;
const L = (d, sw = 4, col = PAL.ink, extra = '') =>
  `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

export const sparkle = (x, y, r, col = PAL.star) =>
  S(`M${x},${y - r} Q${x + r * .18},${y - r * .18} ${x + r},${y} Q${x + r * .18},${y + r * .18} ${x},${y + r} Q${x - r * .18},${y + r * .18} ${x - r},${y} Q${x - r * .18},${y - r * .18} ${x},${y - r}Z`, col, 2.5);

const heart = (x, y, s, col = PAL.red) =>
  S(`M${x},${y + s * .9} C${x - s * 1.4},${y} ${x - s * .8},${y - s} ${x},${y - s * .3} C${x + s * .8},${y - s} ${x + s * 1.4},${y} ${x},${y + s * .9}Z`, col, 2.5);

const drop = (x, y, s, col = '#9CC8E6') =>
  S(`M${x},${y - s} Q${x + s * .8},${y + s * .2} ${x},${y + s * .6} Q${x - s * .8},${y + s * .2} ${x},${y - s}Z`, col, 2.5);

// ---------- Ojos, boca, cejas ----------
function eyes(type, ex = 30, ey = -50) {
  const hl = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PAL.cream}"/>`;
  const oval = (x, y, rx = 11, ry = 15, dx = 0, dy = 0) =>
    E(x, y, rx, ry, PAL.ink, 0) + hl(x - 3 + dx, y - 5 + dy) + hl(x + 3 + dx, y + 4 + dy, 2);
  const arc = (x, y, up = true) => L(`M${x - 11},${y + 2} Q${x},${y + (up ? -14 : 10)} ${x + 11},${y + 2}`, 5);
  switch (type) {
    case 'happy': return arc(-ex, ey) + arc(ex, ey);
    case 'closed': return arc(-ex, ey + 2, false) + arc(ex, ey + 2, false);
    case 'big': return E(-ex, ey, 15, 17, PAL.ink, 0) + hl(-ex - 4, ey - 6, 5.5) + hl(-ex + 5, ey + 5, 2.5)
      + E(ex, ey, 15, 17, PAL.ink, 0) + hl(ex - 4, ey - 6, 5.5) + hl(ex + 5, ey + 5, 2.5);
    case 'up': return oval(-ex + 3, ey - 4, 10, 13, 2, -2) + oval(ex + 3, ey - 4, 10, 13, 2, -2);
    case 'wink': return oval(-ex, ey) + L(`M${ex - 11},${ey} L${ex + 9},${ey - 6} M${ex - 11},${ey} L${ex + 9},${ey + 6}`, 4.5);
    case 'star': return sparkle(-ex, ey, 15) + sparkle(ex, ey, 15);
    case 'half': return E(-ex, ey + 3, 11, 10, PAL.ink, 0) + hl(-ex - 3, ey + 1, 3) + E(ex, ey + 3, 11, 10, PAL.ink, 0) + hl(ex - 3, ey + 1, 3)
      + L(`M${-ex - 14},${ey - 4} L${-ex + 12},${ey - 4} M${ex - 12},${ey - 4} L${ex + 14},${ey - 4}`, 4);
    default: return oval(-ex, ey) + oval(ex, ey);
  }
}
function brows(type, ex = 30, y = -76) {
  switch (type) {
    case 'angry': return L(`M${-ex - 13},${y - 4} L${-ex + 11},${y + 5} M${ex + 13},${y - 4} L${ex - 11},${y + 5}`, 4.5);
    case 'sad': return L(`M${-ex - 12},${y + 4} L${-ex + 11},${y - 4} M${ex + 12},${y + 4} L${ex - 11},${y - 4}`, 4.5);
    case 'raised': return L(`M${-ex - 11},${y - 2} Q${-ex},${y - 12} ${-ex + 11},${y - 2} M${ex - 11},${y - 6} Q${ex},${y - 16} ${ex + 11},${y - 6}`, 4);
    case 'skeptic': return L(`M${-ex - 12},${y + 2} L${-ex + 11},${y + 2} M${ex - 11},${y - 8} Q${ex},${y - 16} ${ex + 12},${y - 6}`, 4.5);
    default: return '';
  }
}
function mouth(type) {
  const y = -24;
  switch (type) {
    case 'open': return S(`M-16,${y - 2} Q0,${y + 2} 16,${y - 2} Q14,${y + 22} 0,${y + 22} Q-14,${y + 22} -16,${y - 2}Z`, PAL.mouth, 3.5)
      + `<path d="M-8,${y + 16} Q0,${y + 8} 8,${y + 16} Q6,${y + 21} 0,${y + 21} Q-6,${y + 21} -8,${y + 16}Z" fill="${PAL.pink}"/>`;
    case 'o': return E(0, y + 8, 7, 9, PAL.mouth, 3.5);
    // vocales para la boca sincronizada (kit v5): 'e' abierta y ancha, 'i' sonrisa con dientes, 'u' trompita, 'mm' labios juntos
    case 'e': return S(`M-18,${y} Q0,${y + 4} 18,${y} Q14,${y + 14} 0,${y + 15} Q-14,${y + 14} -18,${y}Z`, PAL.mouth, 3.5) + `<path d="M-13,${y + 2.5} Q0,${y + 5.5} 13,${y + 2.5} L12,${y + 6} Q0,${y + 8.5} -12,${y + 6}Z" fill="${PAL.cream}"/>`;
    case 'i': return S(`M-17,${y - 1} Q0,${y + 3} 17,${y - 1} Q12,${y + 9} 0,${y + 9} Q-12,${y + 9} -17,${y - 1}Z`, PAL.cream, 3.5) + L(`M-12,${y + 3.5} Q0,${y + 6} 12,${y + 3.5}`, 2.5);
    case 'u': return E(0, y + 6, 5.5, 6.5, PAL.mouth, 3.5) + L(`M-9,${y + 1} Q-11,${y + 6} -9,${y + 11} M9,${y + 1} Q11,${y + 6} 9,${y + 11}`, 2.5);
    case 'mm': return L(`M-11,${y + 3} Q0,${y + 6} 11,${y + 3}`, 4.5);
    case 'flat': return L(`M-9,${y + 4} L9,${y + 4}`, 4);
    case 'sad': return L(`M-12,${y + 10} Q0,${y} 12,${y + 10}`, 4);
    case 'smirk': return L(`M-10,${y + 2} Q4,${y + 10} 14,${y - 2}`, 4);
    case 'wavy': return L(`M-14,${y + 6} Q-9,${y} -4,${y + 6} Q1,${y + 12} 6,${y + 6} Q11,${y} 16,${y + 6}`, 3.5);
    case 'tongue': return L(`M-12,${y - 2} Q-6,${y + 6} 0,${y - 2} Q6,${y + 6} 12,${y - 2}`, 4)
      + S(`M1,${y + 2} Q2,${y + 16} 9,${y + 14} Q12,${y + 8} 9,${y + 1}`, PAL.pink, 3);
    default: return L(`M-12,${y - 2} Q-6,${y + 6} 0,${y - 2} Q6,${y + 6} 12,${y - 2}`, 4); // boquita de gato "w"
  }
}

// ---------- Emotes ----------
function emote(type) {
  switch (type) {
    case 'sparkles': return sparkle(95, -150, 18) + sparkle(122, -118, 9) + sparkle(-100, -140, 11);
    case 'idea': return `<circle cx="0" cy="-215" r="58" fill="url(#glow)"/>`
      + S('M-17,-218 Q-22,-248 0,-250 Q22,-248 17,-218 Q11,-208 10,-198 L-10,-198 Q-11,-208 -17,-218Z', '#FBE38A', 3.5)
      + S('M-10,-198 L10,-198 L9,-188 L-9,-188Z', PAL.silver, 3)
      + L('M-40,-232 L-30,-228 M40,-232 L30,-228 M0,-275 L0,-262 M-28,-262 L-21,-252 M28,-262 L21,-252', 3.5, PAL.gold);
    case 'question': return `<text x="100" y="-140" font-family="Archivo Black" font-size="64" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="4" paint-order="stroke" transform="rotate(12 100 -160)">?</text>`;
    case 'exclaim': return `<text x="92" y="-140" font-family="Archivo Black" font-size="66" fill="${PAL.gold}" stroke="${PAL.ink}" stroke-width="4" paint-order="stroke" transform="rotate(10 100 -160)">!</text>`;
    case 'dots': return [0, 1, 2].map(i => `<circle cx="${82 + i * 20}" cy="${-150 - i * 4}" r="6" fill="${PAL.ink}"/>`).join('');
    case 'sweat': return drop(98, -120, 14) + drop(118, -95, 8);
    case 'hearts': return heart(96, -148, 16) + heart(124, -118, 10) ;
    case 'zzz': return `<text x="78" y="-130" font-family="Archivo Black" font-size="34" fill="${PAL.blueGrey}" stroke="${PAL.ink}" stroke-width="3" paint-order="stroke">z<tspan dy="-20" font-size="44">Z</tspan></text>`;
    case 'check': return `<g transform="translate(108,-150) rotate(-8)">${E(0, 0, 34, 34, PAL.green, 4)}${L('M-15,1 L-4,13 L17,-12', 8, PAL.cream)}</g>`;
    case 'cross': return `<g transform="translate(108,-150) rotate(8)">${E(0, 0, 34, 34, PAL.red, 4)}${L('M-12,-12 L12,12 M12,-12 L-12,12', 8, PAL.cream)}</g>`;
    case 'half': return `<g transform="translate(108,-150) rotate(-6)">${E(0, 0, 34, 34, PAL.gold, 4)}${L('M-14,0 L14,0', 8, PAL.cream)}</g>`;
    default: return '';
  }
}

// ---------- Brazos ----------
function arm(side, angle, col, paw) {
  const sx = side * 46, sy = 26;
  return `<g transform="translate(${sx},${sy}) rotate(${angle})">${E(0, 22, 13, 25, col, 4)}${E(0, 44, 11, 10, paw, 3.5)}</g>`;
}
const ARMS = { down: [30, -30], up: [150, -150], chin: [30, -205], wave: [30, -145], hips: [60, -60], shrug: [115, -115], point: [30, -128], pointL: [128, -30] };

// ---------- Trajes v4 (21 nuevos). Cada uno: pal (colores), atras (detrás del cuerpo), cuerpo (sobre el torso), cabeza (sobre la cabeza) ----------
const _capucha = (fill, ext = { cy: -45, rx: 84, ry: 68 }) => // capucha/casco con hueco para la cara (ojos, hocico y boca quedan visibles)
  `<path d="M${-ext.rx},${ext.cy} A${ext.rx},${ext.ry} 0 1 1 ${ext.rx},${ext.cy} A${ext.rx},${ext.ry} 0 1 1 ${-ext.rx},${ext.cy}Z M-64,-36 A64,40 0 1 0 64,-36 A64,40 0 1 0 -64,-36Z" fill="${fill}" fill-rule="evenodd" stroke="${PAL.ink}" stroke-width="4" stroke-linejoin="round"/>`;
const _chaleco = col => S('M-50,40 Q-54,8 -30,4 L-16,40 L-14,96 Q-50,94 -50,60Z', col, 4) + S('M50,40 Q54,8 30,4 L16,40 L14,96 Q50,94 50,60Z', col, 4);
const _capaAtras = col => S('M-44,8 Q-120,60 -104,116 Q-60,104 0,114 Q60,104 104,116 Q120,60 44,8Z', col, 4) + `<path d="M-90,108 Q-60,60 -30,20 M90,108 Q60,60 30,20" stroke="${PAL.ink}" stroke-width="3" fill="none" opacity=".35"/>`;
const _florHaw = (x, y, r, col) => [0, 72, 144, 216, 288].map(a => E(x + Math.cos(a / 57.3) * r * .6, y + Math.sin(a / 57.3) * r * .6, r * .5, r * .5, col, 2)).join('') + E(x, y, r * .3, r * .3, PAL.gold, 1.5);
export const TRAJES2 = {
  pirata: { pal: { suit: '#F4F1EA', suitDk: '#D9D3C6', boot: '#3A3046' },
    cuerpo: () => [[24, 44], [46, 50], [68, 50], [88, 40]].map(([y, w]) => L(`M${-w},${y} Q0,${y + 5} ${w},${y}`, 7, PAL.red)).join('') + _chaleco('#3A3046') + `<rect x="-50" y="72" width="100" height="10" fill="#6B4A32" stroke="${PAL.ink}" stroke-width="3"/><rect x="-9" y="69" width="18" height="16" rx="3" fill="${PAL.gold}" stroke="${PAL.ink}" stroke-width="3"/>`,
    cabeza: () => S('M-112,-100 Q-64,-196 0,-168 Q64,-196 112,-100 Q0,-124 -112,-100Z', '#3A3046', 4) + L('M-104,-105 Q0,-126 104,-105', 5, PAL.gold) + sparkle(0, -146, 15, PAL.cream) + E(-84, -16, 7, 7, PAL.gold, 3) },
  bombero: { pal: { suit: '#C9534A', suitDk: '#A93D37', boot: '#3A3046' },
    cuerpo: () => L('M-48,52 Q0,58 48,52', 12, PAL.gold) + L('M-48,52 Q0,58 48,52', 4, '#E6E8EE') + L('M-46,80 Q0,86 46,80', 12, PAL.gold) + L('M-46,80 Q0,86 46,80', 4, '#E6E8EE') + L('M0,6 L0,96', 4, '#7A2A2A') + [20, 36].map(y => `<rect x="-14" y="${y}" width="10" height="6" fill="#3A3046"/><rect x="4" y="${y}" width="10" height="6" fill="#3A3046"/>`).join(''),
    cabeza: () => E(0, -88, 108, 18, '#A93D37', 4) + S('M-80,-86 Q-80,-172 0,-174 Q80,-172 80,-86 Q0,-104 -80,-86Z', '#C9534A', 4) + L('M0,-172 L0,-100', 9, '#A93D37') + S('M-22,-146 L22,-146 L22,-118 Q0,-100 -22,-118Z', PAL.gold, 3.5) + `<circle cx="0" cy="-126" r="7" fill="${PAL.red}"/>` + `<path d="M-60,-150 Q-40,-166 -14,-168" stroke="${PAL.cream}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>` },
  mago: { pal: { suit: '#4A3E8A', suitDk: '#382E70', boot: '#382E70' },
    cuerpo: () => [[-28, 44, 7], [24, 34, 5], [10, 74, 6], [-18, 84, 4], [34, 66, 4]].map(([x, y, r]) => sparkle(x, y, r, PAL.gold)).join('') + S('M-30,6 L0,28 L30,6 L22,4 L0,18 L-22,4Z', PAL.gold, 3) + S('M-40,62 Q-30,52 -22,62 Q-30,58 -40,62Z', PAL.cream, 2),
    cabeza: () => E(0, -94, 114, 20, '#4A3E8A', 4) + S('M-66,-98 Q-40,-190 28,-262 Q54,-262 44,-232 Q70,-170 66,-98 Q0,-112 -66,-98Z', '#4A3E8A', 4) + L('M-64,-112 Q0,-126 64,-112', 9, PAL.gold) + sparkle(-14, -170, 12, PAL.gold) + sparkle(22, -210, 8, PAL.cream) + sparkle(-34, -136, 7, PAL.cream) + E(36, -262, 10, 10, PAL.gold, 3) },
  vaquero: { pal: { suit: '#4F8FD6', suitDk: '#3A6FAE', boot: '#7A5A3A' },
    cuerpo: () => [-30, -10, 10, 30].map(x => L(`M${x},6 L${x},96`, 3, '#3A6FAE')).join('') + [30, 55, 80].map(y => L(`M-48,${y} L48,${y}`, 3, '#3A6FAE')).join('') + _chaleco('#8E6440') + sparkle(-32, 50, 10, PAL.gold)
      + S('M-36,6 L0,34 L36,6 Q0,18 -36,6Z', PAL.red, 3) + `<circle cx="-10" cy="14" r="3" fill="${PAL.cream}"/><circle cx="12" cy="16" r="3" fill="${PAL.cream}"/>`,
    cabeza: () => S('M-134,-98 Q-124,-70 -82,-88 Q0,-102 82,-88 Q124,-70 134,-98 Q104,-114 70,-106 L64,-162 Q40,-184 0,-164 Q-40,-184 -64,-162 L-70,-106 Q-104,-114 -134,-98Z', '#A8794E', 4) + L('M-66,-114 Q0,-124 66,-114', 9, '#6B4A32') + L('M-40,-168 Q-30,-150 -36,-130', 4, '#C9955E') },
  ninja: { pal: { suit: '#3A3046', suitDk: '#2B2530', boot: '#3A3046' },
    cuerpo: () => L('M-30,6 L10,60 M30,6 L-6,40', 5, '#5E5A70') + L('M-50,64 Q0,72 50,64', 11, PAL.red) + S('M24,66 L46,96 L34,98 L16,70Z', PAL.red, 3),
    cabeza: () => _capucha('#3A3046') + L('M-82,-74 Q0,-100 82,-74', 10, PAL.red) + S('M80,-76 Q120,-80 140,-56 Q110,-60 86,-64Z', PAL.red, 3) + S('M80,-70 Q116,-56 124,-30 Q100,-46 82,-58Z', PAL.red, 3) },
  rey: { pal: { suit: '#9B3A4A', suitDk: '#7A2A3A', boot: PAL.gold },
    atras: () => _capaAtras('#B04A44'),
    cuerpo: () => L('M0,10 L0,96', 16, PAL.cream) + [24, 48, 72].map(y => `<path d="M-3,${y} l3,-6 l3,6Z" fill="#3A3046"/>`).join('') + S('M-46,12 Q0,34 46,12 Q46,0 0,12 Q-46,0 -46,12Z', PAL.cream, 3.5) + [-30, -10, 12, 32].map(x => `<circle cx="${x}" cy="${16 + Math.abs(x) * .1}" r="2.5" fill="#3A3046"/>`).join(''),
    cabeza: () => S('M-58,-100 L-64,-166 L-32,-134 L0,-178 L32,-134 L64,-166 L58,-100 Q0,-114 -58,-100Z', PAL.gold, 4) + E(0, -120, 9, 9, PAL.red, 3) + E(-36, -116, 7, 7, '#4F8FD6', 3) + E(36, -116, 7, 7, '#6DB37A', 3) + [-64, 0, 64].map((x, i) => E(x, [-170, -182, -170][i], 7, 7, PAL.cream, 3)).join('') },
  caballero: { pal: { suit: '#C9CBD3', suitDk: '#9EA3B5', boot: '#9EA3B5' },
    cuerpo: () => L('M-42,30 Q0,20 42,30 M-46,54 Q0,44 46,54 M-46,78 Q0,68 46,78', 4, '#9EA3B5') + S('M-16,32 L16,32 L16,54 Q0,68 -16,54Z', '#4F8FD6', 3) + L('M-10,38 L0,50 L10,38', 4, PAL.gold) + E(-46, 20, 14, 12, '#9EA3B5', 3) + E(46, 20, 14, 12, '#9EA3B5', 3),
    cabeza: () => _capucha('#C9CBD3', { cy: -56, rx: 90, ry: 92 }) + L('M0,-146 L0,-80', 6, '#9EA3B5') + S('M-74,-94 Q0,-122 74,-94 L70,-78 Q0,-104 -70,-78Z', '#9EA3B5', 4) + [-40, -20, 20, 40].map(x => L(`M${x},-96 l0,-10`, 3)).join('') + S('M6,-146 Q40,-220 110,-200 Q70,-186 54,-150 Q30,-140 6,-146Z', PAL.red, 4) },
  superheroe: { pal: { suit: '#4F8FD6', suitDk: '#3A6FAE', boot: PAL.red },
    atras: () => _capaAtras(PAL.red),
    cuerpo: () => E(0, 46, 22, 22, PAL.gold, 3.5) + sparkle(0, 46, 14, PAL.red) + L('M-50,74 Q0,80 50,74', 9, PAL.gold),
    cabeza: () => `<path d="M-76,-60 Q-44,-84 0,-64 Q44,-84 76,-60 Q80,-30 44,-28 Q14,-28 0,-42 Q-14,-28 -44,-28 Q-80,-30 -76,-60Z M-50,-50 A20,21 0 1 0 -10,-50 A20,21 0 1 0 -50,-50Z M10,-50 A20,21 0 1 0 50,-50 A20,21 0 1 0 10,-50Z" fill="${PAL.red}" fill-rule="evenodd" stroke="${PAL.ink}" stroke-width="4"/>` },
  piloto: { pal: { suit: '#8E6440', suitDk: '#6B4A32', boot: '#5E4A3A' },
    cuerpo: () => S('M-42,6 Q-22,32 0,20 Q22,32 42,6 Q20,0 0,8 Q-20,0 -42,6Z', '#F4EBD5', 3.5) + L('M0,24 L0,96', 4, '#5E4A3A') + `<rect x="-38" y="56" width="22" height="18" rx="3" fill="#6B4A32" stroke="${PAL.ink}" stroke-width="3"/><rect x="16" y="56" width="22" height="18" rx="3" fill="#6B4A32" stroke="${PAL.ink}" stroke-width="3"/>` + S('M22,16 Q70,22 104,0 Q96,32 54,38Z', '#FBF8F0', 3.5),
    cabeza: () => S('M-80,-56 Q-88,-152 0,-160 Q88,-152 80,-56 L64,-44 Q62,-100 0,-106 Q-62,-100 -64,-44Z', '#8E6440', 4) + L('M0,-160 L0,-108', 4, '#6B4A32') + L('M-82,-92 Q0,-120 82,-92', 8, '#5E4A3A') + E(-28, -108, 20, 17, '#F2C14E', 4) + E(28, -108, 20, 17, '#F2C14E', 4) + L('M-8,-108 L8,-108', 4) + `<path d="M-38,-114 Q-34,-120 -26,-120" stroke="${PAL.cream}" stroke-width="3" fill="none"/>` },
  mecanico: { pal: { suit: '#4F6FC9', suitDk: '#3A57A8', boot: '#5E4A3A' },
    cuerpo: () => L('M-34,6 L-26,40 M34,6 L26,40', 7, '#3A57A8') + `<rect x="-26" y="36" width="52" height="30" rx="4" fill="#3A57A8" stroke="${PAL.ink}" stroke-width="3"/>` + L('M14,30 L14,56', 6) + L('M14,30 L14,56', 3, '#C9CBD3') + S('M6,24 Q14,16 22,24 L18,30 L10,30Z', '#C9CBD3', 2.5) + E(-30, 80, 9, 6, '#5E5A70', 0, 'opacity=".6"') + `<circle cx="-26" cy="40" r="4" fill="${PAL.gold}"/><circle cx="26" cy="40" r="4" fill="${PAL.gold}"/>`,
    cabeza: () => S('M-72,-92 Q-66,-160 0,-162 Q66,-160 72,-92 Q0,-112 -72,-92Z', PAL.red, 4) + S('M-70,-94 Q-120,-100 -132,-82 Q-104,-74 -64,-86Z', '#B04A44', 4) + E(0, -162, 8, 6, '#B04A44', 3) + E(42, -16, 9, 5, '#5E5A70', 0, 'opacity=".55"') },
  granjero: { pal: { suit: '#5E86C9', suitDk: '#46689F', boot: '#7A5A3A', arm: PAL.red },
    cuerpo: () => S('M-50,40 Q-54,4 0,2 Q54,4 50,40 L30,40 L30,28 L-30,28 L-30,40Z', PAL.red, 4) + L('M-30,4 L-30,28 M-10,2 L-10,28 M10,2 L10,28 M30,4 L30,28 M-48,18 L48,18', 3, '#B04A44') + `<rect x="-30" y="28" width="60" height="34" rx="4" fill="#5E86C9" stroke="${PAL.ink}" stroke-width="3"/>` + L('M-30,30 L-42,6 M30,30 L42,6', 7, '#46689F') + `<circle cx="-24" cy="34" r="4" fill="${PAL.gold}"/><circle cx="24" cy="34" r="4" fill="${PAL.gold}"/><rect x="-12" y="40" width="24" height="16" rx="3" fill="#46689F" stroke="${PAL.ink}" stroke-width="2.5"/>`,
    cabeza: () => E(0, -96, 124, 22, '#E8C27A', 4) + S('M-62,-100 Q-58,-162 0,-164 Q58,-162 62,-100Z', '#E8C27A', 4) + L('M-60,-110 Q0,-122 60,-110', 8, PAL.red) + L('M-100,-98 L-80,-94 M-40,-92 L-20,-90 M20,-90 L40,-92 M80,-94 L100,-98 M-30,-150 L-24,-130 M10,-158 L12,-136', 3, '#C9A050') },
  profesor: { pal: { suit: '#8E6A9A', suitDk: '#6E4A7A', boot: '#5E4A3A', arm: '#F4F1EA' },
    cuerpo: () => S('M-30,6 L0,46 L30,6Z', '#F4F1EA', 3.5) + S('M-26,6 L-6,26 L-16,30Z M26,6 L6,26 L16,30Z', '#FBF8F0', 3) + S('M0,20 L-20,10 L-20,32Z', PAL.red, 3) + S('M0,20 L20,10 L20,32Z', PAL.red, 3) + E(0, 21, 5, 5, '#B04A44', 2.5) + L('M-30,6 L0,46 L30,6', 4) + [56, 74].map(y => `<circle cx="0" cy="${y}" r="3.5" fill="${PAL.cream}"/>`).join(''),
    cabeza: () => `<circle cx="-30" cy="-50" r="24" fill="#CFEAF3" fill-opacity=".22" stroke="${PAL.ink}" stroke-width="4.5"/><circle cx="30" cy="-50" r="24" fill="#CFEAF3" fill-opacity=".22" stroke="${PAL.ink}" stroke-width="4.5"/>` + L('M-6,-52 Q0,-58 6,-52 M-54,-54 L-80,-60 M54,-54 L80,-60', 4) + `<path d="M-44,-62 Q-38,-68 -30,-68 M16,-62 Q22,-68 30,-68" stroke="${PAL.cream}" stroke-width="3" fill="none"/>` + S('M-30,-104 Q-10,-128 10,-108 Q20,-124 34,-106', '#C9CBD3', 3) },
  arqueologo: { pal: { suit: '#C9B27C', suitDk: '#A8915E', boot: '#7A5A3A' },
    cuerpo: () => L('M-38,8 L36,86', 8, '#7A5A3A') + S('M22,70 L56,70 L54,100 L24,100Z', '#8E6440', 3.5) + L('M22,80 L56,80', 3, '#6B4A32') + L('M-26,56 L-26,40', 4, '#C9955E') + S('M-31,40 L-21,40 L-22,32 L-30,32Z', '#F4EBD5', 2.5) + S('M-26,6 L-8,30 L-16,34Z M26,6 L8,30 L16,34Z', '#A8915E', 3),
    cabeza: () => S('M-116,-92 Q0,-122 116,-92 Q92,-76 60,-86 Q0,-98 -60,-86 Q-92,-76 -116,-92Z', '#8E6440', 4) + S('M-62,-98 Q-62,-160 -22,-152 Q0,-140 22,-152 Q62,-160 62,-98Z', '#8E6440', 4) + L('M-60,-106 Q0,-116 60,-106', 9, '#3A3046') + L('M-10,-148 Q0,-132 10,-148', 3, '#6B4A32') },
  obrero: { pal: { suit: '#E8843A', suitDk: '#C96A2A', boot: '#7A5A3A', arm: '#5E86C9' },
    cuerpo: () => L('M-48,50 Q0,56 48,50', 9, '#E6E8EE') + L('M-46,76 Q0,82 46,76', 9, '#E6E8EE') + L('M-26,6 L-26,96 M26,6 L26,96', 8, '#E6E8EE') + L('M0,8 L0,96', 3, '#C96A2A') + L('M-38,28 L-38,46', 4, PAL.red) + `<rect x="-44" y="34" width="14" height="14" rx="2" fill="#C96A2A" stroke="${PAL.ink}" stroke-width="2.5"/>`,
    cabeza: () => E(0, -88, 98, 13, PAL.gold, 4) + S('M-78,-90 Q-74,-168 0,-170 Q74,-168 78,-90Z', PAL.gold, 4) + L('M0,-168 L0,-96', 11, '#D9A030') + L('M-40,-148 L-36,-96 M40,-148 L36,-96', 5, '#D9A030') + `<path d="M-60,-130 Q-50,-152 -24,-160" stroke="${PAL.cream}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>` },
  artista: { pal: { suit: '#F4F1EA', suitDk: '#D9D3C6', boot: '#5E4A3A' },
    cuerpo: () => [[-30, 40, PAL.red, 8], [20, 30, '#4F8FD6', 7], [-10, 74, PAL.gold, 9], [30, 70, '#6DB37A', 6], [-38, 64, '#9B7AD9', 5]].map(([x, y, c, r]) => S(`M${x - r},${y} Q${x - r},${y - r} ${x},${y - r} Q${x + r * 1.3},${y - r * .8} ${x + r},${y} Q${x + r * .6},${y + r} ${x},${y + r} Q${x - r * 1.2},${y + r * 1.2} ${x - r},${y}Z`, c, 2.5)).join('')
      + `<rect x="10" y="50" width="26" height="20" rx="3" fill="#D9D3C6" stroke="${PAL.ink}" stroke-width="3"/>` + L('M16,50 L12,30 M24,50 L26,28 M32,50 L38,32', 4, '#C9955E') + E(12, 28, 4, 4, PAL.red, 2) + E(26, 26, 4, 4, '#4F8FD6', 2) + E(38, 30, 4, 4, PAL.gold, 2) + S('M-34,6 L0,26 L34,6 Q0,16 -34,6Z', '#9B7AD9', 3),
    cabeza: () => S('M-82,-96 Q-96,-152 -20,-162 Q74,-170 92,-122 Q88,-98 60,-96 Q0,-110 -82,-96Z', PAL.red, 4) + L('M8,-162 L12,-180', 6) + `<path d="M-40,-140 Q-10,-154 30,-150" stroke="${PAL.cream}" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>` },
  mariachi: { pal: { suit: '#3A3046', suitDk: '#2B2530', boot: '#3A3046' },
    cuerpo: () => [-40, 40].map(x => [26, 42, 58, 74, 90].map(y => `<circle cx="${x * (y < 50 ? .9 : 1) * (y > 80 ? .85 : 1)}" cy="${y}" r="4" fill="#C9CBD3" stroke="${PAL.ink}" stroke-width="1.5"/>`).join('')).join('')
      + L('M-24,36 Q-12,30 -14,46 Q-16,60 -4,56 M24,36 Q12,30 14,46 Q16,60 4,56', 3, '#C9CBD3') + S('M0,18 L-36,2 L-34,34Z', PAL.red, 3) + S('M0,18 L36,2 L34,34Z', PAL.red, 3) + E(0, 18, 8, 8, '#B04A44', 3),
    cabeza: () => E(0, -96, 152, 30, '#3A3046', 4) + `<ellipse cx="0" cy="-96" rx="134" ry="22" fill="none" stroke="${PAL.gold}" stroke-width="4" stroke-dasharray="10 6"/>` + S('M-58,-102 Q-52,-196 0,-200 Q52,-196 58,-102 Q0,-114 -58,-102Z', '#3A3046', 4)
      + L('M-56,-114 Q0,-126 56,-114', 9, PAL.gold) + L('M-30,-150 Q0,-170 30,-150 M-36,-176 Q0,-190 36,-176', 3, PAL.gold) + [-110, -70, 70, 110].map(x => `<circle cx="${x}" cy="${-96 + Math.abs(x) * .06}" r="4" fill="${PAL.gold}"/>`).join('') },
  luchador: { pal: { suit: '#4F8FD6', suitDk: '#3A6FAE', boot: PAL.red, arm: PAL.orange },
    cuerpo: () => S('M-28,4 L-20,40 L20,40 L28,4 Q0,14 -28,4Z', PAL.orange, 0) + L('M-30,4 L-20,40 M30,4 L20,40', 6, '#3A6FAE') + L('M-50,66 Q0,74 50,66', 16, PAL.gold) + E(0, 70, 20, 14, PAL.gold, 3.5) + E(0, 70, 7, 7, PAL.red, 2.5) + sparkle(-34, 68, 5, PAL.cream) + sparkle(34, 68, 5, PAL.cream),
    cabeza: () => `<path d="M-82,-45 A82,66 0 1 1 82,-45 Q82,-10 60,4 Q40,-4 30,-6 Q46,-22 30,-30 Q0,-40 -30,-30 Q-46,-22 -30,-6 Q-40,-4 -60,4 Q-82,-10 -82,-45Z M-52,-50 A22,22 0 1 0 -8,-50 A22,22 0 1 0 -52,-50Z M8,-50 A22,22 0 1 0 52,-50 A22,22 0 1 0 8,-50Z" fill="#4F8FD6" fill-rule="evenodd" stroke="${PAL.ink}" stroke-width="4"/>`
      + L('M-56,-74 Q-50,-92 -40,-80 Q-34,-98 -24,-80 Q-16,-92 -8,-74 M8,-74 Q16,-92 24,-80 Q34,-98 40,-80 Q50,-92 56,-74', 5, PAL.gold) + L('M0,-108 L0,-66', 9, PAL.red) + L('M-58,-50 Q-60,-26 -40,-22 M58,-50 Q60,-26 40,-22', 4, PAL.cream) },
  dino: { pal: { suit: '#7CC26A', suitDk: '#5FA05A', boot: '#5FA05A', arm: '#7CC26A' },
    atras: () => S('M30,70 Q140,110 176,30 Q130,70 40,46Z', '#7CC26A', 4) + [[150, 58], [126, 76], [100, 86]].map(([x, y]) => S(`M${x - 10},${y} L${x},${y - 22} L${x + 10},${y}Z`, '#F29B3A', 3)).join(''),
    cuerpo: () => S('M-30,30 Q0,20 30,30 Q36,70 0,94 Q-36,70 -30,30Z', '#C8E68A', 3.5) + L('M-24,48 Q0,54 24,48 M-24,68 Q0,74 24,68', 3, '#9EC86A'),
    cabeza: () => S('M-88,-40 Q-98,-172 0,-178 Q98,-172 88,-40 Q72,-82 0,-94 Q-72,-82 -88,-40Z', '#7CC26A', 4)
      + Array.from({ length: 8 }, (_, i) => { const x = -66 + i * 19, y = -86 + Math.pow(x / 76, 2) * 36; return S(`M${x - 8},${y.toFixed(1)} L${x},${(y + 14).toFixed(1)} L${x + 8},${y.toFixed(1)}Z`, PAL.cream, 2.5); }).join('')
      + [-50, -18, 18, 50].map((x, i) => S(`M${x - 13},${-170 + Math.abs(x) * .32} L${x},${-196 + Math.abs(x) * .32} L${x + 13},${-170 + Math.abs(x) * .32}Z`, '#F29B3A', 3)).join('') + E(-32, -140, 10, 10, PAL.cream, 3) + E(32, -140, 10, 10, PAL.cream, 3) + E(-30, -140, 4, 5, PAL.ink, 0) + E(34, -140, 4, 5, PAL.ink, 0) },
  robot: { pal: { suit: '#C9CBD3', suitDk: '#9EA3B5', boot: '#5E6475', arm: '#9EA3B5' },
    cuerpo: () => `<rect x="-26" y="34" width="52" height="38" rx="6" fill="#3A3046" stroke="${PAL.ink}" stroke-width="3"/>` + ['#D9645A', PAL.gold, '#6DB37A'].map((c, i) => `<circle cx="${-14 + i * 14}" cy="46" r="5" fill="${c}"/>`).join('') + L('M-18,62 L-6,62 L0,56 L6,66 L18,62', 3, '#7FD4F5') + [[-42, 20], [42, 20], [-42, 86], [42, 86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#9EA3B5" stroke="${PAL.ink}" stroke-width="2"/>`).join(''),
    cabeza: () => L('M-80,-80 Q0,-140 80,-80', 12) + L('M-80,-80 Q0,-140 80,-80', 7, '#9EA3B5') + `<rect x="-100" y="-80" width="32" height="60" rx="10" fill="#C9CBD3" stroke="${PAL.ink}" stroke-width="4"/><rect x="68" y="-80" width="32" height="60" rx="10" fill="#C9CBD3" stroke="${PAL.ink}" stroke-width="4"/>` + E(-84, -50, 6, 6, '#7FD4F5', 2) + E(84, -50, 6, 6, '#7FD4F5', 2) + L('M0,-110 L0,-150', 4) + E(0, -156, 10, 10, PAL.red, 3) },
  faraon: { pal: { suit: '#F4F1EA', suitDk: '#D9D3C6', boot: PAL.gold },
    cuerpo: () => L('M-46,12 Q0,52 46,12', 10, '#4F8FD6') + L('M-48,16 Q0,64 48,16', 6, PAL.gold) + L('M-48,22 Q0,74 48,22', 6, PAL.red) + L('M-50,72 Q0,78 50,72', 8, PAL.gold) + S('M-16,76 L16,76 L10,98 L-10,98Z', PAL.gold, 3),
    cabeza: () => S('M-72,-96 Q-62,-166 0,-170 Q62,-166 72,-96 L104,22 L74,32 L62,-58 Q0,-80 -62,-58 L-74,32 L-104,22Z', PAL.gold, 4) + [-56, -28, 0, 28, 56].map(x => L(`M${x},${-160 + Math.abs(x) * .3} L${x * 1.1},${-82 - Math.abs(x) * .1}`, 6, '#4F8FD6')).join('') + L('M-80,-30 L-96,14 M80,-30 L96,14 M-70,-60 L-86,0 M70,-60 L86,0', 6, '#4F8FD6') + L('M-66,-92 Q0,-108 66,-92', 8, '#4F8FD6') + S('M-6,-100 Q0,-126 8,-120 Q14,-108 6,-100Z', PAL.gold, 3) },
  surfista: { pal: { suit: '#5FC9C0', suitDk: '#3FA9A0', boot: PAL.gold },
    cuerpo: () => _florHaw(-28, 46, 14, PAL.cream) + _florHaw(24, 74, 12, PAL.pink) + _florHaw(28, 30, 9, PAL.cream) + S('M-30,6 L-8,28 L-18,32Z M30,6 L8,28 L18,32Z', '#3FA9A0', 3) + [-40, -20, 0, 20, 40].map((x, i) => E(x, 12 + Math.abs(x) * .12, 9, 9, [PAL.pink, PAL.gold, PAL.red, PAL.gold, PAL.pink][i], 2.5)).join(''),
    cabeza: () => `<rect x="-60" y="-118" width="50" height="30" rx="12" fill="#3A3046" stroke="${PAL.ink}" stroke-width="4"/><rect x="10" y="-118" width="50" height="30" rx="12" fill="#3A3046" stroke="${PAL.ink}" stroke-width="4"/>` + L('M-10,-104 L10,-104', 5) + `<path d="M-50,-110 L-36,-110 M20,-110 L34,-110" stroke="#7FD4F5" stroke-width="4"/>` },
};

// ---------- Personaje ----------
// look: 'astro', 'doctor', 'cosmic', 'explorer' (animales), 'scientist' (ciencia), 'pajamas' (sueño),
//       'detective' (mitos), 'diver' (mar), 'chef' (comida), 'sport' (ejercicio), 'winter' (frío y clima)
//       v4 (TRAJES2): pirata, bombero, mago, vaquero, ninja, rey, caballero, superheroe, piloto, mecanico, granjero, profesor,
//       arqueologo, obrero, artista, mariachi, luchador, dino, robot, faraon, surfista
export function cat({ look = 'astro', eye = 'open', mouthT = 'w', brow = '', arms = 'down', emoteT = '', tilt = 0, filter = 'wob1', helmet, fur, steth = false } = {}) {
  const L_ = {
    astro: { fur: PAL.orange, furDk: PAL.orangeDk, suit: PAL.cream, suitDk: '#DCCFB8', boot: PAL.teal, helmet: true },
    doctor: { fur: PAL.blueGrey, furDk: PAL.blueGreyDk, suit: PAL.teal, suitDk: PAL.tealDk, boot: PAL.cream, helmet: false },
    cosmic: { fur: PAL.indigo, furDk: PAL.indigoDk, suit: PAL.indigo, suitDk: PAL.indigoDk, boot: PAL.indigoDk, helmet: false },
    explorer: { fur: PAL.orange, furDk: PAL.orangeDk, suit: '#C9B27C', suitDk: '#A8915E', boot: '#7A5A3A', helmet: false },
    scientist: { fur: PAL.orange, furDk: PAL.orangeDk, suit: '#F4F1EA', suitDk: '#D9D3C6', boot: '#5E6475', helmet: false },
    pajamas: { fur: PAL.orange, furDk: PAL.orangeDk, suit: '#9CC8E6', suitDk: '#7FAFD3', boot: PAL.pink, helmet: false },
    detective: { fur: PAL.orange, furDk: PAL.orangeDk, suit: '#B98B5A', suitDk: '#8A6A40', boot: '#5E4A3A', helmet: false },
    diver: { fur: PAL.orange, furDk: PAL.orangeDk, suit: '#2F6F7A', suitDk: '#22525B', boot: '#F2C14E', helmet: false },
    chef: { fur: PAL.orange, furDk: PAL.orangeDk, suit: '#F4F1EA', suitDk: '#D9D3C6', boot: '#5E6475', helmet: false },
    sport: { fur: PAL.orange, furDk: PAL.orangeDk, suit: '#D9645A', suitDk: '#B04A44', boot: '#FBF4E6', helmet: false },
    winter: { fur: PAL.orange, furDk: PAL.orangeDk, suit: '#4F8FD6', suitDk: '#3A6FAE', boot: '#5E4A3A', helmet: false },
  }[look] || Object.assign({ fur: PAL.orange, furDk: PAL.orangeDk, suit: PAL.cream, suitDk: '#DCCFB8', boot: PAL.teal, helmet: false }, (TRAJES2[look] || {}).pal || {});
  const TR = TRAJES2[look] || {};
  const FUR = { orange: [PAL.orange, PAL.orangeDk], bluegrey: [PAL.blueGrey, PAL.blueGreyDk], indigo: [PAL.indigo, PAL.indigoDk] };
  const furKey = fur || { astro: 'orange', doctor: 'bluegrey', cosmic: 'indigo' }[look] || 'orange';
  L_.fur = FUR[furKey][0]; L_.furDk = FUR[furKey][1];
  if (look === 'cosmic') { L_.suit = L_.fur; L_.suitDk = L_.furDk; L_.boot = L_.furDk; }
  const useHelmet = helmet ?? L_.helmet;
  const paw = furKey === 'indigo' ? '#5B679C' : PAL.cream;
  const armCol = look === 'cosmic' ? L_.fur : (L_.arm || L_.suit);
  const [aL, aR] = ARMS[arms] || ARMS.down;
  let g = '';

  // sombra
  const shadow = `<ellipse cx="0" cy="116" rx="92" ry="13" fill="#7E6F93" opacity=".22"/>`;

  if (TR.atras) g += TR.atras(L_);
  // cola
  const tailD = 'M38,78 C118,92 132,22 100,-8';
  g += L(tailD, 24) + L(tailD, 15, L_.fur);
  g += L('M112,4 C118,-2 112,-9 104,-10', 10, furKey === 'orange' ? PAL.cream : L_.furDk); // punta
  if (furKey === 'orange') g += L('M80,77 L84,86 M102,58 L111,62 M112,32 L121,32', 4, PAL.orangeDk);

  // brazo izquierdo detrás si apunta hacia abajo
  if (aL <= 90) g += arm(-1, aL, armCol, paw);

  // piernas / botas
  if (look === 'diver') g += S('M-50,92 Q-25,84 -6,96 L-4,118 Q-30,126 -58,116Z', L_.boot, 4) + S('M50,92 Q25,84 6,96 L4,118 Q30,126 58,116Z', L_.boot, 4); // aletas
  else g += E(-25, 100, 20, 12, L_.boot, 4) + E(25, 100, 20, 12, L_.boot, 4);
  // cuerpo
  g += S('M-50,42 Q-54,4 0,2 Q54,4 50,42 Q52,96 0,98 Q-52,96 -50,42Z', L_.suit, 4);
  g += `<path d="M-44,62 Q0,100 44,62 Q42,92 0,94 Q-42,92 -44,62Z" fill="${L_.suitDk}" opacity=".55"/>`; // sombreado

  if (look === 'astro') {
    // parche con línea de electrocardiograma
    g += `<rect x="-20" y="40" width="40" height="26" rx="7" fill="${PAL.teal}" stroke="${PAL.ink}" stroke-width="3.5"/>`;
    g += L('M-15,54 L-6,54 L-2,45 L3,62 L7,50 L15,54', 3, PAL.cream);
  }
  if (look === 'doctor') {
    // bata: solapas
    g += S('M-30,8 L-6,52 L-12,96', 'none', 3.5) + S('M30,8 L6,52 L12,96', 'none', 3.5);
    g += `<rect x="18" y="58" width="20" height="16" rx="3" fill="${PAL.tealDk}" stroke="${PAL.ink}" stroke-width="3"/>`;
    g += L('M24,58 L24,52', 3, PAL.gold); // pluma en bolsillo
  }
  if (look === 'cosmic') {
    for (const [x, y, r] of [[-28, 40, 6], [22, 30, 4], [8, 70, 5], [-12, 84, 3.5], [34, 66, 3.5]]) g += sparkle(x, y, r, PAL.cream);
  }

  if (look === 'explorer') {
    // chaleco con bolsillos y binoculares colgando
    g += `<rect x="-36" y="62" width="22" height="16" rx="4" fill="#A8915E" stroke="${PAL.ink}" stroke-width="3"/><rect x="14" y="62" width="22" height="16" rx="4" fill="#A8915E" stroke="${PAL.ink}" stroke-width="3"/>`;
    g += L('M-34,10 L-8,40 M34,10 L8,40', 4, '#7A5A3A');
    g += `<rect x="-20" y="34" width="17" height="24" rx="6" fill="#5E6475" stroke="${PAL.ink}" stroke-width="3.5"/><rect x="3" y="34" width="17" height="24" rx="6" fill="#5E6475" stroke="${PAL.ink}" stroke-width="3.5"/>`;
    g += `<circle cx="-11.5" cy="56" r="6" fill="${PAL.teal}" stroke="${PAL.ink}" stroke-width="2.5"/><circle cx="11.5" cy="56" r="6" fill="${PAL.teal}" stroke="${PAL.ink}" stroke-width="2.5"/>`;
  }
  if (look === 'scientist') {
    // bata blanca, bolsillo con tubo de ensayo y pluma
    g += S('M-30,8 L-6,52 L-12,96', 'none', 3.5) + S('M30,8 L6,52 L12,96', 'none', 3.5);
    g += L('M26,44 L26,66', 9, PAL.ink) + L('M26,44 L26,66', 5, '#DDEFFF') + L('M26,56 L26,66', 5, '#7CC26A');
    g += `<rect x="16" y="58" width="22" height="16" rx="3" fill="#D9D3C6" stroke="${PAL.ink}" stroke-width="3"/>`;
    g += L('M-26,58 L-26,50', 3, PAL.red);
  }
  if (look === 'detective') { // gabardina con cinturón y solapas
    g += S('M-30,8 L-8,50 L-14,96', 'none', 3.5) + S('M30,8 L8,50 L14,96', 'none', 3.5);
    g += `<rect x="-50" y="60" width="100" height="12" fill="#5E4A3A" stroke="${PAL.ink}" stroke-width="3"/><rect x="-9" y="57" width="18" height="18" rx="3" fill="${PAL.gold}" stroke="${PAL.ink}" stroke-width="3"/>`;
    for (const y of [30, 46, 84]) g += `<circle cx="-22" cy="${y}" r="3.5" fill="#5E4A3A"/><circle cx="22" cy="${y}" r="3.5" fill="#5E4A3A"/>`;
  }
  if (look === 'diver') { // traje de neopreno con franjas
    g += L('M-46,40 Q0,30 46,40', 6, PAL.gold) + L('M-48,70 Q0,60 48,70', 6, PAL.gold);
  }
  if (look === 'chef') { // filipina cruzada y pañuelo
    for (const y of [36, 56, 76]) g += `<circle cx="-14" cy="${y}" r="4.5" fill="${PAL.ink}"/><circle cx="14" cy="${y}" r="4.5" fill="${PAL.ink}"/>`;
    g += S('M-26,6 L0,22 L26,6 L18,24 L0,30 L-18,24Z', PAL.red, 3);
  }
  if (look === 'sport') { // playera con número y franja
    g += L('M-44,34 L44,34', 6, PAL.cream) + `<text x="0" y="78" text-anchor="middle" font-family="Archivo Black" font-size="34" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3" paint-order="stroke">1</text>`;
  }
  if (look === 'winter') { // chamarra acolchada y bufanda
    for (const y of [34, 56, 78]) g += L(`M-46,${y} Q0,${y + 6} 46,${y}`, 3, '#3A6FAE');
    g += S('M-40,6 Q0,24 40,6 L40,20 Q0,38 -40,20Z', PAL.red, 3.5) + S('M18,22 L30,66 L14,68 L8,28Z', PAL.red, 3);
    g += L('M20,40 L28,40 M22,52 L30,52', 3, PAL.cream);
  }
  if (look === 'pajamas') {
    // pijama con estrellitas y botones
    for (const [x, y, r] of [[-30, 36, 5], [26, 30, 4], [-18, 78, 4], [32, 70, 5]]) g += sparkle(x, y, r, PAL.cream);
    for (const y of [36, 56, 76]) g += `<circle cx="0" cy="${y}" r="4" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2"/>`;
  }
  if (TR.cuerpo) g += TR.cuerpo(L_);
  // cabeza
  const furHead = (look === 'cosmic') ? L_.fur : L_.fur;
  g += S('M-62,-80 L-74,-146 L-18,-104Z', furHead, 4) + S('M-58,-92 L-66,-132 L-32,-106Z', PAL.pink, 0);
  g += S('M62,-80 L74,-146 L18,-104Z', furHead, 4) + S('M58,-92 L66,-132 L32,-106Z', PAL.pink, 0);
  g += E(0, -45, 80, 64, furHead, 4);
  g += `<ellipse cx="0" cy="-8" rx="62" ry="22" fill="${L_.furDk}" opacity=".35"/>`;

  if (furKey === 'orange') g += L('M-14,-104 L-10,-90 M0,-108 L0,-92 M14,-104 L10,-90', 5, PAL.orangeDk) + L('M-78,-50 L-64,-48 M78,-50 L64,-48 M-76,-36 L-64,-37 M76,-36 L64,-37', 4.5, PAL.orangeDk);
  if (furKey === 'indigo') {
    for (const [x, y, r] of [[-52, -78, 6], [46, -86, 4.5], [-20, -96, 3.5], [60, -30, 4], [-62, -20, 3.5], [24, -100, 5]]) g += sparkle(x, y, r, PAL.cream);
  }
  // hocico claro
  g += `<ellipse cx="0" cy="-22" rx="30" ry="18" fill="${furKey === 'indigo' ? '#5B679C' : PAL.cream}"/>`;
  // mejillas
  g += `<ellipse cx="-52" cy="-26" rx="12" ry="7" fill="${PAL.pink}" opacity=".7"/><ellipse cx="52" cy="-26" rx="12" ry="7" fill="${PAL.pink}" opacity=".7"/>`;
  // ojos (dorados para el cósmico)
  let eyesSvg = eyes(eye);
  if (furKey === 'indigo' && (eye === 'open' || eye === 'big' || eye === 'up')) eyesSvg = eyesSvg.replaceAll(`fill="${PAL.ink}" stroke="none"`, `fill="${PAL.gold}" stroke="${PAL.ink}"`);
  g += eyesSvg + brows(brow);
  // nariz y boca
  g += S('M-7,-36 L7,-36 L0,-28Z', PAL.pinkDk, 2.5);
  g += mouth(mouthT);
  // bigotes
  g += L('M-44,-30 L-82,-36 M-44,-22 L-80,-16 M44,-30 L82,-36 M44,-22 L80,-16', 3);

  if (look === 'doctor') {
    // espejo frontal de doctor con cinta
    g += L('M-74,-70 Q0,-112 74,-70', 7, PAL.ink) + L('M-74,-70 Q0,-112 74,-70', 3.5, PAL.cream);
    g += E(-30, -104, 18, 18, PAL.silver, 4) + E(-30, -104, 6, 6, PAL.ink, 0) + `<path d="M-40,-110 Q-34,-118 -24,-116" stroke="${PAL.cream}" stroke-width="3" fill="none"/>`;
  }
  if (look === 'doctor' || steth) {
    // estetoscopio
    g += L('M-30,8 C-40,58 -8,72 2,74 C12,72 40,58 30,8', 7) + L('M-30,8 C-40,58 -8,72 2,74 C12,72 40,58 30,8', 3.5, '#4A4A5A');
    g += L('M2,74 Q16,84 20,90', 6) + E(22, 92, 9, 9, PAL.silver, 3.5);
  }
  if (look === 'cosmic') {
    // collar de anillo planetario
    g += `<ellipse cx="0" cy="18" rx="56" ry="12" fill="none" stroke="${PAL.ink}" stroke-width="10"/><ellipse cx="0" cy="18" rx="56" ry="12" fill="none" stroke="${PAL.gold}" stroke-width="5"/>`;
    g += E(0, 31, 11, 11, PAL.teal, 3.5) + `<ellipse cx="0" cy="31" rx="17" ry="4" fill="none" stroke="${PAL.ink}" stroke-width="2.5"/>`;
  }

  if (useHelmet) {
    // casco: burbuja que termina en el anillo del cuello (no tapa el cuerpo)
    g += `<path d="M-73,18 A108,108 0 1 1 73,18 Z" fill="${PAL.glass}" fill-opacity=".22" stroke="${PAL.ink}" stroke-width="4.5"/>`;
    g += E(0, 20, 78, 14, PAL.ring, 4) + `<ellipse cx="0" cy="24" rx="66" ry="6" fill="${PAL.ringDk}" opacity=".5"/>`;
    g += `<path d="M-78,-108 Q-58,-154 -10,-162" fill="none" stroke="${PAL.cream}" stroke-width="9" stroke-linecap="round" opacity=".8"/>`;
    g += `<path d="M-90,-78 L-88,-86" fill="none" stroke="${PAL.cream}" stroke-width="9" stroke-linecap="round" opacity=".8"/>`;
    // antena
    g += L('M46,-160 L60,-192', 4) + sparkle(62, -200, 13);
  }
  if (look === 'explorer') {
    // casco de explorador (salacot)
    g += `<path d="M-68,-96 Q-66,-168 0,-170 Q66,-168 68,-96Z" fill="#D8C48E" stroke="${PAL.ink}" stroke-width="4" stroke-linejoin="round"/>`;
    g += `<path d="M-66,-112 Q0,-122 66,-112 L67,-100 Q0,-110 -67,-100Z" fill="#A8915E"/>`;
    g += E(0, -96, 96, 15, '#D8C48E', 4) + `<path d="M-40,-150 Q-30,-162 -12,-164" stroke="${PAL.cream}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`;
  }
  if (look === 'scientist') {
    // goggles en la frente
    g += L('M-80,-80 Q0,-108 80,-80', 8, '#3F7F7A');
    g += E(-28, -94, 20, 17, '#CFEAF3', 4) + E(28, -94, 20, 17, '#CFEAF3', 4) + L('M-8,-94 L8,-94', 4);
    g += `<path d="M-38,-100 Q-34,-106 -26,-106" stroke="${PAL.cream}" stroke-width="3" fill="none"/><path d="M18,-100 Q22,-106 30,-106" stroke="${PAL.cream}" stroke-width="3" fill="none"/>`;
  }
  if (look === 'pajamas') {
    // gorro de dormir que cae hacia un lado, con pompón
    g += `<path d="M-74,-84 Q-60,-150 10,-156 Q90,-150 128,-60 Q96,-100 66,-104 Q0,-112 -74,-84Z" fill="#7FAFD3" stroke="${PAL.ink}" stroke-width="4" stroke-linejoin="round"/>`;
    g += `<path d="M-78,-80 Q0,-112 72,-98" stroke="${PAL.ink}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-78,-80 Q0,-112 72,-98" stroke="${PAL.cream}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    g += E(130, -54, 16, 16, PAL.cream, 4);
  }
  if (look === 'detective') { // gorra de detective con viseras al frente y atrás
    g += `<path d="M-74,-90 Q-60,-158 0,-160 Q60,-158 74,-90 Q0,-112 -74,-90Z" fill="#B98B5A" stroke="${PAL.ink}" stroke-width="4" stroke-linejoin="round"/>`;
    g += `<path d="M-74,-90 Q-104,-80 -112,-64 Q-80,-74 -60,-86Z M74,-90 Q104,-80 112,-64 Q80,-74 60,-86Z" fill="#8A6A40" stroke="${PAL.ink}" stroke-width="4"/>`;
    g += L('M-40,-150 L-30,-100 M0,-160 L0,-106 M40,-150 L30,-100', 3, '#8A6A40') + L('M-60,-122 Q0,-140 60,-122', 3, '#8A6A40') + E(0, -160, 9, 7, '#8A6A40', 3);
  }
  if (look === 'diver') { // visor de buceo y snorkel
    g += `<path d="M-64,-74 Q0,-90 64,-74 Q70,-40 40,-30 Q14,-28 0,-40 Q-14,-28 -40,-30 Q-70,-40 -64,-74Z" fill="${PAL.glass}" fill-opacity=".35" stroke="${PAL.ink}" stroke-width="5"/>`;
    g += L('M-64,-62 L-80,-58 M64,-62 L80,-58', 8, '#22525B') + L('M80,-58 Q92,-90 86,-150', 12, PAL.ink) + L('M80,-58 Q92,-90 86,-150', 7, PAL.gold);
    g += `<path d="M-52,-70 Q-44,-80 -30,-80" stroke="${PAL.cream}" stroke-width="4" fill="none"/>`;
  }
  if (look === 'chef') { // gorro de chef esponjado
    g += `<rect x="-52" y="-122" width="104" height="30" rx="6" fill="#F4F1EA" stroke="${PAL.ink}" stroke-width="4"/>`;
    g += `<path d="M-52,-118 Q-90,-150 -60,-182 Q-40,-214 -6,-196 Q20,-226 52,-196 Q90,-190 76,-150 Q70,-126 52,-118Z" fill="#FBF8F0" stroke="${PAL.ink}" stroke-width="4" stroke-linejoin="round"/>`;
    g += L('M-20,-150 Q-16,-134 -20,-120 M20,-152 Q24,-134 20,-120', 3, '#D9D3C6');
  }
  if (look === 'sport') { // banda en la frente
    g += L('M-78,-84 Q0,-112 78,-84', 16, PAL.ink) + L('M-78,-84 Q0,-112 78,-84', 10, PAL.gold) + L('M-12,-100 L12,-100', 4, PAL.red);
  }
  if (look === 'winter') { // gorro tejido con pompón
    g += `<path d="M-70,-86 Q-66,-160 0,-164 Q66,-160 70,-86 Q0,-104 -70,-86Z" fill="${PAL.red}" stroke="${PAL.ink}" stroke-width="4" stroke-linejoin="round"/>`;
    g += `<path d="M-72,-88 Q0,-108 72,-88 L74,-74 Q0,-94 -74,-74Z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="4"/>` + L('M-50,-130 Q0,-142 50,-130', 6, PAL.cream) + E(0, -170, 18, 18, PAL.cream, 4);
  }
  if (look === 'cosmic') {
    // pequeño planeta flotante en órbita
    g += E(-104, -96, 12, 12, PAL.pink, 3.5) + `<ellipse cx="-104" cy="-96" rx="20" ry="5" fill="none" stroke="${PAL.ink}" stroke-width="3" transform="rotate(-20 -104 -96)"/>`;
  }

  if (TR.cabeza) g += TR.cabeza(L_);

  // brazo derecho al frente
  if (aL > 90) g += arm(-1, aL, armCol, paw);
  g += arm(1, aR, armCol, paw);

  return `${shadow}<g filter="url(#${filter})" transform="rotate(${tilt} 0 40)">${g}${emote(emoteT)}</g>`;
}

export function defs() {
  const wob = (id, seed) => `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="${seed}" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed + 7}" result="g"/>
    <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.25" result="ga"/>
    <feComposite in="d" in2="ga" operator="in" result="tex"/>
    <feMerge><feMergeNode in="d"/><feMergeNode in="tex"/></feMerge>
  </filter>`;
  return `<defs>${wob('wob1', 3)}${wob('wob2', 11)}${wob('wob3', 23)}${wob('wob4', 37)}
  <radialGradient id="glow"><stop offset="0" stop-color="#FFE9A0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A0" stop-opacity="0"/></radialGradient>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="5"/><feColorMatrix type="saturate" values="0"/></filter>
  <filter id="blot"><feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="9"/><feColorMatrix type="saturate" values="0"/></filter>
  <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3A2E2A" stop-opacity=".22"/></radialGradient>
  </defs>`;
}

export function paper(w, h, base = PAL.paper) {
  return `<rect width="${w}" height="${h}" fill="${base}"/>
  <rect width="${w}" height="${h}" filter="url(#blot)" opacity=".07" style="mix-blend-mode:multiply"/>`;
}
export function overlay(w, h) {
  return `<rect width="${w}" height="${h}" filter="url(#grain)" opacity=".10" style="mix-blend-mode:multiply"/>
  <rect width="${w}" height="${h}" fill="url(#vig)"/>`;
}
export const label = (x, y, t, size = 30, col = '#4A4048') =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Comic Relief" font-weight="700" font-size="${size}" letter-spacing="3" fill="${col}">${t}</text>`;

// Trajes v4 para catálogos: [look, nombre · uso, pose de muestra]
export const TRAJES_V4 = [
  ['pirata', 'PIRATA · tesoros y mares', { eye: 'wink', mouthT: 'smirk', arms: 'hips' }], ['bombero', 'BOMBERO · fuego y seguridad', { eye: 'big', mouthT: 'open', arms: 'point' }],
  ['mago', 'MAGO · trucos y misterios', { eye: 'star', mouthT: 'open', arms: 'up', emoteT: 'sparkles' }], ['vaquero', 'VAQUERO · desierto y caballos', { eye: 'happy', arms: 'wave' }],
  ['ninja', 'NINJA · velocidad y sigilo', { eye: 'half', brow: 'angry', arms: 'hips' }], ['rey', 'REY · historia', { eye: 'closed', mouthT: 'smirk', arms: 'hips' }],
  ['caballero', 'CABALLERO · Edad Media', { eye: 'open', brow: 'angry', arms: 'point' }], ['superheroe', 'SUPERHÉROE · poderes del cuerpo', { eye: 'big', mouthT: 'open', arms: 'up' }],
  ['piloto', 'PILOTO · aviones y vuelo', { eye: 'happy', mouthT: 'open', arms: 'wave' }], ['mecanico', 'MECÁNICO · máquinas y autos', { eye: 'open', arms: 'chin', emoteT: 'idea' }],
  ['granjero', 'GRANJERO · plantas y animales', { eye: 'happy', arms: 'wave' }], ['profesor', 'PROFESOR · clases y datos', { eye: 'open', mouthT: 'open', arms: 'point' }],
  ['arqueologo', 'ARQUEÓLOGO · fósiles e historia', { eye: 'up', arms: 'chin', emoteT: 'question' }], ['obrero', 'OBRERO · construcción y fuerza', { eye: 'big', arms: 'hips' }],
  ['artista', 'ARTISTA · colores y arte', { eye: 'happy', mouthT: 'open', arms: 'wave', emoteT: 'sparkles' }], ['mariachi', 'MARIACHI · México y música', { eye: 'happy', mouthT: 'open', arms: 'up' }],
  ['luchador', 'LUCHADOR · fuerza y músculos', { eye: 'big', brow: 'angry', mouthT: 'open', arms: 'up' }], ['dino', 'DINO · dinosaurios', { eye: 'big', mouthT: 'open', arms: 'up', emoteT: 'exclaim' }],
  ['robot', 'ROBOT · tecnología e IA', { eye: 'open', mouthT: 'flat', arms: 'point' }], ['faraon', 'FARAÓN · Egipto antiguo', { eye: 'half', mouthT: 'smirk', arms: 'hips' }],
  ['surfista', 'SURFISTA · playa y olas', { eye: 'happy', mouthT: 'tongue', arms: 'wave' }],
];
