// USA destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// JFK, Dulles (IAD), Atlanta (ATL), Orlando (MCO), O'Hare (ORD), Las Vegas (LSA) and LAX are the hubs; Amtrak and rental cars join neighbouring regions, and domestic flights cross the country.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UsaDeck',
  title: 'USA',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  newYork: [
    ['JFK', 'JFK Airport', 0.5, 2],
    ['LIB', 'Statue of Liberty', 0.5, 2],
    ['CPK', 'Central Park', 0.5, 2],
    ['TIM', 'Times Square and Broadway', 0.5, 1, 'pm'],
    ['MET', 'The Met', 0.5, 2],
    ['BRB', 'Brooklyn Bridge', 0.5, 2],
  ],
  northeast: [
    ['BOS', 'Boston\'s Freedom Trail', 1, 2],
    ['NIA', 'Niagara Falls', 1, 2],
    ['PHI', 'Philadelphia', 1, 2],
    ['ACA', 'Acadia National Park', 1, 2],
    ['CAP', 'Cape Cod', 1, 2],
    ['NEF', 'New England fall foliage', 1, 2],
  ],
  washingtonDC: [
    ['IAD', 'Dulles Airport', 0.5, 2],
    ['MAL', 'National Mall', 0.5, 1],
    ['SMI', 'Smithsonian museums', 0.5, 1],
  ],
  south: [
    ['NOL', 'New Orleans', 1, 2],
    ['NAS', 'Nashville honky-tonks', 1, 2],
    ['MEM', 'Memphis and Graceland', 1, 2],
    ['SMK', 'Great Smoky Mountains', 1, 2],
    ['SAV', 'Savannah', 1, 2],
    ['CHS', 'Charleston', 1, 2],
    ['ATL', 'Atlanta Airport', 0.5, 2],
  ],
  florida: [
    ['MCO', 'Orlando Airport', 0.5, 2],
    ['WDW', 'Walt Disney World', 1, 2],
    ['UNI', 'Universal Orlando', 1, 2],
    ['KSC', 'Kennedy Space Center', 1, 2],
    ['MIA', 'Miami Beach', 1, 2],
    ['EVE', 'Everglades', 1, 2],
    ['KEY', 'Key West', 1, 2],
  ],
  midwest: [
    ['ORD', 'O\'Hare Airport', 0.5, 1],
    ['CHI', 'Chicago', 1, 2],
    ['RUS', 'Mount Rushmore', 1, 1],
    ['BAD', 'Badlands', 1, 1],
  ],
  texasAndTheSouthwest: [
    ['SAA', 'San Antonio\'s River Walk and the Alamo', 1, 2],
    ['AUS', 'Austin live music', 0.5, 1, 'pm'],
    ['SFE', 'Santa Fe', 1, 2],
    ['WHS', 'White Sands', 1, 2],
    ['MON', 'Monument Valley', 1, 2],
    ['SED', 'Sedona', 1, 2],
    ['GCN', 'Grand Canyon', 1, 2],
    ['ANT', 'Antelope Canyon', 1, 2],
    ['LAS', 'Las Vegas Strip', 0.5, 1, 'pm'],
    ['LSA', 'Las Vegas Airport', 0.5, 2],
  ],
  rockiesAndUtah: [
    ['YEL', 'Yellowstone', 1, 2],
    ['GTE', 'Grand Teton', 1, 2],
    ['ZIO', 'Zion', 1, 2],
    ['ARC', 'Arches', 1, 2],
    ['BRY', 'Bryce Canyon', 1, 2],
    ['RMN', 'Rocky Mountain National Park', 1, 2],
    ['GLA', 'Glacier National Park', 1, 2],
  ],
  california: [
    ['LAX', 'Los Angeles Airport', 0.5, 2],
    ['HOL', 'Hollywood', 0.5, 2],
    ['SMO', 'Santa Monica Pier', 0.5, 2],
    ['DIS', 'Disneyland', 1, 2],
    ['SFO', 'San Francisco\'s Golden Gate', 1, 2],
    ['ALC', 'Alcatraz', 0.5, 2],
    ['YOS', 'Yosemite', 1, 2],
    ['BIG', 'Big Sur', 1, 2],
    ['NAP', 'Napa Valley', 1, 2],
    ['DEA', 'Death Valley', 1, 2],
    ['SDG', 'San Diego', 1, 2],
  ],
  pacificNorthwestAlaskaAndHawaii: [
    ['SEA', 'Seattle\'s Pike Place Market', 1, 2],
    ['RAI', 'Mount Rainier', 1, 2],
    ['DEN', 'Denali', 1, 2],
    ['JNU', 'Juneau glaciers', 1, 2],
    ['HNL', 'Honolulu and Waikiki', 1, 2],
    ['MAU', 'Maui\'s Road to Hana', 1, 2],
    ['HAV', 'Hawaiʻi Volcanoes', 1, 2],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$AMT', 'Amtrak', 0.5, 2],
    ['$RTE', 'Route 66 road trip', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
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
