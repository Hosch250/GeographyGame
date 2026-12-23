// Sydney destination deck. Ferries from Circular Quay are transport across the harbour; trains from Central reach
// the Blue Mountains, the south coast, the Southern Highlands and the Hunter.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SydneyDeck',
  title: 'Sydney',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.72, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  circularQuay: [
    ['SYO', 'Sydney Opera House', 0.5, 3],
    ['HBC', 'Sydney Harbour Bridge climb', 0.5, 3],
    ['ROC', 'The Rocks markets & pubs', 0.5, 4],
    ['MCA', 'Museum of Contemporary Art', 0.5, 3],
  ],
  botanic: [
    ['RBG', "Royal Botanic Garden & Mrs Macquarie's Chair", 0.5, 3],
    ['AGN', 'Art Gallery of NSW', 0.5, 3],
  ],
  cbd: [
    ['QVB', 'Queen Victoria Building', 0.5, 3],
    ['HYP', "Hyde Park & St Mary's Cathedral", 0.5, 3],
    ['AUM', 'Australian Museum', 0.5, 3],
    ['TOW', 'Sydney Tower Eye', 0.5, 3],
  ],
  darlingHarbour: [
    ['DAR', 'Darling Harbour', 0.5, 3],
    ['AQU', 'SEA LIFE Sydney Aquarium', 0.5, 3],
    ['MAR', 'Australian National Maritime Museum', 0.5, 3],
    ['CHG', 'Chinese Garden of Friendship', 0.5, 3],
    ['CHT', 'Chinatown & Haymarket night market', 0.5, 3, 'pm'],
  ],
  fishMarket: [['FSM', 'Sydney Fish Market', 0.5, 3, 'am']],
  paddington: [
    ['PAD', 'Paddington & Oxford Street', 0.5, 3],
    ['SCG', 'Sydney Cricket Ground', 0.5, 2, 'pm'],
  ],
  newtown: [['NEW', 'Newtown street art & bars', 0.5, 3, 'pm']],
  bondi: [
    ['BON', 'Bondi Beach', 0.5, 3],
    ['BCW', 'Bondi to Coogee coastal walk', 0.5, 3],
    ['ICE', 'Bondi Icebergs pool', 0.5, 3],
  ],
  watsonsBay: [['WAT', 'Watsons Bay & The Gap', 0.5, 3]],
  manly: [
    ['MAN', 'Manly Beach', 0.5, 3],
    ['SHW', 'North Head & Shelly Beach snorkel', 0.5, 3],
  ],
  taronga: [['TAR', 'Taronga Zoo', 0.5, 3]],
  lunaPark: [['LUN', 'Luna Park', 0.5, 3, 'pm']],
  cockatoo: [['COC', 'Cockatoo Island', 0.5, 3]],
  parramatta: [['PAR', 'Parramatta', 0.5, 3]],
  whales: [['WSF', 'Whale-watching cruise', 0.5, 3, 'am']],
  airport: [['SYD', 'Sydney Airport', 0.5, 3]],
  laPerouse: [['LAP', 'La Perouse & Kamay Botany Bay', 0.5, 2]],
  palmBeach: [['PAL', 'Palm Beach & Barrenjoey lighthouse', 1, 3]],
  kuringgai: [['KUR', 'Ku-ring-gai Chase & Aboriginal rock art', 1, 3]],
  hawkesbury: [['HAW', 'Hawkesbury River cruise', 1, 3]],
  blueMountains: [
    ['BLM', 'Blue Mountains (Three Sisters, Scenic World)', 1, 3],
    ['JEN', 'Jenolan Caves', 1, 3],
  ],
  hunter: [
    ['HUN', 'Hunter Valley wineries', 1, 3],
    ['PST', 'Port Stephens dolphins & Stockton dunes', 1, 3],
  ],
  royalNational: [['RNP', 'Royal National Park', 1, 3]],
  southCoast: [
    ['KIA', 'Kiama & the Grand Pacific Drive', 1, 3],
    ['JER', 'Jervis Bay', 1, 3],
  ],
  highlands: [['SOU', 'Southern Highlands (Bowral)', 1, 3]],
  canberra: [['CAN', 'Canberra', 1, 3]],
  transport: [
    ['$FY', 'Sydney Ferries from Circular Quay', 0.5, 4],
    ['$CS', 'Trains from Central Station', 0.5, 4],
  ],
};

export const links = [
  // the harbour and the city
  ['RBG', 'SYO'], ['AGN', 'HYP'], ['ROC', 'TOW'], ['MCA', 'QVB'], ['DAR', 'QVB'], ['AQU', 'TOW'], ['FSM', 'MAR'],
  ['PAD', 'HYP'], ['PAD', 'BON'], ['WAT', 'ICE'], ['LUN', 'HBC'], ['LAP', 'SYD'], ['LAP', 'BCW'],
  ['WSF', 'ROC'], ['WSF', 'MAN'],
  ['$FY', 'circularQuay'], ['$FY', 'MAN'], ['$FY', 'TAR'], ['$FY', 'WAT'], ['$FY', 'COC'], ['$FY', 'PAR'],
  ['$FY', 'LUN'], ['$FY', 'DAR'],
  // north of the harbour
  ['PAL', 'MAN'], ['KUR', 'PAL'], ['HAW', 'KUR'],
  // trains and roads out
  ['$CS', 'CHT'], ['$CS', 'NEW'], ['$CS', 'SYD'], ['$CS', 'BLM'], ['$CS', 'HUN'], ['$CS', 'RNP'], ['$CS', 'KIA'],
  ['$CS', 'SOU'], ['$CS', 'PAR'],
  ['RNP', 'KIA'], ['SOU', 'CAN'], ['HAW', 'HUN'],
  // day tours pick up in the city and Parramatta
  ['BLM', 'PAR'], ['BLM', 'QVB'], ['JEN', 'QVB'], ['HUN', 'ROC'], ['PST', 'ROC'], ['RNP', 'SYD'], ['KIA', 'SYD'],
  ['CAN', 'SYD'], ['SOU', 'PAR'], ['KUR', 'MAN'], ['HAW', 'PAR'], ['JER', 'SYD'],
  // neighbouring districts on foot and by ferry
  ['botanic', 'circularQuay'], ['CHT', 'HYP'], ['NEW', 'PAD'], ['WAT', 'BON'], ['TAR', 'LUN'], ['COC', 'DAR'], ['FSM', 'DAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
