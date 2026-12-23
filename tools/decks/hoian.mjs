// Hoi An destination deck (Grand Tour plan). City deck under Vietnam. Not balanced yet.
// Day trips leave from Đà Nẵng Airport (DAD), Đà Nẵng station or the Ancient Town; the Hải Vân Pass road leads north to Huế.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HoianDeck',
  title: 'Hoi An',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.69, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ancientTown: [
    ['JAP', 'Japanese Covered Bridge', 0.5, 3, 'am'],
    ['TAK', 'Tấn Ký Old House', 0.5, 3],
    ['PHU', 'Phùng Hưng House', 0.5, 3],
    ['FUJ', 'Fujian Assembly Hall', 0.5, 3],
    ['CAN', 'Cantonese Assembly Hall', 0.5, 3],
    ['QCT', 'Quan Công Temple', 0.5, 3],
    ['TRC', 'Trần Family Chapel', 0.5, 3],
    ['MUS', 'Museum of Folk Culture', 0.5, 3],
    ['CEN', 'Central Market', 0.5, 3, 'am'],
    ['TAI', 'Tailor shop fitting', 0.5, 3],
    ['ART', 'Traditional arts performance', 0.5, 3],
  ],
  lanternNights: [
    ['LAN', 'Lantern-lit streets', 0.5, 2, 'pm'],
    ['RIV', 'Floating a lantern on the Thu Bồn', 0.5, 2, 'pm'],
    ['NIG', 'Night market on An Hội', 0.5, 2, 'pm'],
    ['FUL', 'Full-moon lantern festival', 0.5, 2, 'pm'],
    ['MAS', 'Hội An Memories show', 0.5, 1, 'pm'],
  ],
  food: [
    ['CAO', 'Cao lầu', 0.5, 3],
    ['BMI', 'Bánh mì Phượng', 0.5, 3],
    ['WHR', 'White rose dumplings', 0.5, 2],
    ['COO', 'Cooking class with a market tour', 0.5, 3],
    ['CFE', 'Coconut coffee by the river', 0.5, 3],
  ],
  countryside: [
    ['TRQ', 'Trà Quế vegetable village', 0.5, 3],
    ['BAS', 'Basket boats in the coconut forest', 0.5, 3],
    ['CAM', 'Cẩm Thanh by bike', 0.5, 3],
    ['BUF', 'Water buffalo ride', 0.5, 3],
    ['THA', 'Thanh Hà pottery village', 0.5, 3],
    ['KIM', 'Kim Bồng carpentry village', 0.5, 2],
    ['LMC', 'Lantern-making class', 0.5, 3],
    ['FIS', 'Fishing with locals', 0.5, 2, 'am'],
  ],
  beaches: [
    ['ANB', 'An Bàng Beach', 0.5, 3],
    ['CUA', 'Cửa Đại Beach', 0.5, 2],
    ['CHM', 'Cham Islands snorkel', 1, 2],
  ],
  aNang: [
    ['DNB', 'Mỹ Khê Beach', 0.5, 3],
    ['MAR', 'Marble Mountains', 0.5, 3],
    ['SON', 'Sơn Trà Peninsula and Lady Buddha', 0.5, 3],
    ['DRG', 'Dragon Bridge fire show', 0.5, 2, 'pm'],
    ['HAN', 'Hàn Market', 0.5, 3],
    ['CHA', 'Museum of Cham Sculpture', 0.5, 3],
    ['GBR', 'Golden Bridge at Bà Nà Hills', 1, 3],
    ['DAD', 'Đà Nẵng Airport', 0.5, 3],
  ],
  dayTrips: [
    ['MYS', 'Mỹ Sơn sanctuary', 0.5, 3, 'am'],
    ['HUE', 'Huế Imperial City', 1, 3],
    ['TOM', 'Huế royal tombs', 1, 3],
    ['HVP', 'Hải Vân Pass', 1, 3],
    ['LCO', 'Lăng Cô lagoon', 1, 3],
    ['PHN', 'Phong Nha caves', 1, 3],
    ['BMS', 'Bạch Mã National Park', 1, 3],
    ['TAM', 'Tam Kỳ mural village', 1, 3],
  ],
  transport: [
    ['$BIK', 'Bicycle', 0.5, 3],
    ['$BOA', 'Thu Bồn river boat', 0.5, 3],
    ['$EAS', 'Easy Rider motorbike', 0.5, 2],
    ['$TRN', 'Train over the Hải Vân Pass', 0.5, 2],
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
  ['$BIK', 'CEN'], ['$BIK', 'TRQ'], ['$BIK', 'CAM'], ['$BIK', 'ANB'], ['$BIK', 'THA'], ['$BOA', 'RIV'],
  ['$BOA', 'BAS'], ['$BOA', 'KIM'], ['$BOA', 'THA'], ['$BOA', 'CHM'], ['$EAS', 'HVP'], ['$EAS', 'MYS'],
  ['$EAS', 'HUE'], ['$EAS', 'BMS'], ['$TRN', 'DAD'], ['$TRN', 'LCO'], ['$TRN', 'HUE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
