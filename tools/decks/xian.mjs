// Xi'an destination deck (Grand Tour plan). City deck under China. Not balanced yet.
// Day trips leave from Xi'an North for the high-speed trains, Tourist Bus 5 at the railway station square for the warriors, or Xianyang Airport (XIY).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'XianDeck',
  title: 'Xi\'an',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.74, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  terracottaArmy: [
    ['POT', 'Pit 1 of the Terracotta Army', 0.5, 2, 'am'],
    ['PIT', 'Pits 2 and 3', 0.5, 2],
    ['MUS', 'Terracotta Army museum', 0.5, 2],
    ['QIN', 'Qin Shi Huang\'s Mausoleum', 0.5, 2],
    ['HUA', 'Huaqing Palace hot springs', 0.5, 3],
    ['SOE', 'Song of Everlasting Sorrow show', 0.5, 2, 'pm'],
    ['LIS', 'Mount Li cable car', 0.5, 2],
  ],
  cityWalls: [
    ['WAL', 'City walls by bike', 0.5, 3],
    ['WAN', 'City walls lit at night', 0.5, 2, 'pm'],
    ['SOU', 'South Gate (Yongning)', 0.5, 3],
    ['BEL', 'Bell Tower', 0.5, 3],
    ['DRU', 'Drum Tower drummers', 0.5, 3],
    ['STE', 'Forest of Stone Steles', 0.5, 3],
    ['CAL', 'Calligraphy street', 0.5, 3],
  ],
  muslimQuarter: [
    ['MUQ', 'Muslim Quarter night food', 0.5, 2, 'pm'],
    ['GRM', 'Great Mosque', 0.5, 2],
    ['BIA', 'Biangbiang noodles', 0.5, 2],
    ['ROU', 'Roujiamo', 0.5, 2],
    ['PAO', 'Yangrou paomo', 0.5, 2],
    ['DUM', 'Dumpling banquet', 0.5, 2, 'pm'],
  ],
  southXiAn: [
    ['BGP', 'Big Wild Goose Pagoda', 0.5, 3],
    ['FOU', 'Big Wild Goose Pagoda fountain show', 0.5, 2, 'pm'],
    ['SGP', 'Small Wild Goose Pagoda', 0.5, 3],
    ['SHM', 'Shaanxi History Museum', 0.5, 3],
    ['DTC', 'Datang Everbright City', 0.5, 2, 'pm'],
    ['TAN', 'Tang Paradise', 0.5, 3],
    ['TDS', 'Tang Dynasty dinner show', 0.5, 2, 'pm'],
    ['QUJ', 'Qujiang Pool Park', 0.5, 3],
  ],
  temples: [
    ['GUA', 'Guangren Lama Temple', 0.5, 2],
    ['DAX', 'Daxingshan Temple', 0.5, 2],
    ['BAX', 'Baxian Taoist Temple', 0.5, 3],
    ['XIN', 'Xingjiao Temple', 0.5, 2],
    ['FAM', 'Famen Temple', 1, 2],
  ],
  hanAndTangTombs: [
    ['HYL', 'Hanyangling Mausoleum', 0.5, 2],
    ['QIA', 'Qianling Mausoleum', 1, 2],
    ['MAO', 'Maoling', 1, 2],
    ['ZHA', 'Zhaoling', 1, 2],
  ],
  neighbourhoods: [
    ['YON', 'Yongxing Fang food street', 0.5, 2],
    ['SHU', 'Shuyuanmen', 0.5, 2],
    ['DEF', 'Defu Lane bars', 0.5, 2, 'pm'],
    ['XIA', 'Xi\'an Art Museum', 0.5, 2],
    ['BAN', 'Banpo Neolithic Village', 0.5, 3],
  ],
  dayTrips: [
    ['HSH', 'Mount Hua plank walk', 1, 3],
    ['TAI', 'Taibai Mountain', 1, 3],
    ['ZHN', 'Zhongnan Mountains', 1, 3],
    ['LOU', 'Louguantai, Laozi\'s temple', 1, 3],
    ['HUK', 'Hukou Waterfall', 1, 3],
    ['YAN', 'Yan\'an caves', 1, 3],
    ['PIN', 'Pingyao', 1, 3],
    ['LUO', 'Luoyang\'s Longmen Grottoes', 1, 3],
    ['XIY', 'Xianyang Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Xi\'an Metro', 0.5, 3],
    ['$BIK', 'City wall bike', 0.5, 2],
    ['$BUS', 'Tourist Bus 5 to the warriors', 0.5, 2],
    ['$CRH', 'High-speed rail from Xi\'an North', 0.5, 3],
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
  ['$MET', 'BEL'], ['$MET', 'SOU'], ['$MET', 'BGP'], ['$MET', 'SHM'], ['$MET', 'XIY'], ['$MET', 'BAN'],
  ['$BIK', 'WAL'], ['$BIK', 'SOU'], ['$BIK', 'BEL'], ['$BUS', 'BEL'], ['$BUS', 'POT'], ['$BUS', 'HUA'],
  ['$BUS', 'BAN'], ['$CRH', 'BEL'], ['$CRH', 'HSH'], ['$CRH', 'LUO'], ['$CRH', 'PIN'], ['$CRH', 'YAN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
