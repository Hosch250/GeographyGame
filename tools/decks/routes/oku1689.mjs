// The Narrow Road to the Deep North (1689) trail deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A trail under Japan's old provinces.
// Matsuo Bashō and Sora walked from Edo into the far north and down the Sea of Japan coast to Ōgaki, about 2,400 km
// in 150 days. The trail follows the travel sketch he made of it, in its order.
// Sources: Bashō, Oku no Hosomichi; Sora's diary.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'NarrowRoadToTheDeepNorthDeck',
  title: 'The Narrow Road to the Deep North',
  kind: 'trail',
  countries: ['JPN'],
  tileSet: 'NarrowRoadToTheDeepNorth',
  era: 'then',
  year: 1689,
  summary: 'mean + 1 SD of reshuffles before a win is 0.1 (mean 0.01); a game averages 19 rounds and 8.9 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
};

export const days = ['S W W C', 'W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['To the Shirakawa barrier', [
    ['FKG', 'Bashō\'s hut at Fukagawa', 'start', 2],
    ['SNJ', 'Farewells at Senju', 'start', 2],
    ['KUS', 'Sōka', 'walk', 2],
    ['MRO', 'Muro no Yashima', 'walk', 2],
    ['NIK', 'Nikkō', 'camp', 2],
    ['URA', 'The Urami falls', 'walk', 2],
    ['KRB', 'Kurobane', 'camp', 2],
    ['SSS', 'The Killing Stone', 'walk', 2],
    ['UNG', 'Unganji', 'walk', 2],
    ['SRK', 'The Shirakawa barrier', 'walk', 2],
  ]],
  ['Michinoku', [
    ['SKG', 'Sukagawa', 'camp', 2],
    ['SNB', 'Shinobu\'s dyeing stone', 'walk', 2],
    ['SND', 'Sendai', 'camp', 2],
    ['TSB', 'The Tsubo stone', 'walk', 2],
    ['SHG', 'Shiogama shrine', 'walk', 2],
    ['MTS', 'Matsushima', 'camp', 2],
    ['ISH', 'Ishinomaki', 'walk', 2],
    ['HRZ', 'Hiraizumi', 'walk', 2],
    ['TKD', '"Summer grasses"', 'walk', 2],
  ]],
  ['Dewa', [
    ['SHT', 'The Shitomae barrier', 'camp', 2],
    ['OBN', 'Obanazawa', 'camp', 2],
    ['RSS', 'Ryūshakuji', 'walk', 2],
    ['CCD', '"The voice of the cicadas"', 'walk', 2],
    ['MGM', 'The Mogami river', 'walk', 2],
    ['HAG', 'Mount Haguro', 'camp', 2],
    ['GSN', 'Mount Gassan', 'walk', 2],
    ['SKT', 'Sakata', 'walk', 2],
    ['KSK', 'Kisakata', 'camp', 2],
  ]],
  ['The Hokurikudō', [
    ['SDO', '"Rough sea, the Milky Way over Sado"', 'walk', 2],
    ['ICH', 'Ichiburi', 'camp', 2],
    ['KNZ', 'Kanazawa', 'walk', 2],
    ['KMT', 'Komatsu and Sanemori\'s helmet', 'walk', 2],
    ['YMN', 'Yamanaka hot spring', 'camp', 2],
    ['EIH', 'Eiheiji', 'walk', 2],
    ['TRG', 'Tsuruga', 'walk', 2],
    ['OGK', 'Ōgaki', 'finish', 2],
    ['ISE', 'On to Ise', 'finish', 2],
  ]],
];

export const anyStage = [
  ['HKU', 'A haiku', 'walk', 2],
  ['INN', 'A poor inn', 'camp', 2],
  ['RNG', 'A renga party', 'camp', 2],
];

export const transport = [
  ['$HRS', 'A borrowed horse', 2],
  ['$BOT', 'A riverboat', 2],
];

export const weather = [
  ['~RNY', 'The rainy season', 2],
  ['~HEA', 'Summer heat', 5],
];

export const links = [];

