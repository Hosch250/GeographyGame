// East Coast Australia journey deck (Grand Tour plan, design/deck-tiles/eastcoast.md). Needs wins on Sydney, Brisbane and Cairns.
// Sydney → Brisbane → the Whitsundays → Cairns. 19 slots over 13 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'EastCoastAustraliaDeck',
  title: 'East Coast Australia',
  kind: 'journey',
  countries: ['AUS'],
  tileSet: 'EastCoastAustralia',
  region: 5,
  summary: 'not balanced yet',
};

export const legs = [
  {
    name: 'Sydney', days: 2, full: [0], places: [
      ['OPE', 'Opera House', 0.5, 2],
      ['HAR', 'Harbour Bridge climb', 0.5, 2],
      ['ROC', 'The Rocks', 0.5, 2],
      ['BON', 'Bondi to Coogee walk', 0.5, 2],
      ['MAN', 'Manly ferry', 0.5, 2],
      ['TAR', 'Taronga Zoo', 0.5, 2],
      ['BLU', 'Blue Mountains', 1, 2],
      ['FIS', 'Sydney Fish Market', 0.5, 2, 'am'],
      ['SYD', 'Sydney Airport', 0.5, 2, null, true],
      ['CEN', 'Central Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Byron Bay and Brisbane', days: 3, full: [1], places: [
      ['BYR', 'Byron Bay lighthouse', 0.5, 2, 'am'],
      ['SUR', 'Surfing at The Pass', 0.5, 2],
      ['NIM', 'Nimbin', 0.5, 2],
      ['GOL', 'Gold Coast', 1, 2],
      ['SOU', 'South Bank', 0.5, 2],
      ['LON', 'Lone Pine Koala Sanctuary', 0.5, 2],
      ['STO', 'Story Bridge climb', 0.5, 2, 'pm'],
      ['MOR', 'Moreton Island', 1, 2],
      ['NOO', 'Noosa', 1, 2],
      ['AUS', 'Australia Zoo', 1, 2],
      ['BNE', 'Brisbane Airport', 0.5, 2, null, true],
      ['ROM', 'Roma Street Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Fraser Coast and the Whitsundays', days: 3, full: [1], places: [
      ['KGA', 'K\'gari (Fraser Island)', 1, 2],
      ['LAK', 'Lake McKenzie', 0.5, 2],
      ['ELI', 'Eli Creek', 0.5, 2],
      ['WHI', 'Whitehaven Beach', 1, 2],
      ['HIL', 'Hill Inlet', 0.5, 2],
      ['HEA', 'Heart Reef flight', 0.5, 2],
      ['AIR', 'Airlie Beach', 0.5, 2, 'pm'],
      ['SAI', 'Sailing the Whitsundays', 1, 2],
      ['TOW', 'Townsville and Magnetic Island', 1, 2],
      ['PRO', 'Proserpine Airport', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Cairns', days: 2, full: [1], places: [
      ['GBR', 'Great Barrier Reef', 1, 2],
      ['DIV', 'Dive at Agincourt Reef', 1, 2],
      ['DAI', 'Daintree Rainforest', 1, 2],
      ['CAP', 'Cape Tribulation', 1, 2],
      ['KUR', 'Kuranda', 0.5, 2],
      ['ESP', 'Esplanade Lagoon', 0.5, 2, 'pm'],
      ['ATH', 'Atherton Tablelands waterfalls', 1, 2],
      ['GRE', 'Green Island', 1, 2],
      ['CNS', 'Cairns Airport', 0.5, 2, null, true],
      ['CNT', 'Cairns Station', 0.5, 2, null, true],
    ],
  },
];

export const travel = [
  ['$XPT', 'XPT train', 'CEN', 'ROM', 2],
  ['$PAC', 'Pacific Coast drive', 'CEN', 'ROM', 2],
  ['$CMP', 'Campervan', 'ROM', 'PRO', 2],
  ['$GRE', 'Greyhound hop-on hop-off', 'PRO', 'CNT', 2],
  ['$SPI', 'Spirit of Queensland', 'PRO', 'CNT', 2],
  ['$FLY', 'Virgin flight', 'SYD', 'BNE', 2],
];

// days count the travel days: Sydney 1-2, travel, Byron Bay and Brisbane 4-6, travel, Fraser Coast and the Whitsundays 8-10, travel, Cairns 12-13
export const weather = [
  ['~CYC', 'Cyclone season', 9],   // Leg 3 or 4
  ['~STI', 'Stinger season', 12],   // Leg 4
  ['~FLO', 'Bruce Highway flooded', 3],   // a travel day
  ['~BUS', 'Bushfire smoke', 1],   // Leg 1
];

export const icons = {
  OPE: '🎭', HAR: '⛴️', ROC: '📍', BON: '📍', MAN: '⛴️', TAR: '📍', BLU: '🏔️', FIS: '🛍️', SYD: '✈️', CEN: '🚉',
  BYR: '🏝️', SUR: '🏔️', NIM: '📍', GOL: '🏝️', SOU: '📍', LON: '📍', STO: '🌉', MOR: '🏝️', NOO: '🗺️', AUS: '🗺️',
  BNE: '✈️', ROM: '🚉', KGA: '🏝️', LAK: '💧', ELI: '🏞️', WHI: '🏝️', HIL: '📍', HEA: '✈️', AIR: '🏝️', SAI: '⛴️',
  TOW: '🏝️', PRO: '✈️', GBR: '🏝️', DIV: '🏝️', DAI: '🗺️', CAP: '🗺️', KUR: '📍', ESP: '💧', ATH: '💦', GRE: '🏝️',
  CNS: '✈️', CNT: '🚉', $XPT: '🚂', $PAC: '🚗', $CMP: '⛺', $GRE: '🚆', $SPI: '🚆', $FLY: '✈️', '~CYC': '🌀',
  '~STI': '🪼', '~FLO': '🌊', '~BUS': '🔥',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
