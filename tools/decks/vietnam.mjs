// Vietnam destination deck: a long north–south chain. The Reunification Express is a full-day transport down the
// coast, and flights join Hanoi, Da Nang and Saigon. Overnight cruises (Ha Long, Lan Ha) are cut to one day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VietnamDeck',
  title: 'Vietnam',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.82, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  hanoiAirport: [['HAN', 'Noi Bai Airport', 0.5, 1]],
  hanoiOldQuarter: [
    ['OQT', 'Old Quarter street food', 0.5, 2, 'pm'],
    ['HKL', 'Hoan Kiem Lake & Ngoc Son Temple', 0.5, 2],
    ['WAT', 'Thang Long water puppets', 0.5, 1, 'pm'],
    ['TRS', 'Train Street', 0.5, 2],
    ['BHC', 'Bia hơi corner', 0.5, 1, 'pm'],
    ['EGC', 'Egg coffee', 0.5, 1],
    ['DXM', 'Đồng Xuân market', 0.5, 2],
    ['PHO', 'Phở for breakfast', 0.5, 1],
    ['STJ', 'St Joseph\'s Cathedral', 0.5, 1],
  ],
  hanoiCentral: [
    ['MAU', 'Ho Chi Minh Mausoleum', 0.5, 1, 'am'],
    ['LIT', 'Temple of Literature', 0.5, 1],
    ['HOA', 'Hoa Lo Prison', 0.5, 1],
    ['OPP', 'One Pillar Pagoda', 0.5, 1],
    ['OPH', 'Hanoi Opera House', 0.5, 1],
    ['WOM', 'Vietnamese Women\'s Museum', 0.5, 1],
    ['MTH', 'Military History Museum', 0.5, 1],
  ],
  westLake: [
    ['WLK', 'West Lake (Tây Hồ)', 0.5, 1],
    ['ETH', 'Vietnam Museum of Ethnology', 0.5, 1],
    ['TQP', 'Trấn Quốc Pagoda', 0.5, 1],
    ['QBA', 'Quảng Bá flower market', 0.5, 1],
    ['BTB', 'Bánh tôm by the lake', 0.5, 1],
  ],
  halong: [
    ['HLB', 'Ha Long Bay cruise', 1, 1],
    ['LAN', 'Lan Ha Bay & Cat Ba', 1, 1],
    ['BTL', 'Bái Tử Long Bay cruise', 1, 1],
    ['SSC', 'Sửng Sốt cave', 0.5, 1],
    ['KYK', 'Kayaking the lagoons', 0.5, 1],
    ['CBN', 'Cat Ba National Park', 0.5, 1],
  ],
  ninhBinh: [
    ['TAM', 'Tam Cốc by rowboat', 0.5, 1],
    ['TRA', 'Tràng An', 0.5, 1],
    ['HMU', 'Hang Múa viewpoint at sunset', 0.5, 1, 'pm'],
    ['BDP', 'Bái Đính Pagoda', 0.5, 1],
    ['HLU', 'Hoa Lư ancient capital', 0.5, 1],
    ['VLG', 'Vân Long nature reserve', 0.5, 1],
  ],
  perfume: [['PER', 'Perfume Pagoda', 1, 1]],
  sapa: [
    ['SAP', 'Sapa rice terraces trek', 1, 1],
    ['FAN', 'Fansipan cable car', 0.5, 1],
    ['CCV', 'Cát Cát village', 0.5, 1],
    ['TVN', 'Tả Van village', 0.5, 1],
    ['BHM', 'Bắc Hà market', 0.5, 1],
    ['LTR', 'Love waterfall', 0.5, 1],
  ],
  haGiang: [['HAG', 'Hà Giang loop', 1, 1]],
  banGioc: [['BGI', 'Bản Giốc waterfall', 1, 1]],
  hue: [
    ['HUE', 'Hue Imperial City', 0.5, 2],
    ['TOM', 'Royal tombs of Hue', 0.5, 1],
    ['THI', 'Thiên Mụ Pagoda', 0.5, 1],
    ['DBM', 'Đông Ba market street food', 0.5, 1],
    ['BHN', 'Bún bò Huế', 0.5, 1],
    ['DRS', 'Dragon boat on the Perfume River', 0.5, 1],
    ['THU', 'Thủy Biều village', 0.5, 1],
  ],
  dmz: [['DMZ', 'DMZ & Vịnh Mốc tunnels', 1, 1]],
  phongNha: [
    ['PNG', 'Phong Nha cave', 1, 1],
    ['PAR', 'Paradise Cave', 1, 1],
    ['DCZ', 'Dark Cave zipline', 0.5, 1],
    ['BTC', 'Botanic garden & Gió waterfall', 0.5, 1],
    ['SDW', 'Sơn Đoòng viewpoint trek', 0.5, 1],
  ],
  haiVan: [['HVP', 'Hai Van Pass motorbike ride', 0.5, 1]],
  daNang: [
    ['DAD', 'Da Nang Airport', 0.5, 2],
    ['MYK', 'My Khe Beach', 0.5, 1],
    ['DRG', 'Dragon Bridge fire show', 0.5, 1, 'pm'],
    ['LBU', 'Sơn Trà Lady Buddha', 0.5, 1],
    ['HAM', 'Hàn market', 0.5, 1],
    ['CHA', 'Museum of Cham Sculpture', 0.5, 1],
  ],
  marble: [['MAR', 'Marble Mountains', 0.5, 1]],
  baNa: [['BAN', 'Ba Na Hills & Golden Bridge', 0.5, 1]],
  hoiAn: [
    ['HOI', 'Hoi An Ancient Town', 0.5, 2],
    ['LTN', 'Hoi An lantern night market', 0.5, 1, 'pm'],
    ['TAI', 'Hoi An tailors', 0.5, 1],
    ['CAM', 'Cẩm Thanh basket boats', 0.5, 1],
    ['TQV', 'Trà Quế vegetable village', 0.5, 1],
    ['JBR', 'Japanese Covered Bridge', 0.5, 1],
    ['CKC', 'Cooking class', 0.5, 1],
    ['BMI', 'Bánh mì Phượng', 0.5, 1],
  ],
  anBang: [['ANB', 'An Bang beach', 0.5, 1]],
  mySon: [['MYS', 'My Son sanctuary', 0.5, 1, 'am']],
  chamIslands: [['CHM', 'Cham Islands snorkelling', 1, 1]],
  nhaTrang: [
    ['NHA', 'Nha Trang beaches & islands', 1, 1],
    ['PNT', 'Po Nagar Cham towers', 0.5, 1],
    ['MUD', 'Mud baths', 0.5, 1],
  ],
  dalat: [
    ['DLI', 'Da Lat', 1, 2],
    ['CRH', 'Crazy House', 0.5, 1],
    ['DXH', 'Xuân Hương Lake', 0.5, 1],
    ['DNM', 'Dalat night market', 0.5, 1],
    ['DTF', 'Datanla waterfall', 0.5, 1],
    ['LDF', 'Linh Phước pagoda', 0.5, 1],
  ],
  muiNe: [
    ['MNE', 'Mui Ne sand dunes', 1, 1],
    ['FFS', 'Fairy Stream', 0.5, 1],
    ['MNK', 'Mũi Né kitesurfing', 0.5, 1],
  ],
  saigon: [
    ['SGN', 'Tan Son Nhat Airport', 0.5, 2],
    ['BTM', 'Ben Thanh Market', 0.5, 2],
    ['WRM', 'War Remnants Museum', 0.5, 2],
    ['IPL', 'Independence Palace', 0.5, 2],
    ['NDC', 'Notre-Dame Cathedral & Central Post Office', 0.5, 2],
    ['BVI', 'Bui Vien walking street', 0.5, 1, 'pm'],
    ['SFS', 'Street food by scooter', 0.5, 1, 'pm'],
    ['BIT', 'Bitexco Skydeck', 0.5, 2],
    ['CPO', 'Central Post Office', 0.5, 2],
    ['JDP', 'Jade Emperor Pagoda', 0.5, 2],
    ['NGH', 'Nguyễn Huệ walking street', 0.5, 2],
  ],
  cholon: [['CHO', 'Cholon (Chinatown) & Thien Hau Temple', 0.5, 1]],
  cuChi: [['CUC', 'Cu Chi tunnels', 0.5, 1]],
  caoDai: [['CAO', 'Cao Dai Holy See (Tây Ninh)', 0.5, 1]],
  mekong: [
    ['MEK', 'Mekong Delta (Ben Tre)', 1, 1],
    ['CAI', 'Cái Răng floating market (Cần Thơ)', 0.5, 1, 'am'],
    ['CHD', 'Châu Đốc & Tra Su forest', 1, 1],
    ['VLH', 'Vĩnh Long homestay', 1, 1],
    ['COC', 'Coconut candy workshop', 0.5, 1],
    ['SAM', 'Sam Mountain, Châu Đốc', 0.5, 1],
  ],
  phuQuoc: [
    ['PQC', 'Phu Quoc island', 1, 1],
    ['SAO', 'Sao beach', 0.5, 1],
    ['PQN', 'Phú Quốc night market', 0.5, 1],
    ['HTC', 'Hòn Thơm cable car', 0.5, 1],
  ],
  conDao: [['CON', 'Côn Đảo islands', 1, 1]],
  transport: [
    ['$RE', 'Reunification Express', 1, 2],
    ['$SLC', 'Sleeper train to Lào Cai', 1, 2],
    ['$HVM', 'Hải Vân Pass by motorbike', 0.5, 2],
    ['$MSB', 'Mekong speedboat', 0.5, 2],
    ['$FPQ', 'Flight to Phú Quốc', 0.5, 1],
    ['$LVN', 'Limousine van to Ninh Bình', 0.5, 2],
  ],
  maiChau: [
    ['MCV', 'Mai Châu valley', 1, 1],
  ],
};

