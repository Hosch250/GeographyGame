// Kilimanjaro (Machame) trail deck (Grand Tour plan, design/deck-tiles/kilimanjaro.md). Opens with a win on Tanzania.
// Machame Gate over the Barranco Wall to Uhuru Peak, with the Lemosho, Marangu and Rongai routes joining.
// Branches: Machame, Lemosho and Umbwe meet at Lava Tower, cross the Barranco Wall and summit from Barafu by Stella
// Point, then go down by Mweka; Marangu and Rongai cross the Saddle to Kibo Hut, summit by Gilman's Point and go down
// by Marangu, camping at Mweka on the way.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'KilimanjaroDeck',
  title: 'Kilimanjaro (Machame)',
  kind: 'trail',
  country: 'TZA',
  tileSet: 'Kilimanjaro',
  region: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 0.7 (mean 0.21); a game averages 18 rounds and 10.7 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies); quicker than the 0.75 mean even at its fewest copies',
};

// summit night and the walk down share the last day, so the route camps at high camp the night before
export const days = ['S W C', 'W C', 'W C', 'W C', 'W W W F'];

export const stages = [
  ['Gates', [
    ['MAC', 'Machame Gate', 'start', 2, 'machame'],
    ['LEM', 'Londorossi Gate (Lemosho)', 'start', 2, 'lemosho'],
    ['MAR', 'Marangu Gate', 'start', 2, 'marangu'],
    ['RON', 'Rongai Gate', 'start', 2, 'rongai'],
    ['UMB', 'Umbwe Gate', 'start', 2, 'umbwe'],
    ['MOS', 'Moshi briefing', 'start', 2, 'all'],
  ]],
  ['Rainforest', [
    ['RAI', 'Montane rainforest', 'walk', 2, 'all'],
    ['COL', 'Colobus monkeys', 'walk', 2, 'all'],
    ['MCC', 'Machame Camp', 'camp', 2, 'machame'],
    ['MTI', 'Mti Mkubwa', 'camp', 2, 'lemosho'],
    ['MAN', 'Mandara Huts', 'camp', 2, 'marangu'],
    ['MAU', 'Maundi Crater', 'walk', 2, 'marangu'],
    ['SIM', 'Simba Camp', 'camp', 2, 'rongai'],
    ['UMC', 'Umbwe Cave Camp', 'camp', 2, 'umbwe'],
  ]],
  ['Heath and moorland', [
    ['HEA', 'Giant heather', 'walk', 2, 'all'],
    ['SHI', 'Shira Plateau', 'walk', 2, 'machame lemosho'],
    ['SHC', 'Shira Camp', 'camp', 2, 'machame lemosho'],
    ['SHR', 'Shira 2 Camp', 'camp', 2, 'machame lemosho'],
    ['HOR', 'Horombo Huts', 'camp', 2, 'marangu'],
    ['ZEB', 'Zebra Rocks', 'walk', 2, 'marangu'],
    ['KIK', 'Kikelewa Caves', 'camp', 2, 'rongai'],
    ['MAW', 'Mawenzi Tarn', 'camp', 2, 'rongai'],
  ]],
  ['Lava Tower', [
    ['LAV', 'Lava Tower', 'walk', 2, 'machame lemosho umbwe'],
    ['ALP', 'Alpine desert', 'walk', 2, 'all'],
    ['GRO', 'Giant groundsels', 'walk', 2, 'machame lemosho umbwe'],
    ['BAR', 'Barranco Camp', 'camp', 2, 'machame lemosho umbwe'],
    ['BWA', 'Barranco Wall', 'walk', 2, 'machame lemosho umbwe'],
    ['KIS', 'Kissing Rock', 'walk', 2, 'machame lemosho umbwe'],
    ['KAR', 'Karanga Valley', 'walk', 2, 'machame lemosho umbwe'],
    ['KAC', 'Karanga Camp', 'camp', 2, 'machame lemosho umbwe'],
    ['SAD', 'The Saddle', 'walk', 2, 'marangu rongai'],
  ]],
  ['High camp', [
    ['BAF', 'Barafu Camp', 'camp', 2, 'machame lemosho umbwe'],
    ['KIB', 'Kibo Hut', 'camp', 2, 'marangu rongai'],
    ['SCH', 'School Hut', 'camp', 2, 'lemosho'],
    ['CRA', 'Crater Camp', 'camp', 2, 'lemosho umbwe'],
    ['ACC', 'Acclimatization walk', 'walk', 2, 'all'],
  ]],
  ['Summit night', [
    ['MID', 'Midnight start', 'walk', 2, 'all'],
    ['GIL', 'Gilman\'s Point', 'walk', 2, 'marangu rongai'],
    ['STE', 'Stella Point', 'walk', 2, 'machame lemosho umbwe'],
    ['SUN', 'Sunrise over Mawenzi', 'walk', 2, 'all'],
    ['GLA', 'Southern icefields', 'walk', 2, 'all'],
    ['UHU', 'Uhuru Peak', 'walk', 2, 'all'],
    ['ASH', 'Ash Pit', 'walk', 2, 'all'],
    ['REU', 'Reusch Crater', 'walk', 2, 'all'],
  ]],
  ['Down', [
    ['MWE', 'Mweka Camp', 'camp', 2, 'all'],
    ['MIL', 'Millennium Camp', 'camp', 2, 'machame lemosho umbwe'],
    ['MWG', 'Mweka Gate certificate', 'finish', 2, 'machame lemosho umbwe'],
    ['MAG', 'Marangu Gate descent', 'finish', 2, 'marangu rongai'],
  ]],
];

