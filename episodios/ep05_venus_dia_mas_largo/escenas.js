// Ep. 05 · Misión: espacio — En Venus un día dura más que un año (tiempos medidos en narracion.mp3)
function girando(tipo, r, ang) { // planeta con un banderín para que se note el giro
  return `<g transform="rotate(${ang.toFixed(1)})">${planeta(tipo, r)}<path d="M0,${-r} L0,${-r - 50}" stroke="${INK}" stroke-width="6"/><path d="M0,${-r - 50} L34,${-r - 38} L0,${-r - 26}Z" fill="#D9645A" stroke="${INK}" stroke-width="4"/></g>`;
}
function flechaGiro(sentido, col) { // ↺ (-1) o ↻ (1)
  const d = sentido > 0 ? 'M-60,-80 A100,100 0 1,1 -100,10' : 'M60,-80 A100,100 0 1,0 100,10';
  const tip = sentido > 0 ? 'M-124,-6 L-100,16 L-80,-10' : 'M124,-6 L100,16 L80,-10';
  return `<path d="${d}" stroke="${col}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="${tip}" stroke="${col}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function pastel() {
  return `<rect x="-120" y="-20" width="240" height="110" rx="18" fill="#EE9AA6" stroke="${INK}" stroke-width="7"/><path d="M-120,10 Q-90,40 -60,10 Q-30,40 0,10 Q30,40 60,10 Q90,40 120,10" stroke="#FBF4E6" stroke-width="14" fill="none"/>
    <rect x="-10" y="-90" width="20" height="70" rx="6" fill="#9CC8E6" stroke="${INK}" stroke-width="5"/><path d="M0,-96 Q-14,-116 0,-136 Q14,-116 0,-96Z" fill="#F2C14E" stroke="${INK}" stroke-width="4"/>`;
}
const cntr = (v) => Math.round(v);

window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [7.3, 540, 1180, 2.3], [7.9, 540, 1290, 1.9], [12.9, 540, 1290, 1.9], [13.5, 190, 1610, .9], [58.0, 190, 1610, .9], [58.6, 540, 1330, 1.7], [67.7, 540, 1330, 1.7], [68.3, 540, 1260, 2.0], [72.9, 540, 1260, 2.0], [74.7, 540, -700, 2.0]],
  mood: [[0, 3.18, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [3.18, 7.5, { eye: 'big', arms: 'up', emoteT: 'sparkles' }], [7.5, 11.2, { eye: 'up', arms: 'chin', emoteT: 'question' }],
    [11.2, 13.3, { eye: 'happy', arms: 'wave' }], [13.3, 38.6, { eye: 'open', arms: 'wave' }], [38.6, 42.6, { eye: 'happy', arms: 'up', emoteT: 'hearts' }], [42.6, 58.2, { eye: 'big', brow: 'raised', arms: 'shrug' }],
    [58.2, 68.0, { eye: 'open', brow: 'sad', mouthT: 'wavy', arms: 'shrug', emoteT: 'sweat' }], [68.0, 72.9, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [72.9, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  look: () => 'astro', flyOut: 73.2,
  draw(t) {
    let s = fondo(t) + iris(t, 42.6, 43.5, 67.5, 68.2, venus, 540, 700), L = '';
    // ---- Intro ----
    L += titulo(t, 3.18, 7.4, 'HOY VIAJAMOS A...', 260, 76);
    L += conBoil(t, G(540, 500, 1.1 * pop(t, 6.2, 7.5, .45, .3), planeta('venus', 120))) + titulo(t, 6.3, 7.5, '¡VENUS!', 700, 110, '#F2C14E', 2);
    // ---- La pregunta ----
    L += titulo(t, 7.56, 13.2, 'EN VENUS, UN DÍA', 360, 84) + titulo(t, 7.9, 13.2, 'DURA MÁS', 490, 110, '#F2C14E', 2) + titulo(t, 8.2, 13.2, 'QUE UN AÑO', 620, 110, '#F2C14E', -1);
    L += G(850, 820, pop(t, 11.24, 13.2, .2), burst('¡SÍ!', 60, '#7CC26A'), 8);
    // ---- ¿Qué es un día? ----
    if (t > 13.2 && t < 24.0) {
      L += titulo(t, 13.3, 23.9, '1 DÍA = 1 VUELTA', 300, 88) + titulo(t, 13.6, 23.9, 'SOBRE SÍ MISMO', 410, 80, '#F2C14E', 1);
      const pT = pop(t, 17.62, 23.9), pV = pop(t, 20.0, 23.9);
      L += conBoil(t, G(310, 820, pT, girando('tierra', 110, (t - 17.6) * 360)) + G(770, 820, pV, girando('venus', 140, (t - 20) * 18)));
      if (t < 17.62) L += conBoil(t, G(540, 820, pop(t, 13.4, 17.6), girando('venus', 150, (t - 13.3) * 60)));
      L += G(310, 1060, pT, `${hand('Tierra', 0, 0, 50, '#FBF4E6')}${big('24 HORAS', 0, 80, 64, '#9CC8E6', 9)}`);
      L += G(770, 1080, pV, `${hand('Venus', 0, 0, 50, '#FBF4E6')}${big(cntr(243 * lin(t, 20.3, 22.6)) + ' DÍAS', 0, 80, 64, '#F2C14E', 9)}`);
    }
    // ---- ¿Qué es un año? ----
    if (t > 24.0 && t < 32.4) {
      L += titulo(t, 24.12, 32.3, '1 AÑO = 1 VUELTA', 300, 88) + titulo(t, 24.4, 32.3, 'AL SOL', 410, 90, '#F2C14E', 1);
      const p = pop(t, 24.3, 32.3), a = (t - 24) * 1.4;
      L += G(540, 840, p, `<ellipse rx="340" ry="200" fill="none" stroke="#FBF4E6" stroke-width="5" stroke-dasharray="18 14" opacity=".7"/>${conBoil(t, planeta('sol', 80, t))}${conBoil(t, G(Math.cos(a) * 340, Math.sin(a) * 200, 1, planeta('venus', 50)))}`);
      L += G(540, 1180, pop(t, 27.4, 32.3), big(cntr(225 * lin(t, 28.8, 31.4)) + ' DÍAS', 0, 0, 92, '#F2C14E', 12));
      L += etiqueta(t, 27.5, 32.3, 'más cerca del Sol = vuelta más corta', 1280, 44);
    }
    // ---- O sea... ----
    if (t > 32.3 && t < 42.7) {
      const p = pop(t, 32.46, 42.6), kd = eo(lin(t, 33.2, 34.8)), ka = eo(lin(t, 34.4, 36.0));
      L += titulo(t, 32.46, 42.6, 'O SEA...', 320, 100);
      L += G(540, 640, p, `${hand('DÍA', -400, 18, 56, '#FBF4E6', 'start')}<rect x="-260" y="-30" width="${(560 * kd).toFixed(0)}" height="60" rx="30" fill="#E0A93A" stroke="${INK}" stroke-width="6"/>${big('243', 420, 22, 60, '#E0A93A', 8, 'end')}`);
      L += G(540, 780, p, `${hand('AÑO', -400, 18, 56, '#FBF4E6', 'start')}<rect x="-260" y="-30" width="${(519 * ka).toFixed(0)}" height="60" rx="30" fill="#5FA8A0" stroke="${INK}" stroke-width="6"/>${big('225', 420, 22, 60, '#5FA8A0', 8, 'end')}`);
      L += conBoil(t, G(540, 1060, pop(t, 38.62, 42.6) * 1.3, pastel())) + etiqueta(t, 38.8, 42.6, '¡cumpleaños antes de que acabe el día!', 1260, 46, '#F2C14E');
    }
    // ---- Gira al revés (en la superficie de Venus) ----
    if (t > 42.7 && t < 58.2) {
      L += titulo(t, 42.8, 58.1, '¡GIRA AL REVÉS!', 300, 100, '#FBF4E6');
      const pg = pop(t, 45.5, 49.2);
      L += G(300, 620, pg, `${conBoil(t, planeta('tierra', 80))}${flechaGiro(-1, '#9CC8E6')}${hand('Tierra', 0, 190, 46, '#FBF4E6')}`);
      L += G(780, 620, pg, `${conBoil(t, planeta('venus', 80))}${flechaGiro(1, '#D9645A')}${hand('Venus', 0, 190, 46, '#FBF4E6')}`);
      if (t > 49.2) { const k = lin(t, 49.6, 53.0), x = mix(140, 940, k), y = 1180 - Math.sin(k * Math.PI) * 520;
        L += conBoil(t, G(x, y, pop(t, 49.34, 58.1), planeta('sol', 55, t)));
        L += G(140, 1250, pop(t, 49.4, 58.1), big('OESTE', 0, 0, 54, '#FBF4E6', 8)) + G(940, 1250, pop(t, 49.6, 58.1), big('ESTE', 0, 0, 54, '#FBF4E6', 8));
        L += G(540, 560, pop(t, 53.56, 58.1), `${hand('de amanecer a amanecer:', 0, 0, 50, '#FBF4E6')}${big('≈ 117 DÍAS', 0, 100, 88, '#F2C14E', 11)}`); }
    }
    // ---- Advertencia: hace un calor infernal ----
    L += G(220, 760, pop(t, 61.9, 67.6) * .9, conBoil(t, termometro(1)), -6) + titulo(t, 58.3, 67.6, 'MEJOR NO VAYAS...', 320, 86);
    L += G(640, 620, pop(t, 62.0, 67.6), `${hand('nubes espesas y', 0, 0, 52, '#FBF4E6')}${big('MÁS CALIENTE', 0, 90, 74, '#D9645A', 10)}${big('QUE MERCURIO', 0, 180, 74, '#D9645A', 10)}${hand('≈ 465 °C', 0, 260, 52, '#F2C14E')}`);
    // ---- Cierre ----
    L += cierre(t, { t0: 68.18, l1: '¿QUÉ OTRO PLANETA', l2: 'VISITAMOS?', tCard: 71.32, cl1: '¿Marte? ¿Júpiter?', cl2: '¿Saturno?', tMiau: 72.98, fin: 74.8 });
    return s + L + gatoEp(t, this);
  },
};
window.portada = () => portadaBase(`<rect width="1080" height="1920" fill="#232848"/>` + fondo(2), 'MISIÓN: ESPACIO', '#5FA8A0', 'EN VENUS UN', 'DÍA DURA MÁS', 'QUE UN AÑO', { look: 'astro', eye: 'big', mouthT: 'o', brow: 'raised', arms: 'shrug', emoteT: 'exclaim' },
  conBoil(2, G(870, 1020, 1, planeta('venus', 110))) + conBoil(2, G(200, 1080, 1, planeta('sol', 60, 0))));
