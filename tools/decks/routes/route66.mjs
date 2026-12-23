// Route 66 journey deck (Grand Tour plan, design/deck-tiles/route66.md). Needs wins on Chicago and Los Angeles.
// Chicago to Santa Monica on the Mother Road, through eight states. 18 slots over 12 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'Route66Deck',
  title: 'Route 66',
  kind: 'journey',
  countries: ['USA'],
  tileSet: 'Route66',
  region: 0,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.71); a game averages 40 rounds and 27.1 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const legs = [
  {
    name: 'Chicago and Illinois', days: 2, full: [0], places: [
      ['BEG', 'Begin Route 66 sign', 0.5, 2],
      ['LOU', 'Lou Mitchell\'s breakfast', 0.5, 2, 'am'],
      ['ART', 'Art Institute', 0.5, 2],
      ['BEA', 'The Bean', 0.5, 2],
      ['GEM', 'Gemini Giant, Wilmington', 0.5, 2],
      ['PON', 'Pontiac Route 66 museum', 0.5, 2],
      ['SPR', 'Springfield and Lincoln\'s Home', 1, 2],
      ['COZ', 'Cozy Dog Drive In', 0.5, 2],
      ['ORD', 'O\'Hare Airport', 0.5, 2, null, true],
      ['UNI', 'Union Station', 0.5, 2, null, true],
      ['MIL', 'Millennium Park', 0.5, 1],
      ['SKY', 'Skydeck at Willis Tower', 0.5, 1],
      ['IND', 'Indiana Dunes', 1, 1],
    ],
  },
  {
    name: 'Missouri, Kansas and Oklahoma', days: 2, full: [], places: [
      ['CHA', 'Chain of Rocks Bridge', 0.5, 2],
      ['ARC', 'Gateway Arch', 0.5, 2],
      ['TED', 'Ted Drewes frozen custard', 0.5, 2, 'pm'],
      ['MER', 'Meramec Caverns', 0.5, 2],
      ['GAL', 'Galena, Kansas', 0.5, 2],
      ['BLU', 'Blue Whale of Catoosa', 0.5, 2],
      ['TUL', 'Tulsa Art Deco', 0.5, 2],
      ['POP', 'Pops soda ranch', 0.5, 2],
      ['OKC', 'Oklahoma City memorial', 0.5, 2],
      ['CLI', 'Clinton Route 66 museum', 0.5, 2],
      ['STL', 'St. Louis Lambert Airport', 0.5, 2, null, true],
      ['KCU', 'Kansas City Union Station', 0.5, 1, null, true],
    ],
  },
  {
    name: 'Texas and New Mexico', days: 3, full: [1], places: [
      ['CAD', 'Cadillac Ranch', 0.5, 2],
      ['BIG', 'Big Texan steak challenge', 0.5, 2, 'pm'],
      ['MID', 'Midpoint Café, Adrian', 0.5, 2],
      ['TUC', 'Tucumcari motel neon', 0.5, 2, 'pm'],
      ['BLH', 'Blue Hole, Santa Rosa', 0.5, 2],
      ['SFE', 'Santa Fe loop', 1, 2],
      ['ABQ', 'Albuquerque Old Town', 0.5, 2],
      ['GRE', 'Green chile cheeseburger', 0.5, 2],
      ['ABA', 'Albuquerque Sunport', 0.5, 2, null, true],
      ['TRM', 'Sandia Peak Tramway', 0.5, 1],
      ['IPC', 'Indian Pueblo Cultural Center', 0.5, 1],
      ['LOR', 'Loretto Chapel', 0.5, 1],
      ['PLZ', 'Santa Fe Plaza', 0.5, 1],
      ['ALV', 'Albuquerque Amtrak station', 0.5, 1, null, true],
      ['ACM', 'Acoma Sky City', 1, 1],
      ['KKT', 'Kasha-Katuwe Tent Rocks', 1, 1],
    ],
  },
  {
    name: 'Arizona and California', days: 2, full: [1], places: [
      ['PET', 'Petrified Forest and Painted Desert', 1, 2],
      ['WIG', 'Wigwam Motel, Holbrook', 0.5, 2, 'pm'],
      ['STA', 'Standin\' on the Corner, Winslow', 0.5, 2],
      ['MET', 'Meteor Crater', 0.5, 2],
      ['GCA', 'Grand Canyon detour', 1, 2],
      ['SEL', 'Seligman', 0.5, 2],
      ['OAT', 'Oatman burros', 0.5, 2],
      ['ROY', 'Roy\'s Motel and Café, Amboy', 0.5, 2],
      ['BAG', 'Bagdad Café', 0.5, 2],
      ['SAN', 'Santa Monica Pier, end of the trail', 0.5, 2, 'pm'],
      ['LAX', 'Los Angeles Airport', 0.5, 2, null, true],
      ['HWF', 'Hollywood Walk of Fame', 0.5, 1],
      ['GOB', 'Griffith Observatory', 0.5, 1, 'pm'],
      ['OLV', 'Olvera Street', 0.5, 1],
      ['VEN', 'Venice Beach', 0.5, 1],
      ['LAU', 'Los Angeles Union Station', 0.5, 1, null, true],
    ],
  },
];

