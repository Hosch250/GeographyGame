// Oman destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Muscat (MCT) is the hub; a rental 4WD does the interior and the Sharqiya, ferries reach Musandam, and Salalah is a flight south.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'OmanDeck',
  title: 'Oman',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.75, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  muscat: [
    ['MCT', 'Muscat Airport', 0.5, 1],
    ['SQG', 'Sultan Qaboos Grand Mosque', 0.5, 1, 'am'],
    ['ROY', 'Royal Opera House', 0.5, 1, 'pm'],
    ['MUT', 'Mutrah Souq', 0.5, 1],
    ['COR', 'Mutrah Corniche', 0.5, 1, 'pm'],
    ['ALA', 'Al Alam Palace', 0.5, 1],
    ['JAL', 'Al Jalali and Mirani forts', 0.5, 1],
    ['BAI', 'Bait Al Zubair', 0.5, 1],
    ['NMO', 'National Museum', 0.5, 1],
    ['FIS', 'Mutrah fish market', 0.5, 1, 'am'],
    ['QUR', 'Qurum Beach', 0.5, 1],
    ['DOL', 'Dolphin cruise', 0.5, 1, 'am'],
    ['DAY', 'Daymaniyat Islands snorkel', 1, 1],
    ['BAN', 'Bandar Khayran', 1, 1],
    ['HAL', 'Halwa and kahwa', 0.5, 1],
    ['SHU', 'Shuwa feast', 0.5, 1, 'pm'],
    ['MGM', 'Muscat Gate Museum', 0.5, 1],
    ['AMO', 'Amouage perfume factory', 0.5, 1],
  ],
  interior: [
    ['NIZ', 'Nizwa', 1, 1],
    ['NFO', 'Nizwa Fort', 0.5, 1],
    ['GOA', 'Nizwa goat market', 0.5, 1, 'am'],
    ['JAB', 'Jabrin Castle', 1, 1],
    ['BAH', 'Bahla Fort', 1, 1],
    ['MIS', 'Misfat al Abriyeen', 1, 1],
    ['JAK', 'Jebel Akhdar', 1, 1],
    ['ROS', 'Rose harvest', 0.5, 1],
    ['JSH', 'Jebel Shams', 1, 1],
    ['BAL', 'Balcony Walk', 1, 1],
    ['GHU', 'Wadi Ghul', 0.5, 1],
    ['ALH', 'Al Hamra', 1, 1],
    ['HOO', 'Al Hoota Cave', 0.5, 1],
    ['BAT', 'Bat tombs', 1, 1],
    ['NAK', 'Nakhal Fort', 1, 1],
    ['WBK', 'Wadi Bani Khalid', 1, 1],
    ['IBR', 'Ibra', 1, 1],
    ['WBA', 'Wadi Bani Awf', 1, 1],
    ['BKM', 'Birkat al Mouz', 0.5, 1],
    ['SIN', 'Sinaw market', 0.5, 1, 'am'],
  ],
  coastAndTheSharqiya: [
    ['SHA', 'Wadi Shab', 1, 1],
    ['TIW', 'Wadi Tiwi', 1, 1],
    ['BIM', 'Bimmah Sinkhole', 0.5, 1],
    ['SUR', 'Sur', 1, 1],
    ['DHO', 'Dhow yard', 0.5, 1],
    ['RAS', 'Ras al Jinz turtles', 0.5, 1, 'pm'],
    ['RHA', 'Ras al Hadd', 1, 1],
    ['WAH', 'Wahiba Sands', 1, 1],
    ['CAM', 'Desert camp', 1, 1],
    ['DUN', 'Dune bashing', 0.5, 1],
    ['MAS', 'Masirah Island', 1, 1],
    ['DUQ', 'Duqm rock garden', 1, 1],
    ['QAL', 'Qalhat and Bibi Maryam\'s tomb', 0.5, 1],
    ['FIN', 'Fins beach', 0.5, 1],
  ],
  musandam: [
    ['KHS', 'Khasab', 1, 1],
    ['DHW', 'Musandam dhow cruise', 1, 1],
    ['TEL', 'Telegraph Island', 0.5, 1],
    ['JHA', 'Jebel Harim', 1, 1],
    ['KNJ', 'Khor Najd', 0.5, 1],
  ],
  dhofar: [
    ['SLL', 'Salalah', 1, 1],
    ['KHA', 'Khareef green season', 1, 1],
    ['FRA', 'Frankincense Land Museum', 0.5, 1],
    ['SOU', 'Al Haffa souq', 0.5, 1],
    ['MIR', 'Mughsail blowholes', 0.5, 1],
    ['DAR', 'Wadi Darbat', 1, 1],
    ['SUM', 'Sumhuram', 1, 1],
    ['UBA', 'Ubar', 1, 1],
    ['JEB', 'Jebel Samhan', 1, 1],
    ['EMP', 'Empty Quarter', 1, 1],
    ['BLD', 'Al Baleed archaeological park', 0.5, 1],
  ],
  transport: [
    ['$FER', 'Musandam ferry', 1, 1],
    ['$DOM', 'Salalah flight', 0.5, 1],
    ['$CRS', 'Coast road to Sur', 1, 2],
    ['$WAH', '4WD into Wahiba Sands', 1, 1],
    ['$MNZ', 'Mwasalat to Nizwa', 1, 1],
    ['$MSL', 'Overnight Mwasalat to Salalah', 1, 2],
    ['$D4U', 'Desert 4x4 to Ubar', 0.5, 1],
    ['$FMD', 'Flight Muscat–Duqm', 0.5, 1],
  ],
};

