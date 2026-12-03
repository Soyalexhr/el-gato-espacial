# El Gato Espacial: instrucciones para Claude Code

Responde en español claro y directo, y llama al usuario **"Señor Alex"**. Distingue lo comprobado de lo propuesto. No afirmes renders, pruebas ni archivos sin evidencia. Trabajas en su PC con Windows.

## Qué es este proyecto
Canal de TikTok **@el_gatoespacial**: videos verticales de 60 a 90 s donde un gato astronauta explica datos y curiosidades. Empezó con medicina, pero **no es solo de medicina**: el canal abarca cualquier tema (espacio, cuerpo, ciencia, etc.).

- Biografía: «🐱🚀 Gato astronauta que resuelve tus dudas / Datos y curiosidades de todo el universo 👇»
- Voz: ElevenLabs, voz «Brian CM – Young LATAM Spanish Narrator», modelo **Eleven v4** (o v3).

## Personaje (`personaje/gato.mjs`)
- Gatito atigrado **naranja** (`#E9914F`), estilo pintado a mano: contorno de tinta `#2B2530` que "hierve" (filtros `wob1`–`wob4`, que cambian 10 veces por segundo), colores planos y nada de negro o blanco puros.
- `cat({ look, fur:'orange', eye, mouthT, brow, arms, emoteT, steth, tilt, filter })`
  - **look**: `astro` (traje base con casco de burbuja), `doctor` (bata, espejo frontal y estetoscopio), `cosmic` (sin traje, con pelaje de estrellas), `explorer` (salacot, chaleco y binoculares → Misión: animales), `scientist` (bata blanca, goggles y tubo de ensayo → ciencia) o `pajamas` (pijama de estrellas y gorro de dormir → sueño y noche). `steth:true` añade el estetoscopio al astronauta («misión médica»). Usa `fur:'orange'` con `doctor` y `cosmic`. Nuevos (kit v2): `detective` (gorra de cazador y gabardina → ¿Verdad o mentira?), `diver` (visor, snorkel y aletas → océano), `chef` (gorro y filipina → comida), `sport` (cinta y camiseta 1 → músculos y ejercicio) y `winter` (gorro de pompón, bufanda y chamarra → frío y polos).
  - **eye**: open, happy, closed, big, up, wink, star, half
  - **mouthT**: w, open, o, flat, sad, smirk, wavy, tongue (y para la boca sincronizada: e, i, u, mm)
  - **brow**: angry, sad, raised, skeptic
  - **arms**: down, up, chin, wave, hips, shrug, point (señala hacia arriba a la derecha), pointL (señala a la izquierda)
  - **emoteT**: sparkles, idea, question, exclaim, dots, sweat, hearts, zzz, check, cross, half
- Siempre es el **mismo gato naranja**; solo cambia el traje según el tema. El gato gris azulado del diseño B es **Cometa**, el compañero (kit v5).
- Para demostraciones peligrosas se usa un **maniquí de prueba**, nunca el gato sufriendo (ver `dummy()` en el episodio 3).

## Series
- **¿Verdad o mentira?**: 3 mitos por episodio, con sellos ¡MENTIRA! / ¡VERDAD! / ¡A MEDIAS!. Mezclar las respuestas para que no sea predecible.
- **Misión: dentro del cuerpo**: cómo funciona el cuerpo. Fondo rojo con transición circular para "entrar".
- **Misión: espacio**: datos del espacio. Traje de astronauta.
- Cierre fijo: «¿Qué otra misión quieres ver? Déjalo en los comentarios. ¡Miau y fuera!» con el gato saliendo volando.

