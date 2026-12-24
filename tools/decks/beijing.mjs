// Beijing destination deck (Grand Tour plan). City deck under China. Not balanced yet.
// Day trips leave from Beijing Capital Airport (PEK) or the Dongzhimen bus station; trains go to Tianjin and Chengde.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BeijingDeck',
  title: 'Beijing',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.05, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  imperialAxis: [
    ['TSQ', 'Tiananmen Square', 0.5, 1, 'am'],
    ['FLG', 'Flag-raising at dawn', 0.5, 1, 'am'],
    ['MAO', 'Mao Mausoleum', 0.5, 2],
    ['NMC', 'National Museum of China', 0.5, 2],
    ['FBC', 'Forbidden City', 0.5, 2],
    ['JSH', 'Jingshan Park view', 0.5, 2],
    ['BEH', 'Beihai Park', 0.5, 2],
    ['DRU', 'Drum and Bell Towers', 0.5, 2],
    ['QIA', 'Qianmen Street', 0.5, 2],
    ['ZHO', 'Zhongshan Park', 0.5, 2],
  ],
  hutongs: [
    ['HOU', 'Houhai Lake bars', 0.5, 1, 'pm'],
    ['NLG', 'Nanluoguxiang', 0.5, 2],
    ['RIC', 'Hutong rickshaw tour', 0.5, 2],
    ['SIH', 'Siheyuan courtyard lunch', 0.5, 2],
    ['YDK', 'Yandai Xiejie', 0.5, 2],
    ['PRI', 'Prince Gong\'s Mansion', 0.5, 2],
    ['GLX', 'Guozijian Street', 0.5, 2],
  ],
  temples: [
    ['TOH', 'Temple of Heaven at dawn', 0.5, 1, 'am'],
    ['LAM', 'Lama Temple', 0.5, 2],
    ['CON', 'Confucius Temple and Imperial College', 0.5, 2],
    ['WTT', 'White Pagoda Temple', 0.5, 2],
    ['FYU', 'Fayuan Temple', 0.5, 1],
    ['NIU', 'Niujie Mosque', 0.5, 2],
    ['DZS', 'Dongyue Temple', 0.5, 2],
  ],
  palacesAndParks: [
    ['SUM', 'Summer Palace', 0.5, 2],
    ['KUN', 'Kunming Lake boat', 0.5, 1],
    ['OSP', 'Old Summer Palace ruins', 0.5, 1],
    ['FRG', 'Fragrant Hills', 0.5, 2],
    ['BOT', 'Beijing Botanical Garden', 0.5, 1],
    ['ZOO', 'Beijing Zoo pandas', 0.5, 2],
  ],
  modernBeijing: [
    ['OLY', 'Bird\'s Nest and Water Cube', 0.5, 1, 'pm'],
    ['SNE', '798 Art District', 0.5, 2],
    ['CCT', 'CCTV Tower and Guomao', 0.5, 1],
    ['SAN', 'Sanlitun nightlife', 0.5, 1, 'pm'],
    ['NCP', 'National Centre for the Performing Arts', 0.5, 1, 'pm'],
    ['UNI', 'Universal Beijing', 1, 1],
    ['CAP', 'Capital Museum', 0.5, 2],
  ],
  foodAndShows: [
    ['DUC', 'Peking duck dinner', 0.5, 1, 'pm'],
    ['WAN', 'Wangfujing snack street', 0.5, 1, 'pm'],
    ['OPE', 'Peking opera at Liyuan Theatre', 0.5, 1, 'pm'],
    ['KUF', 'Kung fu show', 0.5, 1, 'pm'],
    ['ACR', 'Chaoyang acrobatics', 0.5, 1, 'pm'],
    ['PAN', 'Panjiayuan antique market', 0.5, 1, 'am'],
    ['SLK', 'Silk Market', 0.5, 2],
    ['TEA', 'Maliandao tea street', 0.5, 2],
    ['GHJ', 'Guijie hotpot street', 0.5, 1],
  ],
  greatWall: [
    ['MUT', 'Mutianyu with the toboggan', 1, 1],
    ['BAD', 'Badaling', 1, 2],
    ['JIN', 'Jinshanling to Simatai hike', 1, 1],
    ['JIA', 'Jiankou wild wall', 1, 1],
    ['GBW', 'Gubeikou water town', 1, 1],
  ],
  dayTrips: [
    ['MIN', 'Ming Tombs', 0.5, 1],
    ['SDS', 'Sacred Way', 0.5, 1],
    ['CDX', 'Cuandixia village', 1, 1],
    ['TJN', 'Tianjin', 1, 1],
    ['CHE', 'Chengde Mountain Resort', 1, 1],
    ['PEK', 'Beijing Capital Airport', 0.5, 2],
    ['SHH', 'Shidu karst gorge', 1, 1],
    ['PYO', 'Pingyao', 1, 1],
  ],
  transport: [
    ['$L1', 'Subway line 1', 0.5, 2],
    ['$L2', 'Subway loop line 2', 0.5, 1],
    ['$L5', 'Subway line 5', 0.5, 2],
    ['$L4', 'Subway line 4', 0.5, 2],
    ['$L10', 'Subway line 10', 0.5, 2],
    ['$BIK', 'Bike share through the hutongs', 0.5, 2],
    ['$WHB', 'Bus to the Western Hills', 0.5, 1],
    ['$AEX', 'Airport Express', 0.5, 1],
    ['$MTB', 'Bus to the Ming Tombs', 0.5, 1],
    ['$WLB', 'Great Wall bus', 0.5, 1],
    ['$S2', 'S2 train to Badaling', 0.5, 1],
    ['$CRH', 'High-speed rail east', 0.5, 1],
    ['$CRW', 'High-speed rail west', 0.5, 1],
    ['$MTN', 'Bus to the western mountains', 0.5, 1],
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
  // retune: transport lines and new links
  
  
  
  
  // retune: transport lines and new links
  ['$L1', 'imperialAxis'], ['$L1', 'CAP'], ['$L1', 'WAN'], ['$L2', 'QIA'], ['$L2', 'LAM'], ['$L2', 'CON'], ['$L2', 'GLX'],
  ['$L2', 'DRU'], ['$L2', 'DZS'], ['$L5', 'LAM'], ['$L5', 'TOH'], ['$L5', 'GHJ'], ['$L5', 'foodAndShows'], ['$L4', 'ZOO'],
  ['$L4', 'SUM'], ['$L4', 'OSP'], ['$L4', 'imperialAxis'], ['$L10', 'modernBeijing'], ['$L10', 'SAN'], ['$L10', 'PAN'], ['$L10', 'DZS'],
  ['$BIK', 'hutongs'], ['$BIK', 'BEH'], ['$BIK', 'DRU'], ['$BIK', 'JSH'], ['$WHB', 'SUM'], ['$WHB', 'FRG'], ['$WHB', 'BOT'],
  ['$AEX', 'PEK'], ['$AEX', 'DZS'], ['$AEX', 'SAN'], ['$MTB', 'DRU'], ['$MTB', 'MIN'], ['$MTB', 'SDS'], ['$WLB', 'DRU'],
  ['$WLB', 'MUT'], ['$WLB', 'JIA'], ['$WLB', 'GBW'], ['$WLB', 'JIN'], ['$S2', 'DRU'], ['$S2', 'BAD'], ['$CRH', 'TSQ'],
  ['$CRH', 'TJN'], ['$CRH', 'CHE'], ['$CRW', 'CAP'], ['$CRW', 'PYO'], ['$MTN', 'CAP'], ['$MTN', 'CDX'], ['$MTN', 'SHH'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['PYO', 'MIN'], ['PYO', 'SDS'], ['PYO', 'CDX'], ['PYO', 'TJN'], ['PYO', 'CHE'], ['PYO', 'MUT'], ['PYO', 'BAD'], ['PYO', 'JIN'],
  ['PYO', 'JIA'], ['PYO', 'GBW'], ['SHH', 'MIN'], ['SHH', 'SDS'], ['SHH', 'TJN'], ['SHH', 'CHE'], ['SHH', 'MUT'], ['SHH', 'BAD'],
  ['SHH', 'JIN'], ['SHH', 'JIA'], ['SHH', 'GBW'], ['CHE', 'MIN'], ['CHE', 'SDS'], ['CHE', 'CDX'], ['CHE', 'BAD'], ['CHE', 'TJN'],
  ['TJN', 'CDX'], ['TJN', 'MUT'], ['TJN', 'JIA'], ['TJN', 'GBW'], ['TJN', 'JIN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
