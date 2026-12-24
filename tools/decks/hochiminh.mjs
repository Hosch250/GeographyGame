// Ho Chi Minh City destination deck (Grand Tour plan). City deck under Vietnam. Not balanced yet.
// Day trips leave from Tân Sơn Nhất (SGN), the Miền Tây bus station or the Bạch Đằng wharf.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HochiminhDeck',
  title: 'Ho Chi Minh City',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 1.04, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  district1: [
    ['BTM', 'Bến Thành Market', 0.5, 2, 'am'],
    ['BTN', 'Bến Thành night market', 0.5, 2, 'pm'],
    ['NOT', 'Notre-Dame Cathedral Basilica', 0.5, 2],
    ['CPO', 'Central Post Office', 0.5, 2],
    ['IND', 'Independence Palace', 0.5, 2],
    ['WAR', 'War Remnants Museum', 0.5, 2],
    ['OPE', 'Saigon Opera House', 0.5, 2, 'pm'],
    ['NGU', 'Nguyễn Huệ walking street', 0.5, 2, 'pm'],
    ['BIT', 'Bitexco Sky Deck', 0.5, 2],
    ['CAF', 'Café Apartments', 0.5, 2],
    ['BOO', 'Book Street', 0.5, 2],
    ['CIT', 'City Hall', 0.5, 2],
    ['FAM', 'Fine Arts Museum', 0.5, 2],
    ['HCM', 'Ho Chi Minh City Museum', 0.5, 2],
    ['BUI', 'Bùi Viện backpacker street', 0.5, 2, 'pm'],
    ['MOS', 'Saigon Central Mosque', 0.5, 2],
    ['MAR', 'Mariamman temple', 0.5, 2],
    ['SQS', 'Saigon Square', 0.5, 2],
    ['BDW', 'Bạch Đằng wharf', 0.5, 2],
  ],
  district3: [
    ['JAD', 'Jade Emperor Pagoda', 0.5, 2],
    ['TDI', 'Tân Định pink church', 0.5, 2],
    ['XAL', 'Xá Lợi Pagoda', 0.5, 2],
    ['VTR', 'Vĩnh Nghiêm Pagoda', 0.5, 2],
    ['TUL', 'Turtle Lake', 0.5, 2],
    ['BCM', 'Bàn Cờ market', 0.5, 2],
    ['MDB', 'Miền Đông bus station', 0.5, 2],
  ],
  chinatownChoLon: [
    ['BIN', 'Bình Tây Market', 0.5, 1, 'am'],
    ['THI', 'Thiên Hậu Temple', 0.5, 2],
    ['QAH', 'Quan Âm Pagoda', 0.5, 2],
    ['CHT', 'Cha Tam Church', 0.5, 2],
    ['HRB', 'Herb street', 0.5, 2],
    ['HSP', 'Hào Sĩ Phường alley', 0.5, 2],
    ['MTB', 'Miền Tây bus station', 0.5, 2],
  ],
  saigonRiver: [
    ['RCR', 'Saigon River dinner cruise', 0.5, 1, 'pm'],
    ['THU', 'Thủ Thiêm view', 0.5, 1],
    ['LAN', 'Landmark 81 SkyView', 0.5, 1],
    ['TDH', 'Thảo Điền cafés', 0.5, 1],
  ],
  food: [
    ['COM', 'Cơm tấm breakfast', 0.5, 2, 'am'],
    ['BMI', 'Bánh mì Huỳnh Hoa', 0.5, 2],
    ['SNL', 'Snail street in District 4', 0.5, 1, 'pm'],
    ['MOT', 'Motorbike street food tour', 0.5, 1, 'pm'],
    ['COF', 'Vietnamese coffee workshop', 0.5, 2],
    ['ROF', 'Rooftop bar', 0.5, 1, 'pm'],
    ['COO', 'Cooking class', 0.5, 2],
    ['PHO', 'Phở Hòa', 0.5, 2],
    ['BXE', 'Bánh xèo', 0.5, 2],
    ['SUG', 'Sugarcane juice', 0.5, 2],
    ['HUT', 'Hủ tiếu night', 0.5, 2],
  ],
  culture: [
    ['GDP', 'Golden Dragon water puppets', 0.5, 1, 'pm'],
    ['AOS', 'À Ố Show at the Opera House', 0.5, 1, 'pm'],
    ['TAO', 'Tao Đàn Park birds', 0.5, 1, 'am'],
    ['ZOO', 'Saigon Zoo and Botanical Garden', 0.5, 2],
    ['DAM', 'Đầm Sen park', 0.5, 2],
    ['FIT', 'FITO medicine museum', 0.5, 2],
    ['LVT', 'Lê Văn Tám park', 0.5, 1],
  ],
  dayTrips: [
    ['CCT', 'Củ Chi Tunnels', 0.5, 1, 'am'],
    ['CAO', 'Cao Đài Temple, Tây Ninh', 1, 2],
    ['BAD', 'Bà Đen Mountain cable car', 1, 2],
    ['MKD', 'Mekong Delta boats', 1, 2],
    ['CAI', 'Cái Răng floating market', 1, 2],
    ['BTR', 'Bến Tre coconut village', 1, 2],
    ['CGI', 'Cần Giờ mangroves', 1, 2],
    ['VUN', 'Vũng Tàu', 1, 2],
    ['MUI', 'Mũi Né sand dunes', 1, 2],
    ['PQC', 'Phú Quốc', 1, 2],
    ['CDA', 'Côn Đảo', 1, 2],
    ['SGN', 'Tân Sơn Nhất Airport', 0.5, 2],
  ],
  tayNinh: [
    ['TNH', 'Tây Ninh market', 0.5, 1],
  ],
  mekong: [
    ['MYT', 'Mỹ Tho riverfront', 0.5, 1],
    ['CTH', 'Ninh Kiều wharf, Cần Thơ', 0.5, 1],
  ],
  coast: [
    ['VTS', 'Vũng Tàu Back Beach seafood', 0.5, 2],
    ['MNF', 'Mũi Né fishing village', 0.5, 1],
  ],
  islands: [
    ['DDM', 'Dương Đông night market', 0.5, 1],
  ],
  transport: [
    ['$WBS', 'Saigon Waterbus', 0.5, 1],
    ['$ZOO', 'Walk to the zoo', 0.5, 1],
    
    ['$CGB', 'Ferry to Cần Giờ', 0.5, 1],
    
    ['$AIR', 'Airport bus 109', 0.5, 1],
    ['$MET', 'Metro line 1', 0.5, 1],
    ['$BUS', 'City bus to Chợ Lớn', 0.5, 2],
    ['$D3', 'Xe ôm to District 3', 0.5, 2],
    ['$CCT', 'Bus to Củ Chi and Tây Ninh', 0.5, 1],
    ['$MKB', 'Bus to the Mekong Delta', 0.5, 2],
    ['$MNB', 'Bus to Mũi Né', 0.5, 1],
    ['$FER', 'Hydrofoil to Vũng Tàu', 0.5, 1],
    ['$VTB', 'Bus to Vũng Tàu', 0.5, 1],
    ['$CDF', 'Boat to Côn Đảo', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
  ],
};

