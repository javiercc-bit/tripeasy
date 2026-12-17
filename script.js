'use strict';
/* ===== DATOS DEL VIAJE (solo París, Roma y Madrid) ===== */
const CITIES = {
  paris: { name: 'París', country: 'Francia', flag: '🇫🇷', days: [1, 2], photo: 'París', art: 'assets/paris.svg',
    intro: 'Torre Eiffel, Louvre, Campos Elíseos y paseos junto al Sena.' },
  roma: { name: 'Roma', country: 'Italia', flag: '🇮🇹', days: [3, 4, 5], photo: 'Coliseo', art: 'assets/roma.svg',
    intro: 'Coliseo, Vaticano, Fontana di Trevi y plazas barrocas.' },
  madrid: { name: 'Madrid', country: 'España', flag: '🇪🇸', days: [6, 7], photo: 'Palacio Real de Madrid', art: 'assets/madrid.svg',
    intro: 'Palacio Real, Gran Vía, el Retiro y el Museo del Prado.' }
};

// stop: [horas tras el inicio, nombre, consejo]
const DAYS = [
  { city: 'paris', title: 'La París de la Torre Eiffel', photo: 'Torre Eiffel', stops: [
    [0, 'Torre Eiffel', 'Reserva online. Cumbre en ascensor: 36,70 € (tarifas nuevas desde el 11/01/2027).'],
    [3, 'Campos de Marte', 'El jardín a los pies de la torre; ideal para un picnic.'],
    [7, 'Paseo por el río Sena', 'A pie por los muelles o en crucero desde cerca de la torre.'],
    [11, 'Cena de comida francesa', 'Prueba ratatouille en un bouillon o bistró.']] },
  { city: 'paris', title: 'Louvre, Arco y Campos Elíseos', photo: 'Museo del Louvre', stops: [
    [0, 'Museo del Louvre', '22 € (UE/EEE) o 32 € (resto). Cierra los martes.'],
    [5, 'Arco del Triunfo', 'La terraza ofrece vistas de las grandes avenidas.'],
    [6.5, 'Campos Elíseos', 'Baja paseando desde el Arco hacia la Concordia.'],
    [10, 'Gastronomía francesa', 'Crêpes para cenar y macarons de postre.']] },
  { city: 'roma', title: 'La Roma antigua', photo: 'Coliseo', travel: 'Vuelo París → Roma a primera hora. Cuenta unas 5-6 h de puerta a puerta y ajusta los horarios.', stops: [
    [3, 'Coliseo', 'Entrada 18 € con Foro y Palatino. Reserva con hora y lleva documento.'],
    [5, 'Foro Romano', 'Incluido en la entrada del Coliseo; calzado cómodo.'],
    [8, 'Centro histórico', 'Via dei Fori Imperiali, Piazza Venezia y callejuelas. Cena romana.']] },
  { city: 'roma', title: 'El Vaticano', photo: 'Basílica de San Pedro', stops: [
    [0, 'Museos Vaticanos', '20 € en taquilla, 25 € online. Cierran los domingos (salvo el último del mes).'],
    [4, 'Ciudad del Vaticano', 'Recorre la plaza de San Pedro. Hombros y rodillas cubiertos.'],
    [5, 'Basílica de San Pedro', 'Entrada gratuita; la subida a la cúpula se paga aparte.']] },
  { city: 'roma', title: 'Fuentes y plazas', photo: 'Fontana de Trevi', stops: [
    [0, 'Fontana di Trevi', 'Acercarse a la pila cuesta 2 €; verla desde la plaza es gratis.'],
    [2, 'Panteón', 'Entrada turística de 7 € desde julio de 2026.'],
    [4, 'Piazza Navona', 'Fuente de los Cuatro Ríos y gelato.']] },
  { city: 'madrid', title: 'El Madrid de los Austrias', photo: 'Palacio Real de Madrid', travel: 'Vuelo Roma → Madrid por la mañana. Cuenta unas 5-6 h de puerta a puerta y ajusta los horarios.', stops: [
    [4, 'Palacio Real', 'Entrada general en torno a 18 €. Puede cerrar por actos oficiales.'],
    [6, 'Plaza Mayor', 'Bocadillo de calamares en los bares cercanos.'],
    [7, 'Puerta del Sol', 'Kilómetro cero y la estatua del Oso y el Madroño.'],
    [8, 'Gran Vía', 'Paseo al atardecer, tiendas y teatros.']] },
  { city: 'madrid', title: 'Retiro, Prado y despedida', photo: 'Parque del Retiro', stops: [
    [0, 'Parque del Retiro', 'Estanque grande y Palacio de Cristal (consulta si está abierto).'],
    [2.5, 'Museo del Prado', '15 €. Gratis las dos últimas horas de apertura (colección permanente).'],
    [6, 'Compras', 'Calle Serrano, Fuencarral o Gran Vía.'],
    [10, 'Gastronomía de despedida', 'Cocido, tortilla o churros. Aquí termina el viaje, en Madrid.']] }
];

const FLIGHTS = [
  { title: 'Vuelo 1: París → Roma', when: 'Mañana del día 3', info: 'Unas 2 h de vuelo. Salidas desde Charles de Gaulle (CDG), Orly (ORY) o Beauvais (BVA, lejos del centro). Llegada a Fiumicino (FCO) o Ciampino (CIA).', price: 'Orientativo: 60-150 € por persona' },
  { title: 'Vuelo 2: Roma → Madrid', when: 'Mañana del día 6', info: 'Unas 2 h 30 min de vuelo. Salida desde Fiumicino (FCO) o Ciampino (CIA). Llegada a Adolfo Suárez Madrid-Barajas (MAD), terminales T1-T4.', price: 'Orientativo: 60-160 € por persona' }
];

