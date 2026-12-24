// Cahokia (1100) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The largest city north of Mexico, across the Mississippi from today's St. Louis, at its height: Monks Mound, the Grand
// Plaza and its chunkey games, the woodhenge sun calendars, and over a hundred mounds. It left no writing; its own name
// and much of how it was ruled are unknown.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Cahokia1100Deck',
  title: 'Cahokia',
  tripDays: 5,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 0.93, 0.6% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1100,
};

export const areas = {
  monksMound: [
    ['MNK', 'Monks Mound', 0.5, 2], ['CLM', 'Climbing the terraces', 0.5, 1, 'am'], ['CHF', 'The chief\'s great house', 0.5, 1],
    ['VEW', 'The view of the floodplain', 0.5, 1, 'pm'], ['PLS', 'The palisade', 0.5, 1],
  ],
  grandPlaza: [
    ['GPL', 'The Grand Plaza', 0.5, 2], ['CHK', 'A chunkey game', 0.5, 1, 'pm'], ['FST', 'A harvest feast', 0.5, 1, 'pm'],
    ['MKT', 'Trade fair', 0.5, 1, 'am'], ['DNC', 'Falcon dancers', 0.5, 2],
  ],
  woodhenge: [
    ['WDH', 'Woodhenge', 0.5, 1], ['SNR', 'Equinox sunrise', 0.5, 1, 'am'], ['PST', 'The red cedar posts', 0.5, 2],
    ['SKY', 'Sky watchers', 0.5, 1], ['ALN', 'Aligned mounds', 0.5, 2],
  ],
  mounds: [
    ['MSV', 'Mound 72', 0.5, 1], ['BED', 'The beaded burial', 0.5, 2], ['TWN', 'Twin Mounds', 0.5, 2],
    ['RDG', 'Rattlesnake Mound', 0.5, 1], ['CEM', 'The cemeteries', 0.5, 1],
  ],
  neighbourhoods: [
    ['HSE', 'Wall-trench houses', 0.5, 1], ['MAZ', 'Maize fields', 0.5, 2], ['PTT', 'Shell-tempered pottery', 0.5, 2],
    ['HOE', 'Mill Creek chert hoes', 0.5, 1], ['SHL', 'Gulf shell beads', 0.5, 2], ['CPR', 'Copper from Lake Superior', 0.5, 1],
  ],
  waterways: [
    ['CHC', 'Cahokia Creek', 0.5, 1], ['BRW', 'Borrow pits', 0.5, 1], ['FSH', 'Fishing the oxbow lakes', 0.5, 1, 'am'],
    ['MSS', 'The Mississippi landing', 0.5, 2], ['DCK', 'Duck hunting', 0.5, 1],
  ],
  dayTrips: [
    ['MTL', 'Mitchell site', 1, 2],
    ['EMR', 'Emerald Mound', 1, 2], ['BLF', 'The bluffs', 1, 2], ['PCC', 'Pulcher', 1, 2], ['MSR', 'The Missouri confluence', 1, 2],
    ['SLT', 'Salt springs', 1, 2],
  ],
  stl: [['STL', 'The St. Louis mound group', 0.5, 2]],
  esl: [['ESL', 'East St. Louis mounds', 0.5, 1]],
  transport: [
    ['$CNO', 'A dugout canoe', 0.5, 2], ['$TRL', 'A footpath', 0.5, 2], ['$PTR', 'Porters', 0.5, 1],
  ],
};

export const links = [
  ['CLM', 'FST'], ['MNK', 'DNC'], ['MKT', 'ALN'], ['DNC', 'PST'], ['MKT', 'TWN'], ['CHK', 'BED'], ['FST', 'SHL'],
  ['GPL', 'PTT'], ['PTT', 'CHC'], ['SHL', 'BRW'], ['TWN', 'SHL'], ['BED', 'PTT'], ['ALN', 'TWN'], ['PST', 'CEM'],
  ['$CNO', 'MSS'], ['$CNO', 'STL'], ['$CNO', 'ESL'], ['$CNO', 'MSR'], ['$CNO', 'PCC'], ['$TRL', 'MAZ'], ['$TRL', 'MTL'],
  ['$TRL', 'EMR'], ['$TRL', 'BLF'], ['$TRL', 'SLT'], ['$PTR', 'FST'], ['$PTR', 'VEW'], ['$PTR', 'BLF'],
  // retune: transport lines and new links
  ['DNC', 'ALN'], ['CLM', 'DNC'], ['CLM', 'GPL'], ['GPL', 'ALN'], ['CHK', 'ALN'], ['CLM', 'CHK'], ['MNK', 'FST'],
  ['FST', 'ALN'], ['CLM', 'MKT'], ['VEW', 'FST'], ['CHK', 'TWN'], ['MNK', 'GPL'],
  // retune: transport lines and new links
  ['STL', 'MSS'], ['ESL', 'MSS'], ['PCC', 'MSS'], ['MTL', 'DCK'], ['EMR', 'RDG'], ['MSR', 'MSS'], ['SLT', 'MSS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
