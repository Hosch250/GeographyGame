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
  summary: 'not balanced yet',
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
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
