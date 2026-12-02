// Ep. 07 · ¿Verdad o mentira? Edición animales (tiempos medidos en narracion.mp3)
function palanca(k) { return `<rect x="-14" y="-10" width="28" height="140" rx="10" fill="#B9B4C8" stroke="${INK}" stroke-width="6"/><g transform="rotate(${(-25 + 50 * k).toFixed(1)} 0 0)"><path d="M0,0 L0,-120" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><circle cy="-126" r="24" fill="#D9645A" stroke="${INK}" stroke-width="6"/></g>`; }
function bolita(r = 12) { return `<circle r="${r}" fill="#C66A33" stroke="${INK}" stroke-width="4"/>`; }
function lineasVel(t) { let s = ''; for (let i = 0; i < 5; i++) { const x = -260 - ((t * 900 + i * 90) % 300); s += `<path d="M${x},${-80 + i * 40} l-120,0" stroke="#FBF4E6" stroke-width="8" stroke-linecap="round" opacity=".7"/>`; } return s; }
function gota(col) { return `<path d="M0,-90 Q70,10 0,70 Q-70,10 0,-90Z" fill="${col}" stroke="${INK}" stroke-width="7"/><path d="M-22,0 Q-24,-26 -8,-46" stroke="#FBF4E6" stroke-width="8" fill="none" stroke-linecap="round"/>`; }
function elemento(sim, nombre, col) { return `<rect x="-90" y="-90" width="180" height="180" rx="24" fill="${col}" stroke="${INK}" stroke-width="7"/>${big(sim, 0, 22, 80, '#FBF4E6', 9)}${hand(nombre, 0, 70, 34, '#FBF4E6')}`; }

