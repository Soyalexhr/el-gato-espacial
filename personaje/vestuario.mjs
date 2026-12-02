import { writeFileSync } from 'node:fs';
import { cat, defs, paper, overlay, label } from './gato.mjs';
import { puppeteer, launchOpts } from '../lib/chrome.mjs';
const W = 1920, H = 1080;
const place = (x, y, s, inner) => `<g transform="translate(${x},${y}) scale(${s})">${inner}</g>`;
let b = paper(W, H) + label(W / 2, 86, 'EL GATO ESPACIAL · VESTUARIO SEGÚN EL TEMA', 44, '#3B3240');
const trajes = [
  ['ASTRONAUTA', 'traje base del canal', ['intros y cuerpo humano', 'datos curiosos'], { look: 'astro', arms: 'wave', emoteT: 'sparkles' }],
  ['MISIÓN MÉDICA', 'astronauta + estetoscopio', ['¿Verdad o mentira?', 'mitos médicos'], { look: 'astro', steth: true, arms: 'hips', eye: 'half', mouthT: 'smirk' }],
  ['DOCTOR', 'bata, espejo y estetoscopio', ['síntomas y tratamientos', 'cómo funciona algo'], { look: 'doctor', fur: 'orange', arms: 'chin', eye: 'up', mouthT: 'flat', emoteT: 'dots' }],
  ['CÓSMICO', 'sin traje, pelaje con estrellas', ['historia de la medicina', 'episodios especiales'], { look: 'cosmic', fur: 'orange', arms: 'up', eye: 'happy', mouthT: 'open' }],
];
trajes.forEach(([t, sub, uso, o], i) => {
  const x = 255 + i * 470;
  b += place(x, 610, 1.3, cat({ filter: ['wob1', 'wob2', 'wob3', 'wob4'][i], ...o }));
  b += label(x, 850, t, 36, '#3B3240') + label(x, 893, sub, 23, '#6A5E66') + label(x, 948, uso[0], 22, '#C66A33') + label(x, 980, uso[1], 22, '#C66A33');
});
b += overlay(W, H);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}${b}</svg>`;
const name = 'out/04_vestuario_gato_espacial';
writeFileSync(name + '.svg', svg);
const br = await puppeteer.launch(launchOpts());
const pg = await br.newPage(); await pg.setViewport({ width: W, height: H });
await pg.setContent(`<html><body style="margin:0">${svg}</body></html>`); await pg.evaluate(() => document.fonts.ready);
await pg.screenshot({ path: name + '.png' }); await br.close(); console.log('ok');
