// Uso (desde la carpeta del episodio):  node ../../herramientas/analizar_audio.mjs narracion.mp3
// Escribe amp.json (volumen por cuadro a 30 fps, de 0 a 1, para mover la boca del gato)
// e imprime la duración y las pausas (>= 0.15 s bajo -38 dB) para ubicar cada frase del guion.
import { writeFileSync } from 'node:fs';
import { analizar } from '../lib/audio.mjs';
const r = analizar(process.argv[2] || 'narracion.mp3');
writeFileSync('amp.json', JSON.stringify(r.amp));
console.log(`duración ${r.dur.toFixed(2)} s · ${r.frames} cuadros`);
console.log('pausas [inicio, fin]:', JSON.stringify(r.pausas));
