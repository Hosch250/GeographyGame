// Hanoi destination deck (Grand Tour plan). City deck under Vietnam. Not balanced yet.
// Day trips leave from Nội Bài (HAN), Hanoi station or the hotels in the Old Quarter for Hạ Long and Ninh Bình.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HanoiDeck',
  title: 'Hanoi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 1.05, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['HMS', 'Hàng Mã paper street', 0.5, 2],
    ['CHA', 'Chả cá Lã Vọng', 0.5, 2],
    ['BMI', 'Bánh mì 25', 0.5, 2],
    ['PHU', 'Phùng Hưng murals', 0.5, 2],
    ['TAH', 'Tạ Hiện beer street', 0.5, 2],
  ],
  hoanKiemLake: [
    ['HKL', 'Hoàn Kiếm Lake at dawn', 0.5, 2, 'am'],
    ['NGO', 'Ngọc Sơn Temple and the Huc Bridge', 0.5, 2],
    ['WAT', 'Water puppet show', 0.5, 1, 'pm'],
    ['CAT', 'St Joseph\'s Cathedral', 0.5, 2],
    ['OPE', 'Hanoi Opera House', 0.5, 2, 'pm'],
    ['HOA', 'Hỏa Lò Prison', 0.5, 2],
    ['WWS', 'Weekend walking streets', 0.5, 1, 'pm'],
    ['WOM', 'Vietnamese Women\'s Museum', 0.5, 2],
    ['KEM', 'Tràng Tiền ice cream', 0.5, 2],
    ['NMH', 'National Museum of History', 0.5, 2],
    ['BKS', 'Hanoi Book Street', 0.5, 2],
  ],
  baInh: [
    ['MAU', 'Ho Chi Minh Mausoleum', 0.5, 2, 'am'],
    ['STI', 'Ho Chi Minh\'s stilt house', 0.5, 2],
    ['OPP', 'One Pillar Pagoda', 0.5, 2],
    ['TOL', 'Temple of Literature', 0.5, 2],
    ['ICT', 'Imperial Citadel of Thăng Long', 0.5, 2],
    ['MHI', 'Military History Museum', 0.5, 2],
    ['FIN', 'Fine Arts Museum', 0.5, 2],
    ['FLG', 'Hanoi Flag Tower', 0.5, 2],
    ['BOT', 'Botanical garden', 0.5, 2],
    ['HUU', 'Hữu Tiệp lake', 0.5, 2],
    ['LEN', 'Lenin Park', 0.5, 2],
    ['GHN', 'Hanoi railway station', 0.5, 2],
  ],
  westLake: [
    ['WLA', 'West Lake by bike', 0.5, 2],
    ['TQU', 'Trấn Quốc Pagoda', 0.5, 2],
    ['QTH', 'Quán Thánh Temple', 0.5, 2],
    ['LOT', 'Lotus tea making', 0.5, 2],
    ['SUN', 'West Lake sunset drinks', 0.5, 1, 'pm'],
    ['PTH', 'Phủ Tây Hồ temple', 0.5, 2],
    ['BTH', 'Bánh tôm Hồ Tây', 0.5, 2],
  ],
  furtherOut: [
    ['ETH', 'Museum of Ethnology', 0.5, 2],
    ['LON', 'Long Biên Bridge', 0.5, 2],
    ['BAN', 'Banana Island', 0.5, 2],
    ['CER', 'Ceramic Mosaic Mural', 0.5, 2],
    ['COO', 'Vietnamese cooking class', 0.5, 2],
    ['FLO', 'Quảng Bá flower market', 0.5, 2, 'am'],
    ['BAT', 'Bát Tràng pottery village', 0.5, 2],
    ['LOD', 'Lotte observation deck', 0.5, 2],
    ['HNM', 'Hanoi Museum', 0.5, 2],
    ['MDI', 'Mỹ Đình bus station', 0.5, 2],
  ],
  haLongBay: [
    ['HLB', 'Hạ Long Bay overnight cruise', 1, 2],
    ['LHB', 'Lan Hạ Bay kayaking', 1, 2],
    ['CBI', 'Cát Bà Island', 1, 1],
    ['BCH', 'Bãi Cháy harbour', 0.5, 2],
    ['CBT', 'Cát Bà town', 0.5, 1],
  ],
  ninhBinh: [
    ['NIN', 'Ninh Bình and Tràng An boats', 1, 2],
    ['TAM', 'Tam Cốc', 1, 1],
    ['MUA', 'Hang Múa viewpoint', 0.5, 1],
    ['HLC', 'Hoa Lư ancient capital', 0.5, 1],
  ],
  perfumePagoda: [
    ['PFP', 'Perfume Pagoda', 1, 1],
    ['YEN', 'Yến stream boat dock', 0.5, 1],
  ],
  duongLam: [
    ['DUO', 'Đường Lâm ancient village', 1, 1],
    ['MIA', 'Mía Pagoda', 0.5, 1],
  ],
  maiChau: [
    ['MCH', 'Mai Châu valley', 1, 1],
    ['LAC', 'Lác village homestay', 0.5, 1],
    ['MCM', 'Mai Châu market', 0.5, 1],
  ],
  sapa: [
    ['SAP', 'Sa Pa rice terraces', 1, 1],
    ['SPM', 'Sa Pa market', 0.5, 1],
  ],
  haGiang: [
    ['HAG', 'Hà Giang loop', 1, 1],
    ['DVQ', 'Đồng Văn old quarter', 0.5, 1],
  ],
  noiBai: [
    ['HAN', 'Nội Bài Airport', 0.5, 1],
  ],
  transport: [
    ['$MET', 'Metro line 2A', 0.5, 1],
    ['$BAT', 'Bus 47 to Bát Tràng', 0.5, 1],
    
    ['$AIR', 'Airport bus 86', 0.5, 1],
    ['$CYC', 'Cyclo', 0.5, 2],
    ['$BUS', 'City bus to Ba Đình', 0.5, 1],
    ['$BIK', 'Bike round West Lake', 0.5, 2],
    ['$HLB', 'Bus to Hạ Long', 0.5, 1],
    ['$HPT', 'Train and ferry to Cát Bà', 0.5, 1],
    ['$PFP', 'Car to the Perfume Pagoda', 0.5, 1],
    ['$DLB', 'Bus to Sơn Tây', 0.5, 1],
    ['$SLP', 'Sleeper train to Lào Cai', 0.5, 1],
    ['$SPB', 'Bus to Sa Pa', 0.5, 1],
    ['$HGB', 'Bus to Hà Giang', 0.5, 1],
    ['$NBT', 'Train to Ninh Bình', 0.5, 2],
    ['$MCB', 'Bus to Mai Châu', 0.5, 1],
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
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$MET', 'HOA'], ['$MET', 'ETH'],
  ['$MET', 'LOD'], ['$MET', 'HNM'], ['$BAT', 'LON'],
  ['$BAT', 'BAT'], ['$BAT', 'CER'], 
  ['$AIR', 'HAN'],
  ['$AIR', 'OPE'], ['$AIR', 'LON'],
  // retune: transport lines and new links
  ['$CYC', 'OQS'], ['$CYC', 'DON'], ['$CYC', 'BAC'], ['$CYC', 'HKL'], ['$CYC', 'NGO'], ['$CYC', 'CAT'], ['$CYC', 'OPE'],
  ['$BUS', 'HKL'], ['$BUS', 'MAU'], ['$BUS', 'TOL'], ['$BUS', 'ICT'], ['$BUS', 'TQU'], ['$BIK', 'WLA'], ['$BIK', 'TQU'],
  ['$BIK', 'PTH'], ['$BIK', 'LON'], ['$BIK', 'BAN'], ['$BIK', 'FLO'], ['$HLB', 'OQS'], ['$HLB', 'BCH'], ['$HLB', 'HLB'],
  ['$HLB', 'LHB'], ['$HPT', 'GHN'], ['$HPT', 'CBT'], ['$HPT', 'CBI'], ['$HPT', 'LHB'], 
  ['$PFP', 'CAT'], ['$PFP', 'YEN'], ['$PFP', 'PFP'], ['$DLB', 'MDI'], ['$DLB', 'MIA'],
  ['$DLB', 'DUO'], ['$SLP', 'GHN'], ['$SLP', 'SPM'], ['$SLP', 'SAP'],
  ['$SPB', 'MDI'], ['$SPB', 'SPM'], ['$SPB', 'SAP'], ['$HGB', 'MDI'], ['$HGB', 'DVQ'], ['$HGB', 'HAG'],
  // retune: transport lines and new links
  ['HLC', 'NIN'], ['HLC', 'TAM'], ['MCM', 'MCH'], ['$NBT', 'GHN'], ['$NBT', 'HLC'], ['$NBT', 'NIN'], ['$NBT', 'TAM'],
  ['$NBT', 'MUA'], ['$MCB', 'MDI'], ['$MCB', 'LAC'], ['$MCB', 'MCM'], ['$MCB', 'MCH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