## Escenarios y utilería listos (`compartido/`)
- `escenarios.js` tiene fondos de 1080x1920 que son funciones del tiempo: `selva(t)`, `oceano(t)`, `dormitorio(t)`, `marte(t, atardecer0a1)`, `venus(t)`, `cieloTierra(t, atardecer0a1)`, `laboratorio(t)`, `cocina(t)`, `nieve(t)`, `sistemaSolar(t)`, `consultorio(t)`, `espacioProfundo(t, variante)` y `cuerpoVivo(t)` (kit v3), `polarNoche(t)` (noche polar con aurora verde) y `desiertoNoche(t)` (desierto del norte de México con aurora roja) (cruz verde de primeros auxilios: no usar la cruz roja, es un emblema protegido). El fondo espacial y el del cuerpo están en `base.js` (`fondo(t)`) y en `compartido/episodio.js` (`cuerpo(t)`).
- `utileria.js` tiene: `gatoPerfil(t,pose)`, `pez(col,t)`, `avestruz(t,cabezaEnTierra)`, `pulpo(t,corazones)`, `pulmonesDiafragma(inflado,hipo)`, `termometro(nivel)`, `termostatoCerebro(valor)`, `despertador(hora,t,sonando)`, `cama()`, `regla(marca)`, `columna(comprimida)`, `planeta('tierra'|'venus'|'marte'|'sol'|'luna', r, t)`, `filete(t)`, `nariz(t)` y `lupa()`. Nuevos: cuerpo → `globuloRojo(r)`, `plaqueta(r,seed)`, `globuloBlanco(r,t)`, `bacteriaProp(r,t)`, `cerebroProp(brillo)`, `corazonProp(latido)`, `estomagoProp(lleno)`, `ojoProp(mirada)`, `diente(sano)`, `hueso()`, `estornudo(t,k)`; ciencia → `microscopio()`, `matraz(col,t)`, `adn(t,h)`, `celula()`, `iman()`, `foco(encendido)`; espacio → `cohete(t,fuego)`, `agujeroNegro(t)`, `aurora(t,w)`, `estacionEspacial()`, `satelite(t)`; objetos → `relojProp(t,vel)`, `celularProp()`, `libro(col)`, `manzana()`, `vasoAgua(nivel)`. Los nombres con «Prop» evitan choques con funciones de episodios anteriores: **no declares en un episodio un `const` con el nombre de una función compartida** (da SyntaxError).
- **`utileria_hd.js` (utilería detallada, se carga sola con `render_ep.mjs`)**. Todas centradas en (0,0); muchas se animan con `t`:
  - Planetas: `planetaHD(nombre, r, t)` con `sol`, `mercurio`, `venus`, `tierra` (los continentes giran), `luna`, `marte`, `jupiter` (la Gran Mancha Roja gira), `saturno` (anillos por delante y por detrás), `urano`, `neptuno`, `pluton` (con su corazón). `lunaFase(f, r, t)`: 0 nueva, .25 cuarto creciente, .5 llena, .75 menguante.
  - Espacio: `cometa(t, r)`, `asteroide(semilla, r, t)`, `galaxia(t, r)`, `nebulosa(t, r)`, `estrellaHD(t, r, col)`, `telescopio(ang)`, `roverMarte(t)`, `constelacion(k, t)` (las líneas se dibujan con k de 0 a 1; por defecto, la Osa Mayor).
  - Cuerpo: `corazonHD(t, lpm)` (late), `pulmonesHD(t, periodo)` (respira, con bronquios), `cerebroHD(t, foco, colores)` (lóbulos; `foco` = frontal, parietal, occipital, temporal, cerebelo o tronco, y el resto se pone gris), `ojoHD(t, mirada, pupila, color)`, `ojoCorte(t, luz)`, `rinon()`, `higado()`, `digestivo(t)` (un bocado recorre el tubo), `craneo()`, `esqueleto(t)`, `neurona(t)` (señal que viaja), `musculo(c)` (0 relajado → 1 contraído), `pielCapas(t)`, `oidoHD(t)` (ondas de sonido), `dienteCorte(caries)`, `vasoSanguineo(t, w)` (los glóbulos fluyen), `virusProp(t, r)`, `anticuerpo()`, `celulaHD(t)`, `siluetaHumana(t, foco)` (órganos en su lugar; foco = cerebro, pulmones, corazon, higado, estomago, intestinos, rinones o vejiga).
  - Ciencia: `atomo(t, n)`, `moleculaAgua(t)`, `prismaHD(t)`, `ondaHD(t, 'luz'|'sonido', w, col)`.
  - Agujero negro (ep14): `agujeroNegroHD(t, r, { disco, luz, horizonte, tilt })` (disco que gira y se curva por encima; `luz` = rayos que caen; `horizonte` = borde marcado), `maniqui(t, estira, rojo, mareado)` (maniquí de prueba: 0→1 se estira como espagueti y se pone rojo), `mallaEspacio(t, prof)` (espacio-tiempo que se hunde), `espagueti(t)` y `ciudadProp(w)`.
  - Auroras (ep15): `vientoSolar(t, w, h)`, `magnetosfera(t, R, k)` (campo magnético; el viento solar lo rodea y con k→1 entra por los polos), `auroraPolar(t, r, polo, col, tam)` (óvalo sobre cualquier planeta; tam .35 normal → .8 tormenta), `capasAtmosfera(t, w, h, fase)` (alturas y colores: 1 verde, 2 + rojo, 3 + nitrógeno), `letreroNeon(t, txt, col)` y `eyeccionSolar(t, k, d)` (tormenta solar que viaja).
  - **`rotulo(t, a, b, x0, y0, x1, y1, 'TEXTO', color, tamaño)`**: línea que señala una parte en (x0,y0) y escribe el nombre en (x1,y1), en coordenadas de pantalla; el texto nunca se sale del cuadro.
  - Catálogo: `compartido/muestras/00_hd_planetas.png`, `00_hd_espacio.png`, `00_hd_cuerpo.png`, `00_hd_cuerpo_ciencia.png` y dos ejemplos a tamaño real (`00_hd_ejemplo_cuerpo.png`, `00_hd_ejemplo_espacio.png`). `node herramientas/catalogo.mjs --solo-hd` regenera solo estas hojas.
- Para usarlos en un episodio, carga en el HTML de `render.mjs`, en este orden: `gato.mjs` (sin export) → `base.js` → `escenarios.js` → `utileria.js` → `epNN.js`.
- Catálogo visual: `node herramientas/catalogo.mjs` (desde la raíz) regenera `personaje/out/05_vestuario_completo.png` (11 trajes), `personaje/out/06_tamanos_del_gato.png` (posiciones POS), `compartido/muestras/00_escenarios.png` (11 fondos), `00_utileria.png`, `00_utileria_2.png` y un escenario de muestra por fondo.

