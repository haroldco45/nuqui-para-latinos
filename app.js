/* =========================================================
   Nuquí para Latinos — Vibras Positivas HM
   PWA bilingüe (ES/EN) para latinos recién llegados a Nuquí, Chocó, Pacífico colombiano.
   Sin emojis ni íconos: fotos reales de Wikipedia / Wikimedia Commons y videos reales de YouTube.
   ========================================================= */
'use strict';

/* ---------- Utilidades ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const store = {
  get(k, d) { try { const v = localStorage.getItem('nqi_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('nqi_' + k, JSON.stringify(v)); } catch (e) {} }
};
let LANG = store.get('lang', (navigator.language || 'es').slice(0, 2) === 'en' ? 'en' : 'es');
const L = o => (o == null ? '' : typeof o === 'string' ? o : (o[LANG] ?? o.es ?? ''));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d = 2) => new Intl.NumberFormat(LANG === 'es' ? 'es-CO' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
const cop = n => (n < 0 ? '-$' : '$') + fmt(Math.abs(Math.round(n)), 0);
async function getJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error(r.status); return r.json(); }
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2400); }
const gmaps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const ZONE = 'America/Bogota', ZONE_VE = 'America/Caracas';
const PALETTE = ['#0E7C86', '#F2B705', '#E8566C', '#2D7FF9', '#F28C28', '#2FB59A', '#8E5CD9'];
const num = (b, i) => `<b style="color:var(--red);font-family:'Barlow Condensed';font-size:1.3rem;margin-right:8px">${String(i + 1).padStart(2, '0')}</b>${b}`;
const CITY = 'Nuquí, Chocó, Colombia';
const SELF = 'nuqui';
const AQUI = { es: 'Nuquí', en: 'Nuquí' };

/* ---------- Textos de interfaz ---------- */
const T = {
  appName: { es: 'Nuquí para Latinos', en: 'Nuquí for Latinos' },
  tagline: { es: 'Tu guía para empezar en Nuquí, Chocó', en: 'Your guide to starting out in Nuquí, Chocó' },
  nHome: { es: 'Inicio', en: 'Home' }, nPapers: { es: 'Papeles', en: 'Papers' }, nMap: { es: 'Mapa', en: 'Map' }, nTalk: { es: 'Hablar', en: 'Talk' },
  cxT: { es: 'Otras ciudades para latinos', en: 'More cities for Latinos' },
  cxS: { es: 'La misma guía en otras ciudades del mundo. Toca una para abrirla.', en: 'The same guide in other cities around the world. Tap one to open it.' },
  footNote: {
    es: 'Información de referencia, no es asesoría legal. Verifica trámites en migracioncolombia.gov.co y cancilleria.gov.co, y la agenda con la Alcaldía de Nuquí. Ubicaciones del mapa aproximadas. Mapa © colaboradores de OpenStreetMap, © CARTO. Fotos: Wikipedia / Wikimedia Commons. Videos: YouTube. Clima: Open-Meteo.',
    en: 'Reference information, not legal advice. Check procedures at migracioncolombia.gov.co and cancilleria.gov.co, and the local calendar with Nuquí town hall. Map locations are approximate. Map © OpenStreetMap contributors, © CARTO. Photos: Wikipedia / Wikimedia Commons. Videos: YouTube. Weather: Open-Meteo.'
  },
  updated: { es: 'Información verificada', en: 'Information checked' },
  installT: { es: 'Instala la app en tu celular para usarla sin internet: en Nuquí la señal va y viene.', en: 'Install the app on your phone to use it offline: in Nuquí the signal comes and goes.' },
  install: { es: 'Instalar', en: 'Install' },
  tapClose: { es: '(Toca para cerrar)', en: '(Tap to close)' },
  back: { es: '‹ Volver al inicio', en: '‹ Back to home' }
};
const VERIFIED = '9 dic 2026';

/* ---------- Fotos reales (Wikipedia / Commons) ---------- */
// key: [título en en.wikipedia, búsquedas de respaldo en Commons en orden]
const PH = {
  nuqui: ['Nuquí', 'Nuqui Choco'],
  pueblo: ['', 'Nuqui Choco pueblo', 'Nuquí Chocó', 'Nuqui Colombia'],
  playa: ['', 'Playa Nuqui', 'Nuqui beach', 'Nuqui Choco playa', 'Pacific coast Choco beach'],
  ballena: ['Humpback whale', 'humpback whale breaching'],
  ballena2: ['', 'ballena jorobada Pacifico colombiano', 'humpback whale Colombia', 'humpback whale tail fluke'],
  utria: ['Utría National Natural Park', 'Ensenada de Utria'],
  manglar: ['', 'manglar Choco', 'manglar Pacifico colombiano', 'mangrove Colombia Pacific', 'mangrove forest'],
  termales: ['', 'Termales Nuqui', 'Termales Choco', 'Nuqui hot springs', 'hot spring rainforest'],
  guachalito: ['', 'Guachalito Nuqui', 'Guachalito Choco', 'Nuqui playa selva', 'jungle beach Choco'],
  jovi: ['', 'rio Jovi Nuqui', 'Jovi Choco', 'jungle river Choco', 'rainforest river Colombia'],
  coqui: ['', 'Coqui Nuqui', 'Coquí Chocó', 'canoa manglar Pacifico', 'mangrove canoe'],
  cascada: ['', 'Cascada del Amor Nuqui', 'cascada selva Choco', 'jungle waterfall Colombia'],
  tribuga: ['', 'Golfo de Tribuga', 'Tribuga Choco', 'Gulf of Tribuga'],
  corrientes: ['', 'Cabo Corrientes Choco', 'Arusi Choco', 'Pacific coast Choco rocks'],
  selva: ['', 'selva Choco', 'Choco rainforest', 'Chocó biogeographic forest'],
  canoa: ['', 'potrillo canoa Choco', 'canoa Pacifico colombiano', 'dugout canoe Colombia'],
  lancha: ['', 'lancha Nuqui', 'lancha Pacifico Colombia', 'boat Choco coast', 'speedboat Colombia Pacific'],
  airport: ['', 'Aeropuerto Reyes Murillo', 'Nuqui airport', 'Satena ATR 42'],
  avion: ['Satena', 'Satena ATR'],
  tortuga: ['Olive ridley sea turtle', 'tortuga golfina'],
  pescado: ['', 'pescado frito patacon', 'pescado frito Colombia', 'fried fish plantain'],
  encocado: ['', 'encocado de pescado', 'arroz con coco Colombia', 'coconut fish stew'],
  borojo: ['Borojoa patinoi', 'borojo'],
  coco: ['Coconut', 'coconut palm beach'],
  chirimia: ['', 'chirimia Choco', 'chirimia Quibdo', 'Pacifico colombiano musica tambores'],
  marimba: ['', 'marimba de chonta', 'marimba Pacifico colombiano', 'Afro-Colombian music'],
  viche: ['', 'viche Pacifico', 'viche bebida', 'sugarcane Colombia'],
  surf: ['', 'surf Nuqui', 'surf Choco', 'surfing Colombia Pacific', 'surfing wave'],
  lluvia: ['', 'lluvia selva Choco', 'rain rainforest', 'tropical rain forest'],
  hospital: ['', 'hospital Choco', 'hospital Quibdo', 'hospital Colombia'],
  peso: ['Colombian peso', 'billetes pesos colombianos'],
  house: ['', 'casa de madera Pacifico colombiano', 'palafito Choco', 'stilt house Colombia'],
  quibdo: ['Quibdó', 'Quibdo'],
  medellin: ['Medellín', 'Medellin']
};
// Esta app no lleva fotos propias fijas: todo viene de Wikimedia Commons.
const FIXED_PH = {};

const PHOTO_CACHE = Object.assign(store.get('photos1', {}), FIXED_PH);
function fbColor(key) { let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PALETTE[h % PALETTE.length]; }
const photo = key => `data-ph="${key}" style="--fb:${fbColor(key)}"`;

async function wikiBatch(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 40) {
    const chunk = titles.slice(i, i + 40);
    const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=900&titles=' + encodeURIComponent(chunk.join('|'));
    try {
      const j = await getJSON(url);
      const back = {};
      (j.query.normalized || []).forEach(n => back[n.to] = n.from);
      (j.query.redirects || []).forEach(r => back[r.to] = back[r.from] || r.from);
      (j.query.pages || []).forEach(p => { if (p.thumbnail) out[back[p.title] || p.title] = p.thumbnail.source; });
    } catch (e) {}
  }
  return out;
}
async function commonsSearch(q) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&generator=search&gsrnamespace=6&gsrlimit=4&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap') + '&prop=imageinfo&iiprop=url&iiurlwidth=900';
  try {
    const j = await getJSON(url);
    const pages = (j.query && j.query.pages || []).sort((a, b) => (a.index || 0) - (b.index || 0));
    for (const p of pages) { const ii = p.imageinfo && p.imageinfo[0]; if (ii && (ii.thumburl || ii.url)) return ii.thumburl || ii.url; }
  } catch (e) {}
  return null;
}
let photosLoading = null;
async function loadPhotos() {
  if (photosLoading) return photosLoading;
  photosLoading = (async () => {
    const need = Object.keys(PH).filter(k => !PHOTO_CACHE[k]);
    const titles = need.map(k => PH[k][0]).filter(Boolean);
    if (titles.length) {
      const got = await wikiBatch(titles);
      need.forEach(k => { if (PH[k][0] && got[PH[k][0]]) PHOTO_CACHE[k] = got[PH[k][0]]; });
    }
    const rest = Object.keys(PH).filter(k => !PHOTO_CACHE[k]);
    const firsts = rest.filter(k => PH[k].length <= 2), multi = rest.filter(k => PH[k].length > 2);
    await Promise.all(firsts.map(async k => { const u = await commonsSearch(PH[k][1]); if (u) PHOTO_CACHE[k] = u; }));
    for (const k of multi) {
      for (const q of PH[k].slice(1)) {
        const u = await commonsSearch(q);
        if (u && !Object.values(PHOTO_CACHE).includes(u)) { PHOTO_CACHE[k] = u; break; }
      }
    }
    store.set('photos1', PHOTO_CACHE); Object.assign(PHOTO_CACHE, FIXED_PH);
  })();
  return photosLoading;
}
function paintPhotos(root = document) {
  $$('[data-ph]', root).forEach(el => {
    const u = PHOTO_CACHE[el.dataset.ph];
    if (u && !el._painted) {
      const img = new Image();
      img.onload = () => { el.style.backgroundImage = `url("${u}")`; el._painted = true; };
      img.src = u;
    }
  });
  heroSetup();
}

/* ---------- Plazos con cuenta regresiva (verificados el 9 dic 2026) ---------- */
const DEADLINES = [
  { end: new Date('2026-12-31T23:59:59-05:00'), k: 'PEP Tutor',
    t: { es: 'PEP Tutor: puedes pedirlo hasta el jueves 31 de diciembre', en: 'PEP Tutor: apply by Thursday 31 December' },
    s: { es: 'Para papás, tutores o cuidadores de niños venezolanos que tuvieron PPT. Medellín es una de las 10 ciudades del trámite y hay vuelo directo desde Nuquí. Toca para ver requisitos.', en: 'For parents, guardians or carers of Venezuelan children who held a PPT. Medellín is one of the 10 processing cities and there are direct flights from Nuquí. Tap to see requirements.' },
    tk: { es: 'para pedir el PEP Tutor', en: 'to apply for PEP Tutor' } }
];
const activeDeadline = () => DEADLINES.find(d => d.end - Date.now() > 0) || null;

/* ---------- Datos de Nuquí ---------- */
// Coordenadas aproximadas; q: búsqueda para "Cómo llegar"
const PLACES = [
  { id: 'pueblo', cat: 'city', lat: 5.7097, lon: -77.2654, free: true, q: 'Nuquí, Chocó',
    n: { es: 'La cabecera de Nuquí', en: 'Nuquí town' },
    d: { es: 'El pueblo, a orillas del golfo de Tribugá: casas de madera, la iglesia, el muelle de las lanchas y la vida que gira alrededor de la marea. No hay carros: todo se camina.', en: 'The town, on the shore of the Gulf of Tribugá: wooden houses, the church, the boat pier and a life that revolves around the tide. There are no cars: you walk everywhere.' } },
  { id: 'playa', cat: 'city', lat: 5.7140, lon: -77.2715, free: true, q: 'Playa de Nuquí, Chocó',
    n: { es: 'Playa de Nuquí', en: 'Nuquí beach' },
    d: { es: 'La playa larga del pueblo, de arena oscura. Al atardecer se juega fútbol y en temporada se ven ballenas desde la orilla. Gratis.', en: 'The town\'s long, dark-sand beach. At sunset people play football and in season you can spot whales from the shore. Free.' } },
  { id: 'manglar', cat: 'city', lat: 5.7040, lon: -77.2590, free: true, q: 'Río Nuquí, Chocó',
    n: { es: 'Río Nuquí y su manglar', en: 'Nuquí River & mangroves' },
    d: { es: 'El río que bordea el pueblo y se abre en manglar. Aquí pasan las balsadas de la Virgen del Carmen cada julio.', en: 'The river that skirts the town and opens into mangroves. The Virgen del Carmen raft procession passes here every July.' } },
  { id: 'utria', cat: 'nature', lat: 6.0170, lon: -77.3400, free: false, q: 'Parque Nacional Natural Utría',
    n: { es: 'Parque Nacional Natural Utría', en: 'Utría National Natural Park' },
    d: { es: 'La ensenada donde las ballenas jorobadas crían, con manglares, senderos y arrecife. Se llega en lancha. Entrada 2026 para nacionales: $28.000. Tiene su sección en "Ballenas y Utría".', en: 'The cove where humpback whales raise their calves, with mangroves, trails and reef. Reached by boat. 2026 entry for nationals: COP 28,000. See "Whales & Utría".' } },
  { id: 'termales', cat: 'nature', lat: 5.5700, lon: -77.4050, free: false, q: 'Termales, Nuquí, Chocó',
    n: { es: 'Termales', en: 'Termales' },
    d: { es: 'Corregimiento con pozos de agua caliente en medio de la selva y playa con buenas olas en la tarde. A unos 45 minutos en lancha del pueblo.', en: 'A village with warm natural pools in the middle of the jungle and a beach with good afternoon waves. About 45 minutes by boat from town.' } },
  { id: 'guachalito', cat: 'nature', lat: 5.5920, lon: -77.3950, free: true, q: 'Playa Guachalito, Nuquí',
    n: { es: 'Playa Guachalito', en: 'Guachalito beach' },
    d: { es: 'Una de las playas más bonitas del Pacífico, con posadas entre la selva. Desde aquí se camina por la playa hasta Termales.', en: 'One of the most beautiful beaches on the Pacific, with lodges in the jungle. From here you can walk along the beach to Termales.' } },
  { id: 'jovi', cat: 'nature', lat: 5.6170, lon: -77.3780, free: false, q: 'Joví, Nuquí, Chocó',
    n: { es: 'Joví y la Cascada del Amor', en: 'Joví & the Cascada del Amor' },
    d: { es: 'Pueblo sin vehículos junto a un río de agua clara: se sube en kayak o canoa y se nada en la Cascada del Amor. Ve con guía de la comunidad.', en: 'A car-free village by a clear river: paddle up by kayak or canoe and swim at the Cascada del Amor waterfall. Go with a community guide.' } },
  { id: 'coqui', cat: 'nature', lat: 5.6480, lon: -77.3400, free: false, q: 'Coquí, Nuquí, Chocó',
    n: { es: 'Coquí y los manglares', en: 'Coquí & the mangroves' },
    d: { es: 'Recorridos en chingo (canoa de madera) por el manglar, con guías de la comunidad que explican cada planta.', en: 'Trips by chingo (wooden canoe) through the mangroves, with community guides who explain every plant.' } },
  { id: 'tribuga', cat: 'nature', lat: 5.7900, lon: -77.2600, free: true, q: 'Golfo de Tribugá, Nuquí',
    n: { es: 'Golfo de Tribugá', en: 'Gulf of Tribugá' },
    d: { es: 'El golfo frente al pueblo, sala de partos de las ballenas. Al norte quedan Tribugá, Panguí y Jurubirá.', en: 'The gulf in front of town, the whales\' nursery. Tribugá, Panguí and Jurubirá lie to the north.' } },
  { id: 'corrientes', cat: 'nature', lat: 5.5450, lon: -77.4850, free: true, q: 'Arusí, Nuquí, Chocó',
    n: { es: 'Arusí y Cabo Corrientes', en: 'Arusí & Cabo Corrientes' },
    d: { es: 'El sur del municipio: el pueblo de Arusí y el cabo donde rompen las olas grandes. Hacia allá organizan el Festival de la Migración.', en: 'The south of the municipality: the village of Arusí and the cape where big waves break. The Migration Festival is organised around here.' } }
];

const MAP_EXTRA = [
  { id: 'hospital', cat: 'help', lat: 5.7085, lon: -77.2640, q: 'Hospital Nuquí, Chocó', n: { es: 'Centro de salud de Nuquí', en: 'Nuquí health centre' }, d: { es: 'El servicio público de salud de la cabecera, con urgencias. Los casos complejos se remiten en avión a Quibdó o Medellín.', en: 'The town\'s public health service, with an ER. Complex cases are flown to Quibdó or Medellín.' } },
  { id: 'airport', cat: 'help', lat: 5.6961, lon: -77.2611, q: 'Aeropuerto Reyes Murillo, Nuquí', n: { es: 'Aeropuerto Reyes Murillo', en: 'Reyes Murillo Airport' }, d: { es: 'La única puerta de entrada rápida a Nuquí: vuelos a Medellín, Quibdó, Bogotá y Cali.', en: 'The only fast way in: flights to Medellín, Quibdó, Bogotá and Cali.' } },
  { id: 'quibdo', cat: 'help', lat: 5.6947, lon: -76.6611, q: 'Quibdó, Chocó', n: { es: 'Quibdó', en: 'Quibdó' }, d: { es: 'La capital del Chocó, a unos 30 minutos en avión: hospitales, bancos y oficinas del departamento.', en: 'Chocó\'s capital, about 30 minutes by plane: hospitals, banks and regional offices.' } },
  { id: 'migra', cat: 'help', lat: 6.2310, lon: -75.6020, q: 'Migración Colombia Calle 19 # 80A-40, Belén, Medellín', n: { es: 'Migración Colombia — Centro Facilitador Medellín', en: 'Migración Colombia — Medellín Service Centre' }, d: { es: 'Calle 19 # 80A-40, barrio Belén, Medellín. Todo con cita previa en línea.', en: 'Calle 19 # 80A-40, Belén, Medellín. Everything by online appointment.' } }
];

