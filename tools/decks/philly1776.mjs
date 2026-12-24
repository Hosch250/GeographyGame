// Philadelphia (1776) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The largest city in the colonies the summer the Continental Congress declared independence: the State House,
// Franklin's city of libraries and fire companies, the Delaware wharves and the brick grid of Penn's plan.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Philadelphia1776Deck',
  title: 'Philadelphia',
  tripDays: 5,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.8 (mean 0.95, 1.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1776,
};

export const areas = {
  stateHouse: [
    ['STH', 'The State House', 0.5, 1], ['CNG', 'Congress in session', 0.5, 1, 'am'], ['DEC', 'Reading the Declaration', 0.5, 2],
    ['BEL', 'The State House bell', 0.5, 1], ['YRD', 'The State House yard', 0.5, 2],
  ],
  franklin: [
    ['FRK', 'Franklin Court', 0.5, 1], ['LIB', 'The Library Company', 0.5, 2], ['APS', 'The American Philosophical Society', 0.5, 2],
    ['PST', 'The post office', 0.5, 2], ['FIR', 'The Union Fire Company', 0.5, 2], ['ALM', 'Poor Richard\'s Almanack', 0.5, 1],
  ],
  taverns: [
    ['CTY', 'City Tavern', 0.5, 1, 'pm'], ['IND', 'The Indian King tavern', 0.5, 1, 'pm'], ['GRF', 'Graff House, Jefferson\'s lodgings', 0.5, 2],
    ['CRP', 'Carpenters\' Hall', 0.5, 1], ['COF', 'The London Coffee House', 0.5, 1],
  ],
  churches: [
    ['CHC', 'Christ Church', 0.5, 2], ['MTG', 'The Friends Meeting House', 0.5, 2], ['STP', 'St Peter\'s', 0.5, 1],
    ['MKV', 'Mikveh Israel', 0.5, 1], ['BUR', 'Christ Church burial ground', 0.5, 1], ['BTS', 'Betsy Ross\'s upholstery', 0.5, 1],
  ],
  wharves: [
    ['WHF', 'The Delaware wharves', 0.5, 1], ['MKT', 'The High Street market', 0.5, 1, 'am'], ['ELF', 'Elfreth\'s Alley', 0.5, 1],
    ['SHP', 'Shipyards', 0.5, 2], ['FRY', 'The Camden ferry', 0.5, 1], ['FLR', 'Flour for export', 0.5, 2],
  ],
  squares: [
    ['WSQ', 'Southeast Square', 0.5, 1], ['HSP', 'Pennsylvania Hospital', 0.5, 1], ['WAL', 'The Walnut Street jail', 0.5, 1],
    ['PRS', 'The printers\' row', 0.5, 2], ['CLG', 'The College of Philadelphia', 0.5, 1],
  ],
  dayTrips: [
    ['GER', 'Germantown', 1, 2], ['VFG', 'Valley Forge', 1, 2], ['FTM', 'Fort Mifflin', 1, 2],
    ['SCH', 'The Schuylkill falls', 1, 2], ['BRL', 'Burlington', 1, 2], ['TRT', 'Trenton', 1, 2], ['NCS', 'New Castle', 1, 2],
  ],
  brt: [['BRT', 'Bartram\'s Garden', 0.5, 1]],
  transport: [
    ['$FRY', 'A Delaware ferry', 0.5, 1], ['$CRG', 'A chaise', 0.5, 1], ['$STG', 'The stage wagon', 0.5, 1],
  ],
};

export const links = [
  ['CNG', 'APS'], ['DEC', 'LIB'], ['DEC', 'CRP'], ['BEL', 'GRF'], ['YRD', 'WAL'], ['DEC', 'WSQ'], ['FIR', 'MTG'],
  ['PST', 'CHC'], ['IND', 'CHC'], ['COF', 'MTG'], ['MTG', 'MKT'], ['BTS', 'ELF'], ['IND', 'MKT'], ['COF', 'FLR'],
  ['LIB', 'CRP'], ['FIR', 'IND'], ['$FRY', 'MKT'], ['$FRY', 'BRL'], ['$FRY', 'FTM'], ['$FRY', 'NCS'], ['$CRG', 'YRD'],
  ['$CRG', 'HSP'], ['$CRG', 'GER'], ['$CRG', 'BRT'], ['$CRG', 'SCH'], ['$STG', 'TRT'], ['$STG', 'VFG'], ['$STG', 'GER'],
  ['$STG', 'GRF'],
  // retune: transport lines and new links
  ['FIR', 'MKT'], ['PST', 'PRS'], ['IND', 'MTG'], ['STH', 'APS'], ['MKT', 'PRS'], ['BEL', 'APS'], ['FIR', 'PRS'],
  ['PST', 'MKT'], ['DEC', 'APS'], ['ALM', 'PRS'], ['COF', 'CHC'], ['YRD', 'APS'],
  // retune: transport lines and new links
  ['VFG', 'GRF'], ['BRT', 'HSP'], ['FTM', 'SHP'], ['SCH', 'GRF'], ['BRL', 'SHP'], ['TRT', 'SHP'], ['NCS', 'SHP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
