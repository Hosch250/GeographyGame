// Spice Route journey deck (Grand Tour plan, design/deck-tiles/spiceroute.md). Needs wins on Zanzibar, Kochi and Kuala Lumpur.
// Zanzibar → Kochi → Kuala Lumpur across the Indian Ocean. 15 slots over 10 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'SpiceRouteDeck',
  title: 'Spice Route',
  kind: 'journey',
  countries: ['TZA', 'IND', 'MYS'],
  tileSet: 'SpiceRoute',
  region: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.63); a game averages 24 rounds and 15.4 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const legs = [
  {
    name: 'Zanzibar', days: 3, full: [1], places: [
      ['STO', 'Stone Town', 0.5, 2],
      ['HOW', 'House of Wonders', 0.5, 2],
      ['SLA', 'Old Slave Market', 0.5, 2],
      ['SPI', 'Spice farm tour', 0.5, 2],
      ['FOR', 'Forodhani night market', 0.5, 2, 'pm'],
      ['DHO', 'Dhow sunset sail', 0.5, 2, 'pm'],
      ['PRI', 'Prison Island tortoises', 0.5, 2],
      ['JOZ', 'Jozani Forest', 0.5, 2],
      ['NUN', 'Nungwi', 1, 2],
      ['MNE', 'Mnemba snorkel', 1, 2],
      ['ZNZ', 'Zanzibar Airport', 0.5, 2, null, true],
      ['ZPT', 'Zanzibar ferry port', 0.5, 2, null, true],
      ['OLD', 'Old Fort', 0.5, 1],
      ['PAL', 'Palace Museum', 0.5, 1],
      ['DAR', 'Darajani Market', 0.5, 1, 'am'],
    ],
  },
  {
    name: 'Kochi and Kerala', days: 3, full: [1], places: [
      ['FTK', 'Fort Kochi', 0.5, 2],
      ['NET', 'Chinese fishing nets', 0.5, 2, 'pm'],
      ['JEW', 'Jew Town spice market', 0.5, 2],
      ['PAR', 'Paradesi Synagogue', 0.5, 2],
      ['MAT', 'Mattancherry Palace', 0.5, 2],
      ['KAT', 'Kathakali show', 0.5, 2, 'pm'],
      ['PEP', 'Pepper warehouse', 0.5, 2],
      ['ALL', 'Alleppey backwaters', 1, 2],
      ['MUN', 'Munnar tea', 1, 2],
      ['THE', 'Thekkady spice gardens', 1, 2],
      ['COK', 'Kochi Airport', 0.5, 2, null, true],
      ['ERN', 'Ernakulam port', 0.5, 2, null, true],
      ['SFC', 'St Francis Church', 0.5, 1],
      ['SCB', 'Santa Cruz Basilica', 0.5, 1],
      ['DUT', 'Dutch Cemetery', 0.5, 1],
    ],
  },
  {
    name: 'Melaka and Kuala Lumpur', days: 2, full: [1], places: [
      ['MEL', 'Melaka', 1, 2],
      ['JON', 'Jonker Street', 0.5, 2, 'pm'],
      ['STP', 'St. Paul\'s Hill', 0.5, 2],
      ['BAB', 'Baba Nyonya Heritage Museum', 0.5, 2],
      ['PET', 'Petronas Towers', 0.5, 2],
      ['BAT', 'Batu Caves', 0.5, 2],
      ['JAL', 'Jalan Alor night food', 0.5, 2, 'pm'],
      ['CEN', 'Central Market', 0.5, 2],
      ['MER', 'Merdeka Square', 0.5, 2],
      ['NAS', 'Nasi lemak', 0.5, 2],
      ['KUL', 'KLIA', 0.5, 2, null, true],
      ['PKL', 'Port Klang', 0.5, 2, null, true],
      ['SAB', 'Sultan Abdul Samad Building', 0.5, 1],
      ['PTS', 'Petaling Street', 0.5, 1, 'pm'],
      ['MJM', 'Masjid Jamek', 0.5, 1],
    ],
  },
];

export const travel = [
  ['$DHW', 'Monsoon dhow', 'ZPT', 'ERN', 2],
  ['$FLY', 'Flight via Dubai', 'ZNZ', 'COK', 2],
  ['$FRE', 'Freighter across the Bay of Bengal', 'ERN', 'PKL', 2],
  ['$CEY', 'Colombo stopover', 'ERN', 'PKL', 2],
  ['$CHE', 'Flight via Chennai', 'COK', 'KUL', 2],
  ['$MAL', 'Maldives stopover', 'ZNZ', 'COK', 2],
  ['$AAX', 'AirAsia flight to Kuala Lumpur', 'COK', 'KUL', 1],
];

// days count the travel days: Zanzibar 1-3, travel, Kochi and Kerala 5-7, travel, Melaka and Kuala Lumpur 9-10
export const weather = [
  ['~MON', 'Southwest monsoon', 4],   // a sea crossing
  ['~CYC', 'Cyclone in the Arabian Sea', 4],   // Leg 1 to Leg 2
  ['~HAZ', 'Haze over the Straits', 9],   // Leg 3
];

export const icons = {
  STO: '🏘️', HOW: '📍', SLA: '🛍️', SPI: '📍', FOR: '🛍️', DHO: '⛴️', PRI: '🏝️', JOZ: '🌲', NUN: '🗺️', MNE: '🗺️',
  ZNZ: '✈️', ZPT: '⚓', FTK: '🏰', NET: '🍽️', JEW: '🛍️', PAR: '📍', MAT: '🏰', KAT: '🎭', PEP: '📍', ALL: '🗺️',
  MUN: '☕', THE: '🗺️', COK: '✈️', ERN: '⚓', MEL: '🗺️', JON: '🏘️', STP: '📍', BAB: '🏛️', PET: '🗼', BAT: '📍',
  JAL: '🍽️', CEN: '🛍️', MER: '🏙️', NAS: '📍', KUL: '✈️', PKL: '⚓', $DHW: '🚆', $FLY: '✈️', $FRE: '🏝️', $CEY: '🚆',
  $CHE: '✈️', $MAL: '🚆', '~MON': '🌧️', '~CYC': '🌀', '~HAZ': '🌫️',
  OLD: '🏰', PAL: '🏛️', DAR: '🧺', SFC: '⛪', SCB: '⛪', DUT: '🪦', SAB: '🕰️', PTS: '🏮', MJM: '🕌', $AAX: '✈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$AAX': 1, '$CEY': 1, '$CHE': 1, '$DHW': 1, '$FLY': 1, '$FRE': 1, '$MAL': 1, 'COK': 2, 'ERN': 2, 'KUL': 2,
  'PKL': 2, 'ZNZ': 2, 'ZPT': 2, 'ALL': 2, 'BAB': 2, 'BAT': 1, 'CEN': 1, 'DAR': 1, 'DHO': 1, 'DUT': 1,
  'FOR': 1, 'FTK': 1, 'HOW': 1, 'JAL': 1, 'JEW': 1, 'JON': 1, 'JOZ': 1, 'KAT': 1, 'MAT': 1, 'MEL': 1,
  'MER': 1, 'MJM': 1, 'MNE': 1, 'MUN': 1, 'NAS': 1, 'NET': 1, 'NUN': 1, 'OLD': 1, 'PAL': 1, 'PAR': 1,
  'PEP': 1, 'PET': 1, 'PRI': 1, 'PTS': 1, 'SAB': 1, 'SCB': 1, 'SFC': 1, 'SLA': 1, 'SPI': 1, 'STO': 1,
  'STP': 1, 'THE': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
