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
  summary: 'not balanced yet',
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
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
