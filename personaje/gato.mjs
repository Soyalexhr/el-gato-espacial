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

// ---------- Personaje ----------
// look: 'astro', 'doctor', 'cosmic', 'explorer' (animales), 'scientist' (ciencia), 'pajamas' (sueño),
//       'detective' (mitos), 'diver' (mar), 'chef' (comida), 'sport' (ejercicio), 'winter' (frío y clima)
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
  }[look];
  const FUR = { orange: [PAL.orange, PAL.orangeDk], bluegrey: [PAL.blueGrey, PAL.blueGreyDk], indigo: [PAL.indigo, PAL.indigoDk] };
  const furKey = fur || { astro: 'orange', doctor: 'bluegrey', cosmic: 'indigo' }[look] || 'orange';
  L_.fur = FUR[furKey][0]; L_.furDk = FUR[furKey][1];
  if (look === 'cosmic') { L_.suit = L_.fur; L_.suitDk = L_.furDk; L_.boot = L_.furDk; }
  const useHelmet = helmet ?? L_.helmet;
  const paw = furKey === 'indigo' ? '#5B679C' : PAL.cream;
  const armCol = look === 'cosmic' ? L_.fur : L_.suit;
  const [aL, aR] = ARMS[arms] || ARMS.down;
  let g = '';

  // sombra
  const shadow = `<ellipse cx="0" cy="116" rx="92" ry="13" fill="#7E6F93" opacity=".22"/>`;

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