const OFFICES = [
  { n: { es: 'Migración Colombia — Centro Facilitador de Servicios Migratorios Medellín', en: 'Migración Colombia — Medellín Immigration Service Centre' }, a: 'Calle 19 # 80A-40, Belén, Medellín', tel: '+576016055454', telS: '+57 601 605 5454', h: { es: 'Hay vuelo directo desde Nuquí. Todos los trámites van con cita previa en migracioncolombia.gov.co; agenda con tiempo y cuadra el vuelo después de tener la cita.', en: 'There are direct flights from Nuquí. All procedures need an online appointment at migracioncolombia.gov.co; book early and buy the flight once you have the appointment.' } },
  { n: { es: 'Cancillería de Colombia (visas, incluida la Visa V)', en: 'Colombian Foreign Ministry (visas, including Visa V)' }, a: 'Cancillería de Colombia, Bogotá', tel: '+576013814000', telS: '+57 601 381 4000', h: { es: 'Las visas se piden en línea en cancilleria.gov.co', en: 'Visas are applied for online at cancilleria.gov.co' } },
  { n: { es: 'Personería de Nuquí (defensa de tus derechos)', en: 'Nuquí Ombudsman\'s Office (Personería)' }, a: 'Personería Municipal de Nuquí, Chocó', tel: '', telS: '', h: { es: 'Atiende gratis a cualquier persona, con o sin papeles: quejas, tutelas y orientación cuando te niegan un derecho.', en: 'Free help for anyone, with or without papers: complaints, tutela actions and advice when a right is denied to you.' } }
];

const EMERG = [
  { n: '123', cls: '', t: { es: 'Línea única de emergencias', en: 'Emergency line' }, s: { es: 'Policía, ambulancia, bomberos', en: 'Police, ambulance, fire' } },
  { n: '146', cls: 'sea', t: { es: 'Armada — emergencias en el mar', en: 'Navy — emergencies at sea' }, s: { es: 'Lanchas, naufragios y rescate', en: 'Boats, shipwrecks and rescue' } },
  { n: '132', cls: 'ink', t: { es: 'Cruz Roja', en: 'Red Cross' }, s: { es: 'Ambulancia y rescate', en: 'Ambulance and rescue' } },
  { n: '155', cls: 'sky', t: { es: 'Línea para mujeres', en: 'Women\'s line' }, s: { es: 'Orientación ante violencia', en: 'Help against violence' } },
  { n: '141', cls: 'ink', t: { es: 'ICBF (niños)', en: 'ICBF (children)' }, s: { es: 'Protección de niños y niñas', en: 'Child protection' } },
  { n: '165', cls: 'sea', t: { es: 'Gaula', en: 'Gaula' }, s: { es: 'Extorsión y secuestro', en: 'Extortion and kidnapping' } }
];

// Festivos de Colombia 2026 y 2027 (Ley Emiliani).
const HOLIDAYS = [
  ['2026-01-01', { es: 'Año Nuevo', en: 'New Year\'s Day' }], ['2026-01-12', { es: 'Reyes Magos', en: 'Epiphany' }],
  ['2026-03-23', { es: 'San José', en: 'Saint Joseph' }], ['2026-04-02', { es: 'Jueves Santo', en: 'Holy Thursday' }],
  ['2026-04-03', { es: 'Viernes Santo', en: 'Good Friday' }], ['2026-05-01', { es: 'Día del Trabajo', en: 'Labour Day' }],
  ['2026-05-18', { es: 'Ascensión', en: 'Ascension' }], ['2026-06-08', { es: 'Corpus Christi', en: 'Corpus Christi' }],
  ['2026-06-15', { es: 'Sagrado Corazón', en: 'Sacred Heart' }], ['2026-06-29', { es: 'San Pedro y San Pablo', en: 'Saints Peter and Paul' }],
  ['2026-07-20', { es: 'Independencia de Colombia', en: 'Colombian Independence' }], ['2026-08-07', { es: 'Batalla de Boyacá', en: 'Battle of Boyacá' }],
  ['2026-08-17', { es: 'Asunción de la Virgen', en: 'Assumption' }], ['2026-10-12', { es: 'Día de la Raza', en: 'Columbus Day' }],
  ['2026-11-02', { es: 'Todos los Santos', en: 'All Saints\' Day' }], ['2026-11-16', { es: 'Independencia de Cartagena', en: 'Cartagena Independence' }],
  ['2026-12-08', { es: 'Inmaculada Concepción', en: 'Immaculate Conception' }], ['2026-12-25', { es: 'Navidad', en: 'Christmas Day' }],
  ['2027-01-01', { es: 'Año Nuevo', en: 'New Year\'s Day' }], ['2027-01-11', { es: 'Reyes Magos', en: 'Epiphany' }],
  ['2027-03-22', { es: 'San José', en: 'Saint Joseph' }], ['2027-03-25', { es: 'Jueves Santo', en: 'Holy Thursday' }],
  ['2027-03-26', { es: 'Viernes Santo', en: 'Good Friday' }], ['2027-05-01', { es: 'Día del Trabajo', en: 'Labour Day' }],
  ['2027-05-10', { es: 'Ascensión', en: 'Ascension' }], ['2027-05-31', { es: 'Corpus Christi', en: 'Corpus Christi' }],
  ['2027-06-07', { es: 'Sagrado Corazón', en: 'Sacred Heart' }], ['2027-07-05', { es: 'San Pedro y San Pablo', en: 'Saints Peter and Paul' }],
  ['2027-07-20', { es: 'Independencia de Colombia', en: 'Colombian Independence' }], ['2027-08-07', { es: 'Batalla de Boyacá', en: 'Battle of Boyacá' }],
  ['2027-08-16', { es: 'Asunción de la Virgen', en: 'Assumption' }], ['2027-10-18', { es: 'Día de la Raza', en: 'Columbus Day' }],
  ['2027-11-01', { es: 'Todos los Santos', en: 'All Saints\' Day' }], ['2027-11-15', { es: 'Independencia de Cartagena', en: 'Cartagena Independence' }],
  ['2027-12-08', { es: 'Inmaculada Concepción', en: 'Immaculate Conception' }], ['2027-12-25', { es: 'Navidad', en: 'Christmas Day' }]
];

// Salario mínimo 2026: $1.750.905 (Decreto 0159 de 2026, transitorio; sigue vigente). Auxilio de transporte 2026: $249.095.
// Jornada de 42 horas semanales desde el 15 de julio de 2026 (Ley 2101): hora = salario / 210. Verificado el 9 dic 2026.
const WAGE = { month: 1750905, aux: 249095, total: 2000000, hour: 1750905 / 210, weekH: 42,
  night: .35, extraDay: .25, extraNight: .75, sunday: .90 };

// Agenda de Nuquí (revisada el 9 dic 2026). Cuarto valor: texto de fecha cuando aún no está confirmada.
const FIESTAS = [
  ['2026-12-16', { es: 'Novenas de aguinaldos', en: 'Christmas novenas' }, { es: 'Casas, barrios y parroquia (16 al 24 de diciembre)', en: 'Homes, neighbourhoods and the parish (16–24 December)' }],
  ['2026-12-24', { es: 'Nochebuena', en: 'Christmas Eve' }, { es: 'El pueblo y los corregimientos', en: 'Town and villages' }],
  ['2026-12-31', { es: 'Fin de año', en: 'New Year\'s Eve' }, { es: 'Playa y calles de Nuquí', en: 'Nuquí beach and streets' }],
  ['2027-07-01', { es: 'Empieza la temporada de ballenas', en: 'Whale season begins' }, { es: 'Golfo de Tribugá y Utría', en: 'Gulf of Tribugá and Utría' }, { es: 'Julio a octubre de 2027 (a veces hasta noviembre)', en: 'July to October 2027 (sometimes into November)' }],
  ['2027-07-16', { es: 'Fiestas de la Virgen del Carmen', en: 'Virgen del Carmen festival' }, { es: 'Misa, balsadas por el río Nuquí y concierto', en: 'Mass, raft procession on the Nuquí River and concert' }],
  ['2027-08-27', { es: 'Festival de la Migración', en: 'Migration Festival' }, { es: 'Nuquí y corregimientos', en: 'Nuquí and villages' }, { es: 'Finales de agosto o septiembre de 2027 · fechas por confirmar', en: 'Late August or September 2027 · dates TBC' }]
];

const FIRST = [
  { es: ['Llena el formulario Check-MIG antes de viajar', 'Lo piden a los extranjeros al entrar y salir de Colombia. Es gratis en el sitio de Migración Colombia.'], en: ['Fill in the Check-MIG form before travelling', 'Foreigners must complete it when entering and leaving Colombia. It\'s free on Migración Colombia\'s site.'] },
  { es: ['Lleva efectivo en billetes pequeños', 'En Nuquí no hay cajeros automáticos y los datáfonos son escasos. Saca la plata en Medellín o Quibdó antes de volar.'], en: ['Bring cash in small notes', 'Nuquí has no ATMs and card machines are rare. Withdraw money in Medellín or Quibdó before flying.'] },
  { es: ['Guarda tus documentos en bolsa seca', 'Pasaporte, cédula, PPT: con la lluvia y las lanchas todo se moja. Copias en el celular y en el correo.'], en: ['Keep your documents in a dry bag', 'Passport, ID, PPT: with the rain and the boats everything gets wet. Copies on your phone and email.'] },
  { es: ['Compra la SIM antes de llegar', 'La señal es débil y no todos los operadores funcionan igual. Pregunta cuál entra mejor en Nuquí y regístrala con tu documento.'], en: ['Buy the SIM before you arrive', 'Signal is weak and not every carrier works the same. Ask which one works best in Nuquí and register it with your ID.'] },
  { es: ['Anota tu dirección en esta app', 'En Nuquí se ubica por barrio y punto de referencia ("al lado de la iglesia", "frente al muelle"). Guárdalo así.'], en: ['Save your address in this app', 'In Nuquí places are found by neighbourhood and landmark ("next to the church", "opposite the pier"). Save it that way.'] },
  { es: ['Consigue toldillo y repelente', 'En la selva hay zancudos que transmiten paludismo y dengue. Duerme con toldillo y usa repelente al atardecer.'], en: ['Get a mosquito net and repellent', 'Jungle mosquitoes carry malaria and dengue. Sleep under a net and wear repellent at dusk.'] },
  { es: ['Compra botas pantaneras e impermeable', 'Es de los lugares más lluviosos del mundo: botas de caucho, capa y ropa que seque rápido.'], en: ['Buy rubber boots and a raincoat', 'It\'s one of the rainiest places on Earth: rubber boots, a rain cape and quick-dry clothes.'] },
  { es: ['Pide la encuesta del SISBEN', 'Con PPT o documento colombiano te pueden afiliar a salud subsidiada. Pregunta en la Alcaldía.'], en: ['Request the SISBEN survey', 'With a PPT or Colombian ID you can join subsidised health care. Ask at the town hall.'] },
  { es: ['Busca orientación gratis', 'La Personería del municipio atiende a cualquier persona, con o sin papeles.'], en: ['Get free guidance', 'The town\'s Personería helps anyone, with or without papers.'] },
  { es: ['Abre Nequi o Daviplata', 'La mayoría de negocios recibe Nequi. Ábrelo con PPT antes de llegar, por si se acaba el efectivo.'], en: ['Open Nequi or Daviplata', 'Most businesses take Nequi. Open it with a PPT before you arrive, in case you run out of cash.'] },
  { es: ['Registra los números de emergencia', '123 para todo; 146 para emergencias en el mar con la Armada.'], en: ['Save the emergency numbers', '123 for everything; 146 for emergencies at sea with the Navy.'] }
];

// Hablar del Pacífico chocoano: [palabra, significado ES, significado EN, ejemplo]
const COSTENO = [
  ['Paisa', 'Así le dicen en Nuquí a cualquier forastero, venga de donde venga', 'What people in Nuquí call any outsider, wherever they\'re from', 'Ese paisa llegó en el avión de la mañana.'],
  ['¿Qué más, mi hermano?', 'Saludo: ¿cómo estás?', 'Greeting: how are you?', '¿Qué más, mi hermano? ¿Cómo amaneció?'],
  ['Pelao / Pelaíto', 'Niño, muchacho', 'Kid, young guy', 'Los pelaos están jugando fútbol en la playa.'],
  ['Chingo', 'Canoa pequeña de madera para el manglar y el río', 'Small wooden canoe for mangroves and rivers', 'Vamos en chingo por el manglar de Coquí.'],
  ['Potrillo', 'Canoa hecha de un solo tronco', 'Dugout canoe made from one log', 'El pescador salió temprano en su potrillo.'],
  ['La marea', 'Manda en todo: lanchas, caminatas y playas', 'It rules everything: boats, walks and beaches', 'Salimos cuando suba la marea.'],
  ['Azotea', 'Huerta en alto, sobre palos, para sembrar hierbas y cebolla', 'Raised garden on stilts for herbs and onions', 'La señora tiene cilantro en su azotea.'],
  ['Viche', 'Destilado artesanal de caña del Pacífico, patrimonio cultural', 'Artisanal sugarcane spirit of the Pacific, cultural heritage', 'En la fiesta brindaron con viche.'],
  ['Chirimía', 'Música de banda chocoana: clarinete, bombardino, redoblante y platillos', 'Chocó band music: clarinet, euphonium, snare and cymbals', 'Cuando suena la chirimía, todo el mundo baila.'],
  ['Encocado', 'Guiso con leche de coco', 'Coconut-milk stew', 'Hoy hay encocado de pescado.'],
  ['Borojó', 'Fruta del Chocó para jugos espesos', 'Chocó fruit for thick juices', 'Regáleme un jugo de borojó.'],
  ['Bacano / Chévere', 'Muy bueno', 'Cool, great', 'La ballena saltó tres veces, ¡qué bacano!'],
  ['Camellar', 'Trabajar', 'To work', 'Mañana me toca camellar en la posada.'],
  ['Ahorita', 'Dentro de un rato (puede ser mucho rato)', 'In a bit (which can be a long while)', 'Ahorita sale la lancha, cuando suba el agua.'],
  ['Tinto', 'Café negro pequeño (no es vino)', 'Small black coffee (not red wine)', 'Regáleme un tinto.'],
  ['Regáleme…', 'Forma amable de pedir algo, aunque lo pagues', 'Polite way to ask for something, even when paying', 'Regáleme un pescado frito con patacón.'],
  ['¡Qué pena con usted!', 'Disculpe, perdón', 'Excuse me, sorry', 'Qué pena con usted, ¿dónde sale la lancha a Termales?']
];
// Venezuela → Colombia
const VECO = [
  ['Cambur', 'Banano / guineo', 'Banana'], ['Caraota', 'Fríjol', 'Bean'], ['Cotufas', 'Crispetas', 'Popcorn'],
  ['Chamo', 'Pelao', 'Young guy'], ['Pana', 'Mi hermano / parcero', 'Buddy'], ['Jojoto', 'Mazorca', 'Corn on the cob'],
  ['Lechosa', 'Papaya', 'Papaya'], ['Lancha / peñero', 'Lancha', 'Boat'], ['Cédula venezolana', 'Pasaporte o PPT para trámites', 'Passport or PPT for paperwork']
];
// Inglés para trabajar en turismo: [inglés, español, pronunciación aproximada]
const ENG = [
  ['Welcome to Nuquí!', '¡Bienvenido a Nuquí!', 'uél-com tu nu-KÍ'],
  ['The boat leaves at high tide.', 'La lancha sale con la marea alta.', 'de bout livs at jái táid'],
  ['Please put on your life jacket.', 'Por favor, póngase el chaleco salvavidas.', 'plis put on yur láif YÁ-ket'],
  ['Look, a humpback whale!', '¡Mire, una ballena jorobada!', 'luk, a JÓMP-bak uéil'],
  ['We keep our distance from the whales.', 'Guardamos distancia con las ballenas.', 'ui kip áuar DÍS-tans from de uéils'],
  ['The hot springs are forty minutes away.', 'Los termales quedan a cuarenta minutos.', 'de jot springs ar FÓR-ti MÍ-nits a-UÉI'],
  ['Here is the menu.', 'Aquí está el menú.', 'jíer is de MÉ-niu'],
  ['Would you like fish with coconut rice?', '¿Quiere pescado con arroz con coco?', 'wud yu láik fish wid KÓU-ko-nat ráis'],
  ['We only accept cash or Nequi.', 'Solo recibimos efectivo o Nequi.', 'ui ÓN-li ak-SÉPT cash or NÉ-ki'],
  ['There is no ATM here.', 'Aquí no hay cajero.', 'der is nóu ei-ti-ÉM jíer'],
  ['Use repellent at sunset.', 'Use repelente al atardecer.', 'iús ri-PÉ-lent at SÓN-set'],
  ['Sorry, can you repeat that?', 'Perdón, ¿puede repetir?', 'SÓ-ri, can yu ri-PÍT dat'],
  ['Have a nice trip!', '¡Que tenga buen viaje!', 'jav a náis trip']
];
const DIALOGS = [
  { t: { es: 'En el muelle', en: 'At the pier' }, l: [
    ['a', 'Buenas. ¿A qué hora sale la lancha para Termales?', 'Hi. What time does the boat to Termales leave?'],
    ['b', 'Ahorita, cuando suba la marea. ¿Ya tiene chaleco?', 'In a bit, when the tide comes in. Do you have a life jacket?'],
    ['a', 'No. ¿Y cuánto vale el viaje? Solo tengo efectivo.', 'No. And how much is the trip? I only have cash.'],
    ['b', 'Pregunte en la oficina del muelle. El chaleco se lo damos aquí.', 'Ask at the pier office. We\'ll give you the jacket here.']] },
  { t: { es: 'Viendo ballenas', en: 'Whale watching' }, l: [
    ['a', 'Mire allá, ¡está saltando! ¿Nos acercamos más?', 'Look over there, it\'s jumping! Can we get closer?'],
    ['b', 'No, mi hermano. Es una mamá con su cría y hay que guardar distancia.', 'No, my friend. It\'s a mother with her calf and we have to keep our distance.'],
    ['a', 'Tiene razón. ¿Cada cuánto vienen?', 'You\'re right. How often do they come?'],
    ['b', 'Cada año, de julio a octubre. Vienen a parir aquí en el golfo.', 'Every year, from July to October. They come to give birth here in the gulf.']] },
  { t: { es: 'Buscando trabajo', en: 'Looking for work' }, l: [
    ['a', 'Buenos días. Supe que la posada busca a alguien para la cocina. Aquí está mi hoja de vida.', 'Good morning. I heard the lodge needs someone in the kitchen. Here\'s my CV.'],
    ['b', '¿Tiene PPT o documento al día?', 'Do you have a PPT or valid ID?'],
    ['a', 'Sí, tengo PPT. Sé cocinar pescado y hablo un poco de inglés.', 'Yes, I have a PPT. I can cook fish and speak a little English.'],
    ['b', 'Listo. En temporada de ballenas necesitamos gente. Empiece el lunes a prueba.', 'Great. We need people in whale season. Start on Monday on trial.']] },
  { t: { es: 'En urgencias', en: 'At the ER' }, l: [
    ['a', 'Buenas noches. Mi hijo tiene fiebre alta y escalofríos desde ayer.', 'Good evening. My son has had a high fever and chills since yesterday.'],
    ['b', '¿Han estado en la selva o en las veredas?', 'Have you been in the jungle or the villages?'],
    ['a', 'Sí, fuimos a Joví el fin de semana.', 'Yes, we went to Joví at the weekend.'],
    ['b', 'Le vamos a hacer la prueba de paludismo. Lo atendemos aunque no tenga EPS.', 'We\'ll test him for malaria. We\'ll see him even without health insurance.']] }
];

