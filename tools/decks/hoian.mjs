// Hoi An destination deck (Grand Tour plan). City deck under Vietnam. Not balanced yet.
// Day trips leave from Đà Nẵng Airport (DAD), Đà Nẵng station or the Ancient Town; the Hải Vân Pass road leads north to Huế.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HoianDeck',
  title: 'Hoi An',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.88, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ancientTown: [
    ['JAP', 'Japanese Covered Bridge', 0.5, 1, 'am'],
    ['TAK', 'Tấn Ký Old House', 0.5, 2],
    ['PHU', 'Phùng Hưng House', 0.5, 2],
    ['FUJ', 'Fujian Assembly Hall', 0.5, 2],
    ['CAN', 'Cantonese Assembly Hall', 0.5, 2],
    ['QCT', 'Quan Công Temple', 0.5, 2],
    ['TRC', 'Trần Family Chapel', 0.5, 2],
    ['MUS', 'Museum of Folk Culture', 0.5, 2],
    ['CEN', 'Central Market', 0.5, 1, 'am'],
    ['TAI', 'Tailor shop fitting', 0.5, 2],
    ['ART', 'Traditional arts performance', 0.5, 2],
    ['HAI', 'Hainan Assembly Hall', 0.5, 2],
    ['BMU', 'Ba Mụ Temple gate', 0.5, 2],
    ['AHO', 'An Hội riverside', 0.5, 2],
    ['MIQ', 'Mì Quảng', 0.5, 2],
    ['BXE', 'Bánh xèo', 0.5, 2],
    ['MGL', 'Morning Glory restaurant', 0.5, 2],
  ],
  lanternNights: [
    ['LAN', 'Lantern-lit streets', 0.5, 1, 'pm'],
    ['RIV', 'Floating a lantern on the Thu Bồn', 0.5, 1, 'pm'],
    ['NIG', 'Night market on An Hội', 0.5, 1, 'pm'],
    ['FUL', 'Full-moon lantern festival', 0.5, 1, 'pm'],
    ['MAS', 'Hội An Memories show', 0.5, 2, 'pm'],
  ],
  food: [
    ['CAO', 'Cao lầu', 0.5, 1],
    ['BMI', 'Bánh mì Phượng', 0.5, 1],
    ['WHR', 'White rose dumplings', 0.5, 1],
    ['COO', 'Cooking class with a market tour', 0.5, 1],
    ['CFE', 'Coconut coffee by the river', 0.5, 1],
  ],
  countryside: [
    ['TRQ', 'Trà Quế vegetable village', 0.5, 1],
    ['BAS', 'Basket boats in the coconut forest', 0.5, 1],
    ['CAM', 'Cẩm Thanh by bike', 0.5, 1],
    ['BUF', 'Water buffalo ride', 0.5, 1],
    ['THA', 'Thanh Hà pottery village', 0.5, 1],
    ['KIM', 'Kim Bồng carpentry village', 0.5, 1],
    ['LMC', 'Lantern-making class', 0.5, 1],
    ['FIS', 'Fishing with locals', 0.5, 1, 'am'],
    ['RPC', 'Rice paddy café', 0.5, 1],
  ],
  beaches: [
    ['ANB', 'An Bàng Beach', 0.5, 1],
    ['CUA', 'Cửa Đại Beach', 0.5, 1],
    ['CHM', 'Cham Islands snorkel', 1, 1],
    ['HMY', 'Hà My Beach', 0.5, 1],
  ],
  aNang: [
    ['DNB', 'Mỹ Khê Beach', 0.5, 2],
    ['MAR', 'Marble Mountains', 0.5, 2],
    ['SON', 'Sơn Trà Peninsula and Lady Buddha', 0.5, 1],
    ['DRG', 'Dragon Bridge fire show', 0.5, 1, 'pm'],
    ['HAN', 'Hàn Market', 0.5, 1],
    ['CHA', 'Museum of Cham Sculpture', 0.5, 1],
    ['GBR', 'Golden Bridge at Bà Nà Hills', 1, 1],
    ['DAD', 'Đà Nẵng Airport', 0.5, 2],
    ['LIN', 'Lady Buddha at Linh Ứng', 0.5, 1],
    ['CON', 'Cồn Market', 0.5, 1],
    ['SNM', 'Sơn Trà night market', 0.5, 1],
  ],
  dayTrips: [
    ['MYS', 'Mỹ Sơn sanctuary', 0.5, 1, 'am'],
    ['HUE', 'Huế Imperial City', 1, 1],
    ['TOM', 'Huế royal tombs', 1, 1],
    ['HVP', 'Hải Vân Pass', 1, 1],
    ['LCO', 'Lăng Cô lagoon', 1, 1],
    ['PHN', 'Phong Nha caves', 1, 1],
    ['BMS', 'Bạch Mã National Park', 1, 1],
    ['TAM', 'Tam Kỳ mural village', 1, 1],
    ['TMP', 'Thiên Mụ Pagoda', 0.5, 1],
    ['DBA', 'Đông Ba market', 0.5, 1],
  ],
  transport: [
    ['$BIK', 'Bicycle', 0.5, 2],
    ['$BOA', 'Thu Bồn river boat', 0.5, 1],
    ['$CUD', 'Speedboat to the Cham Islands', 0.5, 1],
    ['$BUS', 'Bus to Đà Nẵng', 0.5, 2],
    ['$AIR', 'Airport transfer', 0.5, 2],
    ['$MYS', 'Bus to Mỹ Sơn', 0.5, 2],
    ['$TKB', 'Bus south to Tam Kỳ', 0.5, 2],
    ['$HVP', 'Hải Vân Pass by motorbike', 0.5, 2],
    ['$TRN', 'Reunification Express', 0.5, 2],
  ],
};