export const travel = [
  ['$DRV', 'Long drive across the plains', 'UNI', 'STL', 2],
  ['$MOJ', 'Across the Mojave', 'ABA', 'LAX', 2],
  ['$OZA', 'Through the Ozarks', 'STL', 'ABA', 2],
  ['$SWC', 'Southwest Chief train', 'ABA', 'LAX', 2],
  ['$CON', 'Convertible rental', 'ORD', 'STL', 2],
  ['$MOT', 'Harley-Davidson rental', 'STL', 'ABA', 2],
  ['$CKC', 'Southwest Chief to Kansas City', 'UNI', 'KCU', 1],
  ['$KCA', 'Southwest Chief across the plains', 'KCU', 'ALV', 1],
  ['$ALA', 'Southwest Chief to Los Angeles', 'ALV', 'LAU', 1],
  ['$FSL', 'Flight to St. Louis', 'ORD', 'STL', 1],
  ['$FAB', 'Southwest flight to Albuquerque', 'STL', 'ABA', 1],
  ['$FLA', 'Flight to Los Angeles', 'ABA', 'LAX', 1],
];

// days count the travel days: Chicago and Illinois 1-2, travel, Missouri, Kansas and Oklahoma 4-5, travel, Texas and New Mexico 7-9, travel, Arizona and California 11-12
export const weather = [
  ['~TOR', 'Tornado warning', 4],   // Leg 2
  ['~HEA', 'Mojave heat', 11],   // Leg 4
  ['~DUS', 'Panhandle dust storm', 8],   // Leg 3
  ['~SNO', 'Flagstaff snow', 11],   // Leg 4
];

export const icons = {
  BEG: '📍', LOU: '📍', ART: '📍', BEA: '📍', GEM: '📍', PON: '🏛️', SPR: '🗺️', COZ: '🚗', ORD: '✈️', UNI: '🚉',
  CHA: '🌉', ARC: '📍', TED: '📍', MER: '📍', GAL: '📍', BLU: '🐾', TUL: '📍', POP: '📍', OKC: '🗿', CLI: '🏛️',
  STL: '✈️', CAD: '📍', BIG: '🍽️', MID: '☕', TUC: '🚗', BLH: '📍', SFE: '🗺️', ABQ: '🏘️', GRE: '📍', ABA: '✈️',
  PET: '🏜️', WIG: '🚗', STA: '📍', MET: '🌋', GCA: '🏞️', SEL: '📍', OAT: '📍', ROY: '🚗', BAG: '☕', SAN: '🍽️',
  LAX: '✈️', $DRV: '🚗', $MOJ: '🚆', $OZA: '🚆', $SWC: '🚂', $CON: '🚆', $MOT: '🚆', '~TOR': '🌪️', '~HEA': '🥵',
  '~DUS': '🌫️', '~SNO': '🌨️',
  MIL: '🌳', SKY: '🏙️', KCU: '🚉', TRM: '🚡', IPC: '🪶', LOR: '🌀', PLZ: '🏜️', ALV: '🚉', HWF: '⭐', GOB: '🔭',
  OLV: '🌮', VEN: '🛹', LAU: '🚉', $CKC: '🚆', $KCA: '🚆', $ALA: '🚆',
  $FSL: '✈️', $FAB: '✈️', $FLA: '✈️',
  IND: '🏖️', ACM: '🏔️', KKT: '⛺',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$ALA': 2, '$CKC': 2, '$CON': 2, '$DRV': 2, '$FAB': 2, '$FLA': 2, '$FSL': 2, '$KCA': 2, '$MOJ': 2, '$MOT': 2,
  '$OZA': 2, '$SWC': 2, 'ABA': 2, 'LAX': 2, 'ALV': 2, 'STL': 2, 'LAU': 2, 'ORD': 2, 'UNI': 2, 'KCU': 2,
  'ABQ': 2, 'ACM': 1, 'BAG': 2, 'BIG': 2, 'BLH': 1, 'CAD': 1, 'GCA': 1, 'GOB': 1, 'GRE': 1, 'HWF': 1,
  'IPC': 1, 'KKT': 1, 'LOR': 1, 'MET': 1, 'MID': 1, 'OAT': 1, 'OLV': 1, 'PET': 1, 'PLZ': 1, 'ROY': 1,
  'SAN': 1, 'SEL': 1, 'SFE': 1, 'STA': 1, 'TRM': 1, 'TUC': 1, 'VEN': 1, 'WIG': 1, 'ART': 1, 'BEA': 1,
  'BEG': 1, 'COZ': 1, 'GEM': 1, 'IND': 1, 'LOU': 1, 'MIL': 1, 'PON': 1, 'SKY': 1, 'SPR': 1, 'ARC': 1,
  'BLU': 1, 'CHA': 1, 'CLI': 1, 'GAL': 1, 'MER': 1, 'OKC': 1, 'POP': 1, 'TED': 1, 'TUL': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
