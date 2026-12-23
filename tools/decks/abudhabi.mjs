// Abu Dhabi destination deck (Grand Tour plan). City deck under the United Arab Emirates. Not balanced yet.
// Day trips leave from the airport (AUH) or the Corniche. Etihad Rail runs to Dubai and Al Ain.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AbudhabiDeck',
  title: 'Abu Dhabi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.73, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  grandMosque: [
    ['SZG', 'Sheikh Zayed Grand Mosque', 0.5, 2, 'am'],
    ['SZN', 'Grand Mosque at night', 0.5, 2, 'pm'],
    ['WAH', 'Wahat Al Karama memorial', 0.5, 2],
    ['SOU', 'Souk Qaryat Al Beri', 0.5, 2, 'pm'],
  ],
  saadiyatIsland: [
    ['LOU', 'Louvre Abu Dhabi', 0.5, 2],
    ['LOK', 'Louvre kayak under the dome', 0.5, 2],
    ['ZNM', 'Zayed National Museum', 0.5, 2],
    ['ABR', 'Abrahamic Family House', 0.5, 2],
    ['MAN', 'Manarat Al Saadiyat', 0.5, 2],
    ['SAB', 'Saadiyat Beach', 0.5, 3],
    ['TEA', 'teamLab Phenomena', 0.5, 2],
  ],
  cornicheAndDowntown: [
    ['COR', 'Corniche', 0.5, 3],
    ['QAS', 'Qasr Al Hosn', 0.5, 3],
    ['CUL', 'Cultural Foundation', 0.5, 3],
    ['QAW', 'Qasr Al Watan presidential palace', 0.5, 2],
    ['QWN', 'Qasr Al Watan light show', 0.5, 2, 'pm'],
    ['EMP', 'Emirates Palace', 0.5, 2],
    ['GOL', 'Gold cappuccino at Emirates Palace', 0.5, 2],
    ['ETI', 'Etihad Towers observation deck', 0.5, 2, 'pm'],
    ['HER', 'Heritage Village', 0.5, 2],
    ['MAR', 'Marina Mall', 0.5, 3],
    ['CPM', 'Carpet souk and Iranian souk', 0.5, 3],
  ],
  yasIsland: [
    ['FER', 'Ferrari World', 1, 2],
    ['YAW', 'Yas Waterworld', 1, 2],
    ['WBR', 'Warner Bros. World', 1, 2],
    ['SEA', 'SeaWorld Abu Dhabi', 1, 2],
    ['YMC', 'Yas Marina Circuit', 0.5, 3],
    ['DRV', 'Drive a race car at Yas', 0.5, 2],
    ['ETA', 'Etihad Arena concert', 0.5, 2, 'pm'],
    ['YBE', 'Yas Beach', 0.5, 3],
  ],
  mangrovesAndIslands: [
    ['MKY', 'Mangrove kayak', 0.5, 2, 'am'],
    ['JUB', 'Jubail Mangrove Park', 0.5, 2],
    ['FLA', 'Flamingos at Al Wathba', 0.5, 2, 'am'],
    ['LUL', 'Lulu Island', 0.5, 2],
    ['DHO', 'Dhow dinner cruise', 0.5, 2, 'pm'],
    ['FAL', 'Falcon Hospital', 0.5, 2],
  ],
  food: [
    ['EMI', 'Emirati breakfast', 0.5, 2, 'am'],
    ['MZN', 'Mina Zayed fish market', 0.5, 2, 'am'],
    ['DAT', 'Date market', 0.5, 2],
  ],
  desert: [
    ['SAF', 'Desert safari', 0.5, 1, 'pm'],
    ['LIW', 'Liwa Oasis and Moreeb Dune', 1, 2],
    ['QAR', 'Qasr Al Sarab', 1, 2],
    ['CAM', 'Camel racing at Al Wathba', 0.5, 2, 'am'],
    ['STA', 'Desert stargazing', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['AIN', 'Al Ain Oasis', 1, 2],
    ['JHA', 'Jebel Hafeet', 1, 2],
    ['AAZ', 'Al Ain Zoo', 1, 2],
    ['SIR', 'Sir Bani Yas Island safari', 1, 2],
    ['DXB', 'Dubai', 1, 2],
    ['AUH', 'Zayed International Airport', 0.5, 3],
  ],
  transport: [
    ['$BUS', 'Abu Dhabi bus', 0.5, 2],
    ['$ART', 'Autonomous rapid transit', 0.5, 3],
    ['$ABR', 'Abra water taxi', 0.5, 2],
    ['$ETR', 'Etihad Rail', 0.5, 2],
  ],
};

export const links = [
  // city
  ['SZG', 'WAH'], ['SZG', 'SOU'], ['SZN', 'COR'], ['WAH', 'QAS'], ['SOU', 'AUH'], ['COR', 'saadiyatIsland'],
  ['QAW', 'EMP'], ['QAS', 'CUL'], ['MAR', 'HER'], ['EMP', 'ETI'], ['LOU', 'ZNM'], ['MAN', 'COR'], ['CPM', 'MZN'],
  // food and the waterfront
  ['food', 'COR'], ['MZN', 'DHO'], ['DAT', 'MZN'], ['EMI', 'QAS'],
  // islands and mangroves
  ['JUB', 'SAB'], ['MKY', 'JUB'], ['LUL', 'COR'], ['DHO', 'COR'], ['FAL', 'AUH'], ['FLA', 'CAM'],
  // Yas Island
  ['yasIsland', 'AUH'], ['YBE', 'SAB'], ['YMC', 'saadiyatIsland'], ['ETA', 'SOU'],
  // desert and day trips
  ['SAF', 'AUH'], ['CAM', 'SAF'], ['STA', 'SAF'], ['LIW', 'QAR'], ['LIW', 'AUH'], ['QAR', 'SAF'], ['AUH', 'dayTrips'],
  // transport
  ['$BUS', 'COR'], ['$BUS', 'QAS'], ['$BUS', 'SZG'], ['$BUS', 'MAR'], ['$BUS', 'AUH'], ['$BUS', 'MZN'],
  ['$ART', 'yasIsland'], ['$ART', 'SAB'], ['$ART', 'LOU'], ['$ART', 'SOU'], ['$ABR', 'MZN'], ['$ABR', 'LUL'],
  ['$ABR', 'JUB'], ['$ABR', 'DHO'], ['$ETR', 'DXB'], ['$ETR', 'AIN'], ['$ETR', 'AUH'], ['$ETR', 'YMC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
