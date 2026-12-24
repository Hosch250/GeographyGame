// Boston (1775) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Boston in the spring the war began, a peninsula joined to the mainland by a narrow neck: Faneuil Hall, the Old State
// House, the Old North Church's lanterns, Paul Revere's ride, Lexington and Concord, and the redcoats in the town.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Boston1775Deck',
  title: 'Boston',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.9 (mean 0.96, 1.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1775,
};

export const areas = {
  townHouse: [
    ['OSH', 'The Town House', 0.5, 2], ['MAS', 'The site of the Massacre', 0.5, 2], ['FAN', 'Faneuil Hall', 0.5, 2],
    ['MKT', 'The market', 0.5, 1, 'am'], ['GRN', 'The Green Dragon Tavern', 0.5, 1, 'pm'], ['PRT', 'Edes and Gill, printers', 0.5, 2],
    ['BRS', 'The Brattle Street church', 0.5, 2],
  ],
  northEnd: [
    ['ONC', 'The Old North Church', 0.5, 1], ['LNT', 'Two lanterns in the steeple', 0.5, 2, 'pm'], ['REV', 'Paul Revere\'s house', 0.5, 2],
    ['SLV', 'Revere\'s silver shop', 0.5, 2], ['CPH', 'Copp\'s Hill', 0.5, 2],
  ],
  wharves: [
    ['LWF', 'Long Wharf', 0.5, 2], ['GRF', 'Griffin\'s Wharf', 0.5, 1], ['TEA', 'Where the tea was dumped', 0.5, 1],
    ['RPW', 'The ropewalks', 0.5, 1], ['WAR', 'British warships', 0.5, 1],
  ],
  common: [
    ['CMN', 'Boston Common', 0.5, 2], ['RDC', 'Redcoat camp', 0.5, 1, 'am'], ['GRY', 'The Granary Burying Ground', 0.5, 2],
    ['KCH', 'King\'s Chapel', 0.5, 2], ['OSM', 'Old South Meeting House', 0.5, 2], ['LTR', 'The Liberty Tree', 0.5, 2],
    ['PVH', 'The Province House', 0.5, 2],
  ],
  beaconHill: [
    ['HAN', 'John Hancock\'s house', 0.5, 1], ['BCN', 'The beacon', 0.5, 2], ['MLL', 'The Mill Pond', 0.5, 1],
    ['WSC', 'The West Church', 0.5, 1], ['NCK', 'Boston Neck fortifications', 0.5, 2],
  ],
  people: [
    ['SAD', 'Samuel Adams', 0.5, 2], ['JWR', 'Dr Joseph Warren', 0.5, 2], ['PHW', 'Phillis Wheatley\'s poems', 0.5, 2],
    ['SOL', 'Sons of Liberty meeting', 0.5, 1, 'pm'], ['CRR', 'A Committee of Correspondence letter', 0.5, 2], ['DAW', 'William Dawes', 0.5, 2],
  ],
  dayTrips: [
    ['LEX', 'Lexington Green', 1, 2], ['CON', 'Concord\'s North Bridge', 1, 2], ['CAM', 'Cambridge and Harvard', 1, 2],
    ['DOR', 'Dorchester Heights', 1, 2], ['MDF', 'Medford', 1, 2], ['SLM', 'Salem', 1, 2],
  ],
  bnk: [['BNK', 'Bunker Hill', 0.5, 1]],
  chl: [['CHL', 'Charlestown', 0.5, 1]],
  harbourFort: [
    ['CAW', 'Castle William', 0.5, 1],
  ],
  roxbury: [
    ['RXB', 'The Roxbury meetinghouse', 0.5, 1],
  ],
  prospect: [
    ['PSH', 'Prospect Hill', 0.5, 1],
  ],
  transport: [
    ['$ROW', 'A rowboat across the Charles', 0.5, 2], ['$HRS', 'A horse', 0.5, 2], ['$STG', 'A stagecoach', 0.5, 1],
  ],
};

export const links = [
  ['GRN', 'SLV'], ['FAN', 'REV'], ['MKT', 'LWF'], ['MAS', 'GRF'], ['PRT', 'KCH'], ['MAS', 'OSM'], ['REV', 'LWF'],
  ['SLV', 'TEA'], ['GRY', 'HAN'], ['KCH', 'BCN'], ['CRR', 'OSH'], ['SOL', 'GRN'], ['SOL', 'REV'], ['CRR', 'SLV'],
  ['BCN', 'PRT'], ['MLL', 'GRN'], ['$ROW', 'CPH'], ['$ROW', 'CHL'], ['$ROW', 'CAM'], ['$ROW', 'BNK'], ['$HRS', 'LEX'],
  ['$HRS', 'CON'], ['$HRS', 'MDF'], ['$HRS', 'NCK'], ['$HRS', 'DOR'], ['$STG', 'SLM'], ['$STG', 'CAM'], ['$STG', 'LTR'],
  ['$STG', 'NCK'],
  // retune: transport lines and new links
  ['MAS', 'CRR'], ['PRT', 'JWR'], ['PRT', 'PHW'], ['OSH', 'SAD'], ['NCK', 'DAW'], ['MAS', 'SAD'], ['OSH', 'JWR'],
  ['RPW', 'RDC'], ['MAS', 'JWR'], ['PRT', 'SAD'], ['PRT', 'CRR'], ['KCH', 'PHW'],
  // retune: transport lines and new links
  ['LEX', 'NCK'], ['CON', 'NCK'], ['BNK', 'CPH'], ['CHL', 'CPH'], ['DOR', 'NCK'], ['MDF', 'CPH'], ['SLM', 'CPH'],
  // retune: transport lines and new links
  ['CAW', '$ROW'], ['CAW', 'LWF'], ['RXB', 'NCK'], ['RXB', 'DOR'], ['RXB', '$HRS'], ['PSH', 'CHL'], ['PSH', 'CAM'],
  ['PSH', 'MDF'], ['PSH', '$HRS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
