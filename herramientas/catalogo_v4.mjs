// Catálogo del kit v4: escenarios, utilería, vehículos, trajes, efectos y propuestas de estilo.
// Uso (desde la raíz):  node herramientas/catalogo_v4.mjs [--solo=escenarios,utileria,trajes,vehiculos,efectos,propuestas] [--t=3]
// Sale en compartido/muestras/v4_*.png y personaje/out/v4_*.png. Si algo falla, imprime el error y el nombre de la pieza.
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { puppeteer, launchOpts } from '../lib/chrome.mjs';
const arg = (k, d) => (process.argv.find(a => a.startsWith('--' + k + '=')) || '').split('=')[1] || d;
const solo = arg('solo', 'escenarios,utileria,trajes,vehiculos,efectos,propuestas').split(',');
const T = +arg('t', 3);
const gato = readFileSync('personaje/gato.mjs', 'utf8').replace(/^export /gm, '');
const LIBS = ['base.js', 'escenarios.js', 'utileria.js', 'utileria_hd.js', 'episodio.js', 'kit_v3.js', 'escenarios_v4.js', 'utileria_v4.js', 'vehiculos.js', 'kit_v4.js'];
const libs = LIBS.filter(f => existsSync('compartido/' + f)).map(f => readFileSync('compartido/' + f, 'utf8')).join('\n');
const props = existsSync('personaje/propuestas_v4.mjs') ? readFileSync('personaje/propuestas_v4.mjs', 'utf8').replace(/^export /gm, '') : '';
mkdirSync('compartido/muestras', { recursive: true }); mkdirSync('personaje/out', { recursive: true });
const html = `<html><body style="margin:0"><svg id="s" xmlns="http://www.w3.org/2000/svg"></svg><script>window.AMP=[];window.SUBS=[];</script><script>${gato}</script><script>${libs}</script><script>${props}</script><script>
const lbl = (x, y, t, size = 30, col = '#FBF4E6') => hand(t, x, y, size, col);
const tituloHoja = (w, txt) => big(txt, w / 2, 86, 60, '#F2C14E', 10);
// Hoja de escenarios: 10 por hoja (5 x 2), cada uno con el gato parado para ver escala y suelo
window.hojaEsc = (desde, n, t) => { const L = ESCENARIOS_V4.slice(desde, desde + n); let s = defs() + '<rect width="1920" height="1560" fill="#1E2242"/>' + tituloHoja(1920, 'ESCENARIOS v4 · ' + (desde + 1) + '–' + (desde + L.length) + ' de ' + ESCENARIOS_V4.length);
  L.forEach(([nom, f, grp], i) => { const c = i % 5, r = Math.floor(i / 5), x = 30 + c * 376, y = 140 + r * 700, sc = 356 / 1080;
    s += '<clipPath id="ce' + i + '"><rect width="1080" height="1920" rx="40"/></clipPath><g transform="translate(' + x + ',' + y + ') scale(' + sc + ')"><g clip-path="url(#ce' + i + ')">' + f(t + i * .37)
      + G(205, 1560, 1.05, cat({ look: 'astro', fur: 'orange', filter: 'wob1', eye: 'open', arms: 'point' })) + '</g><rect width="1080" height="1920" rx="40" fill="none" stroke="#2B2530" stroke-width="12"/></g>';
    s += lbl(x + 178, y + 680, (desde + i + 1) + '. ' + nom, 28); });
  return s; };
window.escUno = (i, t) => defs() + ESCENARIOS_V4[i][1](t) + G(205, 1560, 1.05, cat({ look: 'astro', fur: 'orange', filter: 'wob1', eye: 'big', arms: 'point', mouthT: 'open' }));
// Celdas que se ajustan solas al espacio disponible
window.COL_LBL = '#FBF4E6';
const celda = (d, n, i, cols, w, h, y0) => { const c = i % cols, r = Math.floor(i / cols), x = w / 2 + c * w, y = y0 + r * h, [n1, n2] = n.split(' · ');
  return '<g class="fit" data-x="' + x + '" data-y="' + (y - 18) + '" data-w="' + (w * .8) + '" data-h="' + (h * .66) + '" filter="url(#wob' + (1 + i % 4) + ')">' + d + '</g>' + lbl(x, y + h * .40, n1, 24, window.COL_LBL) + (n2 ? lbl(x, y + h * .40 + 30, n2, 22, window.COL_LBL === '#FBF4E6' ? '#CFD3EA' : '#C66A33') : ''); };
window.hojaCeldas = (tit, P, cols, w, h, ancho = 1920, fondoCol = '#2A3060') => { const filas = Math.ceil(P.length / cols), alto = 150 + filas * h;
  let s = defs() + '<rect width="' + ancho + '" height="' + alto + '" fill="' + fondoCol + '"/>' + tituloHoja(ancho, tit); P.forEach(([d, n], i) => { s += celda(d, n, i, cols, w, h, 150 + h / 2); }); return [s, alto]; };
window.ajustar = () => { document.querySelectorAll('g.fit').forEach(g => { const b = g.getBBox(); if (!b.width) return;
  const k = Math.min(g.dataset.w / b.width, g.dataset.h / b.height, 1.8);
  g.setAttribute('transform', 'translate(' + (g.dataset.x - (b.x + b.width / 2) * k) + ',' + (g.dataset.y - (b.y + b.height / 2) * k) + ') scale(' + k + ')'); }); };
</script></body></html>`;
const b = await puppeteer.launch(launchOpts());
const p = await b.newPage();
let fallo = false;
p.on('pageerror', e => { console.error('ERROR:', e.message); fallo = true; });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
if (fallo) { await b.close(); process.exit(1); }
const shot = async (w, h, js, out) => { await p.setViewport({ width: w, height: Math.round(h) });
  const r = await p.evaluate((w, h, js) => { const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h);
    try { const t0 = performance.now(); s.innerHTML = eval(js); window.ajustar(); return { ms: performance.now() - t0 }; } catch (e) { return { err: e.message + ' :: ' + js }; } }, w, h, js);
  if (r.err) { console.error('ERROR:', r.err); fallo = true; return; }
  await p.screenshot({ path: out, type: out.endsWith('.jpg') ? 'jpeg' : 'png', quality: out.endsWith('.jpg') ? 88 : undefined }); console.log('ok', out); };
