// Hanoi destination deck (Grand Tour plan). City deck under Vietnam. Not balanced yet.
// Day trips leave from Nội Bài (HAN), Hanoi station or the hotels in the Old Quarter for Hạ Long and Ninh Bình.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HanoiDeck',
  title: 'Hanoi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.41, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldQuarter: [
    ['OQS', 'Old Quarter\'s 36 streets', 0.5, 3],
    ['TRA', 'Train Street', 0.5, 4],
    ['BEE', 'Bia hơi corner', 0.5, 3, 'pm'],
    ['NIG', 'Weekend night market', 0.5, 3, 'pm'],
    ['DON', 'Đồng Xuân Market', 0.5, 4],
    ['BAC', 'Bạch Mã Temple', 0.5, 3],
    ['HMA', 'Heritage House at 87 Mã Mây', 0.5, 3],
    ['EGG', 'Egg coffee', 0.5, 3],
    ['PHO', 'Phở breakfast', 0.5, 3, 'am'],
    ['BUN', 'Bún chả lunch', 0.5, 3],
    ['STF', 'Street food tour', 0.5, 3, 'pm'],
  ],
  hoanKiemLake: [
    ['HKL', 'Hoàn Kiếm Lake at dawn', 0.5, 3, 'am'],
    ['NGO', 'Ngọc Sơn Temple and the Huc Bridge', 0.5, 3],
    ['WAT', 'Water puppet show', 0.5, 3, 'pm'],
    ['CAT', 'St Joseph\'s Cathedral', 0.5, 3],
    ['OPE', 'Hanoi Opera House', 0.5, 3, 'pm'],
    ['HOA', 'Hỏa Lò Prison', 0.5, 3],
    ['WWS', 'Weekend walking streets', 0.5, 4, 'pm'],
    ['WOM', 'Vietnamese Women\'s Museum', 0.5, 3],
  ],
  baInh: [
    ['MAU', 'Ho Chi Minh Mausoleum', 0.5, 3, 'am'],
    ['STI', 'Ho Chi Minh\'s stilt house', 0.5, 3],
    ['OPP', 'One Pillar Pagoda', 0.5, 3],
    ['TOL', 'Temple of Literature', 0.5, 3],
    ['ICT', 'Imperial Citadel of Thăng Long', 0.5, 3],
    ['MHI', 'Military History Museum', 0.5, 3],
    ['FIN', 'Fine Arts Museum', 0.5, 3],
  ],
  westLake: [
    ['WLA', 'West Lake by bike', 0.5, 3],
    ['TQU', 'Trấn Quốc Pagoda', 0.5, 3],
    ['QTH', 'Quán Thánh Temple', 0.5, 3],
    ['LOT', 'Lotus tea making', 0.5, 3],
    ['SUN', 'West Lake sunset drinks', 0.5, 3, 'pm'],
  ],
  furtherOut: [
    ['ETH', 'Museum of Ethnology', 0.5, 3],
    ['LON', 'Long Biên Bridge', 0.5, 3],
    ['BAN', 'Banana Island', 0.5, 2],
    ['CER', 'Ceramic Mosaic Mural', 0.5, 3],
    ['COO', 'Vietnamese cooking class', 0.5, 3],
    ['FLO', 'Quảng Bá flower market', 0.5, 3, 'am'],
    ['BAT', 'Bát Tràng pottery village', 0.5, 3],
  ],
  haLongBay: [
    ['HLB', 'Hạ Long Bay overnight cruise', 1, 4],
    ['LHB', 'Lan Hạ Bay kayaking', 1, 4],
    ['CBI', 'Cát Bà Island', 1, 4],
  ],
  ninhBinh: [
    ['NIN', 'Ninh Bình and Tràng An boats', 1, 4],
    ['TAM', 'Tam Cốc', 1, 4],
    ['MUA', 'Hang Múa viewpoint', 0.5, 4],
  ],
  perfumePagoda: [
    ['PFP', 'Perfume Pagoda', 1, 4],
  ],
  duongLam: [
    ['DUO', 'Đường Lâm ancient village', 1, 4],
  ],
  maiChau: [
    ['MCH', 'Mai Châu valley', 1, 4],
  ],
  sapa: [
    ['SAP', 'Sa Pa rice terraces', 1, 4],
  ],
  haGiang: [
    ['HAG', 'Hà Giang loop', 1, 4],
  ],
  noiBai: [
    ['HAN', 'Nội Bài Airport', 0.5, 4],
  ],
  transport: [
    ['$CYC', 'Cyclo', 0.5, 3],
    ['$GRB', 'Grab motorbike', 0.5, 3],
    ['$MET', 'Hanoi Metro', 0.5, 3],
    ['$SLP', 'Sleeper train to Sa Pa', 0.5, 3],
    ['$BUS', 'Limousine van to Hạ Long', 0.5, 3],
  ],
};

export const links = [
  // the Old Quarter and Hoàn Kiếm
  ['OQS', 'DON'], ['OQS', 'BAC'], ['BAC', 'HMA'], ['OQS', 'BEE'], ['BEE', 'NIG'], ['OQS', 'EGG'], ['PHO', 'OQS'],
  ['BUN', 'OQS'], ['STF', 'OQS'], ['TRA', 'OQS'], ['HKL', 'NGO'], ['HKL', 'OQS'], ['HKL', 'WAT'], ['CAT', 'HKL'],
  ['OPE', 'HKL'], ['HOA', 'CAT'], ['WWS', 'HKL'], ['WOM', 'HOA'],
  // Ba Đình and West Lake
  ['MAU', 'STI'], ['MAU', 'OPP'], ['OPP', 'MHI'], ['TOL', 'ICT'], ['ICT', 'MAU'], ['FIN', 'TOL'], ['TOL', 'HOA'],
  ['WLA', 'TQU'], ['TQU', 'QTH'], ['QTH', 'MAU'], ['LOT', 'WLA'], ['SUN', 'WLA'],
  // further out
  ['ETH', 'WLA'], ['LON', 'DON'], ['BAN', 'LON'], ['CER', 'LON'], ['COO', 'OQS'], ['FLO', 'WLA'], ['BAT', 'LON'],
  // day trips
  ['HAN', 'WLA'], ['HAN', 'HLB'], ['HAN', 'SAP'], ['HAN', 'DUO'], ['HLB', 'LHB'], ['LHB', 'CBI'], ['NIN', 'TAM'], ['TAM', 'MUA'], ['PFP', 'NIN'],
  ['DUO', 'MCH'], ['SAP', 'HAG'], ['HLB', 'NIN'],
  // transport
  ['$CYC', 'OQS'], ['$CYC', 'HKL'], ['$CYC', 'CAT'], ['$CYC', 'TOL'], ['$GRB', 'OQS'], ['$GRB', 'MAU'],
  ['$GRB', 'WLA'], ['$GRB', 'ETH'], ['$GRB', 'BAT'], ['$MET', 'CAT'], ['$MET', 'TOL'], ['$MET', 'MAU'],
  ['$SLP', 'TRA'], ['$SLP', 'SAP'], ['$BUS', 'OQS'], ['$BUS', 'HLB'], ['$BUS', 'NIN'], ['$BUS', 'SAP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
