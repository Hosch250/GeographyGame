// Mongolia destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Ulaanbaatar's airport (UBN) is the hub; furgon vans cross the steppe, the Trans-Mongolian runs north-south, and flights reach the Gobi and the far west.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MongoliaDeck',
  title: 'Mongolia',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 4.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ulaanbaatar: [
    ['UBN', 'Chinggis Khaan Airport', 0.5, 2],
    ['SUK', 'Sükhbaatar Square', 0.5, 2],
    ['GAN', 'Gandan Monastery', 0.5, 2],
    ['CHO', 'Choijin Lama Temple', 0.5, 2],
    ['NMM', 'National Museum', 0.5, 2],
    ['ZAI', 'Zaisan Memorial', 0.5, 2],
    ['BOG', 'Bogd Khan Palace', 0.5, 2],
    ['STA', 'State Department Store', 0.5, 2],
    ['NAR', 'Naran Tuul black market', 0.5, 2],
    ['TUM', 'Tumen Ekh throat singing', 0.5, 2, 'pm'],
    ['KHU', 'Khuushuur and airag', 0.5, 2],
    ['HOT', 'Hot pot night', 0.5, 2, 'pm'],
  ],
  central: [
    ['CHG', 'Chinggis Khaan statue', 1, 2],
    ['TER', 'Gorkhi-Terelj', 1, 2],
    ['TUR', 'Turtle Rock', 0.5, 2],
    ['ARY', 'Aryapala meditation center', 0.5, 2],
    ['HUS', 'Hustai wild horses', 1, 2],
    ['ELS', 'Elsen Tasarkhai dunes', 1, 2],
    ['KHA', 'Kharkhorin', 1, 2],
    ['ERD', 'Erdene Zuu Monastery', 0.5, 2],
    ['ORK', 'Orkhon Valley', 1, 2],
    ['ORW', 'Orkhon waterfall', 1, 2],
    ['TOV', 'Tövkhön Monastery', 1, 2],
    ['TSE', 'Tsenkher hot springs', 1, 2],
    ['TSA', 'Tsetserleg', 1, 2],
    ['TEL', 'Terkhiin Tsagaan Lake', 1, 2],
    ['KHO', 'Khorgo volcano', 1, 2],
  ],
  gobi: [
    ['DAL', 'Dalanzadgad', 1, 2],
    ['YOL', 'Yolyn Am ice gorge', 1, 2],
    ['KHN', 'Khongoryn Els singing dunes', 1, 2],
    ['CAM', 'Bactrian camel ride', 0.5, 2],
    ['BAY', 'Flaming Cliffs at Bayanzag', 1, 2],
    ['DIN', 'Dinosaur fossils', 0.5, 2],
    ['TSU', 'Tsagaan Suvarga', 1, 2],
    ['BAG', 'Baga Gazriin Chuluu', 1, 2],
    ['KKE', 'Khamariin Khiid energy center', 1, 2],
    ['STR', 'Gobi stargazing', 0.5, 2, 'pm'],
  ],
  north: [
    ['KHS', 'Khövsgöl Lake', 1, 2],
    ['KHT', 'Khatgal', 1, 2],
    ['TRH', 'Tsaatan reindeer herders', 1, 2],
    ['AMA', 'Amarbayasgalant Monastery', 1, 2],
    ['UVS', 'Uvs Lake', 1, 2],
  ],
  west: [
    ['BAA', 'Bayan-Ölgii', 1, 2],
    ['EAG', 'Eagle hunters', 1, 2],
    ['GOL', 'Golden Eagle Festival', 1, 2],
    ['ALT', 'Altai Tavan Bogd', 1, 2],
    ['POT', 'Potanin Glacier', 1, 2],
    ['KHL', 'Khoton Lake', 1, 2],
    ['KAZ', 'Kazakh ger stay', 1, 2],
  ],
  east: [
    ['KHE', 'Khentii and Chinggis\' birthplace', 1, 2],
    ['DAD', 'Dadal', 1, 2],
    ['GAZ', 'Gazelle steppe', 1, 1],
  ],
  nomadLife: [
    ['GER', 'Ger homestay', 1, 2],
    ['NAA', 'Naadam festival', 1, 1],
    ['WRE', 'Wrestling', 0.5, 2],
    ['ARC', 'Archery', 0.5, 2],
    ['HRA', 'Horse racing', 0.5, 2],
    ['TSG', 'Tsagaan Sar', 1, 1],
    ['HRS', 'Horse trek', 1, 2],
  ],
  transport: [
    ['$RUS', 'Russian van (furgon)', 1, 2],
    ['$TRN', 'Trans-Mongolian train', 1, 2],
    ['$DOM', 'Domestic flight', 0.5, 2],
    ['$HRS', 'Horseback transfer', 1, 2],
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
