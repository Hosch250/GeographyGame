// South Korea destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Incheon (ICN), Gimhae (PUS) and Jeju (CJU) are the hubs; the KTX runs Seoul to Busan through Gyeongju, express buses fill the gaps, and Jeju is a flight or ferry.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SouthkoreaDeck',
  title: 'South Korea',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.77, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  seoul: [
    ['ICN', 'Incheon Airport', 0.5, 2],
    ['GYE', 'Gyeongbokgung', 0.5, 1, 'am'],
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
    ['INS', 'Insadong', 0.5, 2],
    ['DDP', 'Dongdaemun Design Plaza', 0.5, 2],
    ['CGY', 'Cheonggyecheon stream', 0.5, 2],
    ['NMK', 'National Museum of Korea', 0.5, 2],
    ['IHW', 'Ihwa mural village', 0.5, 2],
  ],
  aroundSeoul: [
    ['DMZ', 'DMZ', 1, 1],
    ['SUW', 'Suwon Hwaseong', 1, 1],
    ['NAM', 'Nami Island', 1, 1],
    ['EVE', 'Everland', 1, 1],
    ['INC', 'Incheon Chinatown', 0.5, 1],
    ['GAP', 'Ganghwa Island', 1, 1],
    ['KMV', 'Korean Folk Village', 0.5, 1],
  ],
  gangwon: [
    ['SEO', 'Seoraksan', 1, 1],
    ['SOK', 'Sokcho seafood', 1, 1],
    ['GCS', 'Gangneung coffee street', 1, 1],
    ['PYE', 'Pyeongchang skiing', 1, 1],
    ['JUN', 'Jeongdongjin sunrise', 0.5, 1, 'am'],
    ['CHN', 'Chuncheon dakgalbi', 1, 1],
    ['NAK', 'Naksansa', 0.5, 1],
  ],
  central: [
    ['ANP', 'Andong Hahoe Village', 1, 1],
    ['DAN', 'Danyang paragliding', 1, 1],
    ['BUS', 'Buseoksa', 1, 1],
    ['SOC', 'Songnisan', 1, 1],
    ['BOR', 'Boryeong Mud Festival', 1, 1],
    ['GON', 'Gongju and Buyeo Baekje sites', 1, 1],
  ],
  gyeongju: [
    ['GYJ', 'Gyeongju\'s royal tombs', 1, 1],
    ['BUL', 'Bulguksa', 0.5, 1],
    ['SEK', 'Seokguram Grotto', 0.5, 1],
    ['DON', 'Donggung Palace at night', 0.5, 1, 'pm'],
    ['CHE', 'Cheomseongdae observatory', 0.5, 1],
    ['YAN', 'Yangdong Village', 1, 1],
    ['GYO', 'Gyochon village', 0.5, 1],
    ['BMH', 'Bomun Lake', 0.5, 1],
  ],
  busan: [
    ['PUS', 'Gimhae Airport, Busan', 0.5, 2],
    ['HAE', 'Haeundae Beach', 0.5, 2],
    ['GAM', 'Gamcheon Culture Village', 0.5, 1],
    ['JAG', 'Jagalchi Fish Market', 0.5, 1, 'am'],
    ['HYO', 'Haedong Yonggungsa', 0.5, 1],
    ['GWB', 'Gwangan Bridge at night', 0.5, 1, 'pm'],
    ['TAE', 'Taejongdae', 0.5, 1],
    ['BFF', 'Busan film district', 0.5, 1],
    ['BEO', 'Beomeosa', 0.5, 2],
    ['SPA', 'Spa Land Centum City', 0.5, 1],
    ['GKJ', 'Gukje Market', 0.5, 1],
    ['HSB', 'Huinnyeoul culture village', 0.5, 1],
  ],
  southwest: [
    ['JEO', 'Jeonju Hanok Village and bibimbap', 1, 1],
    ['DAM', 'Damyang bamboo forest', 1, 1],
    ['BOS', 'Boseong green tea fields', 1, 1],
    ['SUN', 'Suncheon Bay reeds', 1, 1],
    ['YEO', 'Yeosu night sea', 1, 1],
    ['TON', 'Tongyeong', 1, 1],
    ['HAD', 'Haeinsa', 1, 1],
    ['NAE', 'Naejangsan autumn leaves', 1, 1],
  ],
  jeju: [
    ['CJU', 'Jeju Airport', 0.5, 2],
    ['HAL', 'Hallasan', 1, 1],
    ['SIS', 'Seongsan Ilchulbong sunrise', 0.5, 1, 'am'],
    ['MAN', 'Manjanggul lava tube', 0.5, 1],
    ['HAY', 'Haenyeo divers', 0.5, 1],
    ['UDO', 'Udo Island', 1, 1],
    ['OLL', 'Jeju Olle trail', 1, 1],
    ['CHO', 'Cheonjiyeon Falls', 0.5, 1],
    ['OSU', 'O\'sulloc tea museum', 0.5, 1],
    ['HYP', 'Hyeopjae beach', 0.5, 1],
    ['JUS', 'Jusangjeolli cliffs', 0.5, 1],
  ],
  experiences: [
    ['BBQ', 'Korean barbecue', 0.5, 1, 'pm'],
    ['TEM', 'Temple stay', 1, 1],
    ['KPO', 'K-pop concert', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$SUB', 'Subway', 0.5, 1],
    ['$FLT', 'Domestic flight to Jeju', 0.5, 1],
    ['$FER', 'Ferry', 0.5, 2],
    ['$EXB', 'Express bus', 0.5, 1],
    ['$KGB', 'KTX Gyeongbu line', 0.5, 2],
    ['$KHJ', 'KTX Honam and Jeolla lines', 0.5, 2],
    ['$KGN', 'KTX to Gangneung', 0.5, 2],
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
  ['$SUB', 'GYE'], ['$SUB', 'MYE'], ['$SUB', 'HON'], ['$SUB', 'GAN'], ['$SUB', 'ICN'],
  ['$SUB', 'JAG'], ['$SUB', 'HAE'], ['$FLT', 'ICN'], ['$FLT', 'PUS'], ['$FLT', 'CJU'], ['$FER', 'YEO'],
  ['$FER', 'CJU'], ['$FER', 'UDO'], ['$FER', 'PUS'], ['$EXB', 'GAN'], ['$EXB', 'SOK'], ['$EXB', 'ANP'],
  ['$EXB', 'DAN'], ['$EXB', 'BOR'], ['$EXB', 'TON'], ['$EXB', 'JEO'],
  // retune: transport lines and new links
  ['$KGB', 'seoul'], ['$KGB', 'gyeongju'], ['$KGB', 'busan'], ['$KHJ', 'seoul'], ['$KHJ', 'JEO'], ['$KHJ', 'YEO'], ['$KGN', 'seoul'],
  ['$KGN', 'GCS'], ['$KGN', 'JUN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
