// Amarna (1340 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Akhetaten, Akhenaten's new capital for the sun disc Aten, built in a few years and left soon after he died: open-air
// temples, the royal road, Nefertiti's bust in the sculptor Thutmose's workshop, and the Amarna letters.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Amarna1340BCDeck',
  title: 'Amarna',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.9 (mean 1.39, 2.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -1340,
};

export const areas = {
  centralCity: [
    ['GAT', 'The Great Aten Temple', 0.5, 1], ['ALT', 'Hundreds of offering tables', 0.5, 1, 'am'], ['SAT', 'The Small Aten Temple', 0.5, 2],
    ['HYM', 'The Great Hymn to the Aten', 0.5, 1, 'am'], ['SUN', 'Worship in the open sun', 0.5, 1],
    ['PNH', 'The house of Panehesy', 0.5, 2],
  ],
  palace: [
    ['GPL', 'The Great Palace', 0.5, 2], ['WAP', 'The Window of Appearance', 0.5, 1, 'am'], ['KNG', 'The King\'s House', 0.5, 2],
    ['BRG', 'The bridge over the royal road', 0.5, 1], ['PNT', 'Painted floors of marsh birds', 0.5, 2], ['RRD', 'The royal road chariot ride', 0.5, 2],
  ],
  records: [
    ['LTR', 'The Amarna letters', 0.5, 2], ['ARC', 'The Records Office', 0.5, 2], ['SCR', 'Scribes reading cuneiform', 0.5, 2],
    ['ENV', 'Envoys from Babylon and Mitanni', 0.5, 2], ['GFT', 'Tribute from Nubia', 0.5, 2],
  ],
  southSuburb: [
    ['THT', 'Thutmose\'s workshop', 0.5, 1], ['NEF', 'The bust of Nefertiti', 0.5, 2], ['VLL', 'The villas', 0.5, 1],
    ['GRD', 'Villa gardens and wells', 0.5, 2], ['NKH', 'The vizier Nakht\'s house', 0.5, 2], ['GLS', 'Glass and faience works', 0.5, 2],
    ['KEN', 'Kom el-Nana', 0.5, 2],
  ],
  north: [
    ['NPL', 'The North Palace', 0.5, 2], ['NRP', 'The North Riverside Palace', 0.5, 1], ['ZOO', 'The animal courts', 0.5, 1],
    ['MRT', 'The Maru-Aten', 0.5, 1], ['LAK', 'The pleasure lake', 0.5, 1, 'pm'],
  ],
  edges: [
    ['WKV', 'The workmen\'s village', 0.5, 2], ['STV', 'The stone village', 0.5, 2], ['STL', 'The boundary stelae', 0.5, 2],
    ['TMB', 'The nobles\' tombs', 0.5, 1], ['RYT', 'The Royal Tomb wadi', 0.5, 2], ['QRY', 'The talatat quarries', 0.5, 1],
    ['DAL', 'The Desert Altars', 0.5, 2],
  ],
  dayTrips: [
    ['HRM', 'Hermopolis', 1, 2], ['NIL', 'Sailing the Nile', 1, 2], ['HAT', 'The Hatnub alabaster quarries', 1, 2],
    ['BNH', 'Beni Hasan tombs', 1, 2], ['DLT', 'The desert patrol road', 1, 2], ['TNA', 'Tuna el-Gebel stela', 1, 2],
    ['DSR', 'Desert hunting', 1, 2],
    ['SHS', 'The tombs of Sheikh Said', 1, 2],
  ],
  fld: [['FLD', 'The west bank fields', 0.5, 1]],
  transport: [
    ['$CHR', 'A chariot', 0.5, 2], ['$BOT', 'A Nile boat', 0.5, 2], ['$DNK', 'A donkey', 0.5, 1],
  ],
};

export const links = [
  ['PNH', 'PNT'], ['SAT', 'KNG'], ['SAT', 'SCR'], ['HYM', 'LTR'], ['BRG', 'ENV'], ['KNG', 'ARC'], ['RRD', 'NPL'],
  ['PNT', 'LAK'], ['PNH', 'GLS'], ['SAT', 'NKH'], ['GRD', 'WKV'], ['GLS', 'DAL'], ['NPL', 'DAL'], ['ZOO', 'STV'],
  ['$CHR', 'RRD'], ['$CHR', 'NPL'], ['$CHR', 'GLS'], ['$CHR', 'DLT'], ['$CHR', 'DSR'], ['$CHR', 'STL'], ['$BOT', 'NRP'],
  ['$BOT', 'HRM'], ['$BOT', 'NIL'], ['$BOT', 'BNH'], ['$BOT', 'FLD'], ['$DNK', 'RYT'], ['$DNK', 'HAT'], ['$DNK', 'TNA'],
  ['SHS', 'NPL'], ['SHS', '$BOT'], ['DAL', '$CHR'],
  // retune: transport lines and new links
  ['SAT', 'LTR'], ['SAT', 'ARC'], ['HYM', 'SCR'], ['PNH', 'GPL'], ['KNG', 'LTR'], ['GPL', 'ENV'], ['WAP', 'ENV'],
  ['KNG', 'SCR'], ['HYM', 'ARC'], ['WAP', 'ARC'], ['WAP', 'LTR'], ['KNG', 'ENV'],
  // retune: transport lines and new links
  ['HRM', 'FLD'], ['TNA', 'FLD'], ['NIL', 'NRP'], ['HAT', 'DAL'], ['BNH', 'NPL'], ['DLT', 'STL'], ['DSR', 'RYT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
