// Boston (1775) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Boston in the spring the war began, a peninsula joined to the mainland by a narrow neck: Faneuil Hall, the Old State
// House, the Old North Church's lanterns, Paul Revere's ride, Lexington and Concord, and the redcoats in the town.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Boston1775Deck',
  title: 'Boston',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.18, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1775,
};

export const areas = {
  townHouse: [
    ['OSH', 'The Town House', 0.5, 4], ['MAS', 'The site of the Massacre', 0.5, 4], ['FAN', 'Faneuil Hall', 0.5, 4],
    ['MKT', 'The market', 0.5, 4, 'am'], ['GRN', 'The Green Dragon Tavern', 0.5, 4, 'pm'], ['PRT', 'Edes and Gill, printers', 0.5, 4],
  ],
  northEnd: [
    ['ONC', 'The Old North Church', 0.5, 4], ['LNT', 'Two lanterns in the steeple', 0.5, 4, 'pm'], ['REV', 'Paul Revere\'s house', 0.5, 4],
    ['SLV', 'Revere\'s silver shop', 0.5, 4], ['CPH', 'Copp\'s Hill', 0.5, 3],
  ],
  wharves: [
    ['LWF', 'Long Wharf', 0.5, 4], ['GRF', 'Griffin\'s Wharf', 0.5, 4], ['TEA', 'Where the tea was dumped', 0.5, 4],
    ['RPW', 'The ropewalks', 0.5, 4], ['WAR', 'British warships', 0.5, 4],
  ],
  common: [
    ['CMN', 'Boston Common', 0.5, 4], ['RDC', 'Redcoat camp', 0.5, 4, 'am'], ['GRY', 'The Granary Burying Ground', 0.5, 4],
    ['KCH', 'King\'s Chapel', 0.5, 4], ['OSM', 'Old South Meeting House', 0.5, 4], ['LTR', 'The Liberty Tree', 0.5, 4],
  ],
  beaconHill: [
    ['HAN', 'John Hancock\'s house', 0.5, 4], ['BCN', 'The beacon', 0.5, 4], ['MLL', 'The Mill Pond', 0.5, 4],
    ['WSC', 'The West Church', 0.5, 4], ['NCK', 'Boston Neck fortifications', 0.5, 4],
  ],
  people: [
    ['SAD', 'Samuel Adams', 0.5, 4], ['JWR', 'Dr Joseph Warren', 0.5, 4], ['PHW', 'Phillis Wheatley\'s poems', 0.5, 4],
    ['SOL', 'Sons of Liberty meeting', 0.5, 4, 'pm'], ['CRR', 'A Committee of Correspondence letter', 0.5, 4], ['DAW', 'William Dawes', 0.5, 4],
  ],
  dayTrips: [
    ['LEX', 'Lexington Green', 1, 4], ['CON', 'Concord\'s North Bridge', 1, 4], ['BNK', 'Bunker Hill', 1, 4], ['CAM', 'Cambridge and Harvard', 1, 4],
    ['CHL', 'Charlestown', 1, 4], ['DOR', 'Dorchester Heights', 1, 4], ['MDF', 'Medford', 1, 2], ['SLM', 'Salem', 1, 4],
  ],
  transport: [
    ['$ROW', 'A rowboat across the Charles', 0.5, 4], ['$HRS', 'A horse', 0.5, 4], ['$STG', 'A stagecoach', 0.5, 4],
  ],
};

export const links = [
  ['townHouse', 'northEnd'], ['townHouse', 'wharves'], ['townHouse', 'common'], ['northEnd', 'wharves'], ['common', 'beaconHill'],
  ['people', 'townHouse'], ['people', 'northEnd'], ['beaconHill', 'townHouse'],
  ['$ROW', 'northEnd'], ['$ROW', 'CHL'], ['$ROW', 'CAM'], ['$ROW', 'BNK'], ['$HRS', 'LEX'], ['$HRS', 'CON'], ['$HRS', 'MDF'],
  ['$HRS', 'beaconHill'], ['$HRS', 'DOR'], ['$STG', 'SLM'], ['$STG', 'CAM'], ['$STG', 'common'], ['$STG', 'NCK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
