// Philadelphia (1776) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The largest city in the colonies the summer the Continental Congress declared independence: the State House,
// Franklin's city of libraries and fire companies, the Delaware wharves and the brick grid of Penn's plan.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Philadelphia1776Deck',
  title: 'Philadelphia',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.6 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1776,
};

export const areas = {
  stateHouse: [
    ['STH', 'The State House', 0.5, 4], ['CNG', 'Congress in session', 0.5, 3, 'am'], ['DEC', 'Reading the Declaration', 0.5, 4],
    ['BEL', 'The State House bell', 0.5, 4], ['YRD', 'The State House yard', 0.5, 4],
  ],
  franklin: [
    ['FRK', 'Franklin Court', 0.5, 4], ['LIB', 'The Library Company', 0.5, 4], ['APS', 'The American Philosophical Society', 0.5, 4],
    ['PST', 'The post office', 0.5, 4], ['FIR', 'The Union Fire Company', 0.5, 4], ['ALM', 'Poor Richard\'s Almanack', 0.5, 4],
  ],
  taverns: [
    ['CTY', 'City Tavern', 0.5, 4, 'pm'], ['IND', 'The Indian King tavern', 0.5, 4, 'pm'], ['GRF', 'Graff House, Jefferson\'s lodgings', 0.5, 4],
    ['CRP', 'Carpenters\' Hall', 0.5, 3], ['COF', 'The London Coffee House', 0.5, 4],
  ],
  churches: [
    ['CHC', 'Christ Church', 0.5, 4], ['MTG', 'The Friends Meeting House', 0.5, 4], ['STP', 'St Peter\'s', 0.5, 4],
    ['MKV', 'Mikveh Israel', 0.5, 4], ['BUR', 'Christ Church burial ground', 0.5, 4], ['BTS', 'Betsy Ross\'s upholstery', 0.5, 4],
  ],
  wharves: [
    ['WHF', 'The Delaware wharves', 0.5, 4], ['MKT', 'The High Street market', 0.5, 3, 'am'], ['ELF', 'Elfreth\'s Alley', 0.5, 4],
    ['SHP', 'Shipyards', 0.5, 4], ['FRY', 'The Camden ferry', 0.5, 4], ['FLR', 'Flour for export', 0.5, 4],
  ],
  squares: [
    ['WSQ', 'Southeast Square', 0.5, 3], ['HSP', 'Pennsylvania Hospital', 0.5, 3], ['WAL', 'The Walnut Street jail', 0.5, 3],
    ['PRS', 'The printers\' row', 0.5, 3], ['CLG', 'The College of Philadelphia', 0.5, 3],
  ],
  dayTrips: [
    ['GER', 'Germantown', 1, 3], ['VFG', 'Valley Forge', 1, 3], ['BRT', 'Bartram\'s Garden', 1, 3], ['FTM', 'Fort Mifflin', 1, 3],
    ['SCH', 'The Schuylkill falls', 1, 3], ['BRL', 'Burlington', 1, 3], ['TRT', 'Trenton', 1, 3], ['NCS', 'New Castle', 1, 3],
  ],
  transport: [
    ['$FRY', 'A Delaware ferry', 0.5, 3], ['$CRG', 'A chaise', 0.5, 4], ['$STG', 'The stage wagon', 0.5, 3],
  ],
};

export const links = [
  ['stateHouse', 'franklin'], ['stateHouse', 'taverns'], ['stateHouse', 'squares'], ['franklin', 'churches'], ['taverns', 'churches'],
  ['churches', 'wharves'], ['taverns', 'wharves'], ['franklin', 'taverns'],
  ['$FRY', 'wharves'], ['$FRY', 'BRL'], ['$FRY', 'FTM'], ['$FRY', 'NCS'], ['$CRG', 'stateHouse'], ['$CRG', 'squares'], ['$CRG', 'GER'],
  ['$CRG', 'BRT'], ['$CRG', 'SCH'], ['$STG', 'TRT'], ['$STG', 'VFG'], ['$STG', 'GER'], ['$STG', 'taverns'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
