// Alexandria (200 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Ptolemies' capital, the greatest city of the Greek world: the Pharos lighthouse, the Library and the Museum, the
// tomb of Alexander, the Serapeum, two harbours, and Greeks, Egyptians and Jews in their own quarters.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Alexandria200BCDeck',
  title: 'Alexandria',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 0.85, 0.8% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -200,
};

export const areas = {
  pharos: [
    ['PHR', 'The Pharos lighthouse', 0.5, 1], ['FIR', 'The beacon at night', 0.5, 1, 'pm'], ['HPT', 'The Heptastadion causeway', 0.5, 1],
    ['ISL', 'Pharos island', 0.5, 2], ['ISS', 'The temple of Isis Pharia', 0.5, 1],
  ],
  harbours: [
    ['GRH', 'The Great Harbour', 0.5, 2], ['EUN', 'The Eunostos harbour', 0.5, 2], ['GRN', 'Grain ships for Rome and Rhodes', 0.5, 1, 'am'],
    ['EMP', 'The Emporion', 0.5, 1, 'am'], ['ANT', 'Antirhodos island palace', 0.5, 2], ['CUS', 'Customs searching for books', 0.5, 2],
    ['PSD', 'The Poseidium', 0.5, 2],
  ],
  brucheion: [
    ['LIB', 'The Library', 0.5, 2], ['MUS', 'The Museum', 0.5, 2], ['ERA', 'Eratosthenes, the librarian', 0.5, 2],
    ['SCR', 'Scrolls copied for the shelves', 0.5, 2], ['PAL', 'The royal palaces', 0.5, 2], ['ZOO', 'The royal zoo', 0.5, 2],
    ['LOC', 'The Lochias cape', 0.5, 2],
    ['ARS', 'The Arsinoeion', 0.5, 2],
  ],
  soma: [
    ['SMA', 'The tomb of Alexander', 0.5, 1], ['CNP', 'The Canopic Way', 0.5, 2], ['GYM', 'The gymnasium', 0.5, 2],
    ['THE', 'The theatre', 0.5, 1, 'pm'], ['AGR', 'The agora', 0.5, 1, 'am'], ['PNM', 'The Paneum hill', 0.5, 1],
  ],
  rhakotis: [
    ['SRP', 'The Serapeum', 0.5, 2], ['SRD', 'The statue of Serapis', 0.5, 2], ['DTL', 'The daughter library', 0.5, 2],
    ['EGY', 'The Egyptian quarter', 0.5, 1], ['NEC', 'The western necropolis', 0.5, 2],
  ],
  delta: [
    ['JEW', 'The Jewish quarter', 0.5, 2], ['SPT', 'Translating the Septuagint', 0.5, 2], ['HPD', 'The hippodrome', 0.5, 1, 'pm'],
    ['MRT', 'Lake Mareotis harbour', 0.5, 2], ['PPY', 'Papyrus workshops', 0.5, 2], ['GLS', 'Glassmakers', 0.5, 2],
  ],
  dayTrips: [
    ['CNO', 'Canopus', 1, 1], ['ABQ', 'Abukir', 1, 2], ['TPS', 'Taposiris Magna', 1, 2], ['NCR', 'Naukratis', 1, 2],
    ['SAI', 'Sais', 1, 2], ['MEM', 'Memphis', 1, 2], 
    ['MAR', 'Marea', 1, 2],
  ],
  eastNecropolis: [
    ['SHT', 'The Shatby tombs', 0.5, 1],
    ['ENC', 'The eastern rock tombs', 0.5, 2],
  ],
  elu: [['ELU', 'Eleusis by the sea', 0.5, 1]],
  wnt: [['WNT', 'Wine estates of Mareotis', 1, 1]],
  transport: [
    ['$CNL', 'The canal to Canopus', 0.5, 2], ['$SHP', 'A Nile ship', 0.5, 1], ['$CRT', 'A cart', 0.5, 1],
  ],
};

export const links = [
  ['HPT', 'PSD'], ['ISL', 'GRN'], ['ANT', 'MUS'], ['EMP', 'ARS'], ['ARS', 'SMA'], ['MUS', 'GYM'], ['THE', 'SRD'],
  ['PNM', 'SRP'], ['CNP', 'GLS'], ['GYM', 'PPY'], ['EUN', 'NEC'], ['GRN', 'EGY'], ['ZOO', 'JEW'], ['ARS', 'GLS'],
  ['$CNL', 'CNO'], ['$CNL', 'ABQ'], ['$CNL', 'JEW'], ['$CNL', 'ELU'], ['$SHP', 'MRT'], ['$SHP', 'NCR'], ['$SHP', 'SAI'],
  ['$SHP', 'MEM'], ['$SHP', 'EMP'], ['$CRT', 'TPS'], ['$CRT', 'WNT'], ['$CRT', 'THE'], ['$CRT', 'NEC'], ['SHT', 'JEW'],
  ['ENC', 'HPD'], ['ENC', 'CNO'], ['ENC', '$CNL'], ['MAR', 'MRT'], ['MAR', 'WNT'],
  // retune: transport lines and new links
  ['ZOO', 'SHT'], ['ANT', 'SCR'], ['PAL', 'SHT'], ['ANT', 'ERA'], ['ISL', 'SPT'], ['ANT', 'LIB'], ['ARS', 'GYM'],
  ['ISS', 'SPT'], ['EMP', 'AGR'], ['SRP', 'MRT'], ['SRD', 'MRT'], ['DTL', 'MRT'],
  // retune: transport lines and new links
  ['ABQ', 'ENC'], ['TPS', 'NEC'], ['NCR', 'MRT'], ['SAI', 'MRT'], ['MEM', 'MRT'], ['WNT', 'NEC'], ['ELU', 'SHT'],
  ['MAR', 'NEC'],
  // retune: transport lines and new links
  ['ELU', 'SHT'], ['ELU', 'ENC'], ['WNT', 'MRT'], ['WNT', 'MAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
