// Rwanda destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Kigali Airport (KGL) is the hub; the Volcano Express runs to Musanze and Gisenyi, Kivu boats join the lake towns, and a helicopter reaches Akagera.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RwandaDeck',
  title: 'Rwanda',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kigali: [
    ['KGL', 'Kigali Airport', 0.5, 2],
    ['GEN', 'Kigali Genocide Memorial', 0.5, 2],
    ['KIM', 'Kimironko Market', 0.5, 2],
    ['INE', 'Inema Arts Center', 0.5, 2],
    ['NIY', 'Niyo Art Gallery', 0.5, 2],
    ['CAP', 'Kandt House Museum', 0.5, 2],
    ['CAM', 'Camp Kigali memorial', 0.5, 2],
    ['NYA', 'Nyamirambo walking tour', 0.5, 2],
    ['GRE', 'Green Mosque', 0.5, 2],
    ['MIL', 'Hôtel des Mille Collines', 0.5, 2],
    ['QUE', 'Question Coffee', 0.5, 2],
    ['BRO', 'Brochettes and Primus', 0.5, 2, 'pm'],
    ['REP', 'Repub Lounge', 0.5, 1, 'pm'],
    ['CAR', 'Car-free day', 0.5, 2, 'am'],
    ['MTK', 'Mount Kigali', 0.5, 2],
    ['NYD', 'Nyandungu Eco-Park', 0.5, 2],
  ],
  north: [
    ['VOL', 'Volcanoes National Park', 1, 2],
    ['GOR', 'Gorilla trek', 1, 2],
    ['GOL', 'Golden monkey trek', 1, 2],
    ['BIS', 'Bisoke crater lake', 1, 2],
    ['KAR', 'Karisimbi', 1, 2],
    ['FOS', 'Dian Fossey\'s grave', 1, 2],
    ['ELL', 'Ellen DeGeneres Campus', 0.5, 2],
    ['IBY', 'Iby\'Iwacu cultural village', 0.5, 2],
    ['MUS', 'Musanze caves', 0.5, 2],
    ['TWI', 'Twin Lakes Burera and Ruhondo', 1, 2],
    ['BUH', 'Buhanga Eco-Park', 0.5, 2],
  ],
  west: [
    ['KIV', 'Lake Kivu', 1, 2],
    ['GIS', 'Gisenyi beach', 1, 2],
    ['RUB', 'Rubavu hot springs', 0.5, 2],
    ['KIB', 'Kibuye', 1, 2],
    ['NAP', 'Napoleon\'s Island bats', 0.5, 2],
    ['AMA', 'Amahoro Island', 0.5, 2],
    ['KAY', 'Kayaking on Kivu', 1, 2],
    ['CNT', 'Congo Nile Trail', 1, 2],
    ['NSH', 'Nyamyumba coffee washing station', 0.5, 2],
    ['KAM', 'Kamembe', 1, 2],
    ['GTE', 'Gisakura tea estate', 0.5, 2],
  ],
  nyungweAndTheSouth: [
    ['NYU', 'Nyungwe Forest', 1, 2],
    ['CHM', 'Chimpanzee tracking', 1, 2],
    ['CNO', 'Canopy walkway', 0.5, 2],
    ['ISU', 'Isumo waterfall', 1, 2],
    ['CYA', 'Cyamudongo forest', 1, 2],
    ['HUY', 'Huye', 1, 2],
    ['ETH', 'Ethnographic Museum', 0.5, 2],
    ['KPA', 'King\'s Palace, Nyanza', 1, 2],
    ['INY', 'Inyambo cattle', 0.5, 2],
    ['MUR', 'Murambi memorial', 1, 2],
    ['NYM', 'Nyamata Church', 0.5, 2],
    ['NTA', 'Ntarama Church', 0.5, 2],
  ],
  akagera: [
    ['AKA', 'Akagera', 1, 1],
    ['GAM', 'Game drive', 0.5, 1],
    ['BOA', 'Lake Ihema boat trip', 0.5, 1, 'pm'],
    ['NIG', 'Night drive', 0.5, 1, 'pm'],
    ['BEH', 'Behind the scenes with rangers', 1, 1],
    ['RWE', 'Rwesero hills', 0.5, 1],
    ['LAK', 'Lake Muhazi', 1, 1],
  ],
  transport: [
    ['$MOT', 'Moto taxi', 0.5, 1],
    ['$BUS', 'Volcano Express bus', 1, 1],
    ['$HEL', 'Akagera helicopter', 0.5, 1],
    ['$BOT', 'Kivu boat', 1, 1],
  ],
};

export const links = [
  // Kigali
  ['KGL', 'NYD'], ['NYD', 'KIM'], ['KIM', 'INE'], ['INE', 'NIY'], ['NIY', 'MIL'], ['MIL', 'GEN'], ['GEN', 'CAM'],
  ['CAM', 'CAP'], ['CAP', 'NYA'], ['NYA', 'GRE'], ['NYA', 'MTK'], ['QUE', 'MIL'], ['BRO', 'NYA'], ['REP', 'MIL'],
  ['CAR', 'MIL'], ['KGL', 'NYM'],
  // the north
  ['MUS', 'VOL'], ['VOL', 'GOR'], ['GOR', 'GOL'], ['VOL', 'BIS'], ['BIS', 'FOS'], ['BIS', 'KAR'], ['ELL', 'VOL'],
  ['IBY', 'VOL'], ['MUS', 'TWI'], ['TWI', 'BUH'], ['KIM', 'MUS'],
  // the west
  ['MUS', 'GIS'], ['GIS', 'RUB'], ['GIS', 'NSH'], ['GIS', 'KIV'], ['KIV', 'KAY'], ['KIV', 'KIB'], ['KIB', 'NAP'],
  ['KIB', 'AMA'], ['KIB', 'CNT'], ['CNT', 'GTE'], ['GTE', 'KAM'],
  // Nyungwe and the south
  ['GTE', 'NYU'], ['NYU', 'CHM'], ['NYU', 'CNO'], ['NYU', 'ISU'], ['KAM', 'CYA'], ['NYU', 'HUY'], ['HUY', 'ETH'],
  ['HUY', 'MUR'], ['HUY', 'KPA'], ['KPA', 'INY'], ['NYM', 'NTA'], ['NYM', 'KPA'],
  // Akagera
  ['AKA', 'GAM'], ['AKA', 'BOA'], ['AKA', 'NIG'], ['AKA', 'BEH'], ['AKA', 'RWE'], ['LAK', 'KGL'], ['LAK', 'AKA'],
  // transport
  ['$MOT', 'KGL'], ['$MOT', 'KIM'], ['$MOT', 'NYA'], ['$MOT', 'MIL'], ['$MOT', 'MTK'], ['$MOT', 'GEN'],
  ['$BUS', 'KIM'], ['$BUS', 'MUS'], ['$BUS', 'GIS'], ['$BUS', 'HUY'], ['$BUS', 'KAM'], ['$HEL', 'KGL'],
  ['$HEL', 'AKA'], ['$HEL', 'VOL'], ['$HEL', 'NYU'], ['$BOT', 'GIS'], ['$BOT', 'KIB'], ['$BOT', 'KAM'],
  ['$BOT', 'NAP'], ['$BOT', 'AMA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
