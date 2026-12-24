// Everest Base Camp trail deck (Grand Tour plan, design/deck-tiles/everest.md). Opens with a win on Kathmandu.
// Lukla, Namche Bazaar and Tengboche to Base Camp, with the Gokyo Lakes and the Cho La.
// Branches: The classic route up the Khumbu by Tengboche, Dingboche and Lobuche (ebc), or from Namche to the Gokyo
// Lakes and over the Cho La (gokyo), or from Thame over the Renjo La; all meet at Gorak Shep.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'EverestBaseCampDeck',
  title: 'Everest Base Camp',
  kind: 'trail',
  country: 'NPL',
  tileSet: 'EverestBaseCamp',
  region: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.61); a game averages 23 rounds and 21.0 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Arrival', [
    ['LUK', 'Lukla', 'start', 2, 'all'],
    ['JIR', 'Jiri walk-in', 'start', 2, 'all'],
    ['SAL', 'Salleri jeep road', 'start', 2, 'all'],
    ['TEN', 'Tenzing-Hillary Airport', 'walk', 2, 'all'],
  ]],
  ['Phakding', [
    ['PHA', 'Phakding', 'camp', 2, 'all'],
    ['GHA', 'Ghat mani walls', 'walk', 2, 'all'],
  ]],
  ['Namche Bazaar', [
    ['HIL', 'Hillary Suspension Bridge', 'walk', 2, 'all'],
    ['MON', 'Monjo', 'camp', 2, 'all'],
    ['SAG', 'Sagarmatha park gate', 'walk', 2, 'all'],
    ['NAM', 'Namche Bazaar', 'camp', 2, 'all'],
    ['SAT', 'Saturday market in Namche', 'walk', 2, 'all'],
  ]],
  ['Khumjung and Thame', [
    ['SHE', 'Sherpa Culture Museum', 'walk', 2, 'all'],
    ['EVV', 'Everest View Hotel', 'walk', 2, 'all'],
    ['KHU', 'Khumjung yeti scalp', 'walk', 2, 'all'],
    ['KUN', 'Kunde Hospital', 'walk', 2, 'all'],
    ['THM', 'Thame', 'camp', 2, 'all'],
  ]],
  ['Tengboche', [
    ['PHU', 'Phunki Tenga', 'walk', 2, 'ebc'],
    ['TBO', 'Tengboche Monastery', 'camp', 2, 'ebc'],
    ['PUJ', 'Monastery puja', 'walk', 2, 'ebc'],
    ['DEB', 'Deboche', 'camp', 2, 'ebc'],
    ['PAN', 'Pangboche', 'camp', 2, 'ebc'],
    ['AMA', 'Ama Dablam views', 'walk', 2, 'ebc'],
  ]],
  ['Dingboche and Chhukung', [
    ['DIN', 'Dingboche', 'camp', 2, 'ebc'],
    ['NAN', 'Nangkartshang Peak', 'walk', 2, 'ebc'],
    ['CHU', 'Chhukung', 'camp', 2, 'ebc'],
    ['CHR', 'Chhukung Ri', 'walk', 2, 'ebc'],
    ['KON', 'Kongma La', 'walk', 2, 'ebc'],
  ]],
  ['Pheriche to Lobuche', [
    ['PHE', 'Pheriche', 'camp', 2, 'ebc'],
    ['HRA', 'Himalayan Rescue Association talk', 'walk', 2, 'ebc'],
    ['THU', 'Thukla Pass memorials', 'walk', 2, 'ebc'],
    ['LOB', 'Lobuche', 'camp', 2, 'ebc'],
    ['PYR', 'Pyramid research station', 'walk', 2, 'ebc'],
  ]],
  ['Gokyo and the passes', [
    ['MAC', 'Machhermo', 'camp', 2, 'gokyo'],
    ['GOK', 'Gokyo Lakes', 'camp', 2, 'gokyo'],
    ['GOR', 'Gokyo Ri', 'walk', 2, 'gokyo'],
    ['NGO', 'Ngozumpa Glacier', 'walk', 2, 'gokyo'],
    ['CHL', 'Cho La Pass', 'walk', 2, 'gokyo'],
    ['DZO', 'Dzongla', 'camp', 2, 'gokyo'],
    ['REN', 'Renjo La', 'walk', 2, 'gokyo'],
  ]],
  ['Base Camp', [
    ['GSH', 'Gorak Shep', 'camp', 2, 'all'],
    ['KPA', 'Kala Patthar sunrise', 'walk', 2, 'all'],
    ['KHI', 'Khumbu Icefall', 'walk', 2, 'all'],
    ['KHG', 'Khumbu Glacier', 'walk', 2, 'all'],
    ['EBC', 'Everest Base Camp', 'finish', 2, 'all'],
    ['EBS', 'Expedition season tent city', 'walk', 2, 'all'],
  ]],
  ['Return', [
    ['LFO', 'Lukla, the flight out', 'finish', 2, 'all'],
  ]],
];

