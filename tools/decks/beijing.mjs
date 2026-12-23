// Beijing destination deck (Grand Tour plan). City deck under China. Not balanced yet.
// Day trips leave from Beijing Capital Airport (PEK) or the Dongzhimen bus station; trains go to Tianjin and Chengde.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BeijingDeck',
  title: 'Beijing',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.75, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  imperialAxis: [
    ['TSQ', 'Tiananmen Square', 0.5, 2, 'am'],
    ['FLG', 'Flag-raising at dawn', 0.5, 2, 'am'],
    ['MAO', 'Mao Mausoleum', 0.5, 2],
    ['NMC', 'National Museum of China', 0.5, 2],
    ['FBC', 'Forbidden City', 0.5, 3],
    ['JSH', 'Jingshan Park view', 0.5, 2],
    ['BEH', 'Beihai Park', 0.5, 3],
    ['DRU', 'Drum and Bell Towers', 0.5, 3],
    ['QIA', 'Qianmen Street', 0.5, 3],
    ['ZHO', 'Zhongshan Park', 0.5, 2],
  ],
  hutongs: [
    ['HOU', 'Houhai Lake bars', 0.5, 2, 'pm'],
    ['NLG', 'Nanluoguxiang', 0.5, 2],
    ['RIC', 'Hutong rickshaw tour', 0.5, 2],
    ['SIH', 'Siheyuan courtyard lunch', 0.5, 2],
    ['YDK', 'Yandai Xiejie', 0.5, 2],
    ['PRI', 'Prince Gong\'s Mansion', 0.5, 2],
  ],
  temples: [
    ['TOH', 'Temple of Heaven at dawn', 0.5, 2, 'am'],
    ['LAM', 'Lama Temple', 0.5, 2],
    ['CON', 'Confucius Temple and Imperial College', 0.5, 2],
    ['WTT', 'White Pagoda Temple', 0.5, 2],
    ['FYU', 'Fayuan Temple', 0.5, 2],
    ['NIU', 'Niujie Mosque', 0.5, 2],
  ],
  palacesAndParks: [
    ['SUM', 'Summer Palace', 0.5, 2],
    ['KUN', 'Kunming Lake boat', 0.5, 2],
    ['OSP', 'Old Summer Palace ruins', 0.5, 2],
    ['FRG', 'Fragrant Hills', 0.5, 2],
    ['BOT', 'Beijing Botanical Garden', 0.5, 2],
    ['ZOO', 'Beijing Zoo pandas', 0.5, 2],
  ],
  modernBeijing: [
    ['OLY', 'Bird\'s Nest and Water Cube', 0.5, 2, 'pm'],
    ['SNE', '798 Art District', 0.5, 2],
    ['CCT', 'CCTV Tower and Guomao', 0.5, 2],
    ['SAN', 'Sanlitun nightlife', 0.5, 2, 'pm'],
    ['NCP', 'National Centre for the Performing Arts', 0.5, 2, 'pm'],
    ['UNI', 'Universal Beijing', 1, 2],
  ],
  foodAndShows: [
    ['DUC', 'Peking duck dinner', 0.5, 2, 'pm'],
    ['WAN', 'Wangfujing snack street', 0.5, 2, 'pm'],
    ['OPE', 'Peking opera at Liyuan Theatre', 0.5, 2, 'pm'],
    ['KUF', 'Kung fu show', 0.5, 2, 'pm'],
    ['ACR', 'Chaoyang acrobatics', 0.5, 2, 'pm'],
    ['PAN', 'Panjiayuan antique market', 0.5, 2, 'am'],
    ['SLK', 'Silk Market', 0.5, 2],
    ['TEA', 'Maliandao tea street', 0.5, 2],
  ],
  greatWall: [
    ['MUT', 'Mutianyu with the toboggan', 1, 2],
    ['BAD', 'Badaling', 1, 2],
    ['JIN', 'Jinshanling to Simatai hike', 1, 2],
    ['JIA', 'Jiankou wild wall', 1, 2],
    ['GBW', 'Gubeikou water town', 1, 2],
  ],
  dayTrips: [
    ['MIN', 'Ming Tombs', 0.5, 2],
    ['SDS', 'Sacred Way', 0.5, 2],
    ['CDX', 'Cuandixia village', 1, 2],
    ['TJN', 'Tianjin', 1, 2],
    ['CHE', 'Chengde Mountain Resort', 1, 2],
    ['PEK', 'Beijing Capital Airport', 0.5, 3],
  ],
  transport: [
    ['$SUB', 'Beijing Subway', 0.5, 2],
    ['$BIK', 'Shared bike', 0.5, 2],
    ['$TOB', 'Mutianyu toboggan', 0.5, 2],
    ['$CRH', 'High-speed rail from Beijing South', 0.5, 2],
  ],
};

export const links = [
  // the imperial axis
  ['TSQ', 'FLG'], ['TSQ', 'MAO'], ['TSQ', 'NMC'], ['TSQ', 'FBC'], ['FBC', 'JSH'], ['JSH', 'BEH'], ['JSH', 'DRU'],
  ['QIA', 'TSQ'], ['ZHO', 'TSQ'],
  // hutongs and temples
  ['DRU', 'HOU'], ['HOU', 'NLG'], ['HOU', 'RIC'], ['RIC', 'SIH'], ['YDK', 'HOU'], ['PRI', 'HOU'], ['TOH', 'QIA'],
  ['LAM', 'CON'], ['LAM', 'NLG'], ['WTT', 'BEH'], ['FYU', 'NIU'], ['NIU', 'QIA'],
  // palaces, parks and modern Beijing
  ['SUM', 'KUN'], ['SUM', 'OSP'], ['OSP', 'FRG'], ['FRG', 'BOT'], ['ZOO', 'SUM'], ['ZOO', 'WTT'], ['OLY', 'LAM'],
  ['SNE', 'SAN'], ['CCT', 'SAN'], ['NCP', 'TSQ'], ['UNI', 'CCT'],
  // food, shows and markets
  ['DUC', 'QIA'], ['WAN', 'FBC'], ['WAN', 'DUC'], ['OPE', 'QIA'], ['KUF', 'CCT'], ['ACR', 'SAN'], ['PAN', 'TOH'],
  ['SLK', 'SAN'], ['TEA', 'NIU'],
  // the Great Wall and day trips
  ['MUT', 'JIA'], ['JIA', 'GBW'], ['GBW', 'JIN'], ['BAD', 'MIN'], ['MIN', 'SDS'], ['CDX', 'FRG'], ['CHE', 'JIN'],
  ['TJN', 'PEK'], ['PEK', 'SNE'], ['PEK', 'OLY'], ['MUT', 'PEK'], ['BAD', 'OLY'],
  // transport
  ['$SUB', 'TSQ'], ['$SUB', 'LAM'], ['$SUB', 'OLY'], ['$SUB', 'SUM'], ['$SUB', 'QIA'], ['$SUB', 'SAN'],
  ['$SUB', 'PEK'], ['$SUB', 'TOH'], ['$BIK', 'HOU'], ['$BIK', 'NLG'], ['$BIK', 'BEH'], ['$BIK', 'DRU'],
  ['$BIK', 'LAM'], ['$TOB', 'MUT'], ['$TOB', 'JIA'], ['$TOB', 'PEK'], ['$CRH', 'TJN'], ['$CRH', 'CHE'],
  ['$CRH', 'BAD'], ['$CRH', 'QIA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
