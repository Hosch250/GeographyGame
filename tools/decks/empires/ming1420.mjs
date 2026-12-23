// Ming China (1420) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A starting
// deck under Asia; it gives the visas for Beijing in 1420 and Zheng He's voyages.
// The Yongle emperor's China, the year the court moved to Beijing: the two metropolitan areas and thirteen provinces,
// each split into its leading prefectures (fu). Prefecture borders are approximate; check against an atlas.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'MingChinaDeck', title: 'Ming China', year: 1420, tileSet: 'MingChina', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 6 of 59 tiles have 2 copies' };

export const provinces = [
  // North Zhili
  ['SHT', 'Shuntian', 1, 'Beijing', 'Beijing'],
  ['BDF', 'Baoding', 1, 'Baoding', 'Baoding, Hebei'],
  ['ZDF', 'Zhending', 1, 'Zhending', 'Zhengding, Hebei'],
  ['HJF', 'Hejian', 1, 'Hejian', 'Hejian and Tianjin'],
  ['YPF', 'Yongping', 1, 'Yongping', 'Lulong, Hebei'],
  ['DMF', 'Daming', 1, 'Daming', 'Daming, Hebei'],
  // South Zhili
  ['YTF', 'Yingtian', 2, 'Nanjing', 'Nanjing, Jiangsu'],
  ['SZF', 'Suzhou', 1, 'Suzhou', 'Suzhou, Jiangsu'],
  ['YZF', 'Yangzhou', 1, 'Yangzhou', 'Yangzhou, Jiangsu'],
  ['HAF', 'Huai\'an', 1, 'Huai\'an', 'Huai\'an, Jiangsu'],
  ['FYF', 'Fengyang', 1, 'Fengyang', 'Fengyang, Anhui'],
  ['ANQ', 'Anqing', 1, 'Anqing', 'Anqing, Anhui'],
  ['HZF', 'Huizhou', 1, 'Huizhou', 'Shexian, Anhui'],
  // Shandong, Shanxi, Henan, Shaanxi
  ['JNF', 'Jinan', 1, 'Jinan', 'Jinan, Shandong'],
  ['YNF', 'Yanzhou', 1, 'Yanzhou', 'Yanzhou, Shandong'],
  ['DZF', 'Dengzhou', 1, 'Dengzhou', 'Penglai, Shandong'],
  ['TYF', 'Taiyuan', 1, 'Taiyuan', 'Taiyuan, Shanxi'],
  ['DTF', 'Datong', 1, 'Datong', 'Datong, Shanxi'],
  ['PNY', 'Pingyang', 1, 'Pingyang', 'Linfen, Shanxi'],
  ['KFF', 'Kaifeng', 1, 'Kaifeng', 'Kaifeng, Henan'],
  ['HNF', 'Henan', 1, 'Luoyang', 'Luoyang, Henan'],
  ['NYF', 'Nanyang', 1, 'Nanyang', 'Nanyang, Henan'],
  ['XAF', 'Xi\'an', 1, 'Xi\'an', 'Xi\'an, Shaanxi'],
  ['YAF', 'Yan\'an', 1, 'Yan\'an', 'Yan\'an, Shaanxi'],
  ['HZH', 'Hanzhong', 1, 'Hanzhong', 'Hanzhong, Shaanxi'],
  ['PLF', 'Pingliang', 1, 'Pingliang', 'Pingliang, Gansu'],
  ['LZW', 'Lanzhou', 1, 'Lanzhou', 'Lanzhou, Gansu'],
  ['GZW', 'Ganzhou garrison', 1, 'Zhangye', 'the Hexi corridor, Gansu'],
  // The south
  ['WCF', 'Wuchang', 2, 'Wuchang', 'Wuhan, Hubei'],
  ['XYF', 'Xiangyang', 1, 'Xiangyang', 'Xiangyang, Hubei'],
  ['JZF', 'Jingzhou', 1, 'Jingzhou', 'Jingzhou, Hubei'],
  ['CSF', 'Changsha', 1, 'Changsha', 'Changsha, Hunan'],
  ['HYF', 'Hengzhou', 1, 'Hengzhou', 'Hengyang, Hunan'],
  ['NCF', 'Nanchang', 1, 'Nanchang', 'Nanchang, Jiangxi'],
  ['GNF', 'Ganzhou', 1, 'Ganzhou', 'Ganzhou, Jiangxi'],
  ['RZF', 'Raozhou', 1, 'Raozhou', 'Poyang and Jingdezhen, Jiangxi'],
  ['HGF', 'Hangzhou', 2, 'Hangzhou', 'Hangzhou, Zhejiang'],
  ['NBF', 'Ningbo', 1, 'Ningbo', 'Ningbo, Zhejiang'],
  ['WZF', 'Wenzhou', 1, 'Wenzhou', 'Wenzhou, Zhejiang'],
  ['FZF', 'Fuzhou', 1, 'Fuzhou', 'Fuzhou, Fujian'],
  ['QZF', 'Quanzhou', 1, 'Quanzhou', 'Quanzhou, Fujian'],
  ['GZF', 'Guangzhou', 1, 'Guangzhou', 'Guangzhou, Guangdong'],
  ['CZF', 'Chaozhou', 1, 'Chaozhou', 'Chaozhou, Guangdong'],
  ['QZH', 'Qiongzhou', 1, 'Qiongzhou', 'Hainan'],
  ['GLF', 'Guilin', 1, 'Guilin', 'Guilin, Guangxi'],
  ['NNF', 'Nanning', 1, 'Nanning', 'Nanning, Guangxi'],
  ['CDF', 'Chengdu', 1, 'Chengdu', 'Chengdu, Sichuan'],
  ['CQF', 'Chongqing', 1, 'Chongqing', 'Chongqing'],
  ['BNF', 'Baoning', 1, 'Baoning', 'Langzhong, Sichuan'],
  ['YNN', 'Yunnan', 1, 'Kunming', 'Kunming, Yunnan'],
  ['DLF', 'Dali', 1, 'Dali', 'Dali, Yunnan'],
  ['GYF', 'Guizhou', 1, 'Guiyang', 'Guizhou, made a province in 1413'],
  ['JZH', 'Jiaozhi', 1, 'Dongguan', 'northern Vietnam, occupied 1407–27'],
  ['LDS', 'Liaodong', 1, 'Liaoyang', 'Liaoning'],
];

