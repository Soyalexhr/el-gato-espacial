// Diálogos con Cometa: si la carpeta tiene turnos.json ([[quién, inicio, fin], ...]), cada renglón del guion se alinea dentro de su turno.
// Genera subs.json (subtítulos por bloques cortos, de ≤ 5 palabras por defecto; --max=N para cambiarlo) y frases.txt (tiempo de cada frase) a partir del guion y del audio.
// Uso (desde la carpeta del episodio):  node ../../herramientas/subtitulos.mjs [ruta del guion]
//   Si no se da el guion, busca en guiones/ el archivo que empieza con el nombre de la carpeta (epNN_...).
// Revisa frases.txt: es la referencia para sincronizar las escenas. Los subtítulos se pueden corregir a mano en subs.json.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { analizar } from '../lib/audio.mjs';
const ep = basename(resolve('.'));
const MAXW = Number((process.argv.find(x => x.startsWith('--max=')) || '--max=5').split('=')[1]);
const DEBILES = new Set('de del la las el los un una unos unas y o en a al que con por para su sus mi tu se lo le les te me nos no es más muy tan cada como sin sobre entre hasta desde cuando donde pero si ni ya'.split(' '));
const gFile = process.argv.slice(2).find(x => !x.startsWith('--')) || '../../guiones/' + readdirSync('../../guiones').find(f => f.startsWith(ep.split('_')[0] + '_') && f.endsWith('.txt'));
const txt = readFileSync(gFile, 'utf8').replace(/\[[a-z ]+\]/g, ' ').replace(/\s+/g, ' ').trim();
const partir = x => x.split(/(?<=[.?!])\s+|(?<=\.\.\.)\s+/).map(s => s.trim()).filter(Boolean);
const { dur, pausas } = analizar('narracion.mp3');
const segsAll = []; { let t = 0; for (const [a, b] of pausas) { if (a - t > .05) segsAll.push([t, a]); t = b; } if (dur - t > .05) segsAll.push([t, dur]); }
// Diálogos (kit v5): si existe turnos.json ([[quién, inicio, fin], ...], uno por renglón del guion), cada renglón se alinea solo dentro de su turno.
const turnos = existsSync('turnos.json') ? JSON.parse(readFileSync('turnos.json', 'utf8')) : null;
const renglones = readFileSync(gFile, 'utf8').split(/\r?\n/).map(l => l.replace(/\[[a-z ]+\]/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
if (turnos && turnos.length !== renglones.length) { console.error(`turnos.json tiene ${turnos.length} turnos y el guion ${renglones.length} renglones: deben coincidir.`); process.exit(1); }
const trabajos = turnos ? turnos.map(([, a, b], i) => ({ frases: partir(renglones[i]), segs: segsAll.map(([x, y]) => [Math.max(x, a), Math.min(y, b)]).filter(([x, y]) => y - x > .05) }))
  : [{ frases: partir(txt), segs: segsAll }];
const subs = [], tabla = [], frases = [];
for (const { frases: FR, segs } of trabajos) {
frases.push(...FR);
const voz = segs.reduce((s, [a, b]) => s + b - a, 0), nW = FR.join(' ').split(' ').length, rate = voz / nW;
// Alineación (programación dinámica): cada frase termina en una pausa real y se minimiza el error total
// entre la duración esperada de cada frase (palabras × ritmo) y la voz que le toca.
const N = FR.length, M = segs.length, d = FR.map(f => f.split(' ').length * rate);
const pre = [0]; segs.forEach(([x, y]) => pre.push(pre[pre.length - 1] + y - x));
const dp = Array.from({ length: N + 1 }, () => new Array(M + 1).fill(Infinity)), bk = Array.from({ length: N + 1 }, () => new Array(M + 1).fill(-1));
dp[0][0] = 0;
for (let k = 1; k <= N; k++) for (let j = k; j <= M; j++) for (let i = k - 1; i < j; i++) {
  if (dp[k - 1][i] === Infinity) continue; const v = pre[j] - pre[i], c = dp[k - 1][i] + (v - d[k - 1]) ** 2 / d[k - 1];
  if (c < dp[k][j]) { dp[k][j] = c; bk[k][j] = i; } }
// si hay más frases que tramos de voz, se reparte el turno completo por palabras
const span = []; if (N > M) { FR.forEach(() => span.push([0, M - 1])); } else for (let k = N, j = M; k > 0; k--) { const i = bk[k][j]; span.unshift([i, j - 1]); j = i; }
let offW = 0; const totW = nW;
FR.forEach((f, k) => {
  let [a, b] = span[k], S = segs.slice(a, b + 1);
  if (N > M) { const vT = voz, at0 = v => { let acc = 0; for (const [x, y] of segs) { if (acc + (y - x) >= v) return x + (v - acc); acc += y - x; } return segs[segs.length - 1][1]; };
    const n0 = offW, n1 = offW + f.split(' ').length; S = [[at0(vT * n0 / totW), at0(vT * n1 / totW)]]; offW = n1; }
  const vozF = S.reduce((s, [x, y]) => s + y - x, 0);
  const at = v => { let acc = 0; for (const [x, y] of S) { if (acc + (y - x) >= v) return x + (v - acc); acc += y - x; } return S[S.length - 1][1]; };
  // bloques cortos (máx. MAXW palabras) que cortan en comas/dos puntos y nunca terminan en palabra "débil" (de, la, un, que...)
  const w = f.split(' '), bl = []; let cur = [];
  w.forEach((p, i) => { cur.push(p); const resto = w.length - i - 1, punt = /[,;:]$/.test(p);
    if ((cur.length >= MAXW || (cur.length >= 2 && punt)) && resto > 1) {
      let corte = cur.length; while (corte > 1 && DEBILES.has(cur[corte - 1].toLowerCase().replace(/[¡¿]/g, ''))) corte--;
      bl.push(cur.slice(0, corte).join(' ')); cur = cur.slice(corte); } });
  if (cur.length) { if (cur.length === 1 && bl.length && bl[bl.length - 1].split(' ').length < MAXW + 1) bl[bl.length - 1] += ' ' + cur[0]; else bl.push(cur.join(' ')); }
  let cum = 0; const n = w.length;
  bl.forEach(x => { const m = x.split(' ').length; let t0 = at(vozF * cum / n); cum += m; const t1 = at(vozF * cum / n);
    const near = S.find(([sx]) => Math.abs(sx - t0) < .35); if (near) t0 = near[0];
    subs.push([+t0.toFixed(2), +Math.max(t0 + .35, t1).toFixed(2), x]); });
  tabla.push(`${S[0][0].toFixed(2)}-${S[S.length - 1][1].toFixed(2)}  ${f}`);
});
}
// sin encimados: si un bloque empieza antes de que termine el anterior, se recorta el anterior
for (let i = 1; i < subs.length; i++) if (subs[i][0] < subs[i - 1][1]) subs[i - 1][1] = Math.max(subs[i - 1][0] + .2, subs[i][0]);
writeFileSync('subs.json', JSON.stringify(subs, null, 0).replace(/\],\[/g, '],\n['));
writeFileSync('frases.txt', tabla.join('\n') + '\n');
console.log(`${subs.length} subtítulos · ${frases.length} frases · ${dur.toFixed(2)} s\n` + tabla.join('\n'));
