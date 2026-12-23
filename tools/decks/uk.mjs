// United Kingdom destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Heathrow (LHR), Manchester (MAA) and Edinburgh (EDI) are the hubs; National Rail joins the cities, the Caledonian Sleeper runs to the Highlands, and a ferry or flight reaches Belfast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UkDeck',
  title: 'United Kingdom',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.77, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  london: [
    ['LHR', 'Heathrow Airport', 0.5, 3],
    ['BIG', 'Big Ben and Westminster', 0.5, 3],
    ['TOW', 'Tower of London', 0.5, 3],
    ['BMU', 'British Museum', 0.5, 3],
    ['BUC', 'Buckingham Palace', 0.5, 3],
    ['EYE', 'London Eye', 0.5, 3],
    ['SHO', 'West End show', 0.5, 3, 'pm'],
    ['TEA', 'Afternoon tea', 0.5, 3, 'pm'],
    ['BOR', 'Borough Market', 0.5, 3, 'am'],
    ['GRE', 'Greenwich', 0.5, 3],
    ['WBS', 'Harry Potter studio tour', 0.5, 3],
    ['KEW', 'Kew Gardens', 0.5, 3],
  ],
  southOfEngland: [
    ['WIN', 'Windsor Castle', 0.5, 3],
    ['STO', 'Stonehenge', 1, 3],
    ['BAT', 'Bath', 1, 4],
    ['OXF', 'Oxford', 1, 4],
    ['CAB', 'Cambridge', 1, 4],
    ['CTS', 'The Cotswolds', 1, 4],
    ['BRI', 'Brighton', 1, 4],
    ['CAN', 'Canterbury', 1, 4],
    ['DOV', 'White Cliffs of Dover', 1, 3],
    ['SDS', 'Seven Sisters', 1, 3],
    ['JUR', 'Jurassic Coast and Durdle Door', 1, 3],
    ['CRN', 'Cornwall\'s St Ives', 1, 4],
    ['MIN', 'Minack Theatre', 0.5, 3, 'pm'],
    ['EDP', 'Eden Project', 1, 3],
  ],
  midlandsAndTheNorth: [
    ['STR', 'Stratford-upon-Avon', 1, 3],
    ['WAR', 'Warwick Castle', 1, 3],
    ['MAN', 'Manchester', 1, 3],
    ['OLD', 'Old Trafford', 0.5, 3],
    ['LIV', 'Liverpool and the Beatles', 1, 3],
    ['YOR', 'York', 1, 4],
    ['YKD', 'Yorkshire Dales', 1, 3],
    ['LAK', 'Lake District', 1, 3],
    ['HAD', 'Hadrian\'s Wall', 1, 3],
    ['DUR', 'Durham Cathedral', 1, 3],
    ['PDK', 'Peak District', 1, 3],
    ['CHT', 'Chatsworth House', 1, 3],
    ['MAA', 'Manchester Airport', 0.5, 3],
  ],
  wales: [
    ['CDF', 'Cardiff Castle', 1, 3],
    ['SNO', 'Snowdonia', 1, 3],
    ['CON', 'Conwy Castle', 1, 3],
    ['PEM', 'Pembrokeshire Coast', 1, 3],
  ],
  scotland: [
    ['EDI', 'Edinburgh Airport', 0.5, 3],
    ['EDC', 'Edinburgh Castle', 0.5, 4],
    ['RYM', 'Royal Mile', 0.5, 3],
    ['ART', 'Arthur\'s Seat', 0.5, 3, 'am'],
    ['GLA', 'Glasgow', 1, 4],
    ['STI', 'Stirling Castle', 1, 3],
    ['STA', 'St Andrews', 1, 3],
    ['LOM', 'Loch Lomond', 1, 3],
    ['GLC', 'Glencoe', 1, 3],
    ['NES', 'Loch Ness', 1, 3],
    ['SKY', 'Isle of Skye', 1, 3],
    ['GFV', 'Glenfinnan Viaduct', 1, 3],
    ['WHI', 'Speyside whisky', 1, 3],
  ],
  northernIreland: [
    ['BEL', 'Belfast\'s Titanic Quarter', 1, 3],
    ['GCW', 'Giant\'s Causeway', 1, 3],
    ['DAR', 'Dark Hedges', 0.5, 3],
  ],
  experiences: [
    ['PUB', 'Pub quiz', 0.5, 3, 'pm'],
    ['FIS', 'Fish and chips by the sea', 0.5, 3],
  ],
  transport: [
    ['$TUB', 'The Tube', 0.5, 3],
    ['$TRN', 'National Rail', 0.5, 3],
    ['$CAL', 'Caledonian Sleeper', 0.5, 3],
    ['$JAC', 'Jacobite steam train', 0.5, 3],
    ['$CAR', 'Rental car', 0.5, 3],
  ],
};