const TRANSPORT = {
  paris: {
    airport: ['CDG: tren RER B al centro (unos 40 min). Orly: metro línea 14 o Orlyval + RER B.', 'Billete París <> aeropuertos: 14 € por trayecto.'],
    modes: { Metro: 'Billete Metro-Tren-RER: 2,55 €. La forma más rápida de moverse.', 'Autobús': 'Billete Bus-Tranvía: 2,05 €. Más lento, pero se ve la ciudad.', Trenes: 'RER A, B y C cruzan la ciudad y llegan a las afueras.', Taxi: 'Usa paradas oficiales o una app; desconfía de quien te aborde en el aeropuerto.' },
    tips: ['Carga los billetes en el móvil o en una tarjeta Navigo Easy.', 'Vigila la cartera en la línea 1 y junto a la Torre Eiffel.'] },
  roma: {
    airport: ['Fiumicino: tren Leonardo Express a Termini, 14 €, unos 32 min. Taxi con tarifa fija de 55 € hasta el interior de las murallas Aurelianas.', 'Ciampino: autobús lanzadera o taxi (tarifa fija de 40 €).'],
    modes: { Metro: 'Líneas A, B y C. Billete BIT: 1,50 € (se ha anunciado una posible subida a 2 €).', 'Autobús': 'Autobuses y tranvías llegan donde el metro no. Valida al subir.', Trenes: 'FL1 es la alternativa barata desde Fiumicino (no para en Termini).', Taxi: 'Oficiales de color blanco, en paradas o por app.' },
    tips: ['El centro histórico se recorre mejor a pie.', 'Atención a carteristas en el metro y el bus 64.'] },
  madrid: {
    airport: ['Metro línea 8: billete + suplemento de aeropuerto de 3 € (combinado sencillo: 6 €). Cercanías C-1 desde la T4.', 'Taxi: tarifa fija de 33 € hasta el interior de la M-30. También bus Exprés Aeropuerto.'],
    modes: { Metro: 'Red muy amplia; desde junio de 2026 admite pago con tarjeta bancaria en los tornos. Sencillo desde 1,50 €.', 'Autobús': 'EMT cubre la ciudad, con búhos por la noche.', Trenes: 'Cercanías conecta Atocha, Sol, Chamartín y la T4.', Taxi: 'Blancos con franja roja; en parada, en la calle o por app.' },
    tips: ['Sol, Plaza Mayor y Palacio Real están a pocos minutos a pie.', 'Se come tarde: comida sobre las 14:00 y cena desde las 21:00.'] }
};

const stay = (type, zone, photo, price, text, example) => ({ type, zone, photo, price, text, example });
const STAYS = {
  paris: [
    stay('Hotel', 'Le Marais', 'Le Marais', [130, 230], 'Céntrico, con calles históricas y mucha oferta para cenar.', 'Busca hoteles de 3 estrellas cerca del metro Saint-Paul.'),
    stay('Hostal', 'Montmartre', 'Montmartre', [35, 80], 'Ambiente bohemio y precios más bajos; hay cuestas. Precio por cama.', 'Ejemplos: hostales y albergues cerca de Anvers o Abbesses.'),
    stay('Apartamento turístico', 'Barrio Latino', 'Barrio Latino de París', [120, 210], 'Junto al Sena, práctico para grupos. Comprueba el número de registro.', 'Cerca de Saint-Michel o Maubert-Mutualité.')],
  roma: [
    stay('Hotel', 'Monti', 'Monti (rione de Roma)', [110, 200], 'A pocos pasos del Coliseo y bien comunicado.', 'Cerca del metro Cavour.'),
    stay('Hostal', 'Termini / Esquilino', 'Estación Roma Termini', [30, 75], 'El mejor precio y enlace directo con el aeropuerto. Precio por cama.', 'Elige calles transitadas y con buenas reseñas.'),
    stay('Apartamento turístico', 'Trastevere', 'Trastévere', [100, 190], 'Barrio con trattorias y vida nocturna; puede haber ruido.', 'Cerca de Piazza di Santa Maria in Trastevere.')],
  madrid: [
    stay('Hotel', 'Barrio de las Letras', 'Barrio de las Letras', [100, 180], 'Entre Sol y el Prado, ideal para los días 6 y 7.', 'Cerca de la plaza de Santa Ana.'),
    stay('Hostal', 'Sol / Gran Vía', 'Gran Vía (Madrid)', [30, 90], 'Máxima centralidad. Desde cama compartida hasta doble sencilla.', 'Pide habitación interior si tienes sueño ligero.'),
    stay('Apartamento turístico', 'Malasaña', 'Malasaña', [90, 170], 'Barrio joven con bares y tiendas. Comprueba que tenga licencia.', 'Cerca del metro Tribunal.')]
};

const dish = (name, photo, price, text) => ({ name, photo, price, text });
const DISHES = {
  paris: [
    dish('Croissant', 'Cruasán', '1,30-2,50 €', 'Bollo de hojaldre con mantequilla, perfecto para desayunar.'),
    dish('Crêpes', 'Crepe', '5-14 €', 'Finas tortitas dulces o saladas (las saladas de trigo sarraceno se llaman galettes).'),
    dish('Macarons', 'Macaron', '2-3,50 € unidad', 'Dos discos de merengue de almendra rellenos de crema.'),
    dish('Ratatouille', 'Ratatouille', '12-20 €', 'Guiso provenzal de berenjena, calabacín, pimiento y tomate.')],
  roma: [
    dish('Pizza', 'Pizza', '8-15 €', 'En Roma, de masa fina y crujiente o al taglio (por porciones).'),
    dish('Pasta carbonara', 'Carbonara', '12-18 €', 'Huevo, pecorino, guanciale y pimienta; sin nata.'),
    dish('Lasaña', 'Lasaña', '12-18 €', 'Capas de pasta, ragú, bechamel y queso al horno.'),
    dish('Gelato', 'Gelato', '3-6 €', 'Helado italiano, denso y cremoso.')],
  madrid: [
    dish('Cocido madrileño', 'Cocido madrileño', '28-40 €', 'Garbanzos, carnes y verduras servidos en varios vuelcos.'),
    dish('Bocadillo de calamares', 'Bocadillo de calamares', '4,50-8,50 €', 'Calamares rebozados en pan crujiente.'),
    dish('Tortilla española', 'Tortilla de patatas', '3-5 € el pincho', 'Huevo y patata, con o sin cebolla.'),
    dish('Churros', 'Churro', '4-6 € con chocolate', 'Masa frita para mojar en chocolate espeso.')]
};

