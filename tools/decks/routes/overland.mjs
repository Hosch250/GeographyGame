// Overland Track trail deck (Grand Tour plan, design/deck-tiles/overland.md). Opens with a win on Melbourne.
// Cradle Mountain to Lake St Clair across Tasmania in 6 days.
// Branches: From Narcissus Hut by the Lake St Clair ferry (ferry), or on foot by Echo Point and the Cuvier Valley
// (walk) to Cynthia Bay.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'OverlandTrackDeck',
  title: 'Overland Track',
  kind: 'trail',
  country: 'AUS',
  tileSet: 'OverlandTrack',
  region: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.68); a game averages 25 rounds and 22.5 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Ronny Creek', [
    ['RON', 'Ronny Creek', 'start', 2, 'all'],
    ['CRV', 'Cradle Mountain visitor centre', 'start', 2, 'all'],
    ['ENC', 'Enchanted Walk', 'walk', 2, 'all'],
    ['WOM', 'Wombats at Ronny Creek', 'walk', 2, 'all'],
  ]],
  ['Crater Lake', [
    ['CRA', 'Crater Falls', 'walk', 2, 'all'],
    ['CRL', 'Crater Lake', 'walk', 2, 'all'],
    ['MAR', 'Marions Lookout', 'walk', 2, 'all'],
    ['DOV', 'Dove Lake', 'walk', 2, 'all'],
  ]],
  ['Kitchen Hut and the summit', [
    ['KIT', 'Kitchen Hut', 'walk', 2, 'all'],
    ['CRS', 'Cradle Mountain summit', 'walk', 2, 'all'],
  ]],
  ['Waterfall Valley', [
    ['BAR', 'Barn Bluff', 'walk', 2, 'all'],
    ['WAT', 'Waterfall Valley', 'camp', 2, 'all'],
    ['WIL', 'Lake Will', 'walk', 2, 'all'],
  ]],
  ['Lake Windermere', [
    ['BUT', 'Button grass plains', 'walk', 2, 'all'],
    ['WIN', 'Windermere Hut', 'camp', 2, 'all'],
    ['LAW', 'Lake Windermere swim', 'walk', 2, 'all'],
    ['FOR', 'Forth River lookout', 'walk', 2, 'all'],
  ]],
  ['Pelion Plains', [
    ['PEL', 'Pelion Plains', 'walk', 2, 'all'],
    ['NEW', 'New Pelion Hut', 'camp', 2, 'all'],
    ['OLD', 'Old Pelion Hut', 'walk', 2, 'all'],
    ['DOU', 'Douglas Creek', 'walk', 2, 'all'],
    ['QUO', 'Quoll at night', 'walk', 2, 'all'],
  ]],
  ['Pelion Gap', [
    ['PEG', 'Pelion Gap', 'walk', 2, 'all'],
    ['OSS', 'Mount Ossa', 'walk', 2, 'all'],
    ['PEE', 'Mount Pelion East', 'walk', 2, 'all'],
  ]],
  ['Kia Ora', [
    ['KIA', 'Kia Ora Hut', 'camp', 2, 'all'],
    ['DUC', 'Du Cane Hut', 'walk', 2, 'all'],
    ['PEN', 'Pencil pines', 'walk', 2, 'all'],
  ]],
  ['The falls', [
    ['DCF', 'D\'Alton Falls', 'walk', 2, 'all'],
    ['FER', 'Fergusson Falls', 'walk', 2, 'all'],
    ['HAR', 'Hartnett Falls', 'walk', 2, 'all'],
    ['MYR', 'Myrtle forest', 'walk', 2, 'all'],
  ]],
  ['Du Cane Gap and Pine Valley', [
    ['BER', 'Bert Nichols Hut', 'camp', 2, 'all'],
    ['DUG', 'Du Cane Gap', 'walk', 2, 'all'],
    ['PIN', 'Pine Valley Hut', 'camp', 2, 'all'],
    ['ACR', 'The Acropolis', 'walk', 2, 'all'],
    ['LAB', 'The Labyrinth', 'walk', 2, 'all'],
  ]],
  ['Narcissus and Echo Point', [
    ['NAR', 'Narcissus Hut', 'camp', 2, 'ferry'],
    ['ECH', 'Echo Point Hut', 'camp', 2, 'walk'],
    ['CUV', 'Cuvier Valley', 'walk', 2, 'walk'],
    ['PLA', 'Platypus Bay', 'walk', 2, 'walk'],
  ]],
  ['Cynthia Bay', [
    ['LSC', 'Cynthia Bay, Lake St Clair', 'finish', 2, 'all'],
    ['DER', 'Derwent Bridge', 'finish', 2, 'all'],
  ]],
];

