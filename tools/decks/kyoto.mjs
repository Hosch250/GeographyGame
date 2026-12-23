// Kyoto destination deck (Grand Tour plan). City deck under Japan. Not balanced yet.
// Day trips leave from Kyoto Station: the Shinkansen to Himeji, the JR lines to Nara and Uji, and the Haruka to Kansai Airport (KIX).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KyotoDeck',
  title: 'Kyoto',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.72, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  higashiyama: [
    ['KIY', 'Kiyomizu-dera', 0.5, 2, 'am'],
    ['SAN', 'Sannenzaka and Ninenzaka lanes', 0.5, 3],
    ['KOD', 'Kōdai-ji', 0.5, 3],
    ['YAS', 'Yasaka Shrine', 0.5, 3],
    ['MAR', 'Maruyama Park', 0.5, 3],
    ['CHI', 'Chion-in', 0.5, 3],
    ['SHO', 'Shōren-in', 0.5, 3],
    ['SAJ', 'Sanjūsangen-dō', 0.5, 3],
    ['KNM', 'Kyoto National Museum', 0.5, 3],
  ],
  gion: [
    ['GIO', 'Gion at dusk, spotting geiko', 0.5, 2, 'pm'],
    ['HAN', 'Hanamikoji Street', 0.5, 2],
    ['MAI', 'Maiko dinner show', 0.5, 2, 'pm'],
    ['SHI', 'Shirakawa canal', 0.5, 2],
    ['KEN', 'Kennin-ji', 0.5, 2],
    ['TEA', 'Tea ceremony', 0.5, 2],
  ],
  northernHigashiyama: [
    ['GIN', 'Ginkaku-ji, the Silver Pavilion', 0.5, 3],
    ['PHI', 'Philosopher\'s Path', 0.5, 2],
    ['NAN', 'Nanzen-ji and the aqueduct', 0.5, 2],
    ['EIK', 'Eikan-dō', 0.5, 2],
    ['HEI', 'Heian Shrine', 0.5, 2],
  ],
  centralKyoto: [
    ['NIS', 'Nishiki Market', 0.5, 2],
    ['PON', 'Pontochō dinner', 0.5, 2, 'pm'],
    ['NIJ', 'Nijō Castle', 0.5, 3],
    ['IMP', 'Kyoto Imperial Palace', 0.5, 3],
    ['MAN', 'Kyoto International Manga Museum', 0.5, 2],
    ['TER', 'Teramachi arcade', 0.5, 2],
    ['KAM', 'Kamogawa riverbank', 0.5, 3],
  ],
  stationArea: [
    ['FUS', 'Fushimi Inari\'s torii gates', 0.5, 2, 'am'],
    ['TOJ', 'Tō-ji pagoda', 0.5, 2],
    ['HIG', 'Higashi Hongan-ji', 0.5, 2],
    ['TOW', 'Kyoto Tower', 0.5, 3],
    ['TOF', 'Tōfuku-ji', 0.5, 2],
    ['SAK', 'Fushimi sake breweries', 0.5, 2],
  ],
  northwest: [
    ['KIN', 'Kinkaku-ji, the Golden Pavilion', 0.5, 2],
    ['RYO', 'Ryōan-ji rock garden', 0.5, 2],
    ['NIN', 'Ninna-ji', 0.5, 2],
    ['DAI', 'Daitoku-ji Zen temples', 0.5, 2],
    ['KIT', 'Kitano Tenmangū', 0.5, 2],
  ],
  arashiyama: [
    ['BAM', 'Arashiyama Bamboo Grove', 0.5, 1, 'am'],
    ['TEN', 'Tenryū-ji', 0.5, 2],
    ['MON', 'Iwatayama Monkey Park', 0.5, 2],
    ['TOG', 'Togetsukyō Bridge', 0.5, 3],
    ['OKO', 'Ōkōchi Sansō villa', 0.5, 2],
    ['HOZ', 'Hozugawa river boat', 0.5, 3],
  ],
  northernMountains: [
    ['KUR', 'Kurama to Kibune hike', 1, 2],
    ['OHA', 'Ōhara and Sanzen-in', 1, 2],
    ['HIE', 'Mount Hiei and Enryaku-ji', 1, 2],
    ['KOK', 'Kokedera, the Moss Temple', 0.5, 2],
  ],
  dayTrips: [
    ['NAR', 'Nara\'s deer and Tōdai-ji', 1, 3],
    ['UJI', 'Uji, green tea and Byōdō-in', 0.5, 3],
    ['OSA', 'Osaka\'s Dōtonbori', 1, 3],
    ['HIM', 'Himeji Castle', 1, 3],
    ['AMA', 'Amanohashidate', 1, 3],
    ['MIH', 'Miho Museum', 1, 3],
    ['KIX', 'Kansai Airport', 0.5, 3],
  ],
  transport: [
    ['$BUS', 'City bus', 0.5, 2],
    ['$SUB', 'Subway', 0.5, 2],
    ['$SAG', 'Sagano Romantic Train', 0.5, 2],
    ['$SHI', 'Shinkansen from Kyoto Station', 0.5, 2],
    ['$EIZ', 'Eizan railway', 0.5, 2],
  ],
};

