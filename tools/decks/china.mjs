// China destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Beijing (PEK), Xi'an (XIY), Shanghai (PVG) and Chengdu (CTU) are the hubs; high-speed rail and domestic flights join the rest.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChinaDeck',
  title: 'China',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  beijing: [
    ['PEK', 'Beijing Capital Airport', 0.5, 2],
    ['FBC', 'Forbidden City', 0.5, 2],
    ['TSQ', 'Tiananmen Square', 0.5, 2, 'am'],
    ['TOH', 'Temple of Heaven', 0.5, 2, 'am'],
    ['SUM', 'Summer Palace', 0.5, 2],
    ['HUT', 'Hutong rickshaw', 0.5, 2],
    ['DUC', 'Peking duck', 0.5, 2, 'pm'],
    ['MUT', 'Great Wall at Mutianyu', 1, 2],
    ['JIN', 'Great Wall at Jinshanling', 1, 2],
  ],
  north: [
    ['PIN', 'Pingyao', 1, 2],
    ['DAT', 'Datong\'s Yungang Grottoes', 1, 2],
    ['HAN', 'Hanging Temple', 1, 2],
    ['CHE', 'Chengde', 1, 2],
    ['HAR', 'Harbin Ice Festival', 1, 2],
  ],
  xiAnAndTheCentre: [
    ['XIY', 'Xi\'an Airport', 0.5, 2],
    ['TER', 'Terracotta Army', 1, 2],
    ['XWL', 'Xi\'an city walls', 0.5, 2],
    ['MUQ', 'Xi\'an Muslim Quarter', 0.5, 2, 'pm'],
    ['HUS', 'Mount Hua', 1, 2],
    ['SHA', 'Shaolin Temple', 1, 2],
    ['LON', 'Longmen Grottoes', 1, 2],
    ['ZHA', 'Zhangjiajie\'s floating peaks', 1, 2],
    ['TIA', 'Tianmen Mountain', 1, 2],
    ['WUD', 'Wudang Mountains', 1, 2],
  ],
  shanghaiAndTheEast: [
    ['PVG', 'Shanghai Pudong Airport', 0.5, 2],
    ['BUN', 'The Bund', 0.5, 2, 'pm'],
    ['SHT', 'Shanghai Tower', 0.5, 2],
    ['YUG', 'Yu Garden', 0.5, 2],
    ['FRC', 'French Concession', 0.5, 2],
    ['SUZ', 'Suzhou gardens', 1, 2],
    ['HZW', 'Hangzhou\'s West Lake', 1, 2],
    ['LGJ', 'Longjing tea fields', 0.5, 2],
    ['WUZ', 'Wuzhen water town', 1, 2],
    ['HUA', 'Huangshan', 1, 2],
    ['HON', 'Hongcun village', 1, 2],
    ['NAN', 'Nanjing', 1, 2],
  ],
  south: [
    ['HKG', 'Hong Kong', 1, 2],
    ['MAC', 'Macau', 1, 2],
    ['GZH', 'Guangzhou dim sum', 1, 2],
    ['GUI', 'Guilin', 1, 2],
    ['LIR', 'Li River cruise', 1, 2],
    ['YAN', 'Yangshuo', 1, 2],
    ['LJR', 'Longji rice terraces', 1, 2],
    ['XIA', 'Xiamen and Gulangyu', 1, 2],
    ['TUL', 'Fujian tulou', 1, 2],
    ['SAN', 'Sanya beaches', 1, 2],
  ],
  southwest: [
    ['CTU', 'Chengdu Airport', 0.5, 2],
    ['PAN', 'Chengdu panda base', 0.5, 2, 'am'],
    ['HOT', 'Sichuan hot pot', 0.5, 2, 'pm'],
    ['LSB', 'Leshan Giant Buddha', 1, 2],
    ['EMS', 'Mount Emei', 1, 2],
    ['JZG', 'Jiuzhaigou', 1, 2],
    ['CQG', 'Chongqing', 1, 2],
    ['YTZ', 'Yangtze cruise and the Three Gorges', 1, 2],
    ['LIJ', 'Lijiang', 1, 2],
    ['TLG', 'Tiger Leaping Gorge', 1, 2],
    ['DAL', 'Dali', 1, 2],
    ['SHG', 'Shangri-La', 1, 2],
    ['STF', 'Stone Forest', 1, 2],
    ['YUA', 'Yuanyang terraces', 1, 2],
  ],
  west: [
    ['LHA', 'Lhasa\'s Potala Palace', 1, 2],
    ['KAS', 'Kashgar', 1, 2],
    ['DUN', 'Dunhuang\'s Mogao Caves', 1, 2],
    ['ZYD', 'Zhangye rainbow mountains', 1, 2],
  ],
  transport: [
    ['$CRH', 'High-speed rail', 0.5, 2],
    ['$SLP', 'Sleeper train', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$MGL', 'Shanghai maglev', 0.5, 2],
    ['$QTR', 'Qinghai–Tibet railway', 0.5, 2],
  ],
};

