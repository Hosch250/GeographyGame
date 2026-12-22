// Persepolis (480 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Xerxes's ceremonial capital the year he marched on Greece: the Apadana and its tribute reliefs, the Gate of All
// Nations, the treasury and the fortification tablets, with Pasargadae and the royal tombs nearby.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Persepolis480BCDeck',
  title: 'Persepolis',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.4 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -480,
};

export const areas = {
  terrace: [
    ['STR', 'The great stairway', 0.5, 4], ['GTE', 'The Gate of All Nations', 0.5, 4], ['LMS', 'The lamassu', 0.5, 4],
    ['TRC', 'The terrace walls', 0.5, 4], ['CIS', 'The cisterns and drains', 0.5, 4],
  ],
  apadana: [
    ['APD', 'The Apadana', 0.5, 4], ['TRB', 'The tribute reliefs', 0.5, 4], ['COL', 'The bull-headed columns', 0.5, 4],
    ['NWR', 'Nowruz tribute', 0.5, 4, 'am'], ['AUD', 'The audience relief', 0.5, 4], ['FND', 'The foundation tablets', 0.5, 4],
  ],
  palaces: [
    ['TCH', 'The Tachara of Darius', 0.5, 4], ['HAD', 'Xerxes\'s Hadish', 0.5, 4], ['HRM', 'The harem', 0.5, 4],
    ['HND', 'The Hall of a Hundred Columns going up', 0.5, 4], ['TRP', 'The Tripylon', 0.5, 4], ['BNQ', 'A royal banquet', 0.5, 3, 'pm'],
  ],
  treasury: [
    ['TRS', 'The treasury', 0.5, 4], ['TAB', 'The fortification tablets', 0.5, 4, 'am'], ['ARC', 'The archive', 0.5, 4],
    ['RAT', 'Workers\' rations', 0.5, 4], ['ARM', 'The armoury', 0.5, 4],
  ],
  town: [
    ['TWN', 'The lower town', 0.5, 4], ['WKS', 'Stonecutters\' workshops', 0.5, 4], ['IMM', 'The Immortals\' camp', 0.5, 4],
    ['PRD', 'A paradise garden', 0.5, 4], ['MKT', 'The market', 0.5, 3, 'am'], ['FIR', 'A fire altar', 0.5, 4],
  ],
  mountain: [
    ['KTM', 'Kuh-e Rahmat', 0.5, 4], ['TMB', 'The royal tomb above the terrace', 0.5, 4], ['QRY', 'The quarries', 0.5, 4],
    ['VWS', 'The view over the plain', 0.5, 3, 'pm'], ['FTF', 'The fortifications', 0.5, 4],
  ],
  dayTrips: [
    ['PSG', 'Pasargadae', 1, 3], ['CYR', 'Cyrus\'s tomb', 1, 3], ['NQR', 'Naqsh-e Rostam', 1, 3], ['ISK', 'Istakhr', 1, 4],
    ['PUL', 'The Pulvar valley', 1, 3], ['NQJ', 'Naqsh-e Rajab', 1, 3], ['SHR', 'The road to Shiraz', 1, 3],
    ['MRV', 'The Marvdasht hunt', 1, 3],
  ],
  transport: [
    ['$ANG', 'A royal relay rider', 0.5, 3], ['$HRS', 'A Nisaean horse', 0.5, 4], ['$CRT', 'An ox cart', 0.5, 3],
  ],
};

export const links = [
  ['terrace', 'apadana'], ['terrace', 'town'], ['apadana', 'palaces'], ['palaces', 'treasury'], ['treasury', 'mountain'],
  ['apadana', 'treasury'], ['town', 'mountain'],
  ['$ANG', 'PSG'], ['$ANG', 'ISK'], ['$ANG', 'SHR'], ['$ANG', 'town'], ['$HRS', 'NQR'], ['$HRS', 'MRV'], ['$HRS', 'PUL'],
  ['$HRS', 'terrace'], ['$HRS', 'CYR'], ['$CRT', 'QRY'], ['$CRT', 'NQJ'], ['$CRT', 'town'], ['$CRT', 'ISK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
