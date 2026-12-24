// Pacific Crest Trail trail deck (Grand Tour plan, design/deck-tiles/pct.md). Opens with a win on Los Angeles.
// Mexico to Canada over the Sierra Nevada and the Cascades. Part of the Triple Crown.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'PacificCrestTrailDeck',
  title: 'Pacific Crest Trail',
  kind: 'trail',
  country: 'USA',
  tileSet: 'PacificCrestTrail',
  region: 0,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.66); a game averages 27 rounds and 17.3 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['San Diego backcountry', [
    ['CAM', 'Campo southern terminus', 'start', 2],
    ['LAK', 'Lake Morena', 'camp', 2],
    ['MLG', 'Mount Laguna', 'walk', 2],
    ['WAR', 'Warner Springs', 'camp', 2],
  ]],
  ['San Jacinto and San Bernardino', [
    ['IDY', 'Idyllwild', 'camp', 2],
    ['SJP', 'San Jacinto Peak', 'walk', 2],
    ['BIG', 'Big Bear', 'camp', 2],
    ['DEE', 'Deep Creek hot springs', 'walk', 2],
    ['CAJ', 'Cajon Pass McDonald\'s', 'walk', 2],
  ]],
  ['San Gabriels', [
    ['WRI', 'Wrightwood', 'camp', 2],
    ['BAD', 'Mount Baden-Powell', 'walk', 2],
    ['AGU', 'Agua Dulce', 'camp', 2],
    ['VAS', 'Vasquez Rocks', 'walk', 2],
  ]],
  ['Mojave', [
    ['HKS', 'Hiker Town', 'camp', 2],
    ['AQD', 'LA Aqueduct night walk', 'walk', 2],
    ['TEH', 'Tehachapi', 'camp', 2],
    ['KEN', 'Kennedy Meadows', 'camp', 2],
  ]],
  ['Southern High Sierra', [
    ['CHI', 'Chicken Spring Lake', 'walk', 2],
    ['WHI', 'Mount Whitney side trip', 'walk', 2],
    ['FOR', 'Forester Pass', 'walk', 2],
    ['RAE', 'Rae Lakes', 'walk', 2],
  ]],
  ['John Muir Trail', [
    ['MUI', 'Muir Pass and hut', 'walk', 2],
    ['EVO', 'Evolution Basin', 'walk', 2],
    ['VVR', 'Vermilion Valley Resort', 'camp', 2],
    ['MAM', 'Mammoth Lakes', 'camp', 2],
    ['RED', 'Red\'s Meadow', 'camp', 2],
    ['THO', 'Thousand Island Lake', 'walk', 2],
  ]],
  ['Yosemite', [
    ['TUO', 'Tuolumne Meadows', 'camp', 2],
    ['SON', 'Sonora Pass', 'walk', 2],
  ]],
  ['Tahoe and the Feather River', [
    ['TAH', 'South Lake Tahoe', 'camp', 2],
    ['DES', 'Desolation Wilderness', 'walk', 2],
    ['SIE', 'Sierra City', 'camp', 2],
    ['HAL', 'Halfway point', 'walk', 2],
  ]],
  ['Lassen and Shasta', [
    ['CHE', 'Chester', 'camp', 2],
    ['LAS', 'Lassen', 'walk', 2],
    ['BUR', 'Burney Falls', 'walk', 2],
    ['CAS', 'Castle Crags', 'walk', 2],
    ['DUN', 'Dunsmuir', 'camp', 2],
    ['SHA', 'Mount Shasta views', 'walk', 2],
    ['SEI', 'Seiad Valley', 'camp', 2],
  ]],
  ['Oregon', [
    ['ASH', 'Ashland', 'camp', 2],
    ['CRL', 'Crater Lake rim', 'walk', 2],
    ['MAZ', 'Mazama Village', 'camp', 2],
    ['SIS', 'Three Sisters', 'walk', 2],
    ['OBS', 'Obsidian Falls', 'walk', 2],
    ['TIM', 'Timberline Lodge buffet', 'camp', 2],
    ['EAG', 'Eagle Creek alternate', 'walk', 2],
    ['TUN', 'Tunnel Falls', 'walk', 2],
  ]],
  ['Southern Washington', [
    ['BOG', 'Bridge of the Gods', 'walk', 2],
    ['CAC', 'Cascade Locks', 'camp', 2],
    ['GOA', 'Goat Rocks Knife\'s Edge', 'walk', 2],
    ['WAN', 'White Pass', 'camp', 2],
    ['SNO', 'Snoqualmie Pass', 'camp', 2],
  ]],
  ['North Cascades', [
    ['STE', 'Stevens Pass', 'camp', 2],
    ['GLA', 'Glacier Peak wilderness', 'walk', 2],
    ['STH', 'Stehekin bakery', 'camp', 2],
    ['RAI', 'Rainy Pass', 'walk', 2],
    ['HAR', 'Hart\'s Pass', 'walk', 2],
    ['MON', 'Monument 78', 'finish', 2],
    ['MAN', 'Manning Park', 'finish', 2],
  ]],
];