const LIFE = {
  housing: { t: { es: 'Vivienda', en: 'Housing' }, ph: 'house', items: [
    { es: 'Nuquí es pequeño: la cabecera se camina en minutos. Las casas suelen ser de madera, algunas en palafito, y se arriendan por voz a voz más que por internet.', en: 'Nuquí is small: you can walk the town in minutes. Houses are usually wooden, some on stilts, and are rented by word of mouth more than online.' },
    { es: 'Pregunta si la casa tiene tanque para agua lluvia, toldillos y si la luz es estable: hay cortes y en temporada de lluvias se va seguido.', en: 'Ask whether the house has a rainwater tank and mosquito nets, and whether power is stable: there are cuts and it goes out often in the rainy season.' },
    { es: 'En temporada de ballenas (julio a octubre) los arriendos y las posadas suben. El resto del año se consigue más barato.', en: 'In whale season (July–October) rents and lodges go up. The rest of the year it\'s cheaper.' },
    { es: 'Nunca pagues depósito sin ver el lugar y sin un papel firmado con el nombre del dueño. Pide recibo de cada pago: te sirve como prueba de residencia.', en: 'Never pay a deposit without seeing the place and a signed paper in the owner\'s name. Get a receipt for every payment: it works as proof of address.' },
    { es: 'Mucho de lo que se compra llega en avión o en barco desde Buenaventura: la comida empacada y los materiales cuestan más que en la ciudad.', en: 'Much of what you buy arrives by plane or by ship from Buenaventura: packaged food and building materials cost more than in the city.' }] },
  food: { t: { es: 'Comida', en: 'Food' }, ph: 'pescado', items: [
    { es: 'Pescado fresco todos los días: pargo, atún, sierra o merluza, frito con patacón y arroz con coco.', en: 'Fresh fish every day: snapper, tuna, sierra or hake, fried with patacón and coconut rice.' },
    { es: 'Encocados de pescado, camarón o piangua, sancocho de pescado y tapao: la cocina del Pacífico es de las mejores de Colombia.', en: 'Coconut stews of fish, prawns or piangua clams, fish sancocho and tapao: Pacific cooking is among the best in Colombia.' },
    { es: 'Jugos de borojó, chontaduro con sal y miel, y frutas de la selva que no ves en otra parte.', en: 'Borojó juice, peach palm with salt and honey, and jungle fruits you won\'t see anywhere else.' },
    { es: 'El viche, destilado de caña hecho a mano, es patrimonio del Pacífico. Se toma con respeto y con moderación.', en: 'Viche, a hand-made sugarcane spirit, is Pacific heritage. Drink it with respect and in moderation.' },
    { es: 'Harina, arroz y enlatados llegan de afuera: si extrañas arepas venezolanas, trae harina precocida en el equipaje.', en: 'Flour, rice and tinned food come from outside: if you miss Venezuelan arepas, pack pre-cooked corn flour.' }] },
  culture: { t: { es: 'Costumbres', en: 'Customs' }, ph: 'chirimia', items: [
    { es: 'Nuquí es territorio afrocolombiano y de comunidades indígenas emberá, con consejos comunitarios y resguardos. Pide permiso antes de entrar a un territorio o de tomar fotos a las personas.', en: 'Nuquí is Afro-Colombian territory and home to Emberá indigenous communities, with community councils and reserves. Ask permission before entering a territory or photographing people.' },
    { es: 'El turismo aquí es comunitario: contrata guías, lancheros y cocineras del lugar. Así la plata se queda en el pueblo.', en: 'Tourism here is community-run: hire local guides, boatmen and cooks. That way the money stays in town.' },
    { es: 'La música manda: chirimía, tambores, bunde y currulao. En las fiestas de la Virgen del Carmen hay balsadas por el río.', en: 'Music rules: chirimía bands, drums, bunde and currulao. During the Virgen del Carmen festival there are raft processions on the river.' },
    { es: 'Se saluda a todo el mundo: "Buenas" al entrar a una tienda o al cruzarte con alguien. En un pueblo sin carros, todos se conocen.', en: 'Greet everyone: "Buenas" when you enter a shop or pass someone. In a car-free town, everyone knows each other.' },
    { es: 'El tiempo lo marca la marea y la lluvia: los horarios son flexibles. Ten paciencia con las lanchas y los vuelos.', en: 'Time is set by the tide and the rain: schedules are flexible. Be patient with boats and flights.' }] },
  safety: { t: { es: 'Seguridad', en: 'Safety' }, ph: 'lancha', items: [
    { es: '<b>El mar:</b> usa siempre chaleco en la lancha, no te metas al agua donde hay corrientes o con mar picado, y pregunta a los locales en qué playas es seguro nadar.', en: '<b>The sea:</b> always wear a life jacket on the boat, stay out of the water where there are currents or rough seas, and ask locals which beaches are safe for swimming.' },
    { es: '<b>Orden público:</b> en 2026 la Defensoría del Pueblo ha alertado por grupos armados en zonas rurales del Pacífico norte del Chocó, con desplazamientos de comunidades indígenas hacia Jurubirá en noviembre. Antes de ir a veredas apartadas o selva adentro, pregunta en la Alcaldía, la Personería o con guías locales cómo está la situación.', en: '<b>Public order:</b> in 2026 the national Ombudsman has warned about armed groups in rural areas of northern Pacific Chocó, with indigenous communities displaced towards Jurubirá in November. Before going to remote villages or deep into the jungle, ask the town hall, the Personería or local guides about the situation.' },
    { es: '<b>Temblores:</b> el Chocó es zona sísmica (el terremoto del 10 de agosto de 2026 afectó centros de salud de Arusí y Tribugá). Si tiembla fuerte estando en la playa, aléjate de la orilla y busca lo alto.', en: '<b>Earthquakes:</b> Chocó is a seismic zone (the 10 August 2026 quake damaged health posts in Arusí and Tribugá). If a strong quake hits while you\'re on the beach, move away from the shore and head for high ground.' },
    { es: 'No camines solo por trochas de selva ni de noche. Ve con guía y avisa a dónde vas y a qué hora vuelves.', en: 'Don\'t walk jungle trails alone or at night. Go with a guide and tell someone where you\'re going and when you\'ll be back.' },
    { es: 'Desconfía de ofertas de trabajo que piden plata o tu documento: si te extorsionan, llama al 165. Los trámites migratorios no necesitan tramitadores.', en: 'Distrust job offers that ask for money or your ID: if you are extorted, call 165. Immigration procedures need no middlemen.' }] }
};

// Sección "El pueblo" (vista centro)
const GS = {
  what: [
    { es: 'Nuquí queda en el Pacífico norte del Chocó, frente al golfo de Tribugá, entre la selva y el mar. No tiene carretera: se llega en avión o en barco.', en: 'Nuquí lies on the northern Pacific coast of Chocó, facing the Gulf of Tribugá, between jungle and sea. There is no road: you arrive by plane or by ship.' },
    { es: 'La cabecera es pequeña y sin carros. Alrededor hay corregimientos como Arusí, Coquí, Joví, Jurubirá, Panguí, Termales y Tribugá, unidos por lancha o caminos de playa.', en: 'The town is small and car-free. Around it are villages such as Arusí, Coquí, Joví, Jurubirá, Panguí, Termales and Tribugá, linked by boat or beach paths.' },
    { es: 'Su gente vive de la pesca artesanal, el turismo comunitario y la tierra. De aquí son integrantes del grupo ChocQuibTown, que le cantó a Nuquí.', en: 'People live from artisanal fishing, community tourism and the land. Members of the band ChocQuibTown come from here, and they sang about Nuquí.' },
    { es: 'Es de los lugares más lluviosos del planeta, con calor de 26 a 30 °C todo el año.', en: 'It\'s one of the rainiest places on the planet, with 26–30 °C heat all year round.' }
  ],
  doit: [
    [{ es: 'Atardecer en la playa', en: 'Sunset on the beach' }, { es: 'Fútbol en la arena, pelaos jugando y el sol cayendo sobre el golfo.', en: 'Football on the sand, kids playing and the sun setting over the gulf.' }, 'playa'],
    [{ es: 'Pescado frito con patacón', en: 'Fried fish with patacón' }, { es: 'Recién sacado del mar, en cualquier cocina del pueblo.', en: 'Fresh from the sea, at any kitchen in town.' }, 'pescado'],
    [{ es: 'Manglar del río Nuquí', en: 'Nuquí River mangroves' }, { es: 'En canoa, con marea alta, mirando aves y cangrejos.', en: 'By canoe, at high tide, watching birds and crabs.' }, 'manglar'],
    [{ es: 'Surf', en: 'Surfing' }, { es: 'Las olas del Pacífico atraen surfistas de todo el país.', en: 'Pacific waves draw surfers from all over the country.' }, 'surf']
  ],
  tips: [
    { es: 'Lleva efectivo: en el pueblo no hay cajeros. Muchos negocios reciben Nequi, pero la señal falla.', en: 'Carry cash: there are no ATMs in town. Many businesses take Nequi, but the signal drops.' },
    { es: 'En temporada de ballenas llegan muchos turistas: posadas, restaurantes y lancheros buscan ayuda.', en: 'Many tourists arrive in whale season: lodges, restaurants and boatmen look for help.' },
    { es: 'Respeta la marea: pregunta antes de caminar por la playa a otro pueblo, porque el agua puede cerrar el paso.', en: 'Respect the tide: ask before walking along the beach to another village, because the water can cut off the way.' },
    { es: 'Para bancos, notarías y trámites grandes te toca volar a Quibdó o Medellín.', en: 'For banks, notaries and bigger errands you\'ll need to fly to Quibdó or Medellín.' },
    { es: 'No dejes basura en la playa: el plástico termina en el manglar y en el mar de las ballenas.', en: 'Leave no rubbish on the beach: plastic ends up in the mangroves and the whales\' sea.' },
    { es: 'Saluda a los vecinos: en un pueblo todos se conocen y eso abre puertas para trabajo y vivienda.', en: 'Greet your neighbours: in a small town everyone knows each other, and that opens doors for work and housing.' }
  ]
};

// Sección "Playas y termales" (vista costa)
const IS = {
  what: [
    { es: 'Al sur del pueblo la costa se llena de playas vírgenes y corregimientos: Coquí, Joví, Guachalito, Termales y Arusí, hasta Cabo Corrientes.', en: 'South of town the coast is lined with untouched beaches and villages: Coquí, Joví, Guachalito, Termales and Arusí, down to Cabo Corrientes.' },
    { es: 'Se llega en lancha o caminando por la playa. El tiempo depende de la distancia, la hora y el estado de la marea.', en: 'You get there by boat or by walking along the beach. Time depends on distance, time of day and the tide.' },
    { es: 'Termales tiene pozos de agua caliente en medio de la selva y olas buenas para surf en la tarde. Queda a unos 45 minutos en lancha de la cabecera.', en: 'Termales has warm natural pools in the jungle and good afternoon surf. It\'s about 45 minutes by boat from town.' }
  ],
  doit: [
    [{ es: 'Pozos de Termales', en: 'Termales hot pools' }, { es: 'Agua tibia junto al río, rodeada de selva.', en: 'Warm water by the river, surrounded by jungle.' }, 'termales'],
    [{ es: 'Caminata Guachalito–Termales', en: 'Guachalito–Termales walk' }, { es: 'Por la playa, con marea baja.', en: 'Along the beach, at low tide.' }, 'guachalito'],
    [{ es: 'Río Joví y Cascada del Amor', en: 'Joví River & Cascada del Amor' }, { es: 'Kayak o canoa río arriba y baño en la cascada.', en: 'Kayak or canoe upriver and a swim at the falls.' }, 'cascada'],
    [{ es: 'Manglar de Coquí en chingo', en: 'Coquí mangroves by chingo' }, { es: 'Con guías de la comunidad.', en: 'With community guides.' }, 'coqui']
  ],
  tips: [
    { es: 'Pregunta la tabla de mareas antes de salir: hay caminatas que solo se pueden hacer con marea baja.', en: 'Check the tide table before going: some walks are only possible at low tide.' },
    { es: 'Usa chaleco salvavidas en la lancha y guarda celular y documentos en bolsa seca.', en: 'Wear a life jacket on the boat and keep your phone and documents in a dry bag.' },
    { es: 'Ve con guías de cada comunidad: conocen los ríos, los pozos seguros y cuidan el territorio.', en: 'Go with guides from each community: they know the rivers and safe pools, and they look after the land.' },
    { es: 'Lleva efectivo: en los corregimientos se paga la entrada a los termales y los recorridos en plata.', en: 'Bring cash: in the villages you pay for the hot pools and tours in cash.' },
    { es: 'Repelente, bloqueador, sandalias de agua y ropa de cambio.', en: 'Repellent, sunscreen, water shoes and a change of clothes.' },
    { es: 'No te metas al mar con olas fuertes ni en desembocaduras de ríos crecidos.', en: 'Stay out of the sea in big waves and away from swollen river mouths.' }
  ]
};

// Sección "Ballenas y Utría" (vista ronda)
const ML = {
  what: [
    { es: 'Cada año, de julio a octubre (a veces hasta noviembre), las ballenas jorobadas o yubartas llegan desde la Antártida a las aguas del golfo de Tribugá a aparearse y tener sus crías.', en: 'Every year, from July to October (sometimes into November), humpback whales travel from Antarctica to the Gulf of Tribugá to mate and give birth.' },
    { es: 'Se pueden ver desde la playa, pero en lancha, con guía, se ven saltar de cerca. Con ellas llegan también tortugas, delfines y aves migratorias.', en: 'You can see them from the beach, but by boat, with a guide, you see them breach up close. Turtles, dolphins and migratory birds arrive too.' },
    { es: 'El Parque Nacional Natural Utría protege la ensenada, sus manglares y arrecifes. Comparte territorio entre Nuquí, Bahía Solano, Bojayá y Alto Baudó.', en: 'Utría National Natural Park protects the cove, its mangroves and reefs. It spans Nuquí, Bahía Solano, Bojayá and Alto Baudó.' },
    { es: 'La entrada a Utría en 2026 cuesta $28.000 para adultos nacionales. Los extranjeros no residentes pagan una tarifa distinta: confírmala con Parques Nacionales.', en: 'Entry to Utría in 2026 is COP 28,000 for Colombian adults. Non-resident foreigners pay a different rate: confirm it with Parques Nacionales.' }
  ],
  doit: [
    [{ es: 'Avistamiento de ballenas', en: 'Whale watching' }, { es: 'En lancha con guía autorizado, julio a octubre.', en: 'By boat with an authorised guide, July to October.' }, 'ballena'],
    [{ es: 'Ensenada de Utría', en: 'Utría cove' }, { es: 'Senderos, manglar y la historia de las ballenas.', en: 'Trails, mangroves and the whales\' story.' }, 'utria'],
    [{ es: 'Tortugas', en: 'Sea turtles' }, { es: 'Golfinas y carey llegan a desovar a las playas.', en: 'Olive ridleys and hawksbills come to nest on the beaches.' }, 'tortuga'],
    [{ es: 'Selva del Chocó', en: 'Chocó rainforest' }, { es: 'Una de las selvas más biodiversas del mundo.', en: 'One of the most biodiverse rainforests on Earth.' }, 'selva']
  ],
  tips: [
    { es: 'Contrata el avistamiento con operadores y guías locales registrados, no con el primero que ofrezca en el muelle.', en: 'Book whale watching with registered local operators and guides, not the first offer on the pier.' },
    { es: 'Las lanchas deben guardar distancia, apagar o bajar el motor y nunca rodear a una mamá con su cría.', en: 'Boats must keep their distance, cut or slow the engine and never surround a mother and calf.' },
    { es: 'Las mejores horas suelen ser de mañana, con mar calmado. Lleva gorra, bloqueador y bolsa seca para la cámara.', en: 'Mornings with calm seas are usually best. Bring a cap, sunscreen and a dry bag for your camera.' },
    { es: 'Si te mareas, come algo liviano antes de salir y mira el horizonte.', en: 'If you get seasick, eat something light before going out and look at the horizon.' },
    { es: 'En temporada los vuelos y las posadas se llenan: reserva con tiempo.', en: 'In season flights and lodges fill up: book ahead.' },
    { es: 'La temporada da trabajo: guías, lancheros, cocineras y posadas contratan. Hablar inglés suma mucho.', en: 'The season brings work: guides, boatmen, cooks and lodges hire. Speaking English helps a lot.' }
  ]
};

// Videos reales de YouTube (revisados el 9 dic 2026). El robot agrega más en data/videos.json
const VIDEO_LIB = [
  { id: 'Upfai0yZX2c', k: 'centro', t: { es: 'Qué hacer en Nuquí y cómo llegar', en: 'What to do in Nuquí and how to get there' } },
  { id: '81KGRGUQXQo', k: 'centro', t: { es: 'La forma más barata de llegar a Nuquí', en: 'The cheapest way to get to Nuquí' } },
  { id: 'dgntCTPYJmM', k: 'ronda', t: { es: 'La temporada de ballenas en Nuquí', en: 'Whale season in Nuquí' } },
  { id: 'kXFnwDre5J4', k: 'ronda', t: { es: 'Ballenas, Termales y la Cascada del Amor', en: 'Whales, Termales and the Cascada del Amor' } },
  { id: 'lTgUUQw42HY', k: 'ronda', t: { es: 'Ballenas jorobadas en Nuquí', en: 'Humpback whales in Nuquí' } },
  { id: 'x8BS89foNFI', k: 'feria', t: { es: 'Nuquí, el paraíso de las ballenas', en: 'Nuquí, the whales\' paradise' } },
  { id: 'IFoS1Qrex3s', k: 'costa', t: { es: 'Playas de Guachalito, Coquí, Joví y Termales', en: 'Guachalito, Coquí, Joví and Termales beaches' } },
  { id: 'q0Z7sf8Of7o', k: 'costa', t: { es: 'Termales: el pueblo sin vehículos', en: 'Termales: the car-free village' } },
  { id: 'sVKIxw78tpQ', k: 'costa', t: { es: 'Los pozos de Termales', en: 'The Termales hot pools' } },
  { id: 'cmnB9W_aab4', k: 'vida', t: { es: 'Guachalito y el famoso viche', en: 'Guachalito and the famous viche' } }
];

