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
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.73); a game averages 41 rounds and 27.4 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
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
      ['BRI', 'Bridalveil Fall', 0.5, 1],
      ['HET', 'Hetch Hetchy', 0.5, 1],
      ['AHW', 'The Ahwahnee', 0.5, 1],
      ['TEN', 'Tenaya Lake', 0.5, 1],
      ['FAT', 'Fresno Yosemite Airport', 0.5, 1, null, true],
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
      ['KOL', 'Kolob Canyons', 0.5, 1],
      ['CPT', 'Court of the Patriarchs', 0.5, 1],
      ['NAV', 'Navajo Loop and Wall Street', 0.5, 1],
      ['CPS', 'Coral Pink Sand Dunes', 0.5, 1],
      ['KNB', 'Kanab', 0.5, 1, null, true],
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
      ['YAV', 'Yavapai Geology Museum', 0.5, 1],
      ['HOP', 'Hopi Point sunset', 0.5, 1, 'pm'],
      ['HAV', 'Havasu Falls', 0.5, 1],
      ['ELT', 'El Tovar and the Hopi House', 0.5, 1],
      ['GCN', 'Grand Canyon Airport', 0.5, 1, null, true],
      ['PHX', 'Phoenix Sky Harbor', 0.5, 1, null, true],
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
      ['NOR', 'Norris Geyser Basin', 0.5, 1],
      ['YLA', 'Yellowstone Lake', 0.5, 1],
      ['MGP', 'Morning Glory Pool', 0.5, 1],
      ['JEN', 'Jenny Lake', 0.5, 1],
      ['OXB', 'Oxbow Bend', 0.5, 1, 'am'],
      ['MRB', 'Mormon Row barns', 0.5, 1],
      ['BZN', 'Bozeman Yellowstone Airport', 0.5, 1, null, true],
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
  ['$FLV', 'Flight from Fresno to Las Vegas', 'FAT', 'LAS', 1],
  ['$KFL', 'Drive via Page and Cameron', 'KNB', 'FLG', 1],
  ['$GCS', 'Scenic flight to the Grand Canyon', 'LAS', 'GCN', 1],
  ['$BZF', 'Flight to Bozeman', 'PHX', 'BZN', 1],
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
  BRI: '💦', HET: '🏞️', AHW: '🏨', TEN: '🏞️', FAT: '✈️', KOL: '🏜️', CPT: '⛰️', NAV: '🥾', CPS: '🏜️', KNB: '🚗',
  YAV: '🪨', HOP: '🌇', HAV: '💦', ELT: '🏨', GCN: '✈️', PHX: '✈️', NOR: '♨️', YLA: '🏞️', MGP: '♨️', JEN: '🏞️',
  OXB: '🌄', MRB: '🛖', BZN: '✈️', $FLV: '✈️', $KFL: '🚗', $GCS: '🛩️', $BZF: '✈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BZF': 2, '$DRV': 2, '$FLV': 2, '$GCS': 2, '$KFL': 2, '$MOA': 2, '$RVR': 2, '$SCE': 2, '$SLC': 2, '$VEG': 2,
  'LAS': 2, 'FLG': 2, 'JAH': 2, 'BZN': 2, 'KNB': 2, 'MER': 2, 'FAT': 2, 'GCN': 2, 'PHX': 2, 'SFO': 2,
  'ANG': 2, 'ANT': 2, 'ARC': 2, 'BRY': 2, 'CAN': 1, 'CPS': 1, 'CPT': 1, 'EME': 1, 'GCY': 1, 'GPS': 1,
  'HAY': 1, 'HOR': 1, 'JAC': 1, 'JEN': 1, 'KOL': 1, 'LAM': 1, 'MAM': 1, 'MGP': 1, 'MRB': 1, 'NAR': 1,
  'NAV': 1, 'NOR': 1, 'OLD': 1, 'OXB': 1, 'RIV': 1, 'SUN': 1, 'TET': 1, 'YLA': 1, 'AHW': 1, 'BAT': 1,
  'BRI': 1, 'DES': 1, 'ELC': 1, 'ELT': 1, 'GLA': 1, 'HAL': 1, 'HAV': 1, 'HER': 1, 'HET': 1, 'HOP': 1,
  'MAR': 1, 'MAT': 1, 'MIS': 1, 'MON': 1, 'MUL': 1, 'NRI': 1, 'SKY': 1, 'TEN': 1, 'TUN': 1, 'TUO': 1,
  'YAV': 1, 'YOS': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
