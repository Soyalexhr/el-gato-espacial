// Render genérico para episodios hechos con compartido/episodio.js. Se ejecuta DESDE la carpeta del episodio:
//   node ../../herramientas/render_ep.mjs --stills=5,20,40    cuadros de prueba en out/still_<t>.jpg
//   node ../../herramientas/render_ep.mjs --portada            out/portada_<episodio>.png
//   node ../../herramientas/render_ep.mjs --video              out/gato_espacial_<episodio>.mp4 (tramos + audio)
//   node ../../herramientas/render_ep.mjs --hasta=12           vista previa rápida de los primeros 12 s (out/preview.mp4, con audio y efectos)
//   node ../../herramientas/render_ep.mjs --revisar            revisión automática: primer cuadro, tramos quietos > 5 s y textos chicos (out/revision.txt)
//   --fps=60 (con --video o --hasta): animación más fluida; tarda el doble. Por defecto, 30.
// Kit v3 (EP.v3): el audio final se normaliza a −14 LUFS y picos de −1 dB (EP.normalizar = false para desactivarlo).
// Si existe subs.json (herramientas/subtitulos.mjs) se carga en window.SUBS. Si escenas.js define EP.sfx = [[t, 'nombre', vol], ...]
// se mezclan los efectos de compartido/sfx/<nombre>.wav por debajo de la voz.
import { readFileSync, renameSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { basename, resolve } from 'node:path';
import { puppeteer, launchOpts } from '../lib/chrome.mjs';
const W = 1080, H = 1920, R = '../../';
const ep = basename(resolve('.'));
const arg = k => (process.argv.find(a => a.startsWith(`--${k}`)) || '').split('=')[1];
const FPS = Number(arg('fps') || 30), SUF = FPS === 30 ? '' : `_${FPS}fps`;
mkdirSync('out', { recursive: true });
const DUR = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', 'narracion.mp3']).toString());
const gato = readFileSync(R + 'personaje/gato.mjs', 'utf8').replace(/^export /gm, '');
const libs = ['base.js', 'escenarios.js', 'utileria.js', 'utileria_hd.js', 'episodio.js', 'kit_v3.js', 'escenarios_v4.js', 'utileria_v4.js', 'vehiculos.js', 'kit_v4.js', 'kit_v5.js', 'kit_v6.js'].map(f => readFileSync(R + 'compartido/' + f, 'utf8')).join('\n');
const b64 = f => readFileSync(R + 'compartido/' + f).toString('base64');
const html = `<html><body style="margin:0;background:#000"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<image id="bg" href="data:image/png;base64,${b64('bg.png')}" width="${W}" height="${H}"/><g id="s"></g><image href="data:image/png;base64,${b64('grain.png')}" width="${W}" height="${H}"/></svg>
<script>window.AMP=${readFileSync('amp.json', 'utf8')};window.DUR=${DUR};window.SUBS=${existsSync('subs.json') ? readFileSync('subs.json', 'utf8') : '[]'};window.TURNOS=${existsSync('turnos.json') ? readFileSync('turnos.json', 'utf8') : '[]'};</script><script>${gato}</script><script>${libs}</script><script>${readFileSync('escenas.js', 'utf8')}</script></body></html>`;
async function newPage(browser) {
  const p = await browser.newPage(); await p.setViewport({ width: W, height: H });
  p.on('pageerror', e => { console.error('ERROR página:', e.message); process.exit(1); });
  p.on('console', m => { if (m.type() === 'warn' || m.type() === 'warning') console.warn('AVISO:', m.text()); });
  await p.setContent(html, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); return p;
}
const frame = (p, t) => p.evaluate(t => { document.getElementById('s').innerHTML = defs() + window.EP.draw(t); }, t)
  .then(() => p.screenshot({ type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: W, height: H } }));