/* ---------- Secciones (vistas) ---------- */
const SECTIONS = [
  { id: 'papers', ph: 'pueblo', badge: { es: 'Plazo', en: 'Deadline' }, t: { es: 'Papeles, PPT y visas', en: 'Papers, PPT & visas' }, s: { es: 'PEP Tutor en Medellín, Visa V, PPT, Check-MIG', en: 'PEP Tutor in Medellín, Visa V, PPT, Check-MIG' } },
  { id: 'work', ph: 'canoa', t: { es: 'Trabajo y salario', en: 'Work & wages' }, s: { es: 'Mínimo 2026 y calculadora', en: '2026 minimum & calculator' } },
  { id: 'ronda', ph: 'ballena', badge: { es: 'Imperdible', en: 'Must-see' }, t: { es: 'Ballenas y Utría', en: 'Whales & Utría' }, s: { es: 'Yubartas de julio a octubre y el parque nacional', en: 'Humpbacks July–October and the national park' } },
  { id: 'costa', ph: 'termales', badge: { es: 'Paseo', en: 'Day trip' }, t: { es: 'Playas y termales', en: 'Beaches & hot springs' }, s: { es: 'Termales, Guachalito, Joví y Coquí', en: 'Termales, Guachalito, Joví and Coquí' } },
  { id: 'feria', ph: 'chirimia', badge: { es: 'Agenda', en: 'Calendar' }, t: { es: 'Fiestas y cultura', en: 'Festivals & culture' }, s: { es: 'Virgen del Carmen, Festival de la Migración, Navidad', en: 'Virgen del Carmen, Migration Festival, Christmas' } },
  { id: 'centro', ph: 'playa', badge: { es: 'Pueblo', en: 'Town' }, t: { es: 'El pueblo', en: 'The town' }, s: { es: 'Playa, río, pescado y la vida sin carros', en: 'Beach, river, fish and car-free life' } },
  { id: 'places', ph: 'guachalito', t: { es: 'Lugares', en: 'Places' }, s: { es: 'Qué conocer, gratis y de pago', en: 'What to see, free and paid' } },
  { id: 'move', ph: 'lancha', t: { es: 'Cómo llegar y moverse', en: 'Getting there & around' }, s: { es: 'Vuelos, lanchas y marea', en: 'Flights, boats and tides' } },
  { id: 'health', ph: 'hospital', t: { es: 'Salud', en: 'Health' }, s: { es: 'Urgencias, paludismo, SISBEN', en: 'ER, malaria, SISBEN' } },
  { id: 'money', ph: 'peso', t: { es: 'Peso y efectivo', en: 'Peso & cash' }, s: { es: 'Sin cajeros: cambio en vivo', en: 'No ATMs: live rates' } },
  { id: 'talk', ph: 'marimba', t: { es: 'Hablar del Pacífico', en: 'Speak Pacific' }, s: { es: 'Palabras, conversaciones e inglés', en: 'Words, dialogues and English' } },
  { id: 'life', ph: 'house', t: { es: 'Vivir aquí', en: 'Living here' }, s: { es: 'Vivienda, comida, costumbres, seguridad', en: 'Housing, food, customs, safety' } },
  { id: 'weather', ph: 'lluvia', t: { es: 'Clima y festivos', en: 'Weather & holidays' }, s: { es: 'Pronóstico y feriados', en: 'Forecast and holidays' } },
  { id: 'first', ph: 'airport', t: { es: 'Primeros días', en: 'First days' }, s: { es: 'Lista paso a paso', en: 'Step-by-step list' } },
  { id: 'map', ph: 'tribuga', t: { es: 'Mapa', en: 'Map' }, s: { es: 'Playas, salud, aeropuerto', en: 'Beaches, health, airport' } },
  { id: 'media', ph: 'ballena2', t: { es: 'Fotos y videos', en: 'Photos & videos' }, s: { es: 'Conoce Nuquí antes de ir', en: 'See Nuquí before you go' } }
];
const WIDE = ['papers', 'ronda', 'costa', 'feria', 'centro', 'media'];


function head(id, title, sub) {
  return `<button class="back" onclick="go('home')">${L(T.back)}</button>
  <div class="sec-head" style="margin-top:0"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div></div>`;
}
const linkBtn = (href, txt, cls = '') => `<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener">${txt}</a>`;

const V = {};

V.home = () => `
  <div class="hero" id="hero">
    <div class="dots" id="hero-dots"></div>
    <span class="cap" id="hero-cap"></span>
    <div class="in">
      <span class="kicker">${L({ es: 'Recién llegado a Nuquí', en: 'Just arrived in Nuquí' })}</span>
      <h1>${L({ es: 'Donde la selva se encuentra con el mar', en: 'Where the jungle meets the sea' })}</h1>
      <p>${L({ es: 'Papeles, trabajo, vuelos y lanchas, salud, cómo hablar del Pacífico, las ballenas, Termales y Utría, en un solo lugar y en tu idioma. Funciona sin internet.', en: 'Papers, work, flights and boats, health, how to speak like the Pacific, the whales, Termales and Utría, all in one place and in your language. Works offline.' })}</p>
    </div>
  </div>
  <div id="alert"></div>
  <div class="live">
    <div class="lc dark"><div class="lab">${L({ es: 'Clima ahora', en: 'Weather now' })}</div><div class="big" id="wx-now"><span class="spin"></span></div><div class="sub" id="wx-sub"></div></div>
    <div class="lc sea"><div class="lab">${L({ es: 'Hora en Nuquí', en: 'Time in Nuquí' })}</div><div class="big" id="clk-co">--:--</div><div class="sub" id="clk-ve"></div></div>
    <div class="lc c3"><div class="lab">${L({ es: '1 dólar hoy', en: '1 US dollar today' })}</div><div class="big" id="fx-usd"><span class="spin"></span></div><div class="sub muted" id="fx-sub"></div></div>
  </div>
  <div id="fiesta-strip"></div>
  <div class="card mt2" id="news-card">
    <div class="row" style="justify-content:space-between"><h3 style="text-transform:uppercase">${L({ es: 'Hoy en Nuquí', en: 'Today in Nuquí' })}</h3><button class="btn sm red" onclick="loadNews(true)">${L({ es: 'Actualizar', en: 'Refresh' })}</button></div>
    <p class="small muted" id="news-meta"></p>
    <div class="status-list mt" id="news-list"><div class="sl"><span class="spin"></span></div></div>
  </div>
  <div class="sec-head"><div><h2>${L({ es: 'Video del día', en: 'Video of the day' })}</h2></div></div>
  <div class="vids">${vidCard(videoOfDay())}</div>
  <div class="ptiles">
    ${SECTIONS.map(s => `<button class="pt ${s.badge ? 'hot' : ''} ${WIDE.includes(s.id) ? 'wide' : ''}" ${s.badge ? `data-badge="${esc(L(s.badge))}"` : ''} ${photo(s.ph)} onclick="go('${s.id}')"><b>${L(s.t)}</b><small>${L(s.s)}</small></button>`).join('')}
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Mi dirección en Nuquí', en: 'My address in Nuquí' })}</h3>
    <p class="small muted">${L({ es: 'Guárdala aquí con barrio y punto de referencia. Si te pierdes, se la muestras a alguien. Solo queda en tu celular.', en: 'Save it here with neighbourhood and a landmark. If you get lost, show it to someone. It stays on your phone only.' })}</p>
    <div class="row mt"><input id="my-addr" placeholder="${L({ es: 'Ej: Barrio Pueblo Nuevo, frente al muelle', en: 'E.g. Barrio Pueblo Nuevo, opposite the pier' })}" value="${esc(store.get('addr', ''))}"><button class="btn red" onclick="saveAddr()">${L({ es: 'Guardar', en: 'Save' })}</button></div>
    <div class="btns"><button class="btn sm" onclick="routeHome()">${L({ es: 'Llévame a casa', en: 'Take me home' })}</button><button class="btn sm ghost" onclick="openShow()">${L({ es: 'Mostrar a alguien', en: 'Show someone' })}</button></div>
  </div>`;

V.feria = () => `
  ${head('feria', L({ es: 'Fiestas y cultura', en: 'Festivals & culture' }), L({ es: 'Lo que viene en Nuquí: la Navidad, la temporada de ballenas, las Fiestas de la Virgen del Carmen y el Festival de la Migración.', en: 'What\'s coming up in Nuquí: Christmas, whale season, the Virgen del Carmen festival and the Migration Festival.' }))}
  <div class="hero" style="min-height:240px" ${photo('chirimia')}><div class="in"><span class="kicker">${L({ es: 'Pacífico chocoano', en: 'Chocó Pacific' })}</span><h1 style="font-size:2.3rem">${L({ es: 'Chirimía, balsadas y ballenas', en: 'Chirimía, rafts and whales' })}</h1><p id="fiesta-next"></p></div></div>
  <div class="status-list" id="fiesta-list"></div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Fiestas de la Virgen del Carmen', en: 'Virgen del Carmen festival' })}</h3>
    <ul class="small">
      <li>${L({ es: 'La fiesta patronal de Nuquí. Llega a su punto más alto el 16 de julio con la misa en honor a la Virgen, la procesión en balsas por el río Nuquí y un gran concierto de cierre.', en: 'Nuquí\'s patron saint festival. It peaks on 16 July with Mass for the Virgin, a raft procession on the Nuquí River and a big closing concert.' })}</li>
      <li>${L({ es: 'Es una muestra de la fe y la identidad del pueblo: se baila tamborito, cumbia, abozao, chirimía y bullerengue.', en: 'It shows the town\'s faith and identity: people dance tamborito, cumbia, abozao, chirimía and bullerengue.' })}</li>
    </ul>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Festival de la Migración', en: 'Migration Festival' })}</h3>
    <ul class="small">
      <li>${L({ es: 'Celebra la llegada de las ballenas jorobadas y las tortugas. Lo organiza la corporación de turismo comunitario Mano Cambiada y pone en el centro a niños y jóvenes.', en: 'It celebrates the arrival of humpback whales and turtles. It\'s organised by the community tourism group Mano Cambiada and puts children and young people at the centre.' })}</li>
      <li>${L({ es: 'En 2025 duró cuatro días, con desfiles, danzas y mensajes para cuidar el mar. Las fechas de 2027 aún no estaban publicadas.', en: 'In 2025 it lasted four days, with parades, dances and messages about caring for the sea. The 2027 dates were not yet published.' })}</li>
    </ul>
  </div>
  <div class="sec-head"><div><h2>${L({ es: 'Lo que vas a ver', en: 'What you\'ll see' })}</h2><p>${L({ es: 'Desliza para ver más.', en: 'Swipe for more.' })}</p></div></div>
  <div class="rail">
    <article class="place"><div class="ph" ${photo('chirimia')}></div><div class="bd"><h3>${L({ es: 'Chirimía', en: 'Chirimía' })}</h3><p>${L({ es: 'La banda chocoana que pone a bailar a todo el pueblo.', en: 'The Chocó brass band that gets the whole town dancing.' })}</p></div></article>
    <article class="place"><div class="ph" ${photo('canoa')}></div><div class="bd"><h3>${L({ es: 'Balsadas', en: 'Raft processions' })}</h3><p>${L({ es: 'Canoas y balsas adornadas acompañan a la Virgen por el río.', en: 'Decorated canoes and rafts carry the Virgin along the river.' })}</p></div></article>
    <article class="place"><div class="ph" ${photo('ballena2')}></div><div class="bd"><h3>${L({ es: 'La migración', en: 'The migration' })}</h3><p>${L({ es: 'Ballenas, tortugas y aves que llegan cada año al golfo.', en: 'Whales, turtles and birds that reach the gulf every year.' })}</p></div></article>
    <article class="place"><div class="ph" ${photo('viche')}></div><div class="bd"><h3>${L({ es: 'Viche y cocina', en: 'Viche & food' })}</h3><p>${L({ es: 'Los sabores del Pacífico en cada fiesta.', en: 'Pacific flavours at every celebration.' })}</p></div></article>
  </div>
  ${vidRail('feria')}
  <div class="card mt2 reveal"><h3>${L({ es: 'Consejos para gozarlo', en: 'Tips to enjoy it' })}</h3><ul class="small">
    <li>${L({ es: 'En julio coinciden la fiesta y las ballenas: compra el vuelo y reserva hospedaje con mucho tiempo.', en: 'In July the festival and the whales coincide: book flights and lodging well ahead.' })}</li>
    <li>${L({ es: 'Si vas en balsa o canoa, chaleco salvavidas siempre.', en: 'If you ride a raft or canoe, always wear a life jacket.' })}</li>
    <li>${L({ es: 'El viche es fuerte: tómalo con calma y no aceptes tragos de desconocidos.', en: 'Viche is strong: take it slowly and never accept drinks from strangers.' })}</li>
    <li>${L({ es: 'Pide permiso antes de fotografiar a las personas en la procesión.', en: 'Ask before photographing people in the procession.' })}</li>
    <li>${L({ es: 'Lleva efectivo: en las fiestas casi todo se paga en plata.', en: 'Bring cash: at festivals almost everything is paid in cash.' })}</li>
  </ul></div>
  <p class="small muted mt">${L({ es: 'Datos de Fontur, Colombia Travel y prensa nacional, revisados el 9 de diciembre de 2026 (hora Colombia). Confirma la programación con la Alcaldía de Nuquí antes de viajar.', en: 'Data from Fontur, Colombia Travel and national press, checked on 9 December 2026 (Colombia time). Confirm the programme with Nuquí town hall before travelling.' })}</p>
  <div class="btns">${linkBtn('https://colombia.travel/es/nuqui', 'Colombia Travel', 'sm red')}<a class="btn sm" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Festival de la Migración Nuquí')}" target="_blank" rel="noopener">${L({ es: 'Videos', en: 'Videos' })}</a></div>`;

function fiestaWhen(f) { return f[3] ? L(f[3]) : `<span style="text-transform:capitalize">${dateLabel(f[0])}</span>`; }
function fiestaRows() {
  const today = todayISO();
  return FIESTAS.map(f => {
    const dt = daysTo(f[0]);
    const pill = f[3] && dt > 0 ? `<span class="pill">${L({ es: 'Por confirmar', en: 'TBC' })}</span>` : f[0] === today ? `<span class="pill free">${L({ es: 'Hoy', en: 'Today' })}</span>` : dt > 0 ? `<span class="pill">${L({ es: 'En ' + dt + ' d', en: 'In ' + dt + ' d' })}</span>` : `<span class="pill paid">${L({ es: 'Ya pasó', en: 'Done' })}</span>`;
    return `<div class="sl" style="${dt < 0 ? 'opacity:.55' : ''}"><div><b>${L(f[1])}</b><small>${fiestaWhen(f)} · ${L(f[2])}</small></div>${pill}</div>`;
  }).join('');
}
function nextFiesta() { const today = todayISO(); return FIESTAS.find(f => f[0] >= today) || null; }
function fiestaIn(f) { const d = daysTo(f[0]); return f[3] ? L(f[3]) : d === 0 ? L({ es: 'hoy', en: 'today' }) : L({ es: 'en ' + d + ' días', en: 'in ' + d + ' days' }); }
function renderFiestas() {
  const box = $('#fiesta-list'); if (box) box.innerHTML = fiestaRows();
  const nf = nextFiesta();
  const p = $('#fiesta-next'); if (p) p.textContent = nf ? L({ es: 'Lo que sigue: ', en: 'Up next: ' }) + L(nf[1]) + ' (' + fiestaIn(nf) + ')' : L({ es: 'Confirma la agenda con la Alcaldía.', en: 'Check the calendar with the town hall.' });
  const s = $('#fiesta-strip');
  if (s) s.innerHTML = nf ? `<div class="card dark mt2" style="cursor:pointer" onclick="go('feria')"><div class="small" style="opacity:.75">${L({ es: 'Agenda de Nuquí', en: 'Nuquí calendar' })}</div><b style="font-family:'Barlow Condensed';font-size:1.45rem;text-transform:uppercase">${L(nf[1])}</b><div class="small" style="opacity:.85">${fiestaWhen(nf)}${nf[3] ? '' : ' · ' + fiestaIn(nf)}</div></div>` : '';
}

V.places = () => {
  const cats = [['city', { es: 'En el pueblo', en: 'In town' }], ['nature', { es: 'Playas, selva y parque', en: 'Beaches, jungle & park' }]];
  const ex = (v, t) => [v, t];
  const S1 = { es: 'Ver sección', en: 'See section' };
  const extra = { pueblo: ex('centro', S1), playa: ex('centro', S1), manglar: ex('centro', S1), utria: ex('ronda', S1), tribuga: ex('ronda', S1), termales: ex('costa', S1), guachalito: ex('costa', S1), jovi: ex('costa', S1), coqui: ex('costa', S1), corrientes: ex('feria', { es: 'Ver fiestas', en: 'See festivals' }) };
  return `${head('places', L({ es: 'Lugares para conocer', en: 'Places to see' }), L({ es: 'Desliza para ver más. Casi todo se llega en lancha: pregunta en el muelle o en tu posada.', en: 'Swipe for more. Almost everything is reached by boat: ask at the pier or your lodge.' }))}
  ${cats.map(c => `<h3 class="mt2" style="text-transform:uppercase">${L(c[1])}</h3><div class="rail mt">${PLACES.filter(p => p.cat === c[0]).map(p => `
    <article class="place"><div class="ph" ${photo(p.id)}><span class="pill ${p.free ? 'free' : 'paid'}">${p.free ? L({ es: 'Gratis', en: 'Free' }) : L({ es: 'Con costo', en: 'Paid' })}</span></div>
      <div class="bd"><h3>${L(p.n)}</h3><p>${L(p.d)}</p>
      <div class="btns"><a class="btn sm red" href="${gmaps(p.q || p.lat + ',' + p.lon)}" target="_blank" rel="noopener">${L({ es: 'Ver ubicación', en: 'Location' })}</a><button class="btn sm ghost" onclick="showOnMap('${p.id}')">${L({ es: 'En el mapa', en: 'On map' })}</button>${extra[p.id] ? `<button class="btn sm" onclick="go('${extra[p.id][0]}')">${L(extra[p.id][1])}</button>` : ''}</div></div></article>`).join('')}</div>`).join('')}`;
};