const rest = (name, address, price, text) => ({ name, address, price, text });
const RESTAURANTS = {
  paris: [
    rest('Bouillon Chartier', '7 Rue du Faubourg Montmartre', '15-30 € por persona', 'Comedor histórico desde 1896 con cocina francesa a buen precio.'),
    rest('Bouillon Pigalle', '22 Boulevard de Clichy', '15-30 € por persona', 'Clásicos franceses; platos desde unos 9 €.'),
    rest('Breizh Café', 'Le Marais', '15-30 € por persona', 'Crêpes y galettes bretonas.')],
  roma: [
    rest('Armando al Pantheon', "Salita de' Crescenzi 31", '35-50 € por persona', 'Cocina romana tradicional junto al Panteón. Reserva.'),
    rest('Da Enzo al 29', 'Via dei Vascellari 29, Trastevere', '25-40 € por persona', 'Trattoria pequeña y popular; llega pronto.'),
    rest('Pizzarium Bonci', 'Zona Prati, cerca del Vaticano', '10-20 € por persona', 'Pizza al taglio; perfecta el día 4.')],
  madrid: [
    rest('Malacatín', 'Calle de la Ruda 5', 'Cocido 28 €', 'Casa de comidas clásica especializada en cocido.'),
    rest('La Campana', 'Calle de Botoneras, junto a Plaza Mayor', '5-12 € por persona', 'Uno de los clásicos del bocadillo de calamares.'),
    rest('Chocolatería San Ginés', 'Pasadizo de San Ginés 5', '5-8 € por persona', 'Churros con chocolate desde 1894.')]
};

const PACKING = {
  'Ropa': ['Camisetas', 'Pantalones', 'Abrigo o chaqueta', 'Ropa interior y calcetines', 'Pijama', 'Prenda que cubra hombros y rodillas (Vaticano)'],
  'Calzado': ['Zapatillas cómodas', 'Segundo par de zapatos', 'Chanclas'],
  'Documentación': ['DNI o pasaporte', 'Tarjetas de embarque', 'Reservas de hotel', 'Entradas', 'Tarjeta sanitaria europea o seguro de viaje'],
  'Cargadores': ['Cargador del móvil', 'Batería externa (en cabina)', 'Adaptador de enchufe si tu país usa otro', 'Auriculares'],
  'Higiene': ['Cepillo y pasta de dientes', 'Desodorante', 'Champú en envase de viaje', 'Protector solar'],
  'Otros': ['Medicamentos', 'Paraguas plegable', 'Botella reutilizable', 'Mochila pequeña', 'Dinero en efectivo y tarjeta']
};

/* Presupuesto: [clave, etiqueta, valor inicial] */
const BUDGET_GROUPS = [
  ['Viajeros y noches', [['people', 'Viajeros', 2], ['nParis', 'Noches en París', 2], ['nRoma', 'Noches en Roma', 3], ['nMadrid', 'Noches en Madrid', 1]]],
  ['Vuelos (por persona)', [['f1', 'París → Roma', 90], ['f2', 'Roma → Madrid', 90], ['fExtra', 'Ida a París y vuelta a casa', 0]]],
  ['Hoteles (por habitación y noche)', [['hParis', 'París', 160], ['hRoma', 'Roma', 140], ['hMadrid', 'Madrid', 120]]],
  ['Por persona, todo el viaje', [['food', 'Comidas por día', 50], ['transport', 'Transporte en ciudad y aeropuertos', 90], ['tickets', 'Entradas turísticas', 160], ['shopping', 'Compras', 100], ['extra', 'Gastos adicionales', 80]]]
];

