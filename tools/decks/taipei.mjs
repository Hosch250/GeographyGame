// Taipei destination deck (Grand Tour plan). City deck under Taiwan. Not balanced yet.
// Day trips leave from Taipei Main Station for the TRA and High Speed Rail, Ruifang for the Pingxi line, or Taoyuan Airport (TPE).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TaipeiDeck',
  title: 'Taipei',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 1.03, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  xinyi: [
    ['TOH', 'Taipei 101 observatory', 0.5, 1],
    ['ELE', 'Elephant Mountain at sunset', 0.5, 1, 'pm'],
    ['SYS', 'Sun Yat-sen Memorial Hall', 0.5, 1],
    ['SSC', 'Songshan Cultural and Creative Park', 0.5, 1],
    ['XIN', 'Xinyi nightlife', 0.5, 1, 'pm'],
    ['FOU', 'Four Four South Village', 0.5, 1],
  ],
  zhongzheng: [
    ['CKS', 'Chiang Kai-shek Memorial Hall', 0.5, 2],
    ['GUA', 'Changing of the guard at the CKS hall', 0.5, 2],
    ['NTH', 'National Theater concert', 0.5, 1, 'pm'],
    ['PRS', 'Presidential Office Building', 0.5, 2],
    ['PMP', '228 Peace Memorial Park', 0.5, 2],
    ['NTM', 'National Taiwan Museum', 0.5, 2],
    ['HUA', 'Huashan 1914 Creative Park', 0.5, 2],
  ],
  wanhuaAndXimending: [
    ['LON', 'Longshan Temple', 0.5, 1],
    ['BOP', 'Bopiliao Historic Block', 0.5, 1],
    ['XIM', 'Ximending', 0.5, 1, 'pm'],
    ['RED', 'Red House', 0.5, 1],
    ['HUX', 'Huaxi Street night market', 0.5, 1, 'pm'],
  ],
  datong: [
    ['DIH', 'Dihua Street', 0.5, 1],
    ['DAD', 'Dadaocheng wharf at sunset', 0.5, 1, 'pm'],
    ['XIA', 'Xiahai City God Temple', 0.5, 1],
    ['TEA', 'Tea house tasting', 0.5, 1],
  ],
  zhongshanAndShilin: [
    ['NPM', 'National Palace Museum', 0.5, 1],
    ['SHI', 'Shilin Night Market', 0.5, 1, 'pm'],
    ['SHR', 'Shilin Official Residence', 0.5, 1],
    ['GRH', 'Grand Hotel', 0.5, 1],
    ['MAR', 'Martyrs\' Shrine guard', 0.5, 1],
    ['FIN', 'Taipei Fine Arts Museum', 0.5, 1],
    ['RAO', 'Raohe Night Market', 0.5, 1, 'pm'],
    ['NIN', 'Ningxia Night Market', 0.5, 1, 'pm'],
    ['DIN', 'Din Tai Fung xiaolongbao', 0.5, 2],
  ],
  daAn: [
    ['DAP', 'Da\'an Forest Park', 0.5, 1],
    ['YON', 'Yongkang Street', 0.5, 1],
    ['MAG', 'Mango shaved ice', 0.5, 1],
    ['NTU', 'National Taiwan University', 0.5, 1],
    ['TRE', 'Treasure Hill artist village', 0.5, 2],
  ],
  mountains: [
    ['YMS', 'Yangmingshan', 1, 1],
    ['BEI', 'Beitou hot springs', 0.5, 1],
    ['THV', 'Thermal Valley', 0.5, 1],
    ['MAO', 'Maokong gondola and tea', 0.5, 1],
    ['QIX', 'Qixingshan hike', 0.5, 1, 'am'],
  ],
  dayTrips: [
    ['JIU', 'Jiufen', 0.5, 1],
    ['SHF', 'Shifen sky lanterns', 0.5, 1],
    ['SFW', 'Shifen Waterfall', 0.5, 1],
    ['PIN', 'Pingxi line villages', 1, 1],
    ['HOU', 'Houtong Cat Village', 0.5, 2],
    ['TAM', 'Tamsui at sunset', 0.5, 1, 'pm'],
    ['YEH', 'Yehliu Geopark', 0.5, 1],
    ['KEE', 'Keelung night market', 0.5, 1, 'pm'],
    ['WUL', 'Wulai waterfall and hot springs', 1, 1],
    ['YIN', 'Yingge pottery town', 0.5, 1],
    ['TAR', 'Taroko Gorge', 1, 1],
    ['SML', 'Sun Moon Lake', 1, 1],
    ['TPE', 'Taoyuan Airport', 0.5, 1],
    ['YIL', 'Yilan and Jiaoxi hot springs', 1, 2],
    ['FUL', 'Fulong beach', 1, 2],
    ['CAO', 'Old Caoling tunnel bike ride', 1, 2],
    ['ALI', 'Alishan', 1, 1],
    ['TCH', 'Taichung', 1, 1],
    ['NEI', 'Neiwan line', 1, 1],
  ],
  transport: [
    ['$PXL', 'Pingxi branch line', 0.5, 1],
    ['$RED', 'MRT Red line', 0.5, 2],
    ['$BLU', 'MRT Blue line', 0.5, 2],
    ['$BRN', 'MRT Brown line', 0.5, 2],
    ['$GRN', 'MRT Green line', 0.5, 2],
    ['$ORG', 'MRT Orange line', 0.5, 2],
    ['$AIR', 'Airport MRT', 0.5, 2],
    ['$YOU', 'YouBike', 0.5, 2],
    ['$HSR', 'High-speed rail', 0.5, 2],
    ['$TRA', 'Train down the east coast', 0.5, 2],
    ['$JIU', 'Bus 1062 to Jiufen', 0.5, 1],
    ['$KEE', 'Bus to Keelung and Yehliu', 0.5, 2],
    ['$WUL', 'Bus 849 to Wulai', 0.5, 1],
    ['$YIN', 'Train to Yingge', 0.5, 2],
    ['$NEI', 'Train to Hsinchu', 0.5, 2],
    ['$YMS', 'Bus 260 to Yangmingshan', 0.5, 2],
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
  
  ['$PXL', 'HOU'], ['$PXL', 'SHF'],
  ['$PXL', 'PIN'],
  // retune: transport lines and new links
  ['$RED', 'xinyi'], ['$RED', 'daAn'], ['$RED', 'zhongzheng'], ['$RED', 'zhongshanAndShilin'], ['$RED', 'BEI'], ['$RED', 'THV'], ['$RED', 'TAM'],
  ['$BLU', 'wanhuaAndXimending'], ['$BLU', 'zhongzheng'], ['$BLU', 'xinyi'], ['$BRN', 'zhongshanAndShilin'], ['$BRN', 'daAn'], ['$BRN', 'MAO'], ['$GRN', 'zhongzheng'],
  ['$GRN', 'wanhuaAndXimending'], ['$GRN', 'zhongshanAndShilin'], ['$ORG', 'datong'], ['$ORG', 'zhongshanAndShilin'], ['$AIR', 'TPE'], ['$AIR', 'zhongzheng'], ['$YOU', 'daAn'],
  ['$YOU', 'datong'], ['$YOU', 'zhongzheng'], ['$YOU', 'xinyi'], ['$HSR', 'zhongzheng'], ['$HSR', 'TCH'], ['$HSR', 'SML'], ['$HSR', 'ALI'],
  ['$TRA', 'zhongzheng'], ['$TRA', 'HOU'], ['$TRA', 'FUL'], ['$TRA', 'CAO'], ['$TRA', 'YIL'], ['$TRA', 'TAR'], ['$JIU', 'daAn'],
  ['$JIU', 'JIU'], ['$KEE', 'zhongzheng'], ['$KEE', 'KEE'], ['$KEE', 'YEH'], ['$WUL', 'wanhuaAndXimending'], ['$WUL', 'WUL'], ['$YIN', 'zhongzheng'],
  ['$YIN', 'YIN'], ['$NEI', 'zhongzheng'], ['$NEI', 'NEI'], ['$YMS', 'zhongzheng'], ['$YMS', 'mountains'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TAM', 'TPE'], ['SHF', 'TAM'], ['PIN', 'YEH'], ['HOU', 'WUL'], ['SML', 'YIN'], ['JIU', 'TPE'], ['SHF', 'YEH'], ['SFW', 'TAM'],
  ['PIN', 'WUL'], ['HOU', 'KEE'], ['TAR', 'YIN'], ['SML', 'TPE'], ['JIU', 'SHF'], ['SFW', 'YEH'], ['PIN', 'TAM'], ['HOU', 'YIN'],
  ['KEE', 'WUL'], ['TAR', 'TPE'], ['JIU', 'SML'], ['NIN', 'SHI'], ['SHF', 'WUL'], ['SFW', 'YIN'], ['PIN', 'TAR'], ['HOU', 'TAM'],
  ['KEE', 'YEH'], ['SHF', 'SML'], ['SFW', 'TPE'], ['HUA', 'NIN'], ['RAO', 'SHI'], ['JIU', 'PIN'], ['HOU', 'YEH'], ['TAM', 'WUL'],
  ['KEE', 'YIN'], ['SML', 'TAR'], ['DIN', 'NPM'], ['CKS', 'HUA'], ['SHI', 'SHR'], ['GRH', 'MAR'], ['FIN', 'RAO'], ['DIN', 'NIN'],
  ['JIU', 'SFW'], ['SHF', 'YIN'], ['PIN', 'SML'], ['HOU', 'TAR'], ['TAM', 'YEH'], ['KEE', 'TPE'], ['JIU', 'WUL'], ['PMP', 'PRS'],
  ['HUA', 'NTM'], ['NPM', 'SHI'], ['GRH', 'SHR'], ['MAR', 'RAO'], ['FIN', 'NIN'], ['SHF', 'TAR'], ['SFW', 'WUL'], ['PIN', 'YIN'],
  ['HOU', 'SML'], ['KEE', 'TAM'], ['TPE', 'YEH'], ['SSC', 'TOH'], ['DIN', 'SHI'], ['SSC', 'XIN'], ['CKS', 'GUA'], ['NTH', 'PRS'],
  ['NTM', 'PMP'], ['NPM', 'SHR'], ['GRH', 'RAO'], ['MAR', 'NIN'], ['DIN', 'FIN'], ['DAP', 'YON'], ['BEI', 'YMS'], ['JIU', 'TAM'],
  ['SHF', 'TPE'], ['SFW', 'TAR'], ['HOU', 'PIN'], ['YEH', 'YIN'], ['KEE', 'SML'], ['GUA', 'HUA'], ['TRE', 'WUL'], ['TOH', 'XIN'],
  ['ELE', 'SYS'], ['FOU', 'SSC'], ['CKS', 'NTH'], ['PRS', 'XIM'], ['HUA', 'PMP'], ['DIH', 'NIN'], ['NPM', 'RAO'], ['SHI', 'YMS'],
  ['MAR', 'SHR'], ['FIN', 'GRH'], ['DIN', 'YON'], ['DAP', 'NTU'], ['BEI', 'MAO'], ['JIU', 'YEH'], ['SFW', 'SHF'], ['PIN', 'TPE'],
  ['TAM', 'YIN'], ['KEE', 'TAR'], ['SML', 'WUL'], ['CKS', 'NTM'], ['LON', 'XIM'], ['HOU', 'JIU'], ['ELE', 'SSC'], ['SYS', 'XIN'],
  ['GUA', 'NTH'], ['NTM', 'PRS'], ['LON', 'RED'], ['BOP', 'HUX'], ['DAD', 'DIH'], ['GRH', 'NPM'], ['MAR', 'SHI'], ['FIN', 'SHR'],
  ['NIN', 'RAO'], ['DAP', 'MAG'], ['NTU', 'YON'], ['BEI', 'THV'], ['MAO', 'YMS'], ['SFW', 'SML'], ['PIN', 'SHF'], ['HOU', 'TPE'],
  ['TAM', 'TAR'], ['WUL', 'YEH'], ['ALI', 'JIU'], ['ALI', 'SHF'], ['ALI', 'SFW'], ['ALI', 'PIN'], ['ALI', 'HOU'], ['ALI', 'YEH'],
  ['ALI', 'KEE'], ['ALI', 'FUL'], ['ALI', 'CAO'], ['ALI', 'TAM'], ['ALI', 'WUL'], ['ALI', 'YIN'], ['ALI', 'TAR'], ['ALI', 'YIL'],
  ['TCH', 'JIU'], ['TCH', 'SHF'], ['TCH', 'SFW'], ['TCH', 'PIN'], ['TCH', 'HOU'], ['TCH', 'YEH'], ['TCH', 'KEE'], ['TCH', 'FUL'],
  ['TCH', 'CAO'], ['TCH', 'TAM'], ['TCH', 'WUL'], ['TCH', 'YIN'], ['TCH', 'TAR'], ['TCH', 'YIL'], ['FUL', 'TAM'], ['FUL', 'WUL'],
  ['FUL', 'YIN'], ['FUL', 'SML'], ['FUL', 'NEI'], ['FUL', 'TPE'], ['CAO', 'TAM'], ['CAO', 'WUL'], ['CAO', 'YIN'], ['CAO', 'SML'],
  ['CAO', 'NEI'], ['CAO', 'TPE'], ['YIL', 'TAM'], ['YIL', 'WUL'], ['YIL', 'YIN'], ['YIL', 'SML'], ['YIL', 'NEI'], ['YIL', 'TPE'],
  ['NEI', 'JIU'], ['NEI', 'SHF'], ['NEI', 'SFW'], ['NEI', 'PIN'], ['NEI', 'HOU'], ['NEI', 'YEH'], ['NEI', 'KEE'], ['NEI', 'TAM'],
  ['NEI', 'TAR'], ['NEI', 'WUL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
