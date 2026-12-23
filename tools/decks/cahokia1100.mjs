// Cahokia (1100) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The largest city north of Mexico, across the Mississippi from today's St. Louis, at its height: Monks Mound, the Grand
// Plaza and its chunkey games, the woodhenge sun calendars, and over a hundred mounds. It left no writing; its own name
// and much of how it was ruled are unknown.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Cahokia1100Deck',
  title: 'Cahokia',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.23, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1100,
};

export const areas = {
  monksMound: [
    ['MNK', 'Monks Mound', 0.5, 4], ['CLM', 'Climbing the terraces', 0.5, 4, 'am'], ['CHF', 'The chief\'s great house', 0.5, 4],
    ['VEW', 'The view of the floodplain', 0.5, 4, 'pm'], ['PLS', 'The palisade', 0.5, 3],
  ],
  grandPlaza: [
    ['GPL', 'The Grand Plaza', 0.5, 4], ['CHK', 'A chunkey game', 0.5, 4, 'pm'], ['FST', 'A harvest feast', 0.5, 4, 'pm'],
    ['MKT', 'Trade fair', 0.5, 4, 'am'], ['DNC', 'Falcon dancers', 0.5, 4],
  ],
  woodhenge: [
    ['WDH', 'Woodhenge', 0.5, 4], ['SNR', 'Equinox sunrise', 0.5, 4, 'am'], ['PST', 'The red cedar posts', 0.5, 4],
    ['SKY', 'Sky watchers', 0.5, 4], ['ALN', 'Aligned mounds', 0.5, 4],
  ],
  mounds: [
    ['MSV', 'Mound 72', 0.5, 4], ['BED', 'The beaded burial', 0.5, 4], ['TWN', 'Twin Mounds', 0.5, 4],
    ['RDG', 'Rattlesnake Mound', 0.5, 4], ['CEM', 'The cemeteries', 0.5, 4],
  ],
  neighbourhoods: [
    ['HSE', 'Wall-trench houses', 0.5, 3], ['MAZ', 'Maize fields', 0.5, 4], ['PTT', 'Shell-tempered pottery', 0.5, 4],
    ['HOE', 'Mill Creek chert hoes', 0.5, 4], ['SHL', 'Gulf shell beads', 0.5, 4], ['CPR', 'Copper from Lake Superior', 0.5, 4],
  ],
  waterways: [
    ['CHC', 'Cahokia Creek', 0.5, 4], ['BRW', 'Borrow pits', 0.5, 4], ['FSH', 'Fishing the oxbow lakes', 0.5, 4, 'am'],
    ['MSS', 'The Mississippi landing', 0.5, 4], ['DCK', 'Duck hunting', 0.5, 4],
  ],
  dayTrips: [
    ['STL', 'The St. Louis mound group', 1, 4], ['ESL', 'East St. Louis mounds', 1, 4], ['MTL', 'Mitchell site', 1, 4],
    ['EMR', 'Emerald Mound', 1, 4], ['BLF', 'The bluffs', 1, 4], ['PCC', 'Pulcher', 1, 4], ['MSR', 'The Missouri confluence', 1, 4],
    ['SLT', 'Salt springs', 1, 4],
  ],
  transport: [
    ['$CNO', 'A dugout canoe', 0.5, 4], ['$TRL', 'A footpath', 0.5, 4], ['$PTR', 'Porters', 0.5, 4],
  ],
};

export const links = [
  ['monksMound', 'grandPlaza'], ['grandPlaza', 'woodhenge'], ['grandPlaza', 'mounds'], ['grandPlaza', 'neighbourhoods'],
  ['neighbourhoods', 'waterways'], ['mounds', 'neighbourhoods'], ['woodhenge', 'mounds'],
  ['$CNO', 'waterways'], ['$CNO', 'STL'], ['$CNO', 'ESL'], ['$CNO', 'MSR'], ['$CNO', 'PCC'], ['$TRL', 'neighbourhoods'],
  ['$TRL', 'MTL'], ['$TRL', 'EMR'], ['$TRL', 'BLF'], ['$TRL', 'SLT'], ['$PTR', 'grandPlaza'], ['$PTR', 'monksMound'], ['$PTR', 'BLF'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
