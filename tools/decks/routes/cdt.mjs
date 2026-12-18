// Continental Divide Trail trail deck (Grand Tour plan, design/deck-tiles/cdt.md). Opens with a win on the USA.
// New Mexico to Montana along the Rockies. Part of the Triple Crown.
// Branches: From Crazy Cook by Lordsburg (official) or the Columbus alternate (columbus), the Gila River alternate
// (gila) past the cliff dwellings, and the Creede alternate (creede) round the Weminuche.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'ContinentalDivideTrailDeck',
  title: 'Continental Divide Trail',
  kind: 'trail',
  country: 'USA',
  tileSet: 'ContinentalDivideTrail',
  region: 0,
  summary: 'not balanced yet',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['New Mexico', [
    ['CRA', 'Crazy Cook Monument', 'start', 2, 'official'],
    ['COL', 'Columbus alternate', 'start', 2, 'columbus'],
    ['LOR', 'Lordsburg', 'camp', 2, 'official'],
    ['SIL', 'Silver City', 'camp', 2, 'official columbus gila'],
    ['GIL', 'Gila River alternate', 'walk', 2, 'gila'],
    ['GCD', 'Gila Cliff Dwellings', 'walk', 2, 'gila'],
    ['DOC', 'Doc Campbell\'s hot springs', 'camp', 2, 'gila'],
    ['PIE', 'Pie Town Toaster House', 'camp', 2, 'official gila columbus'],
    ['MAL', 'El Malpais lava', 'walk', 2, 'official gila columbus'],
    ['GRA', 'Grants', 'camp', 2, 'official gila columbus'],
    ['TAY', 'Mount Taylor', 'walk', 2, 'official'],
    ['CUB', 'Cuba', 'camp', 2, 'official'],
    ['GHO', 'Ghost Ranch', 'walk', 2, 'official gila columbus'],
    ['CHA', 'Chama', 'camp', 2, 'official gila columbus'],
  ]],
  ['Colorado', [
    ['SJM', 'San Juan Mountains', 'walk', 2, 'official'],
    ['WEM', 'Weminuche Wilderness', 'walk', 2, 'official'],
    ['PAG', 'Pagosa Springs hot springs', 'camp', 2, 'all'],
    ['SIV', 'Silverton', 'camp', 2, 'official'],
    ['CRE', 'Creede alternate', 'walk', 2, 'creede'],
    ['LAK', 'Lake City', 'camp', 2, 'all'],
    ['COP', 'Collegiate Peaks', 'walk', 2, 'all'],
    ['ELB', 'Mount Elbert side trip', 'walk', 2, 'all'],
    ['TWI', 'Twin Lakes', 'camp', 2, 'all'],
    ['LEA', 'Leadville', 'camp', 2, 'all'],
    ['GRY', 'Grays Peak', 'walk', 2, 'all'],
    ['GRL', 'Grand Lake', 'camp', 2, 'all'],
    ['RMN', 'Rocky Mountain National Park', 'walk', 2, 'all'],
    ['STB', 'Steamboat Springs', 'camp', 2, 'all'],
  ]],
  ['Wyoming', [
    ['BAS', 'Great Divide Basin', 'walk', 2, 'all'],
    ['ANT', 'Pronghorn on the basin', 'walk', 2, 'all'],
    ['RAW', 'Rawlins', 'camp', 2, 'all'],
    ['SOU', 'South Pass City', 'camp', 2, 'all'],
    ['WIN', 'Wind River Range', 'walk', 2, 'all'],
    ['CIR', 'Cirque of the Towers', 'walk', 2, 'all'],
    ['TIT', 'Titcomb Basin', 'walk', 2, 'all'],
    ['PIN', 'Pinedale', 'camp', 2, 'all'],
    ['DUB', 'Dubois', 'camp', 2, 'all'],
    ['YEL', 'Yellowstone', 'walk', 2, 'all'],
    ['OLD', 'Old Faithful', 'walk', 2, 'all'],
    ['GEY', 'Geyser basins', 'walk', 2, 'all'],
  ]],
  ['Idaho and Montana', [
    ['LIM', 'Lima', 'camp', 2, 'all'],
    ['LED', 'Leadore', 'camp', 2, 'all'],
    ['ANA', 'Anaconda Pintler', 'walk', 2, 'all'],
    ['BUT', 'Butte', 'camp', 2, 'all'],
    ['HEL', 'Helena', 'camp', 2, 'all'],
    ['LIN', 'Lincoln', 'camp', 2, 'all'],
    ['BOB', 'Bob Marshall Wilderness', 'walk', 2, 'all'],
    ['CHI', 'Chinese Wall', 'walk', 2, 'all'],
    ['EAS', 'East Glacier', 'camp', 2, 'all'],
    ['GLN', 'Glacier National Park', 'walk', 2, 'all'],
    ['GRI', 'Grinnell Glacier', 'walk', 2, 'all'],
    ['MAN', 'Many Glacier', 'camp', 2, 'all'],
    ['WAT', 'Waterton Lake', 'finish', 2, 'all'],
    ['CHE', 'Chief Mountain', 'finish', 2, 'all'],
  ]],
];

export const transport = [
  ['$HIT', 'Hitch to town', 2, 'all'],
  ['$SHU', 'Trail angel ride', 2, 'all'],
  ['$BOA', 'Waterton boat', 2, 'all'],
  ['$MAI', 'Resupply box', 2, 'all'],
];

export const weather = [
  ['~MON', 'Monsoon lightning', 1],   // Stage 1 or 2
  ['~SNO', 'San Juan snowpack', 3],   // Stage 2
  ['~WND', 'Basin wind', 4],   // Stage 3
  ['~FIR', 'Montana wildfire smoke', 5],   // Stage 4
  ['~EAR', 'Early-season snow in Glacier', 5],   // Stage 4
];

export const links = [];

export const icons = {
  CRA: '🗿', COL: '🎒', LOR: '⛺', SIL: '🏘️', GIL: '🏞️', GCD: '🥾', DOC: '♨️', PIE: '🍽️', MAL: '🌋', GRA: '⛺',
  TAY: '🏔️', CUB: '⛺', GHO: '🥾', CHA: '⛺', SJM: '🏔️', WEM: '🥾', PAG: '♨️', SIV: '⛺', CRE: '🥾', LAK: '💧',
  COP: '🏔️', ELB: '🏔️', TWI: '💧', LEA: '⛺', GRY: '🏔️', GRL: '💧', RMN: '🏔️', STB: '⛺', BAS: '🥾', ANT: '🥾',
  RAW: '⛺', SOU: '🏔️', WIN: '🏞️', CIR: '🗼', TIT: '🥾', PIN: '⛺', DUB: '⛺', YEL: '🥾', OLD: '🏘️', GEY: '♨️',
  LIM: '⛺', LED: '⛺', ANA: '🥾', BUT: '⛺', HEL: '⛺', LIN: '⛺', BOB: '🥾', CHI: '🏔️', EAS: '🧊', GLN: '🧊', GRI: '🧊',
  MAN: '🧊', WAT: '🏁', CHE: '🏁', $HIT: '🏘️', $SHU: '🥾', $BOA: '⛴️', $MAI: '🥾', '~MON': '⛈️', '~SNO': '🌨️',
  '~WND': '🌬️', '~FIR': '🔥', '~EAR': '❄️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
