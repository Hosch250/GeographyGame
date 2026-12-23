// South Korea destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Incheon (ICN), Gimhae (PUS) and Jeju (CJU) are the hubs; the KTX runs Seoul to Busan through Gyeongju, express buses fill the gaps, and Jeju is a flight or ferry.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SouthkoreaDeck',
  title: 'South Korea',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  seoul: [
    ['ICN', 'Incheon Airport', 0.5, 2],
    ['GYE', 'Gyeongbokgung', 0.5, 2, 'am'],
    ['BUK', 'Bukchon Hanok Village', 0.5, 2],
    ['CHA', 'Changdeokgung Secret Garden', 0.5, 2],
    ['MYE', 'Myeongdong street food', 0.5, 1, 'pm'],
    ['NST', 'N Seoul Tower', 0.5, 1, 'pm'],
    ['GWA', 'Gwangjang Market', 0.5, 2],
    ['HON', 'Hongdae', 0.5, 1, 'pm'],
    ['GAN', 'Gangnam', 0.5, 2],
    ['LOT', 'Lotte World Tower', 0.5, 2],
    ['HAN', 'Han River picnic', 0.5, 1, 'pm'],
    ['BHS', 'Bukhansan', 1, 2],
    ['JJI', 'Jjimjilbang', 0.5, 1, 'pm'],
  ],
  aroundSeoul: [
    ['DMZ', 'DMZ', 1, 2],
    ['SUW', 'Suwon Hwaseong', 1, 2],
    ['NAM', 'Nami Island', 1, 2],
    ['EVE', 'Everland', 1, 1],
    ['INC', 'Incheon Chinatown', 0.5, 2],
    ['GAP', 'Ganghwa Island', 1, 1],
  ],
  gangwon: [
    ['SEO', 'Seoraksan', 1, 1],
    ['SOK', 'Sokcho seafood', 1, 1],
    ['GCS', 'Gangneung coffee street', 1, 2],
    ['PYE', 'Pyeongchang skiing', 1, 1],
    ['JUN', 'Jeongdongjin sunrise', 0.5, 1, 'am'],
    ['CHN', 'Chuncheon dakgalbi', 1, 2],
  ],
  central: [
    ['ANP', 'Andong Hahoe Village', 1, 2],
    ['DAN', 'Danyang paragliding', 1, 2],
    ['BUS', 'Buseoksa', 1, 1],
    ['SOC', 'Songnisan', 1, 1],
    ['BOR', 'Boryeong Mud Festival', 1, 2],
    ['GON', 'Gongju and Buyeo Baekje sites', 1, 2],
  ],
  gyeongju: [
    ['GYJ', 'Gyeongju\'s royal tombs', 1, 2],
    ['BUL', 'Bulguksa', 0.5, 1],
    ['SEK', 'Seokguram Grotto', 0.5, 1],
    ['DON', 'Donggung Palace at night', 0.5, 1, 'pm'],
    ['CHE', 'Cheomseongdae observatory', 0.5, 1],
    ['YAN', 'Yangdong Village', 1, 1],
  ],
  busan: [
    ['PUS', 'Gimhae Airport, Busan', 0.5, 2],
    ['HAE', 'Haeundae Beach', 0.5, 2],
    ['GAM', 'Gamcheon Culture Village', 0.5, 2],
    ['JAG', 'Jagalchi Fish Market', 0.5, 1, 'am'],
    ['HYO', 'Haedong Yonggungsa', 0.5, 2],
    ['GWB', 'Gwangan Bridge at night', 0.5, 1, 'pm'],
    ['TAE', 'Taejongdae', 0.5, 2],
    ['BFF', 'Busan film district', 0.5, 2],
  ],
  southwest: [
    ['JEO', 'Jeonju Hanok Village and bibimbap', 1, 2],
    ['DAM', 'Damyang bamboo forest', 1, 2],
    ['BOS', 'Boseong green tea fields', 1, 2],
    ['SUN', 'Suncheon Bay reeds', 1, 2],
    ['YEO', 'Yeosu night sea', 1, 2],
    ['TON', 'Tongyeong', 1, 2],
    ['HAD', 'Haeinsa', 1, 2],
    ['NAE', 'Naejangsan autumn leaves', 1, 2],
  ],
  jeju: [
    ['CJU', 'Jeju Airport', 0.5, 2],
    ['HAL', 'Hallasan', 1, 2],
    ['SIS', 'Seongsan Ilchulbong sunrise', 0.5, 1, 'am'],
    ['MAN', 'Manjanggul lava tube', 0.5, 2],
    ['HAY', 'Haenyeo divers', 0.5, 2],
    ['UDO', 'Udo Island', 1, 2],
    ['OLL', 'Jeju Olle trail', 1, 2],
    ['CHO', 'Cheonjiyeon Falls', 0.5, 2],
  ],
  experiences: [
    ['BBQ', 'Korean barbecue', 0.5, 1, 'pm'],
    ['TEM', 'Temple stay', 1, 1],
    ['KPO', 'K-pop concert', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$KTX', 'KTX', 0.5, 2],
    ['$SUB', 'Subway', 0.5, 1],
    ['$FLT', 'Domestic flight to Jeju', 0.5, 1],
    ['$FER', 'Ferry', 0.5, 1],
    ['$EXB', 'Express bus', 0.5, 2],
  ],
};

