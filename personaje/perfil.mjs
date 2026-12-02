import { readFileSync } from 'node:fs';
import { cat, defs, sparkle } from './gato.mjs';
import { puppeteer, launchOpts } from '../lib/chrome.mjs';
const S = 1080, INK = '#2B2530';
let r = 9; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
function fondo() {
  let s = `<radialGradient id="halo" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#3F4C8A"/><stop offset=".6" stop-color="#2A3060"/><stop offset="1" stop-color="#1E2242"/></radialGradient>
  <rect width="${S}" height="${S}" fill="url(#halo)"/>`;
  for (let i = 0; i < 60; i++) s += `<circle cx="${(rnd() * S).toFixed(0)}" cy="${(rnd() * S).toFixed(0)}" r="${(1 + rnd() * 2.6).toFixed(1)}" fill="#FBF4E6" opacity="${(.4 + rnd() * .5).toFixed(2)}"/>`;
  for (const [x, y, k] of [[200, 300, 16], [880, 760, 13], [250, 820, 10]]) s += sparkle(x, y, k, '#FBF4E6');
  s += `<g filter="url(#wob2)"><circle cx="170" cy="620" r="62" fill="#C96F6A" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="170" cy="620" rx="105" ry="20" fill="none" stroke="${INK}" stroke-width="9" transform="rotate(-16 170 620)"/>
  <ellipse cx="170" cy="620" rx="105" ry="20" fill="none" stroke="#F2C14E" stroke-width="4.5" transform="rotate(-16 170 620)"/></g>`;
  s += `<circle cx="540" cy="500" r="330" fill="url(#glow)" opacity=".22"/>`;
  return s;
}
const variantes = {
  perfil_gato_espacial_A_saludando: { eye: 'open', mouthT: 'open', arms: 'wave', emoteT: 'sparkles' },
  perfil_gato_espacial_B_mision_medica: { eye: 'open', mouthT: 'w', arms: 'hips', emoteT: 'sparkles', steth: true },
};
const b = await puppeteer.launch(launchOpts());
const p = await b.newPage(); await p.setViewport({ width: S, height: S });
for (const [n, o] of Object.entries(variantes)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}">${defs()}${fondo()}<g transform="translate(555,690) scale(2.85)">${cat({ look: 'astro', filter: 'wob1', ...o })}</g></svg>`;
  await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await p.screenshot({ path: `out/${n}.png` }); console.log('ok', n);
}
await b.close();
