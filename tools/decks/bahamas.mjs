// Bahamas destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Nassau (NAS) is the hub; island-hopper flights, fast ferries and the mailboats reach the Out Islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BahamasDeck',
  title: 'Bahamas',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.79, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nassau: [
    ['NAS', 'Lynden Pindling Airport', 0.5, 2],
    ['BAY', 'Bay Street', 0.5, 2],
    ['STR', 'Straw Market', 0.5, 2],
    ['QST', 'Queen\'s Staircase', 0.5, 2],
    ['FTF', 'Fort Fincastle', 0.5, 2],
    ['FTC', 'Fort Charlotte', 0.5, 2],
    ['PIR', 'Pirates of Nassau museum', 0.5, 2],
    ['ART', 'National Art Gallery', 0.5, 2],
    ['JOH', 'John Watling\'s Distillery', 0.5, 2],
    ['ARA', 'Arawak Cay fish fry', 0.5, 2, 'pm'],
    ['CON', 'Conch salad', 0.5, 2],
    ['JUN', 'Junkanoo', 0.5, 2, 'pm'],
    ['CAB', 'Cable Beach', 0.5, 2],
    ['ARD', 'Ardastra Gardens flamingos', 0.5, 2],
    ['CLI', 'Clifton Heritage Park', 0.5, 2],
    ['FMO', 'Fort Montagu', 0.5, 2],
    ['LOV', 'Love Beach snorkel', 0.5, 2],
    ['POT', 'Potter\'s Cay conch shacks', 0.5, 2],
    ['GHO', 'Government House', 0.5, 2],
  ],
  paradiseIsland: [
    ['ATL', 'Atlantis Aquaventure', 1, 2],
    ['CAA', 'Cabbage Beach', 0.5, 1],
    ['VER', 'Versailles Gardens', 0.5, 1],
    ['ROS', 'Rose Island', 1, 2],
    ['BLU', 'Blue Lagoon Island', 1, 1],
    ['PIL', 'Paradise Island lighthouse', 0.5, 1],
  ],
  exumas: [
    ['PIG', 'Swimming pigs at Big Major Cay', 1, 2],
    ['THU', 'Thunderball Grotto', 0.5, 2],
    ['NUR', 'Nurse sharks at Compass Cay', 0.5, 2],
    ['IGU', 'Allen\'s Cay iguanas', 0.5, 2],
    ['SAN', 'Sandbar at Exuma', 0.5, 2],
    ['ELE', 'Exuma Land and Sea Park', 1, 2],
    ['GTW', 'George Town', 1, 2],
    ['STO', 'Stocking Island', 1, 2],
    ['STC', 'Staniel Cay', 0.5, 2],
    ['TCB', 'Tropic of Cancer Beach', 0.5, 2],
  ],
  eleutheraAndHarbourIsland: [
    ['PIN', 'Harbour Island pink sand', 1, 2],
    ['GLA', 'Glass Window Bridge', 0.5, 2],
    ['QBA', 'Queen\'s Baths', 0.5, 2],
    ['PRE', 'Preacher\'s Cave', 0.5, 2],
    ['GOV', 'Governor\'s Harbour', 1, 2],
    ['DUN', 'Dunmore Town', 0.5, 2],
    ['SUR', 'Surfer\'s Beach', 0.5, 2],
    ['LHB', 'Lighthouse Beach', 0.5, 2],
  ],
  grandBahama: [
    ['GBI', 'Grand Bahama', 1, 2],
    ['LUC', 'Lucayan National Park caves', 1, 1],
    ['GOL', 'Gold Rock Beach', 0.5, 1],
    ['DOL', 'Dolphin swim', 0.5, 1],
    ['PPM', 'Port Lucaya Marketplace', 0.5, 1],
    ['PET', 'Peterson Cay', 0.5, 1],
  ],
  outIslands: [
    ['AND', 'Andros blue holes', 1, 1],
    ['DBH', 'Dean\'s Blue Hole, Long Island', 1, 1],
    ['BIM', 'Bimini', 1, 1],
    ['ABA', 'Abaco', 1, 1],
    ['HOP', 'Hope Town lighthouse', 0.5, 1],
    ['CAT', 'Cat Island', 1, 1],
    ['INA', 'Inagua flamingos', 1, 1],
    ['BER', 'Berry Islands', 1, 1],
    ['SSL', 'San Salvador', 1, 1],
    ['MAH', 'Mount Alvernia Hermitage, Cat Island', 0.5, 1],
    ['ABK', 'Androsia batik, Andros', 0.5, 1],
    ['HAM', 'Hamilton\'s Cave, Long Island', 0.5, 1],
  ],
  water: [
    ['SHA', 'Shark dive', 0.5, 2],
    ['SNO', 'Snorkel the reef', 0.5, 1],
    ['BON', 'Bonefishing', 1, 2],
    ['SAI', 'Sailing day', 1, 2],
    ['KAY', 'Mangrove kayak', 0.5, 1],
  ],
  transport: [
    ['$FST', 'Bahamas Fast Ferry', 0.5, 1],
    ['$JIT', 'Jitney bus', 0.5, 1],
    ['$GOL', 'Golf cart', 0.5, 1],
    ['$FGB', 'Flight Nassau–Grand Bahama', 0.5, 1],
    ['$FEX', 'Flight Nassau–Exuma', 0.5, 1],
    ['$FAB', 'Flight Nassau–Abaco', 0.5, 1],
    ['$MAI', 'Mailboat', 0.5, 2],
  ],
};

