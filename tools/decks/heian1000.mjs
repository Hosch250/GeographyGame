// Heian-kyō (1000) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Japan's old provinces. Not balanced yet.
// Kyoto at the height of the Fujiwara: Murasaki Shikibu writing The Tale of Genji and Sei Shōnagon The Pillow Book at
// rival empresses' courts, moon-viewing, poetry contests and incense matches, and the great shrine festivals.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HeianKyo1000Deck',
  title: 'Heian-kyō',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.22, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1000,
};

export const areas = {
  palace: [
    ['DAI', 'The Greater Palace', 0.5, 2], ['SSD', 'The Shishinden', 0.5, 2], ['SRY', 'The Seiryōden', 0.5, 2],
    ['EMP', 'Empress Teishi\'s court', 0.5, 2], ['SHO', 'Empress Shōshi\'s court', 0.5, 2], ['RSM', 'The Rashōmon', 0.5, 2],
  ],
  fujiwara: [
    ['TSC', 'Michinaga\'s Tsuchimikado mansion', 0.5, 1], ['MUR', 'Murasaki writing Genji', 0.5, 1], ['SEI', 'Sei Shōnagon\'s lists', 0.5, 2],
    ['POE', 'A poetry contest', 0.5, 2, 'pm'], ['INC', 'An incense match', 0.5, 2], ['KMR', 'Kemari football', 0.5, 2],
  ],
  temples: [
    ['TOJ', 'Tō-ji', 0.5, 2], ['SAI', 'Sai-ji', 0.5, 2], ['ROK', 'Rokkaku-dō', 0.5, 2],
    ['KMZ', 'Kamo shrines', 0.5, 2], ['YSK', 'Yasaka shrine', 0.5, 2], ['KYM', 'Kiyomizu-dera', 0.5, 2],
  ],
  festivals: [
    ['AOI', 'The Aoi festival procession', 0.5, 1, 'am'], ['GIO', 'The Gion goryōe', 0.5, 2], ['MOO', 'Moon-viewing', 0.5, 1, 'pm'],
    ['TNB', 'Tanabata', 0.5, 1, 'pm'], ['CHR', 'Cherry blossom viewing', 0.5, 2], ['SNO', 'Snow-viewing', 0.5, 2],
  ],
  city: [
    ['SZK', 'Suzaku avenue', 0.5, 1], ['EMK', 'The East Market', 0.5, 1, 'am'], ['SNS', 'Shinsen-en garden', 0.5, 2],
    ['KMG', 'The Kamo river banks', 0.5, 2], ['OXC', 'An ox carriage traffic jam', 0.5, 2],
  ],
  arts: [
    ['SCR', 'Painting an emaki scroll', 0.5, 1], ['CAL', 'Kana calligraphy', 0.5, 2], ['KOT', 'Playing the koto', 0.5, 1, 'pm'],
    ['ROB', 'Twelve-layer robes', 0.5, 2], ['FAN', 'Fan papers', 0.5, 1],
  ],
  dayTrips: [
    ['UJI', 'Uji', 1, 2], ['HIE', 'Mount Hiei', 1, 2], ['ISH', 'Ishiyama-dera', 1, 2], ['KRM', 'Kurama', 1, 2],
    ['OHR', 'Ōharano shrine', 1, 1], ['BIW', 'Lake Biwa', 1, 2],
    ['DGJ', 'Daigo-ji', 1, 2],
    ['HSD', 'The pilgrimage to Hase-dera', 1, 2],
    ['ARM', 'The Arima hot springs', 1, 2],
  ],
  north: [
    ['KTN', 'The Kitano shrine', 0.5, 1],
    ['NIN', 'Ninna-ji', 0.5, 1],
  ],
  west: [
    ['DKJ', 'Daikaku-ji', 0.5, 1],
    ['KRJ', 'Kōryū-ji', 0.5, 1],
    ['MTN', 'The Matsunoo shrine', 0.5, 1],
  ],
  east: [
    ['RKH', 'Rokuharamitsu-ji', 0.5, 1],
    ['FSI', 'The Fushimi Inari shrine', 0.5, 2],
    ['OSB', 'The Ōsaka barrier', 0.5, 2],
  ],
  ujiTown: [
    ['UJB', 'The Uji bridge', 0.5, 1],
  ],
  sag: [['SAG', 'Sagano', 0.5, 1]],
  ara: [['ARA', 'Arashiyama', 0.5, 1]],
  transport: [
    ['$OXC', 'An ox carriage', 0.5, 2], ['$PAL', 'A palanquin', 0.5, 2], ['$HRS', 'A horse', 0.5, 2],
  ],
};

export const links = [
  ['SSD', 'POE'], ['EMP', 'SEI'], ['SSD', 'SNS'], ['RSM', 'EMK'], ['SEI', 'KOT'], ['POE', 'CAL'], ['SEI', 'SNO'],
  ['POE', 'TNB'], ['EMK', 'TOJ'], ['OXC', 'ROK'], ['OXC', 'CHR'], ['SNS', 'MOO'], ['YSK', 'GIO'], ['KMZ', 'AOI'],
  ['ROB', 'SHO'], ['KOT', 'EMP'], ['$OXC', 'DAI'], ['$OXC', 'POE'], ['$OXC', 'SZK'], ['$OXC', 'SAG'], ['$OXC', 'ARA'],
  ['$PAL', 'KYM'], ['$PAL', 'UJI'], ['$PAL', 'ISH'], ['$PAL', 'OHR'], ['$HRS', 'HIE'], ['$HRS', 'KRM'], ['$HRS', 'BIW'],
  ['$HRS', 'UJI'], ['ISH', 'BIW'], ['HIE', 'BIW'], ['SAG', 'ARA'], ['KRM', 'HIE'], ['$HRS', 'KMG'], ['KTN', 'DAI'],
  ['NIN', 'SRY'], ['KTN', 'ROK'], ['NIN', 'KMZ'], ['DKJ', 'SAG'], ['DKJ', 'ARA'], ['RKH', 'YSK'], ['FSI', 'TOJ'],
  ['RKH', 'GIO'], ['FSI', 'CHR'], ['OSB', 'ISH'], ['OSB', 'BIW'], ['OSB', '$HRS'], ['UJB', 'UJI'], ['UJB', '$OXC'],
  ['DGJ', 'FSI'], ['DGJ', '$PAL'], ['HSD', 'UJB'], ['HSD', '$OXC'], ['ARM', 'MTN'], ['ARM', '$HRS'], ['KTN', 'KRM'],
  // retune: transport lines and new links
  ['SNO', 'KOT'], ['EMP', 'SNO'], ['SRY', 'CAL'], ['SHO', 'SNO'], ['SNO', 'ROB'], ['SSD', 'TNB'], ['SHO', 'KOT'],
  ['SSD', 'CAL'], ['SRY', 'POE'], ['EMP', 'ROB'], ['EMP', 'CAL'], ['SNO', 'CAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
