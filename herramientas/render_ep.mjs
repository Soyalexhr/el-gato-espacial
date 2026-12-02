// Render genérico para episodios hechos con compartido/episodio.js. Se ejecuta DESDE la carpeta del episodio:
//   node ../../herramientas/render_ep.mjs --stills=5,20,40    cuadros de prueba en out/still_<t>.jpg
//   node ../../herramientas/render_ep.mjs --portada            out/portada_<episodio>.png
//   node ../../herramientas/render_ep.mjs --video              out/gato_espacial_<episodio>.mp4 (tramos + audio)
//   node ../../herramientas/render_ep.mjs --hasta=12           vista previa rápida de los primeros 12 s (out/preview.mp4, con audio y efectos)
// Si existe subs.json (herramientas/subtitulos.mjs) se carga en window.SUBS. Si escenas.js define EP.sfx = [[t, 'nombre', vol], ...]
// se mezclan los efectos de compartido/sfx/<nombre>.wav por debajo de la voz.
import { readFileSync, renameSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawn, execFileSync } from 'node:child_process';
import { basename, resolve } from 'node:path';
import { puppeteer, launchOpts } from '../lib/chrome.mjs';
const W = 1080, H = 1920, FPS = 30, R = '../../';
const ep = basename(resolve('.'));
const arg = k => (process.argv.find(a => a.startsWith(`--${k}`)) || '').split('=')[1];
mkdirSync('out', { recursive: true });
const DUR = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', 'narracion.mp3']).toString());
const gato = readFileSync(R + 'personaje/gato.mjs', 'utf8').replace(/^export /gm, '');
const libs = ['base.js', 'escenarios.js', 'utileria.js', 'utileria_hd.js', 'episodio.js'].map(f => readFileSync(R + 'compartido/' + f, 'utf8')).join('\n');
const b64 = f => readFileSync(R + 'compartido/' + f).toString('base64');
const html = `<html><body style="margin:0;background:#000"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<image id="bg" href="data:image/png;base64,${b64('bg.png')}" width="${W}" height="${H}"/><g id="s"></g><image href="data:image/png;base64,${b64('grain.png')}" width="${W}" height="${H}"/></svg>
<script>window.AMP=${readFileSync('amp.json', 'utf8')};window.DUR=${DUR};window.SUBS=${existsSync('subs.json') ? readFileSync('subs.json', 'utf8') : '[]'};</script><script>${gato}</script><script>${libs}</script><script>${readFileSync('escenas.js', 'utf8')}</script></body></html>`;
async function newPage(browser) {
  const p = await browser.newPage(); await p.setViewport({ width: W, height: H });
  p.on('pageerror', e => { console.error('ERROR página:', e.message); process.exit(1); });
  p.on('console', m => { if (m.type() === 'warn' || m.type() === 'warning') console.warn('AVISO:', m.text()); });
  await p.setContent(html, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); return p;
}
const frame = (p, t) => p.evaluate(t => { document.getElementById('s').innerHTML = defs() + window.EP.draw(t); }, t)
  .then(() => p.screenshot({ type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: W, height: H } }));
// Mezcla de audio: voz + efectos (EP.sfx). Devuelve la ruta del audio final.
function mezclarAudio(sfx, hasta) {
  const lista = (sfx || []).filter(([t]) => !hasta || t < hasta);
  for (const [, n] of lista) if (!existsSync(R + `compartido/sfx/${n}.wav`)) throw new Error('No existe el efecto: ' + n);
  const ins = ['-i', 'narracion.mp3'], fil = [];
  lista.forEach(([t, n, v = .5], i) => { ins.push('-i', R + `compartido/sfx/${n}.wav`); fil.push(`[${i + 1}:a]adelay=${Math.round(t * 1000)}:all=1,volume=${v}[s${i}]`); });
  const out = 'out/audio_mezcla.m4a';
  const mix = lista.length ? `${fil.join(';')};[0:a]${lista.map((_, i) => `[s${i}]`).join('')}amix=inputs=${lista.length + 1}:normalize=0:duration=first[a]` : '[0:a]anull[a]';
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...ins, '-filter_complex', mix, '-map', '[a]', ...(hasta ? ['-t', String(hasta)] : []), '-c:a', 'aac', '-b:a', '192k', out]);
  return out;
}
const browser = await puppeteer.launch(launchOpts());
if (arg('stills')) {
  const p = await newPage(browser);
  for (const t of arg('stills').split(',').map(Number)) writeFileSync(`out/still_${t}.jpg`, await frame(p, t));
  console.log('stills ok');
} else if (process.argv.includes('--portada')) {
  const p = await newPage(browser);
  await p.evaluate(() => { document.getElementById('bg').remove(); document.getElementById('s').innerHTML = window.portada(); });
  await p.screenshot({ path: `out/portada_${ep}.png`, clip: { x: 0, y: 0, width: W, height: H } }); console.log('portada ok');
} else if (arg('hasta')) {
  const hasta = Math.min(DUR, Number(arg('hasta'))), p = await newPage(browser);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', 'out/tmp_prev.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
  for (let f = 0; f < Math.round(hasta * FPS); f++) { const buf = await frame(p, f / FPS); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await done;
  const aud = mezclarAudio(await p.evaluate(() => window.EP.sfx || []), hasta);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'out/tmp_prev.mp4', '-i', aud, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'out/preview.mp4']);
  console.log('VISTA PREVIA LISTA out/preview.mp4');
} else if (process.argv.includes('--video')) {
  const total = Math.round(DUR * FPS), N = Number(arg('chunks') || 6), per = Math.ceil(total / N);
  const jobs = Array.from({ length: N }, (_, i) => [i, i * per, Math.min(total, (i + 1) * per)]);
  const p = await newPage(browser);
  for (const [i, f0, f1] of jobs) {
    const name = `out/parte_${String(i).padStart(2, '0')}.mp4`; if (existsSync(name)) { console.log('ya existe', name); continue; }
    const tmp = `out/tmp_${i}.mp4`;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
    for (let f = f0; f < f1; f++) { const buf = await frame(p, f / FPS); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await done; renameSync(tmp, name); console.log('listo', name);
  }
  writeFileSync('out/lista.txt', jobs.map(([i]) => `file 'parte_${String(i).padStart(2, '0')}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'out/lista.txt', '-c', 'copy', 'out/solo_video.mp4']);
  const aud = mezclarAudio(await p.evaluate(() => window.EP.sfx || []));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'out/solo_video.mp4', '-i', aud, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'out/tmp_final.mp4']);
  renameSync('out/tmp_final.mp4', `out/gato_espacial_${ep}.mp4`); console.log('VIDEO LISTO', `out/gato_espacial_${ep}.mp4`);
}
await browser.close();
