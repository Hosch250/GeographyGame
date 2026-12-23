// San Francisco (1849) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The gold rush boomtown that grew from a few hundred people to tens of thousands in a year: abandoned ships in the
// cove, Portsmouth Square's gambling halls, tents on the sand hills, and the riverboats to the goldfields.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SanFrancisco1849Deck',
  title: 'San Francisco',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.19, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1849,
};

export const areas = {
  plaza: [
    ['PSQ', 'Portsmouth Square', 0.5, 4], ['ELD', 'The El Dorado gambling hall', 0.5, 4, 'pm'], ['PKR', 'The Parker House', 0.5, 4],
    ['ALC', 'The alcalde\'s office', 0.5, 4], ['EXP', 'Express office for gold', 0.5, 4, 'am'], ['NWS', 'The Alta California newspaper', 0.5, 4],
  ],
  cove: [
    ['YBC', 'Yerba Buena Cove', 0.5, 4], ['SHP', 'Abandoned ships', 0.5, 4], ['NIA', 'The Niantic storeship', 0.5, 4],
    ['LWF', 'Long Wharf', 0.5, 4], ['AUC', 'Goods auctions', 0.5, 4, 'am'], ['SMP', 'Steamer day', 0.5, 4],
  ],
  streets: [
    ['MNT', 'Montgomery Street', 0.5, 4], ['MUD', 'Mud in the streets', 0.5, 4], ['LVR', 'A dry goods store', 0.5, 4],
    ['BNK', 'Gold dust bankers', 0.5, 4], ['ASY', 'The assay office', 0.5, 4], ['RST', 'A Chinese restaurant', 0.5, 4],
  ],
  hills: [
    ['TEL', 'Telegraph Hill signal', 0.5, 4, 'am'], ['HPV', 'Happy Valley tents', 0.5, 4], ['CHL', 'Little Chile', 0.5, 4],
    ['SYD', 'Sydney-Town', 0.5, 4, 'pm'], ['RHL', 'Rincon Hill', 0.5, 4],
  ],
  mission: [
    ['MSS', 'Mission Dolores', 0.5, 4], ['PLK', 'The plank road', 0.5, 4], ['BUL', 'Bull and bear fights', 0.5, 3, 'pm'],
    ['RNC', 'Rancho lands', 0.5, 4], ['WSH', 'Washerwoman\'s Lagoon', 0.5, 4],
  ],
  presidio: [
    ['PRS', 'The Presidio', 0.5, 4], ['GGT', 'The Golden Gate', 0.5, 3, 'pm'], ['FRT', 'Fort Point\'s old castillo', 0.5, 4],
    ['BCH', 'Ocean beach', 0.5, 4], ['SNH', 'The sand hills', 0.5, 4],
  ],
  dayTrips: [
    ['SAC', 'Sacramento', 1, 4], ['STK', 'Stockton', 1, 3], ['SMT', 'Sutter\'s Mill', 1, 4], ['ALZ', 'Alcatraz island', 1, 4],
    ['SAU', 'Sausalito water', 1, 3], ['MTD', 'Mount Diablo', 1, 4], ['SJS', 'San Jose', 1, 3], ['OAK', 'The oak groves across the bay', 1, 4],
  ],
  transport: [
    ['$RVB', 'A Sacramento riverboat', 0.5, 4], ['$WHL', 'A whaleboat', 0.5, 4], ['$MUL', 'A mule', 0.5, 4],
  ],
};

export const links = [
  ['plaza', 'cove'], ['plaza', 'streets'], ['cove', 'streets'], ['plaza', 'hills'], ['streets', 'hills'], ['streets', 'mission'],
  ['mission', 'presidio'], ['hills', 'presidio'],
  ['$RVB', 'cove'], ['$RVB', 'SAC'], ['$RVB', 'STK'], ['$RVB', 'SMT'], ['$WHL', 'cove'], ['$WHL', 'ALZ'], ['$WHL', 'SAU'],
  ['$WHL', 'OAK'], ['$MUL', 'mission'], ['$MUL', 'SJS'], ['$MUL', 'MTD'], ['$MUL', 'SMT'], ['$MUL', 'presidio'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