export const links = [
  // Muscat
  ['MCT', 'SQG'], ['SQG', 'ROY'], ['ROY', 'QUR'], ['QUR', 'DOL'], ['MUT', 'COR'], ['COR', 'FIS'], ['COR', 'ALA'],
  ['ALA', 'JAL'], ['JAL', 'BAI'], ['BAI', 'NMO'], ['NMO', 'ALA'], ['HAL', 'MUT'], ['SHU', 'MUT'], ['DOL', 'DAY'],
  ['QUR', 'BAN'], ['ROY', 'MUT'],
  // the interior
  ['MCT', 'NAK'], ['NAK', 'BAT'], ['MCT', 'NIZ'], ['NIZ', 'NFO'], ['NFO', 'GOA'], ['NIZ', 'JAB'], ['JAB', 'BAH'],
  ['BAH', 'BAT'], ['NIZ', 'JAK'], ['JAK', 'ROS'], ['JAK', 'HOO'], ['HOO', 'ALH'], ['ALH', 'MIS'], ['MIS', 'JSH'],
  ['JSH', 'BAL'], ['JSH', 'GHU'], ['NIZ', 'IBR'], ['IBR', 'WBK'],
  // the coast and the Sharqiya
  ['BAN', 'BIM'], ['BIM', 'SHA'], ['SHA', 'TIW'], ['TIW', 'SUR'], ['SUR', 'DHO'], ['SUR', 'RHA'], ['RHA', 'RAS'],
  ['IBR', 'WAH'], ['WAH', 'CAM'], ['WAH', 'DUN'], ['WBK', 'SUR'], ['WAH', 'MAS'], ['MAS', 'DUQ'],
  // Musandam
  ['KHS', 'DHW'], ['DHW', 'TEL'], ['KHS', 'JHA'],
  // Dhofar
  ['SLL', 'KHA'], ['SLL', 'SOU'], ['SLL', 'FRA'], ['FRA', 'SUM'], ['SUM', 'DAR'], ['DAR', 'JEB'], ['SLL', 'MIR'],
  ['UBA', 'EMP'], ['UBA', 'SLL'], ['DUQ', 'SLL'],
  // transport
  ['$FER', 'MCT'], ['$FER', 'KHS'], ['$DOM', 'MCT'], ['$DOM', 'SLL'], ['$DOM', 'KHS'],
  // retune: transport lines and new links
  ['$CRS', 'muscat'], ['$CRS', 'BIM'], ['$CRS', 'FIN'], ['$CRS', 'SHA'], ['$CRS', 'TIW'], ['$CRS', 'QAL'], ['$CRS', 'SUR'],
  ['$CRS', 'DHO'], ['$WAH', 'IBR'], ['$WAH', 'WBK'], ['$WAH', 'SIN'], ['$WAH', 'WAH'], ['$WAH', 'CAM'], ['$WAH', 'DUN'],
  ['$MNZ', 'muscat'], ['$MNZ', 'NIZ'], ['$MNZ', 'NFO'], ['$MNZ', 'GOA'], ['$MNZ', 'BKM'], ['$MSL', 'muscat'], ['$MSL', 'SLL'],
  ['$MSL', 'KHA'], ['$MSL', 'FRA'], ['$MSL', 'SOU'], ['$MSL', 'MIR'], ['$MSL', 'DAR'], ['$MSL', 'SUM'], ['$MSL', 'JEB'],
  ['$MSL', 'BLD'], ['$D4U', 'SLL'], ['$D4U', 'UBA'], ['$D4U', 'EMP'],
  // retune: transport lines and new links
  ['$FMD', 'MCT'], ['$FMD', 'DUQ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['UBA', 'SLL'], ['UBA', 'KHA'], ['UBA', 'FRA'], ['UBA', 'SOU'], ['UBA', 'MIR'], ['UBA', 'DAR'], ['UBA', 'SUM'], ['UBA', 'JEB'],
  ['UBA', 'BLD'], ['EMP', 'SLL'], ['EMP', 'KHA'], ['EMP', 'FRA'], ['EMP', 'SOU'], ['EMP', 'MIR'], ['EMP', 'DAR'], ['EMP', 'SUM'],
  ['EMP', 'JEB'], ['EMP', 'BLD'], ['IBR', 'NIZ'], ['IBR', 'NFO'], ['IBR', 'GOA'], ['IBR', 'JAB'], ['IBR', 'BAH'], ['IBR', 'MIS'],
  ['IBR', 'JAK'], ['IBR', 'ROS'], ['IBR', 'JSH'], ['IBR', 'BAL'], ['IBR', 'GHU'], ['IBR', 'ALH'], ['IBR', 'HOO'], ['IBR', 'BKM'],
  ['IBR', 'BAT'], ['IBR', 'NAK'], ['IBR', 'WBA'], ['WBK', 'NIZ'], ['WBK', 'NFO'], ['WBK', 'GOA'], ['WBK', 'JAB'], ['WBK', 'BAH'],
  ['WBK', 'MIS'], ['WBK', 'JAK'], ['WBK', 'ROS'], ['WBK', 'JSH'], ['WBK', 'BAL'], ['WBK', 'GHU'], ['WBK', 'ALH'], ['WBK', 'HOO'],
  ['WBK', 'BKM'], ['WBK', 'BAT'], ['WBK', 'NAK'], ['WBK', 'WBA'], ['SIN', 'NIZ'], ['SIN', 'NFO'], ['SIN', 'GOA'], ['SIN', 'JAB'],
  ['SIN', 'BAH'], ['SIN', 'MIS'], ['SIN', 'JAK'], ['SIN', 'ROS'], ['SIN', 'JSH'], ['SIN', 'BAL'], ['SIN', 'GHU'], ['SIN', 'ALH'],
  ['SIN', 'HOO'], ['SIN', 'BKM'], ['SIN', 'BAT'], ['SIN', 'NAK'], ['SIN', 'WBA'], ['MAS', 'SHA'], ['MAS', 'TIW'], ['MAS', 'BIM'],
  ['MAS', 'FIN'], ['MAS', 'QAL'], ['MAS', 'SUR'], ['MAS', 'DHO'], ['MAS', 'RAS'], ['MAS', 'RHA'], ['MAS', 'WAH'], ['MAS', 'CAM'],
  ['MAS', 'DUN'], ['DUQ', 'SHA'], ['DUQ', 'TIW'], ['DUQ', 'BIM'], ['DUQ', 'FIN'], ['DUQ', 'QAL'], ['DUQ', 'SUR'], ['DUQ', 'DHO'],
  ['DUQ', 'RAS'], ['DUQ', 'RHA'], ['DUQ', 'WAH'], ['DUQ', 'CAM'], ['DUQ', 'DUN'], ['WAH', 'SHA'], ['WAH', 'TIW'], ['WAH', 'BIM'],
  ['WAH', 'FIN'], ['WAH', 'QAL'], ['CAM', 'SHA'], ['CAM', 'TIW'], ['CAM', 'BIM'], ['CAM', 'FIN'], ['CAM', 'QAL'], ['DUN', 'SHA'],
  ['DUN', 'TIW'], ['DUN', 'BIM'], ['DUN', 'FIN'], ['DUN', 'QAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
