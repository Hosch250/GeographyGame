// Zimbabwe destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Victoria Falls (VFA) and Harare (HRE) are the hubs; the Bulawayo–Victoria Falls train and kombis join the towns, the Kariba ferry crosses the lake, and domestic flights reach Hwange and Mana Pools.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ZimbabweDeck',
  title: 'Zimbabwe',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.74, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  victoriaFalls: [
    ['VFA', 'Victoria Falls Airport', 0.5, 2],
    ['FAL', 'Victoria Falls rainforest walk', 0.5, 2],
    ['DEV', 'Devil\'s Cataract', 0.5, 2],
    ['BRI', 'Victoria Falls Bridge', 0.5, 2],
    ['BUN', 'Bungee jump', 0.5, 2],
    ['GOR', 'Gorge swing', 0.5, 2],
    ['HEL', 'Flight of Angels helicopter', 0.5, 2],
    ['RAF', 'Zambezi rafting', 1, 2],
    ['SUN', 'Zambezi sunset cruise', 0.5, 1, 'pm'],
    ['LUN', 'Lunar rainbow', 0.5, 1, 'pm'],
    ['ZAM', 'Zambezi National Park', 1, 2],
    ['BOM', 'The Boma dinner', 0.5, 1, 'pm'],
    ['BIG', 'Big Tree', 0.5, 2],
    ['HOT', 'Victoria Falls Hotel high tea', 0.5, 2],
  ],
  hwangeAndTheNorthwest: [
    ['HWA', 'Hwange', 1, 2],
    ['MAN', 'Main Camp', 1, 2],
    ['LIN', 'Linkwasha', 1, 2],
    ['PAI', 'Painted dog centre', 0.5, 2],
    ['ELE', 'Elephant herds at the pans', 0.5, 2],
    ['PLA', 'Platform hide sleepout', 0.5, 1, 'pm'],
    ['KAR', 'Lake Kariba', 1, 2],
    ['HOU', 'Houseboat', 1, 2],
    ['MAT', 'Matusadona', 1, 2],
    ['TIG', 'Tiger fishing', 0.5, 2],
    ['MAA', 'Mana Pools', 1, 2],
    ['CAN', 'Canoeing the Zambezi', 1, 2],
    ['WAK', 'Walking with elephants on foot', 0.5, 1, 'am'],
  ],
  harare: [
    ['HRE', 'Harare Airport', 0.5, 2],
    ['NGA', 'National Gallery', 0.5, 1],
    ['MBA', 'Mbare Musika', 0.5, 2],
    ['EAS', 'Eastgate Centre', 0.5, 2],
    ['KOP', 'Kopje', 0.5, 1],
    ['DOM', 'Domboshawa rock', 1, 2],
    ['CHA', 'Chapungu Sculpture Park', 0.5, 2],
    ['LIO', 'Lion and Cheetah Park', 0.5, 1],
    ['MUK', 'Mukuvisi Woodlands', 0.5, 1],
    ['SAD', 'Sadza and nyama', 0.5, 1],
    ['MBI', 'Mbira night', 0.5, 1, 'pm'],
  ],
  midlandsAndSouth: [
    ['GZI', 'Great Zimbabwe', 1, 2],
    ['MUT', 'Lake Mutirikwi', 1, 2],
    ['MAS', 'Masvingo', 1, 2],
    ['GON', 'Gonarezhou', 1, 2],
    ['CHI', 'Chilojo Cliffs', 1, 2],
    ['BUL', 'Bulawayo', 1, 2],
    ['NAT', 'Natural History Museum', 0.5, 2],
    ['MAO', 'Matobo Hills', 1, 2],
    ['WOR', 'World\'s View', 0.5, 2],
    ['ROC', 'Rock art caves', 1, 2],
    ['RHI', 'Rhino walk in Matobo', 1, 2],
    ['KHA', 'Khami ruins', 1, 2],
  ],
  easternHighlands: [
    ['NYA', 'Nyanga', 1, 1],
    ['MUA', 'Mutarazi Falls', 1, 1],
    ['SKY', 'Mutarazi skywalk', 0.5, 1],
    ['TRO', 'Troutbeck', 1, 1],
    ['BVU', 'Bvumba', 1, 1],
    ['CHM', 'Chimanimani', 1, 1],
    ['BVF', 'Bridal Veil Falls', 0.5, 1],
    ['TEA', 'Honde Valley tea', 1, 1],
  ],
  transport: [
    ['$TRN', 'Bulawayo–Victoria Falls train', 1, 1],
    ['$KOM', 'Kombi', 0.5, 1],
    ['$FER', 'Kariba ferry', 1, 1],
    ['$BRT', 'Steam train dinner', 0.5, 1, 'pm'],
    ['$FHV', 'Flight Harare–Victoria Falls', 0.5, 1],
    ['$FHK', 'Flight Harare–Kariba', 0.5, 2],
  ],
};

