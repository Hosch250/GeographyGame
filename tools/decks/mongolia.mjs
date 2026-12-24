// Mongolia destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Ulaanbaatar's airport (UBN) is the hub; furgon vans cross the steppe, the Trans-Mongolian runs north-south, and flights reach the Gobi and the far west.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MongoliaDeck',
  title: 'Mongolia',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.70, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ulaanbaatar: [
    ['UBN', 'Chinggis Khaan Airport', 0.5, 2],
    ['SUK', 'Sükhbaatar Square', 0.5, 1],
    ['GAN', 'Gandan Monastery', 0.5, 1],
    ['CHO', 'Choijin Lama Temple', 0.5, 1],
    ['NMM', 'National Museum', 0.5, 1],
    ['ZAI', 'Zaisan Memorial', 0.5, 1],
    ['BOG', 'Bogd Khan Palace', 0.5, 1],
    ['STA', 'State Department Store', 0.5, 1],
    ['NAR', 'Naran Tuul black market', 0.5, 1],
    ['TUM', 'Tumen Ekh throat singing', 0.5, 1, 'pm'],
    ['KHU', 'Khuushuur and airag', 0.5, 1],
    ['HOT', 'Hot pot night', 0.5, 1, 'pm'],
    ['DMU', 'Central Museum of Mongolian Dinosaurs', 0.5, 1],
    ['ZFA', 'Zanabazar Fine Arts Museum', 0.5, 1],
  ],
  central: [
    ['CHG', 'Chinggis Khaan statue', 1, 1],
    ['TER', 'Gorkhi-Terelj', 1, 1],
    ['TUR', 'Turtle Rock', 0.5, 1],
    ['ARY', 'Aryapala meditation center', 0.5, 1],
    ['HUS', 'Hustai wild horses', 1, 1],
    ['ELS', 'Elsen Tasarkhai dunes', 1, 1],
    ['KHA', 'Kharkhorin', 1, 1],
    ['ERD', 'Erdene Zuu Monastery', 0.5, 1],
    ['ORK', 'Orkhon Valley', 1, 1],
    ['ORW', 'Orkhon waterfall', 1, 1],
    ['TOV', 'Tövkhön Monastery', 1, 1],
    ['TSE', 'Tsenkher hot springs', 1, 1],
    ['TSA', 'Tsetserleg', 1, 1],
    ['TEL', 'Terkhiin Tsagaan Lake', 1, 1],
    ['KHO', 'Khorgo volcano', 1, 1],
    ['KKH', 'Khögnö Khan mountain', 0.5, 1],
    ['OGI', 'Ögii Lake', 0.5, 1],
    ['KHB', 'Kharbukh Balgas ruins', 0.5, 1],
  ],
  gobi: [
    ['DAL', 'Dalanzadgad', 1, 1],
    ['YOL', 'Yolyn Am ice gorge', 1, 1],
    ['KHN', 'Khongoryn Els singing dunes', 1, 1],
    ['CAM', 'Bactrian camel ride', 0.5, 1],
    ['BAY', 'Flaming Cliffs at Bayanzag', 1, 1],
    ['DIN', 'Dinosaur fossils', 0.5, 1],
    ['TSU', 'Tsagaan Suvarga', 1, 1],
    ['BAG', 'Baga Gazriin Chuluu', 1, 1],
    ['KKE', 'Khamariin Khiid energy center', 1, 1],
    ['STR', 'Gobi stargazing', 0.5, 1, 'pm'],
    ['IKH', 'Ikh Nart reserve', 0.5, 1],
  ],
  north: [
    ['KHS', 'Khövsgöl Lake', 1, 1],
    ['KHT', 'Khatgal', 1, 1],
    ['TRH', 'Tsaatan reindeer herders', 1, 1],
    ['AMA', 'Amarbayasgalant Monastery', 1, 1],
    ['UVS', 'Uvs Lake', 1, 1],
    ['DKV', 'Darkhad Valley', 1, 1],
  ],
  west: [
    ['BAA', 'Bayan-Ölgii', 1, 1],
    ['EAG', 'Eagle hunters', 1, 1],
    ['GOL', 'Golden Eagle Festival', 1, 1],
    ['ALT', 'Altai Tavan Bogd', 1, 1],
    ['POT', 'Potanin Glacier', 1, 1],
    ['KHL', 'Khoton Lake', 1, 1],
    ['KAZ', 'Kazakh ger stay', 1, 1],
    ['TSB', 'Tsambagarav mountain', 1, 1],
  ],
  east: [
    ['KHE', 'Khentii and Chinggis\' birthplace', 1, 1],
    ['DAD', 'Dadal', 1, 1],
    ['GAZ', 'Gazelle steppe', 1, 1],
  ],
  nomadLife: [
    ['GER', 'Ger homestay', 1, 1],
    ['NAA', 'Naadam festival', 1, 1],
    ['WRE', 'Wrestling', 0.5, 1],
    ['ARC', 'Archery', 0.5, 1],
    ['HRA', 'Horse racing', 0.5, 1],
    ['TSG', 'Tsagaan Sar', 1, 1],
    ['HRS', 'Horse trek', 1, 1],
    ['FEL', 'Felt-making with a herding family', 0.5, 1],
  ],
  transport: [
    ['$TRN', 'Trans-Mongolian train', 1, 1],
    ['$DOM', 'Domestic flight', 0.5, 1],
    ['$HRS', 'Horseback transfer', 1, 1],
    ['$JOR', 'Jeep across the Orkhon', 1, 1],
    ['$FKH', 'Furgon to Khövsgöl', 1, 1],
    ['$FKK', 'Furgon to Kharkhorin', 1, 2],
    ['$FGO', 'Furgon to the Gobi', 1, 2],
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
  ['$TRN', 'UBN'], ['$TRN', 'KKE'], ['$TRN', 'AMA'], ['$DOM', 'UBN'], ['$DOM', 'DAL'],
  ['$DOM', 'BAA'], ['$DOM', 'KHT'], ['$DOM', 'UVS'], ['$HRS', 'TER'], ['$HRS', 'ORK'], ['$HRS', 'KHS'],
  ['$HRS', 'TRH'], ['$HRS', 'ALT'],
  // retune: transport lines and new links
  ['$JOR', 'KHA'], ['$JOR', 'TSE'],
  // retune: transport lines and new links
  ['$FKH', 'ulaanbaatar'], ['$FKH', 'AMA'], ['$FKH', 'KHS'], ['$FKH', 'KHT'], ['$FKK', 'ulaanbaatar'], ['$FKK', 'ELS'], ['$FKK', 'KHA'],
  ['$FKK', 'ERD'], ['$FKK', 'ORK'], ['$FKK', 'TSE'], ['$FKK', 'TSA'], ['$FGO', 'ulaanbaatar'], ['$FGO', 'BAG'], ['$FGO', 'TSU'],
  ['$FGO', 'DAL'], ['$FGO', 'YOL'], ['$FGO', 'KHN'], ['$FGO', 'BAY'],
];
// Links that do not hold: the far sides of spread-out areas.
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TER', 'TSA'], ['TER', 'TSE'], ['TER', 'TEL'], ['TER', 'KHO'], ['TUR', 'TSA'], ['TUR', 'TSE'], ['TUR', 'TEL'], ['TUR', 'KHO'],
  ['ARY', 'TSA'], ['ARY', 'TSE'], ['ARY', 'TEL'], ['ARY', 'KHO'], ['CHG', 'TSA'], ['CHG', 'TSE'], ['CHG', 'TEL'], ['CHG', 'KHO'],
  ['HUS', 'TSA'], ['HUS', 'TSE'], ['HUS', 'TEL'], ['HUS', 'KHO'], ['CHG', 'ELS'], ['CHG', 'KHA'], ['CHG', 'ERD'], ['CHG', 'ORK'],
  ['CHG', 'ORW'], ['CHG', 'TOV'], ['CHG', 'KKH'], ['CHG', 'KHB'], ['CHG', 'OGI'], ['TER', 'ELS'], ['TER', 'KHA'], ['TER', 'ERD'],
  ['TER', 'ORK'], ['TER', 'ORW'], ['TER', 'TOV'], ['TER', 'KKH'], ['TER', 'KHB'], ['TER', 'OGI'], ['TUR', 'ELS'], ['TUR', 'KHA'],
  ['TUR', 'ERD'], ['TUR', 'ORK'], ['TUR', 'ORW'], ['TUR', 'TOV'], ['TUR', 'KKH'], ['TUR', 'KHB'], ['TUR', 'OGI'], ['ARY', 'ELS'],
  ['ARY', 'KHA'], ['ARY', 'ERD'], ['ARY', 'ORK'], ['ARY', 'ORW'], ['ARY', 'TOV'], ['ARY', 'KKH'], ['ARY', 'KHB'], ['ARY', 'OGI'],
  ['HUS', 'ELS'], ['HUS', 'KHA'], ['HUS', 'ERD'], ['HUS', 'ORK'], ['HUS', 'ORW'], ['HUS', 'TOV'], ['HUS', 'KKH'], ['HUS', 'KHB'],
  ['HUS', 'OGI'], ['KKE', 'DAL'], ['KKE', 'YOL'], ['KKE', 'KHN'], ['KKE', 'BAY'], ['IKH', 'DAL'], ['IKH', 'YOL'], ['IKH', 'KHN'],
  ['IKH', 'BAY'], ['BAG', 'DAL'], ['BAG', 'YOL'], ['BAG', 'KHN'], ['BAG', 'BAY'], ['UVS', 'KHS'], ['UVS', 'KHT'], ['UVS', 'TRH'],
  ['UVS', 'DKV'], ['UVS', 'AMA'], ['AMA', 'KHS'], ['AMA', 'KHT'], ['AMA', 'TRH'], ['AMA', 'DKV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
