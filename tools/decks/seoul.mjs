// Seoul destination deck (Grand Tour plan). City deck under South Korea. Not balanced yet.
// Day trips leave from Seoul Station for the KTX and AREX, the tour coaches at City Hall for the DMZ, or Incheon Airport (ICN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SeoulDeck',
  title: 'Seoul',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 1.05, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  palaces: [
    ['GYE', 'Gyeongbokgung Palace', 0.5, 1, 'am'],
    ['GUA', 'Changing of the guard at Gwanghwamun', 0.5, 2, 'am'],
    ['CHA', 'Changdeokgung and the Secret Garden', 0.5, 2],
    ['DEO', 'Deoksugung', 0.5, 2],
    ['JON', 'Jongmyo Shrine', 0.5, 2],
    ['HAN', 'Hanbok rental', 0.5, 2],
    ['NFM', 'National Folk Museum', 0.5, 2],
  ],
  bukchonAndInsadong: [
    ['BUK', 'Bukchon Hanok Village', 0.5, 2],
    ['INS', 'Insadong teahouses', 0.5, 2],
    ['SAM', 'Samcheong-dong', 0.5, 2],
    ['JOG', 'Jogyesa Temple', 0.5, 2],
    ['IKS', 'Ikseon-dong', 0.5, 2],
  ],
  downtown: [
    ['MYE', 'Myeongdong street food', 0.5, 1, 'pm'],
    ['NAM', 'N Seoul Tower', 0.5, 1, 'pm'],
    ['CGC', 'Cheonggyecheon stream', 0.5, 2],
    ['GWA', 'Gwangjang Market', 0.5, 2],
    ['NDM', 'Namdaemun Market', 0.5, 2],
    ['DDP', 'Dongdaemun Design Plaza', 0.5, 2],
    ['DNM', 'Dongdaemun night shopping', 0.5, 1, 'pm'],
    ['MYC', 'Myeongdong Cathedral', 0.5, 2],
    ['SEL', 'Seoullo 7017', 0.5, 2],
  ],
  hongdaeAndTheWest: [
    ['HON', 'Hongdae buskers', 0.5, 1, 'pm'],
    ['YEO', 'Yeonnam-dong', 0.5, 1],
    ['MAN', 'Mangwon Market', 0.5, 2],
    ['NOR', 'Noryangjin Fish Market', 0.5, 1, 'am'],
    ['KAR', 'Noraebang karaoke', 0.5, 1, 'pm'],
    ['SEN', 'Seonyudo Park', 0.5, 2],
  ],
  itaewonAndYongsan: [
    ['ITA', 'Itaewon', 0.5, 1, 'pm'],
    ['WAR', 'War Memorial of Korea', 0.5, 2],
    ['NMK', 'National Museum of Korea', 0.5, 2],
    ['LEE', 'Leeum Museum', 0.5, 2],
    ['HAE', 'Haebangchon', 0.5, 2],
  ],
  gangnamAndTheRiver: [
    ['GAN', 'Gangnam and COEX', 0.5, 2],
    ['STA', 'Starfield Library', 0.5, 2],
    ['BON', 'Bongeunsa Temple', 0.5, 2],
    ['LOT', 'Lotte World Tower', 0.5, 2],
    ['LWA', 'Lotte World', 1, 2],
    ['SEO', 'Seokchon Lake', 0.5, 2],
    ['BAN', 'Banpo Bridge rainbow fountain', 0.5, 1, 'pm'],
    ['HRP', 'Han River park picnic and chimaek', 0.5, 1, 'pm'],
    ['GAR', 'Garosu-gil', 0.5, 2],
  ],
  mountains: [
    ['BUH', 'Bukhansan hike', 1, 1],
    ['IWA', 'Inwangsan at dawn', 0.5, 1, 'am'],
    ['NAK', 'Naksan Park and the city wall', 0.5, 2],
  ],
  neighborhoodsAndSpas: [
    ['JJI', 'Jjimjilbang overnight', 0.5, 1, 'pm'],
    ['SEU', 'Seongsu cafés', 0.5, 2],
    ['SFF', 'Seoul Forest', 0.5, 1],
    ['KCO', 'Korean cooking class', 0.5, 1],
  ],
  dayTrips: [
    ['DMZ', 'DMZ and the Third Tunnel', 1, 1],
    ['SUW', 'Suwon Hwaseong Fortress', 1, 2],
    ['NMI', 'Nami Island', 1, 2],
    ['KFV', 'Korean Folk Village', 1, 2],
    ['INC', 'Incheon Chinatown', 0.5, 2],
    ['EVE', 'Everland', 1, 2],
    ['ICN', 'Incheon Airport', 0.5, 2],
    ['JEO', 'Jeonju hanok village', 1, 2],
    ['GYJ', 'Gyeongju', 1, 2],
    ['SOR', 'Seoraksan', 1, 2],
    ['GAN2', 'Gangneung', 1, 2],
  ],
  transport: [
    ['$L3', 'Subway line 3', 0.5, 2],
    ['$L2', 'Subway line 2', 0.5, 2],
    ['$L4', 'Subway line 4', 0.5, 2],
    ['$L6', 'Subway line 6', 0.5, 2],
    ['$CAB', 'Namsan cable car', 0.5, 1],
    ['$BIK', 'Ttareungyi bike along the Han', 0.5, 2],
    ['$BUB', 'Bus to Bukhansan', 0.5, 1],
    ['$ARX', 'AREX airport railway', 0.5, 1],
    ['$SUW', 'Line 1 to Suwon', 0.5, 1],
    ['$ITX', 'ITX train to Nami', 0.5, 1],
    ['$DMZ', 'DMZ tour bus', 0.5, 1],
    ['$KTX', 'KTX high-speed rail', 0.5, 1],
    ['$KTE', 'KTX to Gangneung', 0.5, 1],
  ],
};

