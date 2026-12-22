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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
