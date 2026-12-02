// Análisis del audio de ElevenLabs: volumen por cuadro (para la boca) y pausas (para ubicar frases).
import { execFileSync } from 'node:child_process';
export function analizar(file, fps = 30) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
  const a = new Float32Array(raw.length / 2);
  for (let i = 0; i < a.length; i++) a[i] = raw.readInt16LE(i * 2) / 32768;
  const sr = 16000, hop = sr / fps, n = Math.floor(a.length / sr * fps) + 1;
  const rms = (s, e) => { s = Math.floor(s); e = Math.floor(e); let q = 0, c = 0; for (let i = s; i < Math.min(e, a.length); i++) { q += a[i] * a[i]; c++; } return c ? Math.sqrt(q / c) : 0; };
  const amp = []; for (let f = 0; f < n; f++) { const db = 20 * Math.log10(rms(f * hop, (f + 1) * hop) + 1e-6); amp.push(Math.round(Math.min(1, Math.max(0, (db + 45) / 30)) * 1000) / 1000); }
  const win = sr * 0.02, pausas = []; let ini = null;
  for (let i = 0, k = 0; i + win < a.length; i += win, k++) { const quiet = 20 * Math.log10(rms(i, i + win) + 1e-6) < -38, t = k * 0.02;
    if (quiet && ini === null) ini = t; if (!quiet && ini !== null) { if (t - ini >= 0.15) pausas.push([+ini.toFixed(2), +t.toFixed(2)]); ini = null; } }
  return { dur: a.length / sr, frames: n, amp, pausas };
}
