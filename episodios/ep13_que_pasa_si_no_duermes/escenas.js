// Ep. 13 · Misión: dentro del cuerpo — ¿Qué pasa si no duermes? (tiempos medidos en narracion.mp3)
function cerebro() {
  let s = `<path d="M-150,40 Q-180,-60 -100,-110 Q-40,-160 30,-140 Q120,-150 160,-70 Q200,10 140,70 Q60,120 -30,100 Q-120,110 -150,40Z" fill="#F2A7B5" stroke="${INK}" stroke-width="8"/>`;
  for (const d of ['M-110,-40 Q-70,-80 -30,-40', 'M10,-100 Q50,-60 10,-20', 'M60,10 Q110,-20 140,30', 'M-90,50 Q-40,20 0,60']) s += `<path d="${d}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
  return s;
}
function limpieza(t, k) { // gotas que lavan y basuritas que desaparecen
  let s = ''; const r = rnd(4);
  for (let i = 0; i < 10; i++) { const x = -130 + r() * 260, y = -100 + r() * 170; const gone = lin(k, i / 12, i / 12 + .3);
    if (gone < 1) s += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="16" height="16" rx="4" fill="#8F96A8" stroke="${INK}" stroke-width="3" opacity="${(1 - gone).toFixed(2)}"/>`; }
  for (let i = 0; i < 6; i++) { const p = (t * .8 + i / 6) % 1; s += `<path d="M${-200 + p * 400},${-60 + i * 22} q12,16 0,26 q-12,-10 0,-26Z" fill="#9CC8E6" stroke="${INK}" stroke-width="3" opacity="${Math.sin(p * Math.PI).toFixed(2)}"/>`; }
  return s;
}
function recuerdos(t) { let s = ''; for (let i = 0; i < 4; i++) { const p = ((t - 19.3) * .5 + i / 4) % 1, a = i * 1.6;
  s += G(Math.cos(a) * 300 * (1 - p), -40 + Math.sin(a) * 200 * (1 - p), 1 - p * .6, `<rect x="-40" y="-30" width="80" height="60" rx="10" fill="#F7E7C0" stroke="${INK}" stroke-width="4"/>${sparkle(0, 0, 14, '#F2C14E')}`); } return s; }
function volante(t) { const a = Math.sin(t * 3) * 25; return `<g transform="rotate(${a.toFixed(1)})"><circle r="130" fill="none" stroke="${INK}" stroke-width="34"/><circle r="130" fill="none" stroke="#5E6475" stroke-width="22"/><path d="M-120,0 L120,0 M0,0 L0,120" stroke="#5E6475" stroke-width="24"/><circle r="36" fill="#8F96A8" stroke="${INK}" stroke-width="6"/></g>`; }
function corazon(col = '#D9645A') { return `<path d="M0,70 C-110,0 -70,-80 0,-30 C70,-80 110,0 0,70Z" fill="${col}" stroke="${INK}" stroke-width="7"/>`; }
function celular() { return `<rect x="-80" y="-140" width="160" height="280" rx="26" fill="#2E3250" stroke="${INK}" stroke-width="8"/><rect x="-62" y="-110" width="124" height="210" rx="10" fill="#9CC8E6"/><circle cy="118" r="10" fill="#5E6475"/>`; }
function barraHoras(lab, a, b, col, k) { const x0 = -300, w = 600; return `${hand(lab, -420, -30, 46, '#FBF4E6', 'start')}<rect x="${x0}" y="0" width="${w}" height="50" rx="25" fill="#3A4170" stroke="${INK}" stroke-width="6"/><rect x="${x0 + w * a / 12 * k}" y="0" width="${(w * (b - a) / 12 * k).toFixed(0)}" height="50" rx="25" fill="${col}" stroke="${INK}" stroke-width="6"/>`; }