/* ===== UTILIDADES ===== */
const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k in n) n[k] = v; else n.setAttribute(k, v);
  }
  n.append(...kids.filter(k => k !== null && k !== false));
  return n;
};
const ICONS = {
  plane: 'M2 16l20-8-8 14-3-6-9 0z', Metro: 'M6 3h12v13H6zM6 10h12M9 20l-2 2M15 20l2 2M9 13h.01M15 13h.01',
  'Autobús': 'M4 5h16v12H4zM4 11h16M7 20v-3M17 20v-3', Trenes: 'M7 3h10a2 2 0 012 2v11H5V5a2 2 0 012-2zM8 21l2-5M16 21l-2-5M5 9h14',
  Taxi: 'M3 17v-5l2-5h14l2 5v5zM3 12h18M9 7V4h6v3M7 17v2M17 17v2', pin: 'M12 21s-7-6-7-12a7 7 0 0114 0c0 6-7 12-7 12zM12 11a2 2 0 100-4 2 2 0 000 4z'
};
const icon = name => {
  const ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'icon'); s.setAttribute('aria-hidden', 'true');
  p.setAttribute('d', ICONS[name]); s.append(p); return s;
};
// Sesión de Google: separa los datos de cada cuenta dentro de este navegador.
let session = null;
try { session = JSON.parse(localStorage.getItem('tripeasy.session')); } catch { /* sin sesión */ }
if (!session || typeof session.sub !== 'string') session = null;
const PREFIX = 'tripeasy.' + (session ? `u.${session.sub}.` : '');
const DATA_KEYS = ['day', 'done', 'notes', 'date', 'hour', 'budget', 'packed', 'custom', 'chat', 'profile'];
const store = {
  get(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(PREFIX + key)); return v === null ? fallback : v; } catch { return fallback; }
  },
  set(key, value) { try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* almacenamiento no disponible */ } }
};
const obj = key => { const v = store.get(key, {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; };
const euro = n => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
const mapsUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const extLink = (href, text, cls = '') => el('a', { href, target: '_blank', rel: 'noopener', class: cls }, text);

/* ===== FOTOS: locales → Wikipedia → ilustración propia ===== */
const photoCache = obj('photos');
const pending = {};
function lookup(title) {
  if (photoCache[title]) return Promise.resolve(photoCache[title]);
  return pending[title] ||= fetch('https://es.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title.replace(/ /g, '_')))
    .then(r => r.ok ? r.json() : null)
    .then(d => {
      if (!d || !d.thumbnail) return null;
      const small = d.thumbnail.source;
      const info = { small, big: small.replace(/\/\d+px-/, '/960px-'), page: d.content_urls.desktop.page };
      photoCache[title] = info; store.set('photos', photoCache); return info;
    })
    .catch(() => null);
}
function fillPhoto(box) {
  const { photo: title, fallback } = box.dataset;
  const img = el('img', { src: fallback, alt: title, loading: 'lazy', decoding: 'async' });
  box.classList.add('photo'); box.replaceChildren(img);
  const credit = href => box.append(extLink(href, 'Foto: Wikipedia', 'credit'));
  const local = (window.FOTOS_LOCALES || {})[title];
  if (local) {
    img.onerror = () => { img.onerror = null; img.src = fallback; };
    img.src = local.file; credit(local.page); return;
  }
  lookup(title).then(info => {
    if (!info) return;
    let tries = [info.big, info.small];
    const test = new Image();
    test.onload = () => { img.src = test.src; credit(info.page); };
    test.onerror = () => { if (tries.length) test.src = tries.shift(); };
    test.src = tries.shift();
  });
}
const photo = (title, fallback) => { const d = el('div', { 'data-photo': title, 'data-fallback': fallback }); fillPhoto(d); return d; };

/* ===== INICIO ===== */
function renderDestinations() {
  $('#destCards').replaceChildren(...Object.entries(CITIES).map(([key, c], i) => el('li', { class: 'card' },
    photo(c.photo, c.art),
    el('div', { class: 'card-body' },
      el('span', { class: 'tag' }, `${i + 1}º · Días ${c.days.join(', ')}`),
      el('h3', {}, `${c.flag} ${c.country}${c.name === 'Roma' ? ' · Roma' : ' · ' + c.name}`),
      el('p', {}, c.intro),
      el('button', { class: 'btn', onclick: () => openCity(key) }, `Consultar ${c.name}`)))));
}
function openCity(key) {
  showDay(CITIES[key].days[0] - 1);
  ['transport', 'stay', 'food'].forEach(s => selectCity(s, key));
  $('#itinerario').scrollIntoView();
}

/* ===== ITINERARIO ===== */
let day = Math.min(6, Math.max(0, Number(store.get('day', 0)) || 0));
const done = obj('done'), notes = obj('notes');
const startHour = () => Number($('#startHour').value);
const clock = offset => {
  const m = Math.min(23 * 60, Math.round((startHour() + offset) * 60));
  return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
};
function dateOfDay(i) {
  const v = $('#startDate').value;
  if (!v) return null;
  const d = new Date(v + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return null;
  d.setDate(d.getDate() + i); return d;
}
function warnings(i) {
  const d = dateOfDay(i), out = [];
  if (!d) return out;
  const wd = d.getDay(), md = `${d.getMonth() + 1}-${d.getDate()}`, last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  if (i === 1 && wd === 2) out.push('El día 2 cae en martes: el Louvre está cerrado. Cambia la fecha o visítalo otro día.');
  if (i === 1 && ['1-1', '5-1', '12-25'].includes(md)) out.push('El Louvre cierra el 1 de enero, el 1 de mayo y el 25 de diciembre.');
  if (i === 3 && wd === 0 && d.getDate() + 7 <= last) out.push('El día 4 cae en domingo: los Museos Vaticanos están cerrados. Intercámbialo con el día 5.');
  if (i === 6 && wd === 0) out.push('El día 7 cae en domingo: el Prado cierra a las 19:00 y algunas tiendas abren menos horas.');
  if (['1-1', '12-25'].includes(md)) out.push('Festivo: muchos monumentos cierran. Confirma horarios antes de ir.');
  return out;
}
function renderDay() {
  const d = DAYS[day], c = CITIES[d.city], date = dateOfDay(day);
  const tabs = $('#dayTabs');
  [...tabs.children].forEach((b, i) => { b.setAttribute('aria-selected', i === day); });
  const on = tabs.children[day];
  tabs.scrollLeft = on.offsetLeft - tabs.offsetLeft - (tabs.clientWidth - on.offsetWidth) / 2;
  const list = el('ul', { class: 'timeline' }, ...d.stops.map(([off, name, tip]) => {
    const id = `${day}:${name}`;
    const li = el('li', { class: done[id] ? 'done' : '' });
    const box = el('input', { type: 'checkbox', checked: !!done[id], onchange: e => {
      done[id] = e.target.checked; li.classList.toggle('done', e.target.checked); store.set('done', done); renderProgress();
    } });
    li.append(el('time', {}, clock(off)),
      el('label', {}, box, el('span', {}, el('strong', {}, name), el('small', {}, tip))),
      el('a', { href: mapsUrl(`${name} ${c.name}`), target: '_blank', rel: 'noopener', 'aria-label': `Ver ${name} en el mapa`, title: 'Ver en el mapa' }, icon('pin')));
    return li;
  }));
  const note = el('textarea', { value: notes[day] || '', maxLength: 1000, placeholder: 'Reservas, horas, ideas…', oninput: e => { notes[day] = e.target.value; store.set('notes', notes); } });
  $('#dayView').replaceChildren(photo(d.photo, c.art), el('div', { class: 'panel' },
    el('span', { class: 'tag' }, `${c.flag} ${c.name} · Día ${day + 1}` + (date ? ' · ' + date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }) : '')),
    el('h3', {}, d.title),
    d.travel ? el('p', { class: 'alert' }, '✈️ ' + d.travel) : null,
    ...warnings(day).map(w => el('p', { class: 'alert', role: 'alert' }, '⚠️ ' + w)),
    list,
    el('p', { class: 'muted' }, 'Comida típica: ' + DISHES[d.city].map(x => x.name).join(', ') + '.'),
    el('label', {}, 'Mis notas del día', note)));
  $('#prevDay').disabled = day === 0; $('#nextDay').disabled = day === 6;
}
function showDay(i) { day = Math.min(6, Math.max(0, i)); store.set('day', day); renderDay(); }
function renderProgress() {
  const total = DAYS.reduce((n, d) => n + d.stops.length, 0);
  $('#progress').textContent = `Visitas completadas: ${Object.values(done).filter(Boolean).length} de ${total}`;
}
function initItinerary() {
  $('#dayTabs').replaceChildren(...DAYS.map((d, i) => el('button', { type: 'button', role: 'tab', onclick: () => showDay(i) }, `Día ${i + 1} ${CITIES[d.city].flag}`)));
  $('#startDate').value = store.get('date', '');
  const h = String(store.get('hour', '9'));
  if (['8', '9', '10'].includes(h)) $('#startHour').value = h;
  $('#startDate').addEventListener('change', e => { store.set('date', e.target.value); renderDay(); });
  $('#startHour').addEventListener('change', e => { store.set('hour', e.target.value); renderDay(); });
  $('#prevDay').addEventListener('click', () => showDay(day - 1));
  $('#nextDay').addEventListener('click', () => showDay(day + 1));
  renderDay(); renderProgress();
}

/* ===== TRANSPORTE, ALOJAMIENTO, GASTRONOMÍA ===== */
const card = (photoTitle, art, ...body) => el('article', { class: 'card' }, photo(photoTitle, art), el('div', { class: 'card-body' }, ...body));
const RENDER = {
  transport(key) {
    const t = TRANSPORT[key];
    $('#transportView').replaceChildren(
      el('div', { class: 'panel' }, el('h3', {}, 'Aeropuertos y llegada al centro'), ...t.airport.map(x => el('p', {}, icon('plane'), x))),
      el('h3', {}, 'Cómo moverse'),
      el('div', { class: 'grid four' }, ...Object.entries(t.modes).map(([m, text]) => el('div', { class: 'panel' }, el('h4', {}, icon(m), m), el('p', {}, text)))),
      el('h3', {}, 'Consejos'), el('div', { class: 'panel' }, el('ul', {}, ...t.tips.map(x => el('li', {}, x)))));
  },
  stay(key) {
    const c = CITIES[key];
    $('#stayView').replaceChildren(...STAYS[key].map(s => card(s.photo, c.art,
      el('span', { class: 'tag' }, s.type), el('h4', {}, s.zone),
      el('p', { class: 'price' }, `${s.price[0]}-${s.price[1]} € / noche`), el('p', {}, s.text), el('p', { class: 'muted' }, s.example),
      extLink('https://www.booking.com/searchresults.es.html?ss=' + encodeURIComponent(`${s.zone}, ${c.name}`), 'Ver disponibilidad', 'btn ghost'))));
  },
  food(key) {
    const c = CITIES[key];
    $('#dishView').replaceChildren(...DISHES[key].map(d => card(d.photo, 'assets/comida.svg',
      el('h4', {}, d.name), el('p', { class: 'price' }, d.price), el('p', {}, d.text))));
    $('#restView').replaceChildren(...RESTAURANTS[key].map(r => el('article', { class: 'card' }, el('div', { class: 'card-body' },
      el('h4', {}, r.name), el('p', { class: 'price' }, r.price), el('p', {}, r.text), el('p', { class: 'muted' }, icon('pin'), r.address),
      extLink(mapsUrl(`${r.name} ${c.name}`), 'Abrir en el mapa', 'btn ghost')))));
  }
};
function selectCity(section, key) {
  [...document.querySelector(`[data-city-tabs="${section}"]`).children].forEach(b => b.setAttribute('aria-selected', b.dataset.city === key));
  RENDER[section](key);
}
function initCityTabs() {
  document.querySelectorAll('[data-city-tabs]').forEach(bar => {
    const section = bar.dataset.cityTabs;
    bar.setAttribute('role', 'tablist');
    bar.replaceChildren(...Object.entries(CITIES).map(([key, c]) => el('button', { type: 'button', role: 'tab', 'data-city': key, onclick: () => selectCity(section, key) }, `${c.flag} ${c.name}`)));
    selectCity(section, 'paris');
  });
  $('#flights').replaceChildren(...FLIGHTS.map(f => el('div', { class: 'panel' },
    el('h3', {}, icon('plane'), f.title), el('span', { class: 'tag' }, f.when), el('p', {}, f.info), el('p', { class: 'price' }, f.price))));
}

/* ===== PRESUPUESTO ===== */
const budgetDefaults = Object.fromEntries(BUDGET_GROUPS.flatMap(g => g[1].map(([k, , v]) => [k, v])));
const clean = (k, v) => {
  let n = Number(v);
  if (!Number.isFinite(n) || n < 0) n = 0;
  if (k === 'people') return Math.min(20, Math.max(1, Math.round(n)));
  if (k[0] === 'n') return Math.min(10, Math.round(n));
  return Math.min(100000, n);
};
const budget = { ...budgetDefaults };
for (const [k, v] of Object.entries(obj('budget'))) if (k in budget) budget[k] = clean(k, v);
function computeBudget(b) {
  const p = b.people, rooms = Math.ceil(p / 2);
  const parts = {
    'Vuelos': (b.f1 + b.f2 + b.fExtra) * p,
    'Hoteles': (b.hParis * b.nParis + b.hRoma * b.nRoma + b.hMadrid * b.nMadrid) * rooms,
    'Comidas': b.food * 7 * p, 'Transporte': b.transport * p, 'Entradas': b.tickets * p, 'Compras': b.shopping * p, 'Adicionales': b.extra * p
  };
  return { parts, rooms, total: Object.values(parts).reduce((a, c) => a + c, 0) };
}
function renderTotal() {
  const { parts, rooms, total } = computeBudget(budget);
  $('#total').textContent = euro(total);
  $('#perPerson').textContent = `${euro(total / budget.people)} por persona · ${rooms} habitación(es)`;
  $('#breakdown').replaceChildren(...Object.entries(parts).map(([k, v]) => el('li', {}, el('span', {}, k), el('strong', {}, euro(v)))));
}
function renderBudgetForm() {
  $('#budgetForm').replaceChildren(...BUDGET_GROUPS.map(([title, fields]) => el('fieldset', {}, el('legend', {}, title),
    el('div', { class: 'fields' }, ...fields.map(([k, label]) => el('label', {}, label + (title.startsWith('Viaj') ? '' : ' (€)'),
      el('input', { type: 'number', name: k, min: k === 'people' ? 1 : 0, step: 'any', inputMode: 'decimal', value: budget[k],
        oninput: e => { budget[k] = clean(k, e.target.value); store.set('budget', budget); renderTotal(); },
        onchange: e => { e.target.value = budget[k]; } })))))));
  renderTotal();
}
function initBudget() {
  renderBudgetForm();
  $('#budgetForm').addEventListener('submit', e => e.preventDefault());
  $('#resetBudget').addEventListener('click', () => { Object.assign(budget, budgetDefaults); store.set('budget', budget); renderBudgetForm(); });
}

/* ===== EQUIPAJE ===== */
const packed = obj('packed');
let custom = store.get('custom', []);
if (!Array.isArray(custom)) custom = [];
custom = custom.filter(x => x && typeof x.name === 'string' && x.cat in PACKING);
const allItems = () => [...Object.entries(PACKING).flatMap(([cat, names]) => names.map(name => ({ cat, name }))), ...custom.map(x => ({ ...x, custom: true }))];
function renderPackCount() {
  const items = allItems(), n = items.filter(i => packed[`${i.cat}:${i.name}`]).length;
  $('#packCount').textContent = `${n} de ${items.length} objetos preparados`;
  $('#packBar').value = items.length ? Math.round(n * 100 / items.length) : 0;
}
function renderPacking() {
  const items = allItems();
  $('#packView').replaceChildren(...Object.keys(PACKING).map(cat => el('div', { class: 'panel' }, el('h4', {}, cat),
    ...items.filter(i => i.cat === cat).map(i => {
      const id = `${cat}:${i.name}`;
      return el('div', { class: 'check' },
        el('label', {}, el('input', { type: 'checkbox', checked: !!packed[id], onchange: e => { packed[id] = e.target.checked; store.set('packed', packed); renderPackCount(); } }), el('span', {}, i.name)),
        i.custom ? el('button', { type: 'button', 'aria-label': `Eliminar ${i.name}`, onclick: () => {
          custom = custom.filter(x => !(x.cat === cat && x.name === i.name)); delete packed[id];
          store.set('custom', custom); store.set('packed', packed); renderPacking();
        } }, '×') : null);
    }))));
  renderPackCount();
}
function initPacking() {
  $('#newCat').replaceChildren(...Object.keys(PACKING).map(c => el('option', { value: c }, c)));
  $('#newCat').value = 'Otros';
  $('#addItem').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#newItem').value.trim(), cat = $('#newCat').value;
    if (name && !allItems().some(i => i.cat === cat && i.name.toLowerCase() === name.toLowerCase())) {
      custom.push({ cat, name }); store.set('custom', custom); renderPacking();
    }
    $('#newItem').value = '';
  });
  $('#resetPack').addEventListener('click', () => { Object.keys(packed).forEach(k => delete packed[k]); store.set('packed', packed); renderPacking(); });
  renderPacking();
}

