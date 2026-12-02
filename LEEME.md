# El Gato Espacial: cómo usar esta carpeta en Claude Code

## 1. Preparar (una sola vez)
1. Descomprime `gato-espacial.zip` donde quieras, por ejemplo en `C:\Users\<tú>\Proyectos\gato-espacial`.
2. Instala lo que falte:
   - Node.js 18 o superior.
   - Google Chrome.
   - ffmpeg (en el PATH).
   - Las fuentes **Archivo Black** y **Comic Relief** (de Google Fonts).
3. Abre una terminal en la carpeta y ejecuta `npm install`.
4. Abre la carpeta en Claude Code. Claude Code lee `CLAUDE.md` automáticamente; ahí están todas las decisiones del proyecto.

## 2. Primer mensaje sugerido para Claude Code
> Lee CLAUDE.md. Comprueba el entorno: versiones de node, Chrome y ffmpeg, y que estén las fuentes Archivo Black y Comic Relief. Después, desde `episodios/ep03_espacio_sin_traje`, ejecuta `node render.mjs --stills=42.5` y `node portada.mjs`, y muéstrame los resultados para confirmar que todo funciona en mi PC. No renderices videos completos todavía.

## 3. Comandos útiles
| Qué | Dónde | Comando |
|---|---|---|
| Analizar audio nuevo | carpeta del episodio | `node ../../herramientas/analizar_audio.mjs narracion.mp3` |
| Cuadros de prueba | carpeta del episodio | `node render.mjs --stills=5,20,40` |
| Video completo | carpeta del episodio | `node render.mjs --video --chunks=6 --workers=1` |
| Portada | carpeta del episodio | `node portada.mjs` |
| Fotos de perfil | `personaje/` | `node perfil.mjs` |
| Hojas de diseño | `personaje/` | `node hojas.mjs` y `node vestuario.mjs` |

Si Chrome no está en la ruta normal, antes de ejecutar los comandos escribe `set CHROME_PATH=C:\ruta\a\chrome.exe` (en PowerShell: `$env:CHROME_PATH="..."`).

## 4. Qué incluye
- El personaje y sus hojas de diseño, las fotos de perfil y el vestuario.
- Los episodios 1, 2 y 3, cada uno con su código de escenas, su audio de ElevenLabs, su portada y sus tiempos.
- Los guiones v3/v4 de los tres episodios.
- No incluye los MP4 ni los MP3 (están fuera del repositorio). Para regenerar un video, copia su audio de ElevenLabs como `narracion.mp3` en la carpeta del episodio.