export const links = [
  // Victoria Falls
  ['VFA', 'BIG'], ['BIG', 'ZAM'], ['ZAM', 'SUN'], ['SUN', 'HOT'], ['HOT', 'BRI'], ['BRI', 'BUN'], ['BRI', 'GOR'],
  ['BRI', 'FAL'], ['FAL', 'DEV'], ['FAL', 'LUN'], ['HEL', 'VFA'], ['RAF', 'BRI'], ['BOM', 'HOT'],
  // Hwange and the northwest
  ['VFA', 'HWA'], ['HWA', 'MAN'], ['MAN', 'LIN'], ['MAN', 'PAI'], ['LIN', 'ELE'], ['LIN', 'PLA'], ['KAR', 'HOU'],
  ['HOU', 'MAT'], ['MAT', 'TIG'], ['MAA', 'CAN'], ['CAN', 'WAK'], ['MAA', 'KAR'], ['HWA', 'KAR'],
  // Harare
  ['HRE', 'EAS'], ['EAS', 'NGA'], ['NGA', 'KOP'], ['KOP', 'MBA'], ['MBA', 'SAD'], ['HRE', 'MUK'], ['MUK', 'LIO'],
  ['HRE', 'CHA'], ['CHA', 'DOM'], ['MBI', 'MBA'], ['KAR', 'HRE'], ['MAA', 'HRE'],
  // the Midlands and the south
  ['HRE', 'MAS'], ['MAS', 'GZI'], ['GZI', 'MUT'], ['MAS', 'GON'], ['GON', 'CHI'], ['HWA', 'BUL'], ['BUL', 'NAT'],
  ['BUL', 'KHA'], ['BUL', 'MAO'], ['MAO', 'WOR'], ['MAO', 'ROC'], ['MAO', 'RHI'], ['GZI', 'BUL'],
  // the Eastern Highlands
  ['HRE', 'NYA'], ['NYA', 'TRO'], ['NYA', 'MUA'], ['MUA', 'SKY'], ['MUA', 'TEA'], ['TEA', 'BVU'], ['BVU', 'CHM'],
  ['CHM', 'BVF'], ['CHM', 'GON'], ['MUT', 'BVU'],
  // transport
  ['$TRN', 'VFA'], ['$TRN', 'HWA'], ['$TRN', 'BUL'], ['$KOM', 'HRE'], ['$KOM', 'MBA'], ['$KOM', 'MAS'],
  ['$KOM', 'BUL'], ['$KOM', 'NYA'], 
  ['$FER', 'KAR'], ['$FER', 'MAT'], ['$FER', 'HOU'], ['$BRT', 'BRI'], ['$BRT', 'HOT'],
  // retune: transport lines and new links
  ['$FHV', 'HRE'], ['$FHV', 'VFA'], ['$FHK', 'HRE'], ['$FHK', 'KAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
