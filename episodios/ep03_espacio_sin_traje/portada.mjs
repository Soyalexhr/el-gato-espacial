import { readFileSync } from 'node:fs';
import { puppeteer, launchOpts } from '../../lib/chrome.mjs';
const W = 1080, H = 1920;
const gato = readFileSync('../../personaje/gato.mjs', 'utf8').replace(/^export /gm, '');
const code = readFileSync('../../compartido/base.js', 'utf8') + readFileSync('ep03.js', 'utf8').replace('window.draw = draw;','');
const bg = readFileSync('../../compartido/bg.png').toString('base64');
const html = `<html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><image href="data:image/png;base64,${bg}" width="${W}" height="${H}"/><g id="s"></g></svg>
<script>window.AMP=[];</script><script>${gato}</script><script>${code}</script><script>
const tag = '<rect x="-300" y="-46" width="600" height="92" rx="46" fill="#5FA8A0" stroke="'+INK+'" stroke-width="6"/>' + hand('MISIÓN: ESPACIO', 0, 13, 40, '#FBF4E6');
document.getElementById('s').innerHTML = defs() + fondo(2)
 + '<circle cx="540" cy="1300" r="460" fill="url(#glow)" opacity=".16"/>'
 + G(540, 320, 1, tag, -2)
 + G(540, 500, 1, big('¿QUÉ TE PASA', 0, 0, 120, '#FBF4E6', 15), -2)
 + G(540, 640, 1, big('EN EL ESPACIO', 0, 0, 112, '#FBF4E6', 15), 1)
 + G(540, 800, 1, big('SIN TRAJE?', 0, 0, 150, '#F2C14E', 16), -2)
 + '<g filter="url(#wob3)">' + G(165, 1060, .9, balloon(), -12) + G(920, 1080, .9, iceCube(), 10) + '</g>'
 + G(540, 1400, 2.25, cat({ look:'astro', eye:'big', mouthT:'o', brow:'raised', arms:'shrug', emoteT:'exclaim', filter:'wob1' }), -3);
</script></body></html>`;
const b = await puppeteer.launch(launchOpts());
const p = await b.newPage(); await p.setViewport({ width: W, height: H });
p.on('pageerror', e => { console.error(e.message); process.exit(1); });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'out/portada_ep03_espacio_sin_traje.png' });
await b.close(); console.log('ok');
