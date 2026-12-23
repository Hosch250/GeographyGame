// Pacific Hop journey deck (Grand Tour plan, design/deck-tiles/pacifichop.md). Needs wins on Sydney, Fiji, Samoa and Honolulu.
// Sydney → Fiji → Samoa → Honolulu. 21 slots over 14 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'PacificHopDeck',
  title: 'Pacific Hop',
  kind: 'journey',
  countries: ['AUS', 'FJI', 'WSM', 'USA'],
  tileSet: 'PacificHop',
  region: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.70); a game averages 38 rounds and 24.3 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const legs = [
  {
    name: 'Sydney', days: 2, full: [0], places: [
      ['OPE', 'Opera House', 0.5, 2],
      ['HAR', 'Harbour Bridge climb', 0.5, 2],
      ['ROC', 'The Rocks', 0.5, 2],
      ['BON', 'Bondi Beach', 0.5, 2],
      ['MAN', 'Manly ferry', 0.5, 2],
      ['BLU', 'Blue Mountains', 1, 2],
      ['SYD', 'Sydney Airport', 0.5, 2, null, true],
      ['CIR', 'Circular Quay cruise terminal', 0.5, 2, null, true],
      ['RBG', 'Royal Botanic Garden', 0.5, 1],
      ['TAR', 'Taronga Zoo', 0.5, 1],
      ['DAR', 'Darling Harbour', 0.5, 1],
    ],
  },
  {
    name: 'Fiji', days: 3, full: [1], places: [
      ['DEN', 'Denarau', 0.5, 2],
      ['KAV', 'Kava ceremony', 0.5, 2],
      ['LOV', 'Lovo feast', 0.5, 2, 'pm'],
      ['MAM', 'Mamanuca island day', 1, 2],
      ['CLO', 'Cloud 9 floating bar', 0.5, 2],
      ['YAS', 'Yasawa Islands', 1, 2],
      ['BEQ', 'Beqa shark dive', 1, 2],
      ['SAB', 'Sabeto mud pools', 0.5, 2],
      ['SIG', 'Sigatoka dunes', 0.5, 2],
      ['NAN', 'Nadi Airport', 0.5, 2, null, true],
      ['SUV', 'Suva wharf', 0.5, 2, null, true],
      ['NAD', 'Nadi market', 0.5, 1],
      ['GAR', 'Garden of the Sleeping Giant', 0.5, 1],
      ['FMU', 'Fiji Museum', 0.5, 1],
      ['FIR', 'Firewalkers of Beqa', 0.5, 1, 'pm'],
      ['SRI', 'Sri Siva Subramaniya Temple', 0.5, 1],
    ],
  },
  {
    name: 'Samoa', days: 3, full: [1], places: [
      ['TOS', 'To Sua Ocean Trench', 1, 2],
      ['LAL', 'Lalomanu Beach fale', 1, 2],
      ['FIA', 'Fiafia night', 0.5, 2, 'pm'],
      ['UMU', 'Umu Sunday feast', 0.5, 2],
      ['PIP', 'Piula Cave Pool', 0.5, 2],
      ['STE', 'Robert Louis Stevenson Museum', 0.5, 2],
      ['SAV', 'Savai\'i', 1, 2],
      ['ALO', 'Alofaaga Blowholes', 0.5, 2],
      ['PAP', 'Papase\'ea Sliding Rocks', 0.5, 2],
      ['APW', 'Faleolo Airport', 0.5, 2, null, true],
      ['API', 'Apia harbour', 0.5, 2, null, true],
      ['MAR', 'Maketi Fou market', 0.5, 1],
      ['PDM', 'Palolo Deep Marine Reserve', 0.5, 1],
      ['VAE', 'Mount Vaea tomb', 0.5, 1, 'am'],
      ['CUL', 'Samoa Cultural Village', 0.5, 1],
    ],
  },
  {
    name: 'Honolulu and Oahu', days: 3, full: [1], places: [
      ['WAI', 'Waikiki Beach', 0.5, 2],
      ['SUR', 'Surf lesson', 0.5, 2, 'am'],
      ['DIA', 'Diamond Head', 0.5, 2, 'am'],
      ['PEA', 'Pearl Harbor', 0.5, 2],
      ['HAN', 'Hanauma Bay', 0.5, 2],
      ['NOR', 'North Shore', 1, 2],
      ['LUA', 'Luau', 0.5, 2, 'pm'],
      ['POK', 'Poke and shave ice', 0.5, 2],
      ['IOL', 'Iolani Palace', 0.5, 2],
      ['KUA', 'Kualoa Ranch', 1, 2],
      ['HNL', 'Honolulu Airport', 0.5, 2, null, true],
      ['ALT', 'Aloha Tower', 0.5, 2, null, true],
      ['BIS', 'Bishop Museum', 0.5, 1],
      ['PAL', 'Nuʻuanu Pali Lookout', 0.5, 1],
      ['KAI', 'Kailua kayak to the Mokes', 0.5, 1],
      ['HLW', 'Haleʻiwa town', 0.5, 1],
    ],
  },
];

