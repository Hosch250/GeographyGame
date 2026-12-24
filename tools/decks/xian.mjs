// Xi'an destination deck (Grand Tour plan). City deck under China. Not balanced yet.
// Day trips leave from Xi'an North for the high-speed trains, Tourist Bus 5 at the railway station square for the warriors, or Xianyang Airport (XIY).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'XianDeck',
  title: 'Xi\'an',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.00, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  terracottaArmy: [
    ['POT', 'Pit 1 of the Terracotta Army', 0.5, 1, 'am'],
    ['PIT', 'Pits 2 and 3', 0.5, 1],
    ['MUS', 'Terracotta Army museum', 0.5, 1],
    ['QIN', 'Qin Shi Huang\'s Mausoleum', 0.5, 1],
    ['HUA', 'Huaqing Palace hot springs', 0.5, 1],
    ['SOE', 'Song of Everlasting Sorrow show', 0.5, 1, 'pm'],
    ['LIS', 'Mount Li cable car', 0.5, 1],
  ],
  cityWalls: [
    ['WAL', 'City walls by bike', 0.5, 2],
    ['WAN', 'City walls lit at night', 0.5, 1, 'pm'],
    ['SOU', 'South Gate (Yongning)', 0.5, 2],
    ['BEL', 'Bell Tower', 0.5, 2],
    ['DRU', 'Drum Tower drummers', 0.5, 2],
    ['STE', 'Forest of Stone Steles', 0.5, 2],
    ['CAL', 'Calligraphy street', 0.5, 2],
    ['CGT', 'City God Temple', 0.5, 2],
    ['WOL', 'Wolong Temple', 0.5, 2],
  ],
  muslimQuarter: [
    ['MUQ', 'Muslim Quarter night food', 0.5, 1, 'pm'],
    ['GRM', 'Great Mosque', 0.5, 1],
    ['BIA', 'Biangbiang noodles', 0.5, 1],
    ['ROU', 'Roujiamo', 0.5, 1],
    ['PAO', 'Yangrou paomo', 0.5, 1],
    ['DUM', 'Dumpling banquet', 0.5, 1, 'pm'],
    ['GAO', 'Gao family courtyard', 0.5, 1],
    ['PER', 'Persimmon cakes', 0.5, 1],
    ['GTB', 'Guantang soup dumplings', 0.5, 1],
  ],
  southXiAn: [
    ['BGP', 'Big Wild Goose Pagoda', 0.5, 2],
    ['FOU', 'Big Wild Goose Pagoda fountain show', 0.5, 1, 'pm'],
    ['SGP', 'Small Wild Goose Pagoda', 0.5, 2],
    ['SHM', 'Shaanxi History Museum', 0.5, 2],
    ['DTC', 'Datang Everbright City', 0.5, 1, 'pm'],
    ['TAN', 'Tang Paradise', 0.5, 1],
    ['TDS', 'Tang Dynasty dinner show', 0.5, 1, 'pm'],
    ['QUJ', 'Qujiang Pool Park', 0.5, 2],
    ['TWM', 'Tang West Market Museum', 0.5, 1],
  ],
  temples: [
    ['GUA', 'Guangren Lama Temple', 0.5, 1],
    ['DAX', 'Daxingshan Temple', 0.5, 1],
    ['BAX', 'Baxian Taoist Temple', 0.5, 1],
    ['XIN', 'Xingjiao Temple', 0.5, 1],
    ['FAM', 'Famen Temple', 1, 1],
  ],
  hanAndTangTombs: [
    ['HYL', 'Hanyangling Mausoleum', 0.5, 1],
    ['QIA', 'Qianling Mausoleum', 1, 1],
    ['MAO', 'Maoling', 1, 1],
    ['ZHA', 'Zhaoling', 1, 1],
  ],
  neighbourhoods: [
    ['YON', 'Yongxing Fang food street', 0.5, 1],
    ['SHU', 'Shuyuanmen', 0.5, 1],
    ['DEF', 'Defu Lane bars', 0.5, 1, 'pm'],
    ['XIA', 'Xi\'an Art Museum', 0.5, 1],
    ['BAN', 'Banpo Neolithic Village', 0.5, 2],
    ['DMP', 'Daming Palace site', 0.5, 1],
    ['SHA', 'Shaanxi folk opera', 0.5, 1],
  ],
  dayTrips: [
    ['HSH', 'Mount Hua plank walk', 1, 1],
    ['TAI', 'Taibai Mountain', 1, 1],
    ['ZHN', 'Zhongnan Mountains', 1, 1],
    ['LOU', 'Louguantai, Laozi\'s temple', 1, 1],
    ['HUK', 'Hukou Waterfall', 1, 1],
    ['YAN', 'Yan\'an caves', 1, 1],
    ['PIN', 'Pingyao', 1, 1],
    ['LUO', 'Luoyang\'s Longmen Grottoes', 1, 1],
    ['XIY', 'Xianyang Airport', 0.5, 1],
  ],
  transport: [
    ['$BIK', 'Bike on the walls', 0.5, 1],
    ['$L2', 'Metro Line 2', 0.5, 2],
    ['$L1', 'Metro Line 1', 0.5, 2],
    ['$L4', 'Metro Line 4', 0.5, 2],
    ['$AIR', 'Airport shuttle bus', 0.5, 2],
    ['$T5', 'Tourist bus 5', 0.5, 2],
    ['$L9', 'Metro Line 9', 0.5, 1],
    ['$TBW', 'Western tour bus', 0.5, 2],
    ['$GHE', 'High-speed train east', 0.5, 2],
    ['$GPY', 'Train to Pingyao', 0.5, 2],
    ['$GYA', 'Train to Yan\'an', 0.5, 2],
    ['$BTB', 'Bus to Taibai', 0.5, 2],
    ['$BZN', 'Bus to the Zhongnan Mountains', 0.5, 2],
  ],
};

