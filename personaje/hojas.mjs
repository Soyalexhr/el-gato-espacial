import { writeFileSync } from 'node:fs';
import { cat, defs, paper, overlay, label, sparkle, PAL } from './gato.mjs';
import { puppeteer, launchOpts } from '../lib/chrome.mjs';

const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs()}${body}</svg>`;
const place = (x, y, s, inner) => `<g transform="translate(${x},${y}) scale(${s})">${inner}</g>`;

// 1) Tres propuestas de diseño
const W = 1920, H = 1080;
let b = paper(W, H);
b += label(W / 2, 92, 'EL GATO ESPACIAL · PROPUESTAS DE PERSONAJE', 46, '#3B3240');
const concepts = [
  ['astro', 'A · ASTRONAUTA', 'casco de burbuja + parche de latido', 'wob1', { eye: 'open', arms: 'wave', emoteT: 'sparkles' }],
  ['doctor', 'B · DOCTOR GALÁCTICO', 'espejo frontal + estetoscopio', 'wob2', { eye: 'open', arms: 'hips', mouthT: 'w' }],
  ['cosmic', 'C · GATO CÓSMICO', 'pelaje de estrellas + collar planetario', 'wob3', { eye: 'open', arms: 'down', mouthT: 'w' }],
];
concepts.forEach(([look, t, sub, f, o], i) => {
  const x = 330 + i * 630;
  b += place(x, 600, 1.6, cat({ look, filter: f, ...o }));
  b += label(x, 900, t, 38, '#3B3240') + label(x, 948, sub, 26, '#6A5E66');
});
b += overlay(W, H);
const sheet1 = svg(W, H, b);

// 2) Emociones del concepto A
const emo = [
  ['NEUTRAL', {}],
  ['FELIZ', { eye: 'happy', mouthT: 'open', arms: 'up', emoteT: 'sparkles' }],
  ['PENSANDO', { eye: 'up', mouthT: 'flat', arms: 'chin', emoteT: 'dots', tilt: -4 }],
  ['¡IDEA!', { eye: 'big', mouthT: 'open', arms: 'wave', emoteT: 'idea' }],
  ['SORPRENDIDO', { eye: 'big', mouthT: 'o', brow: 'raised', arms: 'shrug', emoteT: 'exclaim' }],
  ['CONFUNDIDO', { eye: 'open', mouthT: 'wavy', brow: 'skeptic', emoteT: 'question', tilt: 6 }],
  ['¡VERDAD!', { eye: 'happy', mouthT: 'open', arms: 'wave', emoteT: 'check' }],
  ['¡MENTIRA!', { eye: 'half', mouthT: 'smirk', arms: 'hips', emoteT: 'cross' }],
  ['A MEDIAS', { eye: 'open', mouthT: 'smirk', brow: 'skeptic', arms: 'shrug', emoteT: 'half', tilt: -5 }],
  ['NERVIOSO', { eye: 'open', mouthT: 'wavy', brow: 'sad', emoteT: 'sweat' }],
];
b = paper(W, H);
b += label(W / 2, 70, 'PROPUESTA A · HOJA DE EMOCIONES', 40, '#3B3240');
emo.forEach(([t, o], i) => {
  const c = i % 5, r = Math.floor(i / 5);
  const x = 192 + c * 384, y = 370 + r * 470;
  b += place(x, y, 0.92, cat({ look: 'astro', filter: ['wob1', 'wob2', 'wob3', 'wob4'][i % 4], ...o }));
  b += label(x, y + 160, t, 30);
});
b += `<line x1="60" y1="${370 + 116 * .92}" x2="${W - 60}" y2="${370 + 116 * .92}" stroke="#4A4048" stroke-width="2" opacity=".35"/>`;
b += `<line x1="60" y1="${840 + 116 * .92}" x2="${W - 60}" y2="${840 + 116 * .92}" stroke="#4A4048" stroke-width="2" opacity=".35"/>`;
b += overlay(W, H);
const sheet2 = svg(W, H, b);

// 3) Prueba en formato TikTok (1080x1920)
const TW = 1080, TH = 1920;
let t = `<rect width="${TW}" height="${TH}" fill="${PAL.night}"/>
<rect width="${TW}" height="${TH}" filter="url(#blot)" opacity=".18" style="mix-blend-mode:screen"/>`;
// estrellas deterministas
let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < 70; i++) { const x = rnd() * TW, y = rnd() * TH, r = 1 + rnd() * 2.5; t += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${PAL.cream}" opacity="${(.35 + rnd() * .6).toFixed(2)}"/>`; }
for (const [x, y, r] of [[140, 520, 14], [930, 380, 10], [880, 1500, 16], [170, 1380, 9]]) t += sparkle(x, y, r, PAL.cream);
// planeta
t += `<g filter="url(#wob2)"><circle cx="880" cy="1700" r="190" fill="#C96F6A" stroke="${PAL.ink}" stroke-width="5"/>
<path d="M720,1640 Q880,1600 1060,1660" stroke="#B05B5A" stroke-width="26" fill="none" opacity=".6"/>
<ellipse cx="880" cy="1700" rx="300" ry="54" fill="none" stroke="${PAL.ink}" stroke-width="12" transform="rotate(-14 880 1700)"/>
<ellipse cx="880" cy="1700" rx="300" ry="54" fill="none" stroke="${PAL.gold}" stroke-width="6" transform="rotate(-14 880 1700)"/></g>`;
t += `<circle cx="540" cy="1020" r="420" fill="url(#glow)" opacity=".18"/>`;
t += place(540, 1060, 2.35, cat({ look: 'astro', eye: 'up', mouthT: 'flat', arms: 'chin', emoteT: 'question', tilt: -3, filter: 'wob1' }));
const title = (y, txt, size, fill) => `<text x="540" y="${y}" text-anchor="middle" font-family="Archivo Black" font-size="${size}" fill="${fill}" stroke="${PAL.ink}" stroke-width="14" paint-order="stroke" stroke-linejoin="round">${txt}</text>`;
t += title(330, '¿VERDAD', 132, PAL.cream) + title(470, 'O MENTIRA?', 132, PAL.gold);
t += `<g transform="translate(540,1560)"><rect x="-430" y="-80" width="860" height="160" rx="36" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="6" transform="rotate(-1.5)"/>
${label(0, -12, 'MITO #1', 40, '#C66A33')}${label(0, 46, 'Solo usamos el 10% del cerebro', 46, '#2B2530')}</g>`;
t += `<rect width="${TW}" height="${TH}" filter="url(#grain)" opacity=".08" style="mix-blend-mode:screen"/>`;
const tiktok = svg(TW, TH, t);

const out = '/home/claude/gato-espacial/out';
const files = [['01_propuestas_gato_espacial', sheet1, W, H], ['02_emociones_propuesta_A', sheet2, W, H], ['03_prueba_tiktok_verdad_o_mentira', tiktok, TW, TH]];
const browser = await puppeteer.launch(launchOpts());
const page = await browser.newPage();
for (const [name, content, w, h] of files) {
  writeFileSync(`${out}/${name}.svg`, content);
  await page.setViewport({ width: w, height: h });
  await page.setContent(`<html><body style="margin:0">${content}</body></html>`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out}/${name}.png`, clip: { x: 0, y: 0, width: w, height: h } });
  console.log('ok', name);
}
await browser.close();
