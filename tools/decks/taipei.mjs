// Taipei destination deck (Grand Tour plan). City deck under Taiwan. Not balanced yet.
// Day trips leave from Taipei Main Station for the TRA and High Speed Rail, Ruifang for the Pingxi line, or Taoyuan Airport (TPE).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TaipeiDeck',
  title: 'Taipei',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  xinyi: [
    ['TOH', 'Taipei 101 observatory', 0.5, 2],
    ['ELE', 'Elephant Mountain at sunset', 0.5, 2, 'pm'],
    ['SYS', 'Sun Yat-sen Memorial Hall', 0.5, 3],
    ['SSC', 'Songshan Cultural and Creative Park', 0.5, 3],
    ['XIN', 'Xinyi nightlife', 0.5, 2, 'pm'],
    ['FOU', 'Four Four South Village', 0.5, 3],
  ],
  zhongzheng: [
    ['CKS', 'Chiang Kai-shek Memorial Hall', 0.5, 3],
    ['GUA', 'Changing of the guard at the CKS hall', 0.5, 3],
    ['NTH', 'National Theater concert', 0.5, 2, 'pm'],
    ['PRS', 'Presidential Office Building', 0.5, 3],
    ['PMP', '228 Peace Memorial Park', 0.5, 3],
    ['NTM', 'National Taiwan Museum', 0.5, 3],
    ['HUA', 'Huashan 1914 Creative Park', 0.5, 3],
  ],
  wanhuaAndXimending: [
    ['LON', 'Longshan Temple', 0.5, 3],
    ['BOP', 'Bopiliao Historic Block', 0.5, 3],
    ['XIM', 'Ximending', 0.5, 2, 'pm'],
    ['RED', 'Red House', 0.5, 2],
    ['HUX', 'Huaxi Street night market', 0.5, 2, 'pm'],
  ],
  datong: [
    ['DIH', 'Dihua Street', 0.5, 3],
    ['DAD', 'Dadaocheng wharf at sunset', 0.5, 2, 'pm'],
    ['XIA', 'Xiahai City God Temple', 0.5, 2],
    ['TEA', 'Tea house tasting', 0.5, 3],
  ],
  zhongshanAndShilin: [
    ['NPM', 'National Palace Museum', 0.5, 3],
    ['SHI', 'Shilin Night Market', 0.5, 2, 'pm'],
    ['SHR', 'Shilin Official Residence', 0.5, 2],
    ['GRH', 'Grand Hotel', 0.5, 2],
    ['MAR', 'Martyrs\' Shrine guard', 0.5, 3],
    ['FIN', 'Taipei Fine Arts Museum', 0.5, 3],
    ['RAO', 'Raohe Night Market', 0.5, 2, 'pm'],
    ['NIN', 'Ningxia Night Market', 0.5, 2, 'pm'],
    ['DIN', 'Din Tai Fung xiaolongbao', 0.5, 3],
  ],
  daAn: [
    ['DAP', 'Da\'an Forest Park', 0.5, 3],
    ['YON', 'Yongkang Street', 0.5, 3],
    ['MAG', 'Mango shaved ice', 0.5, 3],
    ['NTU', 'National Taiwan University', 0.5, 3],
    ['TRE', 'Treasure Hill artist village', 0.5, 3],
  ],
  mountains: [
    ['YMS', 'Yangmingshan', 1, 2],
    ['BEI', 'Beitou hot springs', 0.5, 2],
    ['THV', 'Thermal Valley', 0.5, 3],
    ['MAO', 'Maokong gondola and tea', 0.5, 3],
    ['QIX', 'Qixingshan hike', 0.5, 2, 'am'],
  ],
  dayTrips: [
    ['JIU', 'Jiufen', 0.5, 3],
    ['SHF', 'Shifen sky lanterns', 0.5, 3],
    ['SFW', 'Shifen Waterfall', 0.5, 3],
    ['PIN', 'Pingxi line villages', 1, 3],
    ['HOU', 'Houtong Cat Village', 0.5, 3],
    ['TAM', 'Tamsui at sunset', 0.5, 2, 'pm'],
    ['YEH', 'Yehliu Geopark', 0.5, 3],
    ['KEE', 'Keelung night market', 0.5, 2, 'pm'],
    ['WUL', 'Wulai waterfall and hot springs', 1, 3],
    ['YIN', 'Yingge pottery town', 0.5, 3],
    ['TAR', 'Taroko Gorge', 1, 3],
    ['SML', 'Sun Moon Lake', 1, 3],
    ['TPE', 'Taoyuan Airport', 0.5, 3],
  ],
  transport: [
    ['$MRT', 'Taipei MRT', 0.5, 3],
    ['$YOU', 'YouBike', 0.5, 2],
    ['$HSR', 'Taiwan High Speed Rail', 0.5, 3],
    ['$PXL', 'Pingxi branch line', 0.5, 3],
  ],
};

