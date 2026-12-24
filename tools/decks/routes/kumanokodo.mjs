// Kumano Kodo trail deck (Grand Tour plan, design/deck-tiles/kumanokodo.md). Opens with a win on Kyoto.
// The Nakahechi pilgrimage from Tanabe to the three Kumano shrines, with the Kohechi from Kōya-san.
// Branches: The Nakahechi from Tanabe or Takijiri-oji over the hills by Chikatsuyu (naka), or the Kohechi from
// Kōya-san by Ōmata, the Obako-toge pass and Totsukawa (kohechi); they meet at Hongū.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'KumanoKodoDeck',
  title: 'Kumano Kodo',
  kind: 'trail',
  country: 'JPN',
  tileSet: 'KumanoKodo',
  region: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.65); a game averages 23 rounds and 19.8 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Trailheads', [
    ['TAN', 'Tanabe', 'start', 2, 'naka'],
    ['TAK', 'Takijiri-oji', 'start', 2, 'naka'],
    ['KOY', 'Kōya-san', 'start', 2, 'kohechi'],
    ['OKU', 'Okunoin cemetery', 'walk', 2, 'kohechi'],
    ['SHU', 'Shukubo temple stay', 'camp', 2, 'kohechi'],
    ['TCI', 'Tanabe izakaya alley', 'walk', 2, 'naka'],
  ]],
  ['Into the hills', [
    ['TAI', 'Tainai-kuguri rock', 'walk', 2, 'naka'],
    ['TKH', 'Takahara', 'camp', 2, 'naka'],
    ['TKK', 'Takahara Kumano-jinja', 'walk', 2, 'naka'],
    ['KIR', 'Kirime-oji', 'walk', 2, 'naka'],
    ['OMA', 'Omata', 'walk', 2, 'kohechi'],
    ['MIU', 'Miura-guchi (Kohechi)', 'camp', 2, 'kohechi'],
    ['OBA', 'Obako-toge pass (Kohechi)', 'walk', 2, 'kohechi'],
    ['TOT', 'Totsukawa onsen', 'camp', 2, 'kohechi'],
  ]],
  ['Chikatsuyu', [
    ['JUJ', 'Jujo-oji', 'walk', 2, 'naka'],
    ['GYU', 'Gyuba-doji statue', 'walk', 2, 'naka'],
    ['CHI', 'Chikatsuyu', 'camp', 2, 'naka'],
    ['TSU', 'Tsugizakura-oji cedars', 'walk', 2, 'naka'],
    ['NOJ', 'Nonaka spring', 'walk', 2, 'naka'],
    ['MIN', 'Minshuku dinner', 'walk', 2, 'naka'],
  ]],
  ['To Hongū', [
    ['HOS', 'Hosshinmon-oji', 'walk', 2, 'naka'],
    ['FUS', 'Fushiogami-oji', 'walk', 2, 'naka'],
    ['HON', 'Kumano Hongū Taisha', 'walk', 2, 'all'],
    ['OYU', 'Ōyunohara giant torii', 'walk', 2, 'all'],
    ['KAM', 'Kumano Hongū Heritage Center', 'walk', 2, 'all'],
    ['KUM', 'Hongū village', 'camp', 2, 'all'],
  ]],
  ['Onsen villages', [
    ['YUN', 'Yunomine onsen', 'camp', 2, 'all'],
    ['TSB', 'Tsuboyu bath', 'walk', 2, 'all'],
    ['KAW', 'Kawayu onsen', 'camp', 2, 'all'],
    ['SEN', 'Sennin-buro river bath', 'walk', 2, 'all'],
    ['WAT', 'Watarase onsen', 'camp', 2, 'all'],
    ['DAI', 'Dainichi-goe', 'walk', 2, 'all'],
  ]],
  ['Kogumotori-goe', [
    ['UKE', 'Ukegawa', 'walk', 2, 'all'],
    ['KOG', 'Kogumotori-goe', 'walk', 2, 'all'],
    ['HYA', 'Hyakken-gura lookout', 'walk', 2, 'all'],
  ]],
  ['Ogumotori-goe', [
    ['KOT', 'Koguchi', 'camp', 2, 'all'],
    ['OGU', 'Ogumotori-goe', 'walk', 2, 'all'],
    ['ECH', 'Echizen-toge pass', 'walk', 2, 'all'],
    ['FUN', 'Funami-chaya teahouse ruins', 'walk', 2, 'all'],
  ]],
  ['Nachi', [
    ['NAC', 'Kumano Nachi Taisha', 'walk', 2, 'all'],
    ['SEI', 'Seiganto-ji pagoda', 'walk', 2, 'all'],
    ['NFA', 'Nachi Falls', 'finish', 2, 'all'],
    ['DSS', 'Daimon-zaka stone steps', 'walk', 2, 'all'],
    ['KAT', 'Katsuura tuna market', 'walk', 2, 'all'],
    ['SHI', 'Shingu Kamikura shrine', 'walk', 2, 'all'],
  ]],
  ['Shingū', [
    ['HAY', 'Kumano Hayatama Taisha', 'finish', 2, 'all'],
  ]],
];

