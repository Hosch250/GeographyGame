// Cape to Cairo journey deck (Grand Tour plan, design/deck-tiles/capetocairo.md). Needs wins on Cape Town, Victoria Falls, Nairobi and Cairo.
// Cape Town → Victoria Falls → Nairobi → Cairo. 21 slots over 14 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'CapeToCairoDeck',
  title: 'Cape to Cairo',
  kind: 'journey',
  countries: ['ZAF', 'ZWE', 'ZMB', 'KEN', 'EGY'],
  tileSet: 'CapeToCairo',
  region: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74); a game averages 40 rounds and 26.2 tiles put back (1,000 games, seed 11, 4 players)',
};

export const legs = [
  {
    name: 'Cape Town', days: 3, full: [1], places: [
      ['TAB', 'Table Mountain', 0.5, 2],
      ['ROB', 'Robben Island', 0.5, 2],
      ['BOU', 'Boulders Beach penguins', 0.5, 2],
      ['CAP', 'Cape Point', 1, 2],
      ['KIR', 'Kirstenbosch', 0.5, 2],
      ['BOK', 'Bo-Kaap', 0.5, 2],
      ['WAT', 'V&A Waterfront', 0.5, 2, 'pm'],
      ['WIN', 'Winelands', 1, 2],
      ['CPT', 'Cape Town Airport', 0.5, 2, null, true],
      ['CTS', 'Cape Town Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Victoria Falls', days: 3, full: [1], places: [
      ['FAL', 'Victoria Falls rainforest walk', 0.5, 2],
      ['DEV', 'Devil\'s Pool', 0.5, 2],
      ['BRI', 'Victoria Falls Bridge bungee', 0.5, 2],
      ['HEL', 'Flight of Angels', 0.5, 2],
      ['RAF', 'Zambezi rafting', 1, 2],
      ['SUN', 'Zambezi sunset cruise', 0.5, 2, 'pm'],
      ['CHO', 'Chobe day trip', 1, 2],
      ['LIV', 'Livingstone town', 0.5, 2],
      ['VFA', 'Victoria Falls Airport', 0.5, 2, null, true],
      ['VFS', 'Victoria Falls Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Nairobi and the Mara', days: 3, full: [1], places: [
      ['GIR', 'Giraffe Centre', 0.5, 2],
      ['ELE', 'Elephant orphanage', 0.5, 2, 'am'],
      ['KAR', 'Karen Blixen Museum', 0.5, 2],
      ['NNP', 'Nairobi National Park', 0.5, 2],
      ['CAR', 'Carnivore restaurant', 0.5, 2, 'pm'],
      ['MAR', 'Maasai Mara', 1, 2],
      ['MIG', 'Great Migration crossing', 1, 2],
      ['BAL', 'Balloon over the Mara', 0.5, 2, 'am'],
      ['NAI', 'Lake Naivasha', 1, 2],
      ['NBO', 'Jomo Kenyatta Airport', 0.5, 2, null, true],
      ['NRS', 'Nairobi Terminus', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Cairo', days: 2, full: [1], places: [
      ['GIZ', 'Pyramids of Giza', 0.5, 2],
      ['SPH', 'Sphinx', 0.5, 2],
      ['GEM', 'Grand Egyptian Museum', 0.5, 2],
      ['KHA', 'Khan el-Khalili', 0.5, 2, 'pm'],
      ['CIT', 'Citadel and Muhammad Ali Mosque', 0.5, 2],
      ['ISL', 'Islamic Cairo', 0.5, 2],
      ['SAQ', 'Saqqara', 1, 2],
      ['FEL', 'Nile felucca', 0.5, 2, 'pm'],
      ['CAI', 'Cairo Airport', 0.5, 2, null, true],
      ['RAM', 'Ramses Station', 0.5, 2, null, true],
    ],
  },
];

export const travel = [
  ['$ROV', 'Rovos Rail through the Karoo', 'CTS', 'VFS', 2],
  ['$TAZ', 'TAZARA railway to Dar es Salaam', 'VFS', 'NRS', 2],
  ['$LUS', 'Lusaka and the Great North Road', 'VFS', 'NRS', 2],
  ['$OVL', 'Overland truck through Ethiopia', 'NRS', 'RAM', 2],
  ['$NIL', 'Lake Nasser ferry and the train from Aswan', 'NRS', 'RAM', 2],
  ['$FLY', 'Flight via Addis Ababa', 'NBO', 'CAI', 2],
  ['$FJO', 'Flight via Johannesburg', 'CPT', 'VFA', 2],
];

// days count the travel days: Cape Town 1-3, travel, Victoria Falls 5-7, travel, Nairobi and the Mara 9-11, travel, Cairo 13-14
export const weather = [
  ['~RAI', 'Long rains', 10],   // Leg 3
  ['~DUS', 'Khamsin dust storm', 13],   // Leg 4
  ['~FLO', 'The Falls in flood: spray hides the view', 6],   // Leg 2
  ['~HEA', 'Sudanese heat', 4],   // a travel day
];

export const icons = {
  TAB: '🏔️', ROB: '🏝️', BOU: '🏝️', CAP: '🗺️', KIR: '📍', BOK: '📍', WAT: '📍', WIN: '🍷', CPT: '✈️', CTS: '🚉',
  FAL: '💦', DEV: '📍', BRI: '💦', HEL: '✈️', RAF: '🗺️', SUN: '⛴️', CHO: '🗺️', LIV: '🏘️', VFA: '✈️', VFS: '🚉',
  GIR: '📍', ELE: '🐾', KAR: '🏛️', NNP: '📍', CAR: '📍', MAR: '🗺️', MIG: '⛴️', BAL: '📍', NAI: '💧', NBO: '✈️',
  NRS: '🚉', GIZ: '🏛️', SPH: '🏛️', GEM: '🏛️', KHA: '📍', CIT: '🕌', ISL: '📍', SAQ: '🗺️', FEL: '📍', CAI: '✈️',
  RAM: '🚉', $ROV: '🚂', $TAZ: '🚂', $LUS: '🚗', $OVL: '🚆', $NIL: '🚂', $FLY: '✈️', $FJO: '✈️', '~RAI': '🌧️',
  '~DUS': '🌪️', '~FLO': '🌊', '~HEA': '🥵',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'NRS': 2, 'VFS': 2, 'NBO': 2, 'RAM': 2, 'BAL': 2, 'CAI': 2, 'CAR': 2, 'CPT': 2, 'CTS': 2, 'ELE': 2,
  'GIR': 2, 'KAR': 2, 'MAR': 2, 'MIG': 2, 'NAI': 2, 'NNP': 2, 'VFA': 2, 'BOK': 2, 'BOU': 2, 'BRI': 2,
  'CAP': 2, 'CHO': 2, 'CIT': 2, 'DEV': 2, 'FAL': 2, 'FEL': 2, 'GEM': 2, 'GIZ': 2, 'HEL': 2, 'ISL': 2,
  'KHA': 2, 'KIR': 2, 'LIV': 2, 'RAF': 2, 'ROB': 2, 'SAQ': 2, 'SPH': 2, 'SUN': 2, 'TAB': 2, 'WAT': 2,
  'WIN': 2, '$FJO': 2, '$FLY': 2, '$LUS': 1, '$NIL': 1, '$OVL': 1, '$ROV': 1, '$TAZ': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