export const links = [
  // Seoul
  ['ICN', 'INC'], ['GYE', 'BUK'], ['BUK', 'CHA'], ['GYE', 'MYE'], ['MYE', 'NST'], ['MYE', 'GWA'], ['HON', 'HAN'],
  ['HAN', 'GAN'], ['GAN', 'LOT'], ['NST', 'HAN'], ['JJI', 'MYE'], ['BHS', 'GYE'],
  // around Seoul
  ['GYE', 'DMZ'], ['INC', 'GAP'], ['GAN', 'SUW'], ['SUW', 'EVE'], ['EVE', 'NAM'],
  // Gangwon
  ['NAM', 'CHN'], ['CHN', 'SEO'], ['SEO', 'SOK'], ['SOK', 'GCS'], ['GCS', 'JUN'], ['GCS', 'PYE'],
  // the centre
  ['SUW', 'GON'], ['GON', 'BOR'], ['GON', 'SOC'], ['SOC', 'DAN'], ['DAN', 'BUS'], ['BUS', 'ANP'], ['PYE', 'DAN'],
  // Gyeongju
  ['GYJ', 'BUL'], ['BUL', 'SEK'], ['GYJ', 'DON'], ['DON', 'CHE'], ['GYJ', 'YAN'], ['ANP', 'GYJ'],
  // Busan
  ['PUS', 'JAG'], ['JAG', 'GAM'], ['JAG', 'TAE'], ['HAE', 'GWB'], ['HAE', 'HYO'], ['GWB', 'BFF'], ['BFF', 'JAG'],
  ['GYJ', 'HAE'],
  // the southwest
  ['GON', 'JEO'], ['JEO', 'NAE'], ['NAE', 'DAM'], ['DAM', 'BOS'], ['BOS', 'SUN'], ['SUN', 'YEO'], ['YEO', 'TON'],
  ['TON', 'PUS'], ['HAD', 'GYJ'], ['HAD', 'JEO'],
  // Jeju
  ['YEO', 'CJU'], ['CJU', 'HAL'], ['HAL', 'CHO'], ['CJU', 'MAN'], ['MAN', 'SIS'], ['SIS', 'HAY'], ['SIS', 'UDO'],
  ['CHO', 'OLL'], ['OLL', 'SIS'],
  // experiences
  ['BBQ', 'HON'], ['TEM', 'HAD'], ['KPO', 'GAN'],
  // transport
  ['$KTX', 'GYE'], ['$KTX', 'SUW'], ['$KTX', 'GYJ'], ['$KTX', 'PUS'], ['$KTX', 'JEO'], ['$KTX', 'YEO'],
  ['$KTX', 'GCS'], ['$SUB', 'GYE'], ['$SUB', 'MYE'], ['$SUB', 'HON'], ['$SUB', 'GAN'], ['$SUB', 'ICN'],
  ['$SUB', 'JAG'], ['$SUB', 'HAE'], ['$FLT', 'ICN'], ['$FLT', 'PUS'], ['$FLT', 'CJU'], ['$FER', 'YEO'],
  ['$FER', 'CJU'], ['$FER', 'UDO'], ['$FER', 'PUS'], ['$EXB', 'GAN'], ['$EXB', 'SOK'], ['$EXB', 'ANP'],
  ['$EXB', 'DAN'], ['$EXB', 'BOR'], ['$EXB', 'TON'], ['$EXB', 'JEO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
