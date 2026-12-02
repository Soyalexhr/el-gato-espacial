// Uso (desde la carpeta del episodio):  node ../../herramientas/analizar_audio.mjs narracion.mp3
// Escribe amp.json (volumen por cuadro a 30 fps, de 0 a 1, para mover la boca del gato)
// e imprime la duración y las pausas (>= 0.15 s bajo -38 dB) para ubicar cada frase del guion.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const file = process.argv[2] || 'narracion.mp3';
const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
const a = new Float32Array(raw.length / 2);
for (let i = 0; i < a.length; i++) a[i] = raw.readInt16LE(i * 2) / 32768;
const sr = 16000, fps = 30, hop = sr / fps, n = Math.floor(a.length / sr * fps) + 1;
const rms = (s, e) => { s = Math.floor(s); e = Math.floor(e); let q = 0, c = 0; for (let i = s; i < Math.min(e, a.length); i++) { q += a[i] * a[i]; c++; } return c ? Math.sqrt(q / c) : 0; };
const amp = [];
for (let f = 0; f < n; f++) { const db = 20 * Math.log10(rms(f * hop, (f + 1) * hop) + 1e-6); amp.push(Math.round(Math.min(1, Math.max(0, (db + 45) / 30)) * 1000) / 1000); }
writeFileSync('amp.json', JSON.stringify(amp));
const win = sr * 0.02, pausas = []; let ini = null;
for (let i = 0, k = 0; i + win < a.length; i += win, k++) {
  const quiet = 20 * Math.log10(rms(i, i + win) + 1e-6) < -38, t = k * 0.02;
  if (quiet && ini === null) ini = t;
  if (!quiet && ini !== null) { if (t - ini >= 0.15) pausas.push([+ini.toFixed(2), +t.toFixed(2)]); ini = null; }
}
console.log(`duración ${(a.length / sr).toFixed(2)} s · ${n} cuadros`);
console.log('pausas [inicio, fin]:', JSON.stringify(pausas));
