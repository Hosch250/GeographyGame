// Busan destination deck (Grand Tour plan). City deck under South Korea. Not balanced yet.
// Day trips leave from Busan Station, the Seobu bus terminal, the international ferry terminal or Gimhae Airport (PUS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BusanDeck',
  title: 'Busan',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.79, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  haeundae: [
    ['HAE', 'Haeundae Beach', 0.5, 2],
    ['SEA', 'Sea Life Busan', 0.5, 2],
    ['DAL', 'Dalmaji Hill', 0.5, 1, 'pm'],
    ['BSK', 'Busan X the Sky', 0.5, 2],
    ['SKY', 'Haeundae Blueline sky capsule', 0.5, 2],
    ['CHE', 'Cheongsapo', 0.5, 2],
    ['DON', 'Dongbaek Island', 0.5, 2],
    ['APE', 'APEC Nurimaru House', 0.5, 2],
    ['MAR', 'Marine City at night', 0.5, 2, 'pm'],
    ['SHI', 'Shinsegae Centum City spa', 0.5, 2],
  ],
  gwangalli: [
    ['GWA', 'Gwangalli Beach', 0.5, 1],
    ['GDR', 'Gwangan Bridge drone show', 0.5, 1, 'pm'],
    ['MIL', 'Millak raw fish centre', 0.5, 1, 'pm'],
  ],
  nampoAndJungGu: [
    ['JAG', 'Jagalchi Fish Market', 0.5, 2, 'am'],
    ['BIF', 'BIFF Square street food', 0.5, 2],
    ['GUK', 'Gukje Market', 0.5, 2],
    ['BOS', 'Bosu-dong book alley', 0.5, 2],
    ['YON', 'Yongdusan Park and Busan Tower', 0.5, 2],
    ['SCS', '40-Step Culture Street', 0.5, 2],
    ['CHI', 'Chinatown and Texas Street', 0.5, 2],
    ['YEO', 'Yeongdo Bridge lifting', 0.5, 2],
    ['BUS2', 'Busan Tower lookout bar', 0.5, 2],
  ],
  yeongdo: [
    ['TAE', 'Taejongdae', 0.5, 1],
    ['HUI', 'Huinnyeoul Culture Village', 0.5, 1],
    ['JEJ', 'Jeollyeong-dong cafés', 0.5, 1],
  ],
  hillsAndTemples: [
    ['GAM', 'Gamcheon Culture Village', 0.5, 2],
    ['HYO', 'Haedong Yonggungsa', 0.5, 1, 'am'],
    ['BEO', 'Beomeosa', 0.5, 2],
    ['GEU', 'Geumjeongsan Fortress', 1, 1],
    ['HWA', 'Hwangnyeongsan night view', 0.5, 1, 'pm'],
    ['IGI', 'Igidae coastal walk', 0.5, 2],
    ['OLY', 'Oryukdo Skywalk', 0.5, 1],
  ],
  neighbourhoods: [
    ['SEO', 'Seomyeon nights', 0.5, 2, 'pm'],
    ['JEO', 'Jeonpo Café Street', 0.5, 1],
    ['SPA', 'Heosimcheong spa', 0.5, 2],
    ['SON', 'Songdo Beach and the cable car', 0.5, 2],
    ['AMN', 'Amnam Park', 0.5, 2],
    ['DAD', 'Dadaepo sunset', 0.5, 1, 'pm'],
    ['GIJ', 'Gijang crab market', 0.5, 2],
    ['ILK', 'Ilgwang beach', 0.5, 2],
    ['ART', 'Busan Museum of Art', 0.5, 2],
    ['JAN', 'Jangsan hike', 0.5, 2],
    ['SUY', 'Suyeong river boardwalk', 0.5, 2],
  ],
  food: [
    ['DWA', 'Dwaeji gukbap pork soup', 0.5, 1],
    ['MCN', 'Milmyeon cold noodles', 0.5, 1],
    ['SSI', 'Ssiat hotteok', 0.5, 1],
    ['EOM', 'Fishcake at Samjin Eomuk', 0.5, 2],
    ['GOM', 'Grilled eel at Jagalchi', 0.5, 1],
  ],
  dayTrips: [
    ['GYE', 'Gyeongju', 1, 1],
    ['TON', 'Tongyeong', 1, 1],
    ['GEO', 'Geoje Island', 1, 1],
    ['OED', 'Oedo Botania', 1, 1],
    ['JIN', 'Jinhae cherry blossoms', 1, 2],
    ['TSU', 'Tsushima, Japan', 1, 1],
    ['PUS', 'Gimhae Airport', 0.5, 2],
    ['ULS', 'Ulsan whale museum and Ganjeolgot', 1, 1],
    ['HAP', 'Haeinsa and the Tripitaka', 1, 1],
    ['NAM', 'Namhae German village', 1, 1],
    ['DAE', 'Daegu', 1, 1],
  ],
  transport: [
    ['$L1', 'Metro line 1', 0.5, 2],
    ['$L2', 'Metro line 2', 0.5, 2],
    ['$L3', 'Metro line 3', 0.5, 1],
    ['$BHT', 'Haeundae Blueline Park', 0.5, 2],
    ['$CBL', 'Songdo cable car and bus', 0.5, 2],
    ['$YDB', 'Bus to Yeongdo', 0.5, 2],
    ['$BSB', 'Bus 1003 to the east coast', 0.5, 2],
    ['$DGL', 'Donghae line', 0.5, 1],
    ['$KTX', 'KTX north', 0.5, 1],
    ['$FER', 'Ferry to Tsushima', 0.5, 1],
    ['$WST', 'Intercity bus west', 0.5, 1],
    ['$AIR', 'Light rail to Gimhae', 0.5, 1],
  ],
};