| Idea | Escenario | Traje | Utilería |
|---|---|---|---|
| ¿Por qué los gatos caen de pie? | selva | explorer | gatoPerfil |
| ¿Por qué ronronean? | selva o dormitorio | explorer | gatoPerfil, nariz/lupa |
| ¿Verdad o mentira? Animales | oceano / selva | explorer | pez, avestruz, pulpo |
| ¿Por qué nos da hipo? | cuerpo (ep02) | doctor | pulmonesDiafragma |
| ¿Qué pasa cuando te da fiebre? | dormitorio | pajamas → doctor | termostatoCerebro, termometro |
| ¿Qué pasa si no duermes? | dormitorio | pajamas | cama, despertador |
| Un día en Venus dura más que un año | venus | astro | planeta(venus/sol) |
| ¿A qué huele el espacio? | espacio (base) | astro | filete, nariz |
| Cielo azul / atardecer azul en Marte | cieloTierra + marte | scientist → astro | planeta(sol/marte) |
| Más alto en la mañana | dormitorio | pajamas | columna, regla |

## Kit v2 (desde el ep14): `episodios/_plantilla/escenas.js`
Copia `episodios/_plantilla/` como `episodios/epNN_tema/` y rellena lo marcado con ►. Con `v2: true` el episodio activa:
- **Tamaños del gato** con `POS` (`compartido/episodio.js`): `intro` [540,1090,2.0] gancho/presentación · `primerPlano` [540,1110,2.7] reacción fuerte · `centro` [540,1140,1.6] preguntas y cierre · `presentador` [205,1560,1.05] junto a un diagrama · `esquina` [190,1610,.9] diagrama enorme · `asomado` [880,1840,1.7] · `fuera`. En `stage`: `[t, ...POS.presentador]`.
- **Gestos naturales**: parpadeo irregular, cejas arriba cuando el subtítulo es pregunta, saltito en los picos de voz, brazo `point`.
- **Subtítulos quemados**: `node ../../herramientas/subtitulos.mjs` (desde la carpeta; encuentra solo `guiones/epNN_*.txt`) escribe `subs.json` (bloques de ≤6 palabras alineados a las pausas reales) y `frases.txt` (tiempo de cada frase, úsalo para llenar `T`). `subtitulos(t)` los dibuja en Archivo Black, en 2 renglones si hace falta, y se colocan solos: y≈1500 con el gato grande, y≈1230 cuando explica pequeño.
- **Gancho del primer cuadro**: `gancho(t, fin, línea1, línea2)` ya visible en t=0.
- **Cámara**: `conCamara(t, [[t, zoom, x, y], ...], escena)` (empujes y paneos suaves; aplícala al fondo y al gato, no a los textos). **Transición**: `barrido(t, tCambio, color)`.
- **Contraste**: `panel(t, a, b, y0, y1)` detrás de cada diagrama. `etiqueta` se encoge sola si no cabe (mínimo 48 px; si no alcanza, el render imprime «AVISO: Texto demasiado largo»). Regla: 56 px o más y ~5 palabras por etiqueta.
- **Progreso**: `progreso(t)` (barra arriba) y `contador(t, a, b, n, 3)` para ¿Verdad o mentira?. `etiquetaSerie` sale más grande en v2.
- **Efectos de sonido**: `EP.sfx = [[t, 'nombre', volumen], ...]` con `compartido/sfx/`: pop, whoosh, sello, ding, brillo, boing, tic, acierto, error (sintetizados, sin licencias). `render_ep.mjs` los mezcla por debajo de la voz.
- **Vista previa rápida**: `node ../../herramientas/render_ep.mjs --hasta=15` → `out/preview.mp4` (con subtítulos y efectos) antes del render completo.
Los ep04–13 no usan v2 y se ven igual que antes.
- **Demo de todo el kit**: `episodios/_demo_kit/escenas.js` (30 s sin narración: trajes, escenarios, planetas, cuerpo, ciencia, ¿Verdad o mentira?, cierre). Es el mejor ejemplo para copiar. Para renderizarlo hace falta un `narracion.mp3` mudo de 30 s (`ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 30 narracion.mp3`); su `amp.json` y `subs.json` son de prueba. `contador()` acepta posición: `contador(t, a, b, n, 3, x, y)`.