export const travel = [
  ['$FJI', 'Fiji Airways flight', 'SYD', 'NAN', 2],
  ['$CRU', 'South Pacific cruise', 'CIR', 'SUV', 2],
  ['$TON', 'Tonga stopover', 'SUV', 'API', 2],
  ['$SAL', 'Flight via Tonga', 'NAN', 'APW', 2],
  ['$DAT', 'Crossing the date line', 'APW', 'HNL', 2],
  ['$AMS', 'American Samoa stopover', 'API', 'ALT', 2],
  ['$FRE', 'Freighter passage', 'API', 'ALT', 2],
  ['$QAN', 'Qantas flight to Nadi', 'SYD', 'NAN', 1],
  ['$FJS', 'Fiji Airways flight to Samoa', 'NAN', 'APW', 1],
  ['$PPG', 'Flight via Pago Pago', 'APW', 'HNL', 1],
];

// days count the travel days: Sydney 1-2, travel, Fiji 4-6, travel, Samoa 8-10, travel, Honolulu and Oahu 12-14
export const weather = [
  ['~CYC', 'Cyclone', 5],   // Leg 2 or 3
  ['~SWE', 'Ocean swell: boats cancelled', 3],   // a sea crossing
  ['~RAI', 'Tropical downpour', 4],   // any leg
  ['~VOG', 'Vog from the Big Island', 13],   // Leg 4
];

export const icons = {
  OPE: '🎭', HAR: '⛴️', ROC: '📍', BON: '🏝️', MAN: '⛴️', BLU: '🏔️', SYD: '✈️', CIR: '⚓', DEN: '📍', KAV: '📍',
  LOV: '📍', MAM: '🏝️', CLO: '🍷', YAS: '🏝️', BEQ: '🗺️', SAB: '📍', SIG: '🏜️', NAN: '✈️', SUV: '⚓', TOS: '🗺️',
  LAL: '🏝️', FIA: '📍', UMU: '📍', PIP: '📍', STE: '🏛️', SAV: '🗺️', ALO: '📍', PAP: '📍', APW: '✈️', API: '⚓',
  WAI: '🏝️', SUR: '📍', DIA: '📍', PEA: '⛴️', HAN: '🏝️', NOR: '🗺️', LUA: '📍', POK: '🧊', IOL: '🏰', KUA: '🗺️',
  HNL: '✈️', ALT: '⚓', $FJI: '✈️', $CRU: '⛴️', $TON: '🚆', $SAL: '✈️', $DAT: '⛴️', $AMS: '🚆', $FRE: '🚆',
  '~CYC': '🌀', '~SWE': '🌊', '~RAI': '🌧️', '~VOG': '🌫️',
  RBG: '🌿', TAR: '🦒', DAR: '🎆', NAD: '🥥', GAR: '🌺', FMU: '🛶', FIR: '🔥', SRI: '🛕', MAR: '🧺', PDM: '🐠',
  VAE: '🪦', CUL: '🛖', BIS: '🏛️', PAL: '🌬️', KAI: '🛶', HLW: '🏄', $QAN: '✈️', $FJS: '✈️', $PPG: '✈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$AMS': 2, '$CRU': 2, '$DAT': 2, '$FJI': 2, '$FJS': 2, '$FRE': 2, '$PPG': 2, '$QAN': 2, '$SAL': 2, '$TON': 2,
  'NAN': 2, 'APW': 2, 'ALT': 2, 'API': 2, 'HNL': 2, 'SUV': 2, 'SYD': 2, 'CIR': 2, 'BEQ': 2, 'BIS': 1,
  'CLO': 2, 'DEN': 2, 'DIA': 2, 'FIR': 1, 'FMU': 1, 'GAR': 1, 'HAN': 1, 'HLW': 1, 'IOL': 1, 'KAI': 1,
  'KAV': 1, 'KUA': 1, 'LOV': 1, 'LUA': 1, 'MAM': 1, 'NAD': 1, 'NOR': 1, 'PAL': 1, 'PEA': 1, 'POK': 1,
  'SAB': 1, 'SIG': 1, 'SRI': 1, 'SUR': 1, 'WAI': 1, 'YAS': 1, 'ALO': 1, 'CUL': 1, 'FIA': 1, 'LAL': 1,
  'MAR': 1, 'PAP': 1, 'PDM': 1, 'PIP': 1, 'SAV': 1, 'STE': 1, 'TOS': 1, 'UMU': 1, 'VAE': 1, 'BLU': 1,
  'BON': 1, 'DAR': 1, 'HAR': 1, 'MAN': 1, 'OPE': 1, 'RBG': 1, 'ROC': 1, 'TAR': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
