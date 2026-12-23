// Silk Road journey deck (Grand Tour plan, design/deck-tiles/silkroad.md). Needs wins on Istanbul, Samarkand and Xi'an.
// Istanbul → Samarkand → Xi'an in 10 days: 3 days in Istanbul, a travel day, 3 in Samarkand and Bukhara, a travel day,
// 2 in Xi'an. 15 slots, as in design/journey-mockup.html.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'SilkRoadDeck',
  title: 'Silk Road',
  kind: 'journey',
  countries: ['TUR', 'UZB', 'CHN'],
  tileSet: 'SilkRoad',
  region: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.59); a game averages 24 rounds and 15.0 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies); quicker than the 0.75 mean even at its fewest copies',
};

export const legs = [
  {
    name: 'Istanbul', days: 3, full: [1], places: [
      ['HAS', 'Hagia Sophia', 0.5, 2],
      ['BLM', 'Blue Mosque', 0.5, 2],
      ['TOP', 'Topkapı Palace', 0.5, 2],
      ['CIS', 'Basilica Cistern', 0.5, 2],
      ['GBZ', 'Grand Bazaar', 0.5, 2],
      ['SPB', 'Spice Bazaar', 0.5, 2],
      ['GAL', 'Galata Tower', 0.5, 2],
      ['BOS', 'Bosphorus by boat', 1, 2],
      ['HAM', 'Hammam', 0.5, 2],
      ['CAR', 'Caravanserai of Büyük Valide Han', 0.5, 2],
      ['SUL', 'Süleymaniye Mosque', 0.5, 2],
      ['KAD', 'Kadıköy ferry and fish market', 0.5, 2, 'pm'],
      ['IST', 'Istanbul Airport', 0.5, 2, null, true],
      ['SIR', 'Sirkeci Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Samarkand and Bukhara', days: 3, full: [1], places: [
      ['REG', 'The Registan', 1, 2],
      ['GUR', 'Gur-e-Amir', 0.5, 2],
      ['BIB', 'Bibi-Khanym Mosque', 0.5, 2],
      ['SIY', 'Siyob Bazaar', 0.5, 2],
      ['SHZ', 'Shah-i-Zinda', 0.5, 2],
      ['ULU', 'Ulugh Beg Observatory', 0.5, 2],
      ['KON', 'Konigil paper mill', 0.5, 2],
      ['PLO', 'Plov centre', 0.5, 2],
      ['BUK', 'Bukhara day trip', 1, 2],
      ['LYA', 'Lyabi-Hauz', 0.5, 2, 'pm'],
      ['SHA', 'Shahrisabz day trip', 1, 2],
      ['SKD', 'Samarkand Airport', 0.5, 2, null, true],
      ['SST', 'Samarkand Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Xi\'an', days: 2, full: [1], places: [
      ['TER', 'Terracotta Army', 1, 2],
      ['WAL', 'City Wall by bike', 0.5, 2],
      ['BEL', 'Bell & Drum Towers', 0.5, 2],
      ['MUS', 'Muslim Quarter', 0.5, 2, 'pm'],
      ['BWG', 'Big Wild Goose Pagoda', 0.5, 2],
      ['SHM', 'Shaanxi History Museum', 0.5, 2],
      ['HUA', 'Huaqing Palace', 0.5, 2],
      ['GRM', 'Great Mosque', 0.5, 2],
      ['TAN', 'Tang dynasty show', 0.5, 2, 'pm'],
      ['BIA', 'Biangbiang noodles', 0.5, 2],
      ['HSH', 'Mount Huashan', 1, 2],
      ['XIY', 'Xianyang Airport', 0.5, 2, null, true],
      ['XNS', 'Xi\'an North Station', 0.5, 2, null, true],
    ],
  },
];

export const travel = [
  ['$FTA', 'Flight via Tashkent', 'IST', 'SKD', 2],
  ['$CAS', 'Caspian ferry and train', 'SIR', 'SST', 2],
  ['$FUR', 'Flight via Ürümqi', 'SKD', 'XIY', 2],
  ['$KAS', 'Kashgar and the Taklamakan by rail', 'SST', 'XNS', 2],
  ['$DUN', 'Dunhuang and the Mogao Caves stopover', 'SST', 'XNS', 2],
];

// days count the travel days: Istanbul 1-3, travel 4, Samarkand 5-7, travel 8, Xi'an 9-10
export const weather = [
  ['~DUS', 'Dust storm over the Caspian', 4],
  ['~SNO', 'Snow on the Tian Shan', 8],
  ['~HEA', 'Desert heat', 6],
];

export const icons = {
  HAS: '🕌', BLM: '🕌', TOP: '🏰', CIS: '🏛️', GBZ: '🛍️', SPB: '🌶️', GAL: '🗼', BOS: '⛴️', HAM: '♨️', CAR: '🐫',
  SUL: '🕌', KAD: '🐟', IST: '✈️', SIR: '🚉',
  REG: '🕌', GUR: '🕌', BIB: '🕌', SIY: '🍈', SHZ: '🪦', ULU: '🔭', KON: '📜', PLO: '🍚', BUK: '🏯', LYA: '🌳',
  SHA: '🏰', SKD: '✈️', SST: '🚉',
  TER: '🗿', WAL: '🚲', BEL: '🔔', MUS: '🥙', BWG: '🛕', SHM: '🏺', HUA: '♨️', GRM: '🕌', TAN: '💃', BIA: '🍜',
  HSH: '⛰️', XIY: '✈️', XNS: '🚉',
  $FTA: '✈️', $CAS: '⛴️', $FUR: '✈️', $KAS: '🚂', $DUN: '🐫',
  '~DUS': '🌪️', '~SNO': '🌨️', '~HEA': '🥵',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'SST': 2, 'IST': 2, 'SIR': 2, 'SKD': 2, 'XNS': 2, 'BLM': 2, 'BOS': 2, 'CAR': 2, 'CIS': 2, 'GAL': 2,
  'GBZ': 2, 'HAM': 2, 'HAS': 2, 'KAD': 2, 'SPB': 2, 'SUL': 1, 'TOP': 1, 'XIY': 1, 'BEL': 1, 'BIA': 1,
  'BIB': 1, 'BUK': 1, 'BWG': 1, 'GRM': 1, 'GUR': 1, 'HSH': 1, 'HUA': 1, 'KON': 1, 'LYA': 1, 'MUS': 1,
  'PLO': 1, 'REG': 1, 'SHA': 1, 'SHM': 1, 'SHZ': 1, 'SIY': 1, 'TAN': 1, 'TER': 1, 'ULU': 1, 'WAL': 1,
  '$CAS': 1, '$DUN': 1, '$FTA': 1, '$FUR': 1, '$KAS': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