## Kit v3 (desde el ep16): `episodios/_plantilla/escenas.js` (base de todo lo nuevo; se usa junto con el kit v5)
Plantilla corta (30–45 s): `episodios/_plantilla_dato_rapido/`. Demo de todo: `episodios/_demo_v3/` (render: `--video --fps=60`). `compartido/kit_v3.js` (se carga solo).
- **Gato vivo** `gatoVivo(t, EP)`: llega con rebote, se estira al moverse, se inclina hacia donde va, respira, parpadea, sube cejas en preguntas y salta en los picos de voz. `EP.reacciones = [[t, dur, 'primerPlano', {eye, mouthT, arms, emoteT}]]` = reacción en primer plano (1–2 por video, cuando no hay diagrama).
- **Subtítulos karaoke** `subtitulosKaraoke(t)`: la palabra que se dice se pinta de amarillo y las de `EP.claves` en azul. `subtitulos.mjs` ahora corta en bloques de ≤5 palabras, en comas y nunca después de «de, la, un, que...» (`--max=N`).
- **Cámara viva** `camaraViva(t, K, escena)`: deriva lenta continua + pequeño acercamiento al inicio de cada frase.
- **Bloques** `bloque(t, a, b, contenido, y0, y1)`: recuadro y contenido entran y salen juntos con rebote (adiós recuadros vacíos). `flotar(t, prop)` mantiene la utilería en movimiento; `estallido(t, t0, x, y)` chispas al aparecer algo; `destello(t, t0)` para el dato sorprendente; `contarNumero(t, ta, tb, de, a)` números que cuentan.
- **Textos legibles**: `etiquetaGrande` (mínimo 56 px, con fondo) y `nota` (mínimo 44 px, con fondo); `tituloVivo` con rebote.
- **Fondos con profundidad**: `espacioProfundo(t, 'nebulosa'|'galaxia'|'orbita')` y `cuerpoVivo(t)` (capas que se mueven; dejan libre la esquina de los botones de TikTok). Ya no usar `fondo(t)` en todo el video.
- **Cierre corto** `cierreCorto(t, t0, fin, ...)` (≈3 s) y **bucle** `bucle(t, fin, cuadro(0))`: el final se funde con el primer cuadro para que el video se repita sin corte.
- **Efectos automáticos** `sfxAuto({ barridos, pops, dings, brillos, tics, sellos, boings })`.
- **Audio**: con `EP.v3`, `render_ep.mjs` normaliza a **−14 LUFS y picos de −1 dB** (antes salía a −21/−22). `EP.normalizar = false` lo desactiva (por ejemplo, sin voz).
- **Revisión automática**: `node ../../herramientas/render_ep.mjs --revisar` → avisa si el primer cuadro no tiene gancho o gato grande, si hay tramos de más de 5 s sin cambios y textos de menos de 40 px. Correrla antes del render y dejarla sin avisos.
- **Fluidez**: `--video --fps=60` (o `--hasta=15 --fps=60`) anima a 60 cuadros por segundo; tarda el doble (≈4 min por cada 30 s en la nube).

## Kit v4 (diciembre 2026): mundos, trajes, vehículos, objetos y efectos nuevos
Se carga solo con `render_ep.mjs` (orden: …kit_v3 → `escenarios_v4.js` → `utileria_v4.js` → `vehiculos.js` → `kit_v4.js`). Catálogo completo: `node herramientas/catalogo_v4.mjs` (o `--solo=escenarios,utileria,trajes,vehiculos,efectos`). Demo de 30 s: `episodios/_demo_v4/`.
- **50 escenarios** (`compartido/escenarios_v4.js`, lista `ESCENARIOS_V4`; hojas `compartido/muestras/v4_escenarios_01–05.jpg`). Suelo en y≈1500. Naturaleza: `bosquePinos, playa, arrecife, abismo, cueva, volcan, glaciar, cuevaHielo, montanas, sabana, dunas, tormenta, arcoiris, campoFlores, granja, cascada, pantano, bosqueOtono, bosqueNoche, sobreNubes`. Lugares: `ciudadDia, ciudadNoche, salonClases, biblioteca, museo, hospital (cruz verde), gimnasio, estadio, supermercado, parqueJuegos, taller, observatorio, carretera (se desplaza), calleMexicana, escenarioShow (ideal ¿Verdad o mentira?), prehistoria`. Cuerpo: `alveolos, estomagoDentro, redNeuronal, intestinoDentro, bocaDentro, huesoDentro, celulaDentro, arteriaTunel, vistaMicroscopio`. Espacio: `lunaSuperficie, estacionInterior, anillosSaturno, superficieSol, rejillaFuturo`.
- **21 trajes nuevos** (en `personaje/gato.mjs`, objeto `TRAJES2`; hoja `personaje/out/v4_trajes.png`): `pirata, bombero, mago, vaquero, ninja, rey, caballero, superheroe, piloto, mecanico, granjero, profesor, arqueologo, obrero, artista, mariachi, luchador, dino, robot, faraon, surfista`. Se usan igual: `cat({ look: 'mariachi', ... })` o `EP.look`. **No uses `constructor` como nombre de traje** (choca con una propiedad interna de JavaScript; por eso se llama `obrero`).
- **+160 objetos** (`compartido/utileria_v4.js`, lista `UTILERIA_V4`; hojas `v4_utileria_<grupo>.png`): cuerpo (`manoHD, pieHD, orejaHD, labiosHD, lenguaHD, rodillaHD, columnaHD, pancreasHD, vejigaHD, tiroidesHD, huellaDactilar, bostezoBoca`…), salud (`estetoscopioHD, curitaHD, botiquinHD, cubrebocasHD, cepilloDientes, jabonEspuma, termometroHD`…), herramientas, ciencia y tecnología (`laptopHD, celularHD, robotProp, adnHelice, moleculaCO2, prismaLuz, iman2Polos`…), frutas, verduras, comida mexicana y general (`tacoHD, tamalHD, panConcha, eloteHD, chileHD`…), objetos, animales y naturaleza. Muchos se animan con `t`.
- **13 vehículos** (`compartido/vehiculos.js`; hoja `v4_vehiculos.png`): `carrito, convertible, avioneta, cohete, ovni, submarino, globo, helicoptero, velero, patineta, scooter, tren, jetpack`. `enVehiculo(t, tipo, gestos)` dibuja el vehículo con el gato montado (sigue gesticulando). `viaje(t, [[t0,x,y,escala],[t1,x,y,escala]], tipo, gestos)` lo cruza por la pantalla, lo voltea según la dirección y lo inclina. Mientras el gato va en vehículo, no dibujes `gatoVivo` (ver `_demo_v4`).
- **Efectos** (`compartido/kit_v4.js`; hoja `v4_efectos.jpg`): clima y partículas `lluvia, nevada, confeti, hojasCaen, burbujasSuben, corazonesFlotan, polvoMagico, humoPuff`; énfasis `lineasVelocidad, ondaExpansiva, onomatopeya('¡ZAS!'), resaltar, subrayar, flechaAnimada, estrellasMareo, chispaElectrica, flashPantalla, vinetaColor, rayosFondo`; datos `temporizador, barrasComparar, pantallaDividida (VS), lupaZoom, contadorGrande`; transiciones `irisCierre, persiana, zoomGiro, cortinaDiagonal` (dibújalas al final, encima de todo).
- **Estilo del gato:** Señor Alex revisó 10 propuestas de estilo (dic 2026) y decidió **quedarse con el gato actual**. No cambiar su diseño; solo se agregan trajes.
- Comprobación de nombres: antes de agregar funciones compartidas, revisa que no choquen con nombres declarados en `episodios/*/` (por ejemplo, `iris` ya existía en `episodio.js`; la transición nueva se llama `irisCierre`).

