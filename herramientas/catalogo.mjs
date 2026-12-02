// Dibuja el catálogo de vestuario, escenarios y utilería.  Uso (desde la raíz):  node herramientas/catalogo.mjs
import { readFileSync, mkdirSync } from 'node:fs';
import { puppeteer, launchOpts } from '../lib/chrome.mjs';
const gato = readFileSync('personaje/gato.mjs', 'utf8').replace(/^export /gm, '');
const libs = ['compartido/base.js', 'compartido/escenarios.js', 'compartido/utileria.js', 'compartido/utileria_hd.js', 'compartido/episodio.js', 'compartido/kit_v3.js'].map(f => readFileSync(f, 'utf8')).join('\n');
const html = `<html><body style="margin:0"><svg id="s" xmlns="http://www.w3.org/2000/svg"></svg><script>window.AMP=[];</script><script>${gato}</script><script>${libs}</script><script>
const lbl = (x, y, t, size = 34, col = '#FBF4E6') => hand(t, x, y, size, col);
const ESC = [
  ['selva', t => selva(t), { look:'explorer', eye:'big', mouthT:'open', arms:'wave', emoteT:'sparkles' }, 'Misión: animales'],
  ['oceano', t => oceano(t), { look:'diver', eye:'open', mouthT:'o', arms:'shrug', emoteT:'' }, 'Pulpos y peces'],
  ['dormitorio', t => dormitorio(t), { look:'pajamas', eye:'closed', mouthT:'flat', arms:'down', emoteT:'zzz' }, 'Sueño y fiebre'],
  ['marte', t => marte(t, 1), { look:'astro', eye:'big', mouthT:'o', arms:'up', emoteT:'exclaim' }, 'Atardecer azul'],
  ['venus', t => venus(t), { look:'astro', eye:'open', brow:'sad', mouthT:'wavy', arms:'shrug', emoteT:'sweat' }, 'Día más largo que el año'],
  ['cielo_tierra', t => cieloTierra(t, 1), { look:'scientist', eye:'up', mouthT:'flat', arms:'chin', emoteT:'dots' }, '¿Por qué el cielo...?'],
  ['laboratorio', t => laboratorio(t), { look:'scientist', eye:'big', mouthT:'open', arms:'point', emoteT:'idea' }, 'Experimentos'],
  ['cocina', t => cocina(t), { look:'chef', eye:'happy', mouthT:'w', arms:'hips', emoteT:'sparkles' }, 'Comida y química'],
  ['nieve', t => nieve(t), { look:'winter', eye:'open', mouthT:'wavy', arms:'down', emoteT:'' }, 'Frío, hielo, polos'],
  ['sistema_solar', t => sistemaSolar(t), { look:'astro', eye:'big', mouthT:'open', arms:'point', emoteT:'' }, 'Planetas y escalas'],
  ['consultorio', t => consultorio(t), { look:'doctor', eye:'open', mouthT:'w', arms:'point', emoteT:'check' }, 'Salud y cuerpo'],
  ['polar_noche', t => polarNoche(t), { look:'winter', eye:'star', mouthT:'open', arms:'up', emoteT:'sparkles' }, 'Auroras, polos'],
  ['desierto_noche', t => desiertoNoche(t), { look:'astro', eye:'up', mouthT:'o', arms:'up', emoteT:'exclaim' }, 'México de noche'],
  ['espacio_nebulosa', t => espacioProfundo(t, 'nebulosa'), { look:'astro', eye:'big', mouthT:'open', arms:'wave', emoteT:'' }, 'v3: espacio con capas'],
  ['espacio_galaxia', t => espacioProfundo(t, 'galaxia'), { look:'astro', eye:'happy', mouthT:'w', arms:'point', emoteT:'' }, 'v3: galaxia al fondo'],
  ['espacio_orbita', t => espacioProfundo(t, 'orbita'), { look:'astro', eye:'open', mouthT:'w', arms:'hips', emoteT:'' }, 'v3: la Tierra desde órbita'],
  ['cuerpo_vivo', t => cuerpoVivo(t), { look:'doctor', eye:'big', mouthT:'o', arms:'point', emoteT:'' }, 'v3: torrente sanguíneo'],
];
window.escena = i => { const [n, f, o] = ESC[i]; return defs() + f(3) + G(540, 1560, 1.9, cat({ fur:'orange', filter:'wob1', ...o })); };
window.hojaEscenas = () => { let s = defs() + '<rect width="1920" height="2300" fill="#1E2242"/>' + big('ESCENARIOS (' + ESC.length + ')', 960, 80, 56, '#F2C14E', 9);
  ESC.forEach(([n, f, o, uso], i) => { const c = i % 6, r = Math.floor(i / 6), x = 20 + c * 315, y = 130 + r * 730, sc = 300 / 1080;
    s += '<clipPath id="c'+i+'"><rect x="0" y="0" width="1080" height="1920" rx="40"/></clipPath>';
    s += '<g transform="translate('+x+','+y+') scale('+sc+')"><g clip-path="url(#c'+i+')">' + f(3) + G(540, 1560, 1.9, cat({ fur:'orange', filter:'wob1', ...o })) + '</g><rect width="1080" height="1920" rx="40" fill="none" stroke="#2B2530" stroke-width="12"/></g>';
    s += lbl(x + 150, y + 590, n.replace(/_/g,' ').toUpperCase(), 24) + lbl(x + 150, y + 632, uso, 24, '#CFD3EA'); });
  return s; };
window.hojaVestuario = () => { let s = defs() + paper(1920, 1600) + lbl(960, 80, 'EL GATO ESPACIAL · VESTUARIO COMPLETO (11)', 44, '#3B3240');
  const L = [['astro','ASTRONAUTA','espacio, intros',{arms:'wave'}],['doctor','DOCTOR','cuerpo y salud',{arms:'hips'}],['cosmic','CÓSMICO','historia, especiales',{arms:'up',eye:'happy',mouthT:'open'}],
    ['explorer','EXPLORADOR','Misión: animales',{arms:'wave',eye:'big',mouthT:'open'}],['scientist','CIENTÍFICO','ciencia y experimentos',{arms:'chin',eye:'up'}],['pajamas','PIJAMA','sueño, noche',{arms:'down',eye:'closed',emoteT:'zzz'}],
    ['detective','DETECTIVE','¿Verdad o mentira?',{arms:'chin',eye:'half',brow:'skeptic',emoteT:'question'}],['diver','BUZO','océano y animales marinos',{arms:'wave',eye:'big',mouthT:'open'}],['chef','CHEF','comida y química',{arms:'hips',eye:'happy',mouthT:'w'}],
    ['sport','DEPORTISTA','músculos y ejercicio',{arms:'up',eye:'big',mouthT:'open',emoteT:'exclaim'}],['winter','INVIERNO','frío, hielo y polos',{arms:'down',eye:'open',mouthT:'wavy'}]];
  L.forEach(([look, t, u, o], i) => { const r = Math.floor(i / 6), c = i % 6, x = 170 + c * 316 + (r ? 158 : 0), y = 560 + r * 720;
    s += G(x, y, 1.05, cat({ look, fur:'orange', filter:'wob'+(1+i%4), ...o })) + lbl(x, y + 240, t, 34, '#3B3240') + lbl(x, y + 285, u, 24, '#C66A33'); });
  return s + overlay(1920, 1600); };
// Celdas que se escalan solas al espacio disponible (cada utilería tiene su propio tamaño)
const celda = (d, n, i, cols, w, h, y0) => { const c = i % cols, r = Math.floor(i / cols), x = w / 2 + c * w, y = y0 + r * h;
  return '<g class="fit" data-x="'+x+'" data-y="'+(y - 20)+'" data-w="'+(w * .78)+'" data-h="'+(h * .62)+'" filter="url(#wob'+(1+i%4)+')">' + d + '</g>' + lbl(x, y + h * .42, n, 24); };
window.hojaUtileria = () => { let s = defs() + '<rect width="1920" height="1080" fill="#2A3060"/>' + big('UTILERÍA (1/2)', 960, 80, 56, '#F2C14E', 9);
  const P = [
    [gatoPerfil(0), 'gato de perfil'], [pez('#F2C14E', 1), 'pez'], [avestruz(0), 'avestruz'], [pulpo(1, true), 'pulpo (3 corazones)'], [pulmonesDiafragma(0, 1), 'pulmones + diafragma'], [termostatoCerebro(38.5), 'termostato (fiebre)'],
    [despertador(7.5, 0), 'despertador'], [cama(), 'cama'], [columna(.6), 'columna'], [regla(.6), 'regla de estatura'], [planeta('venus', 90), 'Venus'], [planeta('marte', 90), 'Marte'],
    [planeta('tierra', 90), 'Tierra'], [planeta('sol', 70, 0), 'Sol'], [filete(1), 'carne asada'], [nariz(1), 'nariz olfateando'], [lupa(), 'lupa'], [termometro(.7), 'termómetro'] ];
  P.forEach(([d, n], i) => { s += celda(d, n, i, 6, 320, 300, 250); });
  return s; };
window.hojaUtileria2 = () => { let s = defs() + '<rect width="1920" height="1400" fill="#2A3060"/>' + big('UTILERÍA NUEVA (2/2)', 960, 80, 56, '#F2C14E', 9);
  const P = [
    [globuloRojo(), 'glóbulo rojo'], [plaqueta(), 'plaqueta'], [globuloBlanco(70, 1), 'glóbulo blanco'], [bacteriaProp(30, 1), 'bacteria'], [cerebroProp(.6), 'cerebro'], [corazonProp(.5), 'corazón'],
    [estomagoProp(.5), 'estómago'], [ojoProp(.3), 'ojo'], [diente(true), 'diente sano'], [diente(false), 'diente con caries'], [hueso(), 'hueso'], [estornudo(1, 1), 'estornudo'],
    [microscopio(), 'microscopio'], [matraz('#7CC26A', 1), 'matraz'], [adn(1, 420), 'ADN'], [celula(), 'célula'], [iman(), 'imán'], [foco(1), 'foco (idea)'],
    [cohete(1, 1), 'cohete'], [agujeroNegro(1), 'agujero negro'], [aurora(1, 1000), 'aurora'], [estacionEspacial(), 'estación espacial'], [satelite(1), 'satélite'], [relojProp(1), 'reloj'],
    [celularProp(), 'celular'], [libro(), 'libro'], [manzana(), 'manzana'], [vasoAgua(.7), 'vaso de agua'] ];
  P.forEach(([d, n], i) => { s += celda(d, n, i, 6, 320, 260, 230); });
  return s; };
// Tamaños y posiciones del gato (POS de compartido/episodio.js) en cuadros 9:16 en miniatura
window.hojaTamanos = () => { let s = defs() + '<rect width="1920" height="900" fill="#1E2242"/>' + big('TAMAÑOS DEL GATO (POS)', 960, 80, 56, '#F2C14E', 9);
  const T = [['intro', [540, 1090, 2.0], {eye:'big', mouthT:'open', arms:'up', emoteT:'exclaim'}, 'gancho y presentación'], ['primerPlano', [540, 1110, 2.7], {eye:'star', mouthT:'open', arms:'up'}, 'reacción fuerte'],
    ['centro', [540, 1140, 1.6], {eye:'up', arms:'chin', emoteT:'question'}, 'preguntas y cierre'], ['presentador', [205, 1560, 1.05], {eye:'open', arms:'point'}, 'junto a un diagrama'],
    ['esquina', [190, 1610, .9], {eye:'open', arms:'wave'}, 'diagrama grande'], ['asomado', [880, 1840, 1.7], {eye:'wink', mouthT:'smirk', arms:'wave'}, 'se asoma'] ];
  T.forEach(([n, [x, y, k], o, u], i) => { const X = 20 + i * 315, sc = 300 / 1080;
    s += '<clipPath id="t'+i+'"><rect width="1080" height="1920" rx="40"/></clipPath><g transform="translate('+X+',130) scale('+sc+')"><g clip-path="url(#t'+i+')">' + fondo(1)
      + '<rect x="60" y="'+(n === 'presentador' || n === 'esquina' ? 380 : 2000)+'" width="960" height="740" rx="50" fill="#232848" fill-opacity=".86" stroke="#2B2530" stroke-width="7"/>'
      + G(x, y, k, cat({ fur:'orange', filter:'wob1', ...o })) + '<rect x="160" y="'+(k > 1.5 ? 1440 : 1170)+'" width="760" height="110" rx="55" fill="#FBF4E6" fill-opacity=".35"/></g><rect width="1080" height="1920" rx="40" fill="none" stroke="#2B2530" stroke-width="12"/></g>';
    s += lbl(X + 150, 720, 'POS.' + n, 30) + lbl(X + 150, 762, u, 24, '#CFD3EA'); });
  return s + lbl(960, 860, 'franja clara = dónde caen los subtítulos · panel oscuro = zona del diagrama', 26, '#CFD3EA'); };

// ---------- Utilería HD ----------
const hojaHD = (titulo, alto, P, cols, w, h, y0, fondoCol = '#1E2242') => { let s = defs() + '<rect width="1920" height="' + alto + '" fill="' + fondoCol + '"/>' + big(titulo, 960, 80, 56, '#F2C14E', 9);
  P.forEach(([d, n], i) => { s += celda(d, n, i, cols, w, h, y0); }); return s; };
window.hojaPlanetas = () => hojaHD('PLANETAS HD', 1300, [
  [planetaHD('sol', 150, 1), 'sol'], [planetaHD('mercurio', 150, 1), 'mercurio'], [planetaHD('venus', 150, 1), 'venus'], [planetaHD('tierra', 150, 1), 'tierra (gira con t)'],
  [planetaHD('luna', 150, 1), 'luna'], [planetaHD('marte', 150, 1), 'marte'], [planetaHD('jupiter', 150, 1), 'júpiter'], [planetaHD('saturno', 110, 1), 'saturno'],
  [planetaHD('urano', 130, 1), 'urano'], [planetaHD('neptuno', 150, 1), 'neptuno'], [planetaHD('pluton', 150, 1), 'plutón'], [lunaFase(.2, 150, 1), 'lunaFase(.2)'] ], 4, 480, 390, 260);
window.hojaEspacio = () => hojaHD('ESPACIO HD', 1700, [
  [cometa(1, 40), 'cometa'], [asteroide(2, 90, 1), 'asteroide'], [galaxia(1, 220), 'galaxia'], [nebulosa(1, 220), 'nebulosa'],
  [estrellaHD(1), 'estrellaHD'], [telescopio(), 'telescopio'], [roverMarte(1), 'roverMarte'], [constelacion(1, 1), 'constelacion (Osa Mayor)'],
  [agujeroNegroHD(1, 140), 'agujeroNegroHD'], [agujeroNegroHD(1, 140, { luz: true, horizonte: true }), 'con luz y horizonte'], [mallaEspacio(1, 1), 'mallaEspacio'], [maniqui(1, 0, 0), 'maniqui'],
  [maniqui(1, .7, 0), 'maniqui estirado'], [maniqui(1, 0, .8), 'maniqui rojo'], [espagueti(1), 'espagueti'], [ciudadProp(), 'ciudadProp'] ], 4, 480, 370, 290);
window.hojaCuerpo = () => hojaHD('CUERPO HUMANO HD', 1400, [
  [corazonHD(.06), 'corazonHD (late)'], [pulmonesHD(2), 'pulmonesHD (respira)'], [cerebroHD(1), 'cerebroHD (lóbulos)'], [cerebroHD(1, 'frontal'), 'cerebroHD foco frontal'], [ojoHD(1, .2, .4), 'ojoHD'], [ojoCorte(1), 'ojoCorte (luz)'],
  [rinon(), 'riñón'], [higado(), 'hígado + vesícula'], [digestivo(1), 'digestivo (bocado)'], [craneo(), 'cráneo'], [esqueleto(1), 'esqueleto'], [neurona(1), 'neurona (señal)'],
  [musculo(0), 'músculo relajado'], [musculo(1), 'músculo contraído'], [pielCapas(1), 'piel en capas'], [oidoHD(1), 'oído (ondas)'], [dienteCorte(true), 'diente en corte (caries)'], [vasoSanguineo(1), 'vaso sanguíneo (fluye)'] ], 6, 320, 380, 230);
window.hojaCuerpo2 = () => hojaHD('CUERPO Y CIENCIA HD', 1100, [
  [virusProp(1), 'virus'], [anticuerpo(), 'anticuerpo'], [celulaHD(1), 'célula detallada'], [siluetaHumana(1), 'siluetaHumana'], [siluetaHumana(1, 'corazon'), 'siluetaHumana foco'],
  [atomo(1), 'átomo'], [moleculaAgua(1), 'molécula de agua'], [prismaHD(1), 'prismaHD'], , [ondaHD(1, 'luz'), 'ondaHD luz'], [ondaHD(1, 'sonido'), 'ondaHD sonido'] ], 5, 384, 420, 280);
// Ejemplos a tamaño real (1080x1920) de cómo se ven en un episodio, con rótulos
const panelEj = (y0, y1) => '<rect x="60" y="' + y0 + '" width="960" height="' + (y1 - y0) + '" rx="50" fill="#232848" fill-opacity=".88" stroke="#2B2530" stroke-width="7"/>';
window.ejemploCuerpo = () => defs() + consultorio(2) + panelEj(330, 1180) + G(540, 760, 1.35, corazonHD(.06))
  + rotulo(5, 0, 9, 470, 470, 760, 400, 'AORTA', '#F2C14E', 50) + rotulo(5, 0, 9, 325, 560, 180, 1100, 'VENA CAVA', '#9EC9F0', 44) + rotulo(5, 0, 9, 700, 900, 780, 1110, 'VENTRÍCULO', '#FBF4E6', 44)
  + big('¿CÓMO LATE?', 540, 280, 96, '#FBF4E6', 12) + G(205, 1560, 1.05, cat({ look: 'doctor', fur: 'orange', filter: 'wob1', eye: 'open', arms: 'point', mouthT: 'open' }));
window.ejemploEspacio = () => defs() + '<rect width="1080" height="1920" fill="#1E2242"/>' + fondo(2) + panelEj(330, 1180) + G(560, 760, 1.25, planetaHD('saturno', 150, 2)) + G(250, 1040, 1, planetaHD('tierra', 70, 2))
  + rotulo(5, 0, 9, 850, 700, 880, 460, 'ANILLOS', '#F2C14E', 50) + rotulo(5, 0, 9, 300, 990, 520, 1120, 'TIERRA', '#9EC9F0', 46)
  + big('¿QUÉ TAN GRANDE ES?', 540, 280, 70, '#FBF4E6', 11) + G(205, 1560, 1.05, cat({ look: 'astro', fur: 'orange', filter: 'wob1', eye: 'big', arms: 'point', mouthT: 'o' }));
window.ajustar = () => { document.querySelectorAll('g.fit').forEach(g => { const b = g.getBBox(); if (!b.width) return;
  const k = Math.min(g.dataset.w / b.width, g.dataset.h / b.height, 1.6);
  g.setAttribute('transform', 'translate(' + (g.dataset.x - (b.x + b.width / 2) * k) + ',' + (g.dataset.y - (b.y + b.height / 2) * k) + ') scale(' + k + ')'); }); };
</script></body></html>`;
const b = await puppeteer.launch(launchOpts());
const p = await b.newPage();
p.on('pageerror', e => { console.error('ERROR:', e.message); process.exit(1); });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
const shot = async (w, h, js, out) => { await p.setViewport({ width: w, height: h });
  await p.evaluate((w, h, js) => { const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.innerHTML = eval(js); window.ajustar(); }, w, h, js);
  await p.screenshot({ path: out }); console.log('ok', out); };
