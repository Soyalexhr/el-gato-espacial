// Uso:
//   node render.mjs --stills=1.5,7.2,...        -> out/still_<t>.jpg
//   node render.mjs --video                     -> out/ep01.mp4 (por tramos en paralelo + audio)
import { readFileSync, renameSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { spawn, execFileSync } from 'node:child_process';
import { puppeteer, launchOpts } from '../../lib/chrome.mjs';
const W = 1080, H = 1920, FPS = 30, DUR = 80.50;
const arg = k => (process.argv.find(a => a.startsWith(`--${k}`)) || '').split('=')[1];
mkdirSync('out', { recursive: true });

const gato = readFileSync('../../personaje/gato.mjs', 'utf8').replace(/^export /gm, '');
const html = `<html><body style="margin:0;background:#000"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><image href="data:image/png;base64,${readFileSync('../../compartido/bg.png').toString('base64')}" width="${W}" height="${H}"/><g id="s"></g><image href="data:image/png;base64,${readFileSync('../../compartido/grain.png').toString('base64')}" width="${W}" height="${H}"/></svg>
<script>window.AMP=${readFileSync('amp.json', 'utf8')};</script><script>window.BG='data:image/png;base64,${readFileSync('../../compartido/bg.png').toString('base64')}';window.GRAIN='data:image/png;base64,${readFileSync('../../compartido/grain.png').toString('base64')}';</script><script>${gato}</script><script>${readFileSync('../../compartido/base.js', 'utf8') + readFileSync('ep02.js', 'utf8')}</script></body></html>`;

async function newPage(browser) {
  const p = await browser.newPage();
  await p.setViewport({ width: W, height: H });
  p.on('pageerror', e => { console.error('ERROR página:', e.message); process.exit(1); });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  return p;
}
const frame = (p, t) => p.evaluate(t => { document.getElementById('s').innerHTML = window.draw(t); }, t)
  .then(() => p.screenshot({ type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: W, height: H } }));

const browser = await puppeteer.launch(launchOpts());
if (arg('stills')) {
  const p = await newPage(browser);
  for (const t of arg('stills').split(',').map(Number)) {
    const t0 = Date.now(); writeFileSync(`out/still_${t}.jpg`, await frame(p, t)); console.log('still', t, Date.now() - t0, 'ms');
  }
} else if (process.argv.includes('--video')) {
  const total = Math.round(DUR * FPS), N = Number(arg('chunks') || 6), per = Math.ceil(total / N), WORKERS = Number(arg('workers') || 2);
  const jobs = Array.from({ length: N }, (_, i) => [i, i * per, Math.min(total, (i + 1) * per)]);
  const runChunk = async ([i, f0, f1]) => {
    const name = `out/parte_${String(i).padStart(2, '0')}.mp4`;
    if (existsSync(name)) { console.log('ya existe', name); return; }
    const tmp = `out/tmp_${i}.mp4`;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
    const p = await newPage(browser), t0 = Date.now();
    for (let f = f0; f < f1; f++) {
      const buf = await frame(p, f / FPS);
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if ((f - f0) % 150 === 0) console.log(`parte ${i}: ${f - f0}/${f1 - f0} (${((Date.now() - t0) / Math.max(1, f - f0)).toFixed(0)} ms/cuadro)`);
    }
    ff.stdin.end(); await done; await p.close(); renameSync(tmp, name); console.log('listo', name);
  };
  const queue = [...jobs];
  await Promise.all(Array.from({ length: WORKERS }, async () => { while (queue.length) await runChunk(queue.shift()); }));
  writeFileSync('out/lista.txt', jobs.map(([i]) => `file 'parte_${String(i).padStart(2, '0')}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'out/lista.txt', '-c', 'copy', 'out/solo_video.mp4']);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'out/solo_video.mp4', '-i', 'narracion.mp3', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', 'out/tmp_final.mp4']);
  renameSync('out/tmp_final.mp4', 'out/gato_espacial_ep02_que_pasa_cuando_te_cortas.mp4');
  console.log('VIDEO LISTO');
}
await browser.close();
