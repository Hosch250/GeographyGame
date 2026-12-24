// Abu Dhabi destination deck (Grand Tour plan). City deck under the United Arab Emirates. Not balanced yet.
// Day trips leave from the airport (AUH) or the Corniche. Etihad Rail runs to Dubai and Al Ain.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AbudhabiDeck',
  title: 'Abu Dhabi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.83, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  grandMosque: [
    ['SZG', 'Sheikh Zayed Grand Mosque', 0.5, 1, 'am'],
    ['SZN', 'Grand Mosque at night', 0.5, 1, 'pm'],
    ['WAH', 'Wahat Al Karama memorial', 0.5, 2],
    ['SOU', 'Souk Qaryat Al Beri', 0.5, 1, 'pm'],
    ['MAQ', 'Al Maqta Fort', 0.5, 1],
    ['KHP', 'Khalifa Park', 0.5, 2],
  ],
  saadiyatIsland: [
    ['LOU', 'Louvre Abu Dhabi', 0.5, 2],
    ['LOK', 'Louvre kayak under the dome', 0.5, 2],
    ['ZNM', 'Zayed National Museum', 0.5, 1],
    ['ABR', 'Abrahamic Family House', 0.5, 2],
    ['MAN', 'Manarat Al Saadiyat', 0.5, 2],
    ['SAB', 'Saadiyat Beach', 0.5, 2],
    ['TEA', 'teamLab Phenomena', 0.5, 2],
    ['MAM', 'Mamsha Al Saadiyat', 0.5, 2],
  ],
  cornicheAndDowntown: [
    ['COR', 'Corniche', 0.5, 2],
    ['QAS', 'Qasr Al Hosn', 0.5, 2],
    ['CUL', 'Cultural Foundation', 0.5, 2],
    ['QAW', 'Qasr Al Watan presidential palace', 0.5, 2],
    ['QWN', 'Qasr Al Watan light show', 0.5, 2, 'pm'],
    ['EMP', 'Emirates Palace', 0.5, 2],
    ['GOL', 'Gold cappuccino at Emirates Palace', 0.5, 2],
    ['ETI', 'Etihad Towers observation deck', 0.5, 2, 'pm'],
    ['HER', 'Heritage Village', 0.5, 2],
    ['MAR', 'Marina Mall', 0.5, 2],
    ['CPM', 'Carpet souk and Iranian souk', 0.5, 2],
    ['FMM', 'Founder\'s Memorial', 0.5, 2],
    ['WTC', 'World Trade Center souk', 0.5, 2],
    ['UAE', 'Umm Al Emarat Park', 0.5, 2],
    ['HAM', 'Hamdan Street shawarma', 0.5, 2],
    ['ABS', 'Abu Dhabi central bus station', 0.5, 2],
  ],
  yasIsland: [
    ['FER', 'Ferrari World', 1, 2],
    ['YAW', 'Yas Waterworld', 1, 2],
    ['WBR', 'Warner Bros. World', 1, 2],
    ['SEA', 'SeaWorld Abu Dhabi', 1, 2],
    ['YMC', 'Yas Marina Circuit', 0.5, 2],
    ['DRV', 'Drive a race car at Yas', 0.5, 2],
    ['ETA', 'Etihad Arena concert', 0.5, 2, 'pm'],
    ['YBE', 'Yas Beach', 0.5, 2],
    ['YMA', 'Yas Mall', 0.5, 2],
    ['YBW', 'Yas Bay Waterfront', 0.5, 2],
    ['CLY', 'CLYMB indoor skydiving', 0.5, 2],
  ],
  mangrovesAndIslands: [
    ['MKY', 'Mangrove kayak', 0.5, 1, 'am'],
    ['JUB', 'Jubail Mangrove Park', 0.5, 2],
    ['FLA', 'Flamingos at Al Wathba', 0.5, 1, 'am'],
    ['LUL', 'Lulu Island', 0.5, 2],
    ['DHO', 'Dhow dinner cruise', 0.5, 2, 'pm'],
    ['FAL', 'Falcon Hospital', 0.5, 2],
    ['MRY', 'Al Maryah Island promenade', 0.5, 2],
    ['REM', 'Reem Central Park', 0.5, 2],
  ],
  food: [
    ['EMI', 'Emirati breakfast', 0.5, 1, 'am'],
    ['MZN', 'Mina Zayed fish market', 0.5, 1, 'am'],
    ['DAT', 'Date market', 0.5, 1],
  ],
  desert: [
    ['SAF', 'Desert safari', 0.5, 1, 'pm'],
    ['LIW', 'Liwa Oasis and Moreeb Dune', 1, 1],
    ['QAR', 'Qasr Al Sarab', 1, 1],
    ['CAM', 'Camel racing at Al Wathba', 0.5, 1, 'am'],
    ['STA', 'Desert stargazing', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['AIN', 'Al Ain Oasis', 1, 2],
    ['JHA', 'Jebel Hafeet', 1, 1],
    ['AAZ', 'Al Ain Zoo', 1, 2],
    ['SIR', 'Sir Bani Yas Island safari', 1, 1],
    ['DXB', 'Dubai', 1, 1],
    ['AUH', 'Zayed International Airport', 0.5, 2],
    ['JAH', 'Al Jahili Fort', 0.5, 2],
    ['HIL', 'Hili Archaeological Park', 0.5, 2],
  ],
  west: [
    ['MRF', 'Al Mirfa', 1, 1],
    ['DLM', 'Delma Island', 1, 1],
  ],
  transport: [
    ['$SIR', 'Flight to Sir Bani Yas', 0.5, 1],
    ['$BUS', 'City bus', 0.5, 2],
    ['$ART', 'Bus to the islands', 0.5, 2],
    ['$SAD', 'Bus to Saadiyat', 0.5, 2],
    ['$YAS', 'Bus from Saadiyat to Yas', 0.5, 1],
    ['$A1', 'Airport bus', 0.5, 1],
    ['$WTX', 'Water taxi', 0.5, 1],
    ['$DXB', 'Bus to Dubai', 0.5, 1],
    ['$AIN', 'Bus to Al Ain', 0.5, 1],
    ['$LIW', 'Car to Liwa', 0.5, 1],
    ['$WCB', 'Bus to the western region', 0.5, 1],
    ['$DLF', 'Ferry to Delma', 0.5, 1],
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
  // retune: transport lines and new links
  
  ['$SIR', 'AUH'], ['$SIR', 'SIR'],
  // retune: transport lines and new links
  ['$BUS', 'COR'], ['$BUS', 'QAS'], ['$BUS', 'HAM'], ['$BUS', 'WTC'], ['$BUS', 'SZG'], ['$BUS', 'KHP'], ['$ART', 'COR'],
  ['$ART', 'MRY'], ['$ART', 'REM'], ['$ART', 'LUL'], ['$SAD', 'QAS'], ['$SAD', 'LOU'], ['$SAD', 'ZNM'], ['$SAD', 'SAB'],
  ['$YAS', 'MAM'], ['$YAS', 'YMA'], ['$YAS', 'YBW'], ['$A1', 'AUH'], ['$A1', 'COR'], ['$WTX', 'DHO'], ['$WTX', 'MKY'],
  ['$WTX', 'LOK'], ['$WTX', 'MZN'], ['$DXB', 'ABS'], ['$DXB', 'DXB'], ['$AIN', 'ABS'], ['$AIN', 'AIN'], ['$AIN', 'JAH'],
  ['$LIW', 'ABS'], ['$LIW', 'LIW'], ['$LIW', 'QAR'], ['$WCB', 'ABS'], ['$WCB', 'MRF'], ['$DLF', 'MRF'], ['$DLF', 'DLM'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SIR', 'AIN'], ['SIR', 'JHA'], ['SIR', 'AAZ'], ['SIR', 'DXB'], ['SIR', 'AUH'], ['DXB', 'AIN'], ['DXB', 'JHA'], ['DXB', 'AAZ'],
  ['AUH', 'AIN'], ['AUH', 'JHA'], ['AUH', 'AAZ'], ['LIW', 'CAM'], ['QAR', 'CAM'], ['SIR', 'JAH'], ['DXB', 'JAH'], ['AUH', 'JAH'],
  ['SIR', 'HIL'], ['DXB', 'HIL'], ['AUH', 'HIL'], ['AUH', 'FER'], ['AUH', 'YAW'], ['AUH', 'WBR'], ['AUH', 'SEA'], ['AUH', 'LIW'],
  ['MRF', 'DLM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
