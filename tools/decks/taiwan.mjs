// Taiwan destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Taoyuan (TPE) is the hub; the High Speed Rail runs the west coast, TRA trains loop the east, and ferries reach the islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TaiwanDeck',
  title: 'Taiwan',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  taipei: [
    ['TPE', 'Taoyuan Airport', 0.5, 2],
    ['TAI', 'Taipei 101', 0.5, 2],
    ['ELE', 'Elephant Mountain', 0.5, 1, 'pm'],
    ['NPM', 'National Palace Museum', 0.5, 2],
    ['CKS', 'Chiang Kai-shek Memorial Hall', 0.5, 2],
    ['LON', 'Longshan Temple', 0.5, 2],
    ['DIH', 'Dihua Street', 0.5, 2],
    ['XIM', 'Ximending', 0.5, 1, 'pm'],
    ['SHI', 'Shilin Night Market', 0.5, 1, 'pm'],
    ['RAO', 'Raohe Night Market', 0.5, 1, 'pm'],
    ['DIN', 'Din Tai Fung', 0.5, 2],
    ['BEI', 'Beitou hot springs', 0.5, 2],
    ['MAO', 'Maokong Gondola tea', 0.5, 2],
    ['HUA', 'Huashan 1914', 0.5, 2],
    ['YAN', 'Yangmingshan', 1, 2],
    ['BOB', 'Bubble tea', 0.5, 2],
    ['TAM', 'Tamsui', 0.5, 1, 'pm'],
  ],
  north: [
    ['JIU', 'Jiufen', 1, 1],
    ['SHF', 'Shifen sky lanterns', 0.5, 1],
    ['SHW', 'Shifen Waterfall', 0.5, 1],
    ['HOU', 'Houtong Cat Village', 0.5, 1],
    ['YEH', 'Yehliu Geopark', 1, 1],
    ['KEE', 'Keelung night market', 0.5, 1, 'pm'],
    ['WUL', 'Wulai', 1, 1],
    ['PIN', 'Pingxi Lantern Festival', 1, 1],
    ['YIL', 'Yilan', 1, 2],
    ['TAO', 'Toucheng and Turtle Island', 1, 1],
    ['HSI', 'Hsinchu', 1, 2],
  ],
  central: [
    ['TXG', 'Taichung', 1, 2],
    ['RAI', 'Rainbow Village', 0.5, 1],
    ['GAO', 'Gaomei Wetlands', 0.5, 1, 'pm'],
    ['FEN', 'Fengjia Night Market', 0.5, 1, 'pm'],
    ['SUN', 'Sun Moon Lake', 1, 1],
    ['CIE', 'Ci\'en Pagoda', 0.5, 1],
    ['ALI', 'Alishan', 1, 2],
    ['ALS', 'Alishan sunrise', 0.5, 1, 'am'],
    ['TEA', 'High mountain tea farm', 0.5, 1],
    ['HEH', 'Hehuanshan', 1, 2],
    ['CNG', 'Cingjing Farm', 1, 1],
    ['YUS', 'Yushan', 1, 1],
    ['LUK', 'Lukang', 1, 2],
  ],
  south: [
    ['TNN', 'Tainan', 1, 2],
    ['ANP', 'Anping Fort', 0.5, 1],
    ['CHI', 'Chihkan Tower', 0.5, 1],
    ['TSC', 'Tainan snack crawl', 0.5, 1],
    ['KHH', 'Kaohsiung', 1, 2],
    ['PIE', 'Pier-2 Art Center', 0.5, 1],
    ['LOT', 'Lotus Pond', 0.5, 1],
    ['FGS', 'Fo Guang Shan', 1, 1],
    ['KEN', 'Kenting', 1, 2],
    ['ELU', 'Eluanbi Lighthouse', 0.5, 1],
    ['LIU', 'Xiaoliuqiu turtles', 1, 2],
  ],
  eastAndIslands: [
    ['HUN', 'Hualien', 1, 2],
    ['TAR', 'Taroko Gorge', 1, 2],
    ['QIN', 'Qingshui Cliffs', 0.5, 2],
    ['QIX', 'Qixingtan', 0.5, 1],
    ['TTT', 'Taitung', 1, 2],
    ['BAL', 'Hot air balloon festival', 1, 2],
    ['CHS', 'Chishang rice paddies', 1, 2],
    ['SAN', 'Sanxiantai', 0.5, 1],
    ['GRE', 'Green Island', 1, 2],
    ['ORC', 'Orchid Island', 1, 2],
    ['PEN', 'Penghu', 1, 2],
    ['KIN', 'Kinmen', 1, 2],
  ],
  transport: [
    ['$HSR', 'High-speed rail', 0.5, 1],
    ['$TRA', 'TRA train', 1, 1],
    ['$MRT', 'MRT', 0.5, 1],
    ['$YOU', 'YouBike', 0.5, 1],
    ['$FER', 'Island ferry', 0.5, 1],
  ],
};

