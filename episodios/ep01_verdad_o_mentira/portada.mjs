import { readFileSync } from 'node:fs';
import { puppeteer, launchOpts } from '../../lib/chrome.mjs';
const W = 1080, H = 1920;
const gato = readFileSync('../../personaje/gato.mjs', 'utf8').replace(/^export /gm, '');
const code = readFileSync('../../compartido/base.js', 'utf8');
const bg = readFileSync('../../compartido/bg.png').toString('base64');
const html = `<html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><image href="data:image/png;base64,${bg}" width="${W}" height="${H}"/><g id="s"></g></svg>
<script>window.AMP=[];</script><script>${gato}</script><script>${code}</script><script>
const tag = '<rect x="-370" y="-46" width="740" height="92" rx="46" fill="#C66A33" stroke="'+INK+'" stroke-width="6"/>' + hand('3 MITOS QUE SEGURO CREES', 0, 13, 37, '#FBF4E6');
document.getElementById('s').innerHTML = defs() + fondo(2)
 + '<circle cx="540" cy="1300" r="460" fill="url(#glow)" opacity=".16"/>'
 + G(540, 320, 1, tag, -2)
 + G(540, 515, 1, big('¿VERDAD', 0, 0, 158, '#FBF4E6', 16), -2)
 + G(540, 680, 1, big('O MENTIRA?', 0, 0, 128, '#F2C14E', 15), 1.5)
 + '<g filter="url(#wob3)">' + G(175, 1010, 1, badge('si', 82), -10) + G(905, 1010, 1, badge('no', 82), 10) + '</g>'
 + G(175, 1140, 1, big('VERDAD', 0, 0, 46, '#FBF4E6', 9), -6) + G(905, 1140, 1, big('MENTIRA', 0, 0, 46, '#FBF4E6', 9), 6)
 + G(540, 1400, 2.2, cat({ look:'astro', steth:true, eye:'up', mouthT:'flat', arms:'chin', emoteT:'dots', filter:'wob1' }), -3);
</script></body></html>`;
const b = await puppeteer.launch(launchOpts());
const p = await b.newPage(); await p.setViewport({ width: W, height: H });
p.on('pageerror', e => { console.error(e.message); process.exit(1); });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'out/portada_ep01_verdad_o_mentira.png' });
await b.close(); console.log('ok');