## Kit v5 (diciembre 2026): mejoras de contenido — USAR EN TODO VIDEO NUEVO (`EP.v5 = true`)
`compartido/kit_v5.js` (se carga solo). Demo: `episodios/_demo_v5/` (25 s; necesita un `narracion.mp3` mudo de 25 s: `ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 25 narracion.mp3`). Los episodios anteriores no cambian (todo depende de `v5: true`).
- **Plantillas:** `_plantilla_corta/` (**45–60 s, la de uso normal**), `_plantilla_respuesta/` (20–30 s, para «Responder con video» a un comentario; deja libre la franja y 250–620 para la burbuja que pone TikTok), `_plantilla/` (larga, 75–90 s, ocasional) y `_plantilla_dato_rapido/` (30–40 s).
- **Boca por vocales:** con `v5` la boca forma a/e/i/o/u y cierra en m/b/p usando los tiempos de `subs.json` (formas nuevas en `gato.mjs`: `mouthT` `e`, `i`, `u`, `mm`).
- **Cometa (compañero) — EN PAUSA desde el ep18:** en el ep17 el doblaje quedó mal (se adivinó por timbre qué parte del audio era de cada voz y salió al revés). Mientras Señor Alex no diga otra cosa, los videos son solo con el gato naranja. Gato gris azulado (`fur: 'bluegrey'`) que pregunta y se cree los mitos. `EP.companero = { stage, look, mood, habla: [[a,b]], mira: 'izq', nombreDesde, nombreHasta }` y `companeroVivo(t, EP)` antes de `gatoVivo`. Mientras habla Cometa, el gato naranja cierra la boca. `globoDialogo(t, a, b, 'texto', x, y, px, py)` = globo de cómic con cola hacia (px, py); cabe ~15 letras por renglón.
- **Participación:** `comentaTuRespuesta(t, a, b, y)` («¡COMENTA TU RESPUESTA!» con cuenta 3-2-1) y `...ticsCuenta(a, b)` en `sfx`. En ¿Verdad o mentira? va entre la pregunta y el sello (2–3 s); en los cortos, al final con una pregunta al público.
- **Reacciones exageradas:** `REACCION.sorpresa|mente|risa|asco|susto|duda|orgullo|amor` (gestos para `mood` o `reacciones`), `efectoReaccion(t, t0, tipo, x, y)` (¡¿QUÉ?!, ¡BOOM!, JA JA, ¡GUÁCALA!, ¡AAAH!, ¿EH?, brillos, corazones) y `EP.sacudidas = [[t, dur]]` (el gato tiembla).
- **Credibilidad y series:** `fuente(t, a, b, 'NASA')` (pastilla «Fuente: …» unos 2 s antes del cierre) y `etiquetaMision(t, a, b, 'MISIÓN: ESPACIO', 17, color)` → «MISIÓN: ESPACIO #17» (y en la portada: `portadaBase(fondo, 'MISIÓN: ESPACIO #17', …)`).

