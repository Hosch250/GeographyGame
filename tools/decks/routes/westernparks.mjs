// Western National Parks journey deck (Grand Tour plan, design/deck-tiles/westernparks.md). Needs wins on San Francisco, Los Angeles and Grand Canyon Rim to Rim.
// Yosemite, Zion, the Grand Canyon and Yellowstone by road. 23 slots over 15 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'WesternParksDeck',
  title: 'Western National Parks',
  kind: 'journey',
  countries: ['USA'],
  tileSet: 'WesternParks',
  region: 0,
  summary: 'not balanced yet',
};

export const legs = [
  {
    name: 'Yosemite', days: 3, full: [1], places: [
      ['TUN', 'Tunnel View', 0.5, 2],
      ['ELC', 'El Capitan', 0.5, 2],
      ['HAL', 'Half Dome', 1, 2],
      ['YOS', 'Yosemite Falls', 0.5, 2],
      ['MIS', 'Mist Trail', 1, 2],
      ['GLA', 'Glacier Point sunset', 0.5, 2, 'pm'],
      ['MAR', 'Mariposa Grove sequoias', 0.5, 2],
      ['TUO', 'Tuolumne Meadows', 1, 2],
      ['SFO', 'San Francisco Airport', 0.5, 2, null, true],
      ['MER', 'Merced Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Zion and Bryce', days: 3, full: [1], places: [
      ['ANG', 'Angels Landing', 1, 2],
      ['NAR', 'The Narrows', 1, 2],
      ['EME', 'Emerald Pools', 0.5, 2],
      ['RIV', 'Riverside Walk', 0.5, 2],
      ['CAN', 'Canyon Overlook', 0.5, 2, 'pm'],
      ['BRY', 'Bryce Canyon hoodoos', 1, 2],
      ['SUN', 'Sunrise Point', 0.5, 2, 'am'],
      ['ARC', 'Arches', 1, 2],
      ['ANT', 'Antelope Canyon', 0.5, 2],
      ['HOR', 'Horseshoe Bend', 0.5, 2, 'pm'],
      ['LAS', 'Las Vegas Airport', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Grand Canyon', days: 3, full: [1], places: [
      ['MAT', 'Mather Point', 0.5, 2],
      ['DES', 'Desert View Watchtower', 0.5, 2],
      ['HER', 'Hermit Road', 0.5, 2],
      ['BAT', 'Bright Angel Trail', 1, 2],
      ['NRI', 'North Rim', 1, 2],
      ['SKY', 'Skywalk', 0.5, 2],
      ['MUL', 'Mule ride', 1, 2],
      ['MON', 'Monument Valley', 1, 2],
      ['FLG', 'Flagstaff', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Yellowstone and Grand Teton', days: 3, full: [1], places: [
      ['OLD', 'Old Faithful', 0.5, 2],
      ['GPS', 'Grand Prismatic Spring', 0.5, 2],
      ['GCY', 'Grand Canyon of the Yellowstone', 0.5, 2],
      ['MAM', 'Mammoth Hot Springs', 0.5, 2],
      ['LAM', 'Lamar Valley wolves', 0.5, 2, 'am'],
      ['HAY', 'Hayden Valley bison', 0.5, 2],
      ['TET', 'Grand Teton', 1, 2],
      ['JAC', 'Jackson Hole', 0.5, 2],
      ['JAH', 'Jackson Hole Airport', 0.5, 2, null, true],
    ],
  },
];

export const travel = [
  ['$DRV', 'Tioga Pass road trip', 'MER', 'LAS', 2],
  ['$VEG', 'Las Vegas Strip stopover', 'MER', 'LAS', 2],
  ['$SCE', 'Scenic Byway 12', 'LAS', 'FLG', 2],
  ['$MOA', 'Moab stopover', 'FLG', 'JAH', 2],
  ['$SLC', 'Salt Lake City stopover', 'FLG', 'JAH', 2],
  ['$RVR', 'RV rental', 'SFO', 'LAS', 2],
];

// days count the travel days: Yosemite 1-3, travel, Zion and Bryce 5-7, travel, Grand Canyon 9-11, travel, Yellowstone and Grand Teton 13-15
export const weather = [
  ['~SNO', 'Tioga Pass closed by snow', 2],   // Leg 1
  ['~FLA', 'Flash flood in the Narrows', 6],   // Leg 2
  ['~FIR', 'Wildfire smoke', 5, 2],   // any leg; 2 copies so the deck has enough tiles for four players
  ['~MON', 'Monsoon storm over the canyon', 10],   // Leg 3
];

export const icons = {
  TUN: '🌄', ELC: '📍', HAL: '🗺️', YOS: '💦', MIS: '🗺️', GLA: '🧊', MAR: '🌲', TUO: '🗺️', SFO: '✈️', MER: '🚉',
  ANG: '🗺️', NAR: '🗺️', EME: '📍', RIV: '🏞️', CAN: '🏞️', BRY: '🏞️', SUN: '🌄', ARC: '🗺️', ANT: '🏞️', HOR: '🐎',
  LAS: '✈️', MAT: '📍', DES: '🏜️', HER: '🚗', BAT: '🗺️', NRI: '🗺️', SKY: '📍', MUL: '🫏', MON: '🏞️', FLG: '🚉',
  OLD: '🏘️', GPS: '📍', GCY: '🏞️', MAM: '♨️', LAM: '🏞️', HAY: '🏞️', TET: '🗺️', JAC: '📍', JAH: '✈️', $DRV: '🚗',
  $VEG: '🚆', $SCE: '🚆', $MOA: '🚆', $SLC: '💧', $RVR: '🚆', '~SNO': '🌨️', '~FLA': '🌊', '~FIR': '🔥', '~MON': '⛈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
