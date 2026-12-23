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
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.77); a game averages 38 rounds and 22.7 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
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
      ['CAS', 'Castle of Good Hope', 0.5, 1],
      ['CAM', 'Camps Bay', 0.5, 1],
      ['CHP', 'Chapman\'s Peak Drive', 0.5, 1],
      ['ZMO', 'Zeitz MOCAA', 0.5, 1],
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
      ['ZAM', 'Knife-Edge Bridge, Zambian side', 0.5, 1],
      ['CAN', 'Upper Zambezi canoeing', 0.5, 1],
      ['RHI', 'Walking with rhinos', 0.5, 1],
      ['BOM', 'Boma dinner and drum show', 0.5, 1, 'pm'],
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
      ['MAS', 'Maasai Market', 0.5, 1],
      ['NMU', 'Nairobi National Museum', 0.5, 1],
      ['NGH', 'Ngong Hills hike', 0.5, 1],
      ['KAZ', 'Kazuri Beads workshop', 0.5, 1],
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
      ['EGM', 'Egyptian Museum (Tahrir)', 0.5, 1],
      ['AZH', 'Al-Azhar Mosque', 0.5, 1],
      ['COP', 'Coptic Cairo', 0.5, 1],
      ['NMC', 'Royal mummies at the NMEC', 0.5, 1],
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
  ['$KQV', 'Flight from Victoria Falls to Nairobi', 'VFA', 'NBO', 1],
  ['$EGY', 'EgyptAir flight to Cairo', 'NBO', 'CAI', 1],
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
  CAS: '🏰', CAM: '🏖️', CHP: '🚗', ZMO: '🖼️', ZAM: '🌉', CAN: '🛶', RHI: '🦏', BOM: '🥁', MAS: '🛍️', NMU: '🦴',
  NGH: '⛰️', KAZ: '📿', EGM: '🏺', AZH: '🕌', COP: '⛪', NMC: '🧟', $KQV: '✈️', $EGY: '✈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$EGY': 2, '$FJO': 2, '$FLY': 2, '$KQV': 2, '$LUS': 2, '$NIL': 2, '$OVL': 1, '$ROV': 1, '$TAZ': 1, 'NRS': 2,
  'NBO': 2, 'VFS': 2, 'CAI': 2, 'RAM': 2, 'VFA': 2, 'CPT': 2, 'CTS': 2, 'BAL': 2, 'CAR': 2, 'ELE': 2,
  'GIR': 2, 'KAR': 2, 'KAZ': 1, 'MAR': 2, 'MAS': 1, 'MIG': 2, 'NAI': 2, 'NGH': 1, 'NMU': 1, 'NNP': 1,
  'AZH': 1, 'BOK': 1, 'BOM': 1, 'BOU': 1, 'BRI': 1, 'CAM': 1, 'CAN': 1, 'CAP': 1, 'CAS': 1, 'CHO': 1,
  'CHP': 1, 'CIT': 1, 'COP': 1, 'DEV': 1, 'EGM': 1, 'FAL': 1, 'FEL': 1, 'GEM': 1, 'GIZ': 1, 'HEL': 1,
  'ISL': 1, 'KHA': 1, 'KIR': 1, 'LIV': 1, 'NMC': 1, 'RAF': 1, 'RHI': 1, 'ROB': 1, 'SAQ': 1, 'SPH': 1,
  'SUN': 1, 'TAB': 1, 'WAT': 1, 'WIN': 1, 'ZAM': 1, 'ZMO': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