/* ===== ASISTENTE (reglas) ===== */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function findDay(q) { const m = q.match(/\bdia\s*([1-7])\b/); return m ? Number(m[1]) - 1 : null; }
function findCity(q) {
  if (/paris|franc|louvre|eiffel|sena|eliseos/.test(q)) return 'paris';
  if (/\broma\b|italia|vaticano|coliseo|trevi|panteon|navona/.test(q)) return 'roma';
  if (/madrid|espana|prado|retiro|gran via|palacio real/.test(q)) return 'madrid';
  const d = findDay(q); return d === null ? null : DAYS[d].city;
}
const schedule = i => `Día ${i + 1} en ${CITIES[DAYS[i].city].name}: ${DAYS[i].title}\n` + DAYS[i].stops.map(([o, n]) => `${clock(o)} · ${n}`).join('\n') + (DAYS[i].travel ? `\n✈️ ${DAYS[i].travel}` : '') + warnings(i).map(w => `\n⚠️ ${w}`).join('');
function answer(text) {
  const q = norm(text), d = findDay(q), c = findCity(q) || DAYS[day].city, name = CITIES[c].name;
  const other = q.match(/londres|berlin|barcelona|lisboa|venecia|florencia|amsterdam|milan|sevilla|niza|viena|praga/);
  if (other) return 'TripEasy está dedicada solo a este viaje: París (días 1-2), Roma (días 3-5) y Madrid (días 6-7). Pregúntame por alguna de esas tres ciudades.';
  if (/^(hola|buenas|buenos)\b/.test(q)) return '¡Hola! Puedo recomendarte actividades y restaurantes, darte el horario de un día, explicarte el transporte o darte consejos.';
  if (/restaurante|comer|cenar|comida|plato|gastronom|desayun/.test(q))
    return `Para comer en ${name}:\n` + RESTAURANTS[c].map(r => `• ${r.name} (${r.price}): ${r.text}`).join('\n') + `\nPlatos que probar: ${DISHES[c].map(x => x.name).join(', ')}.`;
  if (/transporte|metro|bus|tren|taxi|aeropuerto|vuelo|avion|llegar|mover|desplaz/.test(q)) {
    if (/vuelo|avion/.test(q) && !/aeropuerto/.test(q)) return FLIGHTS.map(f => `${f.title} (${f.when.toLowerCase()}). ${f.info} ${f.price}.`).join('\n\n');
    return `Transporte en ${name}:\n` + [...TRANSPORT[c].airport, ...Object.entries(TRANSPORT[c].modes).map(([m, t]) => `• ${m}: ${t}`)].join('\n');
  }
  if (/horario|organiza|agenda|plan|itinerario|a que hora/.test(q))
    return d !== null ? schedule(d) : CITIES[c].days.map(n => schedule(n - 1)).join('\n\n');
  if (/hotel|hostal|apartamento|dormir|alojamiento|zona/.test(q))
    return `Dónde dormir en ${name}:\n` + STAYS[c].map(s => `• ${s.type} en ${s.zone}: ${s.price[0]}-${s.price[1]} €/noche. ${s.text}`).join('\n');
  if (/presupuesto|cuesta|precio|dinero|gasto|cuanto/.test(q)) {
    const r = computeBudget(budget);
    return `Con tus datos actuales, el viaje cuesta aproximadamente ${euro(r.total)} para ${budget.people} persona(s) (${euro(r.total / budget.people)} por persona). Puedes cambiarlo en la sección Presupuesto.`;
  }
  if (/equipaje|maleta|llevar|ropa|document|pasaporte|dni|etias/.test(q))
    return 'Lleva DNI o pasaporte válido, calzado cómodo, ropa que cubra hombros y rodillas para San Pedro y los cargadores. Si no eres ciudadano de la UE, revisa los requisitos de entrada: el sistema EES (registro de entradas y salidas) ya funciona y el permiso ETIAS aún no, según las últimas consultas. Tienes la lista completa en Equipaje.';
  if (/consejo|seguridad|segur|truco|recomendacion turist|dudas/.test(q))
    return `Consejos para ${name}:\n` + TRANSPORT[c].tips.map(t => '• ' + t).join('\n') + '\n• Reserva online las entradas con hora.\n• Guarda una copia digital de tu documentación.';
  if (/actividad|visitar|ver|hacer|recomienda/.test(q) || d !== null || findCity(q))
    return d !== null ? schedule(d) : `En ${name} te recomiendo:\n` + CITIES[c].days.flatMap(n => DAYS[n - 1].stops.map(s => `• ${s[1]} (día ${n})`)).join('\n');
  return 'No tengo esa respuesta. Prueba con: actividades, horario del día 4, restaurantes en Madrid, transporte en París, hoteles o consejos.';
}
let history = store.get('chat', []);
if (!Array.isArray(history)) history = [];
history = history.filter(m => m && typeof m.text === 'string');
function renderChat() {
  const msgs = history.length ? history : [{ who: 'bot', text: 'Hola, soy tu asistente de TripEasy. ¿En qué te ayudo?' }];
  $('#log').replaceChildren(...msgs.map(m => el('div', { class: 'msg ' + (m.who === 'user' ? 'user' : 'bot') }, m.text)));
  $('#log').scrollTop = $('#log').scrollHeight;
}
function ask(text) {
  history.push({ who: 'user', text }, { who: 'bot', text: answer(text) });
  history = history.slice(-30); store.set('chat', history); renderChat();
}
function initAssistant() {
  const chips = ['Actividades en París', 'Horario del día 4', 'Restaurantes en Roma', 'Transporte en Madrid', 'Consejos para Roma'];
  $('#chips').replaceChildren(...chips.map(t => el('button', { type: 'button', onclick: () => ask(t) }, t)));
  $('#chatForm').addEventListener('submit', e => {
    e.preventDefault();
    const t = $('#chatInput').value.trim();
    if (t) ask(t);
    $('#chatInput').value = '';
  });
  $('#clearChat').addEventListener('click', () => { history = []; store.set('chat', history); renderChat(); });
  renderChat();
}

