// Marco Polo (1271) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A journey
// under the Mongol Empire.
// Marco, his father and his uncle left Venice in 1271 and reached Kublai Khan's summer capital about 1275. Each leg is
// a city his book describes: Venice, Hormuz, Kashgar and Khanbaliq.
// Source: Marco Polo and Rustichello, The Description of the World (about 1300). Some of it is second-hand, and how
// much is still argued over.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'MarcoPoloDeck',
  title: 'Marco Polo',
  kind: 'journey',
  countries: ['ITA', 'IRN', 'CHN'],
  tileSet: 'MarcoPolo',
  era: 'then',
  year: 1271,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Venice', days: 2, full: [], places: [
      p('SMK', 'St Mark\'s'), p('RLT', 'The Rialto'), p('ARS', 'The Arsenal'),
      p('POL', 'The Polo house'), p('LTR', 'The pope\'s letters'), p('OIL', 'Oil from the Holy Sepulchre'),
      p('DOG', 'The Doge\'s palace'), p('GLS', 'Glassmakers'), g('LDO', 'The Lido'), g('ACR', 'The galley to Acre'),
    ],
  },
  {
    name: 'Hormuz', days: 2, full: [], places: [
      p('PRT', 'The port of Hormuz'), p('HRS', 'Horses for India'), p('SPC', 'Spices and pearls'),
      p('SHP', 'Stitched ships with no nails'), p('DTS', 'Date wine'), p('HEA', 'The burning wind'),
      p('KRM', 'Kerman turquoise'), p('MRK', 'The market'), g('TBZ', 'The road from Tabriz'), g('BLK', 'The road to Balkh'),
    ],
  },
  {
    name: 'Kashgar', days: 2, full: [], places: [
      p('BZR', 'The bazaar'), p('CTN', 'Cotton fields'), p('NST', 'Nestorian Christians'),
      p('YRK', 'Yarkand'), p('KHT', 'Khotan jade'), p('OVS', 'Marco Polo sheep'),
      p('GRD', 'Gardens and vineyards'), p('LOP', 'Lop Nur'), g('PMR', 'The Pamir road'), g('DNH', 'The road to Dunhuang'),
    ],
  },
  {
    name: 'Khanbaliq', days: 2, full: [], places: [
      p('PLC', 'The khan\'s palace'), p('XND', 'Shangdu, the summer capital'), p('PPR', 'Paper money'),
      p('YAM', 'The relay stations'), p('FST', 'The White Feast', 'pm'), p('COL', 'Black stones that burn'),
      p('LGC', 'Lugou bridge'), p('HNT', 'The khan\'s hunt'), g('NGT', 'The north gate'), g('WGT', 'The west gate'),
    ],
  },
];

export const travel = [
  ['$ARM', 'Through Lesser Armenia', 'ACR', 'TBZ', 2],
  ['$PRS', 'Across Persia', 'LDO', 'TBZ', 2],
  ['$BDK', 'Through Badakhshan', 'BLK', 'PMR', 2],
  ['$PMR', 'Over the Pamirs, the roof of the world', 'TBZ', 'PMR', 2],
  ['$TKL', 'Across the Taklamakan', 'DNH', 'WGT', 2],
  ['$HXI', 'Through Tangut', 'PMR', 'NGT', 2],
];

export const weather = [
  ['~SAN', 'Desert voices of the Lop', 9],
  ['~HEA', 'The burning wind of Hormuz', 4],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
