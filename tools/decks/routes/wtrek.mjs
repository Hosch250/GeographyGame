// W Trek trail deck (Grand Tour plan, design/deck-tiles/wtrek.md). Opens with a win on Patagonia.
// Torres del Paine: the W from Paine Grande or the Central sector, with O Circuit extensions.
// Branches: The W from the Pehoé catamaran or Hotel Lago Grey (w), or the O Circuit from the Central sector over John
// Gardner Pass (o); they meet at Grey Glacier and walk the W together to the Towers.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'WTrekDeck',
  title: 'W Trek',
  kind: 'trail',
  country: 'CHL',
  tileSet: 'WTrek',
  region: 1,
  summary: 'not balanced yet',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Trailheads', [
    ['PUD', 'Pudeto catamaran dock', 'start', 2, 'w'],
    ['LAA', 'Laguna Amarga', 'start', 2, 'o'],
    ['CEN', 'Welcome Centre', 'start', 2, 'o'],
    ['HTL', 'Hotel Las Torres', 'start', 2, 'o'],
    ['GRY', 'Hotel Lago Grey', 'start', 2, 'w'],
  ]],
  ['Lake Pehoé and the start', [
    ['CAT', 'Lake Pehoé crossing', 'walk', 2, 'w'],
    ['PGR', 'Paine Grande', 'camp', 2, 'w'],
    ['SAL', 'Salto Grande', 'walk', 2, 'w'],
    ['MIR', 'Mirador Cuernos', 'walk', 2, 'w'],
    ['SER', 'Serón', 'camp', 2, 'o'],
    ['PDI', 'Paso Dickson trail', 'walk', 2, 'o'],
  ]],
  ['Grey Glacier', [
    ['LGR', 'Lago Grey', 'walk', 2, 'w'],
    ['MGR', 'Mirador Grey', 'walk', 2, 'all'],
    ['GRE', 'Refugio Grey', 'camp', 2, 'all'],
    ['ICE', 'Grey Glacier ice hike', 'walk', 2, 'all'],
    ['KAY', 'Kayaking among the icebergs', 'walk', 2, 'all'],
    ['BRI', 'Suspension bridges', 'walk', 2, 'all'],
    ['PAS', 'Paso camp', 'camp', 2, 'o'],
    ['JOH', 'John Gardner Pass', 'walk', 2, 'o'],
    ['PER', 'Los Perros', 'camp', 2, 'o'],
    ['DIC', 'Dickson', 'camp', 2, 'o'],
  ]],
  ['Back along the lakes', [
    ['SKO', 'Skottsberg Lake', 'walk', 2, 'all'],
    ['ITA', 'Italiano', 'camp', 2, 'all'],
    ['FRA', 'Francés', 'camp', 2, 'all'],
    ['CUE', 'Los Cuernos', 'camp', 2, 'all'],
    ['NOR', 'Nordenskjöld Lake shore', 'walk', 2, 'all'],
  ]],
  ['French Valley', [
    ['VFR', 'French Valley', 'walk', 2, 'all'],
    ['MFR', 'Mirador Francés', 'walk', 2, 'all'],
    ['MBR', 'Mirador Británico', 'walk', 2, 'all'],
    ['AVA', 'Avalanches off the hanging glacier', 'walk', 2, 'all'],
    ['CON', 'Condor overhead', 'walk', 2, 'all'],
    ['GUA', 'Guanaco herd', 'walk', 2, 'all'],
    ['PUM', 'Puma tracks', 'walk', 2, 'all'],
  ]],
  ['Towards the Towers', [
    ['ATA', 'Ascencio Valley', 'walk', 2, 'all'],
    ['CHI', 'Chileno', 'camp', 2, 'all'],
    ['TOR', 'Central', 'camp', 2, 'all'],
    ['WIN', 'Windy Pass', 'walk', 2, 'all'],
    ['LEN', 'Lenga forest', 'walk', 2, 'all'],
    ['CHL', 'Refugio Chileno lunch', 'walk', 2, 'all'],
  ]],
  ['The Towers at dawn', [
    ['MOR', 'Moraine scramble', 'walk', 2, 'all'],
    ['BAS', 'Base of the Towers', 'walk', 2, 'all'],
    ['SNR', 'Sunrise on the Towers', 'walk', 2, 'all'],
  ]],
  ['Finish', [
    ['FIN', 'Laguna Amarga bus', 'finish', 2, 'all'],
    ['PNT', 'Puerto Natales', 'finish', 2, 'all'],
  ]],
];

export const transport = [
  ['$CTM', 'Pehoé catamaran', 2, 'w'],
  ['$SHU', 'Las Torres shuttle', 2, 'o'],
  ['$HOR', 'Horse to Chileno', 2, 'all'],
  ['$BUS', 'Bus from Puerto Natales', 2, 'all'],
];

export const weather = [
  ['~WND', 'Patagonian gale', 2],   // day 2
  ['~SNO', 'Snow on John Gardner Pass', 3],   // day 3
  ['~CLD', 'Towers in cloud', 4],   // day 4
];

export const links = [];

export const icons = {
  PUD: '⛴️', LAA: '💧', CEN: '🎒', HTL: '🛖', GRY: '🛖', CAT: '⛴️', PGR: '⛺', SAL: '🥾', MIR: '🌄', SER: '⛺',
  PDI: '🥾', LGR: '🥾', MGR: '🌄', GRE: '🛖', ICE: '🧊', KAY: '⛴️', BRI: '🌉', PAS: '⛺', JOH: '🏔️', PER: '⛺',
  DIC: '⛺', SKO: '💧', ITA: '⛺', FRA: '⛺', CUE: '⛺', NOR: '💧', VFR: '🏞️', MFR: '🌄', MBR: '🌄', AVA: '🧊',
  CON: '🐾', GUA: '🐾', PUM: '🐾', ATA: '🏞️', CHI: '⛺', TOR: '⛺', WIN: '🏔️', LEN: '🌲', CHL: '🍽️', MOR: '🥾',
  BAS: '🗼', SNR: '🌄', FIN: '🏁', PNT: '🏁', $CTM: '⛴️', $SHU: '🚌', $HOR: '🐎', $BUS: '🚌', '~WND': '🌬️',
  '~SNO': '🌨️', '~CLD': '☁️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
