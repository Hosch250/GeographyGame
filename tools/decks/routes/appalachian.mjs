// Appalachian Trail trail deck (Grand Tour plan, design/deck-tiles/appalachian.md). Opens with a win on New York.
// Springer Mountain to Katahdin through 14 states. Part of the Triple Crown.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'AppalachianTrailDeck',
  title: 'Appalachian Trail',
  kind: 'trail',
  country: 'USA',
  tileSet: 'AppalachianTrail',
  region: 0,
  summary: 'not balanced yet',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Georgia', [
    ['AMI', 'Amicalola Falls approach', 'start', 2],
    ['SPR', 'Springer Mountain', 'start', 2],
    ['BLD', 'Blood Mountain', 'walk', 2],
    ['NEE', 'Mountain Crossings at Neel Gap', 'camp', 2],
    ['HIA', 'Hiawassee resupply', 'camp', 2],
  ]],
  ['North Carolina and the Smokies', [
    ['NOC', 'Nantahala Outdoor Center', 'camp', 2],
    ['FON', 'Fontana Dam', 'camp', 2],
    ['CLI', 'Clingmans Dome', 'walk', 2],
    ['CHA', 'Charlies Bunion', 'walk', 2],
    ['GAT', 'Gatlinburg town stop', 'camp', 2],
    ['MAX', 'Max Patch', 'walk', 2],
    ['HOT', 'Hot Springs', 'camp', 2],
    ['ROA', 'Roan Highlands', 'walk', 2],
  ]],
  ['Virginia', [
    ['DAM', 'Damascus Trail Days', 'camp', 2],
    ['GRA', 'Grayson Highlands ponies', 'walk', 2],
    ['PEA', 'Pearisburg', 'camp', 2],
    ['DRA', 'Dragon\'s Tooth', 'walk', 2],
    ['MCA', 'McAfee Knob', 'walk', 2],
    ['TIN', 'Tinker Cliffs', 'walk', 2],
    ['SHE', 'Shenandoah skyline', 'walk', 2],
    ['WAY', 'Waynesboro', 'camp', 2],
  ]],
  ['Mid-Atlantic', [
    ['HAR', 'Harpers Ferry', 'camp', 2],
    ['HAL', 'Halfway point and the half-gallon challenge', 'walk', 2],
    ['PIN', 'Pine Grove Furnace', 'camp', 2],
    ['ROC', 'Rocksylvania', 'walk', 2],
    ['DWG', 'Delaware Water Gap', 'camp', 2],
    ['SUN', 'Sunfish Pond', 'walk', 2],
    ['HIG', 'High Point', 'walk', 2],
    ['BEA', 'Bear Mountain', 'walk', 2],
  ]],
  ['New England', [
    ['KEN', 'Kent', 'camp', 2],
    ['GRE', 'Mount Greylock', 'walk', 2],
    ['DAL', 'Dalton trail angels', 'camp', 2],
    ['LON', 'Long Trail junction', 'walk', 2],
    ['HAN', 'Hanover', 'camp', 2],
    ['MOO', 'Mount Moosilauke', 'walk', 2],
    ['FRA', 'Franconia Ridge', 'walk', 2],
    ['WAS', 'Mount Washington', 'walk', 2],
    ['HUT', 'AMC hut work-for-stay', 'camp', 2],
    ['PRE', 'Presidential Range', 'walk', 2],
    ['MAH', 'Mahoosuc Notch', 'walk', 2],
  ]],
  ['Maine', [
    ['RAN', 'Rangeley', 'camp', 2],
    ['BIG', 'Bigelow Range', 'walk', 2],
    ['KRF', 'Kennebec River ferry', 'walk', 2],
    ['MON', 'Monson', 'camp', 2],
    ['HMW', 'Hundred-Mile Wilderness', 'walk', 2],
    ['ABO', 'Abol Bridge', 'camp', 2],
    ['KAT', 'Katahdin', 'finish', 4],
  ]],
];

export const anyStage = [
  ['SHL', 'Lean-to shelter', 'camp', 2],
  ['TRM', 'Trail magic', 'walk', 2],
  ['ZER', 'Zero day in town', 'camp', 2],
  ['NER', 'Nero day', 'walk', 2],
  ['HIK', 'Hiker box', 'walk', 2],
  ['TNM', 'Trail name', 'walk', 2],
];

export const transport = [
  ['$SHU', 'Hiker shuttle', 2],
  ['$HIT', 'Hitch to town', 2],
  ['$FER', 'Kennebec canoe ferry', 2],
  ['$TRN', 'Metro-North to the Appalachian Trail station', 2],
];

export const weather = [
  ['~STO', 'Summer thunderstorm', 3],   // a ridge day
  ['~SNO', 'Late snow in the Smokies', 2],   // Stage 2
  ['~WSH', 'Whiteout on Mount Washington', 4],   // Stage 5
  ['~HEA', 'Mid-Atlantic heat wave', 3],   // Stage 4
];

export const links = [];

export const icons = {
  AMI: '💦', SPR: '🏔️', BLD: '🏔️', NEE: '⛴️', HIA: '⛺', NOC: '⛺', FON: '⛺', CLI: '🥾', CHA: '🥾', GAT: '🏘️',
  MAX: '🥾', HOT: '♨️', ROA: '🥾', DAM: '⛺', GRA: '🥾', PEA: '⛺', DRA: '🥾', MCA: '🥾', TIN: '🥾', SHE: '🥾',
  WAY: '⛺', HAR: '⛴️', HAL: '🥾', PIN: '⛺', ROC: '🥾', DWG: '⛺', SUN: '💧', HIG: '🥾', BEA: '🏔️', KEN: '⛺',
  GRE: '🏔️', DAL: '⛺', LON: '🥾', HAN: '⛺', MOO: '🏔️', FRA: '🏔️', WAS: '🏔️', HUT: '🛖', PRE: '🥾', MAH: '🥾',
  RAN: '⛺', BIG: '🥾', KRF: '⛴️', MON: '⛺', HMW: '🥾', ABO: '🌉', KAT: '🏁', SHL: '🛖', TRM: '🥾', ZER: '🏘️',
  NER: '🥾', HIK: '🥾', TNM: '🥾', $SHU: '🚌', $HIT: '🏘️', $FER: '⛴️', $TRN: '🚂', '~STO': '⛈️', '~SNO': '🌨️',
  '~WSH': '🌬️', '~HEA': '🥵',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
