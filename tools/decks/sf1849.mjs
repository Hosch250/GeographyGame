// San Francisco (1849) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The gold rush boomtown that grew from a few hundred people to tens of thousands in a year: abandoned ships in the
// cove, Portsmouth Square's gambling halls, tents on the sand hills, and the riverboats to the goldfields.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SanFrancisco1849Deck',
  title: 'San Francisco',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.92, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1849,
};

export const areas = {
  plaza: [
    ['PSQ', 'Portsmouth Square', 0.5, 2], ['ELD', 'The El Dorado gambling hall', 0.5, 1, 'pm'], ['PKR', 'The Parker House', 0.5, 2],
    ['ALC', 'The alcalde\'s office', 0.5, 2], ['EXP', 'Express office for gold', 0.5, 1, 'am'], ['NWS', 'The Alta California newspaper', 0.5, 2],
    ['CHO', 'The City Hotel', 0.5, 2],
    ['CUS', 'The old adobe custom house', 0.5, 2],
    ['SFH', 'The St. Francis Hotel', 0.5, 2],
  ],
  cove: [
    ['YBC', 'Yerba Buena Cove', 0.5, 2], ['SHP', 'Abandoned ships', 0.5, 2], ['NIA', 'The Niantic storeship', 0.5, 2],
    ['LWF', 'Long Wharf', 0.5, 2], ['AUC', 'Goods auctions', 0.5, 1, 'am'], ['SMP', 'Steamer day', 0.5, 2],
    ['CLK', 'Clark\'s Point', 0.5, 2],
    ['GOA', 'Goat Island', 0.5, 2],
  ],
  streets: [
    ['MNT', 'Montgomery Street', 0.5, 1], ['MUD', 'Mud in the streets', 0.5, 2], ['LVR', 'A dry goods store', 0.5, 2],
    ['BNK', 'Gold dust bankers', 0.5, 2], ['ASY', 'The assay office', 0.5, 2], ['RST', 'A Chinese restaurant', 0.5, 2],
  ],
  hills: [
    ['TEL', 'Telegraph Hill signal', 0.5, 1, 'am'], ['HPV', 'Happy Valley tents', 0.5, 1], ['CHL', 'Little Chile', 0.5, 2],
    ['SYD', 'Sydney-Town', 0.5, 1, 'pm'], ['RHL', 'Rincon Hill', 0.5, 2],
  ],
  mission: [
    ['MSS', 'Mission Dolores', 0.5, 1], ['PLK', 'The plank road', 0.5, 2], ['BUL', 'Bull and bear fights', 0.5, 1, 'pm'],
    ['RNC', 'Rancho lands', 0.5, 1], ['WSH', 'Washerwoman\'s Lagoon', 0.5, 2],
  ],
  presidio: [
    ['PRS', 'The Presidio', 0.5, 1], ['GGT', 'The Golden Gate', 0.5, 1, 'pm'], ['FRT', 'Fort Point\'s old castillo', 0.5, 1],
    ['BCH', 'Ocean beach', 0.5, 1], ['SNH', 'The sand hills', 0.5, 2],
  ],
  dayTrips: [
    ['SAC', 'Sacramento', 1, 2], ['STK', 'Stockton', 1, 2], ['SMT', 'Sutter\'s Mill', 1, 2], 
    ['SAU', 'Sausalito water', 1, 2], ['MTD', 'Mount Diablo', 1, 2], ['SJS', 'San Jose', 1, 2], ['OAK', 'The oak groves across the bay', 1, 2],
    ['BEN', 'Benicia', 1, 2],
  ],
  alz: [['ALZ', 'Alcatraz island', 1, 1]],
  transport: [
    ['$RVB', 'A Sacramento riverboat', 0.5, 1], ['$WHL', 'A whaleboat', 0.5, 1], ['$MUL', 'A mule', 0.5, 2],
  ],
};

export const links = [
  ['EXP', 'NIA'], ['ELD', 'AUC'], ['PSQ', 'RST'], ['EXP', 'MUD'], ['NIA', 'BNK'], ['AUC', 'LVR'], ['NWS', 'CHL'],
  ['PKR', 'SYD'], ['RST', 'CHL'], ['BNK', 'SYD'], ['MUD', 'PLK'], ['RST', 'WSH'], ['BUL', 'SNH'], ['WSH', 'PRS'],
  ['CHL', 'SNH'], ['TEL', 'PRS'], ['$RVB', 'SHP'], ['$RVB', 'SAC'], ['$RVB', 'STK'], ['$RVB', 'SMT'], ['$WHL', 'NIA'],
  ['$WHL', 'ALZ'], ['$WHL', 'SAU'], ['$WHL', 'OAK'], ['$MUL', 'PLK'], ['$MUL', 'SJS'], ['$MUL', 'MTD'], ['$MUL', 'SMT'],
  ['$MUL', 'SNH'],
  // retune: transport lines and new links
  ['ALC', 'RST'], ['ELD', 'RST'], ['PKR', 'RST'], ['EXP', 'ASY'], ['ELD', 'MUD'], ['EXP', 'BNK'], ['PKR', 'CHL'],
  ['PKR', 'MUD'], ['PSQ', 'MUD'], ['ALC', 'CHL'], ['PSQ', 'CHL'], ['NWS', 'MUD'],
  // retune: transport lines and new links
  ['SAC', 'TEL'], ['STK', 'RHL'], ['ALZ', 'TEL'], ['SAU', 'FRT'], ['MTD', 'RHL'], ['SJS', 'RNC'], ['OAK', 'RHL'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ALC', 'RST'], ['ELD', 'RST'], ['PKR', 'RST'], ['EXP', 'ASY'], ['ELD', 'MUD'], ['EXP', 'BNK'], ['PKR', 'CHL'], ['PKR', 'MUD'],
  ['PSQ', 'MUD'], ['ALC', 'CHL'], ['PSQ', 'CHL'], ['NWS', 'MUD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