## Kit v6 (ep19+): sincronía comprobada y episodios por configuración — USAR EN TODO VIDEO NUEVO
- **Tiempos:** desde la carpeta del episodio, `node ../../herramientas/analizar_audio.mjs narracion.mp3` y luego **`python3 ../../herramientas/alinear_turnos.py`** (en lugar de llamar a `subtitulos.mjs` directo). Reparte cada renglón del guion sobre los tramos de voz reales comparando sílabas con duración, corta las frases en la pausa más cercana y llama a `subtitulos.mjs` por frase. Deja `turnos.json` por renglón y `subs.json` por frase. Imprime la velocidad de cada renglón (lo normal es 4–8 sílabas/s; revisa los marcados con «!»). Probado contra el ep18 verificado a mano: los 10 cortes coinciden.
- **Revisa el cierre:** en el ep20, el ep24 y el ep28, «¡Miau y fuera!» quedó en el último tramo cuando en realidad empezaba antes (tiene una pausa en medio). Se detecta comparando el sonido del final con el «¡Miau y fuera!» de otro episodio (distancia DTW-MFCC; la mejor coincidencia gana con margen claro) y se corrige a mano en `subs.json`.
- **`compartido/kit_v6.js`** (se carga solo; `render_ep.mjs` ahora también pasa `window.TURNOS`): `tPal('frase', n, desde)` = segundo en que se dice una palabra o frase; `tRen(i)`/`fRen(i)` = inicio/fin del renglón i (0 = gancho). `episodioV6(C)` arma `EP` y `portada` a partir de `tramos` (fondo, traje, posición, gesto y dibujo de cada parte), con gancho, etiqueta de serie, barridos, efectos, fuente, cierre y bucle automáticos. `mitoV6(t, m)` dibuja un mito completo de ¿Verdad o mentira? (tarjeta, pregunta, «¡Comenta tu respuesta!», sello y explicación). Ejemplos: ep19–ep28 (`escenas.js` de 40–80 líneas cada uno).
- Avisos de `tPal` (palabra no encontrada) salen en el render como «AVISO».
- **Ojo al volver a renderizar:** `render_ep.mjs --video` reutiliza las partes que ya existen (`out/parte_60fps_NN.mp4`). Si cambias `escenas.js` o `subs.json`, **borra `out/parte_*` antes**; si no, sale el video viejo (pasó con el ep21). Si un render se corta, la última parte puede quedar incompleta: bórrala o verifica el número de cuadros del MP4 final (duración × fps).

### Personalidad del gato (para guiones)
- Curioso, exagerado y entusiasta; explica como amigo, no como maestro. Le encanta el atún.
- Frases fijas: saludo «¡Hola, terrícolas! Aquí el Gato Espacial» · sorpresa **«¡Por mis bigotes!»** · dato clave **«Dato miau-ravilloso:»** · cierre «¡Miau y fuera!».
- Chiste recurrente: medir cosas en **latas de atún** («pesa como trescientas latas de atún»).
- **Cometa** se cree todos los mitos y hace la pregunta que haría el público; el gato lo corrige con cariño. Sus líneas van en otra voz de ElevenLabs. En el guion, cada línea de Cometa empieza con `[cometa]` (minúsculas, para que `subtitulos.mjs` la ignore) y Señor Alex genera esas líneas con la otra voz y une el audio.
- Formatos y largo del guion: corto 45–60 s ≈ **110–140 palabras** (por defecto); respuesta a comentario 20–30 s ≈ 50–70; dato rápido 30–40 s ≈ 70–90; largo 75–90 s ≈ 200–220 (solo temas que lo pidan).
- Temas: dar más peso a cuerpo, animales y vida diaria (son los que más vistas tienen), sin dejar el espacio.
- **Audio con dos voces (cuando vuelva Cometa):** pedir **un MP3 por voz o un MP3 por renglón**, con nombres que digan quién habla y en qué orden. **No adivinar las voces por timbre ni por pausas** (falló en el ep17). Con los archivos separados, `ordenar_dialogo.mjs cortes.json` arma `narracion.mp3` y `turnos.json`; `subtitulos.mjs` alinea cada renglón dentro de su turno y los tramos «cometa» van a `EP.companero.habla`.
- Fuentes: anotarlas en `guiones/descripciones_tiktok.md` junto a la descripción, no dentro del guion (el guion lo lee `subtitulos.mjs`), y mostrar la principal con `fuente()`.

