// The Mongol Empire (1279) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// starting deck under Asia and Europe; it gives the visas for Karakorum, Khanbaliq, Samarkand and Marco Polo's road.
// The four khanates the year the Yuan took the last of the Song: the Yuan, the Chagatai Khanate, the Ilkhanate and the
// Golden Horde, with Mongolia between them. By 1279 the khanates were rivals more than one empire. Their borders ran
// through steppe and desert and moved often; the regions here are traditional ones, not Mongol units, and the deck is
// thinner on documented divisions than the others.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'MongolEmpireDeck', title: 'The Mongol Empire', year: 1279, tileSet: 'MongolEmpire', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.74), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 9 of 54 tiles have 2 copies' };

export const provinces = [
  // Mongolia and the Yuan
  ['KRK', 'Orkhon valley', 2, 'Karakorum', 'central Mongolia'],
  ['KNT', 'Khentii', 1, 'Avarga', 'eastern Mongolia, Chinggis Khan\'s homeland'],
  ['ALT', 'Altai', 1, '', 'western Mongolia', 'Mountains on the western edge of the Mongol homeland.'],
  ['TVA', 'Upper Yenisei', 1, '', 'Tuva, Russia', 'Forest and steppe at the head of the Yenisei, whose forest peoples submitted in 1207.'],
  ['BKL', 'Lake Baikal', 1, '', 'Buryatia, Russia', 'Forest peoples round the lake, brought under Mongol rule by Jochi in 1207.'],
  ['ZHL', 'Zhongshu (the capital province)', 1, 'Khanbaliq', 'Beijing, Hebei, Shanxi and Shandong'],
  ['SHD', 'Shangdu', 1, 'Xanadu', 'Inner Mongolia'],
  ['LYG', 'Liaoyang', 1, 'Liaoyang', 'Manchuria'],
  ['HNN', 'Henan Jiangbei', 1, 'Bianliang', 'Henan, Anhui and Hubei'],
  ['SXI', 'Shaanxi', 1, 'Fengyuan', 'Shaanxi'],
  ['GNS', 'Gansu', 2, 'Ganzhou', 'Gansu and Ningxia'],
  ['SCN', 'Sichuan', 1, 'Chengdu', 'Sichuan'],
  ['YUN', 'Yunnan', 1, 'Zhongqing', 'Yunnan'],
  ['JZH', 'Jiangzhe', 1, 'Hangzhou', 'Jiangsu, Zhejiang and Fujian'],
  ['JXI', 'Jiangxi', 1, 'Longxing', 'Jiangxi and Guangdong'],
  ['HGG', 'Huguang', 1, 'Wuchang', 'Hunan, Hubei and Guangxi'],
  ['TBT', 'Tibet', 1, 'Sakya', 'Tibet, ruled through the Sakya lamas'],
  ['GRY', 'Goryeo', 1, 'Gaegyeong', 'Korea, a vassal kingdom'],
  // The Chagatai Khanate
  ['UYG', 'Uighuristan', 1, 'Qocho', 'Turpan, Xinjiang'],
  ['KSH', 'Kashgaria', 1, 'Kashgar', 'western Xinjiang'],
  ['ALM', 'Almaliq', 2, 'Almaliq', 'the Ili valley, Xinjiang and Kazakhstan'],
  ['ZTS', 'Zhetysu', 1, 'Balasagun', 'Kyrgyzstan and south-eastern Kazakhstan'],
  ['MWN', 'Mawarannahr', 2, 'Samarkand and Bukhara', 'Uzbekistan and Tajikistan'],
  ['FRG', 'Ferghana', 1, 'Andijan', 'the Ferghana valley'],
  ['BLK', 'Balkh', 1, 'Balkh', 'northern Afghanistan'],
  // The Ilkhanate
  ['KHR', 'Khurasan', 2, 'Nishapur and Herat', 'north-eastern Iran and western Afghanistan'],
  ['AZB', 'Azerbaijan', 2, 'Tabriz and Maragheh', 'north-western Iran'],
  ['IRJ', 'Iraq-i Ajam', 1, 'Isfahan', 'central Iran'],
  ['IRA', 'Iraq-i Arab', 1, 'Baghdad', 'Iraq'],
  ['FRS', 'Fars', 1, 'Shiraz', 'Fars, Iran'],
  ['KRN', 'Kerman', 1, 'Kerman', 'Kerman, Iran'],
  ['DYB', 'Diyar Bakr', 1, 'Mardin', 'south-eastern Turkey and northern Syria'],
  ['RUM', 'Rum', 1, 'Konya', 'central Turkey, the Seljuks of Rum as vassals'],
  ['GRG', 'Georgia', 1, 'Tiflis', 'Georgia, a vassal kingdom'],
  ['ARN', 'Greater Armenia', 1, 'Ani', 'Armenia and eastern Turkey'],
  ['MZN', 'Mazandaran', 1, 'Amol', 'northern Iran'],
  // The Golden Horde
  ['SRY', 'Lower Volga', 2, 'Sarai', 'Astrakhan and Volgograd, Russia'],
  ['BLG', 'Volga Bulgaria', 1, 'Bolghar', 'Tatarstan, Russia'],
  ['CRM', 'Crimea', 1, 'Solkhat', 'Crimea'],
  ['DSK', 'Pontic steppe', 1, '', 'southern Ukraine', 'Grazing lands of the Golden Horde, the Mongols of the west.'],
  ['KHZ', 'Khwarazm', 1, 'Urgench', 'Khorezm, Uzbekistan'],
  ['WHH', 'White Horde', 1, 'Sighnaq', 'Kazakhstan'],
  ['SBR', 'Siberian steppe', 1, '', 'south-western Siberia', 'Steppe and forest under the Golden Horde.'],
  ['VLD', 'Vladimir', 1, 'Vladimir', 'central Russia, a tributary principality'],
  ['NVG', 'Novgorod', 1, 'Novgorod', 'north-western Russia, a tributary republic'],
  ['KYV', 'Kiev', 1, 'Kiev', 'central Ukraine, a tributary principality'],
  ['RYZ', 'Ryazan', 1, 'Ryazan', 'Ryazan, Russia'],
  ['DRB', 'Derbent and the Caucasus', 1, 'Derbent', 'Dagestan, Russia'],
];

