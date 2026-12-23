// Pan-American Highway journey deck (Grand Tour plan, design/deck-tiles/panamerican.md). Needs wins on Anchorage, Mexico City, Panama City and Ushuaia.
// Anchorage → Mexico City → Panama City → Ushuaia. 19 slots over 13 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'PanAmericanDeck',
  title: 'Pan-American Highway',
  kind: 'journey',
  countries: ['USA', 'MEX', 'PAN', 'ARG'],
  tileSet: 'PanAmerican',
  region: 0,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.80); a game averages 37 rounds and 22.8 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const legs = [
  {
    name: 'Anchorage and Alaska', days: 2, full: [0], places: [
      ['ANM', 'Anchorage Museum', 0.5, 2],
      ['COA', 'Tony Knowles Coastal Trail', 0.5, 2],
      ['ALN', 'Alaska Native Heritage Center', 0.5, 2],
      ['TUR', 'Turnagain Arm', 0.5, 2],
      ['GLA', 'Glacier cruise from Whittier', 1, 2],
      ['DEN', 'Denali', 1, 2],
      ['MAT', 'Matanuska Glacier', 1, 2],
      ['KEN', 'Kenai Fjords', 1, 2],
      ['ANC', 'Anchorage Airport', 0.5, 2, null, true],
      ['ANS', 'Anchorage depot', 0.5, 2, null, true],
      ['EAR', 'Earthquake Park', 0.5, 1],
      ['FLA', 'Flattop Mountain', 0.5, 1],
      ['LAK', 'Lake Hood floatplane base', 0.5, 1],
      ['POR', 'Portage Glacier', 0.5, 1],
    ],
  },
  {
    name: 'Mexico City', days: 3, full: [1], places: [
      ['ZOC', 'Zócalo', 0.5, 2],
      ['TEM', 'Templo Mayor', 0.5, 2],
      ['ANT', 'National Museum of Anthropology', 0.5, 2],
      ['FRI', 'Frida Kahlo Museum', 0.5, 2],
      ['XOC', 'Xochimilco trajinera', 0.5, 2, 'pm'],
      ['TEO', 'Teotihuacan', 1, 2],
      ['LUC', 'Lucha libre', 0.5, 2, 'pm'],
      ['TAC', 'Tacos al pastor', 0.5, 2],
      ['MEX', 'Benito Juárez Airport', 0.5, 2, null, true],
      ['TAN', 'TAPO bus terminal', 0.5, 2, null, true],
      ['CAT', 'Metropolitan Cathedral', 0.5, 1],
      ['PNA', 'National Palace murals', 0.5, 1],
      ['BEL', 'Palacio de Bellas Artes', 0.5, 1],
      ['COY', 'Coyoacán market and plaza', 0.5, 1],
      ['GUA', 'Basilica of Our Lady of Guadalupe', 0.5, 1],
    ],
  },
  {
    name: 'Panama City', days: 3, full: [1], places: [
      ['CAN', 'Panama Canal at Miraflores', 0.5, 2],
      ['CAS', 'Casco Viejo', 0.5, 2],
      ['BIO', 'Biomuseo', 0.5, 2],
      ['CIN', 'Cinta Costera', 0.5, 2, 'pm'],
      ['AHL', 'Ancón Hill', 0.5, 2, 'am'],
      ['MET', 'Metropolitan Natural Park', 0.5, 2],
      ['SBL', 'San Blas Islands', 1, 2],
      ['GAM', 'Gamboa rainforest', 1, 2],
      ['PTY', 'Tocumen Airport', 0.5, 2, null, true],
      ['ABR', 'Albrook terminal', 0.5, 2, null, true],
      ['PVJ', 'Panamá Viejo ruins', 0.5, 1],
      ['CAU', 'Amador Causeway by bike', 0.5, 1],
      ['FIS', 'Mercado de Mariscos ceviche', 0.5, 1],
      ['GAT', 'Gatún Lake boat and monkeys', 0.5, 1],
    ],
  },
  {
    name: 'Ushuaia', days: 2, full: [1], places: [
      ['END', 'End of the World Train', 0.5, 2],
      ['TDF', 'Tierra del Fuego National Park', 1, 2],
      ['BEA', 'Beagle Channel cruise', 0.5, 2],
      ['MAR', 'Martial Glacier', 0.5, 2],
      ['PRI', 'Prison museum', 0.5, 2],
      ['PEN', 'Penguin colony at Martillo', 1, 2],
      ['LAG', 'Laguna Esmeralda', 1, 2],
      ['KCD', 'King crab dinner', 0.5, 2, 'pm'],
      ['USH', 'Ushuaia Airport', 0.5, 2, null, true],
      ['USP', 'Ushuaia port', 0.5, 2, null, true],
      ['MFM', 'Museo del Fin del Mundo', 0.5, 1],
      ['LES', 'Les Éclaireurs Lighthouse', 0.5, 1],
      ['LAP', 'Lapataia Bay', 0.5, 1],
    ],
  },
];