export const links = [
  // Beijing and the north
  ['PEK', 'FBC'], ['FBC', 'TSQ'], ['TSQ', 'TOH'], ['FBC', 'HUT'], ['HUT', 'DUC'], ['SUM', 'FBC'], ['MUT', 'PEK'],
  ['JIN', 'CHE'], ['CHE', 'PEK'], ['PIN', 'DAT'], ['DAT', 'HAN'], ['PIN', 'XIY'], ['HAR', 'PEK'], ['DAT', 'PEK'],
  // Xi'an and the centre
  ['XIY', 'TER'], ['XIY', 'XWL'], ['XWL', 'MUQ'], ['HUS', 'XIY'], ['SHA', 'LON'], ['LON', 'HUS'], ['ZHA', 'TIA'],
  ['WUD', 'HUS'], ['ZHA', 'WUD'],
  // Shanghai and the east
  ['PVG', 'BUN'], ['BUN', 'SHT'], ['BUN', 'YUG'], ['YUG', 'FRC'], ['SUZ', 'PVG'], ['HZW', 'LGJ'], ['HZW', 'SUZ'],
  ['WUZ', 'SUZ'], ['WUZ', 'HZW'], ['HUA', 'HON'], ['HUA', 'HZW'], ['NAN', 'SUZ'], ['NAN', 'PEK'],
  // the south
  ['HKG', 'MAC'], ['HKG', 'GZH'], ['GZH', 'GUI'], ['GUI', 'LIR'], ['LIR', 'YAN'], ['GUI', 'LJR'], ['XIA', 'TUL'],
  ['XIA', 'HZW'], ['SAN', 'GZH'],
  // the southwest and the west
  ['CTU', 'PAN'], ['CTU', 'HOT'], ['LSB', 'EMS'], ['CTU', 'LSB'], ['CTU', 'JZG'], ['CQG', 'CTU'], ['CQG', 'YTZ'],
  ['YTZ', 'WUD'], ['LIJ', 'TLG'], ['TLG', 'SHG'], ['LIJ', 'DAL'], ['DAL', 'STF'], ['STF', 'YUA'], ['YUA', 'GUI'],
  ['CTU', 'LIJ'], ['LHA', 'CTU'], ['DUN', 'ZYD'], ['ZYD', 'XIY'], ['KAS', 'DUN'],
  // transport
  ['$CRH', 'PEK'], ['$CRH', 'XIY'], ['$CRH', 'PVG'], ['$CRH', 'CTU'], ['$CRH', 'GZH'], ['$CRH', 'GUI'],
  ['$CRH', 'HZW'], ['$CRH', 'SUZ'], ['$CRH', 'NAN'], ['$CRH', 'CQG'], ['$CRH', 'HKG'], ['$SLP', 'PEK'],
  ['$SLP', 'XIY'], ['$SLP', 'DUN'], ['$SLP', 'KAS'], ['$SLP', 'LIJ'], ['$SLP', 'PIN'], ['$FLT', 'PEK'],
  ['$FLT', 'XIY'], ['$FLT', 'PVG'], ['$FLT', 'CTU'], ['$FLT', 'HKG'], ['$FLT', 'LHA'], ['$FLT', 'KAS'],
  ['$FLT', 'SAN'], ['$FLT', 'ZHA'], ['$FLT', 'GUI'], ['$MGL', 'PVG'], ['$MGL', 'BUN'], ['$QTR', 'XIY'],
  ['$QTR', 'LHA'], ['$QTR', 'ZYD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
