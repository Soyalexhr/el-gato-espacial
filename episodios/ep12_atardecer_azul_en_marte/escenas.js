// Ep. 12 · Misión: espacio — Cielo azul y atardecer azul en Marte (tiempos medidos en narracion.mp3)
const ARCO = ['#D9645A', '#E9914F', '#F2C14E', '#7CC26A', '#4F8FD6', '#7A5AC9'];
function prisma(t) {
  let s = `<path d="M-300,0 L-70,0" stroke="#FBF4E6" stroke-width="16" stroke-linecap="round"/>`;
  ARCO.forEach((c, i) => { s += `<path d="M40,0 L300,${-90 + i * 36}" stroke="${c}" stroke-width="14" stroke-linecap="round" opacity="${(.8 + .2 * Math.sin(t * 4 + i)).toFixed(2)}"/>`; });
  return s + `<path d="M0,-130 L110,90 L-110,90Z" fill="#CFEAF3" fill-opacity=".55" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
}
function dispersa(t) { // la luz azul rebota en moléculas del aire
  let s = ''; const r = rnd(3);
  for (let i = 0; i < 9; i++) { const x = -300 + r() * 600, y = -200 + r() * 400, a = t * 2 + i;
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="14" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/>`;
    for (let k = 0; k < 3; k++) { const b = a + k * 2.1, p = (t * 1.5 + k / 3 + i * .1) % 1; s += `<path d="M${x + Math.cos(b) * 20},${y + Math.sin(b) * 20} L${x + Math.cos(b) * (30 + p * 70)},${y + Math.sin(b) * (30 + p * 70)}" stroke="#4F8FD6" stroke-width="7" stroke-linecap="round" opacity="${(1 - p).toFixed(2)}"/>`; } }
  return s;
}
function caminos(t, k) { // camino corto (mediodía) vs largo (atardecer) a través del aire
  return `<path d="M-420,160 Q0,-140 420,160" stroke="#9CC8E6" stroke-width="80" fill="none" opacity=".35"/>
  <circle cx="0" cy="240" r="16" fill="#E9914F" stroke="${INK}" stroke-width="4"/>${hand('tú', 0, 300, 40, '#FBF4E6')}
  ${k < .5 ? `<path d="M0,-260 L0,220" stroke="#FBF4E6" stroke-width="10" stroke-dasharray="20 12"/>${hand('mediodía: camino corto', 0, -290, 40, '#FBF4E6')}` :
    `<path d="M-470,40 Q-200,150 -10,236" stroke="url(#atar)" stroke-width="12" fill="none"/>${hand('atardecer: camino largo', -60, -40, 40, '#FBF4E6')}`}`;
}
function polvo(t) { let s = ''; const r = rnd(9); for (let i = 0; i < 40; i++) { const x = (r() * 1080 + t * 20 * (1 + r())) % 1080, y = r() * 1300; s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2 + r() * 4).toFixed(1)}" fill="#C46A3D" opacity=".55"/>`; } return s; }
function rover(t) {
  const fl = (t % 1.5) < .15 ? 1 : 0;
  return `${[-110, 0, 110].map(x => `<circle cx="${x}" cy="70" r="40" fill="#5E6475" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="70" r="14" fill="#B9B4C8"/>`).join('')}
  <rect x="-160" y="-30" width="320" height="80" rx="14" fill="#E6E1EF" stroke="${INK}" stroke-width="6"/><path d="M80,-30 L80,-170" stroke="${INK}" stroke-width="12"/>
  <rect x="50" y="-220" width="90" height="56" rx="10" fill="#B9B4C8" stroke="${INK}" stroke-width="6"/><circle cx="118" cy="-192" r="14" fill="#2E3250"/>
  ${fl ? `<circle cx="150" cy="-192" r="60" fill="url(#glow)"/>` : ''}<rect x="-130" y="-60" width="140" height="30" fill="#4F8FD6" stroke="${INK}" stroke-width="4"/>`;
}
const capaTierra = t => cieloTierra(t, lin(t, 26.4, 28.2));
const capaMarte = t => marte(t, lin(t, 59.0, 60.6)) + polvo(t);