export const links = [
  // Haeundae and Gwangalli
  ['HAE', 'SEA'], ['HAE', 'DAL'], ['DAL', 'CHE'], ['CHE', 'SKY'], ['BSK', 'HAE'], ['DON', 'APE'], ['APE', 'HAE'],
  ['MAR', 'DON'], ['SHI', 'MAR'], ['GWA', 'GDR'], ['GWA', 'MIL'], ['GWA', 'MAR'],
  // Nampo and Yeongdo
  ['JAG', 'BIF'], ['BIF', 'GUK'], ['GUK', 'BOS'], ['YON', 'BIF'], ['SCS', 'YON'], ['CHI', 'SCS'], ['YEO', 'JAG'],
  ['TAE', 'HUI'], ['HUI', 'JEJ'], ['JEJ', 'YEO'],
  // the hills and the neighbourhoods
  ['GAM', 'SON'], ['GAM', 'BOS'], ['HYO', 'ILK'], ['BEO', 'GEU'], ['HWA', 'SEO'], ['IGI', 'OLY'], ['IGI', 'GWA'],
  ['SEO', 'JEO'], ['JEO', 'SPA'], ['SPA', 'GEU'], ['SON', 'AMN'], ['AMN', 'DAD'], ['GIJ', 'ILK'], ['GIJ', 'HYO'],
  ['ART', 'SHI'],
  // food
  ['DWA', 'SEO'], ['MCN', 'JAG'], ['SSI', 'BIF'], ['EOM', 'GUK'],
  // day trips
  ['PUS', 'SEO'], ['PUS', 'dayTrips'], ['GYE', 'HYO'], ['TON', 'GEO'], ['GEO', 'OED'], ['JIN', 'PUS'], ['TSU', 'JAG'],
  // transport
  
  // neighbours within a walk
  ['HAE', 'DON'], ['BSK', 'SEA'], ['SKY', 'HAE'], ['BIF', 'BOS'], ['YEO', 'BIF'], ['YON', 'GUK'], ['EOM', 'YEO'],
  // Busan Station and its ferry terminal face Chinatown; buses for the south coast leave Seobu terminal in Sasang
  ['TSU', 'CHI'], 
  // retune: transport lines and new links
  ['$L1', 'nampoAndJungGu'], ['$L1', 'SEO'], ['$L1', 'BEO'], ['$L1', 'ART'], ['$L1', 'DAD'], ['$L1', 'food'], ['$L2', 'SEO'],
  ['$L2', 'JEO'], ['$L2', 'SPA'], ['$L2', 'GWA'], ['$L2', 'haeundae'], ['$L3', 'SUY'], ['$L3', 'SPA'], ['$L3', 'MIL'],
  ['$L3', 'JAN'], ['$BHT', 'haeundae'], ['$BHT', 'DAL'], ['$BHT', 'CHE'], ['$BHT', 'MAR'], ['$CBL', 'nampoAndJungGu'], ['$CBL', 'SON'],
  ['$CBL', 'AMN'], ['$CBL', 'GAM'], ['$YDB', 'nampoAndJungGu'], ['$YDB', 'yeongdo'], ['$BSB', 'haeundae'], ['$BSB', 'HYO'], ['$BSB', 'GIJ'],
  ['$BSB', 'ILK'], ['$BSB', 'OLY'], ['$BSB', 'IGI'], ['$DGL', 'GIJ'], ['$DGL', 'ULS'], ['$DGL', 'GYE'], ['$KTX', 'SEO'],
  ['$KTX', 'GYE'], ['$KTX', 'DAE'], ['$KTX', 'HAP'], ['$FER', 'CHI'], ['$FER', 'TSU'], ['$WST', 'SEO'], ['$WST', 'GEO'],
  ['$WST', 'OED'], ['$WST', 'TON'], ['$WST', 'NAM'], ['$WST', 'JIN'], ['$AIR', 'SEO'], ['$AIR', 'PUS'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ULS', 'TON'], ['ULS', 'GEO'], ['ULS', 'OED'], ['ULS', 'JIN'], ['ULS', 'NAM'], ['ULS', 'HAP'], ['ULS', 'TSU'], ['GYE', 'TON'],
  ['GYE', 'GEO'], ['GYE', 'OED'], ['GYE', 'JIN'], ['GYE', 'NAM'], ['GYE', 'HAP'], ['GYE', 'TSU'], ['NAM', 'DAE'], ['NAM', 'HAP'],
  ['NAM', 'TSU'], ['TON', 'DAE'], ['TON', 'HAP'], ['TON', 'TSU'], ['GEO', 'DAE'], ['GEO', 'HAP'], ['GEO', 'TSU'], ['OED', 'DAE'],
  ['OED', 'HAP'], ['OED', 'TSU'], ['HAP', 'TSU'], ['DAE', 'TSU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
