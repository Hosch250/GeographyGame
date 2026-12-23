// USA destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// JFK, Dulles (IAD), Atlanta (ATL), Orlando (MCO), O'Hare (ORD), Las Vegas (LSA) and LAX are the hubs; Amtrak and rental cars join neighbouring regions, and domestic flights cross the country.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UsaDeck',
  title: 'USA',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.78, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  newYork: [
    ['JFK', 'JFK Airport', 0.5, 3],
    ['LIB', 'Statue of Liberty', 0.5, 3],
    ['CPK', 'Central Park', 0.5, 3],
    ['TIM', 'Times Square and Broadway', 0.5, 3, 'pm'],
    ['MET', 'The Met', 0.5, 3],
    ['BRB', 'Brooklyn Bridge', 0.5, 3],
  ],
  northeast: [
    ['BOS', 'Boston\'s Freedom Trail', 1, 3],
    ['NIA', 'Niagara Falls', 1, 3],
    ['PHI', 'Philadelphia', 1, 3],
    ['ACA', 'Acadia National Park', 1, 3],
    ['CAP', 'Cape Cod', 1, 3],
    ['NEF', 'New England fall foliage', 1, 3],
  ],
  washingtonDC: [
    ['IAD', 'Dulles Airport', 0.5, 3],
    ['MAL', 'National Mall', 0.5, 3],
    ['SMI', 'Smithsonian museums', 0.5, 3],
  ],
  south: [
    ['NOL', 'New Orleans', 1, 3],
    ['NAS', 'Nashville honky-tonks', 1, 3],
    ['MEM', 'Memphis and Graceland', 1, 3],
    ['SMK', 'Great Smoky Mountains', 1, 3],
    ['SAV', 'Savannah', 1, 3],
    ['CHS', 'Charleston', 1, 3],
    ['ATL', 'Atlanta Airport', 0.5, 3],
  ],
  florida: [
    ['MCO', 'Orlando Airport', 0.5, 3],
    ['WDW', 'Walt Disney World', 1, 3],
    ['UNI', 'Universal Orlando', 1, 3],
    ['KSC', 'Kennedy Space Center', 1, 3],
    ['MIA', 'Miami Beach', 1, 3],
    ['EVE', 'Everglades', 1, 3],
    ['KEY', 'Key West', 1, 3],
  ],
  midwest: [
    ['ORD', 'O\'Hare Airport', 0.5, 3],
    ['CHI', 'Chicago', 1, 3],
    ['RUS', 'Mount Rushmore', 1, 3],
    ['BAD', 'Badlands', 1, 3],
  ],
  texasAndTheSouthwest: [
    ['SAA', 'San Antonio\'s River Walk and the Alamo', 1, 3],
    ['AUS', 'Austin live music', 0.5, 3, 'pm'],
    ['SFE', 'Santa Fe', 1, 3],
    ['WHS', 'White Sands', 1, 3],
    ['MON', 'Monument Valley', 1, 3],
    ['SED', 'Sedona', 1, 3],
    ['GCN', 'Grand Canyon', 1, 3],
    ['ANT', 'Antelope Canyon', 1, 3],
    ['LAS', 'Las Vegas Strip', 0.5, 3, 'pm'],
    ['LSA', 'Las Vegas Airport', 0.5, 3],
  ],
  rockiesAndUtah: [
    ['YEL', 'Yellowstone', 1, 3],
    ['GTE', 'Grand Teton', 1, 3],
    ['ZIO', 'Zion', 1, 3],
    ['ARC', 'Arches', 1, 3],
    ['BRY', 'Bryce Canyon', 1, 3],
    ['RMN', 'Rocky Mountain National Park', 1, 3],
    ['GLA', 'Glacier National Park', 1, 3],
  ],
  california: [
    ['LAX', 'Los Angeles Airport', 0.5, 3],
    ['HOL', 'Hollywood', 0.5, 3],
    ['SMO', 'Santa Monica Pier', 0.5, 3],
    ['DIS', 'Disneyland', 1, 4],
    ['SFO', 'San Francisco\'s Golden Gate', 1, 3],
    ['ALC', 'Alcatraz', 0.5, 4],
    ['YOS', 'Yosemite', 1, 3],
    ['BIG', 'Big Sur', 1, 4],
    ['NAP', 'Napa Valley', 1, 3],
    ['DEA', 'Death Valley', 1, 3],
    ['SDG', 'San Diego', 1, 3],
  ],
  pacificNorthwestAlaskaAndHawaii: [
    ['SEA', 'Seattle\'s Pike Place Market', 1, 3],
    ['RAI', 'Mount Rainier', 1, 3],
    ['DEN', 'Denali', 1, 3],
    ['JNU', 'Juneau glaciers', 1, 3],
    ['HNL', 'Honolulu and Waikiki', 1, 3],
    ['MAU', 'Maui\'s Road to Hana', 1, 3],
    ['HAV', 'Hawaiʻi Volcanoes', 1, 3],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 4],
    ['$AMT', 'Amtrak', 0.5, 3],
    ['$RTE', 'Route 66 road trip', 0.5, 3],
    ['$CAR', 'Rental car', 0.5, 3],
  ],
};

