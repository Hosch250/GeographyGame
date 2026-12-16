// Vietnam destination deck: a long north–south chain. The Reunification Express is a full-day transport down the
// coast, and flights join Hanoi, Da Nang and Saigon. Overnight cruises (Ha Long, Lan Ha) are cut to one day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VietnamDeck',
  title: 'Vietnam',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 5.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  hanoiAirport: [['HAN', 'Noi Bai Airport', 0.5, 3]],
  hanoiOldQuarter: [
    ['OQT', 'Old Quarter street food', 0.5, 3, 'pm'],
    ['HKL', 'Hoan Kiem Lake & Ngoc Son Temple', 0.5, 3],
    ['WAT', 'Thang Long water puppets', 0.5, 2, 'pm'],
    ['TRS', 'Train Street', 0.5, 2],
  ],
  hanoiCentral: [
    ['MAU', 'Ho Chi Minh Mausoleum', 0.5, 2, 'am'],
    ['LIT', 'Temple of Literature', 0.5, 2],
    ['HOA', 'Hoa Lo Prison', 0.5, 3],
  ],
  westLake: [
    ['WLK', 'West Lake (Tây Hồ)', 0.5, 2],
    ['ETH', 'Vietnam Museum of Ethnology', 0.5, 2],
  ],
  halong: [
    ['HLB', 'Ha Long Bay cruise', 1, 2],
    ['LAN', 'Lan Ha Bay & Cat Ba', 1, 2],
  ],
  ninhBinh: [
    ['TAM', 'Tam Cốc by rowboat', 0.5, 2],
    ['TRA', 'Tràng An', 0.5, 2],
    ['HMU', 'Hang Múa viewpoint at sunset', 0.5, 2, 'pm'],
  ],
  perfume: [['PER', 'Perfume Pagoda', 1, 2]],
  sapa: [
    ['SAP', 'Sapa rice terraces trek', 1, 2],
    ['FAN', 'Fansipan cable car', 0.5, 2],
  ],
  haGiang: [['HAG', 'Hà Giang loop', 1, 2]],
  banGioc: [['BGI', 'Bản Giốc waterfall', 1, 2]],
  hue: [
    ['HUE', 'Hue Imperial City', 0.5, 2],
    ['TOM', 'Royal tombs of Hue', 0.5, 2],
    ['THI', 'Thiên Mụ Pagoda', 0.5, 2],
  ],
  dmz: [['DMZ', 'DMZ & Vịnh Mốc tunnels', 1, 2]],
  phongNha: [
    ['PNG', 'Phong Nha cave', 1, 2],
    ['PAR', 'Paradise Cave', 1, 2],
  ],
  haiVan: [['HVP', 'Hai Van Pass motorbike ride', 0.5, 2]],
  daNang: [
    ['DAD', 'Da Nang Airport', 0.5, 3],
    ['MYK', 'My Khe Beach', 0.5, 2],
    ['DRG', 'Dragon Bridge fire show', 0.5, 2, 'pm'],
  ],
  marble: [['MAR', 'Marble Mountains', 0.5, 2]],
  baNa: [['BAN', 'Ba Na Hills & Golden Bridge', 0.5, 2]],
  hoiAn: [
    ['HOI', 'Hoi An Ancient Town', 0.5, 3],
    ['LTN', 'Hoi An lantern night market', 0.5, 2, 'pm'],
    ['TAI', 'Hoi An tailors', 0.5, 2],
    ['CAM', 'Cẩm Thanh basket boats', 0.5, 2],
  ],
  anBang: [['ANB', 'An Bang beach', 0.5, 2]],
  mySon: [['MYS', 'My Son sanctuary', 0.5, 2, 'am']],
  chamIslands: [['CHM', 'Cham Islands snorkelling', 1, 2]],
  nhaTrang: [['NHA', 'Nha Trang beaches & islands', 1, 2]],
  dalat: [['DLI', 'Da Lat', 1, 2]],
  muiNe: [['MNE', 'Mui Ne sand dunes', 1, 2]],
  saigon: [
    ['SGN', 'Tan Son Nhat Airport', 0.5, 3],
    ['BTM', 'Ben Thanh Market', 0.5, 3],
    ['WRM', 'War Remnants Museum', 0.5, 3],
    ['IPL', 'Independence Palace', 0.5, 3],
    ['NDC', 'Notre-Dame Cathedral & Central Post Office', 0.5, 2],
    ['BVI', 'Bui Vien walking street', 0.5, 3, 'pm'],
  ],
  cholon: [['CHO', 'Cholon (Chinatown) & Thien Hau Temple', 0.5, 2]],
  cuChi: [['CUC', 'Cu Chi tunnels', 0.5, 2]],
  caoDai: [['CAO', 'Cao Dai Holy See (Tây Ninh)', 0.5, 2]],
  mekong: [
    ['MEK', 'Mekong Delta (Ben Tre)', 1, 2],
    ['CAI', 'Cái Răng floating market (Cần Thơ)', 0.5, 2, 'am'],
    ['CHD', 'Châu Đốc & Tra Su forest', 1, 2],
  ],
  phuQuoc: [['PQC', 'Phu Quoc island', 1, 2]],
  conDao: [['CON', 'Côn Đảo islands', 1, 2]],
  transport: [['$RE', 'Reunification Express', 1, 2]],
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
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
