// Laugavegur trail deck (Grand Tour plan, design/deck-tiles/laugavegur.md). Opens with a win on Iceland.
// Landmannalaugar's rhyolite hills to the valley of Þórsmörk, with the Fimmvörðuháls extension to Skógar.
// Branches: The Laugavegur to Húsadalur, Langidalur and the Þórsmörk bus (laug), or on from Básar over Fimmvörðuháls
// to Skógafoss (fimm).
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'LaugavegurDeck',
  title: 'Laugavegur',
  kind: 'trail',
  country: 'ISL',
  tileSet: 'Laugavegur',
  region: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.69); a game averages 22 rounds and 16.4 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Landmannalaugar', [
    ['LML', 'Landmannalaugar', 'start', 2, 'all'],
    ['HOT', 'Landmannalaugar hot spring', 'walk', 2, 'all'],
    ['LAU', 'Laugahraun lava field', 'walk', 2, 'all'],
    ['BRE', 'Brennisteinsalda', 'walk', 2, 'all'],
    ['BLA', 'Bláhnúkur', 'walk', 2, 'all'],
    ['GRA', 'Grænagil gorge', 'walk', 2, 'all'],
    ['LJO', 'Ljótipollur crater', 'walk', 2, 'all'],
    ['FRO', 'Frostastaðavatn', 'walk', 2, 'all'],
  ]],
  ['Over the rhyolite', [
    ['STO', 'Stórihver geothermal area', 'walk', 2, 'all'],
    ['SNO', 'Snowfields above Hrafntinnusker', 'walk', 2, 'all'],
    ['HRA', 'Hrafntinnusker hut', 'camp', 2, 'all'],
    ['OBS', 'Obsidian fields', 'walk', 2, 'all'],
    ['ICE', 'Ice caves of Hrafntinnusker', 'walk', 2, 'all'],
    ['SOL', 'Söðull ridge', 'walk', 2, 'all'],
    ['JOK', 'Jökultungur descent', 'walk', 2, 'all'],
  ]],
  ['Lake Álftavatn', [
    ['ALF', 'Álftavatn hut', 'camp', 2, 'all'],
    ['GRF', 'Grashagi stream ford', 'walk', 2, 'all'],
    ['HVA', 'Hvanngil hut', 'camp', 2, 'all'],
    ['KAL', 'Kaldaklofskvísl bridge', 'walk', 2, 'all'],
    ['BRA', 'Bratthálskvísl ford', 'walk', 2, 'all'],
    ['STR', 'Stórasúla', 'walk', 2, 'all'],
  ]],
  ['The black desert', [
    ['MAE', 'Mælifellssandur', 'walk', 2, 'all'],
    ['BLF', 'Bláfjallakvísl ford', 'walk', 2, 'all'],
    ['INN', 'Innri-Emstruá bridge', 'walk', 2, 'all'],
    ['EMS', 'Emstrur (Botnar) hut', 'camp', 2, 'all'],
    ['MAR', 'Markarfljótsgljúfur canyon', 'walk', 2, 'all'],
    ['ENT', 'Entujökull view', 'walk', 2, 'all'],
  ]],
  ['Into Þórsmörk', [
    ['SYD', 'Syðri-Emstruá gorge', 'walk', 2, 'all'],
    ['FAG', 'Fauskheiði', 'walk', 2, 'all'],
    ['BIR', 'Birch woods', 'walk', 2, 'all'],
    ['THR', 'Þröngá river ford', 'walk', 2, 'all'],
    ['HUS', 'Húsadalur', 'camp', 2, 'laug'],
    ['LAN', 'Langidalur', 'camp', 2, 'laug'],
    ['BAS', 'Básar', 'camp', 2, 'fimm'],
    ['VAL', 'Valahnúkur viewpoint', 'walk', 2, 'all'],
    ['STA', 'Stakkholtsgjá canyon', 'walk', 2, 'all'],
    ['TIN', 'Tindfjöll view', 'walk', 2, 'all'],
  ]],
  ['Fimmvörðuháls', [
    ['KAT', 'Kattahryggir ridge', 'walk', 2, 'fimm'],
    ['MOD', 'Magni and Móði craters', 'walk', 2, 'fimm'],
    ['BAL', 'Baldvinsskáli hut', 'camp', 2, 'fimm'],
    ['FIM', 'Fimmvörðuháls pass', 'walk', 2, 'fimm'],
    ['WAT', 'Skógá waterfall trail', 'walk', 2, 'fimm'],
  ]],
  ['Finish', [
    ['THO', 'Þórsmörk bus stop', 'finish', 2, 'laug'],
    ['SKO', 'Skógafoss', 'finish', 2, 'fimm'],
  ]],
];

export const transport = [
  ['$BUS', 'Highland bus', 2, 'all'],
  ['$SUP', 'Super Jeep', 2, 'all'],
  ['$BAG', 'Bag transfer between huts', 2, 'laug'],
  ['$TRK', 'Mountain truck across the Krossá', 2, 'all'],
];