// Mezcla de audio: voz + efectos (EP.sfx). Devuelve la ruta del audio final.
function mezclarAudio(sfx, hasta, normalizar = false) {
  const lista = (sfx || []).filter(([t]) => !hasta || t < hasta);
  for (const [, n] of lista) if (!existsSync(R + `compartido/sfx/${n}.wav`)) throw new Error('No existe el efecto: ' + n);
  const ins = ['-i', 'narracion.mp3'], fil = [];
  lista.forEach(([t, n, v = .5], i) => { ins.push('-i', R + `compartido/sfx/${n}.wav`); fil.push(`[${i + 1}:a]adelay=${Math.round(t * 1000)}:all=1,volume=${v}[s${i}]`); });
  const out = 'out/audio_mezcla.m4a';
  const mix = lista.length ? `${fil.join(';')};[0:a]${lista.map((_, i) => `[s${i}]`).join('')}amix=inputs=${lista.length + 1}:normalize=0:duration=first[a]` : '[0:a]anull[a]';
  let filtro = mix;
  // dos pasadas: medir y luego ajustar de forma lineal a −14 LUFS / −1 dBTP
  if (normalizar) {
    const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...ins, '-filter_complex', mix.replace(/\[a\]$/, '[m];[m]loudnorm=I=-14:TP=-1:LRA=11:print_format=json[a]'), '-map', '[a]', ...(hasta ? ['-t', String(hasta)] : []), '-f', 'null', '-'], { encoding: 'utf8' });
    const j = JSON.parse(r.stderr.slice(r.stderr.lastIndexOf('{'), r.stderr.lastIndexOf('}') + 1));
    filtro = mix.replace(/\[a\]$/, `[m];[m]loudnorm=I=-14:TP=-1:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=44100[a]`);
    console.log(`audio: ${j.input_i} LUFS → −14 LUFS`);
  }
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...ins, '-filter_complex', filtro, '-map', '[a]', ...(hasta ? ['-t', String(hasta)] : []), '-c:a', 'aac', '-b:a', '192k', out]);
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
  const aud = mezclarAudio(await p.evaluate(() => window.EP.sfx || []), hasta, await p.evaluate(() => !!window.EP.v3 && window.EP.normalizar !== false));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'out/tmp_prev.mp4', '-i', aud, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', `out/preview${SUF}.mp4`]);
  console.log(`VISTA PREVIA LISTA out/preview${SUF}.mp4`);
} else if (process.argv.includes('--revisar')) {
  // Revisión automática (2 cuadros por segundo): primer cuadro, tramos sin cambios visibles y textos demasiado chicos
  const p = await newPage(browser), paso = .5, N = Math.floor(DUR / paso) + 1, avisos = [], chicos = new Map();
  const ff = spawn('ffmpeg', ['-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=54:96,gblur=sigma=1.5,format=gray', '-f', 'rawvideo', '-'], { stdio: ['pipe', 'pipe', 'inherit'] });
  const trozos = []; ff.stdout.on('data', d => trozos.push(d)); const fin = new Promise(r => ff.on('close', r));
  for (let i = 0; i < N; i++) {
    const t = i * paso; await p.evaluate(t => { document.getElementById('s').innerHTML = defs() + window.EP.draw(t); }, t);
    const info = await p.evaluate(() => { const vis = el => { let o = 1; for (let e = el; e && e.getAttribute; e = e.parentNode) o *= Number(e.getAttribute('opacity') ?? 1); return o; };
      const textos = [...document.querySelectorAll('#s text')].map(el => { const m = el.getScreenCTM(), fs = parseFloat(el.getAttribute('font-size') || 0) * Math.hypot(m.a, m.b), r = el.getBoundingClientRect();
        return { txt: el.textContent.trim(), fs, v: vis(el), dentro: r.right > 0 && r.left < 1080 && r.bottom > 0 && r.top < 1920 }; }).filter(x => x.v > .5 && x.dentro && x.txt);
      const g = document.querySelector('#s .gato'); return { textos, gato: g ? g.getBoundingClientRect().height : -1 }; });
    if (i === 0) { const grande = info.textos.filter(x => x.fs >= 80).map(x => x.txt);
      if (!grande.length) avisos.push('PRIMER CUADRO: no hay texto grande (gancho) en t = 0.');
      if (info.gato >= 0 && info.gato < 350) avisos.push(`PRIMER CUADRO: el gato se ve chico o no está (alto ${Math.round(info.gato)} px).`); }
    for (const x of info.textos) { const c = chicos.get(x.txt); if (!c || x.fs > c[1]) chicos.set(x.txt, [c ? c[0] : t, x.fs]); } // tamaño máximo que alcanza cada texto
    const buf = await p.screenshot({ type: 'jpeg', quality: 80, clip: { x: 0, y: 0, width: W, height: H, scale: .05 } });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await fin;
  const raw = Buffer.concat(trozos), n = Math.floor(raw.length / (54 * 96)); let run = 0, ini = 0; const quietos = [];
  for (let i = 1; i < n; i++) { let d = 0; for (let j = 0; j < 54 * 96; j++) d += Math.abs(raw[i * 5184 + j] - raw[(i - 1) * 5184 + j]); d /= 5184;
    if (d < 2) { if (!run) ini = (i - 1) * paso; run++; } else { if (run * paso > 5) quietos.push([ini, run * paso]); run = 0; } }
  if (run * paso > 5) quietos.push([ini, run * paso]);
  for (const [a, d] of quietos) avisos.push(`TRAMO QUIETO: ${d.toFixed(1)} s sin cambios visibles desde ${a.toFixed(1)} s (agrega algo cada 3–5 s).`);
  for (const [txt, [t, fs]] of chicos) if (fs < 40) avisos.push(`TEXTO CHICO (${Math.round(fs)} px, mínimo 40) en ${t.toFixed(1)} s: «${txt.slice(0, 40)}»`);
  const rep = avisos.length ? avisos.join('\n') : 'Todo bien: primer cuadro con gancho, sin tramos quietos y sin textos chicos.';
  writeFileSync('out/revision.txt', rep + '\n'); console.log(rep);
} else if (process.argv.includes('--video')) {
  const total = Math.round(DUR * FPS), N = Number(arg('chunks') || 6), per = Math.ceil(total / N);
  const jobs = Array.from({ length: N }, (_, i) => [i, i * per, Math.min(total, (i + 1) * per)]);
  const p = await newPage(browser);
  for (const [i, f0, f1] of jobs) {
    const name = `out/parte${SUF}_${String(i).padStart(2, '0')}.mp4`; if (existsSync(name)) { console.log('ya existe', name); continue; }
    const tmp = `out/tmp_${i}.mp4`;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
    for (let f = f0; f < f1; f++) { const buf = await frame(p, f / FPS); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await done; renameSync(tmp, name); console.log('listo', name);
  }
  writeFileSync('out/lista.txt', jobs.map(([i]) => `file 'parte${SUF}_${String(i).padStart(2, '0')}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'out/lista.txt', '-c', 'copy', 'out/solo_video.mp4']);
  const aud = mezclarAudio(await p.evaluate(() => window.EP.sfx || []), 0, await p.evaluate(() => !!window.EP.v3 && window.EP.normalizar !== false));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'out/solo_video.mp4', '-i', aud, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'out/tmp_final.mp4']);
  renameSync('out/tmp_final.mp4', `out/gato_espacial_${ep}${SUF}.mp4`); console.log('VIDEO LISTO', `out/gato_espacial_${ep}${SUF}.mp4`);
}
await browser.close();
