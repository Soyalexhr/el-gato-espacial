import { readFileSync } from 'node:fs';
import { puppeteer, launchOpts } from '../../lib/chrome.mjs';
const W = 1080, H = 1920;
const gato = readFileSync('../../personaje/gato.mjs', 'utf8').replace(/^export /gm, '');
const code = readFileSync('../../compartido/base.js', 'utf8') + readFileSync('ep02.js', 'utf8');
const html = `<html><body style="margin:0"><svg id="s" xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"></svg>
<script>window.AMP=[];</script><script>${gato}</script><script>${code}</script><script>
const r = rnd(17); let deco = '';
const spots = [[110,1000,0],[970,1180,1],[90,1450,2],[990,1560,0],[150,1720,1],[930,880,2],[860,1760,0],[230,860,1]];
for (const [x,y,k] of spots) deco += k===1 ? G(x,y,1.15,platelet(26,true,x)) : G(x,y,1.3,rbc(30), r()*60-30);
const tag = '<rect x="-370" y="-46" width="740" height="92" rx="46" fill="#5FA8A0" stroke="'+INK+'" stroke-width="6"/>' + hand('MISIÓN: DENTRO DEL CUERPO', 0, 13, 37, '#FBF4E6');
document.getElementById('s').innerHTML = defs() + cuerpo(3)
 + '<circle cx="540" cy="1300" r="460" fill="url(#glow)" opacity=".18"/>'
 + '<g filter="url(#wob2)">' + deco + '</g>'
 + G(540, 320, 1, tag, -2)
 + G(540, 500, 1, big('¿QUÉ PASA', 0, 0, 132, '#FBF4E6', 15), -2)
 + G(540, 640, 1, big('CUANDO TE', 0, 0, 132, '#FBF4E6', 15), 1)
 + G(540, 805, 1, big('CORTAS?', 0, 0, 158, '#F2C14E', 16), -2)
 + G(540, 1390, 2.35, cat({ look:'doctor', fur:'orange', eye:'big', mouthT:'open', brow:'raised', arms:'shrug', emoteT:'sweat', filter:'wob1' }), -3)
 + G(820, 1020, 1, burst('¡AUCH!', 70, '#D9645A'), 10);
</script></body></html>`;
const b = await puppeteer.launch(launchOpts());
const p = await b.newPage(); await p.setViewport({ width: W, height: H });
p.on('pageerror', e => { console.error(e.message); process.exit(1); });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'out/portada_ep02_que_pasa_cuando_te_cortas.png' });
await b.close(); console.log('ok');
