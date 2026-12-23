// New Amsterdam (1660) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Dutch town on the tip of Manhattan four years before the English took it, as drawn on the Castello Plan: Fort
// Amsterdam, the Heeren Gracht canal, the wall on Wall Street, Peter Stuyvesant's farm, and the fur trade.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NewAmsterdam1660Deck',
  title: 'New Amsterdam',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.24, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1660,
};

export const areas = {
  fort: [
    ['FRT', 'Fort Amsterdam', 0.5, 3], ['CHR', 'St Nicholas church in the fort', 0.5, 3], ['GOV', 'Stuyvesant\'s house', 0.5, 3],
    ['WML', 'The windmill', 0.5, 3], ['BWL', 'The Bowling Green parade ground', 0.5, 2, 'am'],
  ],
  canal: [
    ['HGR', 'The Heeren Gracht', 0.5, 3], ['STH', 'The Stadt Huys', 0.5, 3], ['TAV', 'A tavern', 0.5, 2, 'pm'],
    ['BRW', 'A brewery', 0.5, 3], ['WHS', 'Warehouses on the strand', 0.5, 3], ['BRG', 'The canal bridge', 0.5, 3],
  ],
  strand: [
    ['STR', 'The East River strand', 0.5, 3], ['WHF', 'The wharf', 0.5, 3], ['FUR', 'Beaver pelts for Amsterdam', 0.5, 3],
    ['WMP', 'Wampum as money', 0.5, 2], ['MKT', 'The market', 0.5, 3, 'am'], ['SHP', 'A ship from Holland', 0.5, 1],
  ],
  wall: [
    ['WAL', 'The wall', 0.5, 3], ['LGT', 'The land gate', 0.5, 3], ['WTG', 'The water gate', 0.5, 3],
    ['BRD', 'The Breede Wegh', 0.5, 3], ['GRD', 'The rattle watch', 0.5, 2, 'pm'],
  ],
  town: [
    ['HSE', 'Step-gabled houses', 0.5, 3], ['GDN', 'Kitchen gardens', 0.5, 3], ['SCH', 'The Latin school', 0.5, 3],
    ['SYN', 'The Jewish community', 0.5, 3], ['MSC', 'Music in the tavern', 0.5, 3, 'pm'], ['KLV', 'Kolf on the ice', 0.5, 3],
  ],
  farms: [
    ['BWR', 'Stuyvesant\'s bouwerij', 0.5, 2], ['CLC', 'The Collect Pond', 0.5, 2], ['FRS', 'Free Black farms', 0.5, 2],
    ['ORC', 'Orchards', 0.5, 2], ['LNP', 'The Lenape trail', 0.5, 3],
  ],
  dayTrips: [
    ['BRK', 'Breuckelen', 1, 2], ['HRL', 'Nieuw Haarlem', 1, 1], ['FLT', 'Vlissingen', 1, 2], ['STI', 'Staten Island', 1, 2],
    ['BGN', 'Bergen across the river', 1, 2], ['NUT', 'Nutten Island', 1, 1], ['FTO', 'Fort Orange up the river', 1, 1],
    ['LIS', 'Long Island oyster beds', 1, 3],
  ],
  transport: [
    ['$FRY', 'The Breuckelen ferry', 0.5, 2], ['$SLP', 'A Hudson sloop', 0.5, 2], ['$CNO', 'A Lenape canoe', 0.5, 3],
  ],
};

export const links = [
  ['fort', 'canal'], ['fort', 'strand'], ['canal', 'strand'], ['canal', 'town'], ['strand', 'wall'], ['town', 'wall'],
  ['wall', 'farms'],
  ['$FRY', 'strand'], ['$FRY', 'BRK'], ['$FRY', 'LIS'], ['$SLP', 'FTO'], ['$SLP', 'STI'], ['$SLP', 'BGN'], ['$SLP', 'fort'],
  ['$CNO', 'NUT'], ['$CNO', 'HRL'], ['$CNO', 'FLT'], ['$CNO', 'farms'], ['$CNO', 'strand'],
  // the Lenape trail runs up the island to Nieuw Haarlem
  ['LNP', 'HRL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
