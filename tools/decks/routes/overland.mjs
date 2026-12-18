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
  summary: 'not balanced yet',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Cradle Valley', [
    ['RON', 'Ronny Creek', 'start', 2, 'all'],
    ['CRV', 'Cradle Mountain visitor centre', 'start', 2, 'all'],
    ['ENC', 'Enchanted Walk', 'walk', 2, 'all'],
    ['WOM', 'Wombats at Ronny Creek', 'walk', 2, 'all'],
    ['CRA', 'Crater Falls', 'walk', 2, 'all'],
    ['CRL', 'Crater Lake', 'walk', 2, 'all'],
    ['MAR', 'Marions Lookout', 'walk', 2, 'all'],
    ['DOV', 'Dove Lake', 'walk', 2, 'all'],
  ]],
  ['Cradle Mountain', [
    ['KIT', 'Kitchen Hut', 'walk', 2, 'all'],
    ['CRS', 'Cradle Mountain summit', 'walk', 2, 'all'],
    ['BAR', 'Barn Bluff', 'walk', 2, 'all'],
    ['WAT', 'Waterfall Valley', 'camp', 2, 'all'],
    ['WIL', 'Lake Will', 'walk', 2, 'all'],
  ]],
  ['The plains', [
    ['BUT', 'Button grass plains', 'walk', 2, 'all'],
    ['WIN', 'Windermere Hut', 'camp', 2, 'all'],
    ['LAW', 'Lake Windermere swim', 'walk', 2, 'all'],
    ['FOR', 'Forth River lookout', 'walk', 2, 'all'],
    ['PEL', 'Pelion Plains', 'walk', 2, 'all'],
    ['NEW', 'New Pelion Hut', 'camp', 2, 'all'],
    ['OLD', 'Old Pelion Hut', 'walk', 2, 'all'],
    ['DOU', 'Douglas Creek', 'walk', 2, 'all'],
    ['QUO', 'Quoll at night', 'walk', 2, 'all'],
  ]],
  ['Mount Ossa', [
    ['PEG', 'Pelion Gap', 'walk', 2, 'all'],
    ['OSS', 'Mount Ossa', 'walk', 2, 'all'],
    ['PEE', 'Mount Pelion East', 'walk', 2, 'all'],
    ['KIA', 'Kia Ora Hut', 'camp', 2, 'all'],
    ['DUC', 'Du Cane Hut', 'walk', 2, 'all'],
    ['PEN', 'Pencil pines', 'walk', 2, 'all'],
  ]],
  ['Waterfall Valley', [
    ['DCF', 'D\'Alton Falls', 'walk', 2, 'all'],
    ['FER', 'Fergusson Falls', 'walk', 2, 'all'],
    ['HAR', 'Hartnett Falls', 'walk', 2, 'all'],
    ['MYR', 'Myrtle forest', 'walk', 2, 'all'],
    ['BER', 'Bert Nichols Hut', 'camp', 2, 'all'],
    ['DUG', 'Du Cane Gap', 'walk', 2, 'all'],
    ['PIN', 'Pine Valley Hut', 'camp', 2, 'all'],
    ['ACR', 'The Acropolis', 'walk', 2, 'all'],
    ['LAB', 'The Labyrinth', 'walk', 2, 'all'],
  ]],
  ['Lake St Clair', [
    ['NAR', 'Narcissus Hut', 'camp', 2, 'ferry'],
    ['ECH', 'Echo Point Hut', 'camp', 2, 'walk'],
    ['CUV', 'Cuvier Valley', 'walk', 2, 'walk'],
    ['PLA', 'Platypus Bay', 'walk', 2, 'walk'],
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
  ['$FER', 'Lake St Clair ferry from Narcissus', 2, 'ferry'],
  ['$SHU', 'Cradle shuttle bus', 2, 'all'],
  ['$BUS', 'Overland Track transport bus', 2, 'all'],
  ['$FLY', 'Flight to Launceston', 2, 'all'],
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
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
