// Hanoi destination deck (Grand Tour plan). City deck under Vietnam. Not balanced yet.
// Day trips leave from Nội Bài (HAN), Hanoi station or the hotels in the Old Quarter for Hạ Long and Ninh Bình.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HanoiDeck',
  title: 'Hanoi',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  oldQuarter: [
    ['OQS', 'Old Quarter\'s 36 streets', 0.5, 2],
    ['TRA', 'Train Street', 0.5, 2],
    ['BEE', 'Bia hơi corner', 0.5, 2, 'pm'],
    ['NIG', 'Weekend night market', 0.5, 2, 'pm'],
    ['DON', 'Đồng Xuân Market', 0.5, 2],
    ['BAC', 'Bạch Mã Temple', 0.5, 2],
    ['HMA', 'Heritage House at 87 Mã Mây', 0.5, 2],
    ['EGG', 'Egg coffee', 0.5, 2],
    ['PHO', 'Phở breakfast', 0.5, 2, 'am'],
    ['BUN', 'Bún chả lunch', 0.5, 2],
    ['STF', 'Street food tour', 0.5, 2, 'pm'],
  ],
  hoanKiemLake: [
    ['HKL', 'Hoàn Kiếm Lake at dawn', 0.5, 2, 'am'],
    ['NGO', 'Ngọc Sơn Temple and the Huc Bridge', 0.5, 2],
    ['WAT', 'Water puppet show', 0.5, 2, 'pm'],
    ['CAT', 'St Joseph\'s Cathedral', 0.5, 2],
    ['OPE', 'Hanoi Opera House', 0.5, 2, 'pm'],
    ['HOA', 'Hỏa Lò Prison', 0.5, 2],
    ['WWS', 'Weekend walking streets', 0.5, 2, 'pm'],
    ['WOM', 'Vietnamese Women\'s Museum', 0.5, 2],
  ],
  baInh: [
    ['MAU', 'Ho Chi Minh Mausoleum', 0.5, 2, 'am'],
    ['STI', 'Ho Chi Minh\'s stilt house', 0.5, 2],
    ['OPP', 'One Pillar Pagoda', 0.5, 2],
    ['TOL', 'Temple of Literature', 0.5, 2],
    ['ICT', 'Imperial Citadel of Thăng Long', 0.5, 2],
    ['MHI', 'Military History Museum', 0.5, 2],
    ['FIN', 'Fine Arts Museum', 0.5, 2],
  ],
  westLake: [
    ['WLA', 'West Lake by bike', 0.5, 2],
    ['TQU', 'Trấn Quốc Pagoda', 0.5, 2],
    ['QTH', 'Quán Thánh Temple', 0.5, 2],
    ['LOT', 'Lotus tea making', 0.5, 2],
    ['SUN', 'West Lake sunset drinks', 0.5, 2, 'pm'],
  ],
  furtherOut: [
    ['ETH', 'Museum of Ethnology', 0.5, 2],
    ['LON', 'Long Biên Bridge', 0.5, 2],
    ['BAN', 'Banana Island', 0.5, 2],
    ['CER', 'Ceramic Mosaic Mural', 0.5, 2],
    ['COO', 'Vietnamese cooking class', 0.5, 2],
    ['FLO', 'Quảng Bá flower market', 0.5, 2, 'am'],
    ['BAT', 'Bát Tràng pottery village', 0.5, 2],
  ],
  dayTrips: [
    ['HLB', 'Hạ Long Bay overnight cruise', 1, 2],
    ['LHB', 'Lan Hạ Bay kayaking', 1, 2],
    ['NIN', 'Ninh Bình and Tràng An boats', 1, 2],
    ['TAM', 'Tam Cốc', 1, 2],
    ['MUA', 'Hang Múa viewpoint', 0.5, 2],
    ['PFP', 'Perfume Pagoda', 1, 2],
    ['DUO', 'Đường Lâm ancient village', 1, 2],
    ['MCH', 'Mai Châu valley', 1, 2],
    ['SAP', 'Sa Pa rice terraces', 1, 2],
    ['CBI', 'Cát Bà Island', 1, 2],
    ['HAG', 'Hà Giang loop', 1, 2],
    ['HAN', 'Nội Bài Airport', 0.5, 2],
  ],
  transport: [
    ['$CYC', 'Cyclo', 0.5, 2],
    ['$GRB', 'Grab motorbike', 0.5, 2],
    ['$MET', 'Hanoi Metro', 0.5, 2],
    ['$SLP', 'Sleeper train to Sa Pa', 0.5, 2],
    ['$BUS', 'Limousine van to Hạ Long', 0.5, 2],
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
  ['HAN', 'WLA'], ['HAN', 'dayTrips'], ['HLB', 'LHB'], ['LHB', 'CBI'], ['NIN', 'TAM'], ['TAM', 'MUA'], ['PFP', 'NIN'],
  ['DUO', 'MCH'], ['SAP', 'HAG'], ['HLB', 'NIN'],
  // transport
  ['$CYC', 'OQS'], ['$CYC', 'HKL'], ['$CYC', 'CAT'], ['$CYC', 'TOL'], ['$GRB', 'OQS'], ['$GRB', 'MAU'],
  ['$GRB', 'WLA'], ['$GRB', 'ETH'], ['$GRB', 'BAT'], ['$MET', 'CAT'], ['$MET', 'TOL'], ['$MET', 'MAU'],
  ['$SLP', 'TRA'], ['$SLP', 'SAP'], ['$BUS', 'OQS'], ['$BUS', 'HLB'], ['$BUS', 'NIN'], ['$BUS', 'SAP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