/* ===== PERFIL E INICIO DE SESIÓN ===== */
function decodeJwt(token) {
  const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0))));
}
function onGoogle(response) {
  try {
    const u = decodeJwt(response.credential);
    const target = `tripeasy.u.${u.sub}.`;
    // La primera vez, la cuenta hereda lo que ya habías escrito como invitado.
    if (!DATA_KEYS.some(k => localStorage.getItem(target + k) !== null)) {
      DATA_KEYS.forEach(k => {
        const v = localStorage.getItem('tripeasy.' + k);
        if (v !== null) { localStorage.setItem(target + k, v); localStorage.removeItem('tripeasy.' + k); }
      });
    }
    localStorage.setItem('tripeasy.session', JSON.stringify({ sub: u.sub, name: u.name || '', email: u.email || '', picture: u.picture || '' }));
    if (!$('#welcome').open) location.hash = 'perfil';
    location.reload();
  } catch { showAuthMessage('No se pudo iniciar sesión. Comprueba que el navegador permite guardar datos.'); }
}
function showAuthMessage(text) { $('#authMsg').textContent = text; $('#authMsg').hidden = false; }
// La bienvenida sale al entrar, salvo con sesión iniciada o si ya elegiste invitado en esta pestaña.
function initWelcome() {
  const box = $('#welcome');
  let guest = false;
  try { guest = sessionStorage.getItem('tripeasy.guest') === '1'; } catch { /* sin almacenamiento */ }
  if (session || guest || typeof box.showModal !== 'function') return;
  const remember = () => { try { sessionStorage.setItem('tripeasy.guest', '1'); } catch { /* sin almacenamiento */ } };
  $('#guestBtn').addEventListener('click', () => { remember(); box.close(); });
  box.addEventListener('cancel', remember);
  box.showModal();
}
function welcomeFailed() { $('#welcomeMsg').textContent = 'Ahora mismo no se puede cargar Google. Puedes continuar como invitado.'; }
function initGoogle() {
  const clientId = (window.TRIPEASY_GOOGLE_CLIENT_ID || '').trim();
  const account = $('#account');
  if (session) {
    account.replaceChildren(el('a', { href: '#perfil' },
      session.picture.startsWith('https://') ? el('img', { src: session.picture, alt: '', referrerPolicy: 'no-referrer' }) : null,
      el('span', {}, (session.name || 'Perfil').split(' ')[0])));
    return;
  }
  const fallback = () => account.replaceChildren(el('a', { href: '#perfil', 'aria-label': 'Iniciar sesión con Google', onclick: () => {
    showAuthMessage(clientId ? 'No se ha podido cargar Google. Revisa tu conexión y recarga la página.' : 'El inicio de sesión con Google aún no está activado: falta el ID de cliente. Mientras tanto puedes guardar tu perfil como invitado.');
  } }, el('span', { class: 'g', 'aria-hidden': 'true' }, 'G'), el('span', {}, 'Iniciar ', el('span', { class: 'long' }, 'sesión'))));
  fallback();
  if (!clientId) { welcomeFailed(); return; }
  document.head.append(el('script', { src: 'https://accounts.google.com/gsi/client', async: true, onerror: welcomeFailed, onload: () => {
    google.accounts.id.initialize({ client_id: clientId, callback: onGoogle });
    account.replaceChildren();
    google.accounts.id.renderButton(account, innerWidth < 500 ? { type: 'icon', shape: 'circle' } : { type: 'standard', shape: 'pill', text: 'signin_with', locale: 'es' });
    google.accounts.id.renderButton($('#googleBox'), { shape: 'pill', text: 'signin_with', locale: 'es' });
    google.accounts.id.renderButton($('#welcomeGoogle'), { shape: 'pill', size: 'large', text: 'signin_with', locale: 'es', width: 260 });
    $('#welcomeMsg').textContent = '';
  } }));
}
function renderSummary() {
  const items = allItems(), r = computeBudget(budget);
  const rows = [
    `Presupuesto: ${euro(r.total)} para ${budget.people} persona(s)`,
    `Equipaje: ${items.filter(i => packed[`${i.cat}:${i.name}`]).length} de ${items.length} objetos`,
    `Visitas completadas: ${Object.values(done).filter(Boolean).length}`,
    `Días con notas: ${Object.values(notes).filter(n => String(n).trim()).length}`,
    `Fecha del día 1: ${$('#startDate').value ? dateOfDay(0).toLocaleDateString('es-ES') : 'sin elegir'}`
  ];
  $('#summary').replaceChildren(...rows.map(t => el('li', {}, t)));
}
function initProfile() {
  const form = $('#profileForm'), data = obj('profile');
  if (session) { data.name ||= session.name; data.email ||= session.email; }
  for (const field of form.querySelectorAll('[name]')) field.value = data[field.name] || '';
  $('#who').textContent = session ? `Sesión iniciada como ${session.email || session.name}` : 'Estás como invitado.';
  $('#logout').hidden = !session;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    store.set('profile', values);
    const ok = JSON.stringify(obj('profile')) === JSON.stringify(values);
    $('#saved').textContent = ok ? 'Perfil guardado ✓' : 'Este navegador no permite guardar datos.';
  });
  form.addEventListener('input', () => { $('#saved').textContent = ''; });
  $('#logout').addEventListener('click', () => {
    localStorage.removeItem('tripeasy.session');
    try { sessionStorage.removeItem('tripeasy.guest'); } catch { /* sin almacenamiento */ }
    window.google?.accounts.id.disableAutoSelect();
    location.reload();
  });
  $('#wipe').addEventListener('click', () => {
    if (!confirm('¿Borrar tu perfil, presupuesto, equipaje, notas y conversación de este navegador?')) return;
    DATA_KEYS.forEach(k => localStorage.removeItem(PREFIX + k));
    location.reload();
  });
  ['click', 'input', 'change'].forEach(type => document.addEventListener(type, () => setTimeout(renderSummary)));
  renderSummary();
}

/* ===== ARRANQUE ===== */
function initBar() {
  const links = [...document.querySelectorAll('.bar a')];
  const mark = () => {
    let current = links[0];
    links.forEach(a => { if ($(a.hash).getBoundingClientRect().top < innerHeight / 2) current = a; });
    links.forEach(a => a === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', mark, { passive: true }); mark();
}
function initNav() {
  const btn = $('#menuBtn'), nav = $('#nav');
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
}
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('visible')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
  items.forEach(i => io.observe(i));
}
initNav();
fillPhoto($('.hero-photo'));
renderDestinations();
initItinerary();
initCityTabs();
initBudget();
initPacking();
initAssistant();
initProfile();
initWelcome();
initGoogle();
initReveal();
initBar();