export const links = [
  // New York and the Northeast
  ['JFK', 'LIB'], ['LIB', 'BRB'], ['BRB', 'TIM'], ['TIM', 'CPK'], ['CPK', 'MET'], ['JFK', 'CAP'], ['CAP', 'BOS'],
  ['BOS', 'NEF'], ['NEF', 'ACA'], ['NEF', 'NIA'], ['PHI', 'JFK'],
  // Washington DC and the South
  ['PHI', 'MAL'], ['MAL', 'SMI'], ['MAL', 'IAD'], ['IAD', 'SMK'], ['SMK', 'NAS'], ['NAS', 'MEM'], ['MEM', 'NOL'],
  ['ATL', 'SMK'], ['ATL', 'SAV'], ['SAV', 'CHS'], ['CHS', 'IAD'],
  // Florida
  ['SAV', 'MCO'], ['MCO', 'WDW'], ['WDW', 'UNI'], ['MCO', 'KSC'], ['MCO', 'MIA'], ['MIA', 'EVE'], ['MIA', 'KEY'],
  // the Midwest
  ['ORD', 'CHI'], ['CHI', 'NIA'], ['CHI', 'MEM'], ['RUS', 'BAD'], ['BAD', 'YEL'],
  // Texas and the Southwest
  ['NOL', 'SAA'], ['SAA', 'AUS'], ['AUS', 'SFE'], ['SFE', 'WHS'], ['SFE', 'MON'], ['MON', 'ANT'], ['ANT', 'GCN'],
  ['GCN', 'SED'], ['LAS', 'LSA'], ['LAS', 'GCN'], ['LAS', 'ZIO'],
  // the Rockies and Utah
  ['YEL', 'GTE'], ['GTE', 'GLA'], ['ZIO', 'BRY'], ['BRY', 'ARC'], ['ARC', 'MON'], ['ARC', 'RMN'], ['RMN', 'SFE'],
  // California
  ['LAX', 'HOL'], ['HOL', 'SMO'], ['SMO', 'DIS'], ['DIS', 'SDG'], ['LAX', 'BIG'], ['BIG', 'SFO'], ['SFO', 'ALC'],
  ['SFO', 'NAP'], ['SFO', 'YOS'], ['YOS', 'DEA'], ['DEA', 'LAS'],
  // the Pacific Northwest, Alaska and Hawaii
  ['SEA', 'RAI'], ['SFO', 'SEA'], ['GLA', 'SEA'], ['DEN', 'JNU'], ['HNL', 'MAU'], ['MAU', 'HAV'],
  // transport
  ['$FLT', 'JFK'], ['$FLT', 'IAD'], ['$FLT', 'ATL'], ['$FLT', 'MCO'], ['$FLT', 'ORD'], ['$FLT', 'LSA'],
  ['$FLT', 'LAX'], ['$FLT', 'SEA'], ['$FLT', 'DEN'], ['$FLT', 'HNL'], ['$AMT', 'JFK'], ['$AMT', 'PHI'],
  ['$AMT', 'MAL'], ['$AMT', 'CHI'], ['$AMT', 'NOL'], ['$AMT', 'SEA'], ['$AMT', 'LAX'], ['$AMT', 'SFO'],
  ['$RTE', 'CHI'], ['$RTE', 'GCN'], ['$RTE', 'LAS'], ['$RTE', 'SMO'], ['$RTE', 'SFE'], ['$CAR', 'YEL'],
  ['$CAR', 'ZIO'], ['$CAR', 'BIG'], ['$CAR', 'MON'], ['$CAR', 'SMK'], ['$CAR', 'RUS'], ['$CAR', 'ACA'],
  ['$CAR', 'MAU'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['LAX', 'SFO'], ['LAS', 'SFE'], ['LAS', 'MON'], ['LAX', 'SMO'], ['BIG', 'SFO'], ['ALC', 'DEA'], ['SAA', 'SFE'], ['GCN', 'MON'],
  ['LAS', 'LSA'], ['LAX', 'YOS'], ['HOL', 'SMO'], ['DIS', 'SFO'], ['BIG', 'NAP'], ['DEA', 'SDG'], ['$FLT', 'SEA'], ['SAA', 'WHS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
