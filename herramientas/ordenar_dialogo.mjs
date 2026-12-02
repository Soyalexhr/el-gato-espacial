// Reordena un audio de diálogo (gato + Cometa) al orden del guion y escribe turnos.json para subtitulos.mjs y EP.companero.habla.
// Caso típico: ElevenLabs entrega primero todas las líneas de una voz y luego todas las de la otra, en un solo MP3.
// Uso (desde la carpeta del episodio):  node ../../herramientas/ordenar_dialogo.mjs cortes.json [original.mp3] [--hueco=0.3] [--final=1.0]
//   cortes.json = [["gato", inicio, fin], ["cometa", inicio, fin], ...] en segundos del audio ORIGINAL, ya en el orden del guion
//   (un tramo por renglón del guion). Los inicios y fines se toman de las pausas que imprime analizar_audio.mjs.
// Sale: narracion.mp3 (diálogo ordenado, con hueco entre turnos y silencio al final) y turnos.json (tiempos de cada turno).
import { readFileSync, writeFileSync, existsSync, renameSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const args = process.argv.slice(2), opt = k => (args.find(a => a.startsWith('--' + k + '=')) || '').split('=')[1];
const [cortesF, origArg] = args.filter(a => !a.startsWith('--'));
if (!cortesF) { console.error('Falta cortes.json'); process.exit(1); }
const HUECO = +(opt('hueco') || .3), FINAL = +(opt('final') || 1.0);
let orig = origArg || 'narracion_original.mp3';
if (!existsSync(orig)) { if (existsSync('narracion.mp3')) { renameSync('narracion.mp3', orig); console.log('narracion.mp3 → ' + orig); } else { console.error('No encuentro el audio original'); process.exit(1); } }
const C = JSON.parse(readFileSync(cortesF, 'utf8')), parts = [], turnos = []; let t = 0, chain = '';
C.forEach(([q, a, b], i) => { const d = b - a;
  parts.push(`[0:a]atrim=${a}:${b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st=${(d - .04).toFixed(3)}:d=0.04[p${i}]`); chain += `[p${i}]`;
  turnos.push([q, +t.toFixed(3), +(t + d).toFixed(3)]); t += d;
  const h = i < C.length - 1 ? HUECO : FINAL; parts.push(`anullsrc=r=44100:cl=mono,atrim=0:${h}[s${i}]`); chain += `[s${i}]`; t += h; });
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', orig, '-filter_complex', parts.join(';') + `;${chain}concat=n=${C.length * 2}:v=0:a=1[out]`, '-map', '[out]', '-ac', '1', '-ar', '44100', '-b:a', '192k', 'narracion.mp3']);
writeFileSync('turnos.json', JSON.stringify(turnos));
console.log(`narracion.mp3: ${t.toFixed(2)} s · ${turnos.length} turnos\n` + turnos.map(([q, a, b]) => `${q.padEnd(7)} ${a.toFixed(2)}-${b.toFixed(2)}`).join('\n')
  + `\nCometa habla en: ${JSON.stringify(turnos.filter(x => x[0] === 'cometa').map(([, a, b]) => [a, b]))}\nSigue: analizar_audio.mjs narracion.mp3 y subtitulos.mjs (usa turnos.json solo).`);
