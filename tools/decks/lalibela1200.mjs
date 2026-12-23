// Lalibela (1200) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Roha, the Zagwe capital, while King Lalibela had churches carved down into the rock as a new Jerusalem, with its own
// Jordan river. Tradition says angels worked by night; how long the carving took is still argued over.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Lalibela1200Deck',
  title: 'Lalibela',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.28, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1200,
};

export const areas = {
  northGroup: [
    ['BMA', 'Bete Medhane Alem', 0.5, 2], ['BMR', 'Bete Maryam', 0.5, 3], ['BMS', 'Bete Meskel', 0.5, 1],
    ['BDN', 'Bete Danaghel', 0.5, 1], ['GOL', 'Bete Golgotha', 0.5, 3], ['SLV', 'The Selassie chapel', 0.5, 3],
  ],
  eastGroup: [
    ['BAM', 'Bete Amanuel', 0.5, 3], ['BMK', 'Bete Merkorios', 0.5, 3], ['BAL', 'Bete Abba Libanos', 0.5, 3],
    ['BGB', 'Bete Gabriel-Rufael', 0.5, 3], ['TUN', 'The dark tunnel to heaven', 0.5, 3],
  ],
  giyorgis: [
    ['BGY', 'Bete Giyorgis', 0.5, 3], ['CRS', 'The cross-shaped roof', 0.5, 3], ['TRN', 'The trench', 0.5, 3],
    ['HRM', 'Hermit caves', 0.5, 3], ['SNR', 'Sunrise on the roof', 0.5, 2, 'am'],
  ],
  carvers: [
    ['CRV', 'Carvers at work', 0.5, 3], ['ANG', 'Angels who work by night', 0.5, 3, 'pm'], ['CHS', 'Chisels and picks', 0.5, 3],
    ['SPL', 'Spoil heaps', 0.5, 3], ['PLN', 'Planning a new church', 0.5, 3],
  ],
  court: [
    ['KNG', 'King Lalibela', 0.5, 3], ['AUD', 'The king\'s audience', 0.5, 2, 'am'], ['QUE', 'Queen Masqal Kibra', 0.5, 3],
    ['PRS', 'Priests and deacons', 0.5, 3], ['CHT', 'Chanting in Ge\'ez', 0.5, 2, 'pm'], ['MSS', 'Illuminated gospels', 0.5, 2],
  ],
  roha: [
    ['JRD', 'The river Jordan', 0.5, 3], ['MKT', 'The market', 0.5, 1, 'am'], ['THT', 'Thatched round houses', 0.5, 3],
    ['PLG', 'Pilgrims from Jerusalem', 0.5, 2], ['INJ', 'Injera and coffee ceremony', 0.5, 3], ['TEJ', 'Honey wine', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['YML', 'Yemrehanna Krestos', 1, 4], ['ASH', 'Asheton Maryam', 1, 1], ['NAK', 'Nakuto Lab', 1, 2], ['ABN', 'Abuna Yosef', 1, 2],
    ['BLB', 'Bilbala churches', 1, 2], ['TKZ', 'The Tekezé', 1, 2], ['GNT', 'Gennete Maryam', 1, 4], ['HGH', 'The highlands', 1, 2],
  ],
  transport: [
    ['$MUL', 'A mule', 0.5, 2], ['$WLK', 'A pilgrim\'s walk', 0.5, 3], ['$HRS', 'A highland horse', 0.5, 2],
  ],
};

export const links = [
  ['northGroup', 'eastGroup'], ['northGroup', 'carvers'], ['eastGroup', 'giyorgis'], ['eastGroup', 'carvers'], ['northGroup', 'court'],
  ['court', 'roha'], ['roha', 'giyorgis'], ['carvers', 'giyorgis'],
  ['$MUL', 'YML'], ['$MUL', 'ASH'], ['$MUL', 'ABN'], ['$MUL', 'roha'], ['$WLK', 'NAK'], ['$WLK', 'GNT'], ['$WLK', 'roha'],
  ['$WLK', 'northGroup'], ['$HRS', 'BLB'], ['$HRS', 'TKZ'], ['$HRS', 'HGH'], ['$HRS', 'court'],
  // the hermits walk up to the mountain monastery
  ['HRM', 'ASH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
