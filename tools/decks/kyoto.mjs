// Kyoto destination deck (Grand Tour plan). City deck under Japan. Not balanced yet.
// Day trips leave from Kyoto Station: the Shinkansen to Himeji, the JR lines to Nara and Uji, and the Haruka to Kansai Airport (KIX).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KyotoDeck',
  title: 'Kyoto',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 1.05, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  higashiyama: [
    ['KIY', 'Kiyomizu-dera', 0.5, 1, 'am'],
    ['SAN', 'Sannenzaka and Ninenzaka lanes', 0.5, 1],
    ['KOD', 'Kōdai-ji', 0.5, 1],
    ['YAS', 'Yasaka Shrine', 0.5, 2],
    ['MAR', 'Maruyama Park', 0.5, 1],
    ['CHI', 'Chion-in', 0.5, 1],
    ['SHO', 'Shōren-in', 0.5, 2],
    ['SAJ', 'Sanjūsangen-dō', 0.5, 2],
    ['KNM', 'Kyoto National Museum', 0.5, 1],
    ['RKH', 'Rokuharamitsu-ji', 0.5, 1],
  ],
  gion: [
    ['GIO', 'Gion at dusk, spotting geiko', 0.5, 1, 'pm'],
    ['HAN', 'Hanamikoji Street', 0.5, 1],
    ['MAI', 'Maiko dinner show', 0.5, 1, 'pm'],
    ['SHI', 'Shirakawa canal', 0.5, 1],
    ['KEN', 'Kennin-ji', 0.5, 1],
    ['TEA', 'Tea ceremony', 0.5, 1],
    ['YKG', 'Yasui Konpira-gū', 0.5, 1],
  ],
  northernHigashiyama: [
    ['GIN', 'Ginkaku-ji, the Silver Pavilion', 0.5, 1],
    ['PHI', 'Philosopher\'s Path', 0.5, 1],
    ['NAN', 'Nanzen-ji and the aqueduct', 0.5, 1],
    ['EIK', 'Eikan-dō', 0.5, 1],
    ['HEI', 'Heian Shrine', 0.5, 1],
  ],
  centralKyoto: [
    ['NIS', 'Nishiki Market', 0.5, 2],
    ['PON', 'Pontochō dinner', 0.5, 1, 'pm'],
    ['NIJ', 'Nijō Castle', 0.5, 2],
    ['IMP', 'Kyoto Imperial Palace', 0.5, 2],
    ['MAN', 'Kyoto International Manga Museum', 0.5, 2],
    ['TER', 'Teramachi arcade', 0.5, 2],
    ['KAM', 'Kamogawa riverbank', 0.5, 2],
    ['SHM', 'Shimogamo Shrine', 0.5, 2],
  ],
  stationArea: [
    ['FUS', 'Fushimi Inari\'s torii gates', 0.5, 1, 'am'],
    ['TOJ', 'Tō-ji pagoda', 0.5, 2],
    ['HIG', 'Higashi Hongan-ji', 0.5, 2],
    ['TOW', 'Kyoto Tower', 0.5, 2],
    ['TOF', 'Tōfuku-ji', 0.5, 2],
    ['SAK', 'Fushimi sake breweries', 0.5, 2],
    ['UME', 'Kyoto Railway Museum', 0.5, 2],
  ],
  northwest: [
    ['KIN', 'Kinkaku-ji, the Golden Pavilion', 0.5, 1],
    ['RYO', 'Ryōan-ji rock garden', 0.5, 1],
    ['NIN', 'Ninna-ji', 0.5, 1],
    ['DAI', 'Daitoku-ji Zen temples', 0.5, 1],
    ['KIT', 'Kitano Tenmangū', 0.5, 1],
    ['MYO', 'Myōshin-ji', 0.5, 1],
    ['TOE', 'Toei Uzumasa movie park', 0.5, 1],
  ],
  arashiyama: [
    ['BAM', 'Arashiyama Bamboo Grove', 0.5, 1, 'am'],
    ['TEN', 'Tenryū-ji', 0.5, 1],
    ['MON', 'Iwatayama Monkey Park', 0.5, 1],
    ['TOG', 'Togetsukyō Bridge', 0.5, 1],
    ['OKO', 'Ōkōchi Sansō villa', 0.5, 1],
    ['HOZ', 'Hozugawa river boat', 0.5, 1],
    ['ADA', 'Adashino Nenbutsu-ji', 0.5, 1],
  ],
  northernMountains: [
    ['KUR', 'Kurama to Kibune hike', 1, 1],
    ['OHA', 'Ōhara and Sanzen-in', 1, 1],
    ['HIE', 'Mount Hiei and Enryaku-ji', 1, 1],
    ['KOK', 'Kokedera, the Moss Temple', 0.5, 1],
  ],
  dayTrips: [
    ['NAR', 'Nara\'s deer and Tōdai-ji', 1, 1],
    ['UJI', 'Uji, green tea and Byōdō-in', 0.5, 1],
    ['OSA', 'Osaka\'s Dōtonbori', 1, 1],
    ['HIM', 'Himeji Castle', 1, 1],
    ['AMA', 'Amanohashidate', 1, 1],
    ['MIH', 'Miho Museum', 1, 1],
    ['KIX', 'Kansai Airport', 0.5, 1],
    ['BYO', 'Byōdō-in', 0.5, 1],
    ['KOB', 'Kobe', 1, 1],
    ['HIK', 'Hikone Castle and Lake Biwa', 1, 1],
    ['KOY', 'Kōyasan', 1, 1],
  ],
  transport: [
    ['$SAG', 'Sagano Romantic Train', 0.5, 1],
    ['$EIZ', 'Eizan railway', 0.5, 1],
    ['$B100', 'Raku bus 100', 0.5, 2],
    ['$B205', 'Bus 205', 0.5, 2],
    ['$KAR', 'Karasuma subway', 0.5, 2],
    ['$TOZ', 'Tōzai subway', 0.5, 2],
    ['$RAN', 'Randen tram', 0.5, 2],
    ['$JRS', 'JR Sagano line', 0.5, 2],
    ['$KEI', 'Keihan line', 0.5, 2],
    ['$JRN', 'JR Nara line', 0.5, 1],
    ['$SKS', 'Shinkansen west', 0.5, 1],
    ['$HAN', 'Hankyū to Osaka', 0.5, 1],
    ['$HAR', 'Haruka airport express', 0.5, 1],
    ['$BIW', 'JR Biwako line', 0.5, 1],
    ['$AMA', 'Hashidate express', 0.5, 1],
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
  ['$SAG', 'TOG'], ['$SAG', 'HOZ'], ['$EIZ', 'KAM'],
  ['$EIZ', 'KUR'], ['$EIZ', 'OHA'],
  // retune: transport lines and new links
  ['$B100', 'stationArea'], ['$B100', 'higashiyama'], ['$B100', 'gion'], ['$B100', 'northernHigashiyama'], ['$B205', 'stationArea'], ['$B205', 'centralKyoto'], ['$B205', 'northwest'],
  ['$KAR', 'stationArea'], ['$KAR', 'centralKyoto'], ['$KAR', 'DAI'], ['$TOZ', 'centralKyoto'], ['$TOZ', 'northernHigashiyama'], ['$RAN', 'northwest'], ['$RAN', 'arashiyama'],
  ['$JRS', 'stationArea'], ['$JRS', 'arashiyama'], ['$KEI', 'gion'], ['$KEI', 'FUS'], ['$KEI', 'TOF'], ['$KEI', 'SAK'], ['$KEI', 'UJI'],
  ['$KEI', 'BYO'], ['$JRN', 'stationArea'], ['$JRN', 'FUS'], ['$JRN', 'NAR'], ['$SKS', 'stationArea'], ['$SKS', 'KOB'], ['$SKS', 'HIM'],
  ['$HAN', 'centralKyoto'], ['$HAN', 'OSA'], ['$HAR', 'stationArea'], ['$HAR', 'KIX'], ['$BIW', 'stationArea'], ['$BIW', 'HIK'], ['$BIW', 'MIH'],
  ['$AMA', 'stationArea'], ['$AMA', 'AMA'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['AMA', 'NAR'], ['AMA', 'UJI'], ['AMA', 'BYO'], ['AMA', 'OSA'], ['AMA', 'KOB'], ['AMA', 'HIM'], ['AMA', 'MIH'], ['AMA', 'HIK'],
  ['AMA', 'KOY'], ['AMA', 'KIX'], ['KOY', 'NAR'], ['KOY', 'UJI'], ['KOY', 'BYO'], ['KOY', 'MIH'], ['KOY', 'HIK'], ['KOY', 'HIM'],
  ['KOY', 'KOB'], ['HIM', 'NAR'], ['HIM', 'UJI'], ['HIM', 'BYO'], ['HIM', 'MIH'], ['HIM', 'HIK'], ['KOB', 'NAR'], ['KOB', 'UJI'],
  ['KOB', 'BYO'], ['KOB', 'MIH'], ['KOB', 'HIK'], ['MIH', 'NAR'], ['MIH', 'UJI'], ['MIH', 'BYO'], ['MIH', 'OSA'], ['MIH', 'KIX'],
  ['HIK', 'NAR'], ['HIK', 'UJI'], ['HIK', 'BYO'], ['HIK', 'OSA'], ['HIK', 'KIX'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
