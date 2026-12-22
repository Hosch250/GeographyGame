// Lalibela (1200) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Roha, the Zagwe capital, while King Lalibela had churches carved down into the rock as a new Jerusalem, with its own
// Jordan river. Tradition says angels worked by night; how long the carving took is still argued over.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Lalibela1200Deck',
  title: 'Lalibela',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 6.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1200,
};

export const areas = {
  northGroup: [
    ['BMA', 'Bete Medhane Alem', 0.5, 4], ['BMR', 'Bete Maryam', 0.5, 4], ['BMS', 'Bete Meskel', 0.5, 4],
    ['BDN', 'Bete Danaghel', 0.5, 4], ['GOL', 'Bete Golgotha', 0.5, 4], ['SLV', 'The Selassie chapel', 0.5, 4],
  ],
  eastGroup: [
    ['BAM', 'Bete Amanuel', 0.5, 4], ['BMK', 'Bete Merkorios', 0.5, 4], ['BAL', 'Bete Abba Libanos', 0.5, 4],
    ['BGB', 'Bete Gabriel-Rufael', 0.5, 4], ['TUN', 'The dark tunnel to heaven', 0.5, 4],
  ],
  giyorgis: [
    ['BGY', 'Bete Giyorgis', 0.5, 4], ['CRS', 'The cross-shaped roof', 0.5, 4], ['TRN', 'The trench', 0.5, 4],
    ['HRM', 'Hermit caves', 0.5, 4], ['SNR', 'Sunrise on the roof', 0.5, 4, 'am'],
  ],
  carvers: [
    ['CRV', 'Carvers at work', 0.5, 4], ['ANG', 'Angels who work by night', 0.5, 4, 'pm'], ['CHS', 'Chisels and picks', 0.5, 4],
    ['SPL', 'Spoil heaps', 0.5, 4], ['PLN', 'Planning a new church', 0.5, 4],
  ],
  court: [
    ['KNG', 'King Lalibela', 0.5, 4], ['AUD', 'The king\'s audience', 0.5, 4, 'am'], ['QUE', 'Queen Masqal Kibra', 0.5, 4],
    ['PRS', 'Priests and deacons', 0.5, 4], ['CHT', 'Chanting in Ge\'ez', 0.5, 4, 'pm'], ['MSS', 'Illuminated gospels', 0.5, 4],
  ],
  roha: [
    ['JRD', 'The river Jordan', 0.5, 4], ['MKT', 'The market', 0.5, 3, 'am'], ['THT', 'Thatched round houses', 0.5, 4],
    ['PLG', 'Pilgrims from Jerusalem', 0.5, 4], ['INJ', 'Injera and coffee ceremony', 0.5, 4], ['TEJ', 'Honey wine', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['YML', 'Yemrehanna Krestos', 1, 3], ['ASH', 'Asheton Maryam', 1, 3], ['NAK', 'Nakuto Lab', 1, 3], ['ABN', 'Abuna Yosef', 1, 3],
    ['BLB', 'Bilbala churches', 1, 3], ['TKZ', 'The Tekezé', 1, 3], ['GNT', 'Gennete Maryam', 1, 3], ['HGH', 'The highlands', 1, 3],
  ],
  transport: [
    ['$MUL', 'A mule', 0.5, 3], ['$WLK', 'A pilgrim\'s walk', 0.5, 4], ['$HRS', 'A highland horse', 0.5, 3],
  ],
};

export const links = [
  ['northGroup', 'eastGroup'], ['northGroup', 'carvers'], ['eastGroup', 'giyorgis'], ['eastGroup', 'carvers'], ['northGroup', 'court'],
  ['court', 'roha'], ['roha', 'giyorgis'], ['carvers', 'giyorgis'],
  ['$MUL', 'YML'], ['$MUL', 'ASH'], ['$MUL', 'ABN'], ['$MUL', 'roha'], ['$WLK', 'NAK'], ['$WLK', 'GNT'], ['$WLK', 'roha'],
  ['$WLK', 'northGroup'], ['$HRS', 'BLB'], ['$HRS', 'TKZ'], ['$HRS', 'HGH'], ['$HRS', 'court'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
