// Shanghai destination deck (Grand Tour plan). City deck under China. Not balanced yet.
// Day trips leave from Hongqiao for the high-speed trains to Suzhou, Hangzhou and Nanjing, the tour buses at Shanghai Stadium for the water towns, or Pudong Airport (PVG).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ShanghaiDeck',
  title: 'Shanghai',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.74, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  theBund: [
    ['BUN', 'The Bund at night', 0.5, 2, 'pm'],
    ['BUA', 'The Bund at dawn with tai chi', 0.5, 1, 'am'],
    ['PHT', 'Peace Hotel jazz bar', 0.5, 2, 'pm'],
    ['ROC', 'Rockbund Art Museum', 0.5, 2],
    ['NJR', 'Nanjing Road', 0.5, 3],
    ['PEO', 'People\'s Square', 0.5, 3],
    ['SHM', 'Shanghai Museum', 0.5, 3],
    ['RIV', 'Huangpu river cruise', 0.5, 2, 'pm'],
  ],
  pudong: [
    ['TOW', 'Shanghai Tower observation deck', 0.5, 3],
    ['OPT', 'Oriental Pearl Tower', 0.5, 3],
    ['SWF', 'Shanghai World Financial Center', 0.5, 3],
    ['JMT', 'Jin Mao Tower', 0.5, 3],
    ['AQU', 'Shanghai Ocean Aquarium', 0.5, 2],
    ['LUJ', 'Lujiazui skywalk', 0.5, 2],
    ['SCI', 'Science and Technology Museum', 0.5, 3],
    ['CEN', 'Century Park', 0.5, 3],
  ],
  oldCity: [
    ['YUG', 'Yu Garden', 0.5, 2, 'am'],
    ['BAZ', 'Yuyuan Bazaar', 0.5, 2],
    ['XLB', 'Xiaolongbao at Nanxiang', 0.5, 2],
    ['CGM', 'City God Temple', 0.5, 2],
    ['HXT', 'Huxinting teahouse', 0.5, 2],
    ['DON', 'Dongtai Road antiques', 0.5, 2],
  ],
  frenchConcession: [
    ['FRC', 'French Concession plane-tree streets', 0.5, 3],
    ['XIN', 'Xintiandi', 0.5, 2, 'pm'],
    ['TIA', 'Tianzifang lanes', 0.5, 3],
    ['WUK', 'Wukang Road', 0.5, 3],
    ['FUX', 'Fuxing Park', 0.5, 3],
    ['PRO', 'Propaganda Poster Art Centre', 0.5, 3],
    ['CPC', 'Site of the First CPC Congress', 0.5, 3],
    ['SPK', 'Speakeasy bar', 0.5, 2, 'pm'],
  ],
  jingAn: [
    ['JAT', 'Jing\'an Temple', 0.5, 3],
    ['JDB', 'Jade Buddha Temple', 0.5, 2],
    ['MFT', 'M50 art district', 0.5, 2],
    ['ACR', 'Shanghai acrobatics show', 0.5, 3, 'pm'],
  ],
  westBundAndTheSouth: [
    ['WBD', 'West Bund galleries', 0.5, 2],
    ['LON', 'Long Museum', 0.5, 2],
    ['LHT', 'Longhua Temple', 0.5, 3],
    ['PWR', 'Power Station of Art', 0.5, 2],
  ],
  food: [
    ['SJB', 'Shengjianbao breakfast', 0.5, 4, 'am'],
    ['HAI', 'Hairy crab dinner', 0.5, 4, 'pm'],
    ['WUJ', 'Wujiang Road snacks', 0.5, 2],
  ],
  outerDistricts: [
    ['DIS', 'Shanghai Disneyland', 1, 3],
    ['ZHU', 'Zhujiajiao water town', 1, 2],
    ['QIB', 'Qibao old town', 0.5, 3],
    ['SHE', 'Sheshan Cathedral', 0.5, 2],
    ['CHO', 'Chongming Island wetlands', 1, 2],
  ],
  dayTrips: [
    ['SUZ', 'Suzhou gardens', 1, 3],
    ['HAN', 'Hangzhou\'s West Lake', 1, 3],
    ['ZHO', 'Zhouzhuang', 1, 3],
    ['WUZ', 'Wuzhen', 1, 2],
    ['NAN', 'Nanjing', 1, 3],
    ['PVG', 'Pudong Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Shanghai Metro', 0.5, 1],
    ['$FER', 'Huangpu ferry', 0.5, 2],
    ['$SBT', 'Bund Sightseeing Tunnel', 0.5, 2],
    ['$CRH', 'High-speed rail from Hongqiao', 0.5, 2],
    ['$MGL', 'Maglev to Pudong Airport', 0.5, 1],
  ],
};

export const links = [
  // the Bund
  ['BUN', 'BUA'], ['BUN', 'PHT'], ['PHT', 'NJR'], ['NJR', 'PEO'], ['PEO', 'SHM'], ['BUN', 'ROC'], ['BUN', 'RIV'],
  // Pudong
  ['LUJ', 'OPT'], ['OPT', 'AQU'], ['LUJ', 'TOW'], ['TOW', 'JMT'], ['JMT', 'SWF'], ['LUJ', 'SCI'], ['SCI', 'CEN'],
  ['CEN', 'PVG'],
  // the Old City
  ['YUG', 'BAZ'], ['BAZ', 'XLB'], ['BAZ', 'CGM'], ['YUG', 'HXT'], ['CGM', 'DON'], ['BUN', 'YUG'],
  // the French Concession
  ['FRC', 'XIN'], ['XIN', 'CPC'], ['XIN', 'FUX'], ['FUX', 'TIA'], ['FRC', 'WUK'], ['WUK', 'PRO'], ['SPK', 'FRC'],
  ['DON', 'XIN'], ['SHM', 'XIN'],
  // Jing'an
  ['JAT', 'JDB'], ['JDB', 'MFT'], ['JAT', 'ACR'], ['PEO', 'JAT'], ['WUK', 'JAT'],
  // the West Bund and the south
  ['WBD', 'LON'], ['LON', 'LHT'], ['PWR', 'WBD'], ['DON', 'PWR'], ['TIA', 'LHT'],
  // food
  ['SJB', 'NJR'], ['HAI', 'XIN'], ['WUJ', 'JAT'],
  // outer districts
  ['QIB', 'ZHU'], ['ZHU', 'SHE'], ['QIB', 'LHT'], ['DIS', 'PVG'], ['CHO', 'PVG'],
  // day trips
  ['ZHU', 'ZHO'], ['ZHO', 'SUZ'], ['ZHO', 'WUZ'], ['WUZ', 'HAN'], ['SUZ', 'NAN'],
  // transport
  ['$MET', 'PEO'], ['$MET', 'NJR'], ['$MET', 'LUJ'], ['$MET', 'YUG'], ['$MET', 'XIN'], ['$MET', 'JAT'],
  ['$MET', 'DIS'], ['$MET', 'QIB'], ['$MET', 'LHT'], ['$FER', 'BUN'], ['$FER', 'LUJ'], ['$FER', 'DON'],
  ['$SBT', 'BUN'], ['$SBT', 'LUJ'], ['$CRH', 'PEO'], ['$CRH', 'SUZ'], ['$CRH', 'HAN'], ['$CRH', 'NAN'],
  ['$MGL', 'LUJ'], ['$MGL', 'PVG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