export const links = [
  // Nassau and Paradise Island
  ['NAS', 'CAB'], ['CAB', 'ARD'], ['ARD', 'FTC'], ['BAY', 'STR'], ['BAY', 'QST'], ['QST', 'FTF'], ['BAY', 'PIR'],
  ['BAY', 'ART'], ['JOH', 'FTF'], ['ARA', 'FTC'], ['ARA', 'CON'], ['JUN', 'BAY'], ['CLI', 'NAS'], ['ATL', 'CAA'],
  ['VER', 'CAA'], ['BAY', 'ATL'], ['ROS', 'ATL'], ['BLU', 'ATL'],
  // the Exumas and Eleuthera
  ['PIG', 'THU'], ['THU', 'NUR'], ['PIG', 'IGU'], ['NUR', 'SAN'], ['SAN', 'GTW'], ['GTW', 'STO'], ['ELE', 'NUR'],
  ['ELE', 'NAS'], ['PIN', 'DUN'], ['DUN', 'PRE'], ['GLA', 'QBA'], ['QBA', 'GOV'], ['PRE', 'GLA'], ['PIN', 'NAS'],
  // Grand Bahama and the Out Islands
  ['GBI', 'LUC'], ['LUC', 'GOL'], ['GBI', 'DOL'], ['GBI', 'PPM'], ['GBI', 'NAS'], ['AND', 'NAS'], ['BIM', 'GBI'],
  ['ABA', 'HOP'], ['ABA', 'GBI'], ['BER', 'AND'], ['CAT', 'GTW'], ['CAT', 'SSL'], ['DBH', 'GTW'], ['INA', 'DBH'],
  // on the water
  ['SHA', 'AND'], ['SHA', 'NAS'], ['SNO', 'ROS'], ['SNO', 'THU'], ['BON', 'AND'], ['BON', 'ABA'], ['SAI', 'ABA'],
  ['SAI', 'PIG'],
  // transport
  ['$FST', 'NAS'], ['$FST', 'DUN'], ['$FST', 'GOV'], ['$FST', 'GTW'], 
  ['$JIT', 'NAS'], ['$JIT', 'BAY'], ['$JIT', 'CAB'], ['$JIT', 'ARD'], ['$GOL', 'PIN'],
  ['$GOL', 'DUN'], ['$GOL', 'HOP'], ['$GOL', 'STO'],
  // retune: transport lines and new links
  ['$FGB', 'NAS'], ['$FGB', 'GBI'], ['$FEX', 'NAS'], ['$FEX', 'GTW'], ['$FAB', 'NAS'], ['$FAB', 'ABA'], ['$MAI', 'NAS'],
  ['$MAI', 'AND'], ['$MAI', 'DBH'], ['$MAI', 'CAT'], ['$MAI', 'SSL'], ['$MAI', 'INA'], ['$MAI', 'BER'],
];

// Links that do not hold: the far sides of spread-out areas.
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['AND', 'DBH'], ['AND', 'HAM'], ['AND', 'BIM'], ['AND', 'ABA'], ['AND', 'HOP'], ['AND', 'CAT'], ['AND', 'MAH'], ['AND', 'INA'],
  ['AND', 'BER'], ['AND', 'SSL'], ['ABK', 'DBH'], ['ABK', 'HAM'], ['ABK', 'BIM'], ['ABK', 'ABA'], ['ABK', 'HOP'], ['ABK', 'CAT'],
  ['ABK', 'MAH'], ['ABK', 'INA'], ['ABK', 'BER'], ['ABK', 'SSL'], ['DBH', 'BIM'], ['DBH', 'ABA'], ['DBH', 'HOP'], ['DBH', 'CAT'],
  ['DBH', 'MAH'], ['DBH', 'INA'], ['DBH', 'BER'], ['DBH', 'SSL'], ['HAM', 'BIM'], ['HAM', 'ABA'], ['HAM', 'HOP'], ['HAM', 'CAT'],
  ['HAM', 'MAH'], ['HAM', 'INA'], ['HAM', 'BER'], ['HAM', 'SSL'], ['BIM', 'ABA'], ['BIM', 'HOP'], ['BIM', 'CAT'], ['BIM', 'MAH'],
  ['BIM', 'INA'], ['BIM', 'BER'], ['BIM', 'SSL'], ['ABA', 'CAT'], ['ABA', 'MAH'], ['ABA', 'INA'], ['ABA', 'BER'], ['ABA', 'SSL'],
  ['HOP', 'CAT'], ['HOP', 'MAH'], ['HOP', 'INA'], ['HOP', 'BER'], ['HOP', 'SSL'], ['CAT', 'INA'], ['CAT', 'BER'], ['CAT', 'SSL'],
  ['MAH', 'INA'], ['MAH', 'BER'], ['MAH', 'SSL'], ['INA', 'BER'], ['INA', 'SSL'], ['BER', 'SSL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
