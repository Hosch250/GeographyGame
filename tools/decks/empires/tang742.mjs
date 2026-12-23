// Tang China (742) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A starting
// deck under Asia; it gives the visas for Chang'an and Xuanzang's road west.
// The Tang counted over 300 prefectures in 742, far too many for one deck, so this deck groups them: each tile is a
// leading prefecture standing for its neighbours, inside the fifteen circuits. Borders are approximate and follow the
// usual maps of the Kaiyuan–Tianbao era; check against an atlas.
// Source: the 742 census in the Old Book of Tang (Jiu Tangshu), treatise on geography.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'TangChinaDeck', title: 'Tang China', year: 742, tileSet: 'TangChina', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.74), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 7 of 57 tiles have 2 copies' };

export const provinces = [
  // Guannei and the capital
  ['JZF', 'Jingzhao', 1, 'Chang\'an', 'Xi\'an, Shaanxi'],
  ['FXZ', 'Fengxiang', 1, 'Fengxiang', 'Baoji, Shaanxi'],
  ['FZH', 'Fuzhou (Guannei)', 1, 'Fuzhou', 'Yan\'an, Shaanxi'],
  ['LGZ', 'Lingzhou', 1, 'Lingzhou', 'Ningxia'],
  ['XIA', 'Xiazhou', 1, 'Shuofang', 'Ordos, Inner Mongolia'],
  ['FGZ', 'Fengzhou', 1, 'Jiuyuan', 'Hetao, Inner Mongolia'],
  // Longyou and Hexi
  ['QNZ', 'Qinzhou', 1, 'Tianshui', 'Tianshui, Gansu'],
  ['LAN', 'Lanzhou', 1, 'Jincheng', 'Lanzhou, Gansu'],
  ['SHZ', 'Shanzhou', 1, 'Xiping', 'Xining, Qinghai'],
  ['WWZ', 'Liangzhou', 1, 'Wuwei', 'Wuwei, Gansu'],
  ['GNZ', 'Ganzhou', 1, 'Zhangye', 'Zhangye, Gansu'],
  ['SUZ', 'Suzhou (Hexi)', 1, 'Jiuquan', 'Jiuquan, Gansu'],
  ['SHA', 'Shazhou', 1, 'Dunhuang', 'Dunhuang, Gansu'],
  ['XIZ', 'Xizhou', 1, 'Gaochang', 'Turpan, Xinjiang'],
  ['ANX', 'Anxi (Kucha)', 1, 'Kucha', 'Kucha, Xinjiang'],
  ['BTG', 'Beiting', 1, 'Beiting', 'Jimsar, Xinjiang'],
  // Hedong and Hebei
  ['TAI', 'Taiyuan', 1, 'Taiyuan', 'Taiyuan, Shanxi'],
  ['PUZ', 'Puzhou', 1, 'Hedong', 'Yongji, Shanxi'],
  ['DAI', 'Daizhou', 1, 'Yanmen', 'Daixian, Shanxi'],
  ['YUN', 'Yunzhou', 1, 'Yunzhong', 'Datong, Shanxi'],
  ['YOU', 'Youzhou', 1, 'Fanyang', 'Beijing'],
  ['YNG', 'Yingzhou', 1, 'Liucheng', 'Chaoyang, Liaoning'],
  ['HNZ', 'Hengzhou', 1, 'Zhending', 'Zhengding, Hebei'],
  ['WEI', 'Weizhou', 2, 'Weizhou', 'Daming, Hebei'],
  ['CNZ', 'Cangzhou', 1, 'Cangzhou', 'Cangzhou, Hebei'],
  // Henan and the east
  ['HNF', 'Henan', 2, 'Luoyang', 'Luoyang, Henan'],
  ['BNZ', 'Bianzhou', 2, 'Chenliu', 'Kaifeng, Henan'],
  ['XUZ', 'Xuzhou', 1, 'Pengcheng', 'Xuzhou, Jiangsu'],
  ['YNZ', 'Yanzhou', 1, 'Lu', 'Qufu, Shandong'],
  ['QIZ', 'Qingzhou', 1, 'Beihai', 'Qingzhou, Shandong'],
  ['DNZ', 'Dengzhou', 1, 'Donglai', 'Penglai, Shandong'],
  ['CAI', 'Caizhou', 1, 'Runan', 'Runan, Henan'],
  // Shannan, Huainan, Jiangnan
  ['XGZ', 'Xiangzhou', 1, 'Xiangyang', 'Xiangyang, Hubei'],
  ['JGL', 'Jiangling', 1, 'Jiangling', 'Jingzhou, Hubei'],
  ['HZG', 'Liangzhou (Hanzhong)', 1, 'Hanzhong', 'Hanzhong, Shaanxi'],
  ['YZH', 'Yangzhou', 1, 'Guangling', 'Yangzhou, Jiangsu'],
  ['SZJ', 'Suzhou (Jiangnan)', 1, 'Wu', 'Suzhou, Jiangsu'],
  ['HGZ', 'Hangzhou', 1, 'Yuhang', 'Hangzhou, Zhejiang'],
  ['YUE', 'Yuezhou', 1, 'Kuaiji', 'Shaoxing, Zhejiang'],
  ['FUZ', 'Fuzhou (Fujian)', 1, 'Changle', 'Fuzhou, Fujian'],
  ['HOZ', 'Hongzhou', 2, 'Yuzhang', 'Nanchang, Jiangxi'],
  ['EZH', 'Ezhou', 2, 'Jiangxia', 'Wuhan, Hubei'],
  ['TAN', 'Tanzhou', 1, 'Changsha', 'Changsha, Hunan'],
  ['QZH', 'Qianzhou', 1, 'Qianzhong', 'Pengshui, Chongqing'],
  // Jiannan and Lingnan
  ['YIZ', 'Yizhou', 1, 'Chengdu', 'Chengdu, Sichuan'],
  ['ZZH', 'Zizhou', 1, 'Zitong', 'Santai, Sichuan'],
  ['YUZ', 'Yuzhou', 1, 'Ba', 'Chongqing'],
  ['SUI', 'Suizhou (Jiannan)', 1, 'Yuexi', 'Xichang, Sichuan'],
  ['GZH', 'Guangzhou', 1, 'Nanhai', 'Guangzhou, Guangdong'],
  ['GUI', 'Guizhou (Lingnan)', 1, 'Shi\'an', 'Guilin, Guangxi'],
  ['YGZ', 'Yongzhou', 1, 'Langning', 'Nanning, Guangxi'],
  ['JIA', 'Jiaozhou (Annan)', 1, 'Songping', 'Hanoi, Vietnam'],
];

