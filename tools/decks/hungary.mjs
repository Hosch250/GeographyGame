// Hungary destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Budapest (BUD) is the hub; MÁV trains reach the Danube Bend, Lake Balaton, Pécs, Eger and Debrecen.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HungaryDeck',
  title: 'Hungary',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.66, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  budapest: [
    ['BUD', 'Budapest Airport', 0.5, 4],
    ['PAR', 'Parliament', 0.5, 3],
    ['FIS', 'Fisherman\'s Bastion', 0.5, 4, 'am'],
    ['CAS', 'Buda Castle', 0.5, 3],
    ['MAT', 'Matthias Church', 0.5, 4],
    ['SZE', 'Széchenyi Baths', 0.5, 4],
    ['GEL', 'Gellért Baths', 0.5, 4],
    ['RUD', 'Rudas Baths', 0.5, 4],
    ['RUI', 'Ruin bar', 0.5, 4, 'pm'],
    ['DOH', 'Dohány Street Synagogue', 0.5, 4],
    ['SHO', 'Shoes on the Danube Bank', 0.5, 4],
    ['GMH', 'Great Market Hall', 0.5, 4, 'am'],
    ['CRU', 'Danube night cruise', 0.5, 4, 'pm'],
    ['OPE', 'Hungarian State Opera', 0.5, 4, 'pm'],
    ['TER', 'House of Terror', 0.5, 4],
    ['HER', 'Heroes\' Square', 0.5, 4],
    ['CIT', 'Citadella', 0.5, 4, 'pm'],
    ['MAR', 'Margaret Island', 0.5, 2],
    ['NYC', 'New York Café', 0.5, 4],
    ['MEM', 'Memento Park', 0.5, 4],
  ],
  danubeBend: [
    ['SZT', 'Szentendre', 1, 4],
    ['VIS', 'Visegrád', 1, 3],
    ['ESZ', 'Esztergom Basilica', 1, 3],
    ['VAC', 'Vác', 1, 4],
    ['GOD', 'Gödöllő Palace', 1, 3],
  ],
  lakeBalaton: [
    ['BAL', 'Lake Balaton beach', 1, 4],
    ['TIH', 'Tihany Abbey', 1, 4],
    ['LAV', 'Tihany lavender', 1, 4],
    ['BAD', 'Badacsony wine', 1, 4],
    ['KES', 'Keszthely\'s Festetics Palace', 1, 4],
    ['HEV', 'Lake Hévíz', 1, 4],
    ['SIO', 'Siófok', 1, 4],
    ['BAF', 'Balatonfüred', 1, 4],
  ],
  west: [
    ['PAN', 'Pannonhalma Abbey', 1, 3],
    ['GYR', 'Győr', 1, 4],
    ['SOP', 'Sopron', 1, 3],
    ['FER', 'Fertőd\'s Esterházy Palace', 1, 3],
    ['SZO', 'Szombathely', 1, 3],
    ['ORS', 'Őrség', 1, 3],
  ],
  south: [
    ['PEC', 'Pécs', 1, 4],
    ['PEN', 'Pécs early Christian necropolis', 0.5, 4],
    ['VIL', 'Villány wine', 1, 4],
    ['MOH', 'Mohács', 1, 4],
    ['HAR', 'Harkány baths', 1, 4],
    ['SZG', 'Szeged', 1, 4],
    ['KAL', 'Kalocsa paprika', 1, 4],
    ['KEC', 'Kecskemét', 1, 4],
    ['BUG', 'Bugac Puszta horse show', 1, 4],
    ['HOD', 'Hódmezővásárhely', 1, 4],
  ],
  northAndEast: [
    ['EGR', 'Eger castle and Bull\'s Blood', 1, 4],
    ['SZV', 'Valley of the Beautiful Women', 0.5, 3, 'pm'],
    ['TOK', 'Tokaj', 1, 4],
    ['MIS', 'Miskolctapolca cave bath', 1, 4],
    ['LIL', 'Lillafüred', 1, 4],
    ['AGG', 'Aggtelek caves', 1, 4],
    ['HOL', 'Hollókő', 1, 4],
    ['HOR', 'Hortobágy', 1, 4],
    ['DEB', 'Debrecen', 1, 4],
    ['NYI', 'Nyíregyháza', 1, 4],
    ['MAK', 'Makó thermal bath', 1, 4],
  ],
  food: [
    ['GOU', 'Goulash', 0.5, 4],
    ['LAN', 'Lángos', 0.5, 4],
    ['KUR', 'Chimney cake', 0.5, 4],
  ],
  transport: [
    ['$MAV', 'MÁV train', 0.5, 4],
    ['$FER', 'Balaton ferry', 0.5, 3],
    ['$TRM', 'Tram 2', 0.5, 3],
    ['$HYD', 'Danube hydrofoil', 0.5, 3],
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
