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
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.61); a game averages 38 rounds and 30.0 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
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
      ['RAJ', 'Raj Ghat', 0.5, 1],
      ['CON', 'Connaught Place', 0.5, 1],
      ['LOD', 'Lodi Garden', 0.5, 1, 'am'],
      ['HKV', 'Hauz Khas Village', 0.5, 1, 'pm'],
      ['DIL', 'Dilli Haat', 0.5, 1],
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
      ['TJG', 'Taj gardens and the reflecting pool', 0.5, 1],
      ['DIA', 'Diwan-i-Am and Diwan-i-Khas', 0.5, 1],
      ['CHI', 'Chini ka Rauza', 0.5, 1],
      ['AKB', 'Akbar\'s Tomb', 0.5, 1],
      ['KIN', 'Kinari Bazaar', 0.5, 1],
      ['AFS', 'Agra Fort station', 0.5, 1, null, true],
      ['KEO', 'Keoladeo bird park, Bharatpur', 1, 1],
      ['MTH', 'Mathura, Krishna\'s birthplace', 1, 1],
      ['GWA', 'Gwalior Fort', 1, 1],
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
      ['SHE', 'Sheesh Mahal', 0.5, 1],
      ['PAN', 'Panna Meena ka Kund stepwell', 0.5, 1],
      ['ALB', 'Albert Hall Museum', 0.5, 1],
      ['GAL', 'Galtaji monkey temple', 0.5, 1],
      ['BIR', 'Birla Mandir', 0.5, 1],
      ['PUS', 'Pushkar', 1, 1],
      ['AJM', 'Ajmer Sharif Dargah', 1, 1],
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
      ['SAN', 'Sankat Mochan Hanuman Temple', 0.5, 1],
      ['DAR', 'Darbhanga Ghat', 0.5, 1],
      ['DUR', 'Durga Temple', 0.5, 1],
      ['MMG', 'Man Mandir Ghat observatory', 0.5, 1],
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
  ['$TAX', 'Airport taxi down the Yamuna Expressway', 'DEL', 'AGC', 1],
  ['$IJA', 'Intercity to Jaipur', 'AFS', 'JPS', 1],
  ['$DLV', 'Flight via Delhi', 'JAI', 'VNS', 1],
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
  RAJ: '🕯️', CON: '🛍️', LOD: '🌳', HKV: '🍸', DIL: '🧺', TJG: '🌳', DIA: '🏛️', CHI: '🔷', AKB: '🏛️', KIN: '🧵',
  SHE: '🪞', PAN: '🪜', ALB: '🏛️', GAL: '🐒', BIR: '🛕', SAN: '🛕', DAR: '🏰', DUR: '🛕', MMG: '🔭', $TAX: '🚕',
  AFS: '🚉', $IJA: '🚆',
  $DLV: '✈️',
  KEO: '🦢', MTH: '🛕', GWA: '🏰', PUS: '🐪', AJM: '🕌',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$ABH': 2, '$DLV': 2, '$FLY': 2, '$GAT': 2, '$IJA': 2, '$SHA': 2, '$SLP': 2, '$TAX': 2, '$YAM': 2, 'JPS': 2,
  'AGC': 2, 'JAI': 2, 'NDL': 2, 'AFS': 2, 'DEL': 1, 'VNS': 1, 'BSB': 1, 'AJM': 1, 'ALB': 1, 'AMB': 1,
  'BAZ': 1, 'BIR': 1, 'BLO': 1, 'CHO': 1, 'CIT': 1, 'GAL': 1, 'HAW': 1, 'JAL': 1, 'JAN': 1, 'NAH': 1,
  'PAN': 1, 'PUS': 1, 'RAN': 1, 'SHE': 1, 'AGF': 1, 'AKB': 1, 'AKS': 1, 'BAB': 1, 'CHA': 1, 'CHI': 1,
  'CON': 1, 'DIA': 1, 'DIL': 1, 'FAT': 1, 'GUR': 1, 'GWA': 1, 'HKV': 1, 'HUM': 1, 'IND': 1, 'JAM': 1,
  'KEO': 1, 'KIN': 1, 'LOD': 1, 'LOT': 1, 'MAR': 1, 'MEH': 1, 'MTH': 1, 'PAR': 1, 'PET': 1, 'QUT': 1,
  'RAJ': 1, 'RED': 1, 'TAJ': 1, 'TJG': 1, 'ASS': 1, 'BOA': 1, 'DAR': 1, 'DUR': 1, 'GAN': 1, 'KAS': 1,
  'LAS': 1, 'MAN': 1, 'MMG': 1, 'RAM': 1, 'SAN': 1, 'SAR': 1, 'SIL': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
