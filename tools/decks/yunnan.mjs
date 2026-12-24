// Yunnan destination deck (Grand Tour plan). Trip deck under China. Not balanced yet.
// Kunming Changshui (KMG) is the hub. Fast trains run west to Dali and Lijiang; Shangri-La lies north up the Jinsha
// valley past Tiger Leaping Gorge; the Yuanyang rice terraces and Xishuangbanna's jungle are far to the south.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'YunnanDeck',
  title: 'Yunnan',
  tripDays: 8,
  templateFullDays: 1,
  highlights: ['STF', 'ERH', 'LJO', 'TLG', 'SGM', 'YYT'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.96, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kunming: [
    ['KMG', 'Kunming Airport', 0.5, 2],
    ['GRL', 'Green Lake Park', 0.5, 2],
    ['DNG', 'Dianchi Lake and the Western Hills', 0.5, 2],
    ['YTJ', 'Yuantong Temple', 0.5, 2],
    ['FBM', 'Flower and bird market', 0.5, 2],
    ['GQM', 'Crossing-the-bridge noodles', 0.5, 2],
    ['MNM', 'Yunnan Nationalities Village', 0.5, 2],
    ['WHD', 'Western Hills Dragon Gate', 0.5, 2],
    ['BTM', 'Bamboo Temple', 0.5, 2],
    ['YPM', 'Yunnan Provincial Museum', 0.5, 2],
    ['KMS', 'Kunming South station', 0.5, 2],
  ],
  dali: [
    ['DGC', 'Dali Old Town', 0.5, 2],
    ['STF', 'Three Pagodas', 0.5, 1],
    ['ERH', 'Erhai Lake', 0.5, 2],
    ['CSM', 'Cangshan cable car', 0.5, 1],
    ['XZH', 'Xizhou', 0.5, 2],
    ['ZYT', 'Zhoucheng tie-dye', 0.5, 2],
    ['BAI', 'Bai three-course tea', 0.5, 1, 'pm'],
    ['SHL', 'Shuanglang', 0.5, 1],
    ['BUT', 'Butterfly Spring', 0.5, 1],
    ['ECY', 'Cycling round Erhai', 0.5, 1],
    ['DLS', 'Dali station', 0.5, 2],
  ],
  lijiang: [
    ['LJO', 'Lijiang Old Town', 0.5, 2],
    ['BLP', 'Black Dragon Pool', 0.5, 1],
    ['MUF', 'Mu Family Mansion', 0.5, 1],
    ['SHH', 'Shuhe', 0.5, 2],
    ['BSH', 'Baisha frescoes', 0.5, 2],
    ['NXM', 'Naxi music concert', 0.5, 1, 'pm'],
    ['DBA', 'Dongba script museum', 0.5, 1],
    ['LHW', 'Wangu Tower', 0.5, 1],
    ['LJS', 'Lijiang station', 0.5, 1],
  ],
  shangriLa: [
    ['SGM', 'Songzanlin Monastery', 0.5, 1],
    ['DKZ', 'Dukezong old town', 0.5, 2],
    ['NPC', 'Napa Lake', 0.5, 1],
    ['YBT', 'Yak butter tea', 0.5, 1, 'am'],
    ['GXD', 'Circle dancing in the square', 0.5, 1, 'pm'],
    ['BTH', 'Tibetan hot pot', 0.5, 1],
    ['GPW', 'Giant prayer wheel', 0.5, 1],
  ],
  south: [
    ['SLN', 'Stone Forest', 0.5, 2],
    ['JNG', 'Jinghong', 0.5, 2],
    ['MNP', 'Night market on the Mekong', 0.5, 1, 'pm'],
    ['JNU', 'Jianshui', 0.5, 2],
    ['TNH', 'Tuanshan village', 0.5, 2],
    ['PER', 'Pu\'er tea gardens', 0.5, 1],
    ['MTP', 'Manting Park', 0.5, 1],
    ['JCT', 'Jianshui Confucian Temple', 0.5, 1],
    ['WEV', 'Wild Elephant Valley', 0.5, 1],
    ['BLG', 'Bulang tea mountain', 0.5, 1],
  ],
  dayTrips: [
    ['TLG', 'Tiger Leaping Gorge', 1, 2],
    ['JDS', 'Jade Dragon Snow Mountain', 1, 2],
    ['YYT', 'Yuanyang rice terraces', 1, 1],
    ['XSB', 'Xishuangbanna rainforest', 1, 1],
    ['PDC', 'Pudacuo National Park', 1, 1],
    ['MLS', 'Meili Snow Mountain', 1, 1],
    ['LGU', 'Lugu Lake', 1, 1],
    ['SHX', 'Shaxi', 1, 1],
    ['DWT', 'Dongchuan red land', 1, 1],
    ['PZH', 'Puzhehei', 1, 1],
    ['YBG', 'Yubeng village trek', 1, 1],
  ],
  transport: [
    ['$YYT', 'Bus to Yuanyang', 0.5, 1],
    
    
    
    ['$XSB', 'Bus into Xishuangbanna', 0.5, 1],
    ['$HSD', 'Train to Dali and Lijiang', 0.5, 1],
    ['$HJN', 'Train to Xishuangbanna', 0.5, 1],
    ['$HJS', 'Train to Jianshui', 0.5, 1],
    ['$SLN', 'Train to the Stone Forest', 0.5, 1],
    ['$BSL', 'Bus to Shangri-La', 0.5, 1],
    ['$BML', 'Bus to Meili', 0.5, 1],
    ['$LGU', 'Bus to Lugu Lake', 0.5, 1],
    ['$SHX', 'Bus to Shaxi', 0.5, 1],
    ['$JDS', 'Bus to Jade Dragon Snow Mountain', 0.5, 1],
    ['$DWT', 'Car to Dongchuan', 0.5, 1],
  ],
};