await shot(1920, 1300, 'hojaPlanetas()', 'compartido/muestras/00_hd_planetas.png');
await shot(1920, 1700, 'hojaEspacio()', 'compartido/muestras/00_hd_espacio.png');
await shot(1920, 1400, 'hojaCuerpo()', 'compartido/muestras/00_hd_cuerpo.png');
await shot(1920, 1100, 'hojaCuerpo2()', 'compartido/muestras/00_hd_cuerpo_ciencia.png');
await shot(1080, 1920, 'ejemploCuerpo()', 'compartido/muestras/00_hd_ejemplo_cuerpo.png');
await shot(1080, 1920, 'ejemploEspacio()', 'compartido/muestras/00_hd_ejemplo_espacio.png');
if (process.argv.includes('--solo-hd')) { await b.close(); process.exit(0); }
await shot(1920, 1600, 'hojaVestuario()', 'personaje/out/05_vestuario_completo.png');
await shot(1920, 2300, 'hojaEscenas()', 'compartido/muestras/00_escenarios.png');
await shot(1920, 1080, 'hojaUtileria()', 'compartido/muestras/00_utileria.png');
await shot(1920, 1400, 'hojaUtileria2()', 'compartido/muestras/00_utileria_2.png');
await shot(1920, 900, 'hojaTamanos()', 'personaje/out/06_tamanos_del_gato.png');
const nombres = ['selva', 'oceano', 'dormitorio', 'marte', 'venus', 'cielo_tierra', 'laboratorio', 'cocina', 'nieve', 'sistema_solar', 'consultorio', 'polar_noche', 'desierto_noche', 'espacio_nebulosa', 'espacio_galaxia', 'espacio_orbita', 'cuerpo_vivo'];
for (let i = 0; i < nombres.length; i++) await shot(1080, 1920, `escena(${i})`, `compartido/muestras/escenario_${nombres[i]}.png`);
await b.close();