export const links = [
  // Xinyi
  ['TOH', 'ELE'], ['TOH', 'XIN'], ['XIN', 'FOU'], ['FOU', 'TOH'], ['TOH', 'SYS'], ['SYS', 'SSC'],
  // Zhongzheng
  ['CKS', 'GUA'], ['CKS', 'NTH'], ['CKS', 'PRS'], ['PRS', 'PMP'], ['PMP', 'NTM'], ['NTM', 'HUA'], ['HUA', 'SSC'],
  // Wanhua and Ximending
  ['LON', 'BOP'], ['LON', 'HUX'], ['XIM', 'RED'], ['RED', 'LON'], ['PRS', 'XIM'],
  // Datong
  ['DIH', 'DAD'], ['DAD', 'XIA'], ['XIA', 'DIH'], ['TEA', 'DIH'], ['NIN', 'DIH'], ['NTM', 'DIH'],
  // Zhongshan and Shilin
  ['NPM', 'SHR'], ['SHR', 'SHI'], ['SHI', 'FIN'], ['FIN', 'GRH'], ['GRH', 'MAR'], ['MAR', 'NPM'], ['RAO', 'SSC'],
  ['DIN', 'YON'], ['NIN', 'HUA'],
  // Da'an
  ['CKS', 'YON'], ['YON', 'MAG'], ['YON', 'DAP'], ['DAP', 'NTU'], ['NTU', 'TRE'],
  // the mountains
  ['SHI', 'YMS'], ['YMS', 'QIX'], ['YMS', 'BEI'], ['BEI', 'THV'], ['NTU', 'MAO'],
  // day trips
  ['BEI', 'TAM'], ['YMS', 'YEH'], ['YEH', 'KEE'], ['KEE', 'JIU'], ['JIU', 'HOU'], ['HOU', 'SHF'], ['SHF', 'SFW'],
  ['SHF', 'PIN'], ['TRE', 'WUL'], ['LON', 'YIN'], ['TPE', 'YIN'], ['JIU', 'TAR'],
  // transport
  ['$MRT', 'TOH'], ['$MRT', 'CKS'], ['$MRT', 'XIM'], ['$MRT', 'SHI'], ['$MRT', 'DAP'], ['$MRT', 'BEI'],
  ['$MRT', 'TAM'], ['$MRT', 'MAO'], ['$MRT', 'TPE'], ['$YOU', 'DAP'], ['$YOU', 'DAD'], ['$YOU', 'HUA'],
  ['$YOU', 'XIN'], ['$HSR', 'PMP'], ['$HSR', 'TPE'], ['$HSR', 'SML'], ['$PXL', 'HOU'], ['$PXL', 'SHF'],
  ['$PXL', 'PIN'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TAM', 'TPE'], ['SHF', 'TAM'], ['PIN', 'YEH'], ['HOU', 'WUL'], ['SML', 'YIN'], ['JIU', 'TPE'], ['SHF', 'YEH'], ['SFW', 'TAM'],
  ['PIN', 'WUL'], ['HOU', 'KEE'], ['TAR', 'YIN'], ['SML', 'TPE'], ['JIU', 'SHF'], ['SFW', 'YEH'], ['PIN', 'TAM'], ['HOU', 'YIN'],
  ['KEE', 'WUL'], ['TAR', 'TPE'], ['JIU', 'SML'], ['NIN', 'SHI'], ['SHF', 'WUL'], ['SFW', 'YIN'], ['PIN', 'TAR'], ['HOU', 'TAM'],
  ['KEE', 'YEH'], ['SHF', 'SML'], ['SFW', 'TPE'], ['HUA', 'NIN'], ['RAO', 'SHI'], ['JIU', 'PIN'], ['HOU', 'YEH'], ['TAM', 'WUL'],
  ['KEE', 'YIN'], ['SML', 'TAR'], ['$MRT', 'TPE'], ['DIN', 'NPM'], ['CKS', 'HUA'], ['SHI', 'SHR'], ['GRH', 'MAR'], ['FIN', 'RAO'],
  ['DIN', 'NIN'], ['JIU', 'SFW'], ['SHF', 'YIN'], ['PIN', 'SML'], ['HOU', 'TAR'], ['TAM', 'YEH'], ['KEE', 'TPE'], ['JIU', 'WUL'],
  ['$MRT', 'CKS'], ['PMP', 'PRS'], ['HUA', 'NTM'], ['NPM', 'SHI'], ['GRH', 'SHR'], ['MAR', 'RAO'], ['FIN', 'NIN'], ['SHF', 'TAR'],
  ['SFW', 'WUL'], ['PIN', 'YIN'], ['HOU', 'SML'], ['KEE', 'TAM'], ['TPE', 'YEH'], ['SSC', 'TOH'], ['DIN', 'SHI'], ['$MRT', 'XIM'],
  ['SSC', 'XIN'], ['CKS', 'GUA'], ['NTH', 'PRS'], ['NTM', 'PMP'], ['NPM', 'SHR'], ['GRH', 'RAO'], ['MAR', 'NIN'], ['DIN', 'FIN'],
  ['DAP', 'YON'], ['BEI', 'YMS'], ['JIU', 'TAM'], ['SHF', 'TPE'], ['SFW', 'TAR'], ['HOU', 'PIN'], ['YEH', 'YIN'], ['KEE', 'SML'],
  ['$MRT', 'MAO'], ['GUA', 'HUA'], ['TRE', 'WUL'], ['TOH', 'XIN'], ['ELE', 'SYS'], ['FOU', 'SSC'], ['CKS', 'NTH'], ['PRS', 'XIM'],
  ['HUA', 'PMP'], ['DIH', 'NIN'], ['NPM', 'RAO'], ['SHI', 'YMS'], ['MAR', 'SHR'], ['FIN', 'GRH'], ['DIN', 'YON'], ['DAP', 'NTU'],
  ['BEI', 'MAO'], ['JIU', 'YEH'], ['SFW', 'SHF'], ['PIN', 'TPE'], ['TAM', 'YIN'], ['KEE', 'TAR'], ['SML', 'WUL'], ['CKS', 'NTM'],
  ['LON', 'XIM'], ['HOU', 'JIU'], ['$MRT', 'TOH'], ['ELE', 'SSC'], ['SYS', 'XIN'], ['GUA', 'NTH'], ['NTM', 'PRS'], ['LON', 'RED'],
  ['BOP', 'HUX'], ['DAD', 'DIH'], ['GRH', 'NPM'], ['MAR', 'SHI'], ['FIN', 'SHR'], ['NIN', 'RAO'], ['DAP', 'MAG'], ['NTU', 'YON'],
  ['BEI', 'THV'], ['MAO', 'YMS'], ['SFW', 'SML'], ['PIN', 'SHF'], ['HOU', 'TPE'], ['TAM', 'TAR'], ['WUL', 'YEH'], ['$YOU', 'HUA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