export const travel = [
  ['$ALC', 'Alaska Highway', 'ANS', 'TAN', 2],
  ['$BCC', 'Through British Columbia', 'ANS', 'TAN', 2],
  ['$CEN', 'Central American border crossings', 'TAN', 'ABR', 2],
  ['$DAR', 'Darién Gap by sailboat via San Blas', 'ABR', 'USP', 2],
  ['$RUT', 'Ruta 40 through Patagonia', 'ABR', 'USP', 2],
  ['$FLY', 'Flight via Houston', 'ANC', 'MEX', 2],
  ['$BOG', 'Flight via Bogotá and Buenos Aires', 'PTY', 'USH', 2],
  ['$SEA', 'Flight via Seattle', 'ANC', 'MEX', 1],
  ['$COP', 'Copa flight to Panama', 'MEX', 'PTY', 1],
  ['$SCL', 'Flight via Santiago and Punta Arenas', 'PTY', 'USH', 1],
];

// days count the travel days: Anchorage and Alaska 1-2, travel, Mexico City 4-6, travel, Panama City 8-10, travel, Ushuaia 12-13
export const weather = [
  ['~SNO', 'Alaska Highway snow', 3],   // a travel day
  ['~HUR', 'Hurricane in Central America', 7],   // Leg 2 to Leg 3
  ['~RAI', 'Darién rains', 9],   // Leg 3
  ['~WND', 'Fuegian gale', 12],   // Leg 4
];

export const icons = {
  ANM: '🏛️', COA: '🏝️', ALN: '📍', TUR: '📍', GLA: '⛴️', DEN: '🗺️', MAT: '🧊', KEN: '🗺️', ANC: '✈️', ANS: '🚉',
  ZOC: '📍', TEM: '📍', ANT: '🏛️', FRI: '🏛️', XOC: '📍', TEO: '🗺️', LUC: '📍', TAC: '📍', MEX: '✈️', TAN: '🚉',
  CAN: '📍', CAS: '📍', BIO: '📍', CIN: '📍', AHL: '📍', MET: '📍', SBL: '🏝️', GAM: '🗺️', PTY: '✈️', ABR: '🚉',
  END: '🚂', TDF: '🗺️', BEA: '⛴️', MAR: '🧊', PRI: '🏛️', PEN: '🐾', LAG: '💧', KCD: '🍽️', USH: '✈️', USP: '⚓',
  $ALC: '🚗', $BCC: '🚆', $CEN: '⛴️', $DAR: '⛴️', $RUT: '🚆', $FLY: '✈️', $BOG: '✈️', '~SNO': '🌨️', '~HUR': '🌀',
  '~RAI': '🌧️', '~WND': '🌬️',
  EAR: '🌋', FLA: '⛰️', LAK: '🛩️', POR: '🧊', CAT: '⛪', PNA: '🖼️', BEL: '🎭', COY: '🌮', GUA: '⛪', PVJ: '🏚️',
  CAU: '🚲', FIS: '🐟', GAT: '🐒', MFM: '🏛️', LES: '🗼', LAP: '🏞️', $SEA: '✈️', $COP: '✈️', $SCL: '✈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$ALC': 2, '$BCC': 2, '$BOG': 2, '$CEN': 2, '$COP': 1, '$DAR': 2, '$FLY': 2, '$RUT': 2, '$SCL': 1, '$SEA': 1,
  'MEX': 2, 'TAN': 2, 'ABR': 2, 'PTY': 2, 'ANC': 2, 'ANS': 2, 'USH': 2, 'USP': 2, 'ANT': 2, 'BEL': 1,
  'CAT': 1, 'COY': 1, 'FRI': 2, 'GUA': 1, 'LUC': 2, 'PNA': 1, 'TAC': 2, 'TEM': 2, 'TEO': 1, 'XOC': 1,
  'ZOC': 1, 'AHL': 1, 'ALN': 1, 'ANM': 1, 'BIO': 1, 'CAN': 1, 'CAS': 1, 'CAU': 1, 'CIN': 1, 'COA': 1,
  'DEN': 1, 'EAR': 1, 'FIS': 1, 'FLA': 1, 'GAM': 1, 'GAT': 1, 'GLA': 1, 'KEN': 1, 'LAK': 1, 'MAT': 1,
  'MET': 1, 'POR': 1, 'PVJ': 1, 'SBL': 1, 'TUR': 1, 'BEA': 1, 'END': 1, 'KCD': 1, 'LAG': 1, 'LAP': 1,
  'LES': 1, 'MAR': 1, 'MFM': 1, 'PEN': 1, 'PRI': 1, 'TDF': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
