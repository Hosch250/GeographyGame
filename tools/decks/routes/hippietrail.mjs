// Hippie Trail journey deck. Needs wins on Istanbul, Iran, Delhi and Kathmandu.
// The 1960s-70s overland route east: Istanbul → Tehran and Isfahan → Amritsar and Delhi → Kathmandu. 19 slots over
// 13 days, the shape of the Spine of the Andes. Afghanistan and Pakistan are crossed on the travel day into India,
// overland by the Khyber Pass: the only way in, as on the real trail, so that gap is the deck's bottleneck.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'HippieTrailDeck',
  title: 'Hippie Trail',
  kind: 'journey',
  countries: ['TUR', 'IRN', 'IND', 'NPL'],
  tileSet: 'HippieTrail',
  region: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.79); a game averages 40 rounds and 26.6 tiles put back (0.1% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const legs = [
  {
    name: 'Istanbul', days: 2, full: [0], places: [
      ['PUD', 'The Pudding Shop', 0.5, 2],
      ['HAS', 'Hagia Sophia', 0.5, 2],
      ['BLM', 'Blue Mosque', 0.5, 2],
      ['TOP', 'Topkapı Palace', 0.5, 2],
      ['GBZ', 'Grand Bazaar', 0.5, 2],
      ['CIS', 'Basilica Cistern', 0.5, 2],
      ['HAM', 'Çemberlitaş Hammam', 0.5, 2],
      ['BOS', 'Bosphorus ferry to Anadolu Kavağı', 1, 2],
      ['PRI', 'Princes\' Islands', 1, 2],
      ['BUR', 'Bursa day trip', 1, 2],
      ['HAY', 'Haydarpaşa Station', 0.5, 2, null, true],
      ['OTO', 'Topkapı bus station', 0.5, 2, null, true],
      ['SUL', 'Süleymaniye Mosque', 0.5, 1],
      ['SPB', 'Spice Bazaar', 0.5, 1],
      ['GAL', 'Galata Tower', 0.5, 1],
      ['YES', 'Yeşilköy Airport', 0.5, 1, null, true],
    ],
  },
  {
    name: 'Tehran and Isfahan', days: 3, full: [1], places: [
      ['GOL', 'Golestan Palace', 0.5, 2],
      ['BAZ', 'Tehran Grand Bazaar', 0.5, 2],
      ['JEW', 'National Jewels Museum', 0.5, 2, 'am'],
      ['DAR', 'Darband teahouses', 0.5, 2, 'pm'],
      ['NAQ', 'Naqsh-e Jahan Square', 0.5, 2],
      ['SHL', 'Sheikh Lotfollah Mosque', 0.5, 2],
      ['SIO', 'Si-o-se-pol by night', 0.5, 2, 'pm'],
      ['VNK', 'Vank Cathedral', 0.5, 2],
      ['KSH', 'Kashan gardens and houses', 1, 2],
      ['ABY', 'Abyaneh village', 1, 2],
      ['THR', 'Tehran railway station', 0.5, 2, null, true],
      ['NAM', 'National Museum of Iran', 0.5, 1],
      ['CHE', 'Chehel Sotoun', 0.5, 1],
      ['KHJ', 'Khaju Bridge', 0.5, 1, 'pm'],
      ['MHD', 'Mehrabad Airport', 0.5, 1, null, true],
    ],
  },
  {
    name: 'Amritsar and Delhi', days: 3, full: [1], places: [
      ['GTM', 'Golden Temple and its langar', 0.5, 2],
      ['WAG', 'Wagah border ceremony', 0.5, 2, 'pm'],
      ['JAL', 'Jallianwala Bagh', 0.5, 2],
      ['PHG', 'Paharganj', 0.5, 2],
      ['CHC', 'Chandni Chowk', 0.5, 2],
      ['RED', 'Red Fort', 0.5, 2],
      ['JAM', 'Jama Masjid', 0.5, 2],
      ['HUM', 'Humayun\'s Tomb', 0.5, 2],
      ['TAJ', 'Taj Mahal day trip', 1, 2],
      ['RSH', 'Rishikesh and the Beatles ashram', 1, 2],
      ['ASR', 'Amritsar Junction', 0.5, 2, null, true],
      ['NDL', 'New Delhi Station', 0.5, 2, null, true],
      ['DEL', 'Palam Airport', 0.5, 2, null, true],
      ['CON', 'Connaught Place', 0.5, 1],
      ['QUT', 'Qutub Minar', 0.5, 1],
      ['JAN', 'Jantar Mantar', 0.5, 1],
    ],
  },
  {
    name: 'Kathmandu', days: 2, full: [1], places: [
      ['FRK', 'Freak Street', 0.5, 2],
      ['DUR', 'Durbar Square', 0.5, 2],
      ['SWY', 'Swayambhunath', 0.5, 2],
      ['BOD', 'Boudhanath', 0.5, 2],
      ['PAS', 'Pashupatinath', 0.5, 2],
      ['BHK', 'Bhaktapur', 1, 2],
      ['NAG', 'Himalayan sunrise at Nagarkot', 1, 2],
      ['POK', 'Pokhara and Phewa Lake', 1, 2],
      ['KTM', 'Tribhuvan Airport', 0.5, 2, null, true],
      ['RAT', 'Ratna Park bus park', 0.5, 2, null, true],
      ['PAT', 'Patan Durbar Square', 0.5, 1],
      ['THA', 'Thamel', 0.5, 1, 'pm'],
      ['KUM', 'Kumari Ghar, the living goddess', 0.5, 1],
    ],
  },
];

export const travel = [
  ['$MAG', 'Magic bus via Erzurum and Tabriz', 'OTO', 'THR', 2],
  ['$VAN', 'Train and the Lake Van ferry', 'HAY', 'THR', 2],
  ['$KHY', 'Herat, Kabul and the Khyber Pass', 'THR', 'ASR', 2],
  ['$SUN', 'Bus over the Sunauli border', 'NDL', 'RAT', 2],
  ['$FKT', 'Flight to Kathmandu', 'DEL', 'KTM', 2],
  ['$YTH', 'Flight to Tehran', 'YES', 'MHD', 1],
  ['$IRA', 'Iran Air flight to Delhi', 'MHD', 'DEL', 1],
];

// days count the travel days: Istanbul 1-2, travel 3, Tehran and Isfahan 4-6, travel 7, Amritsar and Delhi 8-10,
// travel 11, Kathmandu 12-13
export const weather = [
  ['~SNO', 'Snow on the Tabriz road', 3],
  ['~HEA', 'Desert heat', 5],
  ['~DBY', 'Delhi belly', 9],
  ['~MON', 'Monsoon washout', 12],
];

export const icons = {
  PUD: '🍮', HAS: '🕌', BLM: '🕌', TOP: '🏰', GBZ: '🛍️', CIS: '🏛️', HAM: '♨️', BOS: '⛴️', PRI: '🏝️', BUR: '🚌', HAY: '🚉',
  OTO: '🚌',
  GOL: '🏰', BAZ: '🛍️', JEW: '💎', DAR: '🫖', NAQ: '🕌', SHL: '🕌', SIO: '🌉', VNK: '⛪', KSH: '🌹', ABY: '🏘️', THR: '🚉',
  GTM: '🛕', WAG: '🎺', JAL: '🕯️', JAM: '🕌', PHG: '🎒', CHC: '🛺', RED: '🏯', HUM: '🕌', TAJ: '🕌', RSH: '🧘', ASR: '🚉', NDL: '🚉',
  DEL: '✈️',
  FRK: '☮️', DUR: '🛕', SWY: '🐒', BOD: '☸️', PAS: '🛕', BHK: '🏯', NAG: '🏔️', POK: '🛶', KTM: '✈️', RAT: '🚌',
  $MAG: '🚌', $VAN: '⛴️', $KHY: '⛰️', $SUN: '🚌', $FKT: '✈️',
  '~SNO': '🌨️', '~HEA': '🥵', '~DBY': '🤢', '~MON': '🌧️',
  SUL: '🕌', SPB: '🌶️', GAL: '🗼', YES: '✈️', NAM: '🏺', CHE: '🏛️', KHJ: '🌉', MHD: '✈️', CON: '🛍️', QUT: '🗼',
  JAN: '☀️', PAT: '🛕', THA: '🧭', KUM: '👧', $YTH: '✈️', $IRA: '✈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$FKT': 2, '$IRA': 2, '$KHY': 2, '$MAG': 2, '$SUN': 2, '$VAN': 2, '$YTH': 2, 'DEL': 2, 'THR': 2, 'ASR': 2,
  'HAY': 2, 'MHD': 1, 'NDL': 2, 'OTO': 2, 'YES': 1, 'KTM': 2, 'RAT': 2, 'BLM': 2, 'BOS': 2, 'BUR': 2,
  'CHC': 2, 'CIS': 2, 'CON': 1, 'GAL': 1, 'GBZ': 2, 'GTM': 2, 'HAM': 1, 'HAS': 1, 'HUM': 1, 'JAL': 1,
  'JAM': 1, 'JAN': 1, 'PHG': 1, 'PRI': 1, 'PUD': 1, 'QUT': 1, 'RED': 1, 'RSH': 1, 'SPB': 1, 'SUL': 1,
  'TAJ': 1, 'TOP': 1, 'WAG': 1, 'ABY': 1, 'BAZ': 1, 'CHE': 1, 'DAR': 1, 'GOL': 1, 'JEW': 1, 'KHJ': 1,
  'KSH': 1, 'NAM': 1, 'NAQ': 1, 'SHL': 1, 'SIO': 1, 'VNK': 1, 'BHK': 1, 'BOD': 1, 'DUR': 1, 'FRK': 1,
  'KUM': 1, 'NAG': 1, 'PAS': 1, 'PAT': 1, 'POK': 1, 'SWY': 1, 'THA': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
