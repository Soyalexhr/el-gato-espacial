#!/usr/bin/env python3
"""Alinea cada renglón del guion con su tramo real del audio y escribe turnos.json (todo «gato»).

Uso (desde la carpeta del episodio):  python3 ../../herramientas/alinear_turnos.py [narracion.mp3]
Ya no hace falta correr subtitulos.mjs después: este script lo llama por frase y deja subs.json.

Por qué: subtitulos.mjs reparte las frases entre pausas y, en renglones largos, puede correrse una frase
(pasó en el ep18). Aquí se buscan los cortes entre renglones comparando las sílabas de cada renglón con la
duración de voz de cada tramo (programación dinámica) y prefiriendo cortar en las pausas más largas.
Imprime la velocidad de cada renglón (sílabas por segundo); lo normal es 4–8. Revisa los marcados con «!».
Necesita ffmpeg y numpy. Sin reconocimiento de voz: es una inferencia, revisa los avisos.
"""
import json, math, os, re, subprocess, sys
import numpy as np

mp3 = next((a for a in sys.argv[1:] if not a.startswith('--')), 'narracion.mp3')
ep = os.path.basename(os.getcwd()).split('_')[0]
gdir = '../../guiones'
guion = next(os.path.join(gdir, f) for f in sorted(os.listdir(gdir)) if f.startswith(ep + '_') and f.endswith('.txt'))
renglones = [re.sub(r'\s+', ' ', re.sub(r'\[[a-z ]+\]', ' ', l)).strip() for l in open(guion, encoding='utf-8').read().splitlines()]
renglones = [r for r in renglones if r]

def silabas(txt):
    n = 0
    for w in re.findall(r"[a-záéíóúüñ]+", txt.lower()):
        g = re.findall(r'[aeiouáéíóúü]+', w)
        for v in g:  # hiato: dos vocales fuertes o vocal débil acentuada
            n += 1 + len(re.findall(r'(?<=[aeoáéó])(?=[aeoáéó])|(?<=[aeo])(?=[íú])|(?<=[íú])(?=[aeo])', v))
    return max(n, 1)

sr = 16000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype=np.int16).astype(float) / 32768
hop = 160; fr = len(x) // hop
e = np.sqrt(np.convolve(x ** 2, np.ones(400) / 400, 'same')[::hop][:fr] + 1e-12)
db = 20 * np.log10(e + 1e-9); thr = np.percentile(db, 95) - 32
voz = db > thr
# tramos de voz con pausas de al menos 0.12 s
segs = []; i = 0; T = len(voz) / 100
while i < len(voz):
    if voz[i]:
        j = i
        while j < len(voz) and voz[j]: j += 1
        segs.append([i / 100, j / 100]); i = j
    else: i += 1
fus = []
for s in segs:
    if fus and s[0] - fus[-1][1] < .12: fus[-1][1] = s[1]
    else: fus.append(s)
segs = [s for s in fus if s[1] - s[0] >= .06]
M, N = len(segs), len(renglones)
syl = [silabas(r) for r in renglones]
dur = [b - a for a, b in segs]
rate = sum(syl) / sum(dur)
pausa = [segs[k + 1][0] - segs[k][1] for k in range(M - 1)]
cum = np.concatenate([[0], np.cumsum(dur)])
INF = 1e18
D = np.full((N + 1, M + 1), INF); P = np.zeros((N + 1, M + 1), dtype=int); D[0, 0] = 0
for i in range(1, N + 1):
    for j in range(i, M - (N - i) + 1):
        for k in range(i - 1, j):
            if D[i - 1, k] >= INF: continue
            d = cum[j] - cum[k]; esp = syl[i - 1] / rate
            c = math.log(d / esp) ** 2
            if j < M: c += .35 * math.exp(-pausa[j - 1] / .3)  # cortar en pausas largas
            if D[i - 1, k] + c < D[i, j]: D[i, j] = D[i - 1, k] + c; P[i, j] = k
cortes = []; j = M
for i in range(N, 0, -1): k = P[i, j]; cortes.append((k, j)); j = k
cortes.reverse()
turnos = []; aviso = 0
print(f'{M} tramos de voz · {N} renglones · {rate:.2f} sílabas/s de promedio')
for i, (k, j) in enumerate(cortes):
    a, b = segs[k][0], segs[j - 1][1]; d = cum[j] - cum[k]; r = syl[i] / d
    marca = '!' if (r < 3.2 or r > 8.5) else ' '; aviso += marca == '!'
    print(f'{marca} {i + 1:2d} {a:6.2f}-{b:6.2f} {syl[i]:3d} síl {r:4.1f}/s  {renglones[i][:70]}')
    turnos.append(['gato', round(a, 2), round(b, 2)])
print('renglones' + (f' · {aviso} con velocidad rara: revísalos' if aviso else ' · sin avisos'))

# --- Frases dentro de cada renglón: corte en la pausa real más cercana a lo que predicen las sílabas ---
partir = lambda r: [f.strip() for f in re.split(r'(?<=[.?!])\s+|(?<=\.\.\.)\s+', r) if f.strip()]
frases, ventanas = [], []
for i, (k, j) in enumerate(cortes):
    fs = partir(renglones[i]); ss = [silabas(f) for f in fs]; seg = segs[k:j]
    huecos = [(seg[m][1], seg[m + 1][0]) for m in range(len(seg) - 1)]
    voz_total = sum(b - a for a, b in seg)
    def en_tiempo(v):  # tiempo de voz acumulado → segundo real
        for a, b in seg:
            if v <= b - a: return a + v
            v -= b - a
        return seg[-1][1]
    lim = [(seg[0][0], seg[0][0])]; acc = 0
    for m in range(len(fs) - 1):
        acc += ss[m]; esp = en_tiempo(voz_total * acc / sum(ss))
        cand = [(abs((h0 + h1) / 2 - esp) - .6 * (h1 - h0), h0, h1) for h0, h1 in huecos if lim[-1][1] + .3 < h0 and abs((h0 + h1) / 2 - esp) < 1.2]
        lim.append(min(cand)[1:] if cand else (esp, esp))
    ini = seg[0][0]
    for m, f in enumerate(fs):
        a = ini; b = lim[m + 1][0] if m + 1 < len(lim) else seg[-1][1]
        frases.append(f); ventanas.append(['gato', round(a, 2), round(b, 2)])
        ini = lim[m + 1][1] if m + 1 < len(lim) else b
# subtitulos.mjs alinea cada frase dentro de su ventana; luego turnos.json queda por renglón (lo usa kit_v6: tRen/fRen)
open('guion_frases.txt', 'w', encoding='utf-8').write('\n'.join(frases) + '\n')
json.dump(ventanas, open('turnos.json', 'w'), ensure_ascii=False)
r = subprocess.run(['node', '../../herramientas/subtitulos.mjs', 'guion_frases.txt'], capture_output=True, text=True)
print((r.stdout + r.stderr).strip().splitlines()[-1] if (r.stdout + r.stderr).strip() else 'subtitulos.mjs sin salida')
os.remove('guion_frases.txt')
json.dump(turnos, open('turnos.json', 'w'), ensure_ascii=False)
print(f'subs.json alineado por frase ({len(frases)} frases) · turnos.json por renglón')