export const links = [
  // Kunming and the south
  ['KMG', 'SLN'], ['GRL', 'SLN'], ['KMG', 'JNU'], ['JNU', 'TNH'], ['TNH', 'JNU'], ['KMG', 'JNG'], ['JNG', 'MNP'],
  ['JNG', 'PER'], ['MNP', 'PER'],
  // Dali and Lijiang
  ['DGC', 'LJO'], ['XZH', 'SHH'], ['BAI', 'NXM'], ['ZYT', 'BSH'],
  // Lijiang and Shangri-La
  ['LJO', 'DKZ'], ['SHH', 'SGM'],
  // day trips
  ['TLG', 'LJO'], ['TLG', 'SHH'], ['TLG', 'DKZ'], ['JDS', 'BSH'], ['JDS', 'BLP'], ['JDS', 'LJO'], ['YYT', 'JNU'],
  ['YYT', 'TNH'], ['XSB', 'JNG'], ['XSB', 'MNP'], ['PDC', 'SGM'], ['PDC', 'NPC'], ['MLS', 'DKZ'], ['MLS', 'PDC'],
  ['LGU', 'LJO'], ['LGU', 'MUF'], ['SHX', 'DGC'], ['SHX', 'ERH'], ['SHX', 'TLG'], ['DWT', 'KMG'], ['DWT', 'YTJ'],
  ['TLG', 'JDS'],
  // transport
  // retune: transport lines and new links
  ['PDC', 'SGM'],
  // retune: transport lines and new links
  
  ['$YYT', 'JNU'], ['$YYT', 'YYT'], 
  ['$XSB', 'JNG'], ['$XSB', 'XSB'], ['$XSB', 'WEV'], ['$XSB', 'BLG'],
  // retune: transport lines and new links
  ['$HSD', 'KMS'], ['$HSD', 'DLS'], ['$HSD', 'LJS'], ['$HJN', 'KMS'], ['$HJN', 'PER'], ['$HJN', 'JNG'], ['$HJN', 'MNP'],
  ['$HJN', 'MTP'], ['$HJS', 'KMS'], ['$HJS', 'JNU'], ['$HJS', 'TNH'], ['$HJS', 'JCT'], ['$SLN', 'KMS'], ['$SLN', 'SLN'],
  ['$SLN', 'PZH'], ['$BSL', 'LJO'], ['$BSL', 'TLG'], ['$BSL', 'DKZ'], ['$BML', 'DKZ'], ['$BML', 'MLS'], ['$BML', 'YBG'],
  ['$LGU', 'LJO'], ['$LGU', 'LGU'], ['$SHX', 'DGC'], ['$SHX', 'SHX'], ['$JDS', 'LJO'], ['$JDS', 'BSH'], ['$JDS', 'JDS'],
  ['$DWT', 'KMS'], ['$DWT', 'DWT'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TLG', 'YYT'], ['TLG', 'XSB'], ['TLG', 'DWT'], ['TLG', 'PZH'], ['JDS', 'YYT'], ['JDS', 'XSB'], ['JDS', 'DWT'], ['JDS', 'PZH'],
  ['LGU', 'YYT'], ['LGU', 'XSB'], ['LGU', 'DWT'], ['LGU', 'PZH'], ['PDC', 'YYT'], ['PDC', 'XSB'], ['PDC', 'DWT'], ['PDC', 'PZH'],
  ['MLS', 'YYT'], ['MLS', 'XSB'], ['MLS', 'DWT'], ['MLS', 'PZH'], ['YBG', 'YYT'], ['YBG', 'XSB'], ['YBG', 'DWT'], ['YBG', 'PZH'],
  ['SHX', 'YYT'], ['SHX', 'XSB'], ['SHX', 'DWT'], ['SHX', 'PZH'], ['YYT', 'XSB'], ['YYT', 'DWT'], ['PZH', 'XSB'], ['PZH', 'DWT'],
  ['XSB', 'DWT'], ['PDC', 'SHX'], ['MLS', 'SHX'], ['YBG', 'SHX'], ['LGU', 'MLS'], ['LGU', 'YBG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