export const transport = [
  ['$POR', 'Porter team', 2, 'all'],
  ['$CHF', 'Cook and the mess tent', 2, 'all'],
  ['$JEE', 'Park jeep to the gate', 2, 'all'],
  ['$RES', 'Rescue stretcher down', 2, 'all'],
];

export const weather = [
  ['~SNO', 'Snow on the summit', 5],   // summit night
  ['~RAI', 'Rainforest downpour', 1],   // Stage 2
  ['~WND', 'Wind on the Barranco Wall', 3],   // Stage 4
  ['~ALT', 'Altitude sickness', 2],   // any day above 4,000 m
];

export const links = [];

export const icons = {
  MAC: '🎒', LEM: '🎒', MAR: '🎒', RON: '🎒', UMB: '🎒', MOS: '🎒', RAI: '🥾', COL: '🥾', MCC: '⛺', MTI: '⛺',
  MAN: '🛖', MAU: '🌋', SIM: '⛺', UMC: '⛺', HEA: '🥾', SHI: '🥾', SHC: '⛺', SHR: '⛺', HOR: '🛖', ZEB: '🥾', KIK: '⛺',
  MAW: '💧', LAV: '🌋', ALP: '🏜️', GRO: '🥾', BAR: '⛺', BWA: '🏔️', KIS: '🥾', KAR: '🏞️', KAC: '⛺', SAD: '🥾',
  BAF: '⛺', KIB: '🛖', SCH: '🛖', CRA: '🌋', ACC: '🥾', MID: '🥾', GIL: '🥾', STE: '🥾', SUN: '🌄', GLA: '🧊',
  UHU: '🏔️', ASH: '🥾', REU: '🌋', MWE: '⛺', MIL: '⛺', MWG: '🏁', MAG: '🏁', $POR: '⛴️', $CHF: '⛺', $JEE: '🥾',
  $RES: '🥾', '~SNO': '🌨️', '~RAI': '🌧️', '~WND': '🌬️', '~ALT': '🤕',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$CHF': 1, '$JEE': 1, '$POR': 1, '$RES': 1, 'HEA': 1, 'ACC': 1, 'ALP': 1, 'COL': 1, 'RAI': 1, 'BAF': 1,
  'CRA': 1, 'SCH': 1, 'ASH': 1, 'GLA': 1, 'MID': 1, 'REU': 1, 'SUN': 1, 'UHU': 1, 'BAR': 1, 'BWA': 1,
  'GRO': 1, 'KAC': 1, 'KAR': 1, 'KIS': 1, 'LAV': 1, 'SHC': 1, 'SHI': 1, 'SHR': 1, 'MOS': 1, 'STE': 1,
  'MWE': 1, 'GIL': 1, 'KIB': 1, 'MIL': 1, 'MWG': 2, 'HOR': 1, 'MAG': 2, 'MAN': 1, 'MAU': 1, 'MCC': 1,
  'MTI': 1, 'SAD': 1, 'ZEB': 1, 'KIK': 1, 'MAW': 1, 'SIM': 1, 'MAR': 1, 'UMC': 1, 'LEM': 1, 'MAC': 1,
  'RON': 1, 'UMB': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
