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
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.82); a game averages 31 rounds and 21.7 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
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
export const copies = {
  'HAL': 2, 'HAR': 2, 'HIG': 2, 'SHL': 2, 'TNM': 1, 'TRM': 1, 'ZER': 1, '$FER': 1, '$SHU': 1, 'BLD': 1,
  'FON': 1, 'GAT': 1, 'GRA': 1, 'GRE': 1, 'HAN': 1, 'HIA': 1, 'KRF': 1, 'MAH': 1, 'MAX': 1, 'MCA': 1,
  'NEE': 1, 'NER': 1, 'NOC': 1, 'PRE': 1, 'ROA': 1, 'SHE': 1, 'SPR': 1, 'TIN': 1, 'WAY': 1, 'DRA': 1,
  'FRA': 1, 'HIK': 1, 'HOT': 1, 'KAT': 4, 'MON': 1, 'MOO': 1, 'SUN': 1, 'ABO': 1, 'BIG': 1, 'DAM': 1,
  'HMW': 1, 'HUT': 1, 'KEN': 1, 'LON': 1, 'PEA': 1, 'RAN': 1, 'ROC': 1, '$TRN': 1, 'CHA': 1, 'DAL': 1,
  'PIN': 1, 'WAS': 1, '$HIT': 1, 'AMI': 1, 'BEA': 1, 'DWG': 1, 'CLI': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [
  ['$FER', '$HIT'], ['$FER', '$SHU'], ['$FER', '$TRN'], ['$FER', 'HIK'], ['$FER', 'NER'], ['$FER', 'SHL'], ['$FER', 'TNM'], ['$FER', 'TRM'],
  ['$FER', 'ZER'], ['$HIT', '$SHU'], ['$HIT', '$TRN'], ['$HIT', 'HIK'], ['$HIT', 'NER'], ['$HIT', 'SHL'], ['$HIT', 'TNM'], ['$HIT', 'TRM'],
  ['$HIT', 'ZER'], ['$SHU', '$TRN'], ['$SHU', 'HIK'], ['$SHU', 'NER'], ['$SHU', 'SHL'], ['$SHU', 'TNM'], ['$SHU', 'TRM'], ['$SHU', 'ZER'],
  ['$TRN', 'HIK'], ['$TRN', 'NER'], ['$TRN', 'SHL'], ['$TRN', 'TNM'], ['$TRN', 'TRM'], ['$TRN', 'ZER'], ['HIK', 'NER'], ['HIK', 'SHL'],
  ['HIK', 'TNM'], ['HIK', 'TRM'], ['HIK', 'ZER'], ['NER', 'SHL'], ['NER', 'TNM'], ['NER', 'TRM'], ['NER', 'ZER'], ['SHL', 'TNM'],
  ['SHL', 'TRM'], ['SHL', 'ZER'], ['TNM', 'TRM'], ['TNM', 'ZER'], ['TRM', 'ZER'], ['$FER', 'BEA'], ['$FER', 'DWG'], ['$FER', 'HAL'],
  ['$FER', 'HAR'], ['$FER', 'HIG'], ['$FER', 'PIN'], ['$HIT', 'ROC'], ['$HIT', 'SUN'], ['$SHU', 'ROC'], ['$SHU', 'SUN'], ['$TRN', 'ROC'],
  ['$TRN', 'SUN'], ['HIK', 'ROC'], ['HIK', 'SUN'], ['NER', 'ROC'], ['NER', 'SUN'], ['ROC', 'SHL'], ['ROC', 'TNM'], ['ROC', 'TRM'],
  ['ROC', 'ZER'], ['SHL', 'SUN'], ['SUN', 'TNM'], ['SUN', 'TRM'], ['SUN', 'ZER'], ['$HIT', 'BEA'], ['$HIT', 'DAL'], ['$HIT', 'DWG'],
  ['$HIT', 'FRA'], ['$HIT', 'GRE'], ['$HIT', 'HAL'], ['$HIT', 'HAN'], ['$HIT', 'HAR'], ['$HIT', 'HIG'], ['$HIT', 'HUT'], ['$HIT', 'KEN'],
  ['$HIT', 'LON'], ['$HIT', 'MAH'], ['$HIT', 'MOO'], ['$HIT', 'PIN'], ['$HIT', 'PRE'], ['$HIT', 'WAS'], ['$SHU', 'BEA'], ['$SHU', 'DAL'],
  ['$SHU', 'DWG'], ['$SHU', 'FRA'], ['$SHU', 'GRE'], ['$SHU', 'HAL'], ['$SHU', 'HAN'], ['$SHU', 'HAR'], ['$SHU', 'HIG'], ['$SHU', 'HUT'],
  ['$SHU', 'KEN'], ['$SHU', 'LON'], ['$SHU', 'MAH'], ['$TRN', 'MOO'], ['$TRN', 'PIN'], ['$TRN', 'PRE'], ['$TRN', 'WAS'], ['HIK', 'MOO'],
  ['HIK', 'PIN'], ['HIK', 'PRE'], ['HIK', 'WAS'], ['MOO', 'NER'], ['MOO', 'SHL'], ['MOO', 'TNM'], ['MOO', 'TRM'], ['MOO', 'ZER'],
  ['NER', 'PIN'], ['NER', 'PRE'], ['NER', 'WAS'], ['PIN', 'SHL'], ['PIN', 'TNM'], ['PIN', 'TRM'], ['PIN', 'ZER'], ['PRE', 'SHL'],
  ['PRE', 'TNM'], ['PRE', 'TRM'], ['PRE', 'ZER'], ['SHL', 'WAS'], ['TNM', 'WAS'], ['TRM', 'WAS'], ['WAS', 'ZER'], ['$TRN', 'BEA'],
  ['$TRN', 'DAL'], ['$TRN', 'DAM'], ['$TRN', 'DRA'], ['$TRN', 'DWG'], ['$TRN', 'FRA'], ['$TRN', 'GRA'], ['$TRN', 'GRE'], ['$TRN', 'HAL'],
  ['$TRN', 'HAN'], ['$TRN', 'HAR'], ['$TRN', 'HIG'], ['$TRN', 'HUT'], ['$TRN', 'KEN'], ['$TRN', 'LON'], ['$TRN', 'MAH'], ['$TRN', 'MCA'],
  ['$TRN', 'PEA'], ['$FER', 'SHE'], ['$FER', 'TIN'], ['$FER', 'WAY'], ['HIK', 'SHE'], ['HIK', 'TIN'], ['HIK', 'WAY'], ['NER', 'SHE'],
  ['NER', 'TIN'], ['NER', 'WAY'], ['SHE', 'SHL'], ['SHE', 'TNM'], ['SHE', 'TRM'], ['SHE', 'ZER'], ['SHL', 'TIN'], ['SHL', 'WAY'],
  ['TIN', 'TNM'], ['TIN', 'TRM'], ['TIN', 'ZER'], ['TNM', 'WAY'], ['TRM', 'WAY'], ['WAY', 'ZER'], ['$FER', 'DAL'], ['$FER', 'DAM'],
  ['$FER', 'DRA'], ['$FER', 'FRA'], ['$FER', 'GRA'], ['$FER', 'GRE'], ['$FER', 'HAN'], ['$FER', 'HUT'], ['$FER', 'KEN'], ['$FER', 'LON'],
  ['$FER', 'MAH'], ['$FER', 'MCA'], ['$FER', 'PEA'], ['BEA', 'HIK'], ['BEA', 'NER'], ['BEA', 'SHL'], ['BEA', 'TNM'], ['BEA', 'TRM'],
  ['BEA', 'ZER'], ['DAL', 'HIK'], ['DAL', 'NER'], ['DAL', 'SHL'], ['DAL', 'TNM'], ['DWG', 'TRM'], ['DWG', 'ZER'], ['HAL', 'TRM'],
  ['HAL', 'ZER'], ['HAR', 'TRM'], ['HAR', 'ZER'], ['HIG', 'TRM'], ['HIG', 'ZER'], ['DAM', 'TRM'], ['DAM', 'ZER'], ['DRA', 'TRM'],
  ['DRA', 'ZER'], ['DWG', 'HIK'], ['DWG', 'NER'], ['DWG', 'SHL'], ['DWG', 'TNM'], ['FRA', 'TRM'], ['FRA', 'ZER'], ['GRA', 'TRM'],
  ['GRA', 'ZER'], ['GRE', 'TRM'], ['GRE', 'ZER'], ['HAL', 'HIK'], ['HAL', 'NER'], ['HAL', 'SHL'], ['HAL', 'TNM'], ['HAN', 'TRM'],
  ['HAN', 'ZER'], ['HAR', 'HIK'], ['HAR', 'NER'], ['HAR', 'SHL'], ['HAR', 'TNM'], ['HIG', 'HIK'], ['HIG', 'NER'], ['HIG', 'SHL'],
  ['HIG', 'TNM'], ['HUT', 'TRM'], ['HUT', 'ZER'], ['KEN', 'TRM'], ['KEN', 'ZER'], ['LON', 'TRM'], ['$SHU', 'MCA'], ['$SHU', 'PEA'],
  ['HIK', 'MAH'], ['HIK', 'MCA'], ['HIK', 'PEA'], ['MAH', 'NER'], ['MAH', 'SHL'], ['MAH', 'TNM'], ['MCA', 'NER'], ['MCA', 'SHL'],
  ['MCA', 'TNM'], ['NER', 'PEA'], ['PEA', 'SHL'], ['PEA', 'TNM'], ['$SHU', 'CHA'], ['$SHU', 'CLI'], ['$SHU', 'FON'], ['$SHU', 'GAT'],
  ['$SHU', 'HOT'], ['$SHU', 'MAX'], ['$SHU', 'NOC'], ['$SHU', 'ROA'], ['CHA', 'HIK'], ['CHA', 'NER'], ['CHA', 'SHL'], ['CHA', 'TNM'],
  ['CLI', 'HIK'], ['CLI', 'NER'], ['CLI', 'SHL'], ['CLI', 'TNM'], ['FON', 'HIK'], ['FON', 'NER'], ['FON', 'SHL'], ['FON', 'TNM'],
  ['GAT', 'HIK'], ['GAT', 'NER'], ['GAT', 'SHL'], ['GAT', 'TNM'], ['HIK', 'HOT'], ['FRA', 'LON'], ['GRE', 'LON'], ['HAN', 'LON'],
  ['HUT', 'LON'], ['KEN', 'LON'], ['DAM', 'DRA'], ['DAM', 'GRA'], ['DAM', 'MAX'], ['DAM', 'NOC'], ['DAM', 'ROA'], ['DRA', 'GRA'],
  ['DRA', 'MAX'], ['DRA', 'NOC'], ['DRA', 'ROA'], ['FRA', 'GRE'], ['FRA', 'HAN'], ['FRA', 'HUT'], ['FRA', 'KEN'], ['GRA', 'MAX'],
  ['GRA', 'NOC'], ['GRA', 'ROA'], ['GRE', 'HAN'], ['GRE', 'HUT'], ['GRE', 'KEN'], ['HAN', 'HUT'], ['HAN', 'KEN'], ['HUT', 'KEN'],
  ['MAX', 'NOC'], ['MAX', 'ROA'], ['NOC', 'ROA'], ['$HIT', 'DAM'], ['$HIT', 'DRA'], ['$HIT', 'GRA'], ['$HIT', 'MAX'], ['$HIT', 'NOC'],
  ['$HIT', 'ROA'], ['ABO', 'LON'], ['BIG', 'DAL'], ['BIG', 'HMW'], ['BIG', 'KAT'], ['BIG', 'KRF'], ['BIG', 'MAH'], ['BIG', 'MON'],
  ['BIG', 'MOO'], ['BIG', 'PRE'], ['BIG', 'RAN'], ['BIG', 'WAS'], ['DAL', 'HMW'], ['DAL', 'KAT'], ['DAL', 'KRF'], ['DAL', 'MAH'],
  ['DAL', 'MON'], ['DAL', 'MOO'], ['DAL', 'PIN'], ['DAL', 'PRE'], ['DAL', 'RAN'], ['DAL', 'ROC'], ['DAL', 'SUN'], ['DAL', 'WAS'],
  ['HMW', 'KAT'], ['HMW', 'KRF'], ['HMW', 'MAH'], ['HMW', 'MON'], ['HMW', 'MOO'], ['HMW', 'PRE'], ['HMW', 'RAN'], ['HMW', 'WAS'],
  ['HOT', 'MCA'], ['HOT', 'PEA'], ['HOT', 'SHE'], ['HOT', 'TIN'], ['HOT', 'WAY'], ['KAT', 'KRF'], ['BEA', 'DWG'], ['BEA', 'HAL'],
  ['BEA', 'HAR'], ['BEA', 'HIG'], ['BEA', 'PIN'], ['BEA', 'ROC'], ['BEA', 'SUN'], ['DWG', 'HAL'], ['DWG', 'HAR'], ['DWG', 'HIG'],
  ['DWG', 'PIN'], ['DWG', 'ROC'], ['DWG', 'SUN'], ['HAL', 'HAR'], ['HAL', 'HIG'], ['HAL', 'PIN'], ['HAL', 'ROC'], ['HAL', 'SUN'],
  ['HAR', 'HIG'], ['HAR', 'PIN'], ['HAR', 'ROC'], ['HAR', 'SUN'], ['HIG', 'PIN'], ['HIG', 'ROC'], ['HIG', 'SUN'], ['PIN', 'ROC'],
  ['PIN', 'SUN'], ['ROC', 'SUN'], ['$FER', 'ABO'], ['$FER', 'ROC'], ['$FER', 'SUN'], ['ABO', 'NER'], ['ABO', 'SHL'], ['ABO', 'TNM'],
  ['CHA', 'CLI'], ['CHA', 'FON'], ['CHA', 'GAT'], ['CHA', 'MCA'], ['CHA', 'PEA'], ['CHA', 'SHE'], ['CHA', 'TIN'], ['CHA', 'WAY'],
  ['CHA', 'ZER'], ['CLI', 'FON'], ['CLI', 'GAT'], ['CLI', 'MCA'], ['CLI', 'PEA'], ['CLI', 'SHE'], ['CLI', 'TIN'], ['CLI', 'WAY'],
  ['CLI', 'ZER'], ['FON', 'GAT'], ['FON', 'MCA'], ['FON', 'PEA'], ['FON', 'SHE'], ['FON', 'TIN'], ['FON', 'WAY'], ['FON', 'ZER'],
  ['GAT', 'MCA'], ['GAT', 'PEA'], ['GAT', 'SHE'], ['GAT', 'TIN'], ['GAT', 'WAY'], ['GAT', 'ZER'], ['MCA', 'PEA'], ['MCA', 'SHE'],
  ['FRA', 'HIK'], ['FRA', 'MAH'], ['FRA', 'MON'], ['FRA', 'MOO'], ['FRA', 'NER'], ['FRA', 'PRE'], ['FRA', 'RAN'], ['FRA', 'SHL'],
  ['FRA', 'TNM'], ['FRA', 'WAS'], ['GRE', 'HIK'], ['GRE', 'MAH'], ['GRE', 'MON'], ['GRE', 'MOO'], ['GRE', 'NER'], ['GRE', 'PRE'],
  ['GRE', 'RAN'], ['GRE', 'SHL'], ['GRE', 'TNM'], ['GRE', 'WAS'], ['HAN', 'HIK'], ['HAN', 'MAH'], ['HAN', 'MON'], ['HAN', 'MOO'],
  ['HAN', 'NER'], ['HAN', 'PRE'], ['HAN', 'RAN'], ['HAN', 'SHL'], ['HAN', 'TNM'], ['HAN', 'WAS'], ['HIK', 'HUT'], ['HOT', 'TRM'],
  ['KAT', 'KEN'], ['KAT', 'LON'], ['KAT', 'TRM'], ['KEN', 'KRF'], ['KRF', 'LON'], ['KRF', 'TRM'], ['MAX', 'TRM'], ['NOC', 'TRM'],
  ['ROA', 'TRM'], ['$TRN', 'HOT'], ['$TRN', 'KAT'], ['$TRN', 'KRF'], ['$TRN', 'MAX'], ['$TRN', 'NOC'], ['$TRN', 'ROA'], ['ABO', 'KEN'],
  ['ABO', 'TRM'], ['AMI', 'TRM'], ['BLD', 'TRM'], ['DAM', 'HOT'], ['DRA', 'HOT'], ['GRA', 'HOT'], ['HIA', 'TRM'], ['HOT', 'MAX'],
  ['HOT', 'NOC'], ['HOT', 'ROA'], ['HUT', 'KAT'], ['HUT', 'KRF'], ['$FER', 'NEE'], ['$FER', 'SPR'], ['$HIT', 'NEE'], ['$HIT', 'SPR'],
  ['$SHU', 'DAM'], ['$SHU', 'DRA'], ['$SHU', 'GRA'], ['$SHU', 'NEE'], ['$SHU', 'SPR'], ['NEE', 'SPR'], ['$FER', 'AMI'], ['$FER', 'BLD'],
  ['$FER', 'HIA'], ['$FER', 'MON'], ['$FER', 'MOO'], ['$FER', 'PRE'], ['$FER', 'RAN'], ['$FER', 'WAS'], ['$HIT', 'AMI'], ['$HIT', 'BLD'],
  ['$HIT', 'HIA'], ['$HIT', 'MON'], ['$HIT', 'RAN'], ['$HIT', 'TIN'], ['$HIT', 'WAY'], ['$SHU', 'AMI'], ['$SHU', 'BLD'], ['$SHU', 'HIA'],
  ['LON', 'MAH'], ['LON', 'NER'], ['LON', 'SHL'], ['LON', 'TNM'], ['LON', 'ZER'], ['DAM', 'NER'], ['DAM', 'SHL'], ['DAM', 'TNM'],
  ['DRA', 'NER'], ['DRA', 'SHL'], ['DRA', 'TNM'], ['GRA', 'NER'], ['GRA', 'SHL'], ['GRA', 'TNM'], ['HIK', 'LON'], ['HUT', 'MAH'],
  ['HUT', 'NER'], ['HUT', 'SHL'], ['HUT', 'TNM'], ['KEN', 'MAH'], ['KEN', 'NER'], ['KEN', 'SHL'], ['KEN', 'TNM'], ['LON', 'MOO'],
  ['LON', 'PRE'], ['LON', 'WAS'], ['ABO', 'ZER'], ['MAX', 'PEA'], ['MAX', 'SHE'], ['MAX', 'TIN'], ['MAX', 'WAY'], ['MAX', 'ZER'],
  ['NOC', 'PEA'], ['NOC', 'SHE'], ['NOC', 'TIN'], ['NOC', 'WAY'], ['NOC', 'ZER'], ['PEA', 'ROA'], ['PEA', 'SHE'], ['PEA', 'TIN'],
  ['PEA', 'WAY'], ['PEA', 'ZER'], ['ROA', 'SHE'], ['ROA', 'TIN'], ['ROA', 'WAY'], ['ROA', 'ZER'], ['SHE', 'TIN'], ['SHE', 'WAY'],
  ['TIN', 'WAY'], ['ABO', 'HIK'], ['ABO', 'MON'], ['BEA', 'MCA'], ['BEA', 'MOO'], ['BEA', 'PRE'], ['BEA', 'WAS'], ['DWG', 'MCA'],
  ['DWG', 'MOO'], ['DWG', 'PRE'], ['DWG', 'WAS'], ['HAL', 'MCA'], ['HAL', 'MOO'], ['HAL', 'PRE'], ['HAL', 'WAS'], ['HAR', 'MCA'],
  ['HAR', 'MOO'], ['HAR', 'PRE'], ['HAR', 'WAS'], ['HIG', 'MCA'], ['HIG', 'MOO'], ['HIG', 'PRE'], ['HIG', 'WAS'], ['MCA', 'PIN'],
  ['MOO', 'PIN'], ['MOO', 'PRE'], ['MOO', 'RAN'], ['AMI', 'BLD'], ['AMI', 'HIA'], ['AMI', 'HIK'], ['AMI', 'NEE'], ['AMI', 'SPR'],
  ['BLD', 'HIA'], ['BLD', 'HIK'], ['BLD', 'NEE'], ['BLD', 'SPR'], ['DAM', 'HIK'], ['DAM', 'ROC'], ['DAM', 'SUN'], ['DRA', 'HIK'],
  ['DRA', 'ROC'], ['DRA', 'SUN'], ['GRA', 'HIK'], ['GRA', 'ROC'], ['GRA', 'SUN'], ['HIA', 'HIK'], ['HIA', 'NEE'], ['HIA', 'SPR'],
  ['HIK', 'KAT'], ['KRF', 'MAH'], ['KRF', 'MON'], ['KRF', 'RAN'], ['MAH', 'MON'], ['MAH', 'RAN'], ['MON', 'RAN'], ['$TRN', 'MON'],
  ['$TRN', 'RAN'], ['ABO', 'KRF'], ['ABO', 'MAH'], ['ABO', 'RAN'], ['HUT', 'MON'], ['HUT', 'RAN'], ['KAT', 'MAH'], ['KAT', 'MON'],
  ['KAT', 'RAN'], ['KEN', 'MON'], ['KEN', 'RAN'], ['MAH', 'PIN'], ['$TRN', 'ABO'], ['$TRN', 'BIG'], ['HMW', 'HUT'], ['HMW', 'KEN'],
  ['HMW', 'NER'], ['HMW', 'SHL'], ['HMW', 'TNM'], ['HMW', 'ZER'], ['$SHU', 'HMW'], ['BIG', 'HUT'], ['BIG', 'KEN'], ['BIG', 'NER'],
  ['BIG', 'SHL'], ['BIG', 'TNM'], ['BIG', 'ZER'], ['CHA', 'DAM'], ['CHA', 'DRA'], ['CHA', 'GRA'], ['CHA', 'HOT'], ['CHA', 'MAX'],
  ['CHA', 'NEE'], ['CHA', 'NOC'], ['CLI', 'ROA'], ['CLI', 'SPR'], ['FON', 'ROA'], ['FON', 'SPR'], ['GAT', 'ROA'], ['GAT', 'SPR'],
  ['CLI', 'DAM'], ['CLI', 'DRA'], ['CLI', 'GRA'], ['CLI', 'HOT'], ['CLI', 'MAX'], ['CLI', 'NEE'], ['CLI', 'NOC'], ['CLI', 'TRM'],
  ['DAM', 'FON'], ['DAM', 'GAT'], ['DAM', 'PIN'], ['DRA', 'FON'], ['DRA', 'GAT'], ['BEA', 'DAL'], ['BEA', 'FRA'], ['BEA', 'GRE'],
  ['BEA', 'HAN'], ['BEA', 'SHE'], ['BEA', 'TIN'], ['BEA', 'WAY'], ['DAL', 'DWG'], ['DAL', 'HAL'], ['DAL', 'HAR'], ['DAL', 'HIG'],
  ['DWG', 'FRA'], ['DWG', 'GRE'], ['DWG', 'HAN'], ['DWG', 'SHE'], ['DWG', 'TIN'], ['DWG', 'WAY'], ['FRA', 'HAL'], ['PIN', 'WAS'],
  ['ROC', 'WAS'], ['SUN', 'WAS'], ['$SHU', 'PIN'], ['GRA', 'PIN'], ['HUT', 'PIN'], ['HUT', 'ROC'], ['HUT', 'SUN'], ['KAT', 'WAS'],
  ['KEN', 'PIN'], ['KEN', 'ROC'], ['KEN', 'SUN'], ['KRF', 'WAS'], ['LON', 'PIN'], ['LON', 'ROC'], ['LON', 'SUN'], ['MCA', 'ROC'],
  ['HAR', 'PEA'], ['HIG', 'PEA'], ['$HIT', 'ABO'], ['$HIT', 'HOT'], ['$HIT', 'KAT'], ['$HIT', 'KRF'], ['$HIT', 'PEA'], ['$TRN', 'AMI'],
  ['$TRN', 'BLD'], ['$TRN', 'HIA'], ['$TRN', 'NEE'], ['ABO', 'KAT'], ['ABO', 'PRE'], ['AMI', 'HOT'], ['AMI', 'MAX'], ['AMI', 'NER'],
  ['AMI', 'NOC'],
];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
