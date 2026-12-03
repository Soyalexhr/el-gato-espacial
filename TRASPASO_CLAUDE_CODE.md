# Traspaso a Claude Code (PC de Señor Alex) — 3 dic 2026

Este archivo junta lo que se hizo en las sesiones en la nube y lo que sigue. El manual técnico completo está en **`CLAUDE.md`**; Claude Code lo lee solo al abrir esta carpeta. Lee los dos antes de cambiar nada.

## Quién y cómo
- El usuario es **Señor Alex**. Respóndele en español claro y directo. Ejecuta y verifica; no te quedes en planes. Sé honesto sobre lo que comprobaste. Cuida el consumo y no actives servicios de pago.
- Al cerrar una tarea, di qué quedó hecho, cómo lo verificaste y qué falta.
- El canal es **@el_gatoespacial** en TikTok y ahora también YouTube. Un gato naranja explica curiosidades. El diseño del gato no se cambia (lo decidió él); solo se agregan trajes.
- Él se encarga de la música, de los horarios de publicación y de generar las voces en ElevenLabs (voz Brian, Eleven v4).

## Estado actual
- **Episodios producidos: 1–28.** La tabla está en `CLAUDE.md`. Los EP19–EP28 se hicieron el 2 dic con el **kit v6**: 10 videos a 60 fps, cada uno con portada y descripción, todos verificados (duración igual al audio, cuadros completos, −14 LUFS).
- **Descripciones y fuentes** de cada episodio: `guiones/descripciones_tiktok.md`.
- **Guiones** del EP19 al EP28 en un solo archivo: `guiones/GUIONES_EP19-EP28.md`.
- **Cometa (compañero) está en pausa.** El doblaje del EP17 salió mal porque se adivinó por timbre qué voz era cuál. Si vuelve, hay que pedir un MP3 por voz o por renglón.
- **Audios y videos no van en Git.** Señor Alex los tiene. Para volver a renderizar un episodio, coloca su `narracion.mp3` en la carpeta del episodio.

## Herramientas clave (detalle en `CLAUDE.md`)
- `herramientas/alinear_turnos.py` sincroniza el guion con el audio real; lo llamas después de `analizar_audio.mjs`. **Necesita Python 3 y numpy** (`pip install numpy`). Revisa además el «¡Miau y fuera!» final: en tres episodios quedó tarde y se corrigió a mano.
- `compartido/kit_v6.js` ofrece `episodioV6()`, `mitoV6()`, `tPal()`, `tRen()` y `fRen()`. Los `escenas.js` del EP19 al EP28 son los ejemplos que conviene copiar.
- `herramientas/render_ep.mjs` acepta `--stills=`, `--revisar`, `--video --fps=60` y `--portada`. **Reutiliza las partes `out/parte_*`**: bórralas si cambias escenas o subtítulos.

## Lo que sigue (pendiente)
1. **Montar el render en la PC.** La PC tiene Ryzen 9 9900X (12 núcleos / 24 hilos), RTX 5070 de 12 GB, 16 GB de RAM DDR5 y un SSD NVMe de 1 TB, con Windows.
   - Revisa que estén instalados Node 18 o más nuevo, Google Chrome, ffmpeg, Python 3 con numpy y las fuentes **Archivo Black** y **Comic Relief**. Después corre `npm install` en la raíz.
   - Prueba con el EP25 (31 s; pídele a Señor Alex su `narracion.mp3`) usando `--workers=6` y mide el tiempo real. En la nube, 1 worker tardaba ~7–8 min por cada 50–60 s de video a 60 fps; en esta PC se estima 1–2 min, pero hay que medirlo.
   - La RAM (16 GB) es el límite: cada worker con Chrome usa ~400–700 MB. Empieza con 6.
   - Opcional: probar `h264_nvenc` (la RTX 5070) en la codificación de `render_ep.mjs`. Hoy usa libx264. Cuida que la calidad no baje.
2. **Video largo para YouTube (~10 min).** Ya se le propusieron tres caminos; está pendiente que elija:
   - a) **Recopilación** de los EP18–EP28 (~9.5 min) en horizontal 1920x1080, con transiciones y capítulos. Es lo recomendado para empezar: barato y no gasta ElevenLabs.
   - b) **Video original con capítulos** (~1,400–1,500 palabras, ~80–100 escenas).
   - c) **Serie larga mensual.**
   - Hace falta un **modo horizontal** en el render: gato a un lado y diagrama grande al otro; los fondos de 1080x1920 se escalan y recortan. Haz primero una prueba de 30 s.
   - En YouTube, sube los subtítulos como **.srt** generados desde `subs.json`, en lugar de quemarlos.
   - Para el video original, el guion va en capítulos de 1–2 min y lo escribes con las mismas reglas (gancho primero, etiquetas en inglés, números con letra, datos verificados con fuentes).
3. **Rehacer el EP17 (bostezos) sin Cometa**, con un guion nuevo solo para el gato.
4. Ideas pendientes: sueños, piel de gallina, ¿Verdad o mentira? espacial y «Dato rápido» de 20–30 s.

## Cómo arrancar en la PC
```powershell
git clone https://github.com/Soyalexhr/el-gato-espacial.git
cd el-gato-espacial
npm install
pip install numpy
```
Después abre Claude Code en esa carpeta.
