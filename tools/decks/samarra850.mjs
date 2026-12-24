// Samarra (850) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The caliphs' new capital on the Tigris under al-Mutawakkil, then stretching 40 km along the river: the spiral minaret
// of the Great Mosque, vast palaces, racecourses, and the Turkish soldiers whose quarters ringed the city.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Samarra850Deck',
  title: 'Samarra',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.6 (mean 1.06, 0.7% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 850,
};

export const areas = {
  greatMosque: [
    ['GMQ', 'The Great Mosque', 0.5, 1], ['MLW', 'Climbing the Malwiya', 0.5, 2], ['FRY', 'Friday prayers', 0.5, 1, 'am'],
    ['WAL', 'The mosque\'s brick walls', 0.5, 2], ['ZYD', 'The ziyada courtyard', 0.5, 1],
  ],
  palace: [
    ['DAR', 'The Dar al-Khilafa', 0.5, 2], ['BAB', 'The Bab al-Amma', 0.5, 2], ['AUD', 'The caliph\'s audience', 0.5, 1, 'am'],
    ['STU', 'Carved stucco walls', 0.5, 2], ['HRM', 'The harem frescoes', 0.5, 2], ['PLO', 'The polo ground', 0.5, 2],
  ],
  avenue: [
    ['SHR', 'The Great Avenue', 0.5, 2], ['MKT', 'The markets', 0.5, 1, 'am'], ['GLS', 'Glassmakers', 0.5, 2],
    ['CRM', 'Lustreware potters', 0.5, 2], ['TXT', 'Weavers', 0.5, 2], ['BKS', 'Booksellers', 0.5, 2],
  ],
  cantonments: [
    ['TRK', 'The Turkish cantonments', 0.5, 1], ['KRK', 'Karkh Fairuz', 0.5, 1], ['GRD', 'The guards\' parade', 0.5, 1, 'am'],
    ['STB', 'The stables', 0.5, 2], ['ARC', 'Mounted archers', 0.5, 1],
  ],
  pleasures: [
    ['RCE', 'The cloverleaf racecourse', 0.5, 1], ['HNT', 'The hunting park', 0.5, 2], ['WIN', 'Wine and poetry', 0.5, 1, 'pm'],
    ['MSC', 'Singing girls', 0.5, 1, 'pm'], ['PAV', 'The lake pavilion', 0.5, 2], ['ZOO', 'The menagerie', 0.5, 1],
  ],
  river: [
    ['TGR', 'The Tigris landing', 0.5, 2], ['QYD', 'The Qubbat al-Sulaybiyya', 0.5, 2], ['ASK', 'The Askari shrine', 0.5, 2],
    ['BLK', 'The Balkuwara palace', 0.5, 2], ['ISN', 'Istabulat', 0.5, 2], ['CNL', 'The Qatul canal', 0.5, 2],
  ],
  dayTrips: [
    ['JAF', 'The new city of al-Mutawakkiliyya', 1, 2], ['BGD', 'Baghdad', 1, 2],
    ['TKR', 'Tikrit', 1, 2], ['ASR', 'Ashur\'s ruins', 1, 2], ['QDS', 'Qadisiyya', 1, 2], ['DST', 'The desert hunt', 1, 2],
    ['NHR', 'The Nahrawan', 1, 2],
  ],
  westBank: [
    ['QJS', 'The Qasr al-Jiss', 0.5, 1],
  ],
  abd: [['ABD', 'The Abu Dulaf mosque', 0.5, 1]],
  transport: [
    ['$BOT', 'A Tigris boat', 0.5, 2], ['$HRS', 'A horse', 0.5, 2], ['$MUL', 'A mule', 0.5, 1],
  ],
};

export const links = [
  ['MLW', 'BAB'], ['WAL', 'AUD'], ['WAL', 'SHR'], ['FRY', 'MKT'], ['HRM', 'MSC'], ['STU', 'WIN'], 
  ['SHR', 'STB'], ['TXT', 'ASK'], ['HRM', 'TGR'], ['PLO', 'QYD'], ['STB', 'MSC'], ['GRD', 'WIN'],
  ['$BOT', 'QYD'], ['$BOT', 'BGD'], ['$BOT', 'TKR'], ['$BOT', 'ASR'], ['$HRS', 'TRK'], ['$HRS', 'JAF'], ['$HRS', 'ABD'],
  ['$HRS', 'DST'], ['$HRS', 'HNT'], ['$MUL', 'QDS'], ['$MUL', 'NHR'], ['$MUL', 'JAF'], ['QJS', 'TGR'],
  ['QJS', 'ISN'], ['QJS', '$BOT'], ['ABD', 'JAF'],
  // retune: transport lines and new links
  ['STU', 'MSC'], ['HRM', 'WIN'], ['DAR', 'MSC'], ['AUD', 'MSC'], ['DAR', 'WIN'], ['HRM', 'PAV'], ['AUD', 'WIN'],
  ['STU', 'PAV'], ['PLO', 'STB'], ['DAR', 'PAV'], ['PAV', 'TGR'], ['AUD', 'PAV'],
  // retune: transport lines and new links
  ['BGD', 'SHR'], ['TKR', 'QJS'], ['QDS', 'CNL'], ['DST', 'HNT'], ['NHR', 'CNL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
