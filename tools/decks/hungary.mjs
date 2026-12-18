// Hungary destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Budapest (BUD) is the hub; MÁV trains reach the Danube Bend, Lake Balaton, Pécs, Eger and Debrecen.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HungaryDeck',
  title: 'Hungary',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  budapest: [
    ['BUD', 'Budapest Airport', 0.5, 2],
    ['PAR', 'Parliament', 0.5, 2],
    ['FIS', 'Fisherman\'s Bastion', 0.5, 2, 'am'],
    ['CAS', 'Buda Castle', 0.5, 2],
    ['MAT', 'Matthias Church', 0.5, 2],
    ['SZE', 'Széchenyi Baths', 0.5, 2],
    ['GEL', 'Gellért Baths', 0.5, 2],
    ['RUD', 'Rudas Baths', 0.5, 2],
    ['RUI', 'Ruin bar', 0.5, 2, 'pm'],
    ['DOH', 'Dohány Street Synagogue', 0.5, 2],
    ['SHO', 'Shoes on the Danube Bank', 0.5, 2],
    ['GMH', 'Great Market Hall', 0.5, 2, 'am'],
    ['CRU', 'Danube night cruise', 0.5, 2, 'pm'],
    ['OPE', 'Hungarian State Opera', 0.5, 2, 'pm'],
    ['TER', 'House of Terror', 0.5, 2],
    ['HER', 'Heroes\' Square', 0.5, 2],
    ['CIT', 'Citadella', 0.5, 2, 'pm'],
    ['MAR', 'Margaret Island', 0.5, 2],
    ['NYC', 'New York Café', 0.5, 2],
    ['MEM', 'Memento Park', 0.5, 2],
  ],
  danubeBend: [
    ['SZT', 'Szentendre', 1, 2],
    ['VIS', 'Visegrád', 1, 2],
    ['ESZ', 'Esztergom Basilica', 1, 2],
    ['VAC', 'Vác', 1, 2],
    ['GOD', 'Gödöllő Palace', 1, 2],
  ],
  lakeBalaton: [
    ['BAL', 'Lake Balaton beach', 1, 2],
    ['TIH', 'Tihany Abbey', 1, 2],
    ['LAV', 'Tihany lavender', 1, 2],
    ['BAD', 'Badacsony wine', 1, 2],
    ['KES', 'Keszthely\'s Festetics Palace', 1, 2],
    ['HEV', 'Lake Hévíz', 1, 2],
    ['SIO', 'Siófok', 1, 2],
    ['BAF', 'Balatonfüred', 1, 2],
  ],
  west: [
    ['PAN', 'Pannonhalma Abbey', 1, 2],
    ['GYR', 'Győr', 1, 2],
    ['SOP', 'Sopron', 1, 2],
    ['FER', 'Fertőd\'s Esterházy Palace', 1, 2],
    ['SZO', 'Szombathely', 1, 2],
    ['ORS', 'Őrség', 1, 2],
  ],
  south: [
    ['PEC', 'Pécs', 1, 2],
    ['PEN', 'Pécs early Christian necropolis', 0.5, 2],
    ['VIL', 'Villány wine', 1, 2],
    ['MOH', 'Mohács', 1, 2],
    ['HAR', 'Harkány baths', 1, 2],
    ['SZG', 'Szeged', 1, 2],
    ['KAL', 'Kalocsa paprika', 1, 2],
    ['KEC', 'Kecskemét', 1, 2],
    ['BUG', 'Bugac Puszta horse show', 1, 2],
    ['HOD', 'Hódmezővásárhely', 1, 2],
  ],
  northAndEast: [
    ['EGR', 'Eger castle and Bull\'s Blood', 1, 2],
    ['SZV', 'Valley of the Beautiful Women', 0.5, 2, 'pm'],
    ['TOK', 'Tokaj', 1, 2],
    ['MIS', 'Miskolctapolca cave bath', 1, 2],
    ['LIL', 'Lillafüred', 1, 2],
    ['AGG', 'Aggtelek caves', 1, 2],
    ['HOL', 'Hollókő', 1, 2],
    ['HOR', 'Hortobágy', 1, 2],
    ['DEB', 'Debrecen', 1, 2],
    ['NYI', 'Nyíregyháza', 1, 2],
    ['MAK', 'Makó thermal bath', 1, 2],
  ],
  food: [
    ['GOU', 'Goulash', 0.5, 2],
    ['LAN', 'Lángos', 0.5, 2],
    ['KUR', 'Chimney cake', 0.5, 2],
  ],
  transport: [
    ['$MAV', 'MÁV train', 0.5, 2],
    ['$FER', 'Balaton ferry', 0.5, 2],
    ['$TRM', 'Tram 2', 0.5, 2],
    ['$HYD', 'Danube hydrofoil', 0.5, 2],
  ],
};

