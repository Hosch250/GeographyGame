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
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.70); a game averages 27 rounds and 19.6 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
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
export const copies = {
  'BUT': 1, 'CHE': 2, 'CHI': 1, 'DUB': 1, 'GHO': 1, 'SOU': 1, 'WAT': 2, 'WEM': 1, '$BOA': 1, '$SHU': 1,
  'CHA': 1, 'CRA': 1, 'DOC': 1, 'GCD': 1, 'GEY': 1, 'GIL': 1, 'GRI': 1, 'HEL': 1, 'LAK': 1, 'LEA': 1,
  'LED': 1, 'LIM': 1, 'MAL': 1, 'OLD': 1, 'PAG': 1, 'PIE': 1, 'RAW': 1, 'SIV': 1, 'STB': 1, '$HIT': 1,
  '$MAI': 1, 'ANA': 1, 'COL': 1, 'GLN': 1, 'PIN': 1, 'RMN': 1, 'SIL': 1, 'TIT': 1, 'WIN': 1, 'YEL': 1,
  'BOB': 1, 'CIR': 1, 'CRE': 1, 'CUB': 1, 'EAS': 1, 'ELB': 1, 'GRA': 1, 'GRL': 1, 'GRY': 1, 'LIN': 1,
  'LOR': 1, 'MAN': 1, 'TAY': 1, 'ANT': 1, 'BAS': 1, 'COP': 1, 'SJM': 1, 'TWI': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [
  ['$BOA', '$HIT'], ['$BOA', '$MAI'], ['$BOA', '$SHU'], ['$HIT', '$MAI'], ['$HIT', '$SHU'], ['$MAI', '$SHU'], ['$BOA', 'ANT'], ['$BOA', 'BAS'],
  ['$BOA', 'CIR'], ['$BOA', 'COP'], ['$BOA', 'DUB'], ['$BOA', 'ELB'], ['$BOA', 'GEY'], ['$BOA', 'GRL'], ['$BOA', 'GRY'], ['$BOA', 'LAK'],
  ['$BOA', 'LEA'], ['$BOA', 'OLD'], ['$BOA', 'PAG'], ['$BOA', 'PIN'], ['$BOA', 'RAW'], ['$BOA', 'RMN'], ['$BOA', 'SOU'], ['$BOA', 'STB'],
  ['$BOA', 'TIT'], ['$BOA', 'TWI'], ['$BOA', 'WIN'], ['$BOA', 'YEL'], ['$HIT', 'ANT'], ['$HIT', 'BAS'], ['$HIT', 'CIR'], ['$HIT', 'COP'],
  ['$HIT', 'DUB'], ['$HIT', 'ELB'], ['$HIT', 'GEY'], ['$HIT', 'GRL'], ['$HIT', 'GRY'], ['$HIT', 'LAK'], ['$HIT', 'LEA'], ['$HIT', 'OLD'],
  ['$HIT', 'PAG'], ['$HIT', 'PIN'], ['$HIT', 'RAW'], ['$HIT', 'RMN'], ['$HIT', 'SOU'], ['$HIT', 'STB'], ['$HIT', 'TIT'], ['$HIT', 'TWI'],
  ['$HIT', 'WIN'], ['$HIT', 'YEL'], ['$MAI', 'ANT'], ['$MAI', 'BAS'], ['$SHU', 'CIR'], ['$SHU', 'COP'], ['$SHU', 'DUB'], ['$SHU', 'ELB'],
  ['$SHU', 'GEY'], ['$SHU', 'GRL'], ['$SHU', 'GRY'], ['$SHU', 'LAK'], ['$SHU', 'LEA'], ['$SHU', 'OLD'], ['$SHU', 'PAG'], ['$SHU', 'PIN'],
  ['$SHU', 'RAW'], ['$SHU', 'RMN'], ['$SHU', 'SOU'], ['$SHU', 'STB'], ['$SHU', 'TIT'], ['$SHU', 'TWI'], ['$SHU', 'WIN'], ['$SHU', 'YEL'],
  ['$SHU', 'ANT'], ['$SHU', 'BAS'], ['$MAI', 'CIR'], ['$MAI', 'COP'], ['$MAI', 'DUB'], ['$MAI', 'ELB'], ['$MAI', 'GEY'], ['$MAI', 'GRL'],
  ['$MAI', 'GRY'], ['$MAI', 'LAK'], ['$MAI', 'LEA'], ['$MAI', 'OLD'], ['$MAI', 'PAG'], ['$MAI', 'PIN'], ['$MAI', 'RAW'], ['$MAI', 'RMN'],
  ['$MAI', 'SOU'], ['$MAI', 'STB'], ['$MAI', 'TIT'], ['$MAI', 'TWI'], ['$MAI', 'WIN'], ['$MAI', 'YEL'], ['$SHU', 'SIV'], ['$SHU', 'SJM'],
  ['$SHU', 'WEM'], ['$MAI', 'SIV'], ['$MAI', 'SJM'], ['$MAI', 'WEM'], ['$SHU', 'CHA'], ['$SHU', 'GHO'], ['ANT', 'BAS'], ['ANT', 'CIR'],
  ['ANT', 'COP'], ['ANT', 'DUB'], ['ANT', 'ELB'], ['ANT', 'GEY'], ['ANT', 'GRL'], ['ANT', 'GRY'], ['ANT', 'LAK'], ['ANT', 'LEA'],
  ['ANT', 'OLD'], ['ANT', 'PAG'], ['ANT', 'PIN'], ['ANT', 'RAW'], ['ANT', 'RMN'], ['ANT', 'SOU'], ['ANT', 'STB'], ['ANT', 'TIT'],
  ['ANT', 'TWI'], ['ANT', 'WIN'], ['ANT', 'YEL'], ['BAS', 'CIR'], ['BAS', 'COP'], ['BAS', 'DUB'], ['BAS', 'ELB'], ['BAS', 'GEY'],
  ['BAS', 'GRL'], ['BAS', 'GRY'], ['BAS', 'LAK'], ['BAS', 'LEA'], ['BAS', 'OLD'], ['BAS', 'PAG'], ['BAS', 'PIN'], ['BAS', 'RAW'],
  ['BAS', 'RMN'], ['BAS', 'SOU'], ['BAS', 'STB'], ['BAS', 'TIT'], ['BAS', 'TWI'], ['BAS', 'WIN'], ['BAS', 'YEL'], ['CIR', 'COP'],
  ['CIR', 'DUB'], ['CIR', 'ELB'], ['CIR', 'GEY'], ['CIR', 'GRL'], ['CIR', 'GRY'], ['LAK', 'LEA'], ['LAK', 'OLD'], ['LAK', 'PAG'],
  ['LAK', 'PIN'], ['LAK', 'RAW'], ['LAK', 'RMN'], ['LAK', 'SOU'], ['LAK', 'STB'], ['LAK', 'TIT'], ['LAK', 'TWI'], ['LAK', 'WIN'],
  ['LAK', 'YEL'], ['LEA', 'OLD'], ['LEA', 'PAG'], ['LEA', 'PIN'], ['LEA', 'RAW'], ['LEA', 'RMN'], ['LEA', 'SOU'], ['LEA', 'STB'],
  ['LEA', 'TIT'], ['LEA', 'TWI'], ['LEA', 'WIN'], ['LEA', 'YEL'], ['OLD', 'PAG'], ['OLD', 'PIN'], ['OLD', 'RAW'], ['OLD', 'RMN'],
  ['OLD', 'SOU'], ['OLD', 'STB'], ['OLD', 'TIT'], ['OLD', 'TWI'], ['OLD', 'WIN'], ['OLD', 'YEL'], ['PAG', 'PIN'], ['PAG', 'RAW'],
  ['PAG', 'RMN'], ['PAG', 'SOU'], ['PAG', 'STB'], ['PAG', 'TIT'], ['PAG', 'TWI'], ['PAG', 'WIN'], ['PAG', 'YEL'], ['PIN', 'RAW'],
  ['PIN', 'RMN'], ['PIN', 'SOU'], ['COP', 'DUB'], ['COP', 'ELB'], ['COP', 'GEY'], ['COP', 'GRL'], ['COP', 'GRY'], ['COP', 'SIV'],
  ['COP', 'SJM'], ['COP', 'WEM'], ['DUB', 'ELB'], ['DUB', 'GEY'], ['DUB', 'GRL'], ['DUB', 'GRY'], ['DUB', 'SIV'], ['DUB', 'SJM'],
  ['DUB', 'WEM'], ['ELB', 'GEY'], ['ELB', 'GRL'], ['ELB', 'GRY'], ['ELB', 'SIV'], ['ELB', 'SJM'], ['ELB', 'WEM'], ['GEY', 'GRL'],
  ['GEY', 'GRY'], ['GEY', 'SIV'], ['GEY', 'SJM'], ['GEY', 'WEM'], ['GRL', 'GRY'], ['GRL', 'SIV'], ['GRL', 'SJM'], ['GRL', 'WEM'],
  ['GRY', 'SIV'], ['GRY', 'SJM'], ['GRY', 'WEM'], ['SIV', 'SJM'], ['SIV', 'WEM'], ['SJM', 'WEM'], ['COP', 'STB'], ['COP', 'TIT'],
  ['COP', 'TWI'], ['COP', 'WIN'], ['COP', 'YEL'], ['DUB', 'STB'], ['DUB', 'TIT'], ['RAW', 'RMN'], ['RAW', 'SOU'], ['RAW', 'TWI'],
  ['RAW', 'WIN'], ['RAW', 'YEL'], ['RMN', 'SOU'], ['RMN', 'TWI'], ['RMN', 'WIN'], ['RMN', 'YEL'], ['SOU', 'TWI'], ['SOU', 'WIN'],
  ['SOU', 'YEL'], ['TWI', 'WIN'], ['TWI', 'YEL'], ['WIN', 'YEL'], ['CIR', 'RAW'], ['CIR', 'RMN'], ['CIR', 'SOU'], ['CIR', 'TWI'],
  ['CIR', 'WIN'], ['CIR', 'YEL'], ['RAW', 'STB'], ['RAW', 'TIT'], ['RMN', 'STB'], ['RMN', 'TIT'], ['SOU', 'STB'], ['SOU', 'TIT'],
  ['STB', 'TWI'], ['STB', 'WIN'], ['STB', 'YEL'], ['TIT', 'TWI'], ['TIT', 'WIN'], ['TIT', 'YEL'], ['$BOA', 'GRA'], ['$BOA', 'MAL'],
  ['$BOA', 'PIE'], ['$BOA', 'SIL'], ['$HIT', 'GRA'], ['$HIT', 'MAL'], ['$HIT', 'PIE'], ['ANA', 'PIN'], ['BOB', 'PIN'], ['BUT', 'PIN'],
  ['CHE', 'PIN'], ['CHI', 'PIN'], ['EAS', 'PIN'], ['GLN', 'PIN'], ['GRI', 'PIN'], ['HEL', 'PIN'], ['LED', 'PIN'], ['LIM', 'PIN'],
  ['LIN', 'PIN'], ['MAN', 'PIN'], ['PIN', 'WAT'], ['$HIT', 'ANA'], ['$HIT', 'BOB'], ['$HIT', 'BUT'], ['$HIT', 'CHA'], ['$HIT', 'CHE'],
  ['$HIT', 'CHI'], ['$HIT', 'EAS'], ['$HIT', 'GHO'], ['$HIT', 'GLN'], ['$HIT', 'GRI'], ['$HIT', 'HEL'], ['$HIT', 'LED'], ['$HIT', 'LIM'],
  ['$HIT', 'LIN'], ['$HIT', 'MAN'], ['$HIT', 'SIL'], ['$HIT', 'WAT'], ['$MAI', 'ANA'], ['$MAI', 'BOB'], ['$MAI', 'BUT'], ['$MAI', 'CHA'],
  ['$MAI', 'CHE'], ['$MAI', 'CHI'], ['$MAI', 'EAS'], ['$BOA', 'GHO'], ['$BOA', 'SIV'], ['$BOA', 'SJM'], ['$BOA', 'WEM'], ['ELB', 'GHO'],
  ['ELB', 'GRA'], ['ELB', 'MAL'], ['ELB', 'PIE'], ['ELB', 'SIL'], ['GHO', 'GRA'], ['GHO', 'GRL'], ['GHO', 'GRY'], ['GHO', 'MAL'],
  ['GHO', 'PIE'], ['GHO', 'SIL'], ['GHO', 'SIV'], ['GHO', 'SJM'], ['GHO', 'WEM'], ['GRA', 'GRL'], ['GRA', 'GRY'], ['GRA', 'MAL'],
  ['GRA', 'PIE'], ['GRA', 'SIL'], ['GRA', 'SIV'], ['GRA', 'SJM'], ['GRA', 'WEM'], ['GRL', 'MAL'], ['GRL', 'PIE'], ['GRL', 'SIL'],
  ['GRY', 'MAL'], ['GRY', 'PIE'], ['GRY', 'SIL'], ['MAL', 'PIE'], ['MAL', 'SIL'], ['MAL', 'SIV'], ['MAL', 'SJM'], ['MAL', 'WEM'],
  ['GEY', 'GLN'], ['GEY', 'GRI'], ['GEY', 'HEL'], ['GEY', 'LED'], ['GEY', 'LIM'], ['GEY', 'LIN'], ['GEY', 'MAN'], ['GEY', 'WAT'],
  ['$SHU', 'GLN'], ['$SHU', 'GRI'], ['$SHU', 'HEL'], ['$SHU', 'LED'], ['$SHU', 'LIM'], ['$SHU', 'LIN'], ['$SHU', 'MAN'], ['$SHU', 'WAT'],
  ['ANA', 'GEY'], ['BOB', 'GEY'], ['BUT', 'GEY'], ['CHE', 'GEY'], ['CHI', 'GEY'], ['CRE', 'GEY'], ['EAS', 'GEY'], ['GLN', 'GRI'],
  ['GLN', 'HEL'], ['GLN', 'LED'], ['GLN', 'LIM'], ['GLN', 'LIN'], ['GLN', 'MAN'], ['GLN', 'WAT'], ['GRI', 'HEL'], ['GRI', 'LED'],
  ['GRI', 'LIM'], ['GRI', 'LIN'], ['GRI', 'MAN'], ['CHA', 'CRA'], ['CHA', 'CUB'], ['CHA', 'LOR'], ['CHA', 'TAY'], ['CHA', 'LAK'],
  ['CHA', 'LEA'], ['CHA', 'PAG'], ['CHA', 'STB'], ['CRA', 'CUB'], ['CRA', 'LOR'], ['CRA', 'TAY'], ['CUB', 'LOR'], ['CUB', 'TAY'],
  ['LOR', 'TAY'], ['$BOA', 'CHA'], ['ANA', 'DUB'], ['BOB', 'DUB'], ['BUT', 'DUB'], ['CHA', 'RMN'], ['CHA', 'SIV'], ['CHA', 'SJM'],
  ['CHA', 'TWI'], ['CHA', 'WEM'], ['CHE', 'DUB'], ['CHI', 'DUB'], ['CRA', 'LAK'], ['CRA', 'LEA'], ['CRA', 'PAG'], ['CRA', 'STB'],
  ['CRE', 'DUB'], ['CUB', 'LAK'], ['CUB', 'LEA'], ['CUB', 'PAG'], ['CIR', 'EAS'], ['CIR', 'OLD'], ['CIR', 'TIT'], ['EAS', 'OLD'],
  ['EAS', 'TIT'], ['ANA', 'CIR'], ['ANA', 'EAS'], ['ANA', 'OLD'], ['ANA', 'TIT'], ['BOB', 'CIR'], ['BOB', 'EAS'], ['BOB', 'OLD'],
  ['BOB', 'TIT'], ['BUT', 'CIR'], ['BUT', 'EAS'], ['BUT', 'OLD'], ['BUT', 'TIT'], ['CHE', 'CIR'], ['CHE', 'EAS'], ['CHE', 'OLD'],
  ['CHE', 'TIT'], ['CHI', 'CIR'], ['CHI', 'EAS'], ['CHI', 'OLD'], ['CHI', 'TIT'], ['CIR', 'CRE'], ['CIR', 'WAT'], ['CRE', 'OLD'],
  ['CRE', 'TIT'], ['EAS', 'RAW'], ['EAS', 'SOU'], ['ELB', 'WIN'], ['ELB', 'YEL'], ['GRL', 'WIN'], ['GRL', 'YEL'], ['GRY', 'WIN'],
  ['GRY', 'YEL'], ['HEL', 'WIN'], ['HEL', 'YEL'], ['LED', 'WIN'], ['LED', 'YEL'], ['LIM', 'WIN'], ['LIM', 'YEL'], ['LIN', 'WIN'],
  ['LIN', 'YEL'], ['MAN', 'WIN'], ['MAN', 'YEL'], ['SIV', 'WIN'], ['SIV', 'YEL'], ['SJM', 'WIN'], ['SJM', 'YEL'], ['WAT', 'WIN'],
  ['WAT', 'YEL'], ['WEM', 'WIN'], ['WEM', 'YEL'], ['$BOA', 'HEL'], ['$BOA', 'LED'], ['$BOA', 'LIM'], ['$BOA', 'LIN'], ['$BOA', 'MAN'],
  ['$BOA', 'WAT'], ['COP', 'RAW'], ['COP', 'RMN'], ['COP', 'SOU'], ['COP', 'DOC'], ['COP', 'GCD'], ['COP', 'GIL'], ['COP', 'LAK'],
  ['COP', 'LEA'], ['COP', 'LOR'], ['COP', 'PAG'], ['COP', 'PIE'], ['COP', 'SIL'], ['COP', 'TAY'], ['DOC', 'RMN'], ['DOC', 'STB'],
  ['DOC', 'TWI'], ['GCD', 'RMN'], ['GCD', 'STB'], ['GCD', 'TWI'], ['GIL', 'RMN'], ['GIL', 'STB'], ['GIL', 'TWI'], ['LOR', 'RMN'],
  ['LOR', 'STB'], ['LOR', 'TWI'], ['PIE', 'RMN'], ['PIE', 'STB'], ['PIE', 'TWI'], ['$MAI', 'CRE'], ['$MAI', 'SIL'], ['$MAI', 'TAY'],
  ['CRE', 'RAW'], ['CRE', 'SOU'], ['ELB', 'RAW'], ['ELB', 'SOU'], ['GRL', 'RAW'], ['GRL', 'SOU'], ['GRY', 'RAW'], ['GRY', 'SOU'],
  ['RAW', 'SIV'], ['RAW', 'SJM'], ['RAW', 'WEM'], ['SIV', 'SOU'], ['SJM', 'SOU'], ['SOU', 'WEM'], ['$MAI', 'COL'], ['$MAI', 'HEL'],
  ['$MAI', 'LED'], ['$MAI', 'LIM'], ['$MAI', 'LIN'], ['$MAI', 'MAN'], ['$MAI', 'WAT'], ['ANA', 'RAW'], ['ANA', 'SOU'], ['BOB', 'RAW'],
  ['DUB', 'LAK'], ['DUB', 'LEA'], ['DUB', 'PAG'], ['LAK', 'SIL'], ['LAK', 'TAY'], ['LEA', 'SIL'], ['LEA', 'TAY'], ['PAG', 'SIL'],
  ['PAG', 'TAY'], ['BUT', 'CHE'], ['BUT', 'CHI'], ['CHE', 'CHI'], ['COL', 'LAK'], ['COL', 'LEA'], ['COL', 'PAG'], ['ELB', 'LAK'],
  ['ELB', 'LEA'], ['ELB', 'PAG'], ['GRL', 'LAK'], ['GRL', 'LEA'], ['GRL', 'PAG'], ['GRY', 'LAK'], ['GRY', 'LEA'], ['GRY', 'PAG'],
  ['LAK', 'SIV'], ['$SHU', 'BOB'], ['$SHU', 'CUB'], ['BOB', 'GRI'], ['BOB', 'HEL'], ['BOB', 'LED'], ['BOB', 'LIM'], ['BOB', 'LIN'],
  ['BOB', 'MAN'], ['BOB', 'WAT'], ['CUB', 'SJM'], ['CUB', 'WEM'], ['GRI', 'WAT'], ['HEL', 'LED'], ['HEL', 'LIM'], ['HEL', 'LIN'],
  ['HEL', 'MAN'], ['HEL', 'WAT'], ['LED', 'LIM'], ['LED', 'LIN'], ['LED', 'MAN'], ['LED', 'WAT'], ['LIM', 'LIN'], ['LIM', 'MAN'],
  ['LIM', 'WAT'], ['ANA', 'ANT'], ['ANA', 'BAS'], ['ANA', 'BUT'], ['ANA', 'CHE'], ['ANA', 'CHI'], ['ANA', 'GLN'], ['ANT', 'BUT'],
  ['ANT', 'CHE'], ['ANT', 'CHI'], ['ANT', 'CRE'], ['ANT', 'GLN'], ['ANT', 'SIV'], ['ANT', 'SJM'], ['BAS', 'BUT'], ['BAS', 'CHE'],
  ['BAS', 'CHI'], ['BAS', 'CRE'], ['BAS', 'GLN'], ['BAS', 'SIV'], ['BAS', 'SJM'], ['BUT', 'GLN'], ['CHE', 'GLN'], ['CHI', 'GLN'],
  ['CRA', 'GRA'], ['CRA', 'MAL'], ['CRA', 'PIE'], ['CRA', 'TWI'], ['CRA', 'WEM'], ['DOC', 'GCD'], ['DOC', 'GIL'], ['DOC', 'GRA'],
  ['DOC', 'MAL'], ['DOC', 'PIE'], ['GCD', 'GIL'], ['GCD', 'GRA'], ['GCD', 'MAL'], ['GCD', 'PIE'], ['GIL', 'GRA'], ['GIL', 'MAL'],
  ['GIL', 'PIE'], ['GRA', 'LOR'], ['GRA', 'STB'], ['GRA', 'TWI'], ['LOR', 'MAL'], ['LOR', 'PIE'], ['$BOA', 'GRI'], ['$BOA', 'TAY'],
  ['$SHU', 'SIL'], ['$SHU', 'TAY'], ['DUB', 'GRI'], ['DUB', 'OLD'], ['DUB', 'RMN'], ['GHO', 'RMN'], ['GHO', 'STB'], ['GHO', 'TAY'],
  ['GRI', 'OLD'], ['GRI', 'TIT'], ['OLD', 'WEM'], ['RMN', 'SIL'], ['RMN', 'TAY'], ['RMN', 'WEM'], ['SIL', 'STB'], ['SIL', 'TAY'],
  ['SIL', 'WEM'], ['STB', 'TAY'], ['STB', 'TIT'], ['COL', 'ELB'], ['COL', 'GRL'], ['COL', 'GRY'], ['COL', 'TWI'], ['CRE', 'ELB'],
  ['CRE', 'GRL'], ['CRE', 'GRY'], ['CRE', 'PIN'], ['CRE', 'TWI'], ['CUB', 'ELB'], ['CUB', 'GRL'], ['CUB', 'GRY'], ['CUB', 'SIV'],
  ['CUB', 'TWI'], ['ELB', 'PIN'], ['ELB', 'TWI'], ['GRL', 'PIN'], ['GRL', 'TWI'], ['GRY', 'PIN'], ['GRY', 'TWI'], ['CIR', 'SJM'],
  ['LOR', 'SJM'], ['SJM', 'TIT'], ['$BOA', 'EAS'], ['$BOA', 'LOR'], ['$SHU', 'EAS'], ['$SHU', 'LOR'], ['CIR', 'LIN'], ['CIR', 'MAN'],
  ['CIR', 'SIV'], ['EAS', 'LIN'], ['EAS', 'MAN'], ['LEA', 'SJM'], ['LIN', 'MAN'], ['LIN', 'TIT'], ['LOR', 'SIV'], ['MAN', 'TIT'],
  ['OLD', 'SJM'], ['PAG', 'SJM'],
];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