export const links = [
  // District 1
  ['BTM', 'BTN'], ['BTM', 'NOT'], ['NOT', 'CPO'], ['NOT', 'IND'], ['IND', 'WAR'], ['OPE', 'NGU'], ['NGU', 'BIT'],
  ['NGU', 'CAF'], ['CPO', 'BOO'], ['NGU', 'CIT'], ['CIT', 'OPE'], ['FAM', 'BTM'], ['HCM', 'IND'], ['BUI', 'BTM'],
  // District 3 and Chợ Lớn
  ['JAD', 'TDI'], ['TDI', 'XAL'], ['XAL', 'WAR'], ['VTR', 'TDI'], ['BIN', 'THI'], ['THI', 'QAH'], ['QAH', 'CHT'],
  ['BIN', 'BTM'],
  // the river
  ['RCR', 'BIT'], ['THU', 'RCR'], ['LAN', 'THU'], ['TDH', 'LAN'],
  // food and culture
  ['COM', 'TDI'], ['BMI', 'BUI'], ['SNL', 'BIT'], ['MOT', 'BIN'], ['COF', 'CAF'], ['ROF', 'OPE'], ['COO', 'BTM'],
  ['GDP', 'IND'], ['AOS', 'OPE'], ['TAO', 'IND'], ['ZOO', 'JAD'], ['DAM', 'CHT'],
  // day trips
  ['SGN', 'TDI'], ['SGN', 'dayTrips'], ['CCT', 'CAO'], ['CAO', 'BAD'], ['MKD', 'CAI'], ['MKD', 'BTR'], ['CGI', 'VUN'],
  ['VUN', 'MUI'], ['PQC', 'CDA'], ['CCT', 'SGN'],
  // transport
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$WBS', 'BDW'], ['$WBS', 'THU'], ['$WBS', 'TDH'], ['$WBS', 'RCR'],
  ['$ZOO', 'CIT'], ['$ZOO', 'ZOO'], ['$ZOO', 'FIT'], ['$ZOO', 'HCM'], 
  ['$CGB', 'BDW'], ['$CGB', 'CGI'],
  ['$AIR', 'SGN'], ['$AIR', 'BTM'], ['$AIR', 'JAD'],
  // retune: transport lines and new links
  ['TNH', 'CAO'], ['TNH', 'BAD'], ['MYT', 'MKD'], ['MYT', 'BTR'], ['CTH', 'CAI'], ['CTH', 'MKD'], ['VTS', 'VUN'],
  ['MNF', 'MUI'], ['DDM', 'PQC'], ['$MET', 'BTM'], ['$MET', 'OPE'], ['$MET', 'BDW'], ['$MET', 'LAN'], ['$MET', 'TDH'],
  ['$BUS', 'BTM'], ['$BUS', 'BIN'], ['$BUS', 'THI'], ['$BUS', 'QAH'], ['$BUS', 'DAM'], ['$BUS', 'MTB'], ['$D3', 'NOT'],
  ['$D3', 'TAO'], ['$D3', 'XAL'], ['$D3', 'TDI'], ['$D3', 'JAD'], ['$D3', 'VTR'], ['$CCT', 'BTM'], ['$CCT', 'CCT'],
  ['$CCT', 'TNH'], ['$CCT', 'CAO'], ['$CCT', 'BAD'], ['$MKB', 'MTB'], ['$MKB', 'MYT'], ['$MKB', 'MKD'], ['$MKB', 'BTR'],
  ['$MKB', 'CTH'], ['$MKB', 'CAI'], ['$MNB', 'MDB'], ['$MNB', 'MNF'], ['$MNB', 'MUI'], ['$FER', 'BDW'], ['$FER', 'VTS'],
  ['$FER', 'VUN'], ['$VTB', 'MDB'], ['$VTB', 'VTS'], ['$CDF', 'VTS'], ['$CDF', 'CDA'], ['$FLT', 'SGN'], ['$FLT', 'DDM'],
  ['$FLT', 'PQC'], ['$FLT', 'CDA'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SGN', 'CAO'], ['SGN', 'BAD'], ['SGN', 'MKD'], ['SGN', 'CAI'], ['SGN', 'BTR'], ['SGN', 'CGI'], ['SGN', 'VUN'], ['SGN', 'MUI'],
  ['CCT', 'MKD'], ['CCT', 'CAI'], ['CCT', 'BTR'], ['CCT', 'CGI'], ['CCT', 'VUN'], ['CCT', 'MUI'], ['CCT', 'PQC'], ['CCT', 'CDA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
