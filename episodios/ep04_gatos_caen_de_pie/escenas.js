// Ep. 04 · Misión: animales — ¿Por qué los gatos caen de pie? (tiempos medidos en narracion.mp3)
function pizarra(t, a, b) { const p = Math.min(lin(t, a, a + .4), 1 - lin(t, b - .3, b)); return p > 0 ? `<rect x="50" y="380" width="980" height="1000" rx="50" fill="#232848" fill-opacity="${(.88 * p).toFixed(2)}" stroke="${INK}" stroke-width="8" stroke-opacity="${p.toFixed(2)}"/>` : ''; }
function nivelBurbuja(t) {
  const bx = Math.sin(t * 1.8) * 70;
  return `<rect x="-230" y="-60" width="460" height="120" rx="30" fill="#F2C14E" stroke="${INK}" stroke-width="8"/>
    <rect x="-150" y="-28" width="300" height="56" rx="28" fill="#CFEAF3" stroke="${INK}" stroke-width="6"/>
    <path d="M-30,-28 L-30,28 M30,-28 L30,28" stroke="${INK}" stroke-width="5"/><ellipse cx="${bx.toFixed(1)}" cy="0" rx="26" ry="18" fill="#FBF4E6" stroke="${INK}" stroke-width="4"/>`;
}
function ojo(t) { const m = Math.sin(t * 2) * 20; return `<ellipse rx="120" ry="70" fill="#FBF4E6" stroke="${INK}" stroke-width="8"/><circle cx="${m.toFixed(1)}" r="46" fill="#7CC26A" stroke="${INK}" stroke-width="5"/><ellipse cx="${m.toFixed(1)}" rx="14" ry="40" fill="${INK}"/><circle cx="${(m - 14).toFixed(1)}" cy="-18" r="9" fill="#FBF4E6"/>`; }
function flecha(dir, col = '#F2C14E') { const d = dir === 'up' ? -1 : 1; return `<path d="M0,${-50 * d} L0,${50 * d}" stroke="${col}" stroke-width="16" stroke-linecap="round"/><path d="M-34,${-14 * d} L0,${-54 * d} L34,${-14 * d}" stroke="${col}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }

window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.9, 540, 1180, 2.3], [8.6, 540, 1180, 2.3], [9.2, 540, 1290, 1.9], [17.9, 540, 1290, 1.9], [18.5, 190, 1610, .9], [64.2, 190, 1610, .9], [64.9, 540, 1330, 1.7], [73.8, 540, 1330, 1.7], [74.4, 540, 1260, 2.0], [78.0, 540, 1260, 2.0], [79.2, 540, -700, 2.0]],
  mood: [[0, 3.08, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [3.08, 8.6, { eye: 'big', arms: 'up', emoteT: 'sparkles' }], [8.6, 12.7, { eye: 'up', arms: 'chin', emoteT: 'question' }],
    [12.7, 18.3, { eye: 'open', brow: 'raised', arms: 'wave' }], [18.3, 40.8, { eye: 'open', arms: 'wave' }], [40.8, 48.9, { eye: 'big', arms: 'shrug' }], [48.9, 55.1, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }],
    [55.1, 64.4, { eye: 'open', arms: 'wave' }], [64.4, 74.1, { eye: 'open', brow: 'sad', arms: 'hips' }], [74.1, 77.5, { eye: 'happy', arms: 'wave', emoteT: 'sparkles' }], [77.5, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  look: () => 'explorer', flyOut: 78.0,
  draw(t) {
    let s = selva(t), L = '';
    // ---- Intro ----
    L += titulo(t, 3.08, 8.6, 'NUEVA MISIÓN:', 380, 96) + titulo(t, 4.76, 8.6, '¡ANIMALES!', 530, 120, '#F2C14E', 2);
    // ---- La pregunta, con un gato cayendo de ejemplo ----
    L += titulo(t, 9.06, 18.2, '¿POR QUÉ CAEN', 330, 100) + titulo(t, 9.3, 18.2, 'DE PIE?', 460, 130, '#F2C14E', 2);
    if (t > 9.4 && t < 12.7) { const ph = ((t - 9.4) % 1.6) / 1.6, y = mix(560, 880, eio(ph)), ang = mix(180, 0, eo(lin(ph, .1, .7)));
      L += conBoil(t, G(820, y, .75 * pop(t, 9.4, 12.6), gatoPerfil(t, ph < .7 ? 'girando' : 'parado'), ang)); }
    L += G(540, 640, pop(t, 12.8, 18.2), `${big('REFLEJO DE', 0, 0, 84, '#FBF4E6', 11)}${big('ENDEREZAMIENTO', 0, 100, 84, '#7CC26A', 11)}`, -1);
    for (let i = 0; i < 3; i++) L += G(330 + i * 210, 920, pop(t, 16.1 + i * .3, 18.2, .3), `<circle r="62" fill="#F2C14E" stroke="${INK}" stroke-width="7"/>${big(String(i + 1), 0, 30, 84, '#FBF4E6', 9)}`);
    // ---- Pizarra de los 3 pasos ----
    L += pizarra(t, 18.2, 64.3);
    L += pasoCard(t, 18.34, 28.3, 1, '¿DÓNDE ESTÁ EL SUELO?', '#5FA8A0') + pasoCard(t, 28.34, 48.9, 2, '¡EL GIRO!', '#E0A93A') + pasoCard(t, 48.94, 55.1, 3, 'EL ATERRIZAJE', '#B079C9');
    if (t > 20.5 && t < 28.3) {
      L += conBoil(t, G(540, 620, 1.35 * pop(t, 20.68, 28.2), nivelBurbuja(t)));
      L += etiqueta(t, 20.9, 28.2, 'oído interno = sensor de equilibrio', 800, 46, '#FBF4E6');
      L += conBoil(t, G(380, 1060, pop(t, 23.84, 28.2) * 1.15, ojo(t))) + G(720, 990, pop(t, 24.4, 28.2), flecha('up')) + G(720, 1130, pop(t, 24.6, 28.2), flecha('down'));
      L += G(860, 990, pop(t, 24.4, 28.2), hand('arriba', 0, 16, 44, '#F2C14E')) + G(860, 1130, pop(t, 24.6, 28.2), hand('abajo', 0, 16, 44, '#F2C14E'));
      L += etiqueta(t, 25.0, 28.2, '+ los ojos', 1260, 50, '#7CC26A');
    }
    if (t > 29.9 && t < 40.6) { // el gato gira primero adelante y luego atrás
      const a1 = eio(lin(t, 30.6, 33.8)), a2 = eio(lin(t, 35.0, 39.6)), ang = 180 - 90 * a1 - 90 * a2;
      L += conBoil(t, G(540, 800, 1.7 * pop(t, 30.0, 40.5), gatoPerfil(t, 'girando'), ang));
      L += etiqueta(t, 30.5, 34.6, '1) mitad de adelante', 1200, 58, '#F2C14E') + etiqueta(t, 34.9, 40.5, '2) mitad de atrás', 1200, 58, '#F2C14E');
    }
    if (t > 40.8 && t < 48.9) {
      L += titulo(t, 40.9, 48.8, '¿CÓMO SE TUERCE TANTO?', 520, 66, '#FBF4E6', 0);
      L += conBoil(t, G(330, 900, .9 * pop(t, 43.1, 48.8), columna(0), Math.sin(t * 3) * 14));
      L += G(720, 820, pop(t, 43.3, 48.8), `${hand('columna', 0, 0, 52, '#FBF4E6')}${big('SÚPER FLEXIBLE', 0, 70, 56, '#7CC26A', 9)}`);
      L += G(720, 1060, pop(t, 45.4, 48.8), `${hand('clavícula', 0, 0, 52, '#FBF4E6')}${big('NO FIJA', 0, 70, 60, '#F2C14E', 9)}`);
    }
    if (t > 49.4 && t < 55.1) { const k = eo(lin(t, 51.4, 53.6)), y = mix(560, 1000, k), sq = t > 53.6 ? 1 - .08 * Math.sin(lin(t, 53.6, 54.2) * Math.PI) : 1;
      L += `<path d="M150,1110 L930,1110" stroke="#7CC26A" stroke-width="14" stroke-linecap="round"/>` + conBoil(t, G(540, y, 1.5 * pop(t, 49.6, 55.0), `<g transform="scale(1,${sq.toFixed(3)})">${gatoPerfil(t, 'parado')}</g>`));
      L += G(800, 760, pop(t, 53.5, 55.0, .2), badge('si', 60)) + etiqueta(t, 51.5, 55.0, 'cuerpo relajado · 4 patas', 1250, 52, '#FBF4E6'); }
    // ---- ¿Desde cuándo? ----
    if (t > 55 && t < 64.3) {
      L += titulo(t, 55.16, 64.2, '¿DESDE CUÁNDO?', 520, 92);
      L += G(540, 760, pop(t, 57.54, 64.2), `<rect x="-400" y="-90" width="800" height="180" rx="36" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/>${big('3–4 SEMANAS', 0, -6, 70, '#5FA8A0', 9)}${hand('los gatitos empiezan', 0, 60, 44)}`, -1);
      L += G(540, 1020, pop(t, 60.92, 64.2), `<rect x="-400" y="-90" width="800" height="180" rx="36" fill="#FBF4E6" stroke="${INK}" stroke-width="7"/>${big('6–9 SEMANAS', 0, -6, 70, '#E0A93A', 9)}${hand('ya lo dominan', 0, 60, 44)}`, 1);
    }
    // ---- Advertencia ----
    L += aviso(t, 64.5, 74.0, 'No es infalible: un gato puede', 'lastimarse en una caída', '¡NUNCA LO PRUEBES!', 68.96);
    L += etiqueta(t, 71.56, 74.0, 'cuida ventanas y balcones', 940, 52, '#FBF4E6');
    // ---- Cierre ----
    L += cierre(t, { t0: 74.14, l1: '¿QUÉ OTRO ANIMAL', l2: 'INVESTIGO?', tCard: 75.7, cl1: '¿Perros? ¿Pulpos?', cl2: '¿Tiburones?', tMiau: 77.54, fin: 79.3 });
    return s + L + gatoEp(t, this);
  },
};
window.portada = () => portadaBase(selva(2), 'MISIÓN: ANIMALES', '#7CC26A', '¿POR QUÉ LOS', 'GATOS CAEN', 'DE PIE?', { look: 'explorer', eye: 'big', mouthT: 'open', arms: 'shrug', emoteT: 'exclaim' },
  conBoil(2, G(860, 1000, .6, gatoPerfil(0, 'girando'), 150)));