const hojaCeldas = async (js, out, w = 1920) => { const alto = await p.evaluate(js => { try { return eval(js)[1]; } catch (e) { return 'ERR ' + e.message; } }, js);
  if (typeof alto === 'string') { console.error('ERROR:', alto, js); fallo = true; return; }
  await shot(w, alto, js + '[0]', out); };

if (solo.includes('escenarios')) {
  const n = await p.evaluate(() => ESCENARIOS_V4.length);
  for (let d = 0; d < n; d += 10) await shot(1920, 1560, `hojaEsc(${d}, 10, ${T})`, `compartido/muestras/v4_escenarios_${String(d / 10 + 1).padStart(2, '0')}.jpg`);
  // tiempo de dibujo por escenario (para detectar fondos lentos)
  const tiempos = await p.evaluate(() => ESCENARIOS_V4.map(([n, f]) => { const s = document.getElementById('s'); const t0 = performance.now(); for (let k = 0; k < 3; k++) s.innerHTML = f(1 + k); return [n, Math.round((performance.now() - t0) / 3)]; }));
  console.log('ms por escenario (armar SVG):', tiempos.filter(([, ms]) => ms > 8).map(([n, ms]) => n + '=' + ms).join(' ') || 'todos rápidos');
}
if (solo.includes('utileria')) {
  const grupos = await p.evaluate(() => typeof UTILERIA_V4 === 'undefined' ? [] : [...new Set(UTILERIA_V4.map(x => x[2]))]);
  for (const g of grupos) await hojaCeldas(`hojaCeldas('UTILERÍA v4 · ${g.toUpperCase()} (' + UTILERIA_V4.filter(x => x[2] === '${g}').length + ')', UTILERIA_V4.filter(x => x[2] === '${g}').map(([n, f]) => [f(${T}), n]), 6, 320, 300)`, `compartido/muestras/v4_utileria_${g}.png`);
}
if (solo.includes('vehiculos') && await p.evaluate(() => typeof VEHICULOS_V4 !== 'undefined')) {
  await hojaCeldas(`hojaCeldas('VEHÍCULOS DEL GATO (' + VEHICULOS_V4.length + ')', VEHICULOS_V4.map(([n, tipo]) => [enVehiculo(${T}, tipo, { look: tipo === 'submarino' ? 'diver' : tipo === 'cohete' || tipo === 'ovni' ? 'astro' : 'piloto', eye: 'big', mouthT: 'open', arms: 'wave' }), n]), 4, 480, 460, 1920, '#1E2242')`, 'compartido/muestras/v4_vehiculos.png');
}
if (solo.includes('efectos') && await p.evaluate(() => typeof EFECTOS_V4 !== 'undefined')) {
  await shot(1920, 3700, `hojaEfectos(${T})`, 'compartido/muestras/v4_efectos.jpg');
}
if (solo.includes('trajes') && await p.evaluate(() => typeof TRAJES_V4 !== 'undefined')) {
  await p.evaluate(() => { window.COL_LBL = '#3B3240'; });
  await hojaCeldas(`hojaCeldas('TRAJES NUEVOS DEL GATO (' + TRAJES_V4.length + ')', TRAJES_V4.map(([look, n, o], i) => [cat({ look, fur: 'orange', filter: 'wob' + (1 + i % 4), ...o }), n]), 5, 384, 470, 1920, '#EEE7D7')`, 'personaje/out/v4_trajes.png');
  await p.evaluate(() => { window.COL_LBL = '#FBF4E6'; });
}
if (solo.includes('propuestas') && props) {
  await shot(1920, 2300, `hojaPropuestas()`, 'personaje/out/v4_propuestas_estilo.png');
}
await b.close();
process.exit(fallo ? 1 : 0);