export const transport = [
  ['$HIT', 'Hitch to town', 2, 'main'],
  ['$SHU', 'Trail angel ride', 2, 'main', 'Mojave'],
  ['$FER', 'Stehekin shuttle bus', 2, 'main', 'North Cascades'],
  ['$BUS', 'YARTS bus to Tuolumne', 2, 'main', 'Yosemite'],
];

export const weather = [
  ['~HEA', 'Desert heat wave', 1],   // Stage 1
  ['~SNO', 'High snow year in the Sierra', 2],   // Stage 2
  ['~FIR', 'Wildfire closure', 3],   // Stage 3 or 4
  ['~RAI', 'Washington rain', 5],   // Stage 5
];

export const links = [];

export const icons = {
  CAM: '⛺', LAK: '💧', MLG: '🏔️', WAR: '⛺', IDY: '⛺', SJP: '🏔️', BIG: '🐾', DEE: '♨️', CAJ: '🏔️', WRI: '⛺',
  BAD: '🏔️', AGU: '⛺', VAS: '🥾', HKS: '🏘️', AQD: '🥾', TEH: '⛺', KEN: '⛺', CHI: '💧', WHI: '🏔️', FOR: '🏔️',
  RAE: '💧', MUI: '🏔️', EVO: '🥾', VVR: '🏞️', MAM: '💧', RED: '⛺', THO: '💧', TUO: '⛺', SON: '🏔️', TAH: '💧',
  DES: '🥾', SIE: '🏘️', HAL: '🥾', CHE: '⛺', LAS: '🥾', BUR: '💦', CAS: '🏰', DUN: '⛺', SHA: '🏔️', SEI: '🏞️',
  ASH: '⛺', CRL: '🌋', MAZ: '🏘️', SIS: '🥾', OBS: '💦', TIM: '🛖', EAG: '🏞️', TUN: '💦', BOG: '🌉', CAC: '💦',
  GOA: '🥾', WAN: '🏔️', SNO: '🏔️', STE: '🏔️', GLA: '🧊', STH: '⛺', RAI: '🏔️', HAR: '🏔️', MON: '🏁', MAN: '🏁',
  $HIT: '🏘️', $SHU: '🥾', $FER: '🚌', $BUS: '🚌', '~HEA': '🥵', '~SNO': '🌨️', '~FIR': '🔥', '~RAI': '🌧️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$HIT': 1, 'BOG': 1, 'CAC': 1, 'GOA': 1, 'SNO': 1, 'WAN': 1, 'ASH': 1, 'CRL': 1, 'EAG': 1, 'MAZ': 1,
  'OBS': 1, 'SIS': 1, 'TIM': 1, 'TUN': 1, 'BUR': 1, 'CAS': 1, 'CHE': 1, 'DUN': 1, 'LAS': 1, 'SEI': 1,
  'SHA': 1, 'CHI': 1, 'FOR': 1, 'RAE': 1, 'WHI': 1, 'AGU': 1, 'BAD': 1, 'DES': 1, 'HAL': 1, 'SIE': 1,
  'TAH': 1, 'VAS': 1, 'WRI': 1, '$BUS': 1, '$FER': 1, '$SHU': 1, 'AQD': 1, 'BIG': 1, 'CAJ': 1, 'DEE': 1,
  'EVO': 1, 'GLA': 1, 'HAR': 1, 'HKS': 1, 'IDY': 1, 'KEN': 1, 'MAM': 1, 'MAN': 2, 'MON': 2, 'MUI': 1,
  'RAI': 1, 'RED': 1, 'SJP': 1, 'SON': 1, 'STE': 1, 'STH': 1, 'TEH': 1, 'THO': 1, 'TUO': 1, 'VVR': 1,
  'CAM': 1, 'LAK': 1, 'MLG': 1, 'WAR': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