export const links = [
  // the palaces
  ['GYE', 'GUA'], ['GYE', 'NFM'], ['GYE', 'CHA'], ['CHA', 'JON'], ['GYE', 'HAN'], ['DEO', 'GYE'],
  // Bukchon and Insadong
  ['CHA', 'BUK'], ['BUK', 'SAM'], ['SAM', 'GYE'], ['BUK', 'INS'], ['INS', 'JOG'], ['INS', 'IKS'], ['IKS', 'JON'],
  // downtown
  ['INS', 'CGC'], ['CGC', 'GWA'], ['GWA', 'DDP'], ['DDP', 'DNM'], ['CGC', 'MYE'], ['MYE', 'MYC'], ['MYE', 'NDM'],
  ['NDM', 'NAM'], ['DEO', 'CGC'], ['NDM', 'DEO'],
  // Hongdae and the west
  ['HON', 'YEO'], ['HON', 'MAN'], ['HON', 'KAR'], ['NOR', 'HRP'],
  // Itaewon and Yongsan
  ['NAM', 'ITA'], ['ITA', 'HAE'], ['ITA', 'LEE'], ['ITA', 'WAR'], ['WAR', 'NMK'], ['NMK', 'HRP'],
  // Gangnam and the river
  ['GAN', 'STA'], ['GAN', 'BON'], ['GAN', 'GAR'], ['GAR', 'BAN'], ['BAN', 'HRP'], ['LOT', 'LWA'], ['LWA', 'SEO'],
  ['SEO', 'GAN'],
  // the mountains
  ['GYE', 'IWA'], ['IWA', 'BUH'], ['DDP', 'NAK'], ['NAK', 'IKS'],
  // neighbourhoods and spas
  ['SEU', 'SFF'], ['SFF', 'HRP'], ['JJI', 'MYE'], ['KCO', 'INS'],
  // day trips
  ['GYE', 'DMZ'], ['GAN', 'SUW'], ['SUW', 'KFV'], ['KFV', 'EVE'], ['ICN', 'INC'], ['NMI', 'EVE'],
  // transport
  
  
  // retune: transport lines and new links
  ['$L3', 'palaces'], ['$L3', 'bukchonAndInsadong'], ['$L3', 'GAR'], ['$L3', 'GAN'], ['$L2', 'HON'], ['$L2', 'DDP'], ['$L2', 'SEU'],
  ['$L2', 'gangnamAndTheRiver'], ['$L2', 'CGC'], ['$L4', 'MYE'], ['$L4', 'SEL'], ['$L4', 'NDM'], ['$L4', 'itaewonAndYongsan'], ['$L4', 'NAK'],
  ['$L6', 'hongdaeAndTheWest'], ['$L6', 'ITA'], ['$L6', 'HAE'], ['$CAB', 'MYE'], ['$CAB', 'NAM'], ['$BIK', 'HRP'], ['$BIK', 'SEO'],
  ['$BIK', 'SFF'], ['$BIK', 'BAN'], ['$BIK', 'SEN'], ['$BIK', 'CGC'], ['$BUB', 'GYE'], ['$BUB', 'IWA'], ['$BUB', 'BUH'],
  ['$ARX', 'SEL'], ['$ARX', 'HON'], ['$ARX', 'ICN'], ['$ARX', 'INC'], ['$SUW', 'NDM'], ['$SUW', 'SUW'], ['$SUW', 'KFV'],
  ['$SUW', 'EVE'], ['$ITX', 'SEU'], ['$ITX', 'NMI'], ['$DMZ', 'DDP'], ['$DMZ', 'DMZ'], ['$KTX', 'NDM'], ['$KTX', 'JEO'],
  ['$KTX', 'GYJ'], ['$KTE', 'SEU'], ['$KTE', 'GAN2'], ['$KTE', 'SOR'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GAN', 'HRP'], ['MYE', 'NDM'], ['HRP', 'LOT'], ['CGC', 'MYE'], ['HRP', 'SEO'], ['NAM', 'NDM'], ['CGC', 'DDP'], ['DEO', 'GYE'],
  ['GAN', 'STA'], ['BON', 'HRP'], ['MYE', 'NAM'], ['CGC', 'NDM'], ['GAN', 'LOT'], ['LWA', 'SEO'], ['BAN', 'HRP'], ['GYE', 'JON'],
  ['GAN', 'GAR'], ['DMZ', 'SUW'], ['CHA', 'GYE'], ['DEO', 'NDM'], ['CGC', 'NAM'], ['GWA', 'MYE'], ['DDP', 'DNM'], ['BON', 'STA'],
  ['LOT', 'LWA'], ['BAN', 'SEO'], ['GAR', 'HRP'], ['ICN', 'SUW'], ['CGC', 'MYC'], ['GYE', 'HAN'], ['GUA', 'JON'], ['CHA', 'DEO'],
  ['IKS', 'INS'], ['GWA', 'NAM'], ['DDP', 'NDM'], ['DNM', 'MYC'], ['HON', 'NOR'], ['GAN', 'LWA'], ['BON', 'LOT'], ['SEO', 'STA'],
  ['BAN', 'GAR'], ['DMZ', 'NMI'], ['KFV', 'SUW'], ['EVE', 'INC'], ['GYE', 'NFM'], ['HRP', 'STA'], ['DMZ', 'ICN'], ['GUA', 'HAN'],
  ['CHA', 'JON'], ['DEO', 'NFM'], ['GYJ', 'DMZ'], ['GYJ', 'NMI'], ['GYJ', 'SOR'], ['GYJ', 'GAN2'], ['GYJ', 'INC'], ['JEO', 'DMZ'],
  ['JEO', 'NMI'], ['JEO', 'SOR'], ['JEO', 'GAN2'], ['JEO', 'INC'], ['SOR', 'SUW'], ['SOR', 'KFV'], ['SOR', 'DMZ'], ['SOR', 'INC'],
  ['GAN2', 'SUW'], ['GAN2', 'KFV'], ['GAN2', 'DMZ'], ['GAN2', 'INC'], ['DMZ', 'EVE'], ['DMZ', 'KFV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
