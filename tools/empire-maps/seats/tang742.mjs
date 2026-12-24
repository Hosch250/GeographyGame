// Tang China in 742: each prefecture at its seat, as lat,lon. Groups follow the ten circuits of the day.
export const groups = [
  ['Guannei', 'JZF FXZ FZH LGZ XIA FGZ'],
  ['Longyou and the Western Regions', 'QNZ LAN SHZ WWZ GNZ SUZ SHA XIZ ANX BTG'],
  ['Hedong and Hebei', 'TAI PUZ DAI YUN YOU YNG HNZ WEI CNZ'],
  ['Henan', 'HNF BNZ XUZ YNZ QIZ DNZ CAI'],
  ['Shannan and Huainan', 'XGZ JGL HZG YZH'],
  ['Jiangnan', 'SZJ HGZ YUE FUZ HOZ EZH TAN QZH'],
  ['Jiannan and Lingnan', 'YIZ ZZH YUZ SUI GZH GUI YGZ JIA'],
];

export const seats = `
  JZF 34.26,108.94 FXZ 34.52,107.39 FZH 36.59,109.49 LGZ 38.10,106.30 XIA 37.99,108.85 FGZ 40.70,107.40
  QNZ 34.58,105.72 LAN 36.06,103.83 SHZ 36.62,101.78 WWZ 37.93,102.64 GNZ 38.93,100.45 SUZ 39.74,98.49
  SHA 40.14,94.66 XIZ 42.85,89.53 ANX 41.72,82.96 BTG 44.08,89.18 TAI 37.87,112.55 PUZ 34.87,110.33
  DAI 39.06,112.96 YUN 40.08,113.30 YOU 39.90,116.40 YNG 41.57,120.45 HNZ 38.15,114.57 WEI 36.28,115.15
  CNZ 38.30,116.84 HNF 34.62,112.45 BNZ 34.80,114.31 XUZ 34.26,117.18 YNZ 35.60,116.99 QIZ 36.70,118.48
  DNZ 37.81,120.75 CAI 33.09,114.36 XGZ 32.01,112.12 JGL 30.35,112.19 HZG 33.07,107.03 YZH 32.39,119.41
  SZJ 31.30,120.62 HGZ 30.27,120.15 YUE 30.00,120.58 FUZ 26.07,119.30 HOZ 28.68,115.86 EZH 30.55,114.30
  TAN 28.23,112.94 QZH 29.29,108.17 YIZ 30.66,104.07 ZZH 31.10,105.09 YUZ 29.56,106.55 SUI 27.89,102.26
  GZH 23.13,113.26 GUI 25.27,110.29 YGZ 22.82,108.37 JIA 21.03,105.85
`;

export const labels = `$GCN 33.4,118.4 $YGR 30.1,116.8 $YLR 35.9,113.6 $SLK 39.6,96.6 $SCS 19.6,113.5`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `JZF e FXZ s TAI s CNZ s HNF s YUE s QZH s YIZ s`;