V.papers = () => `
  ${head('papers', L({ es: 'Papeles, PPT y visas', en: 'Papers, PPT & visas' }), L({ es: 'Entrar, quedarte y trabajar de forma legal en Colombia. Desde Nuquí, los trámites presenciales se hacen volando a Medellín.', en: 'Entering, staying and working legally in Colombia. From Nuquí, in-person procedures mean flying to Medellín.' }))}
  <div id="alert2"></div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Si eres venezolano: las tres vías vigentes', en: 'If you\'re Venezuelan: the three current routes' })}</h3>
    <p class="small">${L({ es: 'Migración Colombia actualizó en septiembre de 2026 las opciones de regularización. La inscripción al PPT para adultos está cerrada.', en: 'Migración Colombia updated the regularization options in September 2026. PPT registration for adults is closed.' })}</p>
    <div class="status-list mt">
      <div class="sl"><div><b>1. PPT — ${L({ es: 'Permiso por Protección Temporal', en: 'Temporary Protection Permit' })}</b><small>${L({ es: 'Sigue abierto solo para niños y adolescentes venezolanos inscritos en un colegio o en programas del ICBF. El plazo para reclamar los PPT aprobados venció el <b>4 de noviembre de 2026</b>: si no alcanzaste a recogerlo, consulta en Migración o en la Personería qué opciones te quedan.', en: 'Still open only for Venezuelan children and teens enrolled in school or ICBF programmes. The deadline to collect approved PPTs passed on <b>4 November 2026</b>: if you missed it, ask Migración or the Personería what options you have left.' })}</small></div></div>
      <div class="sl"><div><b>2. PEP Tutor</b><small>${L({ es: 'Para papás, tutores o cuidadores de menores venezolanos que tenían PPT vigente al 31 de diciembre de 2023. Se pide hasta el <b>31 de diciembre de 2026</b> (Resolución 1747 de 2026). <b>Medellín</b> es una de las 10 ciudades donde se tramita y tiene vuelo directo desde Nuquí.', en: 'For parents, guardians or carers of Venezuelan minors who held a valid PPT on 31 December 2023. Apply by <b>31 December 2026</b> (Resolution 1747 of 2026). <b>Medellín</b> is one of the 10 processing cities and has direct flights from Nuquí.' })}</small></div></div>
      <div class="sl"><div><b>3. Visa V — ${L({ es: 'Visitante Especial', en: 'Special Visitor' })}</b><small>${L({ es: 'Para venezolanos que entraron a Colombia antes del 4 de diciembre de 2024 y cumplen las condiciones de Cancillería. Dura dos años e incluye permiso abierto de trabajo. Requiere verificación previa de Migración.', en: 'For Venezuelans who entered Colombia before 4 December 2024 and meet the Foreign Ministry\'s conditions. Valid two years with an open work permit. Requires prior verification by Migración.' })}</small></div></div>
    </div>
    <div class="note red mt">${L({ es: 'No pueden acceder quienes tienen antecedentes penales, órdenes de expulsión o deportación vigentes, o están privados de la libertad. Migración insiste: no se necesitan intermediarios.', en: 'People with criminal records, active expulsion or deportation orders, or in custody are excluded. Migración insists: no middlemen are needed.' })}</div>
    <div class="btns">${linkBtn('https://www.migracioncolombia.gov.co/', 'Migración Colombia', 'red')}${linkBtn('https://www.cancilleria.gov.co/tramites_servicios/visa', L({ es: 'Visas en Cancillería', en: 'Foreign Ministry visas' }))}${linkBtn('https://help.unhcr.org/colombia/regularizacion-para-personas-venezolanas/', L({ es: 'Guía de ACNUR', en: 'UNHCR guide' }), 'ghost')}</div>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Cómo pedir el PEP Tutor paso a paso', en: 'How to apply for PEP Tutor step by step' })}</h3>
    <ol class="small mt">
      <li>${L({ es: 'Llena el Formulario Único de Trámites (FUT) en el sitio de Migración. Hazlo donde haya buena señal.', en: 'Fill in the Single Procedures Form (FUT) on Migración\'s site. Do it where the signal is good.' })}</li>
      <li>${L({ es: 'Responde la encuesta socioeconómica. Te llega un número de caso al correo.', en: 'Answer the socio-economic survey. You get a case number by email.' })}</li>
      <li>${L({ es: 'Agenda la cita presencial y solo después compra el vuelo a Medellín.', en: 'Book the in-person appointment and only then buy the flight to Medellín.' })}</li>
      <li>${L({ es: 'Lleva tu documento y la prueba del vínculo: registro de nacimiento apostillado si eres papá o mamá; sentencia, escritura o acta si eres tutor o cuidador.', en: 'Bring your ID and proof of the relationship: apostilled birth certificate if you\'re the parent; court ruling, deed or record if you\'re a guardian or carer.' })}</li>
      <li>${L({ es: 'Migración tiene 30 días para responder. Si lo aprueban, recoge el permiso a tiempo.', en: 'Migración has 30 days to reply. If approved, collect the permit on time.' })}</li>
    </ol>
  </div>
  <div class="grid g2 stack mt2">
    <div class="card reveal">
      <h3>${L({ es: 'Si vienes de visita', en: 'If you\'re visiting' })}</h3>
      <ul class="small">
        <li>${L({ es: 'La mayoría de latinoamericanos entra sin visa como turista por 90 días, prorrogables hasta 180 días en el año. Confirma tu caso en Cancillería.', en: 'Most Latin Americans enter visa-free as tourists for 90 days, extendable to 180 days a year. Confirm your case with the Foreign Ministry.' })}</li>
        <li>${L({ es: '<b>Check-MIG:</b> formulario gratuito de Migración que debes llenar antes de entrar y salir del país.', en: '<b>Check-MIG:</b> free Migración form you must fill in before entering and leaving the country.' })}</li>
        <li>${L({ es: 'Como turista <b>no puedes trabajar</b>, ni siquiera "por días" en una posada.', en: 'As a tourist you <b>cannot work</b>, not even casual days at a lodge.' })}</li>
      </ul>
      <div class="btns">${linkBtn('https://www.migracioncolombia.gov.co/', 'Check-MIG', 'sm')}</div>
    </div>
    <div class="card reveal">
      <h3>${L({ es: 'Lo que te abre tener papeles', en: 'What papers open up for you' })}</h3>
      <ul class="small">
        <li>${L({ es: 'Trabajo formal con contrato, prima, vacaciones y cesantías.', en: 'Formal work with a contract, bonuses, holidays and severance.' })}</li>
        <li>${L({ es: 'Salud: SISBEN y afiliación a una EPS.', en: 'Health: SISBEN and joining an EPS insurer.' })}</li>
        <li>${L({ es: 'Cuenta bancaria, Nequi o Daviplata.', en: 'Bank account, Nequi or Daviplata.' })}</li>
        <li>${L({ es: 'Estudiar, convalidar títulos y hacer cursos gratis del SENA, muchos virtuales.', en: 'Study, validate diplomas and take free SENA courses, many online.' })}</li>
        <li>${L({ es: 'Si tu hijo nació en Colombia, pregunta en la Registraduría por su registro civil y nacionalidad.', en: 'If your child was born in Colombia, ask the Registry about their birth record and nationality.' })}</li>
      </ul>
    </div>
  </div>
  <div class="sec-head"><div><h2>${L({ es: 'Oficinas', en: 'Offices' })}</h2></div></div>
  <div class="status-list">${OFFICES.map(o => `<div class="sl reveal"><div><b>${L(o.n)}</b><small>${esc(o.a)} · ${L(o.h)}</small><small><a href="${gmaps(o.a)}" target="_blank" rel="noopener">${L({ es: 'Ver en el mapa', en: 'See on map' })}</a></small></div>${o.telS ? `<a class="call ink" href="tel:${o.tel}">${L({ es: 'Llamar', en: 'Call' })}</a>` : ''}</div>`).join('')}</div>`;

V.work = () => `
  ${head('work', L({ es: 'Trabajo y salario', en: 'Work & wages' }), L({ es: 'Salario mínimo 2026 de $1.750.905 (Decreto 0159 de 2026, vigente) y jornada de 42 horas desde el 15 de julio de 2026.', en: '2026 minimum wage of COP 1,750,905 (Decree 0159 of 2026, in force) and 42-hour week since 15 July 2026.' }))}
  <div class="live" style="margin-top:0">
    <div class="lc dark"><div class="lab">${L({ es: 'Salario mínimo', en: 'Minimum wage' })}</div><div class="big">${cop(WAGE.month)}</div><div class="sub">${L({ es: 'Mensual, antes de descuentos', en: 'Monthly, before deductions' })}</div></div>
    <div class="lc sea"><div class="lab">${L({ es: 'Con auxilio de transporte', en: 'With transport allowance' })}</div><div class="big">${cop(WAGE.total)}</div><div class="sub">${L({ es: 'Auxilio: ', en: 'Allowance: ' })}${cop(WAGE.aux)}</div></div>
    <div class="lc c3"><div class="lab">${L({ es: 'Hora ordinaria', en: 'Ordinary hour' })}</div><div class="big">${cop(WAGE.hour)}</div><div class="sub muted" id="wage-usd">${L({ es: 'Salario ÷ 210 horas', en: 'Wage ÷ 210 hours' })}</div></div>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Recargos (sobre la hora ordinaria)', en: 'Surcharges (on the ordinary hour)' })}</h3>
    <table class="t mt"><tr><th>${L({ es: 'Concepto', en: 'Item' })}</th><th>%</th><th>${L({ es: 'Valor hora', en: 'Hourly' })}</th></tr>
      ${[[{ es: 'Hora nocturna (7 p. m. a 6 a. m.)', en: 'Night hour (7 pm to 6 am)' }, 35], [{ es: 'Hora extra diurna', en: 'Daytime overtime' }, 25], [{ es: 'Hora extra nocturna', en: 'Night overtime' }, 75], [{ es: 'Domingo o festivo', en: 'Sunday or holiday' }, 90], [{ es: 'Extra diurna en domingo o festivo', en: 'Daytime overtime, Sunday/holiday' }, 115], [{ es: 'Extra nocturna en domingo o festivo', en: 'Night overtime, Sunday/holiday' }, 165]].map(r => `<tr><td>${L(r[0])}</td><td class="n">+${r[1]}%</td><td class="n">${cop(WAGE.hour * (1 + r[1] / 100))}</td></tr>`).join('')}
    </table>
    <p class="small muted mt">${L({ es: 'El recargo por domingo y festivo subió al 90% el 1 de julio de 2026 (Ley 2466). El auxilio de transporte no entra en la base de estos cálculos.', en: 'The Sunday/holiday surcharge rose to 90% on 1 July 2026 (Law 2466). The transport allowance isn\'t part of the base for these.' })}</p>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Calculadora de sueldo', en: 'Pay calculator' })}</h3>
    <div class="grid g3">
      <div><label class="f">${L({ es: 'Horas por semana', en: 'Hours per week' })}</label><input id="w-h" type="number" min="1" max="42" value="42" oninput="calcWage()"></div>
      <div><label class="f">${L({ es: 'Horas nocturnas por semana', en: 'Night hours per week' })}</label><input id="w-n" type="number" min="0" max="42" value="0" oninput="calcWage()"></div>
      <div><label class="f">${L({ es: 'Domingos o festivos al mes', en: 'Sundays/holidays per month' })}</label><input id="w-d" type="number" min="0" max="10" value="0" oninput="calcWage()"></div>
    </div>
    <div id="w-out" class="mt"></div>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Tus derechos', en: 'Your rights' })}</h3>
    <ul class="small">
      <li>${L({ es: 'Con PPT, visa o documento colombiano tienes los mismos derechos laborales que cualquier trabajador en Colombia, también en un pueblo apartado.', en: 'With a PPT, visa or Colombian ID you have the same labour rights as any worker in Colombia, even in a remote town.' })}</li>
      <li>${L({ es: 'Si ganas hasta dos salarios mínimos te deben pagar el auxilio de transporte.', en: 'If you earn up to two minimum wages you must get the transport allowance.' })}</li>
      <li>${L({ es: 'Te descuentan 4% para salud y 4% para pensión; el empleador paga su parte y te afilia a riesgos laborales (ARL). En las lanchas y el mar la ARL es clave.', en: '4% for health and 4% for pension come off your pay; the employer pays its share and enrols you in workplace-risk insurance (ARL). On boats and at sea, ARL really matters.' })}</li>
      <li>${L({ es: 'Pide contrato por escrito y desprendible de pago. Guarda fotos de todo.', en: 'Ask for a written contract and payslips. Keep photos of everything.' })}</li>
      <li>${L({ es: 'Lo que más mueve trabajo en Nuquí: turismo comunitario (posadas, cocina, guías, lancheros), pesca artesanal, cultivos de plátano, coco y borojó, construcción y comercio. La temporada de ballenas, de julio a octubre, es cuando más se contrata. Hablar inglés te abre puertas.', en: 'What drives work in Nuquí: community tourism (lodges, cooking, guides, boatmen), artisanal fishing, plantain, coconut and borojó farming, construction and retail. Whale season, July to October, is when most hiring happens. English opens doors.' })}</li>
      <li>${L({ es: 'Busca vacantes en el Servicio Público de Empleo y la Agencia de Empleo del SENA, y haz cursos virtuales gratis del SENA (guianza, cocina, inglés).', en: 'Find jobs at the Public Employment Service and the SENA Jobs Agency, and take free online SENA courses (guiding, cooking, English).' })}</li>
    </ul>
    <div class="btns">${linkBtn('https://www.serviciodeempleo.gov.co/', L({ es: 'Servicio de Empleo', en: 'Employment Service' }), 'sm red')}${linkBtn('https://agenciapublicadeempleo.sena.edu.co/', L({ es: 'Agencia de Empleo SENA', en: 'SENA Jobs Agency' }), 'sm')}</div>
  </div>`;

function featureView(id, data, o) {
  return `${head(id, L(o.title), L(o.sub))}
  <div class="hero" style="min-height:260px" ${photo(o.ph)}><div class="in"><span class="kicker">${L(o.kicker)}</span><h1 style="font-size:2.3rem">${L(o.h1)}</h1><p>${L(o.p)}</p></div></div>
  <div class="card reveal"><h3>${L({ es: 'Qué es', en: 'What it is' })}</h3><ul class="small">${data.what.map(x => `<li>${L(x)}</li>`).join('')}</ul></div>
  ${o.extra || ''}
  <div class="sec-head"><div><h2>${L({ es: 'Qué hacer', en: 'What to do' })}</h2><p>${L({ es: 'Desliza para ver más.', en: 'Swipe for more.' })}</p></div></div>
  <div class="rail">${data.doit.map(d => `<article class="place"><div class="ph" ${photo(d[2])}></div><div class="bd"><h3>${L(d[0])}</h3><p>${L(d[1])}</p></div></article>`).join('')}</div>
  <div class="sec-head"><div><h2>${L(o.tipsT)}</h2></div></div>
  <div class="status-list">${data.tips.map((t, i) => `<div class="sl reveal"><div>${num(L(t), i)}</div></div>`).join('')}</div>
  ${vidRail(id)}
  <div class="btns mt2"><button class="btn red" onclick="showOnMap('${o.mapId}')">${L({ es: 'Ver en el mapa', en: 'See on map' })}</button><a class="btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(o.yt)}" target="_blank" rel="noopener">${L({ es: 'Más en YouTube', en: 'More on YouTube' })}</a></div>`;
}
V.centro = () => featureView('centro', GS, {
  title: { es: 'El pueblo', en: 'The town' }, sub: { es: 'La playa, el río, el pescado y la vida sin carros.', en: 'The beach, the river, the fish and car-free life.' },
  ph: 'playa', kicker: { es: 'Nuquí, Chocó', en: 'Nuquí, Chocó' }, h1: { es: 'Un pueblo al ritmo de la marea', en: 'A town that runs on the tide' },
  p: { es: 'Selva verde a la espalda y el golfo de Tribugá al frente.', en: 'Green jungle behind and the Gulf of Tribugá in front.' },
  tipsT: { es: 'Consejos de latino a latino', en: 'Tips from Latinos to Latinos' }, mapId: 'pueblo', yt: 'Nuquí Chocó'
});
V.ronda = () => featureView('ronda', ML, {
  title: { es: 'Ballenas y Utría', en: 'Whales & Utría' }, sub: { es: 'La sala de partos de las ballenas jorobadas.', en: 'The humpback whales\' nursery.' },
  ph: 'ballena', kicker: { es: 'Julio a octubre', en: 'July to October' }, h1: { es: 'Llegan las yubartas', en: 'The humpbacks arrive' },
  p: { es: 'Saltos, cantos y ballenatos frente a la playa.', en: 'Breaches, songs and calves right off the beach.' },
  tipsT: { es: 'Para verlas bien y sin molestarlas', en: 'To see them well without disturbing them' }, mapId: 'utria', yt: 'ballenas Nuquí',
  extra: `<div class="card mt2 reveal" style="display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:center"><div class="ph" style="height:110px;border-radius:12px;background:center/cover" ${photo('utria')}></div><div><h3>${L({ es: 'Parque Nacional Natural Utría', en: 'Utría National Natural Park' })}</h3><p class="small">${L({ es: 'Entrada 2026: $28.000 para adultos nacionales. Se llega en lancha desde Nuquí o Bahía Solano.', en: '2026 entry: COP 28,000 for Colombian adults. Reached by boat from Nuquí or Bahía Solano.' })}</p><div class="btns"><a class="btn sm red" href="https://www.parquesnacionales.gov.co/" target="_blank" rel="noopener">Parques Nacionales</a></div></div></div>`
});
V.costa = () => featureView('costa', IS, {
  title: { es: 'Playas y termales', en: 'Beaches & hot springs' }, sub: { es: 'Termales, Guachalito, Joví, Coquí y Arusí.', en: 'Termales, Guachalito, Joví, Coquí and Arusí.' },
  ph: 'termales', kicker: { es: 'Paseo en lancha', en: 'Boat trip' }, h1: { es: 'Agua tibia en la selva', en: 'Warm water in the jungle' },
  p: { es: 'Playas vírgenes, ríos claros y pozos termales a unos 45 minutos del pueblo.', en: 'Untouched beaches, clear rivers and hot pools about 45 minutes from town.' },
  tipsT: { es: 'Antes de ir', en: 'Before you go' }, mapId: 'termales', yt: 'Termales Nuquí Guachalito'
});

V.move = () => `
  ${head('move', L({ es: 'Cómo llegar y moverse', en: 'Getting there & around' }), L({ es: 'A Nuquí no llega ninguna carretera: se entra en avión o en barco, y afuera del pueblo todo es lancha o caminata.', en: 'No road reaches Nuquí: you come in by plane or ship, and outside town everything is by boat or on foot.' }))}
  <div class="live" style="margin-top:0">
    <div class="lc dark"><div class="lab">${L({ es: 'Carreteras', en: 'Roads' })}</div><div class="big">0</div><div class="sub">${L({ es: 'Solo avión o barco', en: 'Plane or ship only' })}</div></div>
    <div class="lc sea"><div class="lab">${L({ es: 'Desde Quibdó', en: 'From Quibdó' })}</div><div class="big">~30 min</div><div class="sub">${L({ es: 'De los vuelos más cortos del país', en: 'One of the country\'s shortest flights' })}</div></div>
    <div class="lc c3"><div class="lab">${L({ es: 'Desde Medellín', en: 'From Medellín' })}</div><div class="big">~1 h</div><div class="sub muted">${L({ es: 'Aeropuerto Olaya Herrera', en: 'Olaya Herrera airport' })}</div></div>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Vuelos al aeropuerto Reyes Murillo', en: 'Flights to Reyes Murillo airport' })}</h3>
    <ul class="small">
      <li>${L({ es: '<b>Medellín:</b> Satena vuela todos los días desde el aeropuerto Olaya Herrera (el del centro, no el de Rionegro). Clic Air también tiene ruta directa.', en: '<b>Medellín:</b> Satena flies daily from Olaya Herrera airport (the city one, not Rionegro). Clic Air also flies direct.' })}</li>
      <li>${L({ es: '<b>Quibdó:</b> Satena une la capital del Chocó con Nuquí en unos 30 minutos; en 2026 sumó frecuencias en esta ruta.', en: '<b>Quibdó:</b> Satena links Chocó\'s capital with Nuquí in about 30 minutes; it added frequencies on this route in 2026.' })}</li>
      <li>${L({ es: '<b>Bogotá:</b> Satena abrió ruta directa el 30 de octubre de 2025, los jueves y domingos al arrancar.', en: '<b>Bogotá:</b> Satena opened a direct route on 30 October 2025, flying Thursdays and Sundays at launch.' })}</li>
      <li>${L({ es: '<b>Cali:</b> Satena programa vuelos martes y sábado. Confirma días y horarios al comprar: cambian por temporada y por el estado de la pista.', en: '<b>Cali:</b> Satena schedules Tuesday and Saturday flights. Confirm days and times when booking: they change by season and runway conditions.' })}</li>
      <li>${L({ es: 'Los aviones son pequeños: revisa cuánto equipaje te dejan llevar y llega temprano. Con lluvia fuerte los vuelos se retrasan.', en: 'Planes are small: check your baggage allowance and arrive early. Heavy rain delays flights.' })}</li>
    </ul>
    <div class="btns">${linkBtn('https://satena.com/', 'Satena', 'sm red')}</div>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Al llegar', en: 'On arrival' })}</h3>
    <ul class="small">
      <li>${L({ es: 'El municipio cobra una tasa de entrada a los turistas (en 2025 era de $39.000). Pregunta el valor de este año y lleva efectivo.', en: 'The town charges tourists an entry fee (COP 39,000 in 2025). Ask this year\'s amount and bring cash.' })}</li>
      <li>${L({ es: 'Del aeropuerto al pueblo se camina. Si vas a una posada en las playas, sus lanchas te recogen en el muelle.', en: 'You can walk from the airport to town. If you\'re staying at a beach lodge, its boat picks you up at the pier.' })}</li>
    </ul>
  </div>
  <div class="grid g2 stack mt2">
    <div class="card reveal"><h3>${L({ es: 'Lanchas', en: 'Boats' })}</h3><p class="small">${L({ es: 'Son el bus del Pacífico. Salen del muelle según la marea, no según el reloj. Acuerda el precio antes, usa chaleco y guarda todo en bolsa seca.', en: 'They\'re the Pacific\'s bus. They leave the pier by the tide, not the clock. Agree the price first, wear a life jacket and keep everything in a dry bag.' })}</p></div>
    <div class="card reveal"><h3>${L({ es: 'Caminando por la playa', en: 'Walking the beach' })}</h3><p class="small">${L({ es: 'Entre pueblos cercanos se camina por la arena con marea baja. Pregunta la hora de la marea antes de salir para que no te deje atrapado.', en: 'Nearby villages are linked by beach walks at low tide. Ask the tide time before leaving so you don\'t get cut off.' })}</p></div>
    <div class="card reveal"><h3>${L({ es: 'En barco desde Buenaventura', en: 'By ship from Buenaventura' })}</h3><p class="small">${L({ es: 'Barcos de carga llevan pasajeros por la costa. Es más barato pero el viaje es largo e incómodo. Pregunta por empresas formales y con chalecos.', en: 'Cargo ships carry passengers up the coast. It\'s cheaper but long and uncomfortable. Ask for formal companies with life jackets.' })}</p></div>
    <div class="card reveal"><h3>${L({ es: 'En el pueblo', en: 'In town' })}</h3><p class="small">${L({ es: 'No hay carros ni taxis: todo se hace a pie. Lleva botas de caucho para los días de barro.', en: 'There are no cars or taxis: everything is on foot. Bring rubber boots for muddy days.' })}</p></div>
  </div>
  <div class="card mt2 reveal"><h3>${L({ es: '¿Dónde queda?', en: 'Where is it?' })}</h3>
    <label class="f">${L({ es: 'Lugar', en: 'Place' })}</label>
    <div class="row"><input id="j-to" placeholder="${L({ es: 'Ej: Termales, Guachalito, aeropuerto', en: 'E.g. Termales, Guachalito, airport' })}"><button class="btn red" onclick="planTrip()">${L({ es: 'Buscar', en: 'Go' })}</button></div>
    <p class="small muted mt">${L({ es: 'Abre Google Maps. Ojo: Maps no conoce las rutas de lancha; pregunta siempre en el muelle.', en: 'Opens Google Maps. Note: Maps doesn\'t know boat routes; always ask at the pier.' })}</p>
  </div>`;