export const borders = pairs(`
  KRK-KNT KRK-ALT KRK-TVA KRK-BKL KRK-SHD KRK-GNS KNT-BKL KNT-SHD KNT-LYG ALT-TVA ALT-UYG ALT-ALM ALT-GNS TVA-BKL TVA-SBR
  ALT-SBR SHD-ZHL SHD-LYG SHD-SXI LYG-ZHL LYG-GRY ZHL-HNN ZHL-SXI HNN-SXI HNN-JZH HNN-HGG HNN-SCN SXI-GNS SXI-SCN GNS-UYG
  GNS-TBT GNS-SCN SCN-YUN SCN-TBT SCN-HGG YUN-TBT YUN-HGG HGG-JXI HGG-JZH JZH-JXI
  UYG-KSH UYG-ALM KSH-ALM KSH-FRG KSH-TBT ALM-ZTS ALM-WHH ZTS-FRG ZTS-MWN ZTS-WHH FRG-MWN MWN-BLK MWN-KHZ MWN-KHR BLK-KHR
  KHR-KHZ KHR-MZN KHR-IRJ KHR-KRN MZN-AZB MZN-IRJ AZB-IRJ AZB-IRA AZB-ARN AZB-GRG AZB-DRB IRJ-IRA IRJ-FRS FRS-KRN IRA-DYB
  DYB-ARN DYB-RUM ARN-RUM ARN-GRG GRG-DRB
  SRY-BLG SRY-DSK SRY-WHH SRY-DRB SRY-KHZ SRY-RYZ BLG-VLD BLG-RYZ BLG-SBR DSK-CRM DSK-KYV DSK-RYZ WHH-KHZ WHH-SBR VLD-NVG
  VLD-RYZ KYV-RYZ KYV-VLD
`);

export const links = [
  ['$YAM', 'The Yam relay road', 2, ['ZHL', 'SHD', 'KRK', 'ALM', 'MWN', 'KHR', 'AZB', 'SRY']],
  ['$SLK', 'The Silk Road', 2, ['GNS', 'UYG', 'KSH', 'FRG', 'MWN', 'KHR']],
  ['$CAS', 'Caspian Sea', 1, ['SRY', 'KHZ', 'MZN', 'AZB', 'DRB']],
  ['$BLS', 'Black Sea', 1, ['CRM', 'DSK', 'RUM', 'GRG']],
  ['$VLG', 'The Volga', 1, ['NVG', 'VLD', 'BLG', 'SRY']],
  ['$GCN', 'The Grand Canal', 1, ['ZHL', 'HNN', 'JZH']],
];
