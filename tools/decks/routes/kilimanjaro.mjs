// Kilimanjaro (Machame) trail deck (Grand Tour plan, design/deck-tiles/kilimanjaro.md). Opens with a win on Tanzania.
// Machame Gate over the Barranco Wall to Uhuru Peak, with the Lemosho, Umbwe and Rongai routes joining.
// Branches: the western routes (Machame, Lemosho and Umbwe) meet at Lava Tower, cross the Barranco Wall and summit
// from Barafu by Stella Point, then go down by Mweka; the eastern route (Rongai) climbs by Mawenzi Tarn, crosses the
// Saddle to Kibo Hut, summits by Gilman's Point and goes down the Marangu side by Horombo.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'KilimanjaroDeck',
  title: 'Kilimanjaro (Machame)',
  kind: 'trail',
  country: 'TZA',
  tileSet: 'Kilimanjaro',
  region: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.64); a game averages 24 rounds and 21.2 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

// summit night and the walk down share the last day, so the route camps at high camp the night before
// The two ways up: a route takes one, as their places don't link (export-cs.mjs names each branch's stages).
export const branches = [
  ['West', 'Machame, Lemosho and Umbwe', 'machame lemosho umbwe'],
  ['East', 'Rongai', 'rongai'],
];

export const days = ['S W C', 'W C', 'W C', 'W C', 'W W W F'];

export const stages = [
  ['Gates', [
    ['MOS', 'Moshi briefing', 'start', 2, 'all'],
    ['MAC', 'Machame Gate', 'start', 2, 'machame'],
    ['LEM', 'Londorossi Gate (Lemosho)', 'start', 2, 'lemosho'],
    ['UMB', 'Umbwe Gate', 'start', 2, 'umbwe'],
    ['RON', 'Rongai Gate', 'start', 2, 'rongai'],
  ]],
  ['Rainforest', [
    ['RAI', 'Montane rainforest', 'walk', 2, 'all'],
    ['COL', 'Colobus monkeys', 'walk', 2, 'all'],
    ['MCC', 'Machame Camp', 'camp', 2, 'machame'],
    ['MTI', 'Mti Mkubwa', 'camp', 2, 'lemosho'],
    ['UMC', 'Umbwe Cave Camp', 'camp', 2, 'umbwe'],
    ['SIM', 'Simba Camp', 'camp', 2, 'rongai'],
  ]],
  ['Moorland', [
    ['HEA', 'Giant heather', 'walk', 2, 'all'],
    ['SHI', 'Shira Plateau', 'walk', 2, 'machame lemosho'],
    ['SHC', 'Shira Camp', 'camp', 2, 'machame lemosho'],
    ['SHR', 'Shira 2 Camp', 'camp', 2, 'machame lemosho'],
    ['KIK', 'Kikelewa Caves', 'camp', 2, 'rongai'],
  ]],
  ['Lava Tower', [
    ['LAV', 'Lava Tower', 'walk', 2, 'machame lemosho umbwe'],
    ['ALP', 'Alpine desert', 'walk', 2, 'all'],
    ['GRO', 'Giant groundsels', 'walk', 2, 'machame lemosho umbwe'],
  ]],
  ['West: Barranco · East: Mawenzi Tarn', [
    ['BAR', 'Barranco Camp', 'camp', 2, 'machame lemosho umbwe'],
    ['BWA', 'Barranco Wall', 'walk', 2, 'machame lemosho umbwe'],
    ['KIS', 'Kissing Rock', 'walk', 2, 'machame lemosho umbwe'],
    ['MAW', 'Mawenzi Tarn', 'camp', 2, 'rongai'],
  ]],
  ['West: Karanga · East: the Saddle', [
    ['KAR', 'Karanga Valley', 'walk', 2, 'machame lemosho umbwe'],
    ['KAC', 'Karanga Camp', 'camp', 2, 'machame lemosho umbwe'],
    ['SAD', 'The Saddle', 'walk', 2, 'rongai'],
  ]],
  ['West: Barafu · East: Kibo Hut', [
    ['BAF', 'Barafu Camp', 'camp', 2, 'machame lemosho umbwe'],
    ['KIB', 'Kibo Hut', 'camp', 2, 'rongai'],
    ['SCH', 'School Hut', 'camp', 2, 'lemosho'],
    ['CRA', 'Crater Camp', 'camp', 2, 'lemosho umbwe'],
    ['ACC', 'Acclimatization walk', 'walk', 2, 'all'],
  ]],
  ['West: Stella Point · East: Gilman\'s Point', [
    ['MID', 'Midnight start', 'walk', 2, 'all'],
    ['GIL', 'Gilman\'s Point', 'walk', 2, 'rongai'],
    ['STE', 'Stella Point', 'walk', 2, 'machame lemosho umbwe'],
    ['SUN', 'Sunrise over Mawenzi', 'walk', 2, 'all'],
  ]],
  ['Summit', [
    ['GLA', 'Southern icefields', 'walk', 2, 'all'],
    ['UHU', 'Uhuru Peak', 'walk', 2, 'all'],
    ['ASH', 'Ash Pit', 'walk', 2, 'all'],
    ['REU', 'Reusch Crater', 'walk', 2, 'all'],
  ]],
  ['West: Mweka · East: Horombo', [
    ['MWE', 'Mweka Camp', 'camp', 2, 'machame lemosho umbwe'],
    ['MIL', 'Millennium Camp', 'camp', 2, 'machame lemosho umbwe'],
    ['HOR', 'Horombo Huts', 'camp', 2, 'rongai'],
    ['MFT', 'Mweka forest trail', 'walk', 1, 'machame lemosho umbwe'],
    ['MAU', 'Maundi Crater', 'walk', 1, 'rongai'],
  ]],
  ['West: Mweka Gate · East: Marangu Gate', [
    ['MWG', 'Mweka Gate certificate', 'finish', 2, 'machame lemosho umbwe'],
    ['MAG', 'Marangu Gate descent', 'finish', 2, 'rongai'],
  ]],
];

