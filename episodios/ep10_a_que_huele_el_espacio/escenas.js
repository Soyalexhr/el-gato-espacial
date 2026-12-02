// Ep. 10 · Misión: espacio — ¿A qué huele el espacio? (tiempos medidos en narracion.mp3)
function estacion(t) {
  const panel = x => `<rect x="${x}" y="-70" width="150" height="140" fill="#4F8FD6" stroke="${INK}" stroke-width="5"/><path d="M${x + 50},-70 L${x + 50},70 M${x + 100},-70 L${x + 100},70 M${x},0 L${x + 150},0" stroke="#2E3250" stroke-width="4"/>`;
  return `${panel(-330)}${panel(180)}<path d="M-180,0 L180,0" stroke="#B9B4C8" stroke-width="16"/>
  <rect x="-120" y="-50" width="240" height="100" rx="40" fill="#E6E1EF" stroke="${INK}" stroke-width="6"/><rect x="-40" y="-90" width="80" height="180" rx="34" fill="#D9D3C6" stroke="${INK}" stroke-width="6"/>
  <circle cx="-70" cy="0" r="14" fill="#9CC8E6" stroke="${INK}" stroke-width="4"/><circle cx="70" cy="0" r="14" fill="#9CC8E6" stroke="${INK}" stroke-width="4"/>`;
}
function olor(t, n = 3, col = '#F2C14E') { let s = ''; for (let i = 0; i < n; i++) { const p = (t * .7 + i / n) % 1; s += `<path d="M${-60 + i * 60},${-60 - p * 140} q22,-22 0,-44 q-22,-22 0,-44" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="round" opacity="${Math.sin(p * Math.PI).toFixed(2)}"/>`; } return s; }
function traje(t) {
  return `<path d="M0,-260 L0,-200" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-150" r="62" fill="#E6E1EF" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-150" r="42" fill="#3A4170" stroke="${INK}" stroke-width="5"/>
  <rect x="-90" y="-90" width="180" height="200" rx="50" fill="#F1ECE2" stroke="${INK}" stroke-width="6"/><rect x="-130" y="-70" width="44" height="150" rx="22" fill="#F1ECE2" stroke="${INK}" stroke-width="6"/><rect x="86" y="-70" width="44" height="150" rx="22" fill="#F1ECE2" stroke="${INK}" stroke-width="6"/>
  <rect x="-70" y="110" width="56" height="110" rx="24" fill="#F1ECE2" stroke="${INK}" stroke-width="6"/><rect x="14" y="110" width="56" height="110" rx="24" fill="#F1ECE2" stroke="${INK}" stroke-width="6"/>
  <rect x="-40" y="-40" width="80" height="50" rx="10" fill="#5FA8A0" stroke="${INK}" stroke-width="4"/>`;
}
function llave() { return `<path d="M-90,90 L40,-40" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M-90,90 L40,-40" stroke="#B9B4C8" stroke-width="22" stroke-linecap="round"/><path d="M30,-100 A60,60 0 1,0 100,-30 L70,-30 L40,-60 L40,-100Z" fill="#B9B4C8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`; }
function metalCaliente(t) { return `<rect x="-130" y="-40" width="260" height="80" rx="14" fill="#E9914F" stroke="${INK}" stroke-width="6"/><rect x="-110" y="-24" width="220" height="20" rx="8" fill="#F7D774" opacity="${(.6 + .4 * Math.sin(t * 6)).toFixed(2)}"/>${olor(t, 3, '#D9645A')}`; }
function chispas(t) { let s = ''; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + t * 2, r = 40 + ((t * 120 + i * 17) % 70); s += `<path d="M${Math.cos(a) * r * .5},${Math.sin(a) * r * .5} L${Math.cos(a) * r},${Math.sin(a) * r}" stroke="#F7D774" stroke-width="7" stroke-linecap="round"/>`; } return s + `<circle r="26" fill="#FBF4E6" stroke="#F2C14E" stroke-width="6"/>`; }
function nuez() { return `<ellipse rx="70" ry="86" fill="#B98B5A" stroke="${INK}" stroke-width="6"/><path d="M0,-86 L0,86 M-40,-50 Q-60,0 -40,50 M40,-50 Q60,0 40,50" stroke="#8A5A3A" stroke-width="6" fill="none"/>`; }
function disco() { return `<circle r="90" fill="#B9B4C8" stroke="${INK}" stroke-width="7"/><circle r="34" fill="#8F96A8" stroke="${INK}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${Math.cos(i) * 62}" cy="${Math.sin(i) * 62}" r="9" fill="#5E6475"/>`).join('')}<path d="M40,-80 Q100,-40 96,30 L70,20 Q72,-30 30,-60Z" fill="#D9645A" stroke="${INK}" stroke-width="5"/>`; }
function estrellaMuere(t) { const k = .9 + .15 * Math.sin(t * 4); let s = `<circle r="${150 * k}" fill="url(#glow)" opacity=".7"/>`; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; s += `<path d="M${Math.cos(a) * 60},${Math.sin(a) * 60} L${Math.cos(a) * 140 * k},${Math.sin(a) * 140 * k}" stroke="${i % 2 ? '#F2C14E' : '#D9645A'}" stroke-width="12" stroke-linecap="round"/>`; } return s + `<circle r="56" fill="#FBF4E6" stroke="${INK}" stroke-width="6"/>`; }
function molecula() { let p = ''; for (let i = 0; i <= 6; i++) { const a = i / 6 * 6.283 + .52; p += `${i ? 'L' : 'M'}${Math.cos(a) * 60},${Math.sin(a) * 60}`; } return `<path d="${p}Z" fill="none" stroke="#9CC8E6" stroke-width="10" stroke-linejoin="round"/><g transform="translate(104,0)"><path d="${p}Z" fill="none" stroke="#9CC8E6" stroke-width="10" stroke-linejoin="round"/></g>`; }
function frasco() { return `<rect x="-60" y="-40" width="120" height="150" rx="30" fill="#CFEAF3" fill-opacity=".8" stroke="${INK}" stroke-width="7"/><rect x="-60" y="30" width="120" height="80" rx="20" fill="#B079C9"/><rect x="-24" y="-90" width="48" height="50" rx="8" fill="#F2C14E" stroke="${INK}" stroke-width="6"/><circle cx="-80" cy="-110" r="22" fill="#D9645A" stroke="${INK}" stroke-width="5"/><path d="M-60,-100 L-26,-74" stroke="${INK}" stroke-width="5"/>`; }

window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [5.3, 540, 1180, 2.3], [5.9, 540, 1290, 1.9], [12.9, 540, 1290, 1.9], [13.6, 190, 1610, .9], [62.6, 190, 1610, .9], [63.3, 540, 1260, 2.0], [66.6, 540, 1260, 2.0], [68.4, 540, -700, 2.0]],
  mood: [[0, 3.06, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [3.06, 5.5, { eye: 'big', arms: 'up', emoteT: 'sparkles' }], [5.5, 7.46, { eye: 'up', arms: 'chin', emoteT: 'question' }],
    [7.46, 11.9, { eye: 'half', brow: 'skeptic', arms: 'hips', emoteT: 'dots' }], [11.9, 13.4, { eye: 'happy', arms: 'wave' }], [13.4, 28.2, { eye: 'open', arms: 'wave' }],
    [28.2, 38.7, { eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'exclaim' }], [38.7, 56.3, { eye: 'up', arms: 'chin', emoteT: 'dots' }], [56.3, 63.1, { eye: 'open', arms: 'wave' }],
    [63.1, 66.6, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [66.6, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  look: () => 'astro', flyOut: 66.9,
  draw(t) {
    let s = fondo(t), L = '';
    // ---- Intro y pregunta ----
    L += etiquetaSerie(t, 3.06, 5.5, 'MISIÓN: ESPACIO', '#5FA8A0', 400);
    L += titulo(t, 5.52, 7.5, '¿A QUÉ HUELE', 360, 110) + titulo(t, 5.7, 7.5, 'EL ESPACIO?', 500, 120, '#F2C14E', 2) + conBoil(t, G(860, 820, 1.5 * pop(t, 5.8, 7.4), nariz(t)));
    L += titulo(t, 7.46, 11.9, 'ESPERA...', 340, 100) + G(540, 500, pop(t, 8.44, 11.9), `${big('SI NO HAY AIRE,', 0, 0, 74, '#FBF4E6', 10)}${big('¿CÓMO LO HUELEN?', 0, 96, 74, '#9CC8E6', 10)}`);
    L += G(800, 820, pop(t, 11.92, 13.3, .2), burst('¡BUENA PREGUNTA!', 44, '#7CC26A'), 8);
    // ---- Afuera no, adentro sí ----
    if (t > 13.3 && t < 26.4) {
      L += titulo(t, 13.4, 16.2, 'AFUERA: CASCO PUESTO', 380, 70, '#FBF4E6', 0) + conBoil(t, G(540, 760, 1.2 * pop(t, 13.5, 16.2), `<circle r="200" fill="#CFEAF3" fill-opacity=".2" stroke="${INK}" stroke-width="8"/>${nariz(t)}`)) + G(720, 600, pop(t, 14.0, 16.2), badge('no', 56));
      L += conBoil(t, G(540, 560, pop(t, 16.58, 26.2) * 1.1, estacion(t))) + titulo(t, 16.6, 22.3, 'AL VOLVER A LA ESTACIÓN...', 380, 58, '#FBF4E6', 0);
      L += conBoil(t, G(420, 1000, pop(t, 18.5, 26.2) * .95, traje(t)) + G(780, 1020, pop(t, 22.7, 26.2), llave()));
      if (t > 22.5) L += G(420, 840, pop(t, 22.64, 26.2), olor(t)) + G(780, 880, pop(t, 23.0, 26.2), olor(t + .4));
      L += G(540, 1300, pop(t, 22.64, 26.2), big('¡AHÍ ESTÁ EL OLOR!', 0, 0, 74, '#F2C14E', 10));
    }
    // ---- ¿A qué huele? ----
    if (t > 26.6 && t < 38.8) {
      L += titulo(t, 26.76, 38.7, '¿Y A QUÉ HUELE?', 330, 100);
      const p1 = pop(t, 28.3, 33.1), p2 = pop(t, 29.6, 33.1), p3 = pop(t, 31.0, 33.1);
      L += conBoil(t, G(270, 660, p1 * 1.3, filete(t)) + G(540, 960, p2 * 1.4, metalCaliente(t)) + G(820, 660, p3 * 1.5, chispas(t)));
      L += G(270, 820, p1, hand('carne asada', 0, 0, 44, '#FBF4E6')) + G(540, 1120, p2, hand('metal caliente', 0, 0, 44, '#FBF4E6')) + G(820, 860, p3, hand('soldadura', 0, 0, 44, '#FBF4E6'));
      const q = pop(t, 33.24, 38.7);
      L += G(540, 470, q, hand('un astronauta dijo:', 0, 0, 50, '#CFD3EA')) + conBoil(t, G(300, 760, q * 1.5, nuez()) + G(780, 760, pop(t, 35.2, 38.7) * 1.4, disco()));
      L += G(540, 760, q, big('+', 0, 30, 110, '#FBF4E6', 10)) + G(300, 940, q, hand('nueces', 0, 0, 48, '#FBF4E6')) + G(780, 940, pop(t, 35.2, 38.7), hand('balatas de moto', 0, 0, 44, '#FBF4E6'));
    }
    // ---- ¿De dónde sale? ----
    if (t > 39.6 && t < 56.3) {
      L += titulo(t, 39.74, 56.2, '¿DE DÓNDE SALE?', 330, 100) + G(540, 470, pop(t, 40.98, 42.8), big('¡NADIE LO SABE SEGURO!', 0, 0, 58, '#B79CE0', 9));
      const a = pop(t, 42.9, 48.8), b = pop(t, 48.98, 56.2);
      L += G(540, 480, a, big('IDEA 1: EL TRAJE', 0, 0, 66, '#9CC8E6', 9)) + conBoil(t, G(380, 880, a * 1.15, traje(t)) + G(780, 860, a * .6, termometro(.9))) + (a ? G(380, 740, a, olor(t)) : '');
      L += G(540, 1300, a, hand('suelta el olor tras el vacío y el calor/frío', 0, 0, 40, '#FBF4E6'));
      L += G(540, 480, b, big('IDEA 2: ESTRELLAS', 0, 0, 66, '#F2C14E', 9)) + conBoil(t, G(320, 840, b * 1.4, estrellaMuere(t)) + G(720, 800, pop(t, 50.0, 56.2) * 1.4, molecula()) + G(760, 1080, pop(t, 53.2, 56.2) * .7, filete(t)));
      L += G(540, 1300, b, hand('moléculas de estrellas que mueren... ¡como en lo asado!', 0, 0, 36, '#FBF4E6'));
    }
    // ---- La NASA lo quiso recrear ----
    if (t > 56.2 && t < 63.0) {
      L += titulo(t, 56.4, 62.9, '¡LA NASA', 360, 110) + titulo(t, 56.7, 62.9, 'LO QUISO RECREAR!', 490, 86, '#F2C14E', 2);
      L += conBoil(t, G(540, 820, pop(t, 58.0, 62.9) * 2.0, frasco())) + etiqueta(t, 58.2, 62.9, 'un químico de aromas, para entrenar', 1120, 46);
    }
    // ---- Cierre ----
    L += cierre(t, { t0: 63.22, l1: '¿QUÉ OTRA MISIÓN', l2: 'ESPACIAL QUIERES?', tCard: 65.02, cl1: '¿Agujeros negros?', cl2: '¿La Luna?', tMiau: 66.66, fin: 68.5 });
    return s + L + gatoEp(t, this);
  },
};
window.portada = () => portadaBase(`<rect width="1080" height="1920" fill="#232848"/>` + fondo(2), 'MISIÓN: ESPACIO', '#5FA8A0', '¿A QUÉ', 'HUELE EL', 'ESPACIO?', { look: 'astro', eye: 'closed', mouthT: 'w', arms: 'chin', emoteT: '' },
  conBoil(2, G(870, 1000, .75, filete(1))) + conBoil(2, G(200, 1000, .9, nariz(1))));
