// Heian-kyō (1000) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Japan's old provinces. Not balanced yet.
// Kyoto at the height of the Fujiwara: Murasaki Shikibu writing The Tale of Genji and Sei Shōnagon The Pillow Book at
// rival empresses' courts, moon-viewing, poetry contests and incense matches, and the great shrine festivals.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HeianKyo1000Deck',
  title: 'Heian-kyō',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 5.7 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1000,
};

export const areas = {
  palace: [
    ['DAI', 'The Greater Palace', 0.5, 4], ['SSD', 'The Shishinden', 0.5, 4], ['SRY', 'The Seiryōden', 0.5, 4],
    ['EMP', 'Empress Teishi\'s court', 0.5, 4], ['SHO', 'Empress Shōshi\'s court', 0.5, 4], ['RSM', 'The Rashōmon', 0.5, 4],
  ],
  fujiwara: [
    ['TSC', 'Michinaga\'s Tsuchimikado mansion', 0.5, 4], ['MUR', 'Murasaki writing Genji', 0.5, 4], ['SEI', 'Sei Shōnagon\'s lists', 0.5, 4],
    ['POE', 'A poetry contest', 0.5, 4, 'pm'], ['INC', 'An incense match', 0.5, 4], ['KMR', 'Kemari football', 0.5, 4],
  ],
  temples: [
    ['TOJ', 'Tō-ji', 0.5, 4], ['SAI', 'Sai-ji', 0.5, 4], ['ROK', 'Rokkaku-dō', 0.5, 4],
    ['KMZ', 'Kamo shrines', 0.5, 4], ['YSK', 'Yasaka shrine', 0.5, 4], ['KYM', 'Kiyomizu-dera', 0.5, 4],
  ],
  festivals: [
    ['AOI', 'The Aoi festival procession', 0.5, 4, 'am'], ['GIO', 'The Gion goryōe', 0.5, 4], ['MOO', 'Moon-viewing', 0.5, 4, 'pm'],
    ['TNB', 'Tanabata', 0.5, 3, 'pm'], ['CHR', 'Cherry blossom viewing', 0.5, 4], ['SNO', 'Snow-viewing', 0.5, 4],
  ],
  city: [
    ['SZK', 'Suzaku avenue', 0.5, 4], ['EMK', 'The East Market', 0.5, 4, 'am'], ['SNS', 'Shinsen-en garden', 0.5, 4],
    ['KMG', 'The Kamo river banks', 0.5, 4], ['OXC', 'An ox carriage traffic jam', 0.5, 4],
  ],
  arts: [
    ['SCR', 'Painting an emaki scroll', 0.5, 4], ['CAL', 'Kana calligraphy', 0.5, 4], ['KOT', 'Playing the koto', 0.5, 3, 'pm'],
    ['ROB', 'Twelve-layer robes', 0.5, 4], ['FAN', 'Fan papers', 0.5, 4],
  ],
  dayTrips: [
    ['UJI', 'Uji', 1, 3], ['HIE', 'Mount Hiei', 1, 3], ['ISH', 'Ishiyama-dera', 1, 3], ['KRM', 'Kurama', 1, 3],
    ['SAG', 'Sagano', 1, 3], ['ARA', 'Arashiyama', 1, 3], ['OHR', 'Ōharano shrine', 1, 3], ['BIW', 'Lake Biwa', 1, 3],
  ],
  transport: [
    ['$OXC', 'An ox carriage', 0.5, 4], ['$PAL', 'A palanquin', 0.5, 3], ['$HRS', 'A horse', 0.5, 3],
  ],
};

export const links = [
  ['palace', 'fujiwara'], ['palace', 'city'], ['fujiwara', 'arts'], ['fujiwara', 'festivals'], ['city', 'temples'],
  ['city', 'festivals'], ['temples', 'festivals'], ['arts', 'palace'],
  ['$OXC', 'palace'], ['$OXC', 'fujiwara'], ['$OXC', 'city'], ['$OXC', 'SAG'], ['$OXC', 'ARA'], ['$PAL', 'temples'],
  ['$PAL', 'UJI'], ['$PAL', 'ISH'], ['$PAL', 'OHR'], ['$HRS', 'HIE'], ['$HRS', 'KRM'], ['$HRS', 'BIW'], ['$HRS', 'UJI'],
  ['ISH', 'BIW'], ['HIE', 'BIW'], ['SAG', 'ARA'], ['KRM', 'HIE'], ['$HRS', 'city'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