export const transport = [
  ['$BUS', 'Ryujin bus', 2, 'all', 'Into the hills'],
  ['$BOT', 'Kumano River boat', 2, 'all', 'To Hongū'],
  ['$BAG', 'Luggage transfer', 2, 'all'],
  ['$TRN', 'Kuroshio express', 2, 'all', 'Trailheads'],
];

export const weather = [
  ['~RAI', 'Tsuyu rain', 2],   // Stage 3 or 4
  ['~TYP', 'Typhoon closure', 4],   // Stage 6
  ['~FOG', 'Mist in the cedars', 1],   // Stage 2
];

export const links = [
  ['TOT', 'HON'],
  ['TOT', 'OYU'],
  ['TOT', 'KAM'],
  ['TOT', 'KUM'],
];

export const icons = {
  TAN: '🎒', TAK: '🎒', KOY: '🎒', OKU: '🥾', SHU: '🛕', TCI: '🥾', TAI: '🥾', TKH: '⛺', TKK: '🥾', KIR: '🥾',
  OMA: '🥾', MIU: '⛺', OBA: '🏔️', TOT: '♨️', JUJ: '🥾', GYU: '🗿', CHI: '⛺', TSU: '🥾', NOJ: '🥾', MIN: '🍽️',
  HOS: '🥾', FUS: '🥾', HON: '⛩️', OYU: '⛩️', KAM: '🥾', KUM: '🏘️', YUN: '♨️', TSB: '♨️', KAW: '♨️', SEN: '♨️',
  WAT: '♨️', DAI: '🥾', UKE: '🥾', KOG: '🥾', HYA: '🌄', KOT: '⛺', OGU: '🥾', ECH: '🏔️', FUN: '🏛️', NAC: '⛩️',
  SEI: '🛕', NFA: '🏁', DSS: '🥾', HAY: '🏁', KAT: '🛍️', SHI: '⛩️', $BUS: '🚌', $BOT: '⛴️', $BAG: '🥾', $TRN: '🚂',
  '~RAI': '🌧️', '~TYP': '🌀', '~FOG': '🌫️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BAG': 1, '$BUS': 1, 'HON': 1, 'KAM': 1, 'KUM': 1, 'OYU': 1, '$BOT': 1, 'FUS': 1, 'HOS': 1, 'CHI': 1,
  'GYU': 1, 'JUJ': 1, 'MIN': 1, 'NOJ': 1, 'TSU': 1, '$TRN': 1, 'DAI': 1, 'KAW': 1, 'SEN': 1, 'TSB': 1,
  'WAT': 1, 'YUN': 1, 'KIR': 1, 'TAI': 1, 'TKH': 1, 'TKK': 1, 'ECH': 1, 'FUN': 1, 'HYA': 1, 'KOG': 1,
  'KOT': 1, 'OGU': 1, 'TOT': 1, 'UKE': 1, 'DSS': 1, 'KAT': 1, 'NAC': 1, 'NFA': 2, 'SEI': 1, 'SHI': 1,
  'KOY': 1, 'MIU': 1, 'OBA': 1, 'OKU': 1, 'OMA': 1, 'SHU': 1, 'TAK': 1, 'TAN': 1, 'TCI': 1, 'HAY': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
