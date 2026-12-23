// Oman destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Muscat (MCT) is the hub; a rental 4WD does the interior and the Sharqiya, ferries reach Musandam, and Salalah is a flight south.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'OmanDeck',
  title: 'Oman',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  muscat: [
    ['MCT', 'Muscat Airport', 0.5, 2],
    ['SQG', 'Sultan Qaboos Grand Mosque', 0.5, 2, 'am'],
    ['ROY', 'Royal Opera House', 0.5, 2, 'pm'],
    ['MUT', 'Mutrah Souq', 0.5, 2],
    ['COR', 'Mutrah Corniche', 0.5, 2, 'pm'],
    ['ALA', 'Al Alam Palace', 0.5, 2],
    ['JAL', 'Al Jalali and Mirani forts', 0.5, 2],
    ['BAI', 'Bait Al Zubair', 0.5, 2],
    ['NMO', 'National Museum', 0.5, 2],
    ['FIS', 'Mutrah fish market', 0.5, 2, 'am'],
    ['QUR', 'Qurum Beach', 0.5, 2],
    ['DOL', 'Dolphin cruise', 0.5, 2, 'am'],
    ['DAY', 'Daymaniyat Islands snorkel', 1, 2],
    ['BAN', 'Bandar Khayran', 1, 2],
    ['HAL', 'Halwa and kahwa', 0.5, 2],
    ['SHU', 'Shuwa feast', 0.5, 2, 'pm'],
  ],
  interior: [
    ['NIZ', 'Nizwa', 1, 2],
    ['NFO', 'Nizwa Fort', 0.5, 2],
    ['GOA', 'Nizwa goat market', 0.5, 2, 'am'],
    ['JAB', 'Jabrin Castle', 1, 2],
    ['BAH', 'Bahla Fort', 1, 2],
    ['MIS', 'Misfat al Abriyeen', 1, 2],
    ['JAK', 'Jebel Akhdar', 1, 2],
    ['ROS', 'Rose harvest', 0.5, 2],
    ['JSH', 'Jebel Shams', 1, 2],
    ['BAL', 'Balcony Walk', 1, 2],
    ['GHU', 'Wadi Ghul', 0.5, 2],
    ['ALH', 'Al Hamra', 1, 2],
    ['HOO', 'Al Hoota Cave', 0.5, 2],
    ['BAT', 'Bat tombs', 1, 2],
    ['NAK', 'Nakhal Fort', 1, 2],
    ['WBK', 'Wadi Bani Khalid', 1, 2],
    ['IBR', 'Ibra', 1, 3],
  ],
  coastAndTheSharqiya: [
    ['SHA', 'Wadi Shab', 1, 2],
    ['TIW', 'Wadi Tiwi', 1, 2],
    ['BIM', 'Bimmah Sinkhole', 0.5, 2],
    ['SUR', 'Sur', 1, 2],
    ['DHO', 'Dhow yard', 0.5, 2],
    ['RAS', 'Ras al Jinz turtles', 0.5, 2, 'pm'],
    ['RHA', 'Ras al Hadd', 1, 2],
    ['WAH', 'Wahiba Sands', 1, 2],
    ['CAM', 'Desert camp', 1, 2],
    ['DUN', 'Dune bashing', 0.5, 2],
    ['MAS', 'Masirah Island', 1, 2],
    ['DUQ', 'Duqm rock garden', 1, 2],
  ],
  musandam: [
    ['KHS', 'Khasab', 1, 2],
    ['DHW', 'Musandam dhow cruise', 1, 2],
    ['TEL', 'Telegraph Island', 0.5, 2],
    ['JHA', 'Jebel Harim', 1, 2],
  ],
  dhofar: [
    ['SLL', 'Salalah', 1, 2],
    ['KHA', 'Khareef green season', 1, 2],
    ['FRA', 'Frankincense Land Museum', 0.5, 2],
    ['SOU', 'Al Haffa souq', 0.5, 2],
    ['MIR', 'Mughsail blowholes', 0.5, 2],
    ['DAR', 'Wadi Darbat', 1, 2],
    ['SUM', 'Sumhuram', 1, 2],
    ['UBA', 'Ubar', 1, 2],
    ['JEB', 'Jebel Samhan', 1, 2],
    ['EMP', 'Empty Quarter', 1, 2],
  ],
  transport: [
    ['$CAR', 'Rental 4WD', 1, 2],
    ['$BUS', 'Mwasalat bus', 1, 2],
    ['$FER', 'Musandam ferry', 1, 2],
    ['$DOM', 'Salalah flight', 0.5, 2],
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
  ['$CAR', 'MCT'], ['$CAR', 'NIZ'], ['$CAR', 'JSH'], ['$CAR', 'SUR'], ['$CAR', 'WAH'], ['$CAR', 'SLL'],
  ['$CAR', 'UBA'], ['$BUS', 'MCT'], ['$BUS', 'NIZ'], ['$BUS', 'SUR'], ['$BUS', 'IBR'], ['$BUS', 'SLL'],
  ['$FER', 'MCT'], ['$FER', 'KHS'], ['$DOM', 'MCT'], ['$DOM', 'SLL'], ['$DOM', 'KHS'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MCT', 'NIZ'], ['MCT', 'NAK'], ['IBR', 'NIZ'], ['BAN', 'MCT'], ['NIZ', 'WBK'], ['IBR', 'JSH'], ['MCT', 'SQG'], ['MCT', 'ROY'],
  ['NIZ', 'ROS'], ['NFO', 'WBK'], ['GOA', 'JAB'], ['BAH', 'MIS'], ['JAK', 'JSH'], ['BAL', 'GHU'], ['ALH', 'HOO'], ['BAT', 'NAK'],
  ['MCT', 'MUT'], ['GOA', 'IBR'], ['MCT', 'NMO'], ['COR', 'JAL'], ['ALA', 'BAI'], ['FIS', 'QUR'], ['DOL', 'HAL'], ['DAY', 'SHU'],
  ['NFO', 'NIZ'], ['JAB', 'MIS'], ['BAH', 'JAK'], ['ROS', 'WBK'], ['JSH', 'NAK'], ['BAL', 'HOO'], ['GHU', 'IBR'], ['ALH', 'BAT'],
  ['ALA', 'BAN'], ['MCT', 'QUR'], ['ROY', 'SQG'], ['MUT', 'NMO'], ['COR', 'FIS'], ['JAL', 'SHU'], ['BAI', 'DOL'], ['DAY', 'HAL'],
  ['NFO', 'ROS'], ['GOA', 'NIZ'], ['JAB', 'JAK'], ['BAH', 'JSH'], ['MIS', 'NAK'], ['BAL', 'BAT'], ['GHU', 'HOO'], ['ALH', 'WBK'],
  ['BAI', 'BAN'], ['BAH', 'IBR'], ['SUR', 'WAH'], ['MCT', 'SHU'], ['MUT', 'SQG'], ['COR', 'ROY'], ['ALA', 'JAL'], ['NMO', 'QUR'],
  ['FIS', 'HAL'], ['DAY', 'DOL'], ['GOA', 'NFO'], ['JAB', 'NIZ'], ['MIS', 'ROS'], ['JAK', 'NAK'], ['JSH', 'WBK'], ['BAL', 'IBR'],
  ['ALH', 'GHU'], ['BAT', 'HOO'], ['BAN', 'SQG'], ['BIM', 'SUR'], ['DUQ', 'SLL'], ['ROY', 'SHU'], ['MUT', 'QUR'], ['COR', 'MCT'],
  ['ALA', 'NMO'], ['BAI', 'JAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
