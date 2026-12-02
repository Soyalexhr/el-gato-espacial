// Dibuja el catálogo de vestuario, escenarios y utilería.  Uso (desde la raíz):  node herramientas/catalogo.mjs
import { readFileSync, mkdirSync } from 'node:fs';
import { puppeteer, launchOpts } from '../lib/chrome.mjs';
const gato = readFileSync('personaje/gato.mjs', 'utf8').replace(/^export /gm, '');
const libs = ['compartido/base.js', 'compartido/escenarios.js', 'compartido/utileria.js'].map(f => readFileSync(f, 'utf8')).join('\n');
const html = `<html><body style="margin:0"><svg id="s" xmlns="http://www.w3.org/2000/svg"></svg><script>window.AMP=[];</script><script>${gato}</script><script>${libs}</script><script>
const lbl = (x, y, t, size = 34, col = '#FBF4E6') => hand(t, x, y, size, col);
const ESC = [
  ['selva', t => selva(t), { look:'explorer', eye:'big', mouthT:'open', arms:'wave', emoteT:'sparkles' }, 'Misión: animales'],
  ['oceano', t => oceano(t), { look:'astro', eye:'open', mouthT:'o', arms:'shrug', emoteT:'' }, 'Pulpos y peces'],
  ['dormitorio', t => dormitorio(t), { look:'pajamas', eye:'closed', mouthT:'flat', arms:'down', emoteT:'zzz' }, 'Sueño y fiebre'],
  ['marte', t => marte(t, 1), { look:'astro', eye:'big', mouthT:'o', arms:'up', emoteT:'exclaim' }, 'Atardecer azul'],
  ['venus', t => venus(t), { look:'astro', eye:'open', brow:'sad', mouthT:'wavy', arms:'shrug', emoteT:'sweat' }, 'Día más largo que el año'],
  ['cielo_tierra', t => cieloTierra(t, 1), { look:'scientist', eye:'up', mouthT:'flat', arms:'chin', emoteT:'dots' }, '¿Por qué el cielo...?'],
];
window.escena = i => { const [n, f, o] = ESC[i]; return defs() + f(3) + G(540, 1560, 1.9, cat({ fur:'orange', filter:'wob1', ...o })); };
window.hojaEscenas = () => { let s = defs() + '<rect width="1920" height="810" fill="#1E2242"/>' + big('ESCENARIOS NUEVOS', 960, 80, 56, '#F2C14E', 9);
  ESC.forEach(([n, f, o, uso], i) => { const x = 20 + i * 315, sc = 300 / 1080;
    s += '<clipPath id="c'+i+'"><rect x="0" y="0" width="1080" height="1920" rx="40"/></clipPath>';
    s += '<g transform="translate('+x+',130) scale('+sc+')"><g clip-path="url(#c'+i+')">' + f(3) + G(540, 1560, 1.9, cat({ fur:'orange', filter:'wob1', ...o })) + '</g><rect width="1080" height="1920" rx="40" fill="none" stroke="#2B2530" stroke-width="12"/></g>';
    s += lbl(x + 150, 720, n.replace('_',' ').toUpperCase(), 30) + lbl(x + 150, 762, uso, 24, '#CFD3EA'); });
  return s; };
window.hojaVestuario = () => { let s = defs() + paper(1920, 1080) + lbl(960, 80, 'EL GATO ESPACIAL · VESTUARIO COMPLETO', 44, '#3B3240');
  const L = [['astro','ASTRONAUTA','espacio, intros',{arms:'wave'}],['doctor','DOCTOR','cuerpo y salud',{arms:'hips'}],['cosmic','CÓSMICO','historia, especiales',{arms:'up',eye:'happy',mouthT:'open'}],
    ['explorer','EXPLORADOR','Misión: animales',{arms:'wave',eye:'big',mouthT:'open'}],['scientist','CIENTÍFICO','ciencia y experimentos',{arms:'chin',eye:'up'}],['pajamas','PIJAMA','sueño, noche',{arms:'down',eye:'closed',emoteT:'zzz'}]];
  L.forEach(([look, t, u, o], i) => { const x = 170 + i * 316; s += G(x, 640, 1.05, cat({ look, fur:'orange', filter:'wob'+(1+i%4), ...o })) + lbl(x, 880, t, 34, '#3B3240') + lbl(x, 925, u, 24, '#C66A33'); });
  return s + overlay(1920, 1080); };
window.hojaUtileria = () => { let s = defs() + '<rect width="1920" height="1080" fill="#2A3060"/>' + big('UTILERÍA', 960, 80, 56, '#F2C14E', 9);
  const P = [
    [gatoPerfil(0), .9, 'gato de perfil'], [pez('#F2C14E', 1), .9, 'pez'], [avestruz(0), .42, 'avestruz'], [pulpo(1, true), .42, 'pulpo (3 corazones)'], [pulmonesDiafragma(0, 1), .5, 'pulmones + diafragma (hipo)'], [termostatoCerebro(38.5), .8, 'termostato (fiebre)'],
    [despertador(7.5, 0), .7, 'despertador'], [cama(), .45, 'cama'], [columna(.6), .33, 'columna (más alto en la mañana)'], [regla(.6), .26, 'regla de estatura'], [planeta('venus', 90), 1, 'Venus'], [planeta('marte', 90), 1, 'Marte'],
    [planeta('tierra', 90), 1, 'Tierra'], [planeta('sol', 70, 0), 1, 'Sol'], [filete(1), .6, 'carne asada (olor del espacio)'], [nariz(1), .8, 'nariz olfateando'], [lupa(), .6, 'lupa'], [termometro(.7), .36, 'termómetro'] ];
  P.forEach(([d, k, n], i) => { const c = i % 6, r = Math.floor(i / 6), x = 170 + c * 316, y = 250 + r * 300;
    s += '<g filter="url(#wob'+(1+i%4)+')">' + G(x, y, k, d) + '</g>' + lbl(x, y + 140, n, 22); });
  return s; };
</script></body></html>`;
const b = await puppeteer.launch(launchOpts());
const p = await b.newPage();
p.on('pageerror', e => { console.error('ERROR:', e.message); process.exit(1); });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
const shot = async (w, h, js, out) => { await p.setViewport({ width: w, height: h });
  await p.evaluate((w, h, js) => { const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.innerHTML = eval(js); }, w, h, js);
  await p.screenshot({ path: out }); console.log('ok', out); };
await shot(1920, 1080, 'hojaVestuario()', 'personaje/out/05_vestuario_completo.png');
await shot(1920, 810, 'hojaEscenas()', 'compartido/muestras/00_escenarios.png');
await shot(1920, 1080, 'hojaUtileria()', 'compartido/muestras/00_utileria.png');
const nombres = ['selva', 'oceano', 'dormitorio', 'marte', 'venus', 'cielo_tierra'];
for (let i = 0; i < nombres.length; i++) await shot(1080, 1920, `escena(${i})`, `compartido/muestras/escenario_${nombres[i]}.png`);
await b.close();