window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [7.8, 540, 1180, 2.3], [8.4, 540, 1270, 1.9], [17.6, 540, 1270, 1.9], [18.4, 190, 1610, .9], [29.4, 190, 1610, .9], [30.0, 540, 1270, 1.9], [39.6, 540, 1270, 1.9],
    [40.4, 190, 1610, .9], [53.4, 190, 1610, .9], [54.0, 540, 1270, 1.9], [61.8, 540, 1270, 1.9], [62.6, 190, 1610, .9], [76.0, 190, 1610, .9], [76.6, 540, 1260, 2.0], [83.0, 540, 1260, 2.0], [84.5, 540, -700, 2.0]],
  mood: [[0, 3.14, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [3.14, 8.2, { eye: 'big', arms: 'up', emoteT: 'sparkles' }],
    [8.2, 13.8, { eye: 'up', arms: 'chin', emoteT: 'question' }], [13.8, 16.94, { eye: 'open', brow: 'raised', arms: 'shrug' }], [16.94, 18.3, { eye: 'half', arms: 'hips', emoteT: 'cross' }], [18.3, 29.7, { eye: 'open', arms: 'wave' }],
    [29.7, 36.1, { eye: 'up', arms: 'chin', emoteT: 'question' }], [36.1, 38.86, { eye: 'open', brow: 'raised', arms: 'shrug' }], [38.86, 40.4, { eye: 'happy', mouthT: 'open', arms: 'hips', emoteT: 'cross' }], [40.4, 53.8, { eye: 'open', arms: 'wave' }],
    [53.8, 58.3, { eye: 'up', arms: 'chin', emoteT: 'question' }], [58.3, 61.18, { eye: 'open', brow: 'raised', arms: 'shrug' }], [61.18, 62.6, { eye: 'happy', arms: 'up', emoteT: 'check' }], [62.6, 76.5, { eye: 'big', arms: 'wave' }],
    [76.5, 82.7, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [82.7, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  look: () => 'explorer', flyOut: 83.1,
  draw(t) {
    const [sx, sy] = sacudida(t, [16.94, 38.86, 61.18]);
    let s = selva(t) + iris(t, 7.9, 8.7, 29.0, 29.7, oceano, 540, 800) + iris(t, 53.3, 54.1, 75.8, 76.5, oceano, 540, 800), L = '';
    // ---- Intro ----
    L += titulo(t, 3.14, 8.1, '¿VERDAD', 330, 132) + titulo(t, 4.22, 8.1, 'O MENTIRA?', 470, 124, '#F2C14E', 2) + etiquetaSerie(t, 5.94, 8.1, 'EDICIÓN ANIMALES', '#7CC26A', 610);
    // ---- Mito 1: peces dorados ----
    L += tarjetaMito(t, 8.18, 18.3, 29.6, 1, 'Los peces dorados tienen', 'memoria de 3 segundos');
    if (t > 9.6 && t < 16.9) L += conBoil(t, G(540 + Math.sin(t * .9) * 150, 820, pop(t, 9.76, 16.9) * 1.5, `<g transform="scale(${Math.cos(t * .9) > 0 ? 1 : -1},1)">${pez('#F2C14E', t)}</g>`));
    L += botonesVoM(t, 13.8, 16.94) + sello(t, 16.94, 18.3, '¡MENTIRA!', '#D9645A');
    if (t > 18.2 && t < 29.6) {
      L += G(540, 470, pop(t, 18.32, 29.5), big('+60 AÑOS DE EXPERIMENTOS', 0, 0, 58, '#FBF4E6', 9));
      const ph = ((t - 21.8) % 2.6) / 2.6, push = t > 21.8 ? Math.sin(lin(ph, .25, .5) * Math.PI) : 0;
      L += conBoil(t, G(870, 880, pop(t, 21.82, 29.5) * 1.3, palanca(push)) + G(mix(380, 620, push), 820, pop(t, 18.5, 29.5) * 1.6, pez('#F2C14E', t)));
      if (t > 21.8) { const pk = lin(ph, .5, 1); L += G(820 - pk * 80, 620 + pk * 280, pop(t, 21.9, 29.5) * (pk > 0 && pk < 1 ? 1 : 0), bolita(14)); }
      L += etiqueta(t, 21.9, 26.3, 'empuja la palanca → comida', 1150, 50);
      L += G(540, 1150, pop(t, 26.76, 29.5), `${big('¡LO RECUERDAN', 0, 0, 70, '#F2C14E', 10)}${big('DURANTE MESES!', 0, 90, 70, '#F2C14E', 10)}`);
    }
    // ---- Mito 2: avestruces ----
    L += tarjetaMito(t, 29.78, 40.4, 53.2, 2, 'El avestruz esconde la', 'cabeza en la tierra');
    if (t > 31.3 && t < 38.9) L += conBoil(t, G(540, 860, pop(t, 31.4, 38.8) * 1.2, avestruz(t, false)));
    L += botonesVoM(t, 36.1, 38.86) + sello(t, 38.86, 40.3, '¡MENTIRA!', '#D9645A');
    if (t > 40.3 && t < 47.4) { L += conBoil(t, G(500, 840, pop(t, 40.4, 47.3) * 1.3, avestruz(t, true))) + G(800, 1060, pop(t, 42.4, 47.3), `<ellipse rx="70" ry="22" fill="#C9B27C" stroke="${INK}" stroke-width="5"/>${[-30, 0, 30].map(x => `<ellipse cx="${x}" cy="-14" rx="16" ry="20" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/>`).join('')}`);
      L += etiqueta(t, 40.5, 47.3, 'baja la cabeza para cavar su nido', 1150, 48) + etiqueta(t, 43.6, 47.3, '...y de lejos parece enterrada', 1230, 44, '#F2C14E'); }
    if (t > 47.3 && t < 50.2) L += conBoil(t, G(540, 960, pop(t, 47.46, 50.1) * 1.05, `<g transform="scale(1.1,.6)">${avestruz(t, true)}</g>`)) + titulo(t, 47.5, 50.1, 'SE APLASTA...', 520, 90);
    if (t > 50.1 && t < 53.3) { const x = mix(200, 820, lin(t, 50.2, 53.2)), b = Math.abs(Math.sin(t * 14)) * 20;
      L += G(x, 860 - b, pop(t, 50.18, 53.2), conBoil(t, `${lineasVel(t)}${avestruz(t, false)}`)) + titulo(t, 50.3, 53.2, '...O CORRE', 480, 96) + G(540, 1200, pop(t, 51.0, 53.2), big('≈ 70 KM/H', 0, 0, 100, '#F2C14E', 12)); }
    // ---- Mito 3: pulpos ----
    L += tarjetaMito(t, 53.94, 62.5, 76.0, 3, 'Los pulpos tienen', 'tres corazones');
    if (t > 55 && t < 61.2) L += conBoil(t, G(540, 820, pop(t, 55.0, 61.1) * .95, pulpo(t, false)));
    L += botonesVoM(t, 58.32, 61.18) + sello(t, 61.18, 62.5, '¡VERDAD!', '#6DB37A');
    if (t > 62.4 && t < 76.1) {
      const pp = pop(t, 62.4, 76.0);
      L += conBoil(t, G(t < 68.9 ? 540 : 380, 820, pp * (t < 68.9 ? 1.35 : 1.0), pulpo(t, true)));
      L += G(540, 470, pop(t, 62.6, 68.8), `${big('1 PRINCIPAL', 0, 0, 66, '#D9645A', 9)}${hand('+ 2 para las branquias', 0, 70, 50, '#FBF4E6')}`);
      L += conBoil(t, G(800, 760, pop(t, 68.98, 76.0) * 1.1, gota('#4F8FD6'))) + G(540, 470, pop(t, 69.2, 76.0), big('¡SANGRE AZUL!', 0, 0, 96, '#9CC8E6', 12));
      L += G(380, 1180, pop(t, 72.6, 76.0), elemento('Cu', 'cobre', '#C66A33')) + G(700, 1180, pop(t, 73.0, 76.0), `${elemento('Fe', 'hierro', '#8F96A8')}<path d="M-100,-100 L100,100" stroke="#D9645A" stroke-width="16" stroke-linecap="round"/>`);
    }
    // ---- Cierre ----
    L += cierre(t, { t0: 76.6, l1: '¿CUÁNTAS', l2: 'ACERTASTE?', tCard: 77.98, cl1: '¿Qué animal quieres', cl2: 'para la próxima misión?', tMiau: 82.8, fin: 84.6 });
    return s + `<g transform="translate(${sx.toFixed(1)},${sy.toFixed(1)})">${L}${gatoEp(t, this)}</g>`;
  },
};
window.portada = () => portadaBase(oceano(2), 'EDICIÓN ANIMALES', '#7CC26A', '¿VERDAD', 'O MENTIRA?', '¿3 CORAZONES?', { look: 'explorer', eye: 'up', mouthT: 'flat', arms: 'chin', emoteT: 'dots' },
  conBoil(2, G(860, 1040, .45, pulpo(1, true))) + conBoil(2, G(200, 1060, .8, pez('#F2C14E', 1))));