export const links = [
  // Budapest
  ['BUD', 'HER'], ['PAR', 'SHO'], ['SHO', 'CRU'], ['PAR', 'MAR'], ['CAS', 'FIS'], ['FIS', 'MAT'], ['CAS', 'CIT'],
  ['CIT', 'GEL'], ['GEL', 'RUD'], ['RUI', 'DOH'], ['DOH', 'OPE'], ['OPE', 'TER'], ['TER', 'HER'], ['HER', 'SZE'],
  ['GMH', 'GEL'], ['NYC', 'OPE'], ['MEM', 'RUD'], ['CAS', 'PAR'], ['GOU', 'GMH'], ['LAN', 'GMH'], ['KUR', 'SZT'],
  // the Danube Bend
  ['SZT', 'VIS'], ['VIS', 'ESZ'], ['ESZ', 'VAC'], ['SZT', 'MAR'], ['GOD', 'HER'], ['VAC', 'GOD'],
  // Lake Balaton and the west
  ['SIO', 'BAL'], ['BAL', 'BAF'], ['BAF', 'TIH'], ['TIH', 'LAV'], ['TIH', 'BAD'], ['BAD', 'KES'], ['KES', 'HEV'],
  ['SIO', 'BUD'], ['PAN', 'GYR'], ['GYR', 'SOP'], ['SOP', 'FER'], ['SZO', 'ORS'], ['ORS', 'HEV'], ['GYR', 'BUD'],
  ['SZO', 'SOP'],
  // the south
  ['PEC', 'PEN'], ['PEC', 'VIL'], ['VIL', 'HAR'], ['PEC', 'MOH'], ['SZG', 'HOD'], ['SZG', 'MAK'], ['KAL', 'KEC'],
  ['KEC', 'BUG'], ['BUG', 'SZG'], ['KEC', 'BUD'], ['MOH', 'KAL'], ['SIO', 'PEC'],
  // the north and east
  ['EGR', 'SZV'], ['EGR', 'HOL'], ['HOL', 'GOD'], ['EGR', 'MIS'], ['MIS', 'LIL'], ['LIL', 'AGG'], ['MIS', 'TOK'],
  ['TOK', 'NYI'], ['NYI', 'DEB'], ['DEB', 'HOR'], ['HOR', 'EGR'], ['SZG', 'DEB'],
  // transport
  ['$MAV', 'BUD'], ['$MAV', 'SZT'], ['$MAV', 'SIO'], ['$MAV', 'PEC'], ['$MAV', 'SZG'], ['$MAV', 'EGR'],
  ['$MAV', 'DEB'], ['$MAV', 'GYR'], ['$MAV', 'KES'], ['$MAV', 'MIS'], ['$FER', 'TIH'], ['$FER', 'SIO'],
  ['$FER', 'BAF'], ['$FER', 'BAD'], ['$TRM', 'PAR'], ['$TRM', 'SHO'], ['$TRM', 'GMH'], ['$TRM', 'MAR'],
  ['$HYD', 'MAR'], ['$HYD', 'PAR'], ['$HYD', 'SZT'], ['$HYD', 'VIS'], ['$HYD', 'ESZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
