// Ep. 08 · Dato rápido del Gato — Eres más alto en la mañana (tiempos medidos en narracion.mp3)
const espacio = t => `<rect width="1080" height="1920" fill="#232848"/>` + fondo(t);
window.EP = {
  stage: [[0, 540, 2350, 2.3], [0.8, 540, 1200, 2.2], [6.8, 540, 1200, 2.2], [7.5, 190, 1610, .9], [23.6, 190, 1610, .9], [24.3, 540, 1290, 1.9], [32.0, 540, 1290, 1.9], [33.6, 540, -700, 1.9]],
  mood: [[0, 2.08, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }], [2.08, 6.9, { eye: 'up', arms: 'chin', emoteT: 'question' }], [6.9, 11.3, { eye: 'open', arms: 'wave' }],
    [11.3, 18.4, { eye: 'half', arms: 'down', emoteT: '' }], [18.4, 21.6, { eye: 'closed', arms: 'down', emoteT: 'zzz' }], [21.6, 23.9, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }],
    [23.9, 31.8, { eye: 'big', arms: 'wave', emoteT: 'sparkles' }], [31.8, 99, { eye: 'happy', arms: 'up', emoteT: 'sparkles' }]],
  look: t => (t >= 24.0 ? 'astro' : 'pajamas'), poofs: [24.0], flyOut: 32.3,
  draw(t) {
    let s = dormitorio(t) + iris(t, 23.5, 24.4, 40, 41, espacio, 540, 900), L = '';
    L += G(540, 420, pop(t, 0.0, 2.2, .3), burst('¡DATO RÁPIDO!', 70, '#F2C14E'), -4);
    L += titulo(t, 2.08, 6.8, '¿MÁS ALTO EN', 340, 104) + titulo(t, 2.4, 6.8, 'LA MAÑANA?', 480, 116, '#F2C14E', 2);
    L += conBoil(t, G(900, 900, .5 * pop(t, 3.0, 6.8), regla(.55 + .1 * Math.sin(t * 2))));
    // ---- La columna y sus cojincitos ----
    if (t > 6.8 && t < 23.7) {
      let comp = 0; if (t > 11.6) comp = eo(lin(t, 11.8, 15.3)); if (t > 18.5) comp = 1 - eio(lin(t, 18.8, 21.3));
      const pan = Math.min(lin(t, 7.0, 7.4), 1 - lin(t, 23.3, 23.6));
      L += `<rect x="610" y="700" width="440" height="640" rx="40" fill="#232848" fill-opacity="${(.9 * pan).toFixed(2)}" stroke="${INK}" stroke-width="7" stroke-opacity="${pan.toFixed(2)}"/>`;
      L += conBoil(t, G(330, 880, 1.15 * pop(t, 6.9, 23.6), columna(comp)));
      L += G(830, 1000, pop(t, 7.6, 11.3), `${hand('cojincitos', 0, 0, 50, '#9CC8E6')}${hand('llenos de agua', 0, 60, 50, '#9CC8E6')}<path d="M-200,-20 L-330,-60" stroke="#9CC8E6" stroke-width="10" stroke-linecap="round"/>`);
      L += conBoil(t, G(830, 800, pop(t, 11.36, 18.3), planeta('sol', 60, t))) + G(830, 940, pop(t, 11.4, 18.3), big('DE DÍA', 0, 0, 70, '#F2C14E', 10));
      L += G(830, 1030, pop(t, 12.4, 18.3), hand('el peso los aplasta', 0, 0, 38, '#FBF4E6')) + G(830, 1180, pop(t, 15.66, 18.3), big('≈ –1 CM', 0, 0, 84, '#D9645A', 12));
      L += conBoil(t, G(830, 800, pop(t, 18.46, 23.6), planeta('luna', 60))) + G(830, 940, pop(t, 18.5, 23.6), big('DE NOCHE', 0, 0, 70, '#9CC8E6', 10));
      L += G(830, 1030, pop(t, 19.3, 23.6), hand('se vuelven a llenar', 0, 0, 38, '#FBF4E6'));
      L += G(830, 1160, pop(t, 21.62, 23.6), `${big('¡DESPIERTAS', 0, 0, 52, '#7CC26A', 8)}${big('MÁS ALTO!', 0, 70, 52, '#7CC26A', 9)}`);
    }
    // ---- En el espacio ----
    L += titulo(t, 23.9, 31.6, 'EN EL ESPACIO...', 340, 96) + titulo(t, 27.44, 31.6, 'SIN GRAVEDAD', 480, 90, '#9CC8E6', 1);
    L += G(540, 700, pop(t, 28.3, 31.7), big('¡HASTA +3 %!', 0, 0, 120, '#F2C14E', 14), -2);
    L += G(540, 760, pop(t, 31.86, 33.6, .25), burst('¡MIAU Y FUERA!', 72, '#E9914F'), -4);
    return s + L + gatoEp(t, this);
  },
};
window.portada = () => portadaBase(dormitorio(2), 'DATO RÁPIDO DEL GATO', '#E0A93A', '¿ERES MÁS', 'ALTO EN LA', 'MAÑANA?', { look: 'pajamas', eye: 'big', mouthT: 'o', brow: 'raised', arms: 'shrug', emoteT: 'exclaim' },
  conBoil(2, G(930, 1000, .4, regla(.7))));