export const links = [
  // Higashiyama
  ['KIY', 'SAN'], ['SAN', 'KOD'], ['KOD', 'YAS'], ['YAS', 'MAR'], ['MAR', 'CHI'], ['CHI', 'SHO'], ['KIY', 'SAJ'],
  ['SAJ', 'KNM'],
  // Gion
  ['YAS', 'GIO'], ['GIO', 'HAN'], ['HAN', 'MAI'], ['GIO', 'SHI'], ['SHI', 'KEN'], ['KEN', 'HAN'], ['TEA', 'GIO'],
  // northern Higashiyama
  ['GIN', 'PHI'], ['PHI', 'NAN'], ['NAN', 'EIK'], ['EIK', 'HEI'], ['HEI', 'SHO'],
  // central Kyoto
  ['NIS', 'TER'], ['TER', 'PON'], ['PON', 'KAM'], ['KAM', 'GIO'], ['NIS', 'NIJ'], ['NIJ', 'IMP'], ['IMP', 'MAN'],
  ['MAN', 'NIS'],
  // the station area
  ['TOW', 'HIG'], ['HIG', 'TOJ'], ['TOW', 'TOF'], ['TOF', 'FUS'], ['FUS', 'SAK'], ['TOW', 'SAJ'], ['HIG', 'KAM'],
  // the northwest
  ['KIN', 'RYO'], ['RYO', 'NIN'], ['KIN', 'DAI'], ['DAI', 'KIT'], ['KIT', 'NIJ'],
  // Arashiyama
  ['BAM', 'TEN'], ['TEN', 'TOG'], ['TOG', 'MON'], ['BAM', 'OKO'], ['TOG', 'HOZ'], ['NIN', 'BAM'], ['KOK', 'TOG'],
  // the northern mountains and day trips
  ['KUR', 'OHA'], ['OHA', 'HIE'], ['HIE', 'GIN'], ['IMP', 'KUR'], ['TOW', 'NAR'], ['SAK', 'UJI'], ['UJI', 'NAR'],
  ['NAR', 'OSA'], ['OSA', 'KIX'], ['OSA', 'HIM'], ['AMA', 'HOZ'], ['MIH', 'UJI'],
  // transport
  ['$BUS', 'KIY'], ['$BUS', 'GIO'], ['$BUS', 'GIN'], ['$BUS', 'KIN'], ['$BUS', 'TOW'], ['$BUS', 'NIJ'],
  ['$BUS', 'BAM'], ['$SUB', 'TOW'], ['$SUB', 'NIJ'], ['$SUB', 'KAM'], ['$SUB', 'NAN'], ['$SUB', 'DAI'],
  ['$SAG', 'TOG'], ['$SAG', 'HOZ'], ['$SHI', 'TOW'], ['$SHI', 'HIM'], ['$SHI', 'OSA'], ['$EIZ', 'KAM'],
  ['$EIZ', 'KUR'], ['$EIZ', 'OHA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