## Flujo de cada episodio
1. **Tema y datos.** Verifica cada dato con fuentes (web) antes de escribir. Nada de consejos de tratamiento. Si una cifra varía entre fuentes, usa una formulación prudente.
2. **Guion para ElevenLabs** (`guiones/epNN_..._eleven_v3_v4.txt`): **solo la versión v3/v4** con etiquetas de expresión en inglés (`[excited]`, `[curious]`, `[serious]`, `[playful]`, `[laughs]`, `[whispers]`, `[short pause]`, `[pause]`). Números escritos con letra. Unas 200–220 palabras (la voz va a unas 2.35–2.55 palabras/s: 220 palabras dieron 94 s en el ep14). **Pasarse unos segundos de 90 s no importa** (lo confirmó Señor Alex); lo importante es que todo quede bien sincronizado con el audio real.
   - **Estructura obligatoria (desde el ep14): primero el GANCHO, después la presentación.** Los primeros 2–3 s son una frase que atrape: un dato sorprendente, una pregunta directa o una contradicción («Tu cerebro se limpia solo... pero solo si haces esto.», «En Venus cumplirías años antes de que termine el día.»). Justo después va la presentación corta: «¡Hola, terrícolas! Aquí el Gato Espacial» y la misión. El gancho no debe revelar la respuesta completa: la promete.
3. **Audio.** Señor Alex genera el MP3 en ElevenLabs y lo pasa. Cópialo como `episodios/epNN_.../narracion.mp3`. **Los audios y los videos no se suben a Git** (`.gitignore` los excluye); se guardan en Drive u OneDrive. `amp.json` sí se versiona, así que las escenas y las portadas se pueden regenerar sin el audio, pero para el MP4 final hace falta volver a poner `narracion.mp3`.
4. **Tiempos.** Desde la carpeta del episodio: `node ../../herramientas/analizar_audio.mjs narracion.mp3` y luego `node ../../herramientas/subtitulos.mjs`. Escribe `amp.json` (boca sincronizada) e imprime las pausas. Asigna cada frase del guion a su tramo entre pausas.
5. **Escenas** (`epNN.js`): copia la estructura de un episodio anterior. `STAGE` (posición y escala del gato en el tiempo), `MOOD` (emoción por tramo) y `draw(t)` como **función pura del tiempo**. **El primer cuadro (t=0) ya muestra al gato y el texto del gancho en grande**: nada de pantalla vacía ni gato entrando desde abajo, porque TikTok decide en el primer segundo. El gato va al centro en el gancho, las preguntas y el cierre, y abajo a la izquierda `(190,1610,.9)` durante los diagramas. Los textos clave deben quedar dentro de la zona segura de TikTok (y entre 200 y 1400, lejos del borde derecho bajo).
6. **Revisión.** `node render.mjs --stills=t1,t2,...` en los momentos con más elementos; mira los cuadros y corrige encimados o cosas pequeñas.
7. **Render.** `node render.mjs --video --chunks=6 --workers=1`. Sale `out/gato_espacial_epNN_....mp4` en 1080x1920, 30 fps, H.264 + AAC. Verifica con ffprobe (duración igual al audio, número de cuadros) y que se decodifique completo (`ffmpeg -v error -i X -f null -`). Revisa una tira de cuadros del MP4 final.
8. **Portada** (`portada.mjs`, 1080x1920): etiqueta de la serie arriba, título grande y el gato. Revisa el recorte central 3:4 (y 240–1680) de la cuadrícula de TikTok.
9. **Descripción**: máximo **5 hashtags**, siempre `#ElGatoEspacial` + el de la serie + el del tema + uno específico + `#DatosCuriosos`.

## Estructura
```
lib/chrome.mjs           localiza puppeteer-core y Chrome (o la variable de entorno CHROME_PATH)
herramientas/            analizar_audio.mjs, subtitulos.mjs, ordenar_dialogo.mjs, render_ep.mjs, catalogo.mjs, catalogo_v4.mjs
lib/audio.mjs            lectura del MP3 (amplitud por cuadro y pausas)
compartido/sfx/          efectos de sonido .wav (sí se versionan)
episodios/_plantilla*/   _plantilla_corta (45–60 s, por defecto), _plantilla_respuesta (20–30 s), _plantilla (larga) y _plantilla_dato_rapido
personaje/               gato.mjs (incluye TRAJES2), hojas.mjs (propuestas y emociones), vestuario.mjs, perfil.mjs, out/
compartido/              base.js, escenarios.js, utileria.js, utileria_hd.js, episodio.js, kit_v3.js, escenarios_v4.js, utileria_v4.js, vehiculos.js, kit_v4.js, kit_v5.js, bg.png, grain.png, muestras/
guiones/                 guiones v3/v4 de cada episodio
episodios/epNN_*/        epNN.js|escena.js, render.mjs, portada.mjs, amp.json, narracion.mp3, out/
```
`render.mjs` y `portada.mjs` se ejecutan **desde la carpeta del episodio**.

## Requisitos (Windows)
- Node 18 o superior; `npm install` en la raíz (instala puppeteer-core).
- Google Chrome instalado (o `CHROME_PATH`).
- `ffmpeg` en el PATH.
- Fuentes **Archivo Black** y **Comic Relief** instaladas (son gratuitas en Google Fonts). Sin ellas, los textos cambian de aspecto.
- Rendimiento medido en la nube: unos 150–200 ms por cuadro; 1 worker (`--workers=1`) fue lo más estable.

