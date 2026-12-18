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
  summary: 'not balanced yet',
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
  ['Kogumotori-goe and Ogumotori-goe', [
    ['UKE', 'Ukegawa', 'walk', 2, 'all'],
    ['KOG', 'Kogumotori-goe', 'walk', 2, 'all'],
    ['HYA', 'Hyakken-gura lookout', 'walk', 2, 'all'],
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
    ['HAY', 'Kumano Hayatama Taisha', 'finish', 2, 'all'],
    ['KAT', 'Katsuura tuna market', 'walk', 2, 'all'],
    ['SHI', 'Shingu Kamikura shrine', 'walk', 2, 'all'],
  ]],
];

export const transport = [
  ['$BUS', 'Ryujin bus', 2, 'all'],
  ['$BOT', 'Kumano River boat', 2, 'all'],
  ['$BAG', 'Luggage transfer', 2, 'all'],
  ['$TRN', 'Kuroshio express', 2, 'all'],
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
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