V.health = () => `
  ${head('health', L({ es: 'Salud', en: 'Health' }), L({ es: 'Dónde ir según lo que te pase, en un pueblo sin carretera.', en: 'Where to go depending on what happens, in a town with no road.' }))}
  <div class="sosgrid">
    <a class="sosbtn" href="tel:123"><strong>123</strong><span>${L({ es: 'Emergencias', en: 'Emergencies' })}</span><small>${L({ es: 'Si es grave, llama ya', en: 'If serious, call now' })}</small></a>
    <a class="sosbtn sea" href="tel:146"><strong>146</strong><span>${L({ es: 'Armada', en: 'Navy' })}</span><small>${L({ es: 'Emergencias en el mar', en: 'Emergencies at sea' })}</small></a>
  </div>
  <div class="note red mt2">${L({ es: '<b>En urgencias te tienen que atender</b>, aunque no tengas papeles, EPS ni plata. La atención inicial de urgencias es obligatoria en Colombia.', en: '<b>The ER must treat you</b>, even without papers, insurance or money. Initial emergency care is mandatory in Colombia.' })}</div>
  <div class="status-list mt2">
    <div class="sl reveal"><div><b>${L({ es: 'Centro de salud de la cabecera', en: 'Town health centre' })}</b><small>${L({ es: 'El servicio público de Nuquí, con urgencias de baja complejidad. Los corregimientos tienen puestos de salud pequeños.', en: 'Nuquí\'s public service, with basic emergency care. The villages have small health posts.' })}</small></div><a class="call" href="${gmaps('Hospital Nuquí, Chocó')}" target="_blank" rel="noopener">${L({ es: 'Mapa', en: 'Map' })}</a></div>
    <div class="sl reveal"><div><b>${L({ es: 'Remisiones a Quibdó o Medellín', en: 'Transfers to Quibdó or Medellín' })}</b><small>${L({ es: 'Lo grave sale en avión. El traslado depende del clima y de la pista: ha habido demoras de días. Si tienes una enfermedad de cuidado, trae tus medicamentos y piensa bien antes de instalarte lejos.', en: 'Serious cases are flown out. Transfers depend on the weather and runway: there have been delays of days. If you have a serious condition, bring your medicines and think carefully before settling far away.' })}</small></div><a class="call ink" href="${gmaps('Quibdó, Chocó hospital')}" target="_blank" rel="noopener">${L({ es: 'Mapa', en: 'Map' })}</a></div>
  </div>
  <div class="card mt2 reveal"><h3>${L({ es: 'Paludismo y dengue', en: 'Malaria and dengue' })}</h3><p class="small">${L({ es: 'En la selva del Chocó hay zancudos que transmiten paludismo (malaria) y dengue. Duerme con toldillo, usa repelente y manga larga al atardecer. Si te da fiebre, escalofríos o dolor de cuerpo, ve al centro de salud y di que estuviste en el Chocó: la prueba es rápida. Pregunta también por la vacuna contra la fiebre amarilla antes de viajar.', en: 'Chocó\'s jungle has mosquitoes that carry malaria and dengue. Sleep under a net, wear repellent and long sleeves at dusk. If you get fever, chills or body aches, go to the health centre and say you\'ve been in Chocó: the test is quick. Ask about the yellow fever vaccine before travelling too.' })}</p></div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Cómo afiliarte a salud', en: 'How to get health cover' })}</h3>
    <ol class="small">
      <li>${L({ es: 'Con PPT, visa o cédula pide la <b>encuesta del SISBEN</b> en la Alcaldía.', en: 'With a PPT, visa or Colombian ID, request the <b>SISBEN survey</b> at the town hall.' })}</li>
      <li>${L({ es: 'Si quedas clasificado, te afilias a una EPS del régimen subsidiado sin pagar.', en: 'If you qualify, you join a subsidised EPS insurer at no cost.' })}</li>
      <li>${L({ es: 'Si tienes contrato de trabajo, el empleador te afilia a una EPS del régimen contributivo.', en: 'If you have a job contract, your employer enrols you in a contributory EPS.' })}</li>
      <li>${L({ es: 'Las vacunas del esquema nacional son gratis para todos los niños, tengan o no papeles.', en: 'National-schedule vaccines are free for all children, with or without papers.' })}</li>
    </ol>
  </div>
  <div class="note mt2">${L({ es: 'Calor y humedad todo el año: toma mucha agua, usa bloqueador y cuida las heridas pequeñas, que en la humedad se infectan fácil.', en: 'Heat and humidity all year: drink lots of water, wear sunscreen and look after small cuts, which get infected easily in the damp.' })}</div>`;

V.weather = () => `
  ${head('weather', L({ es: 'Clima y festivos', en: 'Weather & holidays' }), L({ es: 'Calor húmedo de 26 a 30 °C todo el año en uno de los lugares más lluviosos del planeta. Llueve casi todos los días; de enero a marzo suele haber algo más de sol.', en: 'Humid 26–30 °C heat all year in one of the rainiest places on the planet. It rains almost every day; January to March tends to be a bit sunnier.' }))}
  <div class="card dark"><div class="small" style="opacity:.75">${L({ es: 'Pronóstico en Nuquí', en: 'Nuquí forecast' })}</div><div class="big" id="wx-now2" style="font-family:'Barlow Condensed';font-size:2.4rem;font-weight:800"><span class="spin"></span></div><div class="days" id="wx-days"></div></div>
  <div class="note mt2">${L({ es: 'Con aguaceros fuertes los ríos crecen de golpe, el mar se pone bravo y los vuelos se cancelan. No salgas en lancha con mal tiempo y sigue los avisos de la Alcaldía y la Armada.', en: 'In heavy rain rivers rise suddenly, the sea gets rough and flights are cancelled. Don\'t go out by boat in bad weather and follow town hall and Navy alerts.' })}</div>
  <div class="card mt2 reveal"><h3>${L({ es: 'Qué empacar', en: 'What to pack' })}</h3><ul class="small">
    <li>${L({ es: 'Ropa liviana que seque rápido, impermeable y botas de caucho.', en: 'Light quick-dry clothes, a raincoat and rubber boots.' })}</li>
    <li>${L({ es: 'Repelente, bloqueador, gorra y toldillo.', en: 'Repellent, sunscreen, a cap and a mosquito net.' })}</li>
    <li>${L({ es: 'Bolsa seca para celular y documentos, y linterna: se va la luz.', en: 'A dry bag for phone and documents, and a torch: power cuts happen.' })}</li>
    <li>${L({ es: 'Efectivo en billetes pequeños y tus medicamentos de siempre.', en: 'Cash in small notes and your usual medicines.' })}</li>
    <li>${L({ es: 'Documentos apostillados (nacimiento, antecedentes, títulos) si vas a hacer trámites.', en: 'Apostilled documents (birth, police record, diplomas) if you\'ll do paperwork.' })}</li>
  </ul></div>
  <div class="sec-head"><div><h2>${L({ es: 'Festivos', en: 'Public holidays' })}</h2><p id="next-hol"></p></div></div>
  <div class="status-list" id="hol-list"></div>
  <p class="small muted mt">${L({ es: 'En Colombia muchos festivos se pasan al lunes (Ley Emiliani).', en: 'In Colombia many holidays move to Monday (Emiliani Law).' })}</p>`;

V.map = () => `
  ${head('map', L({ es: 'Mapa de Nuquí y el golfo de Tribugá', en: 'Map of Nuquí & the Gulf of Tribugá' }), L({ es: 'Toca un punto para ver detalles. Las ubicaciones de playas y corregimientos son aproximadas.', en: 'Tap a point for details. Beach and village locations are approximate.' }))}
  <div class="chips" id="map-chips">
    ${[['all', { es: 'Todo', en: 'All' }], ['city', { es: 'Pueblo', en: 'Town' }], ['nature', { es: 'Playas y parque', en: 'Beaches & park' }], ['help', { es: 'Salud y viajes', en: 'Health & travel' }]].map((c, i) => `<button data-c="${c[0]}" class="${i ? '' : 'on'}" onclick="mapFilter('${c[0]}')">${L(c[1])}</button>`).join('')}
  </div>
  <div id="map"></div>
  <div class="btns"><button class="btn red sm" onclick="locateMe()">${L({ es: 'Dónde estoy', en: 'Where am I' })}</button><a class="btn sm ghost" href="${gmaps(CITY)}" target="_blank" rel="noopener">${L({ es: 'Abrir en Google Maps', en: 'Open in Google Maps' })}</a></div>`;

V.media = () => `
  ${head('media', L({ es: 'Fotos y videos', en: 'Photos & videos' }), L({ es: 'Fotos reales de Wikimedia Commons y videos de YouTube. Toca una foto para ver ese lugar en el mapa.', en: 'Real photos from Wikimedia Commons and YouTube videos. Tap a photo to see that place on the map.' }))}
  <div class="gal">${PLACES.map(p => `<figure ${photo(p.id)} onclick="showOnMap('${p.id}')"><figcaption>${L(p.n)}</figcaption></figure>`).join('')}
    <figure ${photo('ballena')} onclick="go('ronda')"><figcaption>${L({ es: 'Ballena jorobada', en: 'Humpback whale' })}</figcaption></figure>
    <figure ${photo('tortuga')} onclick="go('ronda')"><figcaption>${L({ es: 'Tortuga golfina', en: 'Olive ridley turtle' })}</figcaption></figure>
    <figure ${photo('selva')}><figcaption>${L({ es: 'Selva del Chocó', en: 'Chocó rainforest' })}</figcaption></figure>
    <figure ${photo('borojo')}><figcaption>${L({ es: 'Borojó', en: 'Borojó fruit' })}</figcaption></figure>
    <figure ${photo('encocado')}><figcaption>${L({ es: 'Cocina con coco', en: 'Coconut cooking' })}</figcaption></figure>
    <figure ${photo('surf')} onclick="go('costa')"><figcaption>${L({ es: 'Olas del Pacífico', en: 'Pacific waves' })}</figcaption></figure></div>
  <div class="sec-head"><div><h2>${L({ es: 'Videos nuevos', en: 'New videos' })}</h2><p id="rv-note">${L({ es: 'El robot los busca en YouTube cada 30 minutos.', en: 'The robot looks for them on YouTube every 30 minutes.' })}</p></div></div>
  <div class="vids" id="robot-vids"></div>
  <div class="sec-head"><div><h2>${L({ es: 'Videos de Nuquí', en: 'Nuquí videos' })}</h2><p>${L({ es: 'Toca uno para verlo aquí mismo.', en: 'Tap one to watch it right here.' })}</p></div></div>
  <div class="vids">${VIDEO_LIB.map(vidCard).join('')}</div>
  <div class="btns mt2"><a class="btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Nuquí Chocó')}" target="_blank" rel="noopener">${L({ es: 'Más en YouTube', en: 'More on YouTube' })}</a></div>`;


V.sos = () => `
  ${head('sos', 'SOS', L({ es: 'Toca un número para llamar.', en: 'Tap a number to call.' }))}
  <div class="sosgrid">${EMERG.map(e => `<a class="sosbtn ${e.cls}" href="tel:${e.n}"><strong>${e.n}</strong><span>${L(e.t)}</span><small>${L(e.s)}</small></a>`).join('')}</div>
  <div class="sec-head"><div><h2>${L({ es: 'Ayuda y oficinas', en: 'Help & offices' })}</h2></div></div>
  <div class="status-list">${OFFICES.filter(o => o.telS).map(o => `<div class="sl"><div><b>${L(o.n)}</b><small>${esc(o.telS)}</small></div><a class="call ink" href="tel:${o.tel}">${L({ es: 'Llamar', en: 'Call' })}</a></div>`).join('')}
    <div class="sl"><div><b>${L({ es: 'Fiscalía (denuncias)', en: 'Attorney General (crime reports)' })}</b><small>122</small></div><a class="call ink" href="tel:122">${L({ es: 'Llamar', en: 'Call' })}</a></div>
  </div>
  <div class="note mt2">${L({ es: 'La señal se cae seguido: si estás en una playa sin cobertura, avisa en tu posada o en el muelle a dónde vas. Si eres de otro país, guarda el número de tu consulado.', en: 'The signal drops often: if you\'re on a beach without coverage, tell your lodge or the pier where you\'re going. If you\'re from another country, save your consulate\'s number.' })}</div>
  <div class="btns"><button class="btn red block" onclick="openShow()">${L({ es: 'Me perdí: mostrar mi dirección', en: 'I\'m lost: show my address' })}</button></div>`;

let talkTab = 'cos';
V.talk = () => `
  ${head('talk', L({ es: 'Hablar del Pacífico', en: 'Speak Pacific' }), L({ es: 'En Nuquí se habla el español del Pacífico chocoano, cantado y cálido. Y para trabajar con turistas en ballenas y posadas, el inglés vale oro. Toca "Oír" para escuchar.', en: 'Nuquí speaks the warm, sing-song Spanish of Chocó\'s Pacific coast. And for working with tourists on whale trips and at lodges, English is gold. Tap "Hear" to listen.' }))}
  <div class="tabsx" id="talk-tabs">
    <button data-k="cos" onclick="setTalk('cos')">${L({ es: 'Del Pacífico', en: 'Pacific words' })}</button>
    <button data-k="dlg" onclick="setTalk('dlg')">${L({ es: 'Conversaciones', en: 'Dialogues' })}</button>
    <button data-k="ve" onclick="setTalk('ve')">${L({ es: 'De Venezuela a Colombia', en: 'Venezuela to Colombia' })}</button>
    <button data-k="en" onclick="setTalk('en')">${L({ es: 'Inglés para trabajar', en: 'English for work' })}</button>
  </div>
  <div id="talk-body"></div>`;