export const icons = {
  FKG: '🛖', SNJ: '👋', KUS: '🏘️', MRO: '⛩️', NIK: '⛩️', URA: '💧', KRB: '🏘️', SSS: '🪨', UNG: '🛕', SRK: '🚧',
  SKG: '🌾', SNB: '🪨', SND: '🏯', TSB: '🪨', SHG: '⛩️', MTS: '🏝️', ISH: '⚓', HRZ: '🏯', TKD: '🌾',
  SHT: '🚧', OBN: '🌸', RSS: '🛕', CCD: '🦗', MGM: '🌊', HAG: '⛰️', GSN: '🏔️', SKT: '⚓', KSK: '🏝️',
  SDO: '🌌', ICH: '🌙', KNZ: '🏯', KMT: '🪖', YMN: '♨️', EIH: '🛕', TRG: '🌕', OGK: '🏘️', ISE: '⛩️',
  HKU: '📝', INN: '🛏️', RNG: '📜', $HRS: '🐎', $BOT: '🛶', '~RNY': '🌧️', '~HEA': '☀️',
};

// For the Guidebook. In 1689 the poet Matsuo Bashō and his companion Sora walked for five months through northern
// Honshu. Poems are given in plain English versions.
export const history = {
  FKG: { now: 'Kōtō, Tokyo, Japan', src: 'Bashō, Oku no Hosomichi', text: 'Bashō sold his hut by the river before setting out.' },
  SNJ: { now: 'Senju, Tokyo, Japan', src: 'Bashō, Oku no Hosomichi', text: 'Friends saw him off by boat to Senju in spring 1689. He wrote of birds crying and fish with tears in their eyes.' },
  KUS: { now: 'Sōka, Saitama, Japan', src: 'Bashō, Oku no Hosomichi', text: 'The first night, already burdened by gifts he could not throw away.' },
  MRO: { now: 'Tochigi, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A shrine famous in poetry for its smoke.' },
  NIK: { now: 'Nikkō, Japan', src: 'Bashō, Oku no Hosomichi', text: '"How awe-inspiring: on the green leaves, the young leaves, the light of the sun."' },
  URA: { now: 'Nikkō, Japan', src: 'Bashō, Oku no Hosomichi', text: 'The "see from behind" falls, where you can walk behind the water.' },
  KRB: { now: 'Ōtawara, Japan', src: 'Bashō, Oku no Hosomichi', text: 'Bashō stayed nearly two weeks with friends here.' },
  SSS: { now: 'Nasu, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A rock said to be a fox spirit, giving off poison so strong dead bees and butterflies covered the sand.' },
  UNG: { now: 'Ōtawara, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A mountain temple where Bashō\'s Zen teacher Butchō had lived as a hermit.' },
  SRK: { now: 'Shirakawa, Japan', src: 'Bashō, Oku no Hosomichi', text: 'The old barrier into the north, long gone, famous in poetry.' },
  SKG: { now: 'Sukagawa, Japan', src: 'Bashō, Oku no Hosomichi', text: '"The beginning of poetry: a rice-planting song in the deep north."' },
  SNB: { now: 'Fukushima, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A stone once used to dye cloth, half buried. Villagers had pushed it over.' },
  SND: { now: 'Sendai, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A painter gave Bashō straw sandals with blue cords.' },
  TSB: { now: 'Tagajō, Japan', src: 'Bashō, Oku no Hosomichi', text: 'An 8th-century stone carved with the distances to the capital. Bashō wept to see it.' },
  SHG: { now: 'Shiogama, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A shrine by the bay.' },
  MTS: { now: 'Matsushima, Japan', src: 'Bashō, Oku no Hosomichi', text: 'Pine-covered islands in a bay. Bashō found it so beautiful he wrote no poem there.' },
  ISH: { now: 'Ishinomaki, Japan', src: 'Bashō, Oku no Hosomichi', text: 'Bashō got lost and ended up at this busy port.' },
  HRZ: { now: 'Hiraizumi, Japan', src: 'Bashō, Oku no Hosomichi', text: 'The capital of the Fujiwara lords, destroyed 500 years before. Only the golden hall survived.' },
  TKD: { now: 'Hiraizumi, Japan', src: 'Bashō, Oku no Hosomichi', text: '"Summer grasses: all that remains of warriors\' dreams."' },
  SHT: { now: 'Ōsaki, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A guardhouse where Bashō spent three rainy days: "Fleas, lice, a horse pissing by my pillow."' },
  OBN: { now: 'Obanazawa, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A rich safflower merchant, Seifū, made Bashō welcome.' },
  RSS: { now: 'Yamadera, Yamagata, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A temple of halls on a crag.' },
  CCD: { now: 'Yamadera, Yamagata, Japan', src: 'Bashō, Oku no Hosomichi', text: '"Stillness: seeping into the rocks, the voice of the cicadas."' },
  MGM: { now: 'Yamagata, Japan', src: 'Bashō, Oku no Hosomichi', text: '"Gathering the rains of May: how swift it is, the Mogami river."' },
  HAG: { now: 'Tsuruoka, Japan', src: 'Bashō, Oku no Hosomichi', text: 'One of the three holy mountains of Dewa, home of mountain ascetics.' },
  GSN: { now: 'Yamagata, Japan', src: 'Bashō, Oku no Hosomichi', text: 'Bashō climbed through cloud and snow to the summit.' },
  SKT: { now: 'Sakata, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A port at the Mogami\'s mouth.' },
  KSK: { now: 'Nikaho, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A lagoon of islands, Bashō wrote, like Matsushima but sad. An earthquake raised it into land in 1804.' },
  SDO: { now: 'Izumozaki, Japan', src: 'Bashō, Oku no Hosomichi', text: '"Rough sea: stretching out toward Sado, the River of Heaven."' },
  ICH: { now: 'Itoigawa, Japan', src: 'Bashō, Oku no Hosomichi', text: '"Under one roof, courtesans too were sleeping: bush clover and the moon."' },
  KNZ: { now: 'Kanazawa, Japan', src: 'Bashō, Oku no Hosomichi', text: 'Bashō came to meet a young poet and found he had died the winter before.' },
  KMT: { now: 'Komatsu, Japan', src: 'Bashō, Oku no Hosomichi', text: 'A shrine kept the helmet of Sanemori, an old warrior who dyed his hair black to fight: "How pitiful: beneath the helmet, a cricket."' },
  YMN: { now: 'Kaga, Japan', src: 'Bashō, Oku no Hosomichi', text: 'At this hot spring Sora fell ill and went on ahead, leaving Bashō alone.' },
  EIH: { now: 'Eiheiji, Fukui, Japan', src: 'Bashō, Oku no Hosomichi', text: 'The great Zen temple founded by Dōgen.' },
  TRG: { now: 'Tsuruga, Japan', src: 'Bashō, Oku no Hosomichi', text: 'Bashō hoped for the harvest moon. It rained.' },
  OGK: { now: 'Ōgaki, Japan', src: 'Bashō, Oku no Hosomichi', text: 'The journey ended here among friends, five months and some 2,400 km after it began.' },
  ISE: { now: 'Ise, Japan', src: 'Bashō, Oku no Hosomichi', text: 'He set off again at once, by boat, to see the Ise shrine\'s rebuilding.' },
  HKU: { src: 'Bashō, Oku no Hosomichi', text: 'Bashō\'s travel diary mixes prose with short poems.' },
  INN: { src: 'Bashō, Oku no Hosomichi', text: 'Many nights were spent in poor inns or farmhouses.' },
  RNG: { src: 'Bashō, Oku no Hosomichi', text: 'Poets met to compose linked verse, taking turns.' },
  $HRS: { src: 'Bashō, Oku no Hosomichi', text: 'On the Nasu moor a farmer lent Bashō a horse; two children ran after it.' },
  $BOT: { src: 'Bashō, Oku no Hosomichi', text: 'Bashō rode a boat down the Mogami.' },
  '~RNY': { src: 'Bashō, Oku no Hosomichi', text: 'The rains of early summer. It locks day 2 until the next turn of whoever drew it.' },
  '~HEA': { src: 'Bashō, Oku no Hosomichi', text: 'Midsummer heat on the Japan Sea coast. It locks day 5 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BOT': 3, '$HRS': 3, 'HKU': 2, 'INN': 2, 'RNG': 2, 'HRZ': 2, 'ISH': 2, 'MTS': 2, 'SHG': 2, 'SKG': 2,
  'SNB': 2, 'SND': 2, 'TKD': 2, 'TSB': 2, 'CCD': 2, 'GSN': 2, 'HAG': 2, 'KSK': 2, 'MGM': 2, 'OBN': 2,
  'RSS': 2, 'SHT': 2, 'SKT': 2, 'FKG': 1, 'KRB': 1, 'KUS': 1, 'MRO': 1, 'NIK': 1, 'SNJ': 1, 'SRK': 1,
  'SSS': 1, 'UNG': 1, 'URA': 1, 'EIH': 1, 'ICH': 1, 'ISE': 2, 'KMT': 1, 'KNZ': 1, 'OGK': 2, 'SDO': 1,
  'TRG': 1, 'YMN': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
