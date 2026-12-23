// Seoul destination deck (Grand Tour plan). City deck under South Korea. Not balanced yet.
// Day trips leave from Seoul Station for the KTX and AREX, the tour coaches at City Hall for the DMZ, or Incheon Airport (ICN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SeoulDeck',
  title: 'Seoul',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  palaces: [
    ['GYE', 'Gyeongbokgung Palace', 0.5, 2, 'am'],
    ['GUA', 'Changing of the guard at Gwanghwamun', 0.5, 2, 'am'],
    ['CHA', 'Changdeokgung and the Secret Garden', 0.5, 2],
    ['DEO', 'Deoksugung', 0.5, 2],
    ['JON', 'Jongmyo Shrine', 0.5, 3],
    ['HAN', 'Hanbok rental', 0.5, 3],
    ['NFM', 'National Folk Museum', 0.5, 2],
  ],
  bukchonAndInsadong: [
    ['BUK', 'Bukchon Hanok Village', 0.5, 3],
    ['INS', 'Insadong teahouses', 0.5, 3],
    ['SAM', 'Samcheong-dong', 0.5, 3],
    ['JOG', 'Jogyesa Temple', 0.5, 3],
    ['IKS', 'Ikseon-dong', 0.5, 3],
  ],
  downtown: [
    ['MYE', 'Myeongdong street food', 0.5, 2, 'pm'],
    ['NAM', 'N Seoul Tower', 0.5, 2, 'pm'],
    ['CGC', 'Cheonggyecheon stream', 0.5, 3],
    ['GWA', 'Gwangjang Market', 0.5, 3],
    ['NDM', 'Namdaemun Market', 0.5, 3],
    ['DDP', 'Dongdaemun Design Plaza', 0.5, 3],
    ['DNM', 'Dongdaemun night shopping', 0.5, 2, 'pm'],
    ['MYC', 'Myeongdong Cathedral', 0.5, 3],
  ],
  hongdaeAndTheWest: [
    ['HON', 'Hongdae buskers', 0.5, 2, 'pm'],
    ['YEO', 'Yeonnam-dong', 0.5, 2],
    ['MAN', 'Mangwon Market', 0.5, 2],
    ['NOR', 'Noryangjin Fish Market', 0.5, 2, 'am'],
    ['KAR', 'Noraebang karaoke', 0.5, 2, 'pm'],
  ],
  itaewonAndYongsan: [
    ['ITA', 'Itaewon', 0.5, 2, 'pm'],
    ['WAR', 'War Memorial of Korea', 0.5, 2],
    ['NMK', 'National Museum of Korea', 0.5, 2],
    ['LEE', 'Leeum Museum', 0.5, 2],
    ['HAE', 'Haebangchon', 0.5, 2],
  ],
  gangnamAndTheRiver: [
    ['GAN', 'Gangnam and COEX', 0.5, 3],
    ['STA', 'Starfield Library', 0.5, 2],
    ['BON', 'Bongeunsa Temple', 0.5, 3],
    ['LOT', 'Lotte World Tower', 0.5, 3],
    ['LWA', 'Lotte World', 1, 3],
    ['SEO', 'Seokchon Lake', 0.5, 3],
    ['BAN', 'Banpo Bridge rainbow fountain', 0.5, 2, 'pm'],
    ['HRP', 'Han River park picnic and chimaek', 0.5, 2, 'pm'],
    ['GAR', 'Garosu-gil', 0.5, 3],
  ],
  mountains: [
    ['BUH', 'Bukhansan hike', 1, 2],
    ['IWA', 'Inwangsan at dawn', 0.5, 2, 'am'],
    ['NAK', 'Naksan Park and the city wall', 0.5, 2],
  ],
  neighborhoodsAndSpas: [
    ['JJI', 'Jjimjilbang overnight', 0.5, 2, 'pm'],
    ['SEU', 'Seongsu cafés', 0.5, 2],
    ['SFF', 'Seoul Forest', 0.5, 2],
    ['KCO', 'Korean cooking class', 0.5, 2],
  ],
  dayTrips: [
    ['DMZ', 'DMZ and the Third Tunnel', 1, 2],
    ['SUW', 'Suwon Hwaseong Fortress', 1, 3],
    ['NMI', 'Nami Island', 1, 3],
    ['KFV', 'Korean Folk Village', 1, 3],
    ['INC', 'Incheon Chinatown', 0.5, 3],
    ['EVE', 'Everland', 1, 3],
    ['ICN', 'Incheon Airport', 0.5, 3],
  ],
  transport: [
    ['$SUB', 'Seoul Metro', 0.5, 3],
    ['$CAB', 'Namsan cable car', 0.5, 2],
    ['$KTX', 'KTX from Seoul Station', 0.5, 2],
    ['$ARX', 'AREX airport railroad', 0.5, 2],
    ['$BIK', 'Ttareungyi bike', 0.5, 2],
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
  ['$SUB', 'GYE'], ['$SUB', 'MYE'], ['$SUB', 'DDP'], ['$SUB', 'HON'], ['$SUB', 'ITA'], ['$SUB', 'GAN'],
  ['$SUB', 'LOT'], ['$SUB', 'SEU'], ['$SUB', 'NOR'], ['$CAB', 'NAM'], ['$CAB', 'MYE'], ['$KTX', 'NDM'],
  ['$KTX', 'SUW'], ['$ARX', 'NDM'], ['$ARX', 'HON'], ['$ARX', 'ICN'], ['$BIK', 'HRP'], ['$BIK', 'SEO'],
  ['$BIK', 'SFF'], ['$BIK', 'CGC'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GAN', 'HRP'], ['MYE', 'NDM'], ['HRP', 'LOT'], ['CGC', 'MYE'], ['HRP', 'SEO'], ['$SUB', 'GYE'], ['NAM', 'NDM'], ['CGC', 'DDP'],
  ['DEO', 'GYE'], ['GAN', 'STA'], ['BON', 'HRP'], ['MYE', 'NAM'], ['CGC', 'NDM'], ['GAN', 'LOT'], ['LWA', 'SEO'], ['BAN', 'HRP'],
  ['$SUB', 'DDP'], ['GYE', 'JON'], ['GAN', 'GAR'], ['DMZ', 'SUW'], ['CHA', 'GYE'], ['DEO', 'NDM'], ['CGC', 'NAM'], ['GWA', 'MYE'],
  ['DDP', 'DNM'], ['BON', 'STA'], ['LOT', 'LWA'], ['BAN', 'SEO'], ['GAR', 'HRP'], ['ICN', 'SUW'], ['CGC', 'MYC'], ['$SUB', 'MYE'],
  ['GYE', 'HAN'], ['GUA', 'JON'], ['CHA', 'DEO'], ['IKS', 'INS'], ['GWA', 'NAM'], ['DDP', 'NDM'], ['DNM', 'MYC'], ['HON', 'NOR'],
  ['GAN', 'LWA'], ['BON', 'LOT'], ['SEO', 'STA'], ['BAN', 'GAR'], ['DMZ', 'NMI'], ['KFV', 'SUW'], ['EVE', 'INC'], ['$SUB', 'ITA'],
  ['GYE', 'NFM'], ['HRP', 'STA'], ['DMZ', 'ICN'], ['GUA', 'HAN'], ['CHA', 'JON'], ['DEO', 'NFM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