export const anyStage = [
  ['CAM', 'Tent platform', 'camp', 2],
  ['SNA', 'Tiger snake on the boardwalk', 'walk', 2],
  ['DEV', 'Tasmanian devil at dusk', 'walk', 2],
  ['PAD', 'Pademelons', 'walk', 2],
];

export const transport = [
  ['$FER', 'Lake St Clair ferry from Narcissus', 2, 'ferry', 'Narcissus and Echo Point'],
  ['$SHU', 'Cradle shuttle bus', 2, 'all', 'Ronny Creek'],
  ['$BUS', 'Overland Track transport bus', 2, 'all', 'Cynthia Bay'],
  ['$FLY', 'Flight to Launceston', 2, 'all', 'Ronny Creek'],
];

export const weather = [
  ['~SNO', 'Summer snowstorm', 2],   // Stage 2 or 4
  ['~RAI', 'Westerly rain', 3],   // any day
  ['~MUD', 'Bog after rain', 3],   // Stage 3
];

export const links = [];

export const icons = {
  RON: '🏞️', CRV: '🏔️', ENC: '🥾', WOM: '🏞️', CRA: '🌋', CRL: '🌋', MAR: '🌄', DOV: '💧', KIT: '🛖', CRS: '🏔️',
  BAR: '🥾', WAT: '💦', WIL: '💧', BUT: '🥾', WIN: '🛖', LAW: '💧', FOR: '🏰', PEL: '🥾', NEW: '🛖', OLD: '🛖',
  DOU: '🏞️', QUO: '🥾', PEG: '🥾', OSS: '🏔️', PEE: '🏔️', KIA: '🛖', DUC: '🛖', PEN: '🥾', DCF: '💦', FER: '💦',
  HAR: '💦', MYR: '🌲', BER: '🛖', DUG: '🥾', PIN: '🏞️', ACR: '🏛️', LAB: '🥾', NAR: '🛖', ECH: '🛖', CUV: '🏞️',
  PLA: '🏝️', LSC: '🏁', DER: '🏁', CAM: '⛺', SNA: '🥾', DEV: '🥾', PAD: '🥾', $FER: '⛴️', $SHU: '🚌', $BUS: '🚌',
  $FLY: '✈️', '~SNO': '🌨️', '~RAI': '🌧️', '~MUD': '🥾',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'CAM': 1, 'DEV': 1, 'PAD': 1, 'SNA': 1, 'ACR': 1, 'BER': 1, 'DUG': 1, 'LAB': 1, 'PIN': 1, 'BUT': 1,
  'CRA': 1, 'CRL': 1, 'DCF': 1, 'DOU': 1, 'DOV': 1, 'FER': 1, 'FOR': 1, 'HAR': 1, 'LAW': 1, 'MAR': 1,
  'MYR': 1, 'NEW': 1, 'OLD': 1, 'PEL': 1, 'QUO': 1, 'WIN': 1, 'CUV': 1, 'ECH': 1, 'OSS': 1, 'PEE': 1,
  'PEG': 1, 'PLA': 1, '$FER': 1, '$FLY': 1, '$SHU': 1, 'CRV': 1, 'DUC': 1, 'ENC': 1, 'KIA': 1, 'NAR': 1,
  'PEN': 1, 'RON': 1, 'WOM': 1, 'BAR': 1, 'CRS': 1, 'KIT': 1, 'WAT': 1, 'WIL': 1, '$BUS': 1, 'DER': 2,
  'LSC': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
