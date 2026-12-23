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
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.78); a game averages 35 rounds and 22.6 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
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
      ['RBG', 'Royal Botanic Garden', 0.5, 1],
      ['DAR', 'Darling Harbour', 0.5, 1],
      ['WAT', 'Watsons Bay and The Gap', 0.5, 1],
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
      ['QAG', 'QAGOMA', 0.5, 1],
      ['KAN', 'Kangaroo Point Cliffs', 0.5, 1],
      ['COO', 'Mount Coot-tha lookout', 0.5, 1, 'pm'],
      ['HOW', 'Howard Smith Wharves', 0.5, 1, 'pm'],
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
      ['TSV', 'Townsville Airport', 0.5, 1, null, true],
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
      ['NIG', 'Night Markets', 0.5, 1, 'pm'],
      ['PAL', 'Palm Cove', 0.5, 1],
      ['MOS', 'Mossman Gorge', 0.5, 1],
      ['CUR', 'Curtain Fig Tree', 0.5, 1],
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
  ['$PPP', 'Flight to the Whitsunday Coast', 'BNE', 'PRO', 1],
  ['$TCN', 'QantasLink flight to Cairns', 'TSV', 'CNS', 1],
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
  RBG: '🌿', DAR: '🎆', WAT: '🐟', QAG: '🖼️', KAN: '🧗', COO: '🌄', HOW: '🍺', TSV: '✈️', NIG: '🌙', PAL: '🌴',
  MOS: '💧', CUR: '🌳', $PPP: '✈️', $TCN: '✈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$CMP': 2, '$FLY': 2, '$GRE': 2, '$PAC': 2, '$PPP': 2, '$SPI': 2, '$TCN': 2, '$XPT': 2, 'ROM': 2, 'BNE': 2,
  'CNT': 2, 'CEN': 2, 'CNS': 2, 'PRO': 2, 'SYD': 2, 'TSV': 2, 'AUS': 2, 'BYR': 2, 'COO': 2, 'GOL': 2,
  'HOW': 1, 'KAN': 1, 'LON': 1, 'MOR': 1, 'NIM': 1, 'NOO': 1, 'QAG': 1, 'SOU': 1, 'STO': 1, 'SUR': 1,
  'ATH': 1, 'CAP': 1, 'CUR': 1, 'DAI': 1, 'DIV': 1, 'ESP': 1, 'GBR': 1, 'GRE': 1, 'KUR': 1, 'MOS': 1,
  'NIG': 1, 'PAL': 1, 'BLU': 1, 'BON': 1, 'DAR': 1, 'FIS': 1, 'HAR': 1, 'MAN': 1, 'OPE': 1, 'RBG': 1,
  'ROC': 1, 'TAR': 1, 'WAT': 1, 'AIR': 1, 'ELI': 1, 'HEA': 1, 'HIL': 1, 'KGA': 1, 'LAK': 1, 'SAI': 1,
  'TOW': 1, 'WHI': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