export const borders = pairs(`
  SHT-BDF SHT-HJF SHT-YPF SHT-DTF BDF-ZDF BDF-HJF ZDF-HJF ZDF-DMF ZDF-TYF HJF-DMF HJF-JNF YPF-LDS DMF-JNF DMF-YNF DMF-KFF
  DMF-PNY ZDF-PNY
  YTF-SZF YTF-YZF YTF-FYF YTF-ANQ YTF-HZF YTF-HGF SZF-HGF SZF-YZF YZF-HAF YZF-FYF HAF-FYF HAF-YNF FYF-KFF FYF-ANQ ANQ-HZF
  ANQ-WCF ANQ-NCF HZF-HGF HZF-RZF JNF-YNF JNF-DZF YNF-KFF TYF-DTF TYF-PNY TYF-YAF PNY-KFF PNY-HNF PNY-XAF KFF-HNF KFF-NYF
  HNF-NYF HNF-XAF NYF-XYF NYF-WCF XAF-YAF XAF-HZH XAF-PLF YAF-PLF HZH-PLF HZH-BNF HZH-XYF PLF-LZW LZW-GZW DTF-YAF
  WCF-XYF WCF-JZF WCF-NCF WCF-CSF XYF-JZF JZF-CSF JZF-CQF CSF-HYF CSF-NCF HYF-GNF HYF-GLF HYF-GZF NCF-RZF NCF-GNF RZF-HGF
  GNF-GZF GNF-FZF GNF-CZF HGF-NBF HGF-WZF NBF-WZF WZF-FZF FZF-QZF QZF-CZF CZF-GZF GZF-GLF GZF-NNF GLF-NNF GLF-GYF NNF-YNN
  NNF-JZH CDF-CQF CDF-BNF CDF-YNN CDF-DLF CQF-BNF CQF-GYF YNN-DLF YNN-GYF YNN-JZH BNF-LZW HYF-GYF
`);

export const links = [
  ['$GCN', 'The Grand Canal', 2, ['SHT', 'HJF', 'YNF', 'HAF', 'YZF', 'SZF', 'HGF']],
  ['$YGR', 'The Yangzi', 2, ['CDF', 'CQF', 'JZF', 'WCF', 'ANQ', 'YTF', 'YZF']],
  ['$ECS', 'The East China Sea', 1, ['SZF', 'NBF', 'WZF', 'FZF', 'QZF', 'DZF']],
  ['$SCS', 'The South China Sea', 1, ['QZF', 'CZF', 'GZF', 'QZH', 'JZH']],
  ['$WAL', 'The Great Wall', 2, ['LDS', 'YPF', 'SHT', 'DTF', 'YAF', 'PLF', 'LZW', 'GZW']],
];
