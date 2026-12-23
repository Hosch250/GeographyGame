// Alexandria (200 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Ptolemies' capital, the greatest city of the Greek world: the Pharos lighthouse, the Library and the Museum, the
// tomb of Alexander, the Serapeum, two harbours, and Greeks, Egyptians and Jews in their own quarters.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Alexandria200BCDeck',
  title: 'Alexandria',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.23, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -200,
};

export const areas = {
  pharos: [
    ['PHR', 'The Pharos lighthouse', 0.5, 4], ['FIR', 'The beacon at night', 0.5, 4, 'pm'], ['HPT', 'The Heptastadion causeway', 0.5, 4],
    ['ISL', 'Pharos island', 0.5, 4], ['ISS', 'The temple of Isis Pharia', 0.5, 4],
  ],
  harbours: [
    ['GRH', 'The Great Harbour', 0.5, 4], ['EUN', 'The Eunostos harbour', 0.5, 4], ['GRN', 'Grain ships for Rome and Rhodes', 0.5, 4, 'am'],
    ['EMP', 'The Emporion', 0.5, 4, 'am'], ['ANT', 'Antirhodos island palace', 0.5, 3], ['CUS', 'Customs searching for books', 0.5, 4],
  ],
  brucheion: [
    ['LIB', 'The Library', 0.5, 4], ['MUS', 'The Museum', 0.5, 4], ['ERA', 'Eratosthenes, the librarian', 0.5, 4],
    ['SCR', 'Scrolls copied for the shelves', 0.5, 4], ['PAL', 'The royal palaces', 0.5, 4], ['ZOO', 'The royal zoo', 0.5, 4],
  ],
  soma: [
    ['SMA', 'The tomb of Alexander', 0.5, 4], ['CNP', 'The Canopic Way', 0.5, 4], ['GYM', 'The gymnasium', 0.5, 4],
    ['THE', 'The theatre', 0.5, 4, 'pm'], ['AGR', 'The agora', 0.5, 4, 'am'], ['PNM', 'The Paneum hill', 0.5, 4],
  ],
  rhakotis: [
    ['SRP', 'The Serapeum', 0.5, 4], ['SRD', 'The statue of Serapis', 0.5, 4], ['DTL', 'The daughter library', 0.5, 4],
    ['EGY', 'The Egyptian quarter', 0.5, 4], ['NEC', 'The western necropolis', 0.5, 4],
  ],
  delta: [
    ['JEW', 'The Jewish quarter', 0.5, 4], ['SPT', 'Translating the Septuagint', 0.5, 4], ['HPD', 'The hippodrome', 0.5, 3, 'pm'],
    ['MRT', 'Lake Mareotis harbour', 0.5, 4], ['PPY', 'Papyrus workshops', 0.5, 4], ['GLS', 'Glassmakers', 0.5, 4],
  ],
  dayTrips: [
    ['CNO', 'Canopus', 1, 4], ['ABQ', 'Abukir', 1, 4], ['TPS', 'Taposiris Magna', 1, 4], ['NCR', 'Naukratis', 1, 3],
    ['SAI', 'Sais', 1, 4], ['MEM', 'Memphis', 1, 4], ['WNT', 'Wine estates of Mareotis', 1, 3], ['ELU', 'Eleusis by the sea', 1, 4],
  ],
  transport: [
    ['$CNL', 'The canal to Canopus', 0.5, 4], ['$SHP', 'A Nile ship', 0.5, 4], ['$CRT', 'A cart', 0.5, 4],
  ],
};

export const links = [
  ['pharos', 'harbours'], ['harbours', 'brucheion'], ['brucheion', 'soma'], ['soma', 'rhakotis'], ['soma', 'delta'],
  ['harbours', 'rhakotis'], ['brucheion', 'delta'],
  ['$CNL', 'CNO'], ['$CNL', 'ABQ'], ['$CNL', 'delta'], ['$CNL', 'ELU'], ['$SHP', 'MRT'], ['$SHP', 'NCR'], ['$SHP', 'SAI'],
  ['$SHP', 'MEM'], ['$SHP', 'harbours'], ['$CRT', 'TPS'], ['$CRT', 'WNT'], ['$CRT', 'soma'], ['$CRT', 'rhakotis'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
