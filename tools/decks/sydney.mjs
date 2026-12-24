// Sydney destination deck. Ferries from Circular Quay are transport across the harbour; trains from Central reach
// the Blue Mountains, the south coast, the Southern Highlands and the Hunter.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SydneyDeck',
  title: 'Sydney',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.84, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  circularQuay: [
    ['SYO', 'Sydney Opera House', 0.5, 2],
    ['HBC', 'Sydney Harbour Bridge climb', 0.5, 2],
    ['ROC', 'The Rocks markets & pubs', 0.5, 2],
    ['MCA', 'Museum of Contemporary Art', 0.5, 2],
    ['BAR', 'Barangaroo Reserve', 0.5, 2],
    ['OBS', 'Sydney Observatory', 0.5, 2],
    ['SUS', 'Susannah Place Museum', 0.5, 2],
    ['CUS', 'Customs House', 0.5, 2],
    ['MUS', 'Museum of Sydney', 0.5, 2],
  ],
  botanic: [
    ['RBG', "Royal Botanic Garden & Mrs Macquarie's Chair", 0.5, 2],
    ['AGN', 'Art Gallery of NSW', 0.5, 2],
    ['MRS', 'Mrs Macquarie\'s Chair', 0.5, 2],
    ['GOV', 'Government House', 0.5, 2],
  ],
  cbd: [
    ['QVB', 'Queen Victoria Building', 0.5, 2],
    ['HYP', "Hyde Park & St Mary's Cathedral", 0.5, 2],
    ['AUM', 'Australian Museum', 0.5, 2],
    ['TOW', 'Sydney Tower Eye', 0.5, 2],
    ['HYB', 'Hyde Park Barracks', 0.5, 2],
    ['STL', 'State Library of NSW', 0.5, 2],
    ['MRT', 'Martin Place', 0.5, 2],
    ['ARC', 'Strand Arcade', 0.5, 2],
    ['GPO', 'GPO and Pitt Street Mall', 0.5, 2],
    ['STM', 'St Mary\'s Cathedral', 0.5, 2],
  ],
  darlingHarbour: [
    ['DAR', 'Darling Harbour', 0.5, 2],
    ['AQU', 'SEA LIFE Sydney Aquarium', 0.5, 2],
    ['MAR', 'Australian National Maritime Museum', 0.5, 1],
    ['CHG', 'Chinese Garden of Friendship', 0.5, 2],
    ['CHT', 'Chinatown & Haymarket night market', 0.5, 2, 'pm'],
    ['WLZ', 'WILD LIFE Sydney Zoo', 0.5, 2],
    ['PWM', 'Powerhouse Museum', 0.5, 2],
    ['PYR', 'Pyrmont Bridge', 0.5, 2],
  ],
  fishMarket: [['FSM', 'Sydney Fish Market', 0.5, 1, 'am']],
  paddington: [
    ['PAD', 'Paddington & Oxford Street', 0.5, 2],
    ['SCG', 'Sydney Cricket Ground', 0.5, 1, 'pm'],
    ['CEN', 'Centennial Park', 0.5, 2],
    ['SUR', 'Surry Hills cafés', 0.5, 1],
    ['PAM', 'Paddington Markets', 0.5, 1],
  ],
  newtown: [
    ['NEW', 'Newtown street art & bars', 0.5, 1, 'pm'],
    ['ENM', 'Enmore Theatre', 0.5, 1],
    ['CRL', 'Carriageworks farmers market', 0.5, 1],
    ['GLE', 'Glebe markets', 0.5, 1],
    ['MKV', 'Marrickville Saturday market', 0.5, 1],
  ],
  bondi: [
    ['BON', 'Bondi Beach', 0.5, 2],
    ['BCW', 'Bondi to Coogee coastal walk', 0.5, 2],
    ['ICE', 'Bondi Icebergs pool', 0.5, 2],
    ['TAM', 'Tamarama beach', 0.5, 1],
    ['BRT', 'Bronte baths', 0.5, 2],
    ['BSK', 'Bondi skate park & graffiti wall', 0.5, 1],
  ],
  watsonsBay: [
    ['WAT', 'Watsons Bay & The Gap', 0.5, 1],
    ['CPC', 'Camp Cove', 0.5, 1],
    ['DOY', 'Fish and chips at Watsons Bay', 0.5, 1],
  ],
  manly: [
    ['MAN', 'Manly Beach', 0.5, 2],
    ['SHW', 'North Head & Shelly Beach snorkel', 0.5, 1],
    ['MCO', 'Manly Corso', 0.5, 1],
    ['SPI', 'Spit to Manly walk', 0.5, 1],
    ['SHB', 'Shelly Beach snorkel', 0.5, 1],
  ],
  taronga: [['TAR', 'Taronga Zoo', 0.5, 1]],
  lunaPark: [['LUN', 'Luna Park', 0.5, 1, 'pm']],
  cockatoo: [['COC', 'Cockatoo Island', 0.5, 1]],
  parramatta: [
    ['PAR', 'Parramatta', 0.5, 2],
    ['OGH', 'Old Government House', 0.5, 1],
  ],
  whales: [['WSF', 'Whale-watching cruise', 0.5, 1, 'am']],
  airport: [['SYD', 'Sydney Airport', 0.5, 1]],
  laPerouse: [
    ['LAP', 'La Perouse & Kamay Botany Bay', 0.5, 1],
    ['BAH', 'Bare Island fort', 0.5, 1],
  ],
  palmBeach: [['PAL', 'Palm Beach & Barrenjoey lighthouse', 1, 1]],
  kuringgai: [['KUR', 'Ku-ring-gai Chase & Aboriginal rock art', 1, 1]],
  hawkesbury: [['HAW', 'Hawkesbury River cruise', 1, 1]],
  blueMountains: [
    ['BLM', 'Blue Mountains (Three Sisters, Scenic World)', 1, 1],
    ['JEN', 'Jenolan Caves', 1, 1],
  ],
  hunter: [
    ['HUN', 'Hunter Valley wineries', 1, 1],
    ['PST', 'Port Stephens dolphins & Stockton dunes', 1, 1],
  ],
  royalNational: [['RNP', 'Royal National Park', 1, 1]],
  southCoast: [
    ['KIA', 'Kiama & the Grand Pacific Drive', 1, 1],
    ['JER', 'Jervis Bay', 1, 1],
  ],
  highlands: [['SOU', 'Southern Highlands (Bowral)', 1, 1]],
  canberra: [['CAN', 'Canberra', 1, 1]],
  transport: [
    ['$FY', 'Sydney Ferries from Circular Quay', 0.5, 2],
    ['$LR', 'Light rail', 0.5, 2],
    ['$BB', 'Bus to Bondi', 0.5, 2],
    ['$AIR', 'Airport line', 0.5, 2],
    ['$BML', 'Blue Mountains line', 0.5, 1],
    ['$SCO', 'South Coast line', 0.5, 1],
    ['$SHL', 'Southern Highlands line', 0.5, 1],
    ['$CCN', 'Central Coast and Newcastle line', 0.5, 1],
    ['$BLN', 'Northern Beaches B-Line', 0.5, 1],
    ['$IWL', 'Inner West train', 0.5, 2],
    ['$B39', 'Bus 394 to La Perouse', 0.5, 2],
    ['$NSL', 'North Shore train', 0.5, 1],
    ['$T4', 'T4 Eastern Suburbs line', 0.5, 1],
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
  ['RNP', 'KIA'], ['SOU', 'CAN'], ['HAW', 'HUN'],
  // day tours pick up in the city and Parramatta
  ['BLM', 'PAR'], ['SOU', 'PAR'], ['KUR', 'MAN'], ['HAW', 'PAR'],
  // neighbouring districts on foot and by ferry
  ['botanic', 'circularQuay'], ['CHT', 'HYP'], ['NEW', 'PAD'], ['WAT', 'BON'], ['TAR', 'LUN'], ['COC', 'DAR'], ['FSM', 'DAR'],
  // retune: transport lines and new links
  ['$LR', 'circularQuay'], ['$LR', 'cbd'], ['$LR', 'darlingHarbour'], ['$LR', 'fishMarket'], ['$LR', 'SCG'], ['$LR', 'CEN'], ['$BB', 'cbd'],
  ['$BB', 'paddington'], ['$BB', 'bondi'],
  // retune: transport lines and new links
  ['$AIR', 'SYD'], ['$AIR', 'cbd'], ['$AIR', 'CHT'], 
  // retune: transport lines and new links
  ['$BML', 'CHT'], ['$BML', 'QVB'], ['$BML', 'PAR'], ['$BML', 'BLM'], ['$BML', 'JEN'], ['$SCO', 'CHT'], ['$SCO', 'QVB'],
  ['$SCO', 'RNP'], ['$SCO', 'KIA'], ['$SCO', 'JER'], ['$SHL', 'CHT'], ['$SHL', 'SOU'], ['$SHL', 'CAN'], ['$CCN', 'CHT'],
  ['$CCN', 'QVB'], ['$CCN', 'HAW'], ['$CCN', 'HUN'], ['$CCN', 'PST'], ['$BLN', 'MRT'], ['$BLN', 'QVB'], ['$BLN', 'MAN'],
  ['$BLN', 'PAL'], ['$BLN', 'KUR'],
  // retune: transport lines and new links
  ['BLM', 'JEN'], ['HUN', 'PST'], ['KIA', 'JER'], ['SOU', 'KIA'], ['PAL', 'HAW'], ['WSF', 'DAR'], ['$IWL', 'CHT'],
  ['$IWL', 'newtown'], ['$IWL', 'PAR'], ['$B39', 'cbd'], ['$B39', 'CEN'], ['$B39', 'laPerouse'], ['$NSL', 'MRT'], ['$NSL', 'HBC'],
  ['$NSL', 'LUN'], ['$NSL', 'KUR'], ['$NSL', 'HAW'],
  // retune: transport lines and new links
  ['$T4', 'BON'], ['$T4', 'MRT'], ['$T4', 'CHT'], ['$T4', 'RNP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
