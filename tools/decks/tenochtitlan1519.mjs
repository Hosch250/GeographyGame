// Tenochtitlan (1519) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Mexica capital in Lake Texcoco in November 1519, when Cortés's party first saw it: the Templo Mayor, Moctezuma's
// palaces and zoo, the Tlatelolco market, the causeways, canals and chinampa gardens.
// Sources: Bernal Díaz del Castillo; Cortés's letters; the Florentine Codex; the Templo Mayor excavations.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Tenochtitlan1519Deck',
  title: 'Tenochtitlan',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.24, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1519,
};

export const areas = {
  sacredPrecinct: [
    ['TMY', 'The Templo Mayor', 0.5, 3], ['HZL', 'The shrine of Huitzilopochtli', 0.5, 2], ['TLC', 'The shrine of Tlaloc', 0.5, 3],
    ['EGL', 'The House of the Eagles', 0.5, 3], ['TZM', 'The skull rack', 0.5, 1], ['BLC', 'The ballcourt', 0.5, 3, 'pm'],
  ],
  palaces: [
    ['MCT', 'Moctezuma\'s palace', 0.5, 3], ['AUD', 'An audience with Moctezuma', 0.5, 3, 'am'], ['AXY', 'The Axayacatl palace', 0.5, 3],
    ['ZOO', 'The royal zoo', 0.5, 3], ['AVR', 'The aviary', 0.5, 3], ['FST', 'Moctezuma\'s dinner of 300 dishes', 0.5, 3, 'pm'],
  ],
  tlatelolco: [
    ['MKT', 'The Tlatelolco market', 0.5, 1, 'am'], ['CCO', 'Cacao bean money', 0.5, 3], ['FTH', 'Featherworkers', 0.5, 3],
    ['OBS', 'Obsidian blades', 0.5, 2], ['JDG', 'The market judges', 0.5, 3], ['TTL', 'The Tlatelolco temple', 0.5, 3],
  ],
  canals: [
    ['CNL', 'The canals', 0.5, 3], ['CHN', 'Chinampa gardens', 0.5, 3], ['AQD', 'The Chapultepec aqueduct', 0.5, 3],
    ['DKE', 'The dike of Nezahualcoyotl', 0.5, 3], ['FLW', 'Flower sellers', 0.5, 3, 'am'],
  ],
  calpulli: [
    ['CAL', 'A calpulli neighbourhood', 0.5, 3], ['TPC', 'A telpochcalli school', 0.5, 3], ['CLM', 'The calmecac', 0.5, 3],
    ['STB', 'A temazcal steam bath', 0.5, 3], ['DNC', 'Dance and song', 0.5, 3, 'pm'], ['PTL', 'A game of patolli', 0.5, 3],
  ],
  causeways: [
    ['TPY', 'The Tepeyac causeway', 0.5, 3], ['TLP', 'The Tlacopan causeway', 0.5, 3], ['IZT', 'The Iztapalapa causeway', 0.5, 3],
    ['BRG', 'The drawbridges', 0.5, 3], ['XLC', 'Xoloc fort', 0.5, 3],
  ],
  dayTrips: [
    ['TXC', 'Texcoco', 1, 3], ['CHP', 'Chapultepec', 1, 2], ['XCH', 'Xochimilco', 1, 2], ['TLA', 'Tlacopan', 1, 2],
    ['IZP', 'Iztapalapa\'s gardens', 1, 2], ['TTZ', 'Nezahualcoyotl\'s baths', 1, 3], ['TEO', 'The ruins of Teotihuacan', 1, 2],
    ['TPH', 'Tepeyac hill', 1, 2],
  ],
  transport: [
    ['$CNO', 'A canoe', 0.5, 3], ['$LTR', 'A litter', 0.5, 3], ['$PTR', 'A tameme porter', 0.5, 2],
  ],
};

export const links = [
  ['sacredPrecinct', 'palaces'], ['sacredPrecinct', 'calpulli'], ['sacredPrecinct', 'causeways'], ['palaces', 'canals'],
  ['tlatelolco', 'canals'], ['tlatelolco', 'causeways'], ['calpulli', 'canals'], ['palaces', 'calpulli'],
  ['$CNO', 'canals'], ['$CNO', 'tlatelolco'], ['$CNO', 'TXC'], ['$CNO', 'XCH'], ['$CNO', 'IZP'], ['$LTR', 'palaces'],
  ['$LTR', 'sacredPrecinct'], ['$LTR', 'CHP'], ['$LTR', 'TTZ'], ['$PTR', 'causeways'], ['$PTR', 'TLA'], ['$PTR', 'TEO'], ['$PTR', 'TPH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