export const weather = [
  ['~WND', 'Highland gale', 1],   // Stage 2
  ['~SNO', 'Summer snow at Hrafntinnusker', 1],   // Stage 2
  ['~FLO', 'Swollen rivers at the fords', 2],   // Stage 3 or 4
  ['~FOG', 'Fog on Fimmvörðuháls', 4],   // Stage 6
];

export const links = [
  ['THO', 'SYD'],
  ['THO', 'FAG'],
  ['THO', 'BIR'],
  ['THO', 'THR'],
  ['THO', 'VAL'],
  ['THO', 'STA'],
  ['THO', 'TIN'],
];

export const icons = {
  LML: '🎒', HOT: '♨️', LAU: '🌋', BRE: '🥾', BLA: '🥾', GRA: '🏞️', LJO: '🌋', FRO: '🥾', STO: '♨️', SNO: '🧊',
  HRA: '🛖', OBS: '🥾', ICE: '🧊', SOL: '🏔️', JOK: '🥾', ALF: '🛖', GRF: '🥾', HVA: '🛖', KAL: '🌉', BRA: '🥾',
  STR: '🥾', MAE: '🥾', BLF: '🥾', INN: '🌉', EMS: '🛖', MAR: '🏞️', ENT: '🌄', SYD: '🏞️', FAG: '🥾', BIR: '🌲',
  THR: '🏞️', HUS: '⛺', LAN: '⛺', BAS: '⛺', VAL: '🌄', STA: '🏞️', TIN: '🌄', KAT: '🏔️', MOD: '🌋', BAL: '🛖',
  FIM: '🏔️', WAT: '💦', THO: '🏁', SKO: '🏁', $BUS: '🚌', $SUP: '🥾', $BAG: '🛖', $TRK: '🏔️', '~WND': '🌬️',
  '~SNO': '🌨️', '~FLO': '🌊', '~FOG': '🌫️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BAG': 1, '$SUP': 1, '$BUS': 2, 'HRA': 1, 'ICE': 1, 'JOK': 1, 'OBS': 1, 'SNO': 1, 'SOL': 1, 'STO': 1,
  'SYD': 1, 'THR': 1, 'TIN': 1, 'VAL': 1, 'BIR': 1, 'BLF': 1, 'EMS': 1, 'ENT': 1, 'FAG': 1, 'INN': 1,
  'MAE': 1, 'MAR': 1, 'STA': 1, 'ALF': 1, 'BAS': 1, 'BRA': 1, 'GRF': 1, 'HVA': 1, 'KAL': 1, 'STR': 1,
  '$TRK': 1, 'BLA': 1, 'BRE': 1, 'FRO': 1, 'GRA': 1, 'HOT': 1, 'HUS': 1, 'LAN': 1, 'LAU': 1, 'LJO': 1,
  'LML': 1, 'BAL': 1, 'FIM': 1, 'KAT': 1, 'MOD': 1, 'WAT': 1, 'THO': 2, 'SKO': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [
  ['$BUS', '$SUP'], ['$BUS', '$TRK'], ['$SUP', '$TRK'], ['$BAG', '$BUS'], ['$BAG', '$SUP'], ['$BAG', '$TRK'], ['$BUS', 'BIR'], ['$BUS', 'BLF'],
  ['$BUS', 'EMS'], ['$BUS', 'ENT'], ['$BUS', 'FAG'], ['$BUS', 'INN'], ['$BUS', 'MAE'], ['$BUS', 'MAR'], ['$BUS', 'STA'], ['$BUS', 'SYD'],
  ['$BUS', 'THR'], ['$BUS', 'TIN'], ['$BUS', 'VAL'], ['$SUP', 'BIR'], ['$SUP', 'BLF'], ['$SUP', 'EMS'], ['$SUP', 'ENT'], ['$SUP', 'FAG'],
  ['$SUP', 'INN'], ['$SUP', 'MAE'], ['$SUP', 'MAR'], ['$SUP', 'STA'], ['$TRK', 'HRA'], ['$TRK', 'ICE'], ['$TRK', 'JOK'], ['$TRK', 'OBS'],
  ['$TRK', 'SNO'], ['$TRK', 'SOL'], ['$TRK', 'STO'], ['$TRK', 'SYD'], ['$TRK', 'THR'], ['$TRK', 'TIN'], ['$TRK', 'VAL'], ['$TRK', 'BIR'],
  ['$TRK', 'BLF'], ['$TRK', 'EMS'], ['$TRK', 'ENT'], ['$TRK', 'FAG'], ['$TRK', 'INN'], ['$TRK', 'MAE'], ['$TRK', 'MAR'], ['$TRK', 'STA'],
  ['$TRK', 'ALF'], ['$TRK', 'BRA'], ['$TRK', 'GRF'], ['$TRK', 'HVA'], ['$TRK', 'KAL'], ['$TRK', 'STR'],
];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