export const links = [
  // London
  ['LHR', 'KEW'], ['KEW', 'BIG'], ['BIG', 'EYE'], ['EYE', 'BOR'], ['BOR', 'TOW'], ['TOW', 'GRE'], ['BIG', 'BUC'],
  ['BUC', 'TEA'], ['TEA', 'SHO'], ['SHO', 'BMU'], ['LHR', 'WBS'],
  // the south of England
  ['LHR', 'WIN'], ['WIN', 'OXF'], ['OXF', 'CTS'], ['CTS', 'BAT'], ['BAT', 'STO'], ['STO', 'JUR'], ['JUR', 'CRN'],
  ['CRN', 'MIN'], ['CRN', 'EDP'], ['BMU', 'CAB'], ['GRE', 'CAN'], ['CAN', 'DOV'], ['DOV', 'SDS'], ['SDS', 'BRI'],
  // the Midlands and the north
  ['CTS', 'STR'], ['STR', 'WAR'], ['WAR', 'CHT'], ['CHT', 'PDK'], ['PDK', 'MAN'], ['MAN', 'OLD'], ['MAN', 'MAA'],
  ['MAN', 'LIV'], ['MAN', 'YOR'], ['YOR', 'YKD'], ['YKD', 'LAK'], ['LAK', 'HAD'], ['HAD', 'DUR'], ['DUR', 'YOR'],
  ['CAB', 'YOR'],
  // Wales
  ['BAT', 'CDF'], ['CDF', 'PEM'], ['PEM', 'SNO'], ['SNO', 'CON'], ['CON', 'LIV'],
  // Scotland
  ['EDI', 'EDC'], ['EDC', 'RYM'], ['RYM', 'ART'], ['EDI', 'STI'], ['STI', 'GLA'], ['GLA', 'LOM'], ['LOM', 'GLC'],
  ['GLC', 'GFV'], ['GFV', 'SKY'], ['GLC', 'NES'], ['NES', 'WHI'], ['EDC', 'STA'], ['HAD', 'EDC'], ['STA', 'WHI'],
  // Northern Ireland
  ['BEL', 'DAR'], ['DAR', 'GCW'], ['GLA', 'BEL'],
  // experiences
  ['PUB', 'SHO'], ['FIS', 'BRI'],
  // transport
  ['$TUB', 'BIG'], ['$TUB', 'TOW'], ['$TUB', 'BMU'], ['$TUB', 'LHR'], ['$TUB', 'GRE'], ['$TRN', 'BIG'],
  ['$TRN', 'BAT'], ['$TRN', 'OXF'], ['$TRN', 'CAB'], ['$TRN', 'YOR'], ['$TRN', 'MAN'], ['$TRN', 'EDC'],
  ['$TRN', 'GLA'], ['$TRN', 'BRI'], ['$TRN', 'CAN'], ['$CAL', 'BMU'], ['$CAL', 'EDC'], ['$CAL', 'GLC'],
  ['$CAL', 'NES'], ['$JAC', 'GFV'], ['$JAC', 'SKY'], ['$CAR', 'CTS'], ['$CAR', 'LAK'], ['$CAR', 'SNO'],
  ['$CAR', 'SKY'], ['$CAR', 'CRN'], ['$CAR', 'YKD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
