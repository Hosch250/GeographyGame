// Ho Chi Minh City destination deck (Grand Tour plan). City deck under Vietnam. Not balanced yet.
// Day trips leave from Tân Sơn Nhất (SGN), the Miền Tây bus station or the Bạch Đằng wharf.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HochiminhDeck',
  title: 'Ho Chi Minh City',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 5.5 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  district1: [
    ['BTM', 'Bến Thành Market', 0.5, 3, 'am'],
    ['BTN', 'Bến Thành night market', 0.5, 3, 'pm'],
    ['NOT', 'Notre-Dame Cathedral Basilica', 0.5, 4],
    ['CPO', 'Central Post Office', 0.5, 3],
    ['IND', 'Independence Palace', 0.5, 4],
    ['WAR', 'War Remnants Museum', 0.5, 3],
    ['OPE', 'Saigon Opera House', 0.5, 3, 'pm'],
    ['NGU', 'Nguyễn Huệ walking street', 0.5, 3, 'pm'],
    ['BIT', 'Bitexco Sky Deck', 0.5, 4],
    ['CAF', 'Café Apartments', 0.5, 4],
    ['BOO', 'Book Street', 0.5, 3],
    ['CIT', 'City Hall', 0.5, 3],
    ['FAM', 'Fine Arts Museum', 0.5, 3],
    ['HCM', 'Ho Chi Minh City Museum', 0.5, 3],
    ['BUI', 'Bùi Viện backpacker street', 0.5, 3, 'pm'],
  ],
  district3: [
    ['JAD', 'Jade Emperor Pagoda', 0.5, 3],
    ['TDI', 'Tân Định pink church', 0.5, 3],
    ['XAL', 'Xá Lợi Pagoda', 0.5, 3],
    ['VTR', 'Vĩnh Nghiêm Pagoda', 0.5, 3],
  ],
  chinatownChoLon: [
    ['BIN', 'Bình Tây Market', 0.5, 3, 'am'],
    ['THI', 'Thiên Hậu Temple', 0.5, 3],
    ['QAH', 'Quan Âm Pagoda', 0.5, 3],
    ['CHT', 'Cha Tam Church', 0.5, 3],
  ],
  saigonRiver: [
    ['RCR', 'Saigon River dinner cruise', 0.5, 2, 'pm'],
    ['THU', 'Thủ Thiêm view', 0.5, 3],
    ['LAN', 'Landmark 81 SkyView', 0.5, 3],
    ['TDH', 'Thảo Điền cafés', 0.5, 3],
  ],
  food: [
    ['COM', 'Cơm tấm breakfast', 0.5, 3, 'am'],
    ['BMI', 'Bánh mì Huỳnh Hoa', 0.5, 3],
    ['SNL', 'Snail street in District 4', 0.5, 3, 'pm'],
    ['MOT', 'Motorbike street food tour', 0.5, 3, 'pm'],
    ['COF', 'Vietnamese coffee workshop', 0.5, 3],
    ['ROF', 'Rooftop bar', 0.5, 3, 'pm'],
    ['COO', 'Cooking class', 0.5, 3],
  ],
  culture: [
    ['GDP', 'Golden Dragon water puppets', 0.5, 3, 'pm'],
    ['AOS', 'À Ố Show at the Opera House', 0.5, 2, 'pm'],
    ['TAO', 'Tao Đàn Park birds', 0.5, 3, 'am'],
    ['ZOO', 'Saigon Zoo and Botanical Garden', 0.5, 3],
    ['DAM', 'Đầm Sen park', 0.5, 3],
  ],
  dayTrips: [
    ['CCT', 'Củ Chi Tunnels', 0.5, 3, 'am'],
    ['CAO', 'Cao Đài Temple, Tây Ninh', 1, 3],
    ['BAD', 'Bà Đen Mountain cable car', 1, 3],
    ['MKD', 'Mekong Delta boats', 1, 3],
    ['CAI', 'Cái Răng floating market', 1, 3],
    ['BTR', 'Bến Tre coconut village', 1, 3],
    ['CGI', 'Cần Giờ mangroves', 1, 3],
    ['VUN', 'Vũng Tàu', 1, 3],
    ['MUI', 'Mũi Né sand dunes', 1, 3],
    ['PQC', 'Phú Quốc', 1, 3],
    ['CDA', 'Côn Đảo', 1, 3],
    ['SGN', 'Tân Sơn Nhất Airport', 0.5, 3],
  ],
  transport: [
    ['$BUS', 'Saigon Waterbus', 0.5, 3],
    ['$MET', 'Metro Line 1', 0.5, 3],
    ['$GRB', 'Grab motorbike', 0.5, 3],
    ['$CYC', 'Cyclo', 0.5, 3],
    ['$FER', 'Ferry to Vũng Tàu', 0.5, 3],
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
  ['$BUS', 'BIT'], ['$BUS', 'THU'], ['$BUS', 'TDH'], ['$MET', 'OPE'], ['$MET', 'LAN'], ['$MET', 'TDH'],
  ['$MET', 'BTM'], ['$GRB', 'BTM'], ['$GRB', 'JAD'], ['$GRB', 'BIN'], ['$GRB', 'SGN'], ['$GRB', 'SNL'],
  ['$CYC', 'BTM'], ['$CYC', 'NOT'], ['$CYC', 'OPE'], ['$CYC', 'IND'], ['$FER', 'BIT'], ['$FER', 'VUN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
