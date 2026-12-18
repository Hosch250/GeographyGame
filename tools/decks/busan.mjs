// Busan destination deck (Grand Tour plan). City deck under South Korea. Not balanced yet.
// Day trips leave from Busan Station, the Seobu bus terminal, the international ferry terminal or Gimhae Airport (PUS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BusanDeck',
  title: 'Busan',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  haeundae: [
    ['HAE', 'Haeundae Beach', 0.5, 2],
    ['SEA', 'Sea Life Busan', 0.5, 2],
    ['DAL', 'Dalmaji Hill', 0.5, 2, 'pm'],
    ['BSK', 'Busan X the Sky', 0.5, 2],
    ['SKY', 'Haeundae Blueline sky capsule', 0.5, 2],
    ['CHE', 'Cheongsapo', 0.5, 2],
    ['DON', 'Dongbaek Island', 0.5, 2],
    ['APE', 'APEC Nurimaru House', 0.5, 2],
    ['MAR', 'Marine City at night', 0.5, 2, 'pm'],
    ['SHI', 'Shinsegae Centum City spa', 0.5, 2],
  ],
  gwangalli: [
    ['GWA', 'Gwangalli Beach', 0.5, 2],
    ['GDR', 'Gwangan Bridge drone show', 0.5, 2, 'pm'],
    ['MIL', 'Millak raw fish centre', 0.5, 2, 'pm'],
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
  ],
  yeongdo: [
    ['TAE', 'Taejongdae', 0.5, 2],
    ['HUI', 'Huinnyeoul Culture Village', 0.5, 2],
    ['JEJ', 'Jeollyeong-dong cafés', 0.5, 2],
  ],
  hillsAndTemples: [
    ['GAM', 'Gamcheon Culture Village', 0.5, 2],
    ['HYO', 'Haedong Yonggungsa', 0.5, 2, 'am'],
    ['BEO', 'Beomeosa', 0.5, 2],
    ['GEU', 'Geumjeongsan Fortress', 1, 2],
    ['HWA', 'Hwangnyeongsan night view', 0.5, 2, 'pm'],
    ['IGI', 'Igidae coastal walk', 0.5, 2],
    ['OLY', 'Oryukdo Skywalk', 0.5, 2],
  ],
  neighbourhoods: [
    ['SEO', 'Seomyeon nights', 0.5, 2, 'pm'],
    ['JEO', 'Jeonpo Café Street', 0.5, 2],
    ['SPA', 'Heosimcheong spa', 0.5, 2],
    ['SON', 'Songdo Beach and the cable car', 0.5, 2],
    ['AMN', 'Amnam Park', 0.5, 2],
    ['DAD', 'Dadaepo sunset', 0.5, 2, 'pm'],
    ['GIJ', 'Gijang crab market', 0.5, 2],
    ['ILK', 'Ilgwang beach', 0.5, 2],
    ['ART', 'Busan Museum of Art', 0.5, 2],
  ],
  food: [
    ['DWA', 'Dwaeji gukbap pork soup', 0.5, 2],
    ['MCN', 'Milmyeon cold noodles', 0.5, 2],
    ['SSI', 'Ssiat hotteok', 0.5, 2],
    ['EOM', 'Fishcake at Samjin Eomuk', 0.5, 2],
  ],
  dayTrips: [
    ['GYE', 'Gyeongju', 1, 2],
    ['TON', 'Tongyeong', 1, 2],
    ['GEO', 'Geoje Island', 1, 2],
    ['OED', 'Oedo Botania', 1, 2],
    ['JIN', 'Jinhae cherry blossoms', 1, 2],
    ['TSU', 'Tsushima, Japan', 1, 2],
    ['PUS', 'Gimhae Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Busan Metro', 0.5, 2],
    ['$BHT', 'Haeundae Beach Train', 0.5, 2],
    ['$KTX', 'KTX', 0.5, 2],
    ['$FER', 'Ferry to Japan', 0.5, 2],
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
  ['$MET', 'HAE'], ['$MET', 'SEO'], ['$MET', 'JAG'], ['$MET', 'GWA'], ['$MET', 'BEO'], ['$MET', 'SHI'],
  ['$MET', 'PUS'], ['$BHT', 'MAR'], ['$BHT', 'CHE'], ['$BHT', 'DAL'], ['$BHT', 'HAE'], ['$KTX', 'SEO'],
  ['$KTX', 'GYE'], ['$FER', 'JAG'], ['$FER', 'TSU'], ['$FER', 'GEO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
