// Samarra (850) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The caliphs' new capital on the Tigris under al-Mutawakkil, then stretching 40 km along the river: the spiral minaret
// of the Great Mosque, vast palaces, racecourses, and the Turkish soldiers whose quarters ringed the city.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Samarra850Deck',
  title: 'Samarra',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.20, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 850,
};

export const areas = {
  greatMosque: [
    ['GMQ', 'The Great Mosque', 0.5, 4], ['MLW', 'Climbing the Malwiya', 0.5, 4], ['FRY', 'Friday prayers', 0.5, 3, 'am'],
    ['WAL', 'The mosque\'s brick walls', 0.5, 3], ['ZYD', 'The ziyada courtyard', 0.5, 4],
  ],
  palace: [
    ['DAR', 'The Dar al-Khilafa', 0.5, 4], ['BAB', 'The Bab al-Amma', 0.5, 4], ['AUD', 'The caliph\'s audience', 0.5, 4, 'am'],
    ['STU', 'Carved stucco walls', 0.5, 4], ['HRM', 'The harem frescoes', 0.5, 4], ['PLO', 'The polo ground', 0.5, 4],
  ],
  avenue: [
    ['SHR', 'The Great Avenue', 0.5, 4], ['MKT', 'The markets', 0.5, 4, 'am'], ['GLS', 'Glassmakers', 0.5, 4],
    ['CRM', 'Lustreware potters', 0.5, 4], ['TXT', 'Weavers', 0.5, 2], ['BKS', 'Booksellers', 0.5, 3],
  ],
  cantonments: [
    ['TRK', 'The Turkish cantonments', 0.5, 4], ['KRK', 'Karkh Fairuz', 0.5, 4], ['GRD', 'The guards\' parade', 0.5, 4, 'am'],
    ['STB', 'The stables', 0.5, 4], ['ARC', 'Mounted archers', 0.5, 4],
  ],
  pleasures: [
    ['RCE', 'The cloverleaf racecourse', 0.5, 4], ['HNT', 'The hunting park', 0.5, 4], ['WIN', 'Wine and poetry', 0.5, 3, 'pm'],
    ['MSC', 'Singing girls', 0.5, 3, 'pm'], ['PAV', 'The lake pavilion', 0.5, 4], ['ZOO', 'The menagerie', 0.5, 4],
  ],
  river: [
    ['TGR', 'The Tigris landing', 0.5, 4], ['QYD', 'The Qubbat al-Sulaybiyya', 0.5, 4], ['ASK', 'The Askari shrine', 0.5, 4],
    ['BLK', 'The Balkuwara palace', 0.5, 4], ['ISN', 'Istabulat', 0.5, 4], ['CNL', 'The Qatul canal', 0.5, 4],
  ],
  dayTrips: [
    ['JAF', 'The new city of al-Mutawakkiliyya', 1, 4], ['ABD', 'The Abu Dulaf mosque', 1, 4], ['BGD', 'Baghdad', 1, 3],
    ['TKR', 'Tikrit', 1, 2], ['ASR', 'Ashur\'s ruins', 1, 3], ['QDS', 'Qadisiyya', 1, 3], ['DST', 'The desert hunt', 1, 4],
    ['NHR', 'The Nahrawan', 1, 4],
  ],
  transport: [
    ['$BOT', 'A Tigris boat', 0.5, 4], ['$HRS', 'A horse', 0.5, 4], ['$MUL', 'A mule', 0.5, 4],
  ],
};

export const links = [
  ['greatMosque', 'palace'], ['greatMosque', 'avenue'], ['palace', 'pleasures'], ['avenue', 'cantonments'], ['avenue', 'river'],
  ['palace', 'river'], ['cantonments', 'pleasures'],
  ['$BOT', 'river'], ['$BOT', 'BGD'], ['$BOT', 'TKR'], ['$BOT', 'ASR'], ['$HRS', 'cantonments'], ['$HRS', 'JAF'], ['$HRS', 'ABD'],
  ['$HRS', 'DST'], ['$HRS', 'pleasures'], ['$MUL', 'avenue'], ['$MUL', 'QDS'], ['$MUL', 'NHR'], ['$MUL', 'JAF'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
