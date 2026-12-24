// China destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Beijing (PEK), Xi'an (XIY), Shanghai (PVG) and Chengdu (CTU) are the hubs; high-speed rail and domestic flights join the rest.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChinaDeck',
  title: 'China',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.67, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  beijing: [
    ['PEK', 'Beijing Capital Airport', 0.5, 1],
    ['FBC', 'Forbidden City', 0.5, 1],
    ['TSQ', 'Tiananmen Square', 0.5, 1, 'am'],
    ['TOH', 'Temple of Heaven', 0.5, 1, 'am'],
    ['SUM', 'Summer Palace', 0.5, 1],
    ['HUT', 'Hutong rickshaw', 0.5, 1],
    ['DUC', 'Peking duck', 0.5, 1, 'pm'],
    ['MUT', 'Great Wall at Mutianyu', 1, 1],
    ['JIN', 'Great Wall at Jinshanling', 1, 1],
    ['LAM', 'Lama Temple', 0.5, 1],
  ],
  north: [
    ['PIN', 'Pingyao', 1, 1],
    ['DAT', 'Datong\'s Yungang Grottoes', 1, 1],
    ['HAN', 'Hanging Temple', 1, 1],
    ['CHE', 'Chengde', 1, 1],
    ['HAR', 'Harbin Ice Festival', 1, 1],
  ],
  xiAnAndTheCentre: [
    ['XIY', 'Xi\'an Airport', 0.5, 1],
    ['TER', 'Terracotta Army', 1, 1],
    ['XWL', 'Xi\'an city walls', 0.5, 1],
    ['MUQ', 'Xi\'an Muslim Quarter', 0.5, 1, 'pm'],
    ['HUS', 'Mount Hua', 1, 1],
    ['SHA', 'Shaolin Temple', 1, 1],
    ['LON', 'Longmen Grottoes', 1, 1],
    ['ZHA', 'Zhangjiajie\'s floating peaks', 1, 1],
    ['TIA', 'Tianmen Mountain', 1, 1],
    ['WUD', 'Wudang Mountains', 1, 1],
    ['BWG', 'Big Wild Goose Pagoda', 0.5, 1],
  ],
  shanghaiAndTheEast: [
    ['PVG', 'Shanghai Pudong Airport', 0.5, 1],
    ['BUN', 'The Bund', 0.5, 1, 'pm'],
    ['SHT', 'Shanghai Tower', 0.5, 1],
    ['YUG', 'Yu Garden', 0.5, 1],
    ['FRC', 'French Concession', 0.5, 1],
    ['SUZ', 'Suzhou gardens', 1, 1],
    ['HZW', 'Hangzhou\'s West Lake', 1, 1],
    ['LGJ', 'Longjing tea fields', 0.5, 1],
    ['WUZ', 'Wuzhen water town', 1, 1],
    ['HUA', 'Huangshan', 1, 1],
    ['HON', 'Hongcun village', 1, 1],
    ['NAN', 'Nanjing', 1, 1],
    ['ZJJ', 'Zhujiajiao water town', 0.5, 1],
  ],
  south: [
    ['HKG', 'Hong Kong', 1, 1],
    ['MAC', 'Macau', 1, 1],
    ['GZH', 'Guangzhou dim sum', 1, 1],
    ['GUI', 'Guilin', 1, 1],
    ['LIR', 'Li River cruise', 1, 1],
    ['YAN', 'Yangshuo', 1, 1],
    ['LJR', 'Longji rice terraces', 1, 1],
    ['XIA', 'Xiamen and Gulangyu', 1, 1],
    ['TUL', 'Fujian tulou', 1, 1],
    ['SAN', 'Sanya beaches', 1, 1],
    ['KAI', 'Kaiping diaolou', 1, 1],
  ],
  southwest: [
    ['CTU', 'Chengdu Airport', 0.5, 1],
    ['PAN', 'Chengdu panda base', 0.5, 1, 'am'],
    ['HOT', 'Sichuan hot pot', 0.5, 1, 'pm'],
    ['LSB', 'Leshan Giant Buddha', 1, 1],
    ['EMS', 'Mount Emei', 1, 1],
    ['JZG', 'Jiuzhaigou', 1, 1],
    ['CQG', 'Chongqing', 1, 1],
    ['YTZ', 'Yangtze cruise and the Three Gorges', 1, 1],
    ['LIJ', 'Lijiang', 1, 1],
    ['TLG', 'Tiger Leaping Gorge', 1, 1],
    ['DAL', 'Dali', 1, 1],
    ['SHG', 'Shangri-La', 1, 1],
    ['STF', 'Stone Forest', 1, 1],
    ['YUA', 'Yuanyang terraces', 1, 1],
    ['DAZ', 'Dazu rock carvings', 1, 1],
    ['DAN', 'Danba Tibetan villages', 1, 1],
    ['JLS', 'Jinli Street', 0.5, 1, 'pm'],
  ],
  west: [
    ['LHA', 'Lhasa\'s Potala Palace', 1, 1],
    ['KAS', 'Kashgar', 1, 1],
    ['DUN', 'Dunhuang\'s Mogao Caves', 1, 1],
    ['ZYD', 'Zhangye rainbow mountains', 1, 1],
    ['KNS', 'Kanas Lake', 1, 1],
  ],
  transport: [
    ['$MGL', 'Shanghai maglev', 0.5, 1],
    ['$QTR', 'Qinghai–Tibet railway', 0.5, 1],
    ['$HBS', 'HSR Beijing–Shanghai', 0.5, 1],
    ['$HBX', 'HSR Beijing–Xi\'an–Chengdu', 0.5, 1],
    ['$HBG', 'HSR Beijing–Guangzhou–Hong Kong', 0.5, 1],
    ['$SHX', 'Sleeper along the Hexi Corridor', 0.5, 1],
    ['$SPY', 'Sleeper to Pingyao', 0.5, 1],
    ['$FCL', 'Flight Chengdu–Lhasa', 0.5, 1],
    ['$FSY', 'Flight to Sanya', 0.5, 1],
    ['$YHS', 'Yunnan HSR Kunming–Dali–Lijiang', 0.5, 1],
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
  
  
  ['$MGL', 'PVG'], ['$MGL', 'BUN'], ['$QTR', 'XIY'],
  ['$QTR', 'LHA'], ['$QTR', 'ZYD'],
  // retune: transport lines and new links
  ['$HBS', 'beijing'], ['$HBS', 'shanghaiAndTheEast'], ['$HBX', 'beijing'], ['$HBX', 'xiAnAndTheCentre'], ['$HBX', 'CTU'], ['$HBX', 'PAN'], ['$HBX', 'HOT'],
  ['$HBX', 'LSB'], ['$HBX', 'EMS'], ['$HBX', 'JZG'], ['$HBX', 'CQG'], ['$HBX', 'YTZ'], ['$HBX', 'DAZ'], ['$HBX', 'DAN'],
  ['$HBX', 'JLS'], ['$HBG', 'beijing'], ['$HBG', 'south'], ['$SHX', 'xiAnAndTheCentre'], ['$SHX', 'west'], ['$SPY', 'beijing'], ['$SPY', 'north'],
  ['$FCL', 'CTU'], ['$FCL', 'LHA'], ['$FSY', 'PEK'], ['$FSY', 'SAN'], ['$YHS', 'STF'], ['$YHS', 'DAL'], ['$YHS', 'LIJ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['LIJ', 'CTU'], ['LIJ', 'PAN'], ['LIJ', 'HOT'], ['LIJ', 'LSB'], ['LIJ', 'EMS'], ['LIJ', 'JZG'], ['LIJ', 'CQG'], ['LIJ', 'YTZ'],
  ['LIJ', 'DAZ'], ['LIJ', 'DAN'], ['LIJ', 'JLS'], ['DAL', 'CTU'], ['DAL', 'PAN'], ['DAL', 'HOT'], ['DAL', 'LSB'], ['DAL', 'EMS'],
  ['DAL', 'JZG'], ['DAL', 'CQG'], ['DAL', 'YTZ'], ['DAL', 'DAZ'], ['DAL', 'DAN'], ['DAL', 'JLS'], ['SHG', 'CTU'], ['SHG', 'PAN'],
  ['SHG', 'HOT'], ['SHG', 'LSB'], ['SHG', 'EMS'], ['SHG', 'JZG'], ['SHG', 'CQG'], ['SHG', 'YTZ'], ['SHG', 'DAZ'], ['SHG', 'DAN'],
  ['SHG', 'JLS'], ['TLG', 'CTU'], ['TLG', 'PAN'], ['TLG', 'HOT'], ['TLG', 'LSB'], ['TLG', 'EMS'], ['TLG', 'JZG'], ['TLG', 'CQG'],
  ['TLG', 'YTZ'], ['TLG', 'DAZ'], ['TLG', 'DAN'], ['TLG', 'JLS'], ['STF', 'CTU'], ['STF', 'PAN'], ['STF', 'HOT'], ['STF', 'LSB'],
  ['STF', 'EMS'], ['STF', 'JZG'], ['STF', 'CQG'], ['STF', 'YTZ'], ['STF', 'DAZ'], ['STF', 'DAN'], ['STF', 'JLS'], ['YUA', 'CTU'],
  ['YUA', 'PAN'], ['YUA', 'HOT'], ['YUA', 'LSB'], ['YUA', 'EMS'], ['YUA', 'JZG'], ['YUA', 'CQG'], ['YUA', 'YTZ'], ['YUA', 'DAZ'],
  ['YUA', 'DAN'], ['YUA', 'JLS'], ['STF', 'LIJ'], ['STF', 'DAL'], ['STF', 'SHG'], ['STF', 'TLG'], ['YUA', 'LIJ'], ['YUA', 'DAL'],
  ['YUA', 'SHG'], ['YUA', 'TLG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