export const links = [
  // the Ancient Town
  ['JAP', 'TAK'], ['TAK', 'PHU'], ['PHU', 'JAP'], ['FUJ', 'CAN'], ['CAN', 'QCT'], ['QCT', 'CEN'], ['TRC', 'PHU'],
  ['MUS', 'TAK'], ['CEN', 'JAP'], ['TAI', 'CEN'], ['ART', 'FUJ'],
  // lantern nights and food
  ['LAN', 'JAP'], ['RIV', 'LAN'], ['NIG', 'RIV'], ['FUL', 'LAN'], ['MAS', 'NIG'], ['CAO', 'CEN'], ['BMI', 'QCT'],
  ['WHR', 'CEN'], ['COO', 'CEN'], ['CFE', 'RIV'],
  // the countryside and the beaches
  ['TRQ', 'ANB'], ['BAS', 'CAM'], ['CAM', 'CUA'], ['BUF', 'TRQ'], ['THA', 'RIV'], ['KIM', 'NIG'], ['LMC', 'NIG'],
  ['FIS', 'BAS'], ['ANB', 'CUA'], ['CUA', 'CHM'],
  // Đà Nẵng
  ['DAD', 'HAN'], ['HAN', 'DRG'], ['DRG', 'DNB'], ['DNB', 'SON'], ['CHA', 'DRG'], ['MAR', 'DNB'], ['MAR', 'ANB'],
  ['GBR', 'DAD'],
  // day trips
  ['MYS', 'CEN'], ['MYS', 'TRQ'], ['HUE', 'TOM'], ['HVP', 'LCO'], ['HVP', 'DAD'], ['LCO', 'HUE'], ['PHN', 'HUE'],
  ['BMS', 'LCO'], ['TAM', 'CUA'],
  // transport
  // retune: transport lines and new links
  ['BMS', 'LCO'],
  // retune: transport lines and new links
  ['$BIK', 'ancientTown'], ['$BIK', 'countryside'], ['$BIK', 'beaches'], ['$BOA', 'lanternNights'], ['$BOA', 'countryside'], ['$CUD', 'beaches'], ['$CUD', 'CHM'],
  ['$BUS', 'ancientTown'], ['$BUS', 'aNang'], ['$AIR', 'DAD'], ['$AIR', 'ancientTown'], ['$MYS', 'ancientTown'], ['$MYS', 'MYS'], ['$TKB', 'ancientTown'],
  ['$TKB', 'TAM'], ['$HVP', 'aNang'], ['$HVP', 'HVP'], ['$HVP', 'LCO'], ['$HVP', 'HUE'], ['$TRN', 'aNang'], ['$TRN', 'LCO'],
  ['$TRN', 'HUE'], ['$TRN', 'PHN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['HUE', 'MYS'], ['HUE', 'TAM'], ['TOM', 'MYS'], ['TOM', 'TAM'], ['HVP', 'MYS'], ['HVP', 'TAM'], ['LCO', 'MYS'], ['LCO', 'TAM'],
  ['BMS', 'MYS'], ['BMS', 'TAM'], ['PHN', 'MYS'], ['PHN', 'TAM'], ['TMP', 'MYS'], ['TMP', 'TAM'], ['DBA', 'MYS'], ['DBA', 'TAM'],
  ['PHN', 'HVP'], ['PHN', 'LCO'], ['PHN', 'BMS'], ['TMP', 'HVP'], ['TMP', 'LCO'], ['TMP', 'PHN'], ['DBA', 'HVP'], ['DBA', 'LCO'],
  ['DBA', 'PHN'], ['GBR', 'MAR'], ['GBR', 'SON'], ['GBR', 'DRG'], ['GBR', 'HAN'], ['GBR', 'CHA'], ['GBR', 'LIN'], ['GBR', 'CON'],
  ['GBR', 'SNM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
