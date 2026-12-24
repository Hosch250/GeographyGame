// Grand Canyon Rim to Rim trail deck (Grand Tour plan, design/deck-tiles/rimtorim.md). Opens with a win on Los Angeles.
// North Kaibab down to Phantom Ranch and up the Bright Angel, or the other way round, over 2–3 days.
// Branches: Down the North Kaibab to the river, then up the Bright Angel (ba) over the Silver Bridge or the South
// Kaibab (sk) over the Black Bridge.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'RimToRimDeck',
  title: 'Grand Canyon Rim to Rim',
  kind: 'trail',
  country: 'USA',
  tileSet: 'RimToRim',
  region: 0,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.82); a game averages 28 rounds and 29.1 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['North Rim', [
    ['NKT', 'North Kaibab trailhead', 'start', 2, 'all'],
    ['GCL', 'Grand Canyon Lodge', 'start', 2, 'all'],
    ['BAN', 'Bright Angel Point', 'walk', 2, 'all'],
    ['IMP', 'Point Imperial', 'walk', 2, 'all'],
    ['CAP', 'Cape Royal', 'walk', 2, 'all'],
    ['UNS', 'Uncle Jim Trail', 'walk', 2, 'all'],
    ['NRC', 'North Rim Campground', 'camp', 1, 'all'],
  ]],
  ['Down the North Kaibab', [
    ['COC', 'Coconino Overlook', 'walk', 2, 'all'],
    ['SUP', 'Supai Tunnel', 'walk', 2, 'all'],
    ['RED', 'Redwall Bridge', 'walk', 2, 'all'],
    ['ROA', 'Roaring Springs', 'walk', 2, 'all'],
    ['MAN', 'Manzanita Rest Area', 'walk', 2, 'all'],
    ['RIB', 'Ribbon Falls', 'walk', 2, 'all'],
    ['COT', 'Cottonwood Campground', 'camp', 2, 'all'],
  ]],
  ['The Box', [
    ['BOX', 'The Box', 'walk', 2, 'all'],
    ['PHA', 'Phantom Ranch', 'camp', 2, 'all'],
    ['BRC', 'Bright Angel Campground', 'camp', 2, 'all'],
    ['CAN', 'Phantom Ranch canteen lemonade', 'walk', 2, 'all'],
    ['STE', 'Steak dinner at Phantom Ranch', 'walk', 2, 'all'],
    ['MUL', 'Mule corral', 'walk', 2, 'all'],
    ['BLB', 'Black Bridge', 'walk', 2, 'sk'],
    ['SIL', 'Silver Bridge', 'walk', 2, 'ba'],
    ['COL', 'Colorado River beach', 'walk', 2, 'all'],
    ['CLR', 'Clear Creek Trail', 'walk', 2, 'all'],
  ]],
  ['Up from the river', [
    ['PIP', 'Pipe Creek', 'walk', 2, 'ba'],
    ['DEV', 'Devil\'s Corkscrew', 'walk', 2, 'ba'],
    ['HAV', 'Havasupai Gardens', 'camp', 2, 'ba'],
    ['PLA', 'Plateau Point', 'walk', 2, 'ba'],
    ['JAC', 'Jacob\'s Ladder', 'walk', 2, 'ba'],
    ['TIP', 'Tip Off', 'walk', 2, 'sk'],
    ['SKE', 'Skeleton Point', 'walk', 2, 'sk'],
    ['OOA', 'Ooh Aah Point', 'walk', 2, 'sk'],
    ['CED', 'Cedar Ridge', 'walk', 2, 'sk'],
  ]],
  ['South Rim', [
    ['THM', 'Three-Mile Resthouse', 'walk', 2, 'ba'],
    ['MLR', 'Mile-and-a-Half Resthouse', 'walk', 2, 'ba'],
    ['KOL', 'Kolb Studio', 'walk', 2, 'ba'],
    ['HER', 'Hermit Road', 'walk', 2, 'all'],
    ['MAT', 'Mather Point', 'walk', 2, 'all'],
    ['YAV', 'Yavapai Geology Museum', 'walk', 2, 'all'],
    ['DES', 'Desert View Watchtower', 'walk', 2, 'all'],
    ['ELT', 'El Tovar', 'camp', 2, 'all'],
    ['BAT', 'Bright Angel trailhead', 'finish', 2, 'ba'],
    ['SKT', 'South Kaibab trailhead', 'finish', 2, 'sk'],
    ['BAL', 'Bright Angel Lodge', 'camp', 1, 'all'],
  ]],
];

export const transport = [
  ['$SHU', 'Trans-Canyon Shuttle', 2, 'all'],
  ['$MUL', 'Mule duffel service', 2, 'ba'],
  ['$BUS', 'South Rim shuttle bus', 2, 'all'],
  ['$TRN', 'Grand Canyon Railway', 2, 'all'],
];

export const weather = [
  ['~HEA', 'Inner-canyon heat', 3],   // the river day
  ['~FLA', 'Flash flood in the Box', 3],   // Stage 3
  ['~SNO', 'North Rim snow', 1],   // Stage 1
  ['~MON', 'Monsoon storm', 2],   // any afternoon
];

export const links = [];

export const icons = {
  BAL: '⛺',
  NRC: '⛺',
  NKT: '🎒', GCL: '🏞️', BAN: '🥾', IMP: '🥾', CAP: '🥾', UNS: '🥾', COC: '🌄', SUP: '🥾', RED: '🌉', ROA: '🥾',
  MAN: '🥾', RIB: '💦', COT: '⛺', BOX: '🥾', PHA: '⛺', BRC: '⛺', CAN: '🥾', STE: '🍽️', MUL: '🫏', BLB: '🌉',
  SIL: '🌉', COL: '🏞️', CLR: '🏞️', PIP: '🏞️', DEV: '🥾', HAV: '⛺', PLA: '🥾', JAC: '🥾', TIP: '🥾', SKE: '🥾',
  OOA: '🥾', CED: '🏔️', THM: '🥾', MLR: '🥾', KOL: '🥾', HER: '🚗', MAT: '🥾', YAV: '🏛️', DES: '🏜️', ELT: '⛺',
  BAT: '🏁', SKT: '🏁', $SHU: '🚌', $MUL: '🫏', $BUS: '🚌', $TRN: '🚂', '~HEA': '🥵', '~FLA': '🌊', '~SNO': '❄️',
  '~MON': '⛈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BUS': 2, '$SHU': 1, '$TRN': 1, '$MUL': 1, 'BOX': 1, 'BRC': 1, 'CAN': 1, 'CLR': 1, 'COL': 1, 'MUL': 1,
  'PHA': 1, 'STE': 1, 'COC': 1, 'COT': 1, 'DEV': 1, 'HAV': 1, 'JAC': 1, 'MAN': 1, 'PIP': 1, 'PLA': 1,
  'RED': 1, 'RIB': 1, 'ROA': 1, 'SUP': 1, 'SIL': 1, 'BAL': 1, 'DES': 1, 'ELT': 1, 'HER': 1, 'MAT': 1,
  'YAV': 1, 'BLB': 1, 'CED': 1, 'OOA': 1, 'SKE': 1, 'TIP': 1, 'BAT': 2, 'KOL': 1, 'MLR': 1, 'THM': 1,
  'BAN': 1, 'CAP': 1, 'GCL': 1, 'IMP': 1, 'NKT': 1, 'NRC': 1, 'UNS': 1, 'SKT': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
