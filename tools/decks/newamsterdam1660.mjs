// New Amsterdam (1660) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Dutch town on the tip of Manhattan four years before the English took it, as drawn on the Castello Plan: Fort
// Amsterdam, the Heeren Gracht canal, the wall on Wall Street, Peter Stuyvesant's farm, and the fur trade.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NewAmsterdam1660Deck',
  title: 'New Amsterdam',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.6 (mean 1.53, 1.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1660,
};

export const areas = {
  fort: [
    ['FRT', 'Fort Amsterdam', 0.5, 1], ['CHR', 'St Nicholas church in the fort', 0.5, 1], ['GOV', 'Stuyvesant\'s house', 0.5, 2],
    ['WML', 'The windmill', 0.5, 2], ['BWL', 'The Bowling Green parade ground', 0.5, 1, 'am'],
  ],
  canal: [
    ['HGR', 'The Heeren Gracht', 0.5, 2], ['STH', 'The Stadt Huys', 0.5, 2], ['TAV', 'A tavern', 0.5, 1, 'pm'],
    ['BRW', 'A brewery', 0.5, 1], ['WHS', 'Warehouses on the strand', 0.5, 2], ['BRG', 'The canal bridge', 0.5, 2],
  ],
  strand: [
    ['STR', 'The East River strand', 0.5, 2], ['WHF', 'The wharf', 0.5, 2], ['FUR', 'Beaver pelts for Amsterdam', 0.5, 2],
    ['WMP', 'Wampum as money', 0.5, 2], ['MKT', 'The market', 0.5, 1, 'am'], ['SHP', 'A ship from Holland', 0.5, 2],
  ],
  wall: [
    ['WAL', 'The wall', 0.5, 1], ['LGT', 'The land gate', 0.5, 1], ['WTG', 'The water gate', 0.5, 2],
    ['BRD', 'The Breede Wegh', 0.5, 2], ['GRD', 'The rattle watch', 0.5, 1, 'pm'],
  ],
  town: [
    ['HSE', 'Step-gabled houses', 0.5, 2], ['GDN', 'Kitchen gardens', 0.5, 2], ['SCH', 'The Latin school', 0.5, 2],
    ['SYN', 'The Jewish community', 0.5, 2], ['MSC', 'Music in the tavern', 0.5, 1, 'pm'], ['KLV', 'Kolf on the ice', 0.5, 2],
  ],
  farms: [
    ['BWR', 'Stuyvesant\'s bouwerij', 0.5, 2], ['CLC', 'The Collect Pond', 0.5, 2], ['FRS', 'Free Black farms', 0.5, 1],
    ['ORC', 'Orchards', 0.5, 1], ['LNP', 'The Lenape trail', 0.5, 2],
  ],
  dayTrips: [
    ['HRL', 'Nieuw Haarlem', 1, 2], ['FLT', 'Vlissingen', 1, 2], ['STI', 'Staten Island', 1, 2],
    ['BGN', 'Bergen across the river', 1, 2], ['FTO', 'Fort Orange up the river', 1, 2],
    ['LIS', 'Long Island oyster beds', 1, 2],
  ],
  brk: [['BRK', 'Breuckelen', 0.5, 1]],
  nut: [['NUT', 'Nutten Island', 0.5, 1]],
  transport: [
    ['$FRY', 'The Breuckelen ferry', 0.5, 1], ['$SLP', 'A Hudson sloop', 0.5, 1], ['$CNO', 'A Lenape canoe', 0.5, 2],
  ],
};

export const links = [
  ['GOV', 'BRG'], ['BWL', 'TAV'], ['GOV', 'FUR'], ['CHR', 'MKT'], ['WHS', 'FUR'], ['STH', 'MKT'], ['TAV', 'MSC'],
  ['HGR', 'SYN'], ['STR', 'GRD'], ['MKT', 'WTG'], ['SYN', 'GRD'], ['GDN', 'BRD'], ['WAL', 'LNP'], ['WTG', 'CLC'],
  ['$FRY', 'SHP'], ['$FRY', 'BRK'], ['$FRY', 'LIS'], ['$SLP', 'FTO'], ['$SLP', 'STI'], ['$SLP', 'BGN'], ['$SLP', 'WML'],
  ['$CNO', 'NUT'], ['$CNO', 'HRL'], ['$CNO', 'FLT'], ['$CNO', 'LNP'], ['$CNO', 'SHP'], ['LNP', 'HRL'],
  // retune: transport lines and new links
  ['TAV', 'SCH'], ['TAV', 'HSE'], ['HGR', 'MSC'], ['WHS', 'WMP'], ['STH', 'FUR'], ['BRG', 'FUR'], ['GRD', 'MSC'],
  ['TAV', 'GRD'], ['WHS', 'MKT'], ['WHS', 'WHF'], ['GRD', 'SCH'], ['BRW', 'MSC'],
  // retune: transport lines and new links
  ['BRK', 'SHP'], ['FLT', 'BWR'], ['STI', 'SHP'], ['BGN', 'WML'], ['NUT', 'GOV'], ['FTO', 'SHP'], ['LIS', 'SHP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
