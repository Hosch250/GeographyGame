// Mongolia destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Ulaanbaatar's airport (UBN) is the hub; furgon vans cross the steppe, the Trans-Mongolian runs north-south, and flights reach the Gobi and the far west.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MongoliaDeck',
  title: 'Mongolia',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.76, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ulaanbaatar: [
    ['UBN', 'Chinggis Khaan Airport', 0.5, 4],
    ['SUK', 'Sükhbaatar Square', 0.5, 3],
    ['GAN', 'Gandan Monastery', 0.5, 3],
    ['CHO', 'Choijin Lama Temple', 0.5, 3],
    ['NMM', 'National Museum', 0.5, 3],
    ['ZAI', 'Zaisan Memorial', 0.5, 3],
    ['BOG', 'Bogd Khan Palace', 0.5, 3],
    ['STA', 'State Department Store', 0.5, 3],
    ['NAR', 'Naran Tuul black market', 0.5, 3],
    ['TUM', 'Tumen Ekh throat singing', 0.5, 3, 'pm'],
    ['KHU', 'Khuushuur and airag', 0.5, 3],
    ['HOT', 'Hot pot night', 0.5, 3, 'pm'],
  ],
  central: [
    ['CHG', 'Chinggis Khaan statue', 1, 4],
    ['TER', 'Gorkhi-Terelj', 1, 4],
    ['TUR', 'Turtle Rock', 0.5, 3],
    ['ARY', 'Aryapala meditation center', 0.5, 4],
    ['HUS', 'Hustai wild horses', 1, 4],
    ['ELS', 'Elsen Tasarkhai dunes', 1, 4],
    ['KHA', 'Kharkhorin', 1, 4],
    ['ERD', 'Erdene Zuu Monastery', 0.5, 3],
    ['ORK', 'Orkhon Valley', 1, 4],
    ['ORW', 'Orkhon waterfall', 1, 3],
    ['TOV', 'Tövkhön Monastery', 1, 3],
    ['TSE', 'Tsenkher hot springs', 1, 3],
    ['TSA', 'Tsetserleg', 1, 4],
    ['TEL', 'Terkhiin Tsagaan Lake', 1, 3],
    ['KHO', 'Khorgo volcano', 1, 3],
  ],
  gobi: [
    ['DAL', 'Dalanzadgad', 1, 3],
    ['YOL', 'Yolyn Am ice gorge', 1, 3],
    ['KHN', 'Khongoryn Els singing dunes', 1, 3],
    ['CAM', 'Bactrian camel ride', 0.5, 3],
    ['BAY', 'Flaming Cliffs at Bayanzag', 1, 3],
    ['DIN', 'Dinosaur fossils', 0.5, 3],
    ['TSU', 'Tsagaan Suvarga', 1, 3],
    ['BAG', 'Baga Gazriin Chuluu', 1, 3],
    ['KKE', 'Khamariin Khiid energy center', 1, 3],
    ['STR', 'Gobi stargazing', 0.5, 3, 'pm'],
  ],
  north: [
    ['KHS', 'Khövsgöl Lake', 1, 3],
    ['KHT', 'Khatgal', 1, 3],
    ['TRH', 'Tsaatan reindeer herders', 1, 3],
    ['AMA', 'Amarbayasgalant Monastery', 1, 3],
    ['UVS', 'Uvs Lake', 1, 3],
  ],
  west: [
    ['BAA', 'Bayan-Ölgii', 1, 3],
    ['EAG', 'Eagle hunters', 1, 3],
    ['GOL', 'Golden Eagle Festival', 1, 3],
    ['ALT', 'Altai Tavan Bogd', 1, 3],
    ['POT', 'Potanin Glacier', 1, 3],
    ['KHL', 'Khoton Lake', 1, 3],
    ['KAZ', 'Kazakh ger stay', 1, 3],
  ],
  east: [
    ['KHE', 'Khentii and Chinggis\' birthplace', 1, 3],
    ['DAD', 'Dadal', 1, 3],
    ['GAZ', 'Gazelle steppe', 1, 3],
  ],
  nomadLife: [
    ['GER', 'Ger homestay', 1, 3],
    ['NAA', 'Naadam festival', 1, 3],
    ['WRE', 'Wrestling', 0.5, 3],
    ['ARC', 'Archery', 0.5, 3],
    ['HRA', 'Horse racing', 0.5, 3],
    ['TSG', 'Tsagaan Sar', 1, 3],
    ['HRS', 'Horse trek', 1, 3],
  ],
  transport: [
    ['$RUS', 'Russian van (furgon)', 1, 3],
    ['$TRN', 'Trans-Mongolian train', 1, 3],
    ['$DOM', 'Domestic flight', 0.5, 3],
    ['$HRS', 'Horseback transfer', 1, 3],
  ],
};

export const links = [
  // Ulaanbaatar
  ['UBN', 'ZAI'], ['ZAI', 'BOG'], ['BOG', 'SUK'], ['SUK', 'NMM'], ['NMM', 'CHO'], ['CHO', 'SUK'], ['SUK', 'STA'],
  ['STA', 'GAN'], ['GAN', 'NAR'], ['TUM', 'SUK'], ['KHU', 'NAR'], ['HOT', 'STA'],
  // the centre
  ['SUK', 'CHG'], ['CHG', 'TER'], ['TER', 'TUR'], ['TUR', 'ARY'], ['UBN', 'HUS'], ['HUS', 'ELS'], ['ELS', 'KHA'],
  ['KHA', 'ERD'], ['ERD', 'ORK'], ['ORK', 'ORW'], ['ORW', 'TOV'], ['TOV', 'ERD'], ['KHA', 'TSE'], ['TSE', 'TSA'],
  ['TSA', 'TEL'], ['TEL', 'KHO'],
  // the Gobi
  ['UBN', 'BAG'], ['BAG', 'TSU'], ['TSU', 'DAL'], ['DAL', 'YOL'], ['YOL', 'KHN'], ['KHN', 'CAM'], ['DAL', 'BAY'],
  ['BAY', 'DIN'], ['KHN', 'STR'], ['KKE', 'BAG'],
  // the north
  ['TSA', 'KHT'], ['KHT', 'KHS'], ['KHS', 'TRH'], ['UBN', 'AMA'], ['UVS', 'KHT'],
  // the west and the east
  ['UVS', 'BAA'], ['BAA', 'EAG'], ['EAG', 'GOL'], ['BAA', 'ALT'], ['ALT', 'POT'], ['ALT', 'KHL'], ['KHL', 'KAZ'],
  ['CHG', 'KHE'], ['KHE', 'DAD'], ['DAD', 'GAZ'],
  // nomad life
  ['GER', 'HUS'], ['NAA', 'SUK'], ['TSG', 'GER'], ['HRS', 'TER'], ['WRE', 'NAA'], ['ARC', 'NAA'], ['HRA', 'NAA'],
  // transport
  ['$RUS', 'UBN'], ['$RUS', 'KHA'], ['$RUS', 'DAL'], ['$RUS', 'TSA'], ['$RUS', 'KHT'], ['$RUS', 'BAG'],
  ['$RUS', 'KHE'], ['$TRN', 'UBN'], ['$TRN', 'KKE'], ['$TRN', 'AMA'], ['$DOM', 'UBN'], ['$DOM', 'DAL'],
  ['$DOM', 'BAA'], ['$DOM', 'KHT'], ['$DOM', 'UVS'], ['$HRS', 'TER'], ['$HRS', 'ORK'], ['$HRS', 'KHS'],
  ['$HRS', 'TRH'], ['$HRS', 'ALT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
