// Peru destination deck. Every place is a half day (size 0.5) or a full day (size 1). A day holds one full tile or
// two half tiles, so the multi-day trips in design/destinations-plan.md are cut down to one full day here
// (Inca Trail -> Short Inca Trail, Colca Canyon, Amazon river lodge, Tambopata Reserve). Four base towns are added
// (Puno, Chachapoyas, Huaraz, Puerto Maldonado), because flights land there and the big sights are a day out.
//
// Links ("borders") work as in the continent decks: two places link when a traveller can go straight from one to the
// other. Each place links to the rest of its neighbourhood (a small group of places close together); the `links`
// list adds the trips between neighbourhoods. Codes starting with "$" are transport: they link places but cannot
// start or end a route.
//
// Each entry: [code, name, size, copies]. Run `node simulate.mjs` to check the balance after any change.

export const areas = {
  limaCentre: [
    ['LIM', 'Lima Jorge Chávez Airport', 0.5, 3],
    ['LHC', 'Historic Centre & Plaza Mayor', 0.5, 3],
    ['LAR', 'Larco Museum', 0.5, 3],
  ],
  limaCoast: [
    ['MIR', 'Miraflores clifftops', 0.5, 3],
    ['BAR', 'Barranco', 0.5, 3],
    ['HPU', 'Huaca Pucllana', 0.5, 3],
  ],
  ica: [
    ['PAR', 'Paracas & Ballestas Islands', 1, 2],
    ['HUA', 'Huacachina dunes', 0.5, 3],
  ],
  nazca: [
    ['NAZ', 'Nazca Lines flight', 1, 2],
  ],
  cusco: [
    ['CUS', 'Cusco old town', 0.5, 4],
    ['SAC', 'Sacsayhuamán', 0.5, 3],
    ['QOR', 'Qorikancha', 0.5, 3],
  ],
  rainbow: [
    ['VIN', 'Rainbow Mountain (Vinicunca)', 1, 2],
  ],
  valley: [
    ['PIS', 'Pisac', 0.5, 3],
    ['MOR', 'Moray & Maras salt pans', 0.5, 3],
  ],
  ollantaytambo: [
    ['OLL', 'Ollantaytambo', 0.5, 3],
  ],
  machu: [
    ['MAP', 'Machu Picchu', 1, 3],
    ['ITR', 'Short Inca Trail', 1, 2],
  ],
  arequipa: [
    ['ARE', 'Arequipa', 0.5, 3],
    ['SCM', 'Santa Catalina Monastery', 0.5, 3],
  ],
  colca: [
    ['COL', 'Colca Canyon & condors', 1, 2],
  ],
  titicaca: [
    ['PUN', 'Puno', 0.5, 4],
    ['TIT', 'Lake Titicaca & Uros floating islands', 1, 2],
    ['TAQ', 'Taquile Island', 1, 2],
  ],
  trujillo: [
    ['CHC', 'Chan Chan', 1, 2],
    ['HCH', 'Huanchaco', 0.5, 3],
  ],
  chiclayo: [
    ['SIP', 'Lord of Sipán Museum', 0.5, 3],
  ],
  chachapoyas: [
    ['CHA', 'Chachapoyas', 0.5, 3],
    ['KUE', 'Kuélap fortress', 1, 2],
    ['GOC', 'Gocta Falls', 1, 2],
  ],
  huaraz: [
    ['HUZ', 'Huaraz', 0.5, 3],
    ['HSC', 'Huascarán & Laguna 69', 1, 2],
  ],
  iquitos: [
    ['IQU', 'Iquitos', 0.5, 3],
    ['AML', 'Amazon river lodge', 1, 2],
  ],
  tambopata: [
    ['PEM', 'Puerto Maldonado', 0.5, 3],
    ['TAM', 'Tambopata Reserve', 1, 2],
  ],
  transport: [
    ['$PR', 'PeruRail to Aguas Calientes', 0.5, 3],
    ['$AE', 'Andean Explorer train (Cusco–Puno)', 1, 2],
    ['$LP', 'Lima–Paracas coastal drive', 0.5, 3],
  ],
};

// Trips between neighbourhoods, both ways. A neighbourhood name stands for every place in it.
export const links = [
  // Lima
  ['LHC', 'BAR'], ['LAR', 'HPU'], ['LIM', 'MIR'],
  // flights out of Lima land at a base town; the big sights are a day out from there
  ['LIM', 'CUS'], ['LIM', 'ARE'], ['LIM', 'PUN'], ['LIM', 'IQU'], ['LIM', 'PEM'], ['LIM', 'HCH'], ['LIM', 'SIP'],
  ['LIM', 'CHA'],
  ['CUS', 'PEM'], ['CUS', 'PUN'], // short flights out of Cusco
  // overland
  ['$LP', 'limaCoast'], ['$LP', 'LHC'], ['$LP', 'ica'],
  ['ica', 'NAZ'], // Paracas, Huacachina and the Nazca flight are one coastal run
  ['LHC', 'HUZ'], // overnight bus to Huaraz
  ['NAZ', 'ARE'], // coastal bus south
  ['arequipa', 'COL'], // Colca tours leave from Arequipa
  ['ARE', 'PUN'], // road to Puno
  ['HCH', 'SIP'], // Trujillo–Chiclayo bus
  ['SIP', 'CHA'], // Chiclayo–Chachapoyas road
  // Cusco and the Sacred Valley
  ['CUS', 'VIN'], // Rainbow Mountain tours leave from Cusco
  ['cusco', 'PIS'], ['CUS', 'MOR'], ['valley', 'OLL'],
  ['$PR', 'CUS'], ['$PR', 'OLL'], ['$PR', 'machu'],
  ['OLL', 'ITR'],
  ['$AE', 'CUS'], ['$AE', 'PUN'],
];

export function buildDeck(counts = {}) {
  const tiles = new Map();
  for (const [area, places] of Object.entries(areas)) {
    for (const [code, name, size, count] of places) {
      tiles.set(code, { code, name, size, count: counts[code] ?? count, area, borders: new Set() });
    }
  }
  const expand = (x) => (areas[x] ? areas[x].map((p) => p[0]) : [x]);
  const join = (a, b) => {
    if (a === b) return;
    tiles.get(a).borders.add(b);
    tiles.get(b).borders.add(a);
  };
  for (const [area, places] of Object.entries(areas)) {
    if (area === 'transport') continue;
    for (const [a] of places) for (const [b] of places) join(a, b);
  }
  for (const [x, y] of links) {
    for (const a of expand(x)) for (const b of expand(y)) {
      if (!tiles.has(a) || !tiles.has(b)) throw new Error(`Unknown code in link ${x}–${y}`);
      join(a, b);
    }
  }
  return [...tiles.values()];
}