window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [6.1, 540, 1180, 2.3], [6.7, 540, 1290, 1.9], [9.3, 540, 1290, 1.9], [10.0, 190, 1610, .9], [53.5, 190, 1610, .9], [54.1, 540, 1330, 1.7], [59.1, 540, 1330, 1.7], [59.6, 540, 1260, 2.0], [63.6, 540, 1260, 2.0], [65.4, 540, -700, 2.0]],
  mood: [[0, 3.18, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [3.18, 6.3, { eye: 'big', arms: 'up', emoteT: 'sparkles' }], [6.3, 9.5, { eye: 'half', brow: 'sad', mouthT: 'wavy', arms: 'down', emoteT: 'sweat' }],
    [9.5, 23.5, { eye: 'closed', arms: 'down', emoteT: 'zzz' }], [23.5, 38.6, { eye: 'half', brow: 'sad', mouthT: 'wavy', arms: 'shrug' }], [38.6, 46.0, { eye: 'open', brow: 'raised', arms: 'hips' }],
    [46.0, 53.8, { eye: 'open', arms: 'wave' }], [53.8, 56.6, { eye: 'half', brow: 'skeptic', arms: 'hips', mouthT: 'smirk' }], [56.6, 59.4, { eye: 'wink', mouthT: 'tongue', arms: 'wave' }],
    [59.4, 63.4, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [63.4, 99, { eye: 'closed', arms: 'up', emoteT: 'zzz' }]],
  look: () => 'pajamas', flyOut: 63.9,
  draw(t) {
    let s = dormitorio(t) + iris(t, 9.3, 10.1, 22.9, 23.6, cuerpo, 540, 800), L = '';
    // ---- Intro y pregunta ----
    L += titulo(t, 3.18, 6.3, 'MISIÓN:', 360, 104) + titulo(t, 3.4, 6.3, 'DENTRO DEL', 490, 100, '#F2C14E', 1) + titulo(t, 3.6, 6.3, 'CUERPO', 620, 116, '#F2C14E', -1);
    L += titulo(t, 6.38, 9.4, '¿QUÉ LE PASA A TU', 330, 84) + titulo(t, 6.6, 9.4, 'CEREBRO SI NO', 450, 94, '#F2C14E', 1) + titulo(t, 6.8, 9.4, 'DUERMES?', 570, 110, '#F2C14E', -1);
    L += conBoil(t, G(880, 860, .7 * pop(t, 6.8, 9.3), despertador(3.2, t, true)));
    // ---- El cerebro hace limpieza ----
    if (t > 9.4 && t < 23.4) {
      L += conBoil(t, G(540, 760, pop(t, 9.6, 23.3) * 1.7, cerebro() + (t > 13.7 ? limpieza(t, lin(t, 14.5, 19.0)) : '') + (t > 19.3 ? recuerdos(t) : '')));
      L += titulo(t, 9.6, 12.1, 'NO SE APAGA', 330, 100) + G(540, 330, pop(t, 12.18, 13.7, .2) * 1.2, burst('¡HACE LIMPIEZA!', 50, '#9CC8E6'), -4);
      L += titulo(t, 13.74, 19.2, 'SISTEMA GLINFÁTICO', 330, 76, '#9CC8E6', 0) + etiqueta(t, 14.0, 19.2, 'lava los desechos del día', 1160, 50);
      L += titulo(t, 19.32, 23.3, 'ORDENA RECUERDOS', 330, 82, '#F2C14E', 0) + etiqueta(t, 19.5, 23.3, 'y guarda lo que aprendiste', 1160, 50);
    }
    { const p = Math.min(lin(t, 23.6, 24.0), 1 - lin(t, 53.3, 53.7));
      if (p > 0) L += `<rect x="60" y="400" width="960" height="1000" rx="50" fill="#232848" fill-opacity="${(.86 * p).toFixed(2)}" stroke="${INK}" stroke-width="7" stroke-opacity="${p.toFixed(2)}"/>`; }
    // ---- Sin dormir ----
    if (t > 23.5 && t < 38.6) {
      L += titulo(t, 23.64, 38.5, '¿Y SI NO DUERMES?', 300, 80);
      const p1 = pop(t, 25.66, 33.4), p2 = pop(t, 33.62, 38.5);
      L += G(540, 470, p1, big('17–19 HORAS DESPIERTO', 0, 0, 62, '#FBF4E6', 9)) + conBoil(t, G(540, 800, p1 * 1.1, volante(t)));
      L += G(540, 1080, pop(t, 28.9, 33.4), `${hand('tus reflejos al manejar =', 0, 0, 46, '#FBF4E6')}${big('COMO CON ALCOHOL', 0, 80, 66, '#D9645A', 9)}`);
      L += G(540, 520, p2, big('24 HORAS', 0, 0, 110, '#D9645A', 13), -2) + G(540, 800, pop(t, 36.2, 38.5), `${big('¡COMO SI HUBIERAS', 0, 0, 66, '#FBF4E6', 9)}${big('TOMADO DE MÁS!', 0, 90, 66, '#FBF4E6', 9)}`);
      L += G(540, 1060, p2, badge('no', 70));
    }
    // ---- A largo plazo ----
    if (t > 38.6 && t < 46.0) {
      L += titulo(t, 38.8, 45.9, 'DORMIR POCO', 330, 100) + titulo(t, 39.1, 45.9, 'MUCHAS NOCHES', 460, 86, '#B79CE0', 1);
      L += conBoil(t, G(330, 800, pop(t, 41.8, 45.9) * 1.3, corazon()) + G(750, 800, pop(t, 43.2, 45.9) * 1.1, `<path d="M0,-90 Q70,10 0,70 Q-70,10 0,-90Z" fill="#F2C14E" stroke="${INK}" stroke-width="7"/>`));
      L += G(330, 990, pop(t, 41.8, 45.9), hand('presión alta', 0, 0, 48, '#FBF4E6')) + G(750, 990, pop(t, 43.2, 45.9), hand('diabetes', 0, 0, 48, '#FBF4E6'));
      L += etiqueta(t, 40.6, 45.9, 'se ha relacionado con:', 620, 46, '#CFD3EA');
    }
    // ---- ¿Cuánto necesitas? ----
    if (t > 46.0 && t < 53.6) {
      L += titulo(t, 46.04, 53.5, '¿CUÁNTO NECESITAS?', 300, 76);
      L += G(560, 620, pop(t, 47.44, 53.5), barraHoras('', 0, 7, '#5FA8A0', eo(lin(t, 47.6, 49.0)))) + G(540, 560, pop(t, 47.44, 53.5), big('ADULTOS: 7+ HORAS', 0, 0, 62, '#5FA8A0', 9));
      L += G(560, 900, pop(t, 50.94, 53.5), barraHoras('', 0, 10, '#E0A93A', eo(lin(t, 51.1, 52.4)))) + G(540, 840, pop(t, 50.94, 53.5), big('ADOLESCENTES: 8–10', 0, 0, 62, '#E0A93A', 9));
      L += conBoil(t, G(860, 1150, pop(t, 48.0, 53.5) * .9, planeta('luna', 60)));
    }
    // ---- Deja el celular ----
    L += titulo(t, 53.9, 59.2, 'ESTA NOCHE...', 330, 100) + conBoil(t, G(540, 700, pop(t, 54.4, 56.6) * 1.1, celular())) + G(640, 600, pop(t, 55.0, 56.6), badge('no', 50));
    L += G(540, 640, pop(t, 56.68, 59.2), `${big('...DESPUÉS DE', 0, 0, 80, '#FBF4E6', 11)}${big('ESTE VIDEO', 0, 100, 92, '#F2C14E', 12)}`, -3);
    // ---- Cierre ----
    L += cierre(t, { t0: 59.48, l1: '¿QUÉ OTRA MISIÓN', l2: 'QUIERES VER?', tCard: 61.82, cl1: '¿Bostezos?', cl2: '¿Sueños?', tMiau: 63.46, fin: 65.5, miau: '¡MIAU... Y A DORMIR!' });
    return s + L + gatoEp(t, this);
  },
};
window.portada = () => portadaBase(dormitorio(2), 'MISIÓN: DENTRO DEL CUERPO', '#5FA8A0', '¿QUÉ PASA', 'SI NO', 'DUERMES?', { look: 'pajamas', eye: 'half', brow: 'sad', mouthT: 'wavy', arms: 'down', emoteT: 'sweat' },
  conBoil(2, G(900, 1020, .55, despertador(3.2, 0))));