export const links = [
  // Hanoi
  ['HAN', 'WLK'], ['HAN', 'OQT'], ['HKL', 'HOA'], ['TRS', 'LIT'], ['MAU', 'WLK'],
  // around the north
  ['halong', 'OQT'], ['TAM', 'HKL'], ['TRA', 'OQT'], ['PER', 'HOA'], ['PER', 'TRA'],
  ['SAP', 'TRS'], ['HAG', 'OQT'], ['HAG', 'SAP'], ['BGI', 'OQT'], ['BGI', 'HAG'],
  // flights
  ['HAN', 'DAD'], ['HAN', 'SGN'], ['HAN', 'PQC'], ['HAN', 'DLI'], ['DAD', 'SGN'],
  // the centre
  ['DMZ', 'HUE'], ['DMZ', 'PNG'], ['HUE', 'HVP'], ['HVP', 'MYK'], ['BAN', 'DRG'], ['BAN', 'DAD'], ['MAR', 'MYK'],
  ['MAR', 'ANB'], ['ANB', 'HOI'], ['MYS', 'HOI'], ['CHM', 'HOI'], ['CHM', 'ANB'],
  // the south
  ['NHA', 'DLI'], ['DLI', 'MNE'], ['MNE', 'BTM'], ['NHA', 'SGN'], ['DLI', 'SGN'],
  ['CHO', 'BTM'], ['CUC', 'WRM'], ['CAO', 'CUC'], ['MEK', 'BTM'], ['MEK', 'CHO'], ['CHD', 'PQC'], ['PQC', 'SGN'],
  ['CON', 'SGN'],
  ['$RE', 'HOA'], ['$RE', 'ninhBinh'], ['$RE', 'PNG'], ['$RE', 'HUE'], ['$RE', 'DAD'], ['$RE', 'NHA'], ['$RE', 'IPL'],
  // retune: transport lines and new links
  ['MCV', 'OQT'], ['MCV', 'TAM'], ['$SLC', 'hanoiOldQuarter'], ['$SLC', 'sapa'], ['$HVM', 'hue'], ['$HVM', 'daNang'], ['$MSB', 'saigon'],
  ['$MSB', 'mekong'], ['$FPQ', 'SGN'], ['$FPQ', 'PQC'], ['$LVN', 'hanoiOldQuarter'], ['$LVN', 'ninhBinh'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
