// Amarna (1340 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Akhetaten, Akhenaten's new capital for the sun disc Aten, built in a few years and left soon after he died: open-air
// temples, the royal road, Nefertiti's bust in the sculptor Thutmose's workshop, and the Amarna letters.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Amarna1340BCDeck',
  title: 'Amarna',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.23, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -1340,
};

export const areas = {
  centralCity: [
    ['GAT', 'The Great Aten Temple', 0.5, 4], ['ALT', 'Hundreds of offering tables', 0.5, 3, 'am'], ['SAT', 'The Small Aten Temple', 0.5, 4],
    ['HYM', 'The Great Hymn to the Aten', 0.5, 3, 'am'], ['SUN', 'Worship in the open sun', 0.5, 4],
  ],
  palace: [
    ['GPL', 'The Great Palace', 0.5, 4], ['WAP', 'The Window of Appearance', 0.5, 3, 'am'], ['KNG', 'The King\'s House', 0.5, 4],
    ['BRG', 'The bridge over the royal road', 0.5, 4], ['PNT', 'Painted floors of marsh birds', 0.5, 4], ['RRD', 'The royal road chariot ride', 0.5, 4],
  ],
  records: [
    ['LTR', 'The Amarna letters', 0.5, 3], ['ARC', 'The Records Office', 0.5, 3], ['SCR', 'Scribes reading cuneiform', 0.5, 3],
    ['ENV', 'Envoys from Babylon and Mitanni', 0.5, 3], ['GFT', 'Tribute from Nubia', 0.5, 3],
  ],
  southSuburb: [
    ['THT', 'Thutmose\'s workshop', 0.5, 3], ['NEF', 'The bust of Nefertiti', 0.5, 3], ['VLL', 'The villas', 0.5, 3],
    ['GRD', 'Villa gardens and wells', 0.5, 3], ['NKH', 'The vizier Nakht\'s house', 0.5, 3], ['GLS', 'Glass and faience works', 0.5, 3],
  ],
  north: [
    ['NPL', 'The North Palace', 0.5, 3], ['NRP', 'The North Riverside Palace', 0.5, 4], ['ZOO', 'The animal courts', 0.5, 3],
    ['MRT', 'The Maru-Aten', 0.5, 3], ['LAK', 'The pleasure lake', 0.5, 3, 'pm'],
  ],
  edges: [
    ['WKV', 'The workmen\'s village', 0.5, 3], ['STV', 'The stone village', 0.5, 3], ['STL', 'The boundary stelae', 0.5, 4],
    ['TMB', 'The nobles\' tombs', 0.5, 3], ['RYT', 'The Royal Tomb wadi', 0.5, 4], ['QRY', 'The talatat quarries', 0.5, 4],
  ],
  dayTrips: [
    ['HRM', 'Hermopolis', 1, 3], ['NIL', 'Sailing the Nile', 1, 3], ['HAT', 'The Hatnub alabaster quarries', 1, 2],
    ['BNH', 'Beni Hasan tombs', 1, 2], ['DLT', 'The desert patrol road', 1, 3], ['TNA', 'Tuna el-Gebel stela', 1, 3],
    ['FLD', 'The west bank fields', 1, 3], ['DSR', 'Desert hunting', 1, 3],
  ],
  transport: [
    ['$CHR', 'A chariot', 0.5, 4], ['$BOT', 'A Nile boat', 0.5, 3], ['$DNK', 'A donkey', 0.5, 3],
  ],
};

export const links = [
  ['centralCity', 'palace'], ['centralCity', 'records'], ['palace', 'records'], ['palace', 'north'], ['centralCity', 'southSuburb'],
  ['southSuburb', 'edges'], ['north', 'edges'],
  ['$CHR', 'palace'], ['$CHR', 'north'], ['$CHR', 'southSuburb'], ['$CHR', 'DLT'], ['$CHR', 'DSR'], ['$CHR', 'STL'], ['$BOT', 'NRP'],
  ['$BOT', 'HRM'], ['$BOT', 'NIL'], ['$BOT', 'BNH'], ['$BOT', 'FLD'], ['$DNK', 'edges'], ['$DNK', 'HAT'], ['$DNK', 'TNA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
