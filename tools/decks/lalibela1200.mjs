// Lalibela (1200) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Roha, the Zagwe capital, while King Lalibela had churches carved down into the rock as a new Jerusalem, with its own
// Jordan river. Tradition says angels worked by night; how long the carving took is still argued over.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Lalibela1200Deck',
  title: 'Lalibela',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.6 (mean 1.22, 2.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1200,
};

export const areas = {
  northGroup: [
    ['BMA', 'Bete Medhane Alem', 0.5, 2], ['BMR', 'Bete Maryam', 0.5, 2], ['BMS', 'Bete Meskel', 0.5, 2],
    ['BDN', 'Bete Danaghel', 0.5, 2], ['GOL', 'Bete Golgotha', 0.5, 2], ['SLV', 'The Selassie chapel', 0.5, 2],
    ['BMI', 'Bete Mikael', 0.5, 2],
    ['BLH', 'Bete Lehem', 0.5, 2],
  ],
  eastGroup: [
    ['BAM', 'Bete Amanuel', 0.5, 2], ['BMK', 'Bete Merkorios', 0.5, 2], ['BAL', 'Bete Abba Libanos', 0.5, 2],
    ['BGB', 'Bete Gabriel-Rufael', 0.5, 2], ['TUN', 'The dark tunnel to heaven', 0.5, 1],
  ],
  giyorgis: [
    ['BGY', 'Bete Giyorgis', 0.5, 1], ['CRS', 'The cross-shaped roof', 0.5, 2], ['TRN', 'The trench', 0.5, 1],
    ['HRM', 'Hermit caves', 0.5, 2], ['SNR', 'Sunrise on the roof', 0.5, 1, 'am'],
  ],
  carvers: [
    ['CRV', 'Carvers at work', 0.5, 2], ['ANG', 'Angels who work by night', 0.5, 1, 'pm'], ['CHS', 'Chisels and picks', 0.5, 2],
    ['SPL', 'Spoil heaps', 0.5, 2], ['PLN', 'Planning a new church', 0.5, 1],
  ],
  court: [
    ['KNG', 'King Lalibela', 0.5, 1], ['AUD', 'The king\'s audience', 0.5, 1, 'am'], ['QUE', 'Queen Masqal Kibra', 0.5, 2],
    ['PRS', 'Priests and deacons', 0.5, 2], ['CHT', 'Chanting in Ge\'ez', 0.5, 1, 'pm'], ['MSS', 'Illuminated gospels', 0.5, 2],
  ],
  roha: [
    ['JRD', 'The river Jordan', 0.5, 2], ['MKT', 'The market', 0.5, 2, 'am'], ['THT', 'Thatched round houses', 0.5, 1],
    ['PLG', 'Pilgrims from Jerusalem', 0.5, 2], ['INJ', 'Injera and coffee ceremony', 0.5, 1], ['TEJ', 'Honey wine', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['YML', 'Yemrehanna Krestos', 1, 2], ['ASH', 'Asheton Maryam', 1, 2], ['ABN', 'Abuna Yosef', 1, 2],
    ['BLB', 'Bilbala churches', 1, 2], ['TKZ', 'The Tekezé', 1, 2], ['GNT', 'Gennete Maryam', 1, 2], ['HGH', 'The highlands', 1, 2],
  ],
  nak: [['NAK', 'Nakuto Lab', 0.5, 1]],
  transport: [
    ['$MUL', 'A mule', 0.5, 1], ['$WLK', 'A pilgrim\'s walk', 0.5, 1], ['$HRS', 'A highland horse', 0.5, 1],
  ],
};

export const links = [
  ['BLH', 'BAL'], ['BMI', 'BGB'], ['BMS', 'ANG'], ['BMI', 'CRV'], ['BGB', 'SNR'], ['BMK', 'CRS'], ['BGB', 'PLN'],
  ['BAM', 'SPL'], ['BMR', 'MSS'], ['BMS', 'PRS'], ['PRS', 'JRD'], ['QUE', 'PLG'], ['JRD', 'SNR'], ['PLG', 'CRS'],
  ['ANG', 'SNR'], ['CHS', 'CRS'], ['$MUL', 'YML'], ['$MUL', 'ASH'], ['$MUL', 'ABN'], ['$MUL', 'MKT'], ['$WLK', 'NAK'],
  ['$WLK', 'GNT'], ['$WLK', 'JRD'], ['$WLK', 'SLV'], ['$HRS', 'BLB'], ['$HRS', 'TKZ'], ['$HRS', 'HGH'], ['$HRS', 'AUD'],
  ['HRM', 'ASH'],
  // retune: transport lines and new links
  ['BDN', 'CHT'], ['BMS', 'MSS'], ['SPL', 'JRD'], ['BDN', 'MSS'], ['CHS', 'JRD'], ['BMR', 'PRS'], ['ANG', 'PRS'],
  ['CRV', 'JRD'], ['BMR', 'CHT'], ['GOL', 'CHT'], ['BMA', 'CHT'], ['BMA', 'MSS'],
  // retune: transport lines and new links
  ['YML', 'MKT'], ['NAK', 'JRD'], ['ABN', 'HRM'], ['BLB', 'MKT'], ['TKZ', 'MKT'], ['GNT', 'BGY'], ['HGH', 'HRM'],
  // retune: transport lines and new links
  ['NAK', 'JRD'], ['NAK', 'HRM'],
  // retune: transport lines and new links
  ['ASH', 'MKT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