function talkBody() {
  const q = s => JSON.stringify(s).replace(/"/g, '&quot;');
  if (talkTab === 'cos') return `<div class="phr">${COSTENO.map(p => `<div class="ph1"><div><div class="o">${esc(p[0])}</div><div class="tr">${esc(LANG === 'es' ? p[1] : p[2])}</div><div class="say">"${esc(p[3])}"</div></div><button onclick="say(${q(p[3])},'es')">${L({ es: 'Oír', en: 'Hear' })}</button></div>`).join('')}</div>`;
  if (talkTab === 've') return `<p class="small muted mt">${L({ es: 'Palabras que cambian de un país a otro. Así te entienden más rápido.', en: 'Words that change from one country to the other. People will get you faster.' })}</p><div class="status-list mt">${VECO.map(p => `<div class="sl"><div><b>${esc(p[0])}</b><small>${L({ es: 'En Venezuela', en: 'In Venezuela' })}</small></div><div style="text-align:right"><b>${esc(p[1])}</b><small>${LANG === 'en' ? esc(p[2]) : L({ es: 'En Colombia', en: '' })}</small></div></div>`).join('')}</div>`;
  if (talkTab === 'en') return `<div class="phr">${ENG.map(p => `<div class="ph1"><div><div class="o">${esc(p[0])}</div><div class="tr">${esc(p[1])}</div><div class="say">${esc(p[2])}</div></div><button onclick="say(${q(p[0])},'en')">${L({ es: 'Oír', en: 'Hear' })}</button></div>`).join('')}</div><p class="small muted mt">${L({ es: 'La pronunciación es aproximada; la sílaba en mayúscula es la fuerte.', en: 'Pronunciation is approximate; the capitalised syllable is stressed.' })}</p>`;
  return DIALOGS.map(d => `<div class="card mt reveal in"><h3>${L(d.t)}</h3>${d.l.map(x => `<div class="dlg ${x[0]}">${esc(x[1])}${LANG === 'en' ? `<em>${esc(x[2])}</em>` : ''}</div>`).join('')}</div>`).join('');
}
function setTalk(k) { talkTab = k; const b = $('#talk-body'); if (b) b.innerHTML = talkBody(); $$('#talk-tabs button').forEach(x => x.classList.toggle('on', x.dataset.k === k)); }
function say(text, lang) {
  if (!('speechSynthesis' in window)) { toast(L({ es: 'Tu celular no tiene voz disponible', en: 'No voice available on this device' })); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'en' ? 'en-US' : 'es-CO'; u.rate = .9;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}

V.money = () => `
  ${head('money', L({ es: 'Peso colombiano y efectivo', en: 'Colombian peso & cash' }), L({ es: 'En Nuquí no hay cajeros automáticos: trae el efectivo desde Medellín o Quibdó. Precios con punto de miles: $3.900 son tres mil novecientos pesos.', en: 'Nuquí has no ATMs: bring cash from Medellín or Quibdó. Prices use a dot for thousands: $3.900 means three thousand nine hundred pesos.' }))}
  <div class="live" style="margin-top:0">
    <div class="lc dark"><div class="lab">${L({ es: '1 dólar (USD)', en: '1 US dollar' })}</div><div class="big" id="fx-usd2"><span class="spin"></span></div><div class="sub" id="fx-sub2"></div></div>
    <div class="lc sea"><div class="lab">${L({ es: '1 euro (EUR)', en: '1 euro' })}</div><div class="big" id="fx-eur"><span class="spin"></span></div><div class="sub">${L({ es: 'Tasa del día', en: 'Today\'s rate' })}</div></div>
    <div class="lc c3"><div class="lab">${L({ es: '100 bolívares (VES)', en: '100 bolívars (VES)' })}</div><div class="big" id="fx-ves"><span class="spin"></span></div><div class="sub muted">${L({ es: 'Tasa de referencia', en: 'Reference rate' })}</div></div>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Convertidor', en: 'Converter' })}</h3>
    <div class="grid g2"><div><label class="f">${L({ es: 'Cantidad', en: 'Amount' })}</label><input id="fx-amt" type="number" value="100000" min="0" oninput="convert()"></div>
    <div><label class="f">${L({ es: 'Moneda', en: 'Currency' })}</label><select id="fx-from" onchange="convert()"><option value="COP">${L({ es: 'Peso colombiano (COP)', en: 'Colombian peso (COP)' })}</option><option value="USD">${L({ es: 'Dólar (USD)', en: 'US dollar (USD)' })}</option><option value="EUR">Euro (EUR)</option><option value="VES">${L({ es: 'Bolívar (VES)', en: 'Bolívar (VES)' })}</option></select></div></div>
    <div id="fx-out" class="mt"></div>
  </div>
  <div class="card mt2 reveal"><h3>${L({ es: 'Consejos', en: 'Tips' })}</h3><ul class="small">
    <li>${L({ es: '<b>No hay cajeros</b> y los datáfonos son escasos. Calcula lo que vas a gastar (hospedaje, lanchas, tasa de entrada, comida) y trae un poco más.', en: '<b>There are no ATMs</b> and card machines are rare. Work out what you\'ll spend (lodging, boats, entry fee, food) and bring a bit extra.' })}</li>
    <li>${L({ es: 'Trae billetes pequeños: a veces no hay cambio para uno de $100.000.', en: 'Bring small notes: sometimes nobody has change for a COP 100,000 note.' })}</li>
    <li>${L({ es: 'La mayoría de negocios recibe Nequi, pero si se cae la señal no hay forma de pagar. No dependas solo del celular.', en: 'Most businesses take Nequi, but if the signal drops there\'s no way to pay. Don\'t rely only on your phone.' })}</li>
    <li>${L({ es: 'Cambia dólares o euros antes de volar, en casas de cambio autorizadas de Medellín o en bancos. En Nuquí no hay dónde.', en: 'Change dollars or euros before flying, at authorised exchange houses in Medellín or at banks. There\'s nowhere in Nuquí.' })}</li>
    <li>${L({ es: 'Revisa los billetes de $50.000 y $100.000: hay falsos. Mira la marca de agua y el hilo de seguridad.', en: 'Check COP 50,000 and 100,000 notes: fakes circulate. Look at the watermark and security thread.' })}</li>
    <li>${L({ es: 'Para enviar plata a tu país compara comisiones entre apps y agencias de giros; desde Nuquí lo más práctico son las apps.', en: 'To send money home compare fees between apps and remittance agencies; from Nuquí, apps are the most practical.' })}</li>
  </ul></div>`;

let lifeTab = 'housing';
V.life = () => `
  ${head('life', L({ es: 'Vivir en Nuquí', en: 'Living in Nuquí' }), L({ es: 'Lo que nadie te cuenta al llegar al Pacífico.', en: 'What nobody tells you when you arrive on the Pacific coast.' }))}
  <div class="tabsx" id="life-tabs">${Object.keys(LIFE).map(k => `<button data-k="${k}" onclick="setLife('${k}')">${L(LIFE[k].t)}</button>`).join('')}</div>
  <div id="life-body" class="mt"></div>
  ${vidRail('vida')}`;
function lifeBody() {
  const x = LIFE[lifeTab];
  return `<div class="hero" style="min-height:190px" ${photo(x.ph)}><div class="in"><h1 style="font-size:2rem">${L(x.t)}</h1></div></div>
  <div class="status-list">${x.items.map((it, i) => `<div class="sl"><div>${num(L(it), i)}</div></div>`).join('')}</div>`;
}
function setLife(k) { lifeTab = k; const b = $('#life-body'); if (b) { b.innerHTML = lifeBody(); paintPhotos(b); } $$('#life-tabs button').forEach(x => x.classList.toggle('on', x.dataset.k === k)); }


V.first = () => `
  ${head('first', L({ es: 'Primeros días', en: 'First days' }), L({ es: 'Marca cada paso. Tu avance se guarda en el celular.', en: 'Tick each step. Your progress is saved on your phone.' }))}
  <div class="progress"><i id="chk-bar"></i></div><p class="small muted mt" id="chk-txt"></p>
  <div class="status-list mt">${FIRST.map((f, i) => { const x = L(f); return `<label class="chk" id="chk-${i}"><input type="checkbox" onchange="tick(${i},this.checked)"><div><b>${esc(x[0])}</b><div class="small muted">${esc(x[1])}</div></div></label>`; }).join('')}</div>`;


/* ---------- Videos (reproductor dentro de la app) ---------- */
const ytThumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
function vidCard(v) {
  const title = typeof v.t === 'object' ? L(v.t) : (v.titulo || '');
  const sub = v.canal ? esc(v.canal) + (v.hace ? ' · ' + esc(v.hace) : '') : 'YouTube';
  return `<button class="vid" style="--fb:#111;background-image:url('${ytThumb(v.id)}')" onclick="playVideo('${v.id}')"><span class="playc"></span><div><b>${esc(title)}</b><small>${sub}</small></div></button>`;
}
function vidRail(k) {
  const vs = VIDEO_LIB.filter(v => v.k === k); if (!vs.length) return '';
  return `<div class="sec-head"><div><h2>${L({ es: 'Videos', en: 'Videos' })}</h2><p>${L({ es: 'Toca uno para verlo aquí mismo.', en: 'Tap one to watch it right here.' })}</p></div></div><div class="vids">${vs.map(vidCard).join('')}</div>`;
}
function videoOfDay() { const n = Math.floor(new Date(todayISO() + 'T00:00:00Z') / 864e5); return VIDEO_LIB[n % VIDEO_LIB.length]; }
function playVideo(id) {
  const m = $('#player'); if (!m) return;
  $('#player-frame').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  $('#player-yt').href = 'https://www.youtube.com/watch?v=' + id;
  m.classList.add('on');
}
function closeVideo() { const m = $('#player'); if (!m) return; m.classList.remove('on'); $('#player-frame').innerHTML = ''; }

/* ---------- Noticias y videos del robot (GitHub Actions cada 30 min) ---------- */
let NEWS = store.get('news', null), RVIDS = store.get('rvids', null);
function ago(iso) {
  if (!iso) return '';
  const m = Math.max(0, Math.round((Date.now() - new Date(iso)) / 6e4));
  if (m < 60) return L({ es: 'hace ' + m + ' min', en: m + ' min ago' });
  const h = Math.round(m / 60); if (h < 48) return L({ es: 'hace ' + h + ' h', en: h + ' h ago' });
  return new Intl.DateTimeFormat(LANG === 'es' ? 'es-CO' : 'en-GB', { day: 'numeric', month: 'short', timeZone: ZONE }).format(new Date(iso));
}
function paintNews() {
  const box = $('#news-list'); if (!box) return;
  const list = (NEWS && NEWS.noticias || []).slice(0, 6);
  box.innerHTML = list.length ? list.map(n => `<a class="sl" href="${esc(n.enlace)}" target="_blank" rel="noopener" style="color:inherit"><div><b>${esc(n.titulo)}</b><small>${esc(n.medio)} · ${ago(n.fecha)}</small></div></a>`).join('')
    : `<div class="sl"><div><small>${L({ es: 'Sin noticias por ahora. Toca Actualizar.', en: 'No news yet. Tap Refresh.' })}</small></div></div>`;
  const meta = $('#news-meta'); if (meta) meta.textContent = NEWS && NEWS.revisado ? L({ es: 'El robot revisó las noticias ', en: 'The robot checked the news ' }) + ago(NEWS.revisado) + L({ es: ' · hora Colombia', en: ' · Colombia time' }) : '';
}
function paintRobotVids() {
  const box = $('#robot-vids'); if (!box) return;
  const vs = (RVIDS && RVIDS.videos || []).slice(0, 8);
  box.innerHTML = vs.length ? vs.map(vidCard).join('') : `<p class="small muted">${L({ es: 'El robot todavía no ha traído videos nuevos. Mira los de abajo.', en: 'The robot hasn\'t brought new videos yet. See the ones below.' })}</p>`;
}
async function loadNews(manual) {
  if (manual) { const b = $('#news-list'); if (b) b.innerHTML = '<div class="sl"><span class="spin"></span></div>'; }
  try { NEWS = await getJSON('data/noticias.json?v=' + Date.now()); store.set('news', NEWS); } catch (e) {}
  paintNews(); buildTicker();
  if (manual) toast(L({ es: 'Noticias al día', en: 'News updated' }));
}
async function loadRobotVids() {
  try { RVIDS = await getJSON('data/videos.json?v=' + Date.now()); store.set('rvids', RVIDS); } catch (e) {}
  paintRobotVids();
}

/* ---------- Render y navegación ---------- */
const VIEWS = ['home', 'papers', 'work', 'feria', 'ronda', 'centro', 'costa', 'places', 'move', 'health', 'sos', 'talk', 'money', 'life', 'weather', 'first', 'map', 'media'];
let current = 'home';
function render() {
  document.documentElement.lang = LANG;
  $$('[data-t]').forEach(el => { const k = el.dataset.t; if (T[k]) el.textContent = L(T[k]); });
  $('#lang-es').classList.toggle('on', LANG === 'es'); $('#lang-en').classList.toggle('on', LANG === 'en');
  $('#main').innerHTML = VIEWS.map(v => `<section class="view ${v === current ? 'on' : ''}" id="v-${v}">${V[v]()}</section>`).join('');
  $('#upd').textContent = VERIFIED + ' · ' + L({ es: 'hora Colombia', en: 'Colombia time' });
  setTalk(talkTab); setLife(lifeTab); paintNews(); paintRobotVids(); renderAlert(); renderHolidays(); renderFiestas(); restoreChecks(); calcWage(); renderCities();
  if (WX) paintWeather(); paintFX();
  tickClock(); buildTicker(); observeReveal(); paintPhotos();
  map = null; if (current === 'map') setTimeout(initMap, 50);
}
function go(v) {
  if (!VIEWS.includes(v)) v = 'home';
  current = v;
  $$('section.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  if (location.hash.slice(1) !== v) history.replaceState(null, '', v === 'home' ? location.pathname : '#' + v);
  window.scrollTo(0, 0);
  if (v === 'map') setTimeout(initMap, 60);
  observeReveal();
}
function setLang(l) { LANG = l; store.set('lang', l); render(); }
function observeReveal() {
  const els = $$('.view.on .reveal:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
  els.forEach(e => io.observe(e));
}

/* ---------- Hero en movimiento ---------- */
const HERO = ['ballena', 'playa', 'utria', 'termales', 'nuqui', 'guachalito', 'manglar', 'selva'];
let heroI = 0, heroTimer = null;
function heroSetup() {
  const h = $('#hero'); if (!h) return;
  const ready = HERO.filter(k => PHOTO_CACHE[k]);
  if (!ready.length || h.dataset.n == ready.length) return;
  h.dataset.n = ready.length;
  $$('.slide', h).forEach(s => s.remove());
  ready.forEach((k, i) => { const s = document.createElement('div'); s.className = 'slide' + (i === 0 ? ' on' : ''); s.style.backgroundImage = `url("${PHOTO_CACHE[k]}")`; s.dataset.k = k; h.prepend(s); });
  $('#hero-dots').innerHTML = ready.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
  heroI = 0; heroCaption(ready[0]);
  clearInterval(heroTimer);
  if (ready.length > 1) heroTimer = setInterval(() => {
    const ss = $$('#hero .slide'); if (!ss.length) return;
    const order = ss.slice().reverse();
    order[heroI].classList.remove('on'); heroI = (heroI + 1) % order.length; order[heroI].classList.add('on');
    $$('#hero-dots i').forEach((d, i) => d.classList.toggle('on', i === heroI));
    heroCaption(order[heroI].dataset.k);
  }, 6000);
}
function heroCaption(k) { const p = PLACES.find(x => x.id === k); const c = $('#hero-cap'); if (c) c.textContent = (p ? L(p.n) + ' · ' : '') + L({ es: 'Foto: Wikimedia Commons', en: 'Photo: Wikimedia Commons' }); }

/* ---------- Plazos: cuenta regresiva ---------- */
function renderAlert() {
  const d0 = activeDeadline();
  const html = d0 ? (() => {
    const left = d0.end - Date.now();
    const d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24, m = Math.floor(left / 6e4) % 60;
    return `<div class="alert" onclick="go('papers')"><div><span class="kicker" style="background:#fff;color:var(--red)">${esc(d0.k)}</span><b>${L(d0.t)}</b><div class="small" style="opacity:.92;margin-top:4px">${L(d0.s)}</div></div>
      <div class="count"><div><strong>${d}</strong><small>${L({ es: 'días', en: 'days' })}</small></div><div><strong>${h}</strong><small>${L({ es: 'horas', en: 'hours' })}</small></div><div><strong>${m}</strong><small>min</small></div></div></div>`;
  })() : `<div class="alert closed" onclick="go('papers')"><div><span class="kicker">${L({ es: 'Papeles', en: 'Papers' })}</span><b>${L({ es: 'Revisa las vías vigentes de regularización', en: 'Check the current regularization routes' })}</b><div class="small" style="opacity:.9;margin-top:4px">${L({ es: 'Los plazos de 2026 ya vencieron. Consulta novedades en migracioncolombia.gov.co.', en: 'The 2026 deadlines have passed. Check for news at migracioncolombia.gov.co.' })}</div></div></div>`;
  ['#alert', '#alert2'].forEach(s => { const e = $(s); if (e) e.innerHTML = html; });
}

/* ---------- Relojes y franja "Hoy" ---------- */
function tzf(zone, o) { return new Intl.DateTimeFormat(LANG === 'es' ? 'es-CO' : 'en-GB', { timeZone: zone, ...o }).format(new Date()); }
function tickClock() {
  const co = $('#clk-co'); if (co) co.textContent = tzf(ZONE, { hour: '2-digit', minute: '2-digit', hour12: false });
  const ve = $('#clk-ve'); if (ve) ve.textContent = L({ es: 'Caracas: ', en: 'Caracas: ' }) + tzf(ZONE_VE, { hour: '2-digit', minute: '2-digit', hour12: false }) + L({ es: ' · Venezuela va 1 hora adelante', en: ' · Venezuela is 1 hour ahead' });
}
const todayISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: ZONE }).format(new Date());
function nextHoliday() { const iso = todayISO(); return HOLIDAYS.find(h => h[0] >= iso) || null; }
function dateLabel(iso) { const [y, m, d] = iso.split('-').map(Number); return new Intl.DateTimeFormat(LANG === 'es' ? 'es-CO' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d)); }
function daysTo(iso) { const now = new Date(todayISO() + 'T00:00:00Z'); return Math.round((new Date(iso + 'T00:00:00Z') - now) / 864e5); }
function buildTicker() {
  const parts = [];
  parts.push(`<span><i class="dot"></i>${L({ es: 'Hoy en Nuquí', en: 'Today in Nuquí' })}: <b>${tzf(ZONE, { weekday: 'long', day: 'numeric', month: 'long' })}</b></span>`);
  if (NEWS && NEWS.noticias && NEWS.noticias[0]) parts.push(`<span>${L({ es: 'Noticia', en: 'News' })}: <b>${esc(NEWS.noticias[0].titulo)}</b></span>`);
  const d0 = activeDeadline();
  if (d0) parts.push(`<span>${esc(d0.k)}: <b>${L({ es: 'quedan ' + Math.ceil((d0.end - Date.now()) / 864e5) + ' días ', en: Math.ceil((d0.end - Date.now()) / 864e5) + ' days left ' })}${L(d0.tk)}</b></span>`);
  if (WX) parts.push(`<span>${L({ es: 'Clima', en: 'Weather' })}: <b>${Math.round(WX.current.temperature_2m)} °C</b>, ${L({ es: 'sensación', en: 'feels' })} ${Math.round(WX.current.apparent_temperature)} °C</span>`);
  if (FX && FX.COP) parts.push(`<span>1 USD = <b>${cop(FX.COP)}</b></span>`);
  const nf = nextFiesta(); if (nf) parts.push(`<span>${L({ es: 'Agenda', en: 'Coming up' })}: <b>${L(nf[1])}</b> (${fiestaIn(nf)})</span>`);
  const nh = nextHoliday(); if (nh) parts.push(`<span>${L({ es: 'Próximo festivo', en: 'Next holiday' })}: <b>${L(nh[1])}</b> (${daysTo(nh[0]) === 0 ? L({ es: 'hoy', en: 'today' }) : L({ es: 'en ' + daysTo(nh[0]) + ' días', en: 'in ' + daysTo(nh[0]) + ' days' })})</span>`);
  
  parts.push(`<span>${L({ es: 'Plan gratis', en: 'Free plan' })}: <b>${L({ es: 'Playa de Nuquí', en: 'Nuquí beach' })}</b> ${L({ es: 'al atardecer', en: 'at sunset' })}</span>`);
  parts.push(`<span>${L({ es: 'Emergencias', en: 'Emergencies' })}: <b>123</b></span>`);
  parts.push(`<span>${L({ es: 'Sin cajeros', en: 'No ATMs' })}: <b>${L({ es: 'trae efectivo', en: 'bring cash' })}</b></span>`);
  parts.push(`<span>${L({ es: 'Mar', en: 'Sea' })}: <b>146</b> ${L({ es: 'Armada', en: 'Navy' })}</span>`);
  parts.push(`<span>${L({ es: 'Salario mínimo 2026', en: '2026 minimum wage' })}: <b>${cop(WAGE.month)}</b></span>`);
  const t = $('#ticker'); if (t) t.innerHTML = parts.join('');
}

/* ---------- Clima en vivo (Open-Meteo) ---------- */
let WX = store.get('wx', null);
const WCODE = c => c === 0 ? { es: 'Despejado', en: 'Clear' } : c <= 3 ? { es: 'Parcialmente nublado', en: 'Partly cloudy' } : c <= 48 ? { es: 'Neblina', en: 'Fog' } : c <= 67 ? { es: 'Lluvia', en: 'Rain' } : c <= 82 ? { es: 'Chubascos', en: 'Showers' } : { es: 'Tormenta', en: 'Thunderstorm' };
async function loadWeather() {
  try {
    WX = await getJSON('https://api.open-meteo.com/v1/forecast?latitude=5.7106&longitude=-77.2706&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=America%2FBogota&forecast_days=5');
    store.set('wx', WX); paintWeather(); buildTicker();
  } catch (e) { if (!WX) $$('#wx-now,#wx-now2').forEach(x => x.textContent = '--'); }
}
function paintWeather() {
  if (!WX || !WX.current) return;
  const c = WX.current, txt = Math.round(c.temperature_2m) + ' °C';
  const a = $('#wx-now'); if (a) a.textContent = txt;
  const s = $('#wx-sub'); if (s) s.textContent = L(WCODE(c.weather_code)) + ' · ' + L({ es: 'sensación ', en: 'feels ' }) + Math.round(c.apparent_temperature) + ' °C';
  const b = $('#wx-now2'); if (b) b.textContent = txt + ' · ' + L(WCODE(c.weather_code));
  const d = $('#wx-days'); if (d && WX.daily) d.innerHTML = WX.daily.time.map((t, i) => `<div>${new Intl.DateTimeFormat(LANG === 'es' ? 'es-CO' : 'en-GB', { weekday: 'short', timeZone: 'UTC' }).format(new Date(t + 'T12:00:00Z'))}<b>${Math.round(WX.daily.temperature_2m_max[i])}°</b>${Math.round(WX.daily.temperature_2m_min[i])}° · ${WX.daily.precipitation_probability_max[i] ?? 0}%</div>`).join('');
}

/* ---------- Cambio en vivo ---------- */
let FX = store.get('fx', null);
async function loadFX() {
  try {
    const j = await getJSON('https://open.er-api.com/v6/latest/USD');
    if (j && j.rates && j.rates.COP) { FX = { COP: j.rates.COP, EUR: j.rates.EUR, VES: j.rates.VES, t: j.time_last_update_utc }; store.set('fx', FX); }
  } catch (e) {}
  paintFX(); buildTicker();
}
function paintFX() {
  const ok = FX && FX.COP;
  ['#fx-usd', '#fx-usd2'].forEach(s => { const e = $(s); if (e) e.textContent = ok ? cop(FX.COP) : '--'; });
  const sub = ok ? L({ es: 'pesos colombianos · tasa del día', en: 'Colombian pesos · today\'s rate' }) : L({ es: 'Sin conexión: conecta para ver la tasa', en: 'Offline: connect to see the rate' });
  ['#fx-sub', '#fx-sub2'].forEach(s => { const e = $(s); if (e) e.textContent = sub; });
  const eu = $('#fx-eur'); if (eu) eu.textContent = ok && FX.EUR ? cop(FX.COP / FX.EUR) : '--';
  const vs = $('#fx-ves'); if (vs) vs.textContent = ok && FX.VES ? cop(100 * FX.COP / FX.VES) : '--';
  const wu = $('#wage-usd'); if (wu && ok) wu.textContent = L({ es: 'Salario ÷ 210 h · mínimo ≈ US$', en: 'Wage ÷ 210 h · minimum ≈ US$' }) + fmt(WAGE.month / FX.COP, 0);
  convert(); calcWage();
}
function convert() {
  const o = $('#fx-out'); if (!o) return;
  const amt = parseFloat($('#fx-amt').value) || 0, from = $('#fx-from').value;
  const perUSD = { USD: 1, COP: FX && FX.COP, EUR: FX && FX.EUR, VES: FX && FX.VES };
  if (!perUSD[from] || !(FX && FX.COP)) { o.innerHTML = `<div class="note">${L({ es: 'Necesitas conexión una vez para traer la tasa del día. Después funciona sin internet.', en: 'You need a connection once to get today\'s rate. Then it works offline.' })}</div>`; return; }
  const usd = amt / perUSD[from];
  const rows = ['COP', 'USD', 'EUR', 'VES'].filter(c => c !== from && perUSD[c]).map(c => `<div class="sl"><div><b>${c}</b></div><div style="font-family:'Barlow Condensed';font-size:1.5rem;font-weight:800">${fmt(usd * perUSD[c], c === 'COP' ? 0 : 2)}</div></div>`).join('');
  o.innerHTML = `<div class="status-list">${rows}</div>`;
}

/* ---------- Salario ---------- */
function calcWage() {
  const o = $('#w-out'); if (!o) return;
  const h = Math.max(0, Math.min(WAGE.weekH, parseFloat($('#w-h').value) || 0));
  const n = Math.max(0, Math.min(h, parseFloat($('#w-n').value) || 0));
  const d = Math.max(0, Math.min(10, parseFloat($('#w-d').value) || 0));
  const base = WAGE.month * h / WAGE.weekH;                       // proporcional a 42 h
  const night = n * 5 * WAGE.hour * WAGE.night;                    // ~5 semanas de 210 h al mes
  const sunday = d * (h / 6) * WAGE.hour * WAGE.sunday;            // horas de un día de trabajo
  const devengado = base + night + sunday;
  const aux = devengado <= 2 * WAGE.month ? WAGE.aux * Math.min(1, h / WAGE.weekH) : 0;
  const desc = devengado * 0.08;
  const neto = devengado + aux - desc;
  const row = (t, v, s = '') => `<div class="sl"><div><b>${t}</b>${s ? `<small>${s}</small>` : ''}</div><div style="font-family:'Barlow Condensed';font-size:1.4rem;font-weight:800">${cop(v)}</div></div>`;
  const usd = FX && FX.COP ? ' · ≈ US$' + fmt(neto / FX.COP, 0) : '';
  o.innerHTML = `<div class="status-list">${row(L({ es: 'Salario base', en: 'Base pay' }), base, L({ es: h + ' h por semana', en: h + ' h a week' }))}
    ${night ? row(L({ es: 'Recargo nocturno', en: 'Night surcharge' }), night) : ''}${sunday ? row(L({ es: 'Recargo dominical/festivo', en: 'Sunday/holiday surcharge' }), sunday) : ''}
    ${row(L({ es: 'Auxilio de transporte', en: 'Transport allowance' }), aux)}
    ${row(L({ es: 'Descuentos salud y pensión (8%)', en: 'Health & pension deductions (8%)' }), -desc)}
    ${row(L({ es: 'Te llega al mes (aprox.)', en: 'Take-home per month (approx.)' }), neto, L({ es: 'Cálculo de referencia', en: 'Reference estimate' }) + usd)}</div>`;
}

/* ---------- Festivos ---------- */
function renderHolidays() {
  const box = $('#hol-list'); if (!box) return;
  const iso = todayISO();
  const up = HOLIDAYS.filter(h => h[0] >= iso).slice(0, 10);
  box.innerHTML = up.map(h => `<div class="sl"><div><b>${L(h[1])}</b><small style="text-transform:capitalize">${dateLabel(h[0])}</small></div><span class="pill">${daysTo(h[0]) === 0 ? L({ es: 'Hoy', en: 'Today' }) : L({ es: 'En ' + daysTo(h[0]) + ' d', en: 'In ' + daysTo(h[0]) + ' d' })}</span></div>`).join('');
  const nh = nextHoliday(), n = $('#next-hol');
  if (n && nh) n.textContent = L({ es: 'Próximo: ', en: 'Next: ' }) + L(nh[1]);
}

/* ---------- Checklist ---------- */
function tick(i, v) { const s = store.get('chk', {}); s[i] = v; store.set('chk', s); restoreChecks(); }
function restoreChecks() {
  const s = store.get('chk', {}); let n = 0;
  FIRST.forEach((_, i) => { const el = $('#chk-' + i); if (!el) return; const on = !!s[i]; el.classList.toggle('done', on); $('input', el).checked = on; if (on) n++; });
  const bar = $('#chk-bar'); if (bar) bar.style.width = (n / FIRST.length * 100) + '%';
  const t = $('#chk-txt'); if (t) t.textContent = L({ es: `${n} de ${FIRST.length} listos`, en: `${n} of ${FIRST.length} done` });
}

/* ---------- Dirección ---------- */
function saveAddr() { const v = $('#my-addr').value.trim(); store.set('addr', v); toast(v ? L({ es: 'Dirección guardada', en: 'Address saved' }) : L({ es: 'Dirección borrada', en: 'Address cleared' })); }
function routeHome() { const a = store.get('addr', ''); if (!a) { toast(L({ es: 'Primero guarda tu dirección', en: 'Save your address first' })); go('home'); return; } open('https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=' + encodeURIComponent(a + ', ' + CITY), '_blank', 'noopener'); }
function openShow() {
  const a = store.get('addr', '');
  if (!a) { toast(L({ es: 'Primero guarda tu dirección en Inicio', en: 'Save your address on Home first' })); go('home'); return; }
  $('#show-big').innerHTML = 'Buenas, qué pena con usted. Soy nuevo en Nuquí y me perdí.<br>¿Me ayuda a llegar a esta dirección, por favor?<br><span class="small muted" style="font-family:Barlow">Hi, sorry. I\'m new in Nuquí and I\'m lost. Could you help me get to this address?</span>';
  $('#show-addr').textContent = a; $('#showcard').classList.add('on');
}
function planTrip() { const d = $('#j-to').value.trim(); if (!d) return; open(gmaps(d + ', ' + CITY), '_blank', 'noopener'); }

/* ---------- Mapa (Leaflet) ---------- */
let map = null, layers = {};
const CAT_COLOR = { city: '#1E4FB8', nature: '#2FB59A', help: '#0B0B0C' };
function initMap() {
  const el = $('#map'); if (!el || map || typeof window.L === 'undefined') return;
  const LF = window.L;
  map = LF.map(el, { zoomControl: true }).setView([5.72, -77.33], 10);
  LF.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { attribution: '© OpenStreetMap, © CARTO', subdomains: 'abcd', maxZoom: 19 }).addTo(map);
  layers = {};
  [...PLACES, ...MAP_EXTRA].forEach(p => {
    const icon = LF.divIcon({ className: '', html: `<div class="mk" style="background:${CAT_COLOR[p.cat]}"></div>`, iconSize: [16, 16], iconAnchor: [8, 8] });
    const img = PHOTO_CACHE[p.id] ? `<div style="width:220px;height:110px;border-radius:8px;background:url('${PHOTO_CACHE[p.id]}') center/cover;margin-bottom:6px"></div>` : '';
    const m = LF.marker([p.lat, p.lon], { icon }).bindPopup(`${img}<b>${esc(L(p.n))}</b><br><span>${esc(L(p.d))}</span><br><a href="https://www.google.com/maps/dir/?api=1&destination=${p.q ? encodeURIComponent(p.q) : p.lat + ',' + p.lon}" target="_blank" rel="noopener">${L({ es: 'Cómo llegar', en: 'Directions' })}</a>`, { maxWidth: 240 });
    m._cat = p.cat; m.addTo(map); layers[p.id] = m;
  });
  setTimeout(() => map.invalidateSize(), 200);
  if (pendingPlace) { const id = pendingPlace; pendingPlace = null; setTimeout(() => focusPlace(id), 250); }
}
function mapFilter(c) {
  $$('#map-chips button').forEach(b => b.classList.toggle('on', b.dataset.c === c));
  if (!map) return;
  Object.values(layers).forEach(m => { const show = c === 'all' || m._cat === c; if (show && !map.hasLayer(m)) m.addTo(map); if (!show && map.hasLayer(m)) map.removeLayer(m); });
}
let pendingPlace = null;
function showOnMap(id) { pendingPlace = id; go('map'); if (map) { pendingPlace = null; setTimeout(() => focusPlace(id), 120); } }
function focusPlace(id) { const m = layers[id]; if (!m) return; mapFilter('all'); map.setView(m.getLatLng(), ['pueblo', 'playa', 'manglar', 'hospital', 'airport'].includes(id) ? 15 : ['migra', 'quibdo'].includes(id) ? 11 : 13); m.openPopup(); }
function locateMe() {
  if (!navigator.geolocation) { toast(L({ es: 'Tu celular no permite ubicación', en: 'Location not available' })); return; }
  navigator.geolocation.getCurrentPosition(p => {
    if (!map) return; const ll = [p.coords.latitude, p.coords.longitude];
    window.L.circleMarker(ll, { radius: 9, color: '#fff', weight: 3, fillColor: '#2D7FF9', fillOpacity: 1 }).addTo(map).bindPopup(L({ es: 'Estás aquí', en: 'You are here' })).openPopup();
    map.setView(ll, 14);
  }, () => toast(L({ es: 'No pude obtener tu ubicación', en: 'Could not get your location' })), { enableHighAccuracy: true, timeout: 10000 });
}

