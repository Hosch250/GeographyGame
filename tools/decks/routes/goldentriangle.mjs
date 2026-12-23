// Golden Triangle and the Ganges journey deck (Grand Tour plan, design/deck-tiles/goldentriangle.md). Needs wins on Delhi, Agra, Jaipur and Varanasi.
// Delhi → Agra → Jaipur → Varanasi. 21 slots over 13 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'GoldenTriangleDeck',
  title: 'Golden Triangle and the Ganges',
  kind: 'journey',
  countries: ['IND'],
  tileSet: 'GoldenTriangle',
  region: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.71); a game averages 44 rounds and 35.6 tiles put back (1,000 games, seed 11, 4 players)',
};

export const legs = [
  {
    name: 'Delhi', days: 2, full: [], places: [
      ['RED', 'Red Fort', 0.5, 2],
      ['JAM', 'Jama Masjid', 0.5, 2],
      ['CHA', 'Chandni Chowk rickshaw', 0.5, 2],
      ['PAR', 'Paranthe Wali Gali', 0.5, 2],
      ['HUM', 'Humayun\'s Tomb', 0.5, 2],
      ['QUT', 'Qutub Minar', 0.5, 2],
      ['IND', 'India Gate', 0.5, 2, 'pm'],
      ['LOT', 'Lotus Temple', 0.5, 2],
      ['AKS', 'Akshardham', 0.5, 2],
      ['GUR', 'Gurudwara Bangla Sahib langar', 0.5, 2],
      ['DEL', 'Indira Gandhi Airport', 0.5, 2, null, true],
      ['NDL', 'New Delhi Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Agra', days: 3, full: [1], places: [
      ['TAJ', 'Taj Mahal at sunrise', 0.5, 2, 'am'],
      ['AGF', 'Agra Fort', 0.5, 2],
      ['MEH', 'Mehtab Bagh sunset', 0.5, 2, 'pm'],
      ['BAB', 'Baby Taj', 0.5, 2],
      ['FAT', 'Fatehpur Sikri', 1, 2],
      ['MAR', 'Marble inlay workshop', 0.5, 2],
      ['PET', 'Agra petha', 0.5, 2],
      ['AGC', 'Agra Cantt Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Jaipur', days: 3, full: [1], places: [
      ['AMB', 'Amber Fort', 0.5, 2],
      ['HAW', 'Hawa Mahal', 0.5, 2],
      ['CIT', 'City Palace', 0.5, 2],
      ['JAN', 'Jantar Mantar', 0.5, 2],
      ['NAH', 'Nahargarh sunset', 0.5, 2, 'pm'],
      ['JAL', 'Jal Mahal', 0.5, 2],
      ['BAZ', 'Johari Bazaar', 0.5, 2],
      ['BLO', 'Block printing in Sanganer', 0.5, 2],
      ['CHO', 'Chokhi Dhani dinner', 0.5, 2, 'pm'],
      ['RAN', 'Ranthambore tigers', 1, 2],
      ['JAI', 'Jaipur Airport', 0.5, 2, null, true],
      ['JPS', 'Jaipur Junction', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Varanasi', days: 2, full: [], places: [
      ['GAN', 'Ganga Aarti at Dashashwamedh', 0.5, 2, 'pm'],
      ['BOA', 'Dawn boat on the Ganges', 0.5, 2, 'am'],
      ['MAN', 'Manikarnika Ghat', 0.5, 2],
      ['KAS', 'Kashi Vishwanath', 0.5, 2],
      ['ASS', 'Assi Ghat', 0.5, 2],
      ['LAS', 'Blue Lassi', 0.5, 2],
      ['SIL', 'Banarasi silk weavers', 0.5, 2],
      ['SAR', 'Sarnath', 0.5, 2],
      ['RAM', 'Ramnagar Fort', 0.5, 2],
      ['VNS', 'Varanasi Airport', 0.5, 2, null, true],
      ['BSB', 'Varanasi Junction', 0.5, 2, null, true],
    ],
  },
];

export const travel = [
  ['$GAT', 'Gatimaan Express', 'NDL', 'AGC', 2],
  ['$YAM', 'Yamuna Expressway', 'NDL', 'AGC', 2],
  ['$SHA', 'Shatabdi Express', 'AGC', 'JPS', 2],
  ['$ABH', 'Abhaneri stepwell stopover', 'AGC', 'JPS', 2],
  ['$SLP', 'Overnight sleeper to Varanasi', 'JPS', 'BSB', 2],
  ['$FLY', 'IndiGo flight', 'JAI', 'VNS', 2],
];

// days count the travel days: Delhi 1-2, travel, Agra 4-6, travel, Jaipur 8-10, travel, Varanasi 12-13
export const weather = [
  ['~FOG', 'Winter fog: trains delayed', 3],   // a travel day
  ['~MON', 'Monsoon downpour', 4],   // any leg
  ['~HEA', 'Pre-monsoon heat', 9],   // Leg 3
  ['~SMG', 'Delhi smog', 1],   // Leg 1
];

export const icons = {
  RED: '🏰', JAM: '📍', CHA: '📍', PAR: '📍', HUM: '🏛️', QUT: '📍', IND: '📍', LOT: '🛕', AKS: '📍', GUR: '📍',
  DEL: '✈️', NDL: '🚉', TAJ: '🌄', AGF: '🏰', MEH: '🌄', BAB: '📍', FAT: '🗺️', MAR: '📍', PET: '📍', AGC: '🚉',
  AMB: '🏰', HAW: '📍', CIT: '🏰', JAN: '📍', NAH: '🌄', JAL: '📍', BAZ: '🛍️', BLO: '📍', CHO: '🍽️', RAN: '🗺️',
  JAI: '✈️', JPS: '🚉', GAN: '📍', BOA: '⛴️', MAN: '📍', KAS: '📍', ASS: '📍', LAS: '📍', SIL: '📍', SAR: '📍',
  RAM: '🏰', VNS: '✈️', BSB: '🚉', $GAT: '🚂', $YAM: '🚂', $SHA: '🚂', $ABH: '🚆', $SLP: '🚂', $FLY: '✈️',
  '~FOG': '🌫️', '~MON': '🌧️', '~HEA': '🥵', '~SMG': '😷',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'JPS': 4, 'NDL': 3, 'JAI': 2, 'AGC': 2, 'AKS': 2, 'AMB': 2, 'BAZ': 2, 'BLO': 2, 'BSB': 2, 'CHA': 2,
  'CHO': 2, 'CIT': 2, 'DEL': 2, 'GUR': 2, 'HAW': 2, 'HUM': 2, 'IND': 2, 'JAL': 2, 'JAM': 2, 'JAN': 2,
  'LOT': 2, 'NAH': 2, 'PAR': 2, 'QUT': 2, 'RAN': 2, 'RED': 2, 'VNS': 2, 'ASS': 2, 'BOA': 2, 'GAN': 2,
  'KAS': 2, 'LAS': 2, 'MAN': 2, 'RAM': 2, 'SAR': 2, 'SIL': 2, 'AGF': 2, 'BAB': 2, 'FAT': 2, 'MAR': 2,
  'MEH': 2, 'PET': 2, 'TAJ': 2, '$ABH': 2, '$FLY': 2, '$GAT': 2, '$SHA': 2, '$SLP': 2, '$YAM': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