export const borders = pairs(`
  JZF-FXZ JZF-FZH JZF-PUZ JZF-HNF JZF-HZG JZF-XGZ FXZ-QNZ FXZ-FZH FXZ-HZG FZH-LGZ FZH-XIA FZH-TAI FZH-PUZ LGZ-XIA LGZ-WWZ
  LGZ-QNZ LGZ-FGZ XIA-FGZ XIA-YUN XIA-TAI QNZ-LAN QNZ-HZG LAN-SHZ LAN-WWZ SHZ-WWZ WWZ-GNZ GNZ-SUZ SUZ-SHA SHA-XIZ XIZ-ANX
  XIZ-BTG ANX-BTG
  TAI-PUZ TAI-DAI TAI-HNZ TAI-WEI DAI-YUN DAI-YOU DAI-HNZ YUN-FGZ YUN-YOU PUZ-HNF PUZ-WEI YOU-YNG YOU-HNZ YOU-CNZ HNZ-WEI
  HNZ-CNZ WEI-CNZ WEI-HNF WEI-BNZ WEI-YNZ CNZ-QIZ CNZ-YNZ HNF-BNZ HNF-CAI HNF-XGZ BNZ-XUZ BNZ-YNZ BNZ-CAI XUZ-YNZ XUZ-YZH
  XUZ-CAI YNZ-QIZ QIZ-DNZ CAI-XGZ CAI-YZH CAI-EZH
  XGZ-JGL XGZ-HZG XGZ-EZH JGL-EZH JGL-TAN JGL-YUZ JGL-QZH HZG-YIZ HZG-ZZH YZH-SZJ YZH-EZH YZH-HOZ SZJ-HGZ HGZ-YUE HGZ-HOZ
  YUE-FUZ FUZ-HOZ HOZ-EZH HOZ-TAN HOZ-GZH EZH-TAN TAN-QZH TAN-GUI QZH-YUZ QZH-GUI YIZ-ZZH YIZ-YUZ YIZ-SUI ZZH-YUZ YUZ-SUI
  GZH-GUI GZH-YGZ GZH-FUZ GUI-YGZ YGZ-JIA SHZ-YIZ
`);

export const links = [
  ['$GCN', 'The Grand Canal', 2, ['HNF', 'BNZ', 'XUZ', 'YZH', 'SZJ', 'HGZ', 'WEI', 'YOU']],
  ['$YGR', 'The Yangzi', 1, ['YIZ', 'YUZ', 'JGL', 'EZH', 'HOZ', 'YZH']],
  ['$YLR', 'The Yellow River', 1, ['LAN', 'LGZ', 'FGZ', 'PUZ', 'HNF', 'BNZ']],
  ['$SLK', 'The Silk Road', 2, ['JZF', 'QNZ', 'WWZ', 'GNZ', 'SUZ', 'SHA', 'XIZ', 'ANX']],
  ['$SCS', 'The South China Sea', 1, ['GZH', 'JIA', 'FUZ', 'YUE']],
];
