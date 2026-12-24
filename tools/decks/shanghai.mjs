// Shanghai destination deck (Grand Tour plan). City deck under China. Not balanced yet.
// Day trips leave from Hongqiao for the high-speed trains to Suzhou, Hangzhou and Nanjing, the tour buses at Shanghai Stadium for the water towns, or Pudong Airport (PVG).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ShanghaiDeck',
  title: 'Shanghai',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.98, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  theBund: [
    ['BUN', 'The Bund at night', 0.5, 1, 'pm'],
    ['BUA', 'The Bund at dawn with tai chi', 0.5, 1, 'am'],
    ['PHT', 'Peace Hotel jazz bar', 0.5, 1, 'pm'],
    ['ROC', 'Rockbund Art Museum', 0.5, 2],
    ['NJR', 'Nanjing Road', 0.5, 2],
    ['PEO', 'People\'s Square', 0.5, 2],
    ['SHM', 'Shanghai Museum', 0.5, 2],
    ['RIV', 'Huangpu river cruise', 0.5, 1, 'pm'],
    ['WBB', 'Waibaidu Bridge', 0.5, 2],
    ['PMU', 'Shanghai Post Museum', 0.5, 2],
    ['FZR', 'Fuzhou Road bookshops', 0.5, 2],
  ],
  pudong: [
    ['TOW', 'Shanghai Tower observation deck', 0.5, 2],
    ['OPT', 'Oriental Pearl Tower', 0.5, 2],
    ['SWF', 'Shanghai World Financial Center', 0.5, 1],
    ['JMT', 'Jin Mao Tower', 0.5, 2],
    ['AQU', 'Shanghai Ocean Aquarium', 0.5, 2],
    ['LUJ', 'Lujiazui skywalk', 0.5, 2],
    ['SCI', 'Science and Technology Museum', 0.5, 2],
    ['CEN', 'Century Park', 0.5, 2],
    ['RSP', 'Pudong riverside promenade', 0.5, 2],
    ['MAP', 'Museum of Art Pudong', 0.5, 2],
  ],
  oldCity: [
    ['YUG', 'Yu Garden', 0.5, 1, 'am'],
    ['BAZ', 'Yuyuan Bazaar', 0.5, 1],
    ['XLB', 'Xiaolongbao at Nanxiang', 0.5, 1],
    ['CGM', 'City God Temple', 0.5, 1],
    ['HXT', 'Huxinting teahouse', 0.5, 1],
    ['DON', 'Dongtai Road antiques', 0.5, 1],
    ['WEN', 'Confucian Temple', 0.5, 1],
    ['FAB', 'South Bund fabric market', 0.5, 1],
  ],
  frenchConcession: [
    ['FRC', 'French Concession plane-tree streets', 0.5, 1],
    ['XIN', 'Xintiandi', 0.5, 1, 'pm'],
    ['TIA', 'Tianzifang lanes', 0.5, 2],
    ['WUK', 'Wukang Road', 0.5, 2],
    ['FUX', 'Fuxing Park', 0.5, 1],
    ['PRO', 'Propaganda Poster Art Centre', 0.5, 1],
    ['CPC', 'Site of the First CPC Congress', 0.5, 1],
    ['SPK', 'Speakeasy bar', 0.5, 1, 'pm'],
    ['SIN', 'Sinan Mansions', 0.5, 1],
    ['ANF', 'Anfu Road', 0.5, 1],
  ],
  jingAn: [
    ['JAT', 'Jing\'an Temple', 0.5, 2],
    ['JDB', 'Jade Buddha Temple', 0.5, 1],
    ['MFT', 'M50 art district', 0.5, 1],
    ['ACR', 'Shanghai acrobatics show', 0.5, 1, 'pm'],
    ['SCW', 'Suzhou Creek walk', 0.5, 1],
  ],
  westBundAndTheSouth: [
    ['WBD', 'West Bund galleries', 0.5, 1],
    ['LON', 'Long Museum', 0.5, 1],
    ['LHT', 'Longhua Temple', 0.5, 1],
    ['PWR', 'Power Station of Art', 0.5, 1],
    ['XJC', 'Xujiahui Cathedral', 0.5, 1],
    ['YUZ', 'Yuz Museum', 0.5, 1],
  ],
  food: [
    ['SJB', 'Shengjianbao breakfast', 0.5, 1, 'am'],
    ['HAI', 'Hairy crab dinner', 0.5, 1, 'pm'],
    ['WUJ', 'Wujiang Road snacks', 0.5, 1],
  ],
  outerDistricts: [
    ['DIS', 'Shanghai Disneyland', 1, 1],
    ['ZHU', 'Zhujiajiao water town', 1, 1],
    ['QIB', 'Qibao old town', 0.5, 1],
    ['SHE', 'Sheshan Cathedral', 0.5, 1],
    ['CHO', 'Chongming Island wetlands', 1, 1],
  ],
  dayTrips: [
    ['SUZ', 'Suzhou gardens', 1, 1],
    ['HAN', 'Hangzhou\'s West Lake', 1, 1],
    ['ZHO', 'Zhouzhuang', 1, 1],
    ['WUZ', 'Wuzhen', 1, 1],
    ['NAN', 'Nanjing', 1, 1],
    ['PVG', 'Pudong Airport', 0.5, 1],
  ],
  hongkou: [
    ['DUO', 'Duolun Road', 0.5, 1],
    ['JRM', 'Jewish Refugees Museum', 0.5, 1],
    ['SLA', '1933 slaughterhouse', 0.5, 1],
    ['LUX', 'Lu Xun Park', 0.5, 1],
  ],
  transport: [
    ['$SBT', 'Bund Sightseeing Tunnel', 0.5, 1],
    ['$MGL', 'Maglev to Pudong Airport', 0.5, 1],
    ['$L2', 'Metro Line 2', 0.5, 2],
    ['$L10', 'Metro Line 10', 0.5, 2],
    ['$L1', 'Metro Line 1', 0.5, 2],
    ['$L11', 'Metro Line 11', 0.5, 2],
    ['$L9', 'Metro Line 9', 0.5, 2],
    ['$L12', 'Metro Line 12', 0.5, 2],
    ['$L17', 'Metro to Zhujiajiao', 0.5, 1],
    ['$FER', 'Huangpu ferry', 0.5, 2],
    ['$CHO', 'Shenchong bus', 0.5, 2],
    ['$GSZ', 'High-speed train to Suzhou and Nanjing', 0.5, 1],
    ['$GHZ', 'High-speed train to Hangzhou', 0.5, 1],
    ['$BWZ', 'Bus to Wuzhen', 0.5, 1],
    ['$BZZ', 'Bus to Zhouzhuang', 0.5, 1],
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
  
  ['$SBT', 'BUN'], ['$SBT', 'LUJ'], 
  ['$MGL', 'LUJ'], ['$MGL', 'PVG'],
  // retune: transport lines and new links
  ['$L2', 'jingAn'], ['$L2', 'theBund'], ['$L2', 'pudong'], ['$L2', 'PVG'], ['$L10', 'frenchConcession'], ['$L10', 'oldCity'], ['$L10', 'theBund'],
  ['$L10', 'hongkou'], ['$L1', 'theBund'], ['$L1', 'frenchConcession'], ['$L11', 'jingAn'], ['$L11', 'westBundAndTheSouth'], ['$L11', 'DIS'], ['$L9', 'frenchConcession'],
  ['$L9', 'QIB'], ['$L9', 'SHE'], ['$L12', 'hongkou'], ['$L12', 'theBund'], ['$L12', 'jingAn'], ['$L17', 'jingAn'], ['$L17', 'ZHU'],
  ['$FER', 'theBund'], ['$FER', 'pudong'], ['$CHO', 'pudong'], ['$CHO', 'CHO'], ['$GSZ', 'jingAn'], ['$GSZ', 'SUZ'], ['$GSZ', 'NAN'],
  ['$GHZ', 'westBundAndTheSouth'], ['$GHZ', 'HAN'], ['$BWZ', 'westBundAndTheSouth'], ['$BWZ', 'WUZ'], ['$BZZ', 'westBundAndTheSouth'], ['$BZZ', 'ZHO'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SUZ', 'HAN'], ['SUZ', 'WUZ'], ['SUZ', 'NAN'], ['SUZ', 'PVG'], ['ZHO', 'HAN'], ['ZHO', 'WUZ'], ['ZHO', 'NAN'], ['ZHO', 'PVG'],
  ['HAN', 'NAN'], ['HAN', 'PVG'], ['WUZ', 'NAN'], ['WUZ', 'PVG'], ['NAN', 'PVG'], ['DIS', 'ZHU'], ['DIS', 'QIB'], ['DIS', 'SHE'],
  ['DIS', 'CHO'], ['CHO', 'ZHU'], ['CHO', 'QIB'], ['CHO', 'SHE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