export const transport = [
  ['$POR', 'Porter', 2, 'all'],
  ['$YAK', 'Yak train', 2, 'all', 'Namche Bazaar'],
  ['$HEL', 'Helicopter out', 2, 'all', 'Base Camp'],
  ['$FLY', 'Twin Otter to Lukla', 2, 'all', 'Arrival'],
];

export const weather = [
  ['~SNO', 'Snow over the passes', 4],   // Stage 5
  ['~FOG', 'Lukla fog: no flights', 1],   // Stage 1
  ['~ALT', 'Altitude sickness', 3],   // any day above 4,000 m
  ['~WND', 'Jet stream winds', 4],   // Stage 6
];

export const links = [
  ['MAC', 'NAM'],
  ['MAC', 'KHU'],
  ['MAC', 'KUN'],
  ['GOK', 'NAM'],
  ['GOK', 'KHU'],
  ['REN', 'THM'],
];

export const icons = {
  LUK: '🎒', JIR: '🎒', SAL: '🚗', TEN: '✈️', PHA: '⛺', GHA: '🏔️', HIL: '🌉', MON: '⛺', SAG: '🥾', NAM: '🛍️',
  SAT: '🛍️', SHE: '🏛️', EVV: '🌄', KHU: '🥾', KUN: '🥾', THM: '⛺', PHU: '🥾', TBO: '🛕', PUJ: '🛕', DEB: '⛺',
  PAN: '⛺', AMA: '🌄', DIN: '⛺', NAN: '🏔️', CHU: '⛺', CHR: '🥾', PHE: '⛺', HRA: '🥾', THU: '🏔️', LOB: '⛺',
  PYR: '🚂', MAC: '⛺', GOK: '💧', GOR: '🥾', NGO: '🧊', CHL: '🏔️', DZO: '⛺', REN: '🥾', KON: '🥾', GSH: '⛺',
  KPA: '🌄', KHI: '🧊', KHG: '🧊', EBC: '🏁', EBS: '⛺', LFO: '🏁', $POR: '⛴️', $YAK: '🚂', $HEL: '🥾', $FLY: '🥾',
  '~SNO': '🌨️', '~FOG': '🌫️', '~ALT': '🤕', '~WND': '🌬️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$POR': 1, 'KHU': 1, 'KUN': 1, 'THM': 1, 'EVV': 1, 'MAC': 1, 'SHE': 1, 'AMA': 1, 'CHR': 1, 'CHU': 1,
  'DEB': 1, 'DIN': 1, 'GOK': 1, 'KON': 1, 'NAN': 1, 'PAN': 1, 'PHU': 1, 'PUJ': 1, 'TBO': 1, '$HEL': 1,
  'EBC': 2, 'EBS': 1, 'GSH': 1, 'KHG': 1, 'KHI': 1, 'KPA': 1, 'NAM': 1, 'REN': 1, 'CHL': 1, 'DZO': 1,
  'GOR': 1, 'NGO': 1, '$YAK': 1, 'GHA': 1, 'HIL': 1, 'MON': 1, 'PHA': 1, 'SAG': 1, 'SAT': 1, 'HRA': 1,
  'LOB': 1, 'PHE': 1, 'PYR': 1, 'THU': 1, 'LFO': 2, '$FLY': 1, 'JIR': 1, 'LUK': 1, 'SAL': 1, 'TEN': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