export const links = [
  // the Terracotta Army
  ['POT', 'PIT'], ['PIT', 'MUS'], ['MUS', 'POT'], ['POT', 'QIN'], ['QIN', 'HUA'], ['HUA', 'SOE'], ['HUA', 'LIS'],
  // the city walls
  ['WAL', 'WAN'], ['WAL', 'SOU'], ['SOU', 'BEL'], ['BEL', 'DRU'], ['SOU', 'STE'], ['STE', 'CAL'], ['CAL', 'SOU'],
  // the Muslim Quarter
  ['DRU', 'MUQ'], ['MUQ', 'GRM'], ['MUQ', 'BIA'], ['MUQ', 'ROU'], ['MUQ', 'PAO'], ['DUM', 'BEL'],
  // south Xi'an
  ['BGP', 'FOU'], ['BGP', 'DTC'], ['DTC', 'TAN'], ['TAN', 'QUJ'], ['QUJ', 'BGP'], ['BGP', 'SHM'], ['SHM', 'SGP'],
  ['SGP', 'SOU'], ['TDS', 'DTC'],
  // the temples
  ['GUA', 'WAL'], ['DAX', 'SGP'], ['BAX', 'WAL'], ['XIN', 'QUJ'], ['FAM', 'QIA'],
  // the Han and Tang tombs
  ['HYL', 'XIY'], ['XIY', 'MAO'], ['MAO', 'QIA'], ['QIA', 'ZHA'],
  // the neighbourhoods
  ['YON', 'BEL'], ['SHU', 'STE'], ['DEF', 'SOU'], ['XIA', 'QUJ'], ['BAN', 'HUA'],
  // day trips
  ['HUA', 'HSH'], ['QUJ', 'ZHN'], ['ZHN', 'LOU'], ['LOU', 'TAI'], ['XIY', 'YAN'], ['YAN', 'HUK'], ['HSH', 'LUO'],
  ['HUK', 'PIN'],
  // transport
  
  // retune: transport lines and new links
  ['HYL', 'XIY'],
  // retune: transport lines and new links
  ['$BIK', 'cityWalls'], ['$L2', 'cityWalls'], ['$L2', 'southXiAn'], ['$L1', 'muslimQuarter'], ['$L1', 'cityWalls'], ['$L1', 'BAN'], ['$L4', 'southXiAn'],
  ['$L4', 'neighbourhoods'], ['$AIR', 'XIY'], ['$AIR', 'cityWalls'], ['$AIR', 'HYL'], ['$T5', 'cityWalls'], ['$T5', 'terracottaArmy'], ['$T5', 'BAN'],
  ['$L9', 'BAN'], ['$L9', 'HUA'], ['$L9', 'SOE'], ['$TBW', 'cityWalls'], ['$TBW', 'FAM'], ['$TBW', 'QIA'], ['$TBW', 'MAO'],
  ['$GHE', 'cityWalls'], ['$GHE', 'HSH'], ['$GHE', 'LUO'], ['$GPY', 'cityWalls'], ['$GPY', 'PIN'], ['$GYA', 'cityWalls'], ['$GYA', 'YAN'],
  ['$GYA', 'HUK'], ['$BTB', 'cityWalls'], ['$BTB', 'TAI'], ['$BTB', 'LOU'], ['$BZN', 'southXiAn'], ['$BZN', 'ZHN'], ['$BZN', 'XIN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['HSH', 'TAI'], ['HSH', 'LOU'], ['HSH', 'ZHN'], ['HSH', 'YAN'], ['HSH', 'HUK'], ['HSH', 'PIN'], ['LUO', 'TAI'], ['LUO', 'LOU'],
  ['LUO', 'ZHN'], ['LUO', 'YAN'], ['LUO', 'HUK'], ['LUO', 'PIN'], ['TAI', 'YAN'], ['TAI', 'HUK'], ['TAI', 'PIN'], ['LOU', 'YAN'],
  ['LOU', 'HUK'], ['LOU', 'PIN'], ['ZHN', 'YAN'], ['ZHN', 'HUK'], ['ZHN', 'PIN'], ['ZHN', 'TAI'], ['YAN', 'PIN'], ['HUK', 'PIN'],
  ['XIY', 'HSH'], ['XIY', 'LUO'], ['XIY', 'TAI'], ['XIY', 'LOU'], ['XIY', 'ZHN'], ['XIY', 'HUK'], ['XIY', 'PIN'], ['FAM', 'GUA'],
  ['FAM', 'DAX'], ['FAM', 'BAX'], ['FAM', 'XIN'], ['XIN', 'GUA'], ['XIN', 'BAX'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
