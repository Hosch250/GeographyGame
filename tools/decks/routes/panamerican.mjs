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
  summary: 'not balanced yet',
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
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
