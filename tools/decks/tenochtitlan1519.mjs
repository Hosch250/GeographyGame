// Tenochtitlan (1519) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Mexica capital in Lake Texcoco in November 1519, when Cortés's party first saw it: the Templo Mayor, Moctezuma's
// palaces and zoo, the Tlatelolco market, the causeways, canals and chinampa gardens.
// Sources: Bernal Díaz del Castillo; Cortés's letters; the Florentine Codex; the Templo Mayor excavations.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Tenochtitlan1519Deck',
  title: 'Tenochtitlan',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.6 (mean 0.99, 0.7% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1519,
};

export const areas = {
  sacredPrecinct: [
    ['TMY', 'The Templo Mayor', 0.5, 2], ['HZL', 'The shrine of Huitzilopochtli', 0.5, 2], ['TLC', 'The shrine of Tlaloc', 0.5, 2],
    ['EGL', 'The House of the Eagles', 0.5, 1], ['TZM', 'The skull rack', 0.5, 2], ['BLC', 'The ballcourt', 0.5, 2, 'pm'],
  ],
  palaces: [
    ['MCT', 'Moctezuma\'s palace', 0.5, 2], ['AUD', 'An audience with Moctezuma', 0.5, 2, 'am'], ['AXY', 'The Axayacatl palace', 0.5, 2],
    ['ZOO', 'The royal zoo', 0.5, 2], ['AVR', 'The aviary', 0.5, 2], ['FST', 'Moctezuma\'s dinner of 300 dishes', 0.5, 1, 'pm'],
  ],
  tlatelolco: [
    ['MKT', 'The Tlatelolco market', 0.5, 1, 'am'], ['CCO', 'Cacao bean money', 0.5, 2], ['FTH', 'Featherworkers', 0.5, 2],
    ['OBS', 'Obsidian blades', 0.5, 1], ['JDG', 'The market judges', 0.5, 2], ['TTL', 'The Tlatelolco temple', 0.5, 1],
  ],
  canals: [
    ['CNL', 'The canals', 0.5, 2], ['CHN', 'Chinampa gardens', 0.5, 1], ['AQD', 'The Chapultepec aqueduct', 0.5, 2],
    ['DKE', 'The dike of Nezahualcoyotl', 0.5, 2], ['FLW', 'Flower sellers', 0.5, 1, 'am'],
  ],
  calpulli: [
    ['CAL', 'A calpulli neighbourhood', 0.5, 2], ['TPC', 'A telpochcalli school', 0.5, 1], ['CLM', 'The calmecac', 0.5, 2],
    ['STB', 'A temazcal steam bath', 0.5, 1], ['DNC', 'Dance and song', 0.5, 1, 'pm'], ['PTL', 'A game of patolli', 0.5, 1],
  ],
  causeways: [
    ['TPY', 'The Tepeyac causeway', 0.5, 2], ['TLP', 'The Tlacopan causeway', 0.5, 2], ['IZT', 'The Iztapalapa causeway', 0.5, 2],
    ['BRG', 'The drawbridges', 0.5, 2], ['XLC', 'Xoloc fort', 0.5, 2],
  ],
  dayTrips: [
    ['TXC', 'Texcoco', 1, 2], ['XCH', 'Xochimilco', 1, 2], ['TLA', 'Tlacopan', 1, 2],
    ['IZP', 'Iztapalapa\'s gardens', 1, 2], ['TTZ', 'Nezahualcoyotl\'s baths', 1, 2], ['TEO', 'The ruins of Teotihuacan', 1, 2],
  ],
  chp: [['CHP', 'Chapultepec', 0.5, 1]],
  tph: [['TPH', 'Tepeyac hill', 0.5, 1]],
  transport: [
    ['$CNO', 'A canoe', 0.5, 2], ['$LTR', 'A litter', 0.5, 1], ['$PTR', 'A tameme porter', 0.5, 1],
  ],
};

export const links = [
  ['BLC', 'ZOO'], ['TZM', 'AUD'], ['HZL', 'CLM'], ['BLC', 'DNC'], ['BLC', 'BRG'], ['TZM', 'XLC'], ['AXY', 'FLW'],
  ['ZOO', 'CNL'], ['JDG', 'FLW'], ['FTH', 'CNL'], ['CCO', 'TPY'], ['FTH', 'TLP'], ['CLM', 'FLW'], ['DNC', 'CNL'],
  ['AUD', 'CLM'], ['AXY', 'DNC'], ['$CNO', 'DKE'], ['$CNO', 'JDG'], ['$CNO', 'TXC'], ['$CNO', 'XCH'], ['$CNO', 'IZP'],
  ['$LTR', 'AXY'], ['$LTR', 'BLC'], ['$LTR', 'CHP'], ['$LTR', 'TTZ'], ['$PTR', 'TPY'], ['$PTR', 'TLA'], ['$PTR', 'TEO'],
  ['$PTR', 'TPH'],
  // retune: transport lines and new links
  ['TMY', 'CLM'], ['TLC', 'CLM'], ['TZM', 'CLM'], ['BLC', 'AVR'], ['BLC', 'AXY'], ['TZM', 'AVR'], ['TZM', 'ZOO'],
  ['AXY', 'CNL'], ['TMY', 'AUD'], ['TZM', 'MCT'], ['HZL', 'AUD'], ['TLC', 'AUD'],
  // retune: transport lines and new links
  ['TXC', 'DKE'], ['CHP', 'AQD'], ['XCH', 'IZT'], ['TLA', 'TLP'], ['IZP', 'IZT'], ['TTZ', 'DKE'], ['TEO', 'TPY'],
  ['TPH', 'TPY'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