window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [6.6, 540, 1180, 2.3], [7.2, 540, 1290, 1.9], [11.4, 540, 1290, 1.9], [12.1, 190, 1610, .9], [65.8, 190, 1610, .9], [66.4, 540, 1260, 2.0], [69.3, 540, 1260, 2.0], [70.8, 540, -700, 2.0]],
  mood: [[0, 3.5, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [3.5, 6.8, { eye: 'big', arms: 'up', emoteT: 'sparkles' }], [6.8, 11.8, { eye: 'up', arms: 'chin', emoteT: 'question' }],
    [11.8, 39.9, { eye: 'open', arms: 'wave' }], [39.9, 46.0, { eye: 'big', arms: 'shrug', emoteT: 'exclaim' }], [46.0, 57.9, { eye: 'open', arms: 'wave' }], [57.9, 66.2, { eye: 'star', mouthT: 'open', arms: 'up' }],
    [66.2, 69.2, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [69.2, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  look: t => (t >= 11.9 && t < 40.0 ? 'scientist' : 'astro'), poofs: [11.9, 40.0], flyOut: 69.5,
  draw(t) {
    let s = fondo(t) + `<defs><linearGradient id="atar" x1="0" x2="1"><stop offset="0" stop-color="#4F8FD6"/><stop offset=".45" stop-color="#9CC8E6" stop-opacity=".3"/><stop offset=".7" stop-color="#E9914F"/><stop offset="1" stop-color="#D9645A"/></linearGradient></defs>`
      + iris(t, 11.6, 12.4, 39.6, 40.3, capaTierra) + iris(t, 40.0, 40.8, 65.6, 66.3, capaMarte), L = '';
    // ---- Intro y pregunta ----
    L += etiquetaSerie(t, 3.52, 6.7, 'MISIÓN DOBLE', '#E0A93A', 380) + titulo(t, 4.72, 6.7, '¡TIERRA Y MARTE!', 520, 96, '#F2C14E', 2);
    L += conBoil(t, G(230, 760, pop(t, 4.9, 6.7) * .8, planeta('tierra', 90)) + G(850, 760, pop(t, 5.1, 6.7) * .8, planeta('marte', 90)));
    L += titulo(t, 6.8, 11.8, '¿POR QUÉ EL CIELO', 330, 86) + titulo(t, 7.0, 11.8, 'ES AZUL...', 450, 100, '#4F8FD6', 1) + titulo(t, 8.2, 11.8, '...Y EN MARTE EL', 580, 76, '#FBF4E6', -1) + titulo(t, 8.5, 11.8, 'ATARDECER TAMBIÉN?', 690, 76, '#9CC8E6', 1);
    for (const [a, b] of [[12.0, 39.6], [41.0, 57.8]]) { const p = Math.min(lin(t, a, a + .4), 1 - lin(t, b - .3, b));
      if (p > 0) L += `<rect x="60" y="430" width="960" height="960" rx="50" fill="#232848" fill-opacity="${(.82 * p).toFixed(2)}" stroke="${INK}" stroke-width="7" stroke-opacity="${p.toFixed(2)}"/>`; }
    // ---- La Tierra ----
    if (t > 11.8 && t < 26.3) {
      L += titulo(t, 11.88, 16.1, 'LA LUZ DEL SOL', 330, 90, '#FBF4E6') + conBoil(t, G(540, 760, pop(t, 12.4, 16.1) * 1.2, prisma(t))) + etiqueta(t, 14.26, 16.1, 'trae todos los colores', 1050, 54, '#F2C14E');
      L += titulo(t, 16.24, 22.4, 'EL AIRE DESVÍA EL AZUL', 330, 70, '#FBF4E6', 0) + conBoil(t, G(540, 760, pop(t, 16.4, 22.4) * 1.2, dispersa(t))) + etiqueta(t, 17.0, 22.4, 'moléculas del aire', 1120, 50, '#FBF4E6');
      L += G(540, 640, pop(t, 22.64, 26.2), `${big('¡MIRES A DONDE', 0, 0, 80, '#FBF4E6', 11)}${big('MIRES, AZUL!', 0, 100, 96, '#4F8FD6', 12)}`, -2);
    }
    if (t > 26.2 && t < 39.8) {
      L += titulo(t, 26.3, 39.7, 'AL ATARDECER...', 330, 96);
      L += G(540, 760, pop(t, 26.5, 39.7), caminos(t, lin(t, 29.2, 29.4)));
      L += G(540, 1080, pop(t, 32.7, 39.7), `${big('EL AZUL SE QUEDA', 0, 0, 70, '#9CC8E6', 10)}${hand('en el camino...', 0, 70, 50, '#FBF4E6')}`);
      L += G(540, 1300, pop(t, 35.82, 39.7), big('NARANJAS Y ROJOS', 0, 0, 74, '#E9914F', 10));
    }
    // ---- Marte ----
    if (t > 39.9 && t < 57.9) {
      L += titulo(t, 40.1, 45.9, '¡VÁMONOS A MARTE!', 330, 86) + G(540, 470, pop(t, 41.2, 45.9), `${hand('aire muy delgado, pero lleno de', 0, 0, 46, '#FBF4E6')}${big('POLVO FINÍSIMO', 0, 80, 74, '#C46A3D', 10)}`);
      L += titulo(t, 46.0, 57.8, '¡CASI AL REVÉS!', 330, 100, '#F2C14E');
      L += conBoil(t, G(540, 960, pop(t, 50.4, 57.8), `<circle r="300" fill="#E6B583" stroke="${INK}" stroke-width="7"/><circle r="200" fill="#8FB4D9" opacity=".75"/><circle r="120" fill="#B7D3EC" opacity=".85"/>${planeta('sol', 50, t)}${polvo(t).replace(/cx="(\d+)"/g, (m, x) => `cx="${(x % 520) - 260}"`).replace(/cy="(\d+)"/g, (m, y) => `cy="${(y % 520) - 260}"`)}`));
      L += G(540, 560, pop(t, 49.92, 57.8), `<rect x="-420" y="-110" width="840" height="220" rx="36" fill="#232848" fill-opacity=".8" stroke="${INK}" stroke-width="6"/>${big('AZUL: CERCA DEL SOL', 0, -20, 58, '#9CC8E6', 8)}${hand('amarillo y naranja: el resto del cielo', 0, 60, 40, '#F2C14E')}`);
    }
    if (t > 57.8 && t < 66.0) {
      L += G(540, 380, pop(t, 57.94, 59.0), big('DE DÍA: CARAMELO', 0, 0, 76, '#F2C14E', 10)) + G(540, 380, pop(t, 59.0, 61.9), big('¡ATARDECER AZUL!', 0, 0, 90, '#9CC8E6', 12), -2);
      L += conBoil(t, G(560, 860, pop(t, 61.96, 65.9) * 1.1, rover(t))) + G(540, 380, pop(t, 62.0, 65.9), `${big('CURIOSITY · NASA', 0, 0, 72, '#FBF4E6', 10)}${big('2015', 0, 100, 96, '#F2C14E', 12)}`);
    }
    // ---- Cierre ----
    L += cierre(t, { t0: 66.24, l1: '¿QUÉ OTRA MISIÓN', l2: 'QUIERES VER?', tCard: 67.64, cl1: '¿Auroras?', cl2: '¿Arcoíris?', tMiau: 69.22, fin: 71 });
    return s + L + gatoEp(t, this);
  },
};
window.portada = () => portadaBase(marte(2, 1), 'MISIÓN: ESPACIO', '#5FA8A0', 'EN MARTE', 'EL ATARDECER', 'ES AZUL', { look: 'astro', eye: 'star', mouthT: 'open', arms: 'up', emoteT: '' });
