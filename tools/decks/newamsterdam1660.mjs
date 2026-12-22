// New Amsterdam (1660) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Dutch town on the tip of Manhattan four years before the English took it, as drawn on the Castello Plan: Fort
// Amsterdam, the Heeren Gracht canal, the wall on Wall Street, Peter Stuyvesant's farm, and the fur trade.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NewAmsterdam1660Deck',
  title: 'New Amsterdam',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 5.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1660,
};

export const areas = {
  fort: [
    ['FRT', 'Fort Amsterdam', 0.5, 4], ['CHR', 'St Nicholas church in the fort', 0.5, 4], ['GOV', 'Stuyvesant\'s house', 0.5, 4],
    ['WML', 'The windmill', 0.5, 4], ['BWL', 'The Bowling Green parade ground', 0.5, 4, 'am'],
  ],
  canal: [
    ['HGR', 'The Heeren Gracht', 0.5, 4], ['STH', 'The Stadt Huys', 0.5, 4], ['TAV', 'A tavern', 0.5, 4, 'pm'],
    ['BRW', 'A brewery', 0.5, 4], ['WHS', 'Warehouses on the strand', 0.5, 4], ['BRG', 'The canal bridge', 0.5, 4],
  ],
  strand: [
    ['STR', 'The East River strand', 0.5, 4], ['WHF', 'The wharf', 0.5, 4], ['FUR', 'Beaver pelts for Amsterdam', 0.5, 4],
    ['WMP', 'Wampum as money', 0.5, 4], ['MKT', 'The market', 0.5, 4, 'am'], ['SHP', 'A ship from Holland', 0.5, 4],
  ],
  wall: [
    ['WAL', 'The wall', 0.5, 4], ['LGT', 'The land gate', 0.5, 4], ['WTG', 'The water gate', 0.5, 4],
    ['BRD', 'The Breede Wegh', 0.5, 4], ['GRD', 'The rattle watch', 0.5, 4, 'pm'],
  ],
  town: [
    ['HSE', 'Step-gabled houses', 0.5, 4], ['GDN', 'Kitchen gardens', 0.5, 4], ['SCH', 'The Latin school', 0.5, 4],
    ['SYN', 'The Jewish community', 0.5, 4], ['MSC', 'Music in the tavern', 0.5, 3, 'pm'], ['KLV', 'Kolf on the ice', 0.5, 4],
  ],
  farms: [
    ['BWR', 'Stuyvesant\'s bouwerij', 0.5, 4], ['CLC', 'The Collect Pond', 0.5, 4], ['FRS', 'Free Black farms', 0.5, 4],
    ['ORC', 'Orchards', 0.5, 4], ['LNP', 'The Lenape trail', 0.5, 4],
  ],
  dayTrips: [
    ['BRK', 'Breuckelen', 1, 4], ['HRL', 'Nieuw Haarlem', 1, 4], ['FLT', 'Vlissingen', 1, 4], ['STI', 'Staten Island', 1, 4],
    ['BGN', 'Bergen across the river', 1, 4], ['NUT', 'Nutten Island', 1, 4], ['FTO', 'Fort Orange up the river', 1, 4],
    ['LIS', 'Long Island oyster beds', 1, 4],
  ],
  transport: [
    ['$FRY', 'The Breuckelen ferry', 0.5, 3], ['$SLP', 'A Hudson sloop', 0.5, 3], ['$CNO', 'A Lenape canoe', 0.5, 4],
  ],
};

export const links = [
  ['fort', 'canal'], ['fort', 'strand'], ['canal', 'strand'], ['canal', 'town'], ['strand', 'wall'], ['town', 'wall'],
  ['wall', 'farms'],
  ['$FRY', 'strand'], ['$FRY', 'BRK'], ['$FRY', 'LIS'], ['$SLP', 'FTO'], ['$SLP', 'STI'], ['$SLP', 'BGN'], ['$SLP', 'fort'],
  ['$CNO', 'NUT'], ['$CNO', 'HRL'], ['$CNO', 'FLT'], ['$CNO', 'farms'], ['$CNO', 'strand'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