/* ---------- Otras ciudades de la serie ---------- */
const HUB = 'https://haroldco45.github.io/latinos-por-el-mundo/ciudades.json';
const CITY_FALLBACK = [
  { id: 'barranquilla', es: 'Barranquilla', en: 'Barranquilla', pais: { es: 'Colombia', en: 'Colombia' }, url: 'https://haroldco45.github.io/barranquilla-para-latinos/' },
  { id: 'cartagena', es: 'Cartagena', en: 'Cartagena', pais: { es: 'Colombia', en: 'Colombia' }, url: 'https://haroldco45.github.io/cartagena-para-latinos/' },
  { id: 'norcasia', es: 'Norcasia', en: 'Norcasia', pais: { es: 'Colombia', en: 'Colombia' }, url: 'https://haroldco45.github.io/norcasia-para-latinos/' },
  { id: 'londres', es: 'Londres', en: 'London', pais: { es: 'Reino Unido', en: 'United Kingdom' }, url: 'https://haroldco45.github.io/londres-para-latinos/' },
  { id: 'madrid', es: 'Madrid', en: 'Madrid', pais: { es: 'España', en: 'Spain' }, url: 'https://haroldco45.github.io/madrid-para-latinos/' },
  { id: 'bilbao', es: 'Bilbao', en: 'Bilbao', pais: { es: 'España', en: 'Spain' }, url: 'https://haroldco45.github.io/bilbao-para-latinos/' },
  { id: 'medellin', es: 'Medellín', en: 'Medellín', pais: { es: 'Colombia', en: 'Colombia' }, url: 'https://haroldco45.github.io/medellin-para-latinos/' },
  { id: 'miami', es: 'Miami', en: 'Miami', pais: { es: 'Estados Unidos', en: 'United States' }, url: 'https://haroldco45.github.io/miami-para-latinos/' },
  { id: 'nueva-york', es: 'Nueva York', en: 'New York', pais: { es: 'Estados Unidos', en: 'United States' }, url: 'https://haroldco45.github.io/nueva-york-para-latinos/' },
  { id: 'toledo', es: 'Toledo', en: 'Toledo', pais: { es: 'España', en: 'Spain' }, url: 'https://haroldco45.github.io/toledo-para-latinos/' },
  { id: 'leamington', es: 'Leamington', en: 'Leamington', pais: { es: 'Canadá', en: 'Canada' }, url: 'https://haroldco45.github.io/leamington-para-latinos/' },
  { id: 'hamamatsu', es: 'Hamamatsu', en: 'Hamamatsu', pais: { es: 'Japón', en: 'Japan' }, url: 'https://haroldco45.github.io/hamamatsu-para-latinos/' },
  { id: 'oizumi', es: 'Oizumi', en: 'Oizumi', pais: { es: 'Japón', en: 'Japan' }, url: 'https://haroldco45.github.io/oizumi-para-latinos/' },
  { id: 'getxo', es: 'Getxo', en: 'Getxo', pais: { es: 'España', en: 'Spain' }, url: 'https://haroldco45.github.io/getxo-para-latinos/' },
  { id: 'willemstad', es: 'Willemstad', en: 'Willemstad', pais: { es: 'Curazao', en: 'Curaçao' }, url: 'https://haroldco45.github.io/willemstad-para-latinos/' },
  { id: 'monteria', es: 'Montería', en: 'Montería', pais: { es: 'Colombia', en: 'Colombia' }, url: 'https://monteria-para-latinos.netlify.app/' },
  { id: 'carmen-de-viboral', es: 'El Carmen de Viboral', en: 'El Carmen de Viboral', pais: { es: 'Colombia', en: 'Colombia' }, url: 'https://carmen-de-viboral-para-latinos.netlify.app/' },
  { id: 'shenzhen', es: 'Shenzhen', en: 'Shenzhen', pais: { es: 'China', en: 'China' }, url: 'https://shenzhen-para-latinos.netlify.app/' },
  { id: 'nuqui', es: 'Nuquí', en: 'Nuquí', pais: { es: 'Colombia', en: 'Colombia' }, url: 'https://nuqui-para-latinos.netlify.app/' }
];
const CITY_WIKI = { londres: 'London', madrid: 'Madrid', bilbao: 'Bilbao', medellin: 'Medellín', miami: 'Miami', 'nueva-york': 'New York City', toledo: 'Toledo, Spain', leamington: 'Leamington, Ontario', hamamatsu: 'Hamamatsu', oizumi: 'Ōizumi, Gunma', getxo: 'Getxo', willemstad: 'Willemstad', cartagena: 'Cartagena, Colombia', norcasia: 'Norcasia', svalbard: 'Svalbard', barranquilla: 'Barranquilla', 'cano-canoas': 'Caño Canoas', aldeas: 'Spain', monteria: 'Montería', 'carmen-de-viboral': 'El Carmen de Viboral', shenzhen: 'Shenzhen', nuqui: 'Nuquí' };
let CITIES = store.get('cities', CITY_FALLBACK);
const CITY_PH = store.get('cityph', {});
function renderCities() {
  const box = $('#cx'); if (!box) return;
  box.innerHTML = CITIES.filter(c => c.id !== SELF).map(c => {
    const name = c[LANG] || c.es, pais = (c.pais && (c.pais[LANG] || c.pais.es)) || '';
    const bg = CITY_PH[c.id] ? `background-image:url('${CITY_PH[c.id]}');` : '';
    if (c.pronto) return `<div class="cxc soon" style="--fb:${fbColor(c.id)};${bg}"><b>${esc(name)}</b><small>${esc(pais)} · ${L({ es: 'Muy pronto', en: 'Coming soon' })}</small></div>`;
    return `<a class="cxc" style="--fb:${fbColor(c.id)};${bg}" href="${esc(c.url)}"><b>${esc(name)}</b><small>${esc(pais)}</small></a>`;
  }).join('');
}
async function loadCities() {
  try {
    const j = await getJSON(HUB + '?v=' + Date.now());
    if (j && j.ciudades && j.ciudades.length) {
      // Une la lista del hub con las ciudades conocidas que aún no estén publicadas allí
      const ids = new Set(j.ciudades.map(c => c.id));
      CITIES = j.ciudades.concat(CITY_FALLBACK.filter(c => !ids.has(c.id))); store.set('cities', CITIES);
    }
  } catch (e) {}
  renderCities();
  const need = CITIES.filter(c => !CITY_PH[c.id]);
  if (need.length) {
    const titles = need.map(c => CITY_WIKI[c.id] || c.en || c.es);
    const got = await wikiBatch(titles);
    need.forEach((c, i) => { if (got[titles[i]]) CITY_PH[c.id] = got[titles[i]]; });
    store.set('cityph', CITY_PH); renderCities();
  }
}

/* ---------- PWA ---------- */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; setTimeout(() => $('#install').classList.add('on'), 4000); });
$('#install-btn').addEventListener('click', async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $('#install').classList.remove('on'); });
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

/* ---------- Arranque ---------- */
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo(); });
window.addEventListener('hashchange', () => go(location.hash.slice(1) || 'home'));
current = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
render();
$$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === current));
setTimeout(() => $('#splash').classList.add('off'), 900);
loadWeather(); loadFX(); loadCities(); loadNews(); loadRobotVids();
loadPhotos().then(() => { paintPhotos(); if (map) { map.remove(); map = null; if (current === 'map') initMap(); } });
setInterval(() => { tickClock(); renderAlert(); }, 30000);
setInterval(() => { buildTicker(); renderFiestas(); }, 300000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { tickClock(); renderAlert(); buildTicker(); renderFiestas(); loadWeather(); loadFX(); loadNews(); loadRobotVids(); } });