## Episodios producidos
| # | Serie | Tema | Duración |
|---|---|---|---|
| 1 | ¿Verdad o mentira? | 10 % del cerebro, tronarse los dedos, el frío enferma | 85.1 s |
| 2 | Misión: dentro del cuerpo | Qué pasa cuando te cortas | 80.5 s |
| 3 | Misión: espacio | El espacio sin traje (Jim LeBlanc, 1966) | 82.7 s |
| 4 | Misión: animales | ¿Por qué los gatos caen de pie? | 79.2 s |
| 5 | Misión: espacio | En Venus un día dura más que un año | 74.7 s |
| 6 | Misión: dentro del cuerpo | ¿Por qué nos da hipo? | 80.2 s |
| 7 | ¿Verdad o mentira? | Edición animales (peces, avestruz, pulpo) | 84.5 s |
| 8 | Dato rápido | Más alto en la mañana | 33.6 s |
| 9 | Misión: animales | ¿Por qué ronronean los gatos? | 73.2 s |
| 10 | Misión: espacio | ¿A qué huele el espacio? | 68.4 s |
| 11 | Misión: dentro del cuerpo | ¿Qué pasa cuando te da fiebre? | 71.8 s |
| 12 | Misión: espacio | Cielo azul y atardecer azul en Marte | 70.8 s |
| 13 | Misión: dentro del cuerpo | ¿Qué pasa si no duermes? | 65.4 s |
| 14 | Misión: espacio | ¿Qué pasa si caes en un agujero negro? (primer episodio con kit v2) | 94.4 s |
| 15 | Misión: espacio | ¿Por qué hay auroras? | 91.3 s |
| 16 | ¿Verdad o mentira? | Edición cuerpo humano: chicle, huesos del bebé, rasurarse (primer episodio con kit v3, 60 fps) | 86.8 s |
| 17 | Misión: dentro del cuerpo #17 | ¿Por qué bostezamos? (primer episodio con Cometa, kit v5). **Doblaje mal asignado: ese render no sirve; rehacer con audios separados** | 63.2 s |
| 18 | ¿Verdad o mentira? | Estornudos: corazón, ojos abiertos, reflejo fótico (solo el gato, voz Brian, v4, 60 fps). Tiempos fijados con `turnos.json` (todo «gato») porque la alineación automática se corría una frase | 62.5 s |
| 19 | Misión: dentro del cuerpo #19 | ¿Por qué se arrugan los dedos en el agua? (primer episodio con kit v6) | 51.8 s |
| 20 | ¿Verdad o mentira? | Animales 2: murciélagos (M), flamencos (V), toro y rojo (M) | 58.7 s |
| 21 | Misión: animales #21 | ¿Los gatos ven en la oscuridad? | 51.6 s |
| 22 | Misión: dentro del cuerpo #22 | ¿Por qué no puedes hacerte cosquillas? | 53.2 s |
| 23 | Misión: espacio #23 | Los astronautas crecen en el espacio | 51.5 s |
| 24 | ¿Verdad o mentira? | Mitos de casa: poca luz (M), sangre azul (M), zanahoria (A MEDIAS) | 59.0 s |
| 25 | Dato rápido | Las nutrias duermen tomadas de la mano | 31.0 s |
| 26 | Misión: dentro del cuerpo #26 | ¿Por qué te suena la panza? | 45.5 s |
| 27 | Misión: animales #27 | ¿Por qué los perros mueven la cola? | 47.1 s |
| 28 | Misión: dentro del cuerpo #28 | ¿Por qué se congela el cerebro con el helado? | 56.6 s |

Los MP4 finales no van en el repositorio (unos 60 MB cada uno): Señor Alex ya los tiene. Se regeneran desde la carpeta del episodio con su `narracion.mp3`.
- Episodios 1–3: `node render.mjs --video` (render propio de cada uno).
- **Episodios 4+:** `node ../../herramientas/render_ep.mjs --video` (también `--stills=` y `--portada`). Usan `compartido/episodio.js` y un `escenas.js` por episodio que define `window.EP` y `window.portada`. Para un episodio nuevo, copia el `escenas.js` del que más se parezca.

## Ideas pendientes
- Verdad o mentira: ya salieron chicle, huesos del bebé y rasurarse (ep16), estornudos (ep18), murciélagos/flamencos/toro (ep20), poca luz/sangre azul/zanahoria (ep24).
- Dentro del cuerpo: bostezos (rehacer el ep17 sin Cometa), sueños, piel de gallina, hipo ya salió (ep06).
- Espacio: agujeros negros, auroras, ¿Verdad o mentira? espacial.
- Formato corto «Dato rápido del Gato» (20–30 s) para llegar a unos 3 videos por semana.

## Limitaciones conocidas
- El estilo imita ClaudeAnimationBase (p5.brush) con SVG y filtros, porque en la nube no había red para instalar p5.brush. Con red, se puede evaluar migrar al starter real.
- No hay música; se agrega desde TikTok. Los efectos de sonido existen desde el ep14 (kit v2).
- `amp.json` de los episodios 1 a 3 se calculó con un salto de 533 muestras por cuadro, que acumula un desfase de unos 0.05 s al final. `analizar_audio.mjs` usa el salto exacto, así que úsalo para episodios nuevos y no hace falta rehacer los anteriores.