export const transport = [
  ['$POR', 'Porter team', 2, 'all'],
  ['$CHF', 'Cook and the mess tent', 2, 'all'],
  ['$JEE', 'Park jeep to the gate', 2, 'all', 'Gates'],
  ['$RES', 'Rescue stretcher down', 2, 'all', 'West: Mweka · East: Horombo'],
];

export const weather = [
  ['~SNO', 'Snow on the summit', 5],   // summit night
  ['~RAI', 'Rainforest downpour', 1],   // Stage 2
  ['~WND', 'Wind on the Barranco Wall', 3],   // Stage 4
  ['~ALT', 'Altitude sickness', 2],   // any day above 4,000 m
];

export const links = [];

export const icons = {
  MAU: '🌋',
  MFT: '🌳',
  MAC: '🎒', LEM: '🎒', RON: '🎒', UMB: '🎒', MOS: '🎒', RAI: '🥾', COL: '🥾', MCC: '⛺', MTI: '⛺',
  SIM: '⛺', UMC: '⛺', HEA: '🥾', SHI: '🥾', SHC: '⛺', SHR: '⛺', HOR: '🛖', KIK: '⛺',
  MAW: '💧', LAV: '🌋', ALP: '🏜️', GRO: '🥾', BAR: '⛺', BWA: '🏔️', KIS: '🥾', KAR: '🏞️', KAC: '⛺', SAD: '🥾',
  BAF: '⛺', KIB: '🛖', SCH: '🛖', CRA: '🌋', ACC: '🥾', MID: '🥾', GIL: '🥾', STE: '🥾', SUN: '🌄', GLA: '🧊',
  UHU: '🏔️', ASH: '🥾', REU: '🌋', MWE: '⛺', MIL: '⛺', MWG: '🏁', MAG: '🏁', $POR: '🎒', $CHF: '⛺', $JEE: '🥾',
  $RES: '🥾', '~SNO': '🌨️', '~RAI': '🌧️', '~WND': '🌬️', '~ALT': '🤕',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$CHF': 1, '$POR': 1, 'COL': 1, 'RAI': 1, 'ASH': 1, 'GLA': 1, 'HEA': 1, 'REU': 1, 'UHU': 1, 'MID': 1,
  'SUN': 1, '$JEE': 1, '$RES': 1, 'ACC': 1, 'ALP': 1, 'MOS': 1, 'SHC': 1, 'SHI': 1, 'SHR': 1, 'STE': 1,
  'GRO': 1, 'LAV': 1, 'MCC': 1, 'MTI': 1, 'BAF': 1, 'CRA': 1, 'GIL': 1, 'KAC': 1, 'KAR': 1, 'MFT': 1,
  'MIL': 1, 'MWE': 1, 'SCH': 1, 'BAR': 1, 'BWA': 1, 'HOR': 1, 'KIS': 1, 'MAU': 1, 'SIM': 1, 'UMC': 1,
  'KIB': 1, 'KIK': 1, 'LEM': 1, 'MAC': 1, 'RON': 1, 'UMB': 1, 'MWG': 2, 'MAG': 2, 'SAD': 1, 'MAW': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
