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

import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PeruDeck',
  title: 'Peru',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.72, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  limaCentre: [
    ['LIM', 'Lima Jorge Chávez Airport', 0.5, 4],
    ['LHC', 'Historic Centre & Plaza Mayor', 0.5, 4],
    ['LAR', 'Larco Museum', 0.5, 3],
  ],
  limaCoast: [
    ['MIR', 'Miraflores clifftops', 0.5, 4],
    ['BAR', 'Barranco', 0.5, 3, 'pm'],
    ['HPU', 'Huaca Pucllana', 0.5, 4],
  ],
  ica: [
    ['PAR', 'Paracas & Ballestas Islands', 1, 3],
    ['HUA', 'Huacachina dunes', 0.5, 3, 'pm'],
  ],
  nazca: [
    ['NAZ', 'Nazca Lines flight', 1, 3],
  ],
  cusco: [
    ['CUS', 'Cusco old town', 0.5, 4],
    ['SAC', 'Sacsayhuamán', 0.5, 3],
    ['QOR', 'Qorikancha', 0.5, 3],
  ],
  rainbow: [
    ['VIN', 'Rainbow Mountain (Vinicunca)', 1, 3],
  ],
  valley: [
    ['PIS', 'Pisac', 0.5, 4],
    ['MOR', 'Moray & Maras salt pans', 0.5, 3],
  ],
  ollantaytambo: [
    ['OLL', 'Ollantaytambo', 0.5, 4],
  ],
  machu: [
    ['MAP', 'Machu Picchu', 1, 3],
    ['ITR', 'Short Inca Trail', 1, 3],
  ],
  arequipa: [
    ['ARE', 'Arequipa', 0.5, 4],
    ['SCM', 'Santa Catalina Monastery', 0.5, 3],
  ],
  colca: [
    ['COL', 'Colca Canyon & condors', 1, 3],
  ],
  titicaca: [
    ['PUN', 'Puno', 0.5, 4],
    ['TIT', 'Lake Titicaca & Uros floating islands', 1, 3],
    ['TAQ', 'Taquile Island', 1, 3],
  ],
  trujillo: [
    ['CHC', 'Chan Chan', 1, 3],
    ['HCH', 'Huanchaco', 0.5, 3],
  ],
  chiclayo: [
    ['SIP', 'Lord of Sipán Museum', 0.5, 3],
  ],
  chachapoyas: [
    ['CHA', 'Chachapoyas', 0.5, 4],
    ['KUE', 'Kuélap fortress', 1, 3],
    ['GOC', 'Gocta Falls', 1, 3],
  ],
  huaraz: [
    ['HUZ', 'Huaraz', 0.5, 3],
    ['HSC', 'Huascarán & Laguna 69', 1, 3],
  ],
  iquitos: [
    ['IQU', 'Iquitos', 0.5, 3],
    ['AML', 'Amazon river lodge', 1, 3],
  ],
  tambopata: [
    ['PEM', 'Puerto Maldonado', 0.5, 3],
    ['TAM', 'Tambopata Reserve', 1, 3],
  ],
  transport: [
    ['$PR', 'PeruRail to Aguas Calientes', 0.5, 4],
    ['$AE', 'Andean Explorer train (Cusco–Puno)', 1, 3],
    ['$LP', 'Lima–Paracas coastal drive', 0.5, 4],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
