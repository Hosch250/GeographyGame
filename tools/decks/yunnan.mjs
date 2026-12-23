// Yunnan destination deck (Grand Tour plan). Trip deck under China. Not balanced yet.
// Kunming Changshui (KMG) is the hub. Fast trains run west to Dali and Lijiang; Shangri-La lies north up the Jinsha
// valley past Tiger Leaping Gorge; the Yuanyang rice terraces and Xishuangbanna's jungle are far to the south.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'YunnanDeck',
  title: 'Yunnan',
  tripDays: 8,
  templateFullDays: 2,
  highlights: ['STF', 'ERH', 'LJO', 'TLG', 'SGM', 'YYT'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kunming: [
    ['KMG', 'Kunming Airport', 0.5, 3],
    ['GRL', 'Green Lake Park', 0.5, 2],
    ['DNG', 'Dianchi Lake and the Western Hills', 0.5, 2],
    ['YTJ', 'Yuantong Temple', 0.5, 2],
    ['FBM', 'Flower and bird market', 0.5, 2],
    ['GQM', 'Crossing-the-bridge noodles', 0.5, 2],
    ['MNM', 'Yunnan Nationalities Village', 0.5, 2],
  ],
  dali: [
    ['DGC', 'Dali Old Town', 0.5, 3],
    ['STF', 'Three Pagodas', 0.5, 2],
    ['ERH', 'Erhai Lake', 0.5, 2],
    ['CSM', 'Cangshan cable car', 0.5, 2],
    ['XZH', 'Xizhou', 0.5, 2],
    ['ZYT', 'Zhoucheng tie-dye', 0.5, 2],
    ['BAI', 'Bai three-course tea', 0.5, 2, 'pm'],
  ],
  lijiang: [
    ['LJO', 'Lijiang Old Town', 0.5, 3],
    ['BLP', 'Black Dragon Pool', 0.5, 2],
    ['MUF', 'Mu Family Mansion', 0.5, 2],
    ['SHH', 'Shuhe', 0.5, 2],
    ['BSH', 'Baisha frescoes', 0.5, 2],
    ['NXM', 'Naxi music concert', 0.5, 2, 'pm'],
    ['DBA', 'Dongba script museum', 0.5, 2],
  ],
  shangriLa: [
    ['SGM', 'Songzanlin Monastery', 0.5, 2],
    ['DKZ', 'Dukezong old town', 0.5, 2],
    ['NPC', 'Napa Lake', 0.5, 2],
    ['YBT', 'Yak butter tea', 0.5, 2, 'am'],
    ['GXD', 'Circle dancing in the square', 0.5, 2, 'pm'],
    ['BTH', 'Tibetan hot pot', 0.5, 2],
  ],
  south: [
    ['SLN', 'Stone Forest', 0.5, 2],
    ['JNG', 'Jinghong', 0.5, 2],
    ['MNP', 'Night market on the Mekong', 0.5, 2, 'pm'],
    ['JNU', 'Jianshui', 0.5, 2],
    ['TNH', 'Tuanshan village', 0.5, 2],
    ['PER', 'Pu\'er tea gardens', 0.5, 2],
  ],
  dayTrips: [
    ['TLG', 'Tiger Leaping Gorge', 1, 3],
    ['JDS', 'Jade Dragon Snow Mountain', 1, 3],
    ['YYT', 'Yuanyang rice terraces', 1, 2],
    ['XSB', 'Xishuangbanna rainforest', 1, 2],
    ['PDC', 'Pudacuo National Park', 1, 3],
    ['MLS', 'Meili Snow Mountain', 1, 2],
    ['LGU', 'Lugu Lake', 1, 3],
    ['SHX', 'Shaxi', 1, 2],
    ['DWT', 'Dongchuan red land', 1, 3],
  ],
  transport: [
    ['$HSR', 'High-speed train', 0.5, 2],
    ['$BUS', 'Long-distance bus', 0.5, 2],
    ['$FLY', 'Domestic flight', 0.5, 2],
    ['$TAX', 'Shared minivan', 0.5, 2],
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
  ['$HSR', 'KMG'], ['$HSR', 'GRL'], ['$HSR', 'DGC'], ['$HSR', 'LJO'], ['$HSR', 'JNG'], ['$HSR', 'JNU'], ['$BUS', 'LJO'],
  ['$BUS', 'DKZ'], ['$BUS', 'DGC'], ['$BUS', 'SLN'], ['$FLY', 'KMG'], ['$FLY', 'LJO'], ['$FLY', 'JNG'], ['$FLY', 'DKZ'],
  ['$TAX', 'DGC'], ['$TAX', 'XZH'], ['$TAX', 'SHH'], ['$TAX', 'BSH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