export const links = [
  // Taipei
  ['TPE', 'NPM'], ['NPM', 'SHI'], ['SHI', 'BEI'], ['BEI', 'TAM'], ['BEI', 'YAN'], ['TAI', 'ELE'], ['TAI', 'RAO'],
  ['CKS', 'LON'], ['LON', 'XIM'], ['CKS', 'HUA'], ['HUA', 'TAI'], ['DIH', 'XIM'], ['DIN', 'TAI'], ['BOB', 'XIM'],
  ['MAO', 'ELE'], ['DIH', 'NPM'], ['CKS', 'DIH'],
  // the north
  ['YAN', 'YEH'], ['YEH', 'KEE'], ['KEE', 'JIU'], ['JIU', 'HOU'], ['HOU', 'SHF'], ['SHF', 'SHW'], ['SHF', 'PIN'],
  ['JIU', 'YIL'], ['YIL', 'TAO'], ['MAO', 'WUL'], ['TPE', 'HSI'],
  // the centre
  ['HSI', 'TXG'], ['TXG', 'RAI'], ['TXG', 'GAO'], ['TXG', 'FEN'], ['TXG', 'LUK'], ['TXG', 'SUN'], ['SUN', 'CIE'],
  ['SUN', 'HEH'], ['HEH', 'CNG'], ['SUN', 'ALI'], ['ALI', 'ALS'], ['ALI', 'TEA'], ['ALI', 'YUS'],
  // the south
  ['ALI', 'TNN'], ['TNN', 'ANP'], ['TNN', 'CHI'], ['TNN', 'TSC'], ['TNN', 'KHH'], ['KHH', 'PIE'], ['KHH', 'LOT'],
  ['KHH', 'FGS'], ['KHH', 'KEN'], ['KEN', 'ELU'], ['KHH', 'LIU'],
  // the east and the islands
  ['YIL', 'HUN'], ['HUN', 'TAR'], ['TAR', 'QIN'], ['HUN', 'QIX'], ['HUN', 'CHS'], ['CHS', 'TTT'], ['TTT', 'SAN'],
  ['TTT', 'BAL'], ['HEH', 'TAR'], ['KEN', 'TTT'],
  // transport
  ['$HSR', 'TPE'], ['$HSR', 'HSI'], ['$HSR', 'TXG'], ['$HSR', 'TNN'], ['$HSR', 'KHH'], ['$TRA', 'TPE'],
  ['$TRA', 'KEE'], ['$TRA', 'YIL'], ['$TRA', 'HUN'], ['$TRA', 'TTT'], ['$TRA', 'KHH'], ['$TRA', 'LUK'],
  ['$MRT', 'TAI'], ['$MRT', 'NPM'], ['$MRT', 'BEI'], ['$MRT', 'TAM'], ['$MRT', 'CKS'], ['$MRT', 'KHH'],
  ['$YOU', 'TAI'], ['$YOU', 'CKS'], ['$YOU', 'TXG'], ['$YOU', 'TNN'], ['$FER', 'LIU'], ['$FER', 'GRE'],
  ['$FER', 'ORC'], ['$FER', 'PEN'], ['$FER', 'KIN'], ['$FER', 'KEE'], ['$FER', 'TTT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
