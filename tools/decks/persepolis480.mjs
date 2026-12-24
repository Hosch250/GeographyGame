// Persepolis (480 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Xerxes's ceremonial capital the year he marched on Greece: the Apadana and its tribute reliefs, the Gate of All
// Nations, the treasury and the fortification tablets, with Pasargadae and the royal tombs nearby.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Persepolis480BCDeck',
  title: 'Persepolis',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.5 (mean 1.20, 1.9% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -480,
};

export const areas = {
  terrace: [
    ['STR', 'The great stairway', 0.5, 2], ['GTE', 'The Gate of All Nations', 0.5, 2], ['LMS', 'The lamassu', 0.5, 2],
    ['TRC', 'The terrace walls', 0.5, 1], ['CIS', 'The cisterns and drains', 0.5, 2],
    ['TJR', 'The great gate at Tol-e Ajori', 0.5, 2],
  ],
  apadana: [
    ['APD', 'The Apadana', 0.5, 2], ['TRB', 'The tribute reliefs', 0.5, 2], ['COL', 'The bull-headed columns', 0.5, 2],
    ['NWR', 'Nowruz tribute', 0.5, 1, 'am'], ['AUD', 'The audience relief', 0.5, 2], ['FND', 'The foundation tablets', 0.5, 2],
  ],
  palaces: [
    ['TCH', 'The Tachara of Darius', 0.5, 2], ['HAD', 'Xerxes\'s Hadish', 0.5, 2], ['HRM', 'The harem', 0.5, 2],
    ['HND', 'The Hall of a Hundred Columns going up', 0.5, 2], ['TRP', 'The Tripylon', 0.5, 2], ['BNQ', 'A royal banquet', 0.5, 1, 'pm'],
  ],
  treasury: [
    ['TRS', 'The treasury', 0.5, 2], ['TAB', 'The fortification tablets', 0.5, 1, 'am'], ['ARC', 'The archive', 0.5, 2],
    ['RAT', 'Workers\' rations', 0.5, 2], ['ARM', 'The armoury', 0.5, 1],
  ],
  town: [
    ['TWN', 'The lower town', 0.5, 2], ['WKS', 'Stonecutters\' workshops', 0.5, 2], ['IMM', 'The Immortals\' camp', 0.5, 2],
    ['PRD', 'A paradise garden', 0.5, 2], ['MKT', 'The market', 0.5, 1, 'am'], ['FIR', 'A fire altar', 0.5, 2],
  ],
  mountain: [
    ['KTM', 'Kuh-e Rahmat', 0.5, 1], ['TMB', 'The royal tomb above the terrace', 0.5, 2], ['QRY', 'The quarries', 0.5, 1],
    ['VWS', 'The view over the plain', 0.5, 1, 'pm'], ['FTF', 'The fortifications', 0.5, 1],
  ],
  dayTrips: [
    ['PSG', 'Pasargadae', 1, 2], ['CYR', 'Cyrus\'s tomb', 1, 2], 
    ['SHR', 'The road to Shiraz', 1, 2],
    ['DGT', 'The unfinished tomb at Dasht-e Gohar', 1, 2],
    ['ANS', 'Anshan', 1, 1],
  ],
  isk: [['ISK', 'Istakhr', 0.5, 2]],
  nqr: [['NQR', 'Naqsh-e Rostam', 0.5, 1]],
  nqj: [['NQJ', 'Naqsh-e Rajab', 0.5, 1]],
  pul: [['PUL', 'The Pulvar valley', 0.5, 1]],
  mrv: [['MRV', 'The Marvdasht hunt', 0.5, 1]],
  transport: [
    ['$ANG', 'A royal relay rider', 0.5, 2], ['$HRS', 'A Nisaean horse', 0.5, 2], ['$CRT', 'An ox cart', 0.5, 1],
  ],
};

export const links = [
  ['GTE', 'FND'], ['LMS', 'COL'], ['LMS', 'WKS'], ['GTE', 'IMM'], ['TRB', 'TCH'], ['AUD', 'HRM'], ['HND', 'RAT'],
  ['HRM', 'TRS'], ['TAB', 'FTF'], ['ARC', 'TMB'], ['AUD', 'TRS'], ['NWR', 'RAT'], ['IMM', 'FTF'], ['WKS', 'TMB'],
  ['$ANG', 'PSG'], ['$ANG', 'ISK'], ['$ANG', 'SHR'], ['$ANG', 'IMM'], ['$HRS', 'NQR'], ['$HRS', 'MRV'], ['$HRS', 'PUL'],
  ['$HRS', 'TJR'], ['$HRS', 'CYR'], ['$CRT', 'QRY'], ['$CRT', 'NQJ'], ['$CRT', 'IMM'], ['$CRT', 'ISK'], ['DGT', 'TWN'],
  ['DGT', '$HRS'], ['ANS', '$ANG'], ['ANS', 'PSG'], ['TJR', 'ISK'], ['TJR', 'TWN'],
  // retune: transport lines and new links
  ['NWR', 'TCH'], ['AUD', 'ARC'], ['CIS', 'RAT'], ['APD', 'TCH'], ['LMS', 'FND'], ['CIS', 'HND'], ['TRB', 'TRP'],
  ['GTE', 'COL'], ['CIS', 'TAB'], ['AUD', 'HAD'], ['AUD', 'ARM'], ['COL', 'TCH'],
  // retune: transport lines and new links
  ['PUL', 'PRD'], ['MRV', 'PRD'], ['SHR', 'MKT'], ['NQR', 'TWN'], ['NQJ', 'TWN'], ['CYR', 'TJR'], ['NQR', 'FIR'],
  ['PSG', 'IMM'],
  // retune: transport lines and new links
  ['ISK', 'NQR'], ['NQJ', 'NQR'],
  // retune: transport lines and new links
  ['TJR', 'NQJ'], ['TRB', 'BNQ'], ['HND', 'TAB'], ['NWR', 'TRP'], ['HRM', 'ARC'], ['GTE', 'APD'], ['FND', 'TCH'],
  ['LMS', 'APD'], ['NWR', 'BNQ'], ['STR', 'FND'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
