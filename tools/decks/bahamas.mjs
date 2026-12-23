// Bahamas destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Nassau (NAS) is the hub; island-hopper flights, fast ferries and the mailboats reach the Out Islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BahamasDeck',
  title: 'Bahamas',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nassau: [
    ['NAS', 'Lynden Pindling Airport', 0.5, 3],
    ['BAY', 'Bay Street', 0.5, 3],
    ['STR', 'Straw Market', 0.5, 3],
    ['QST', 'Queen\'s Staircase', 0.5, 3],
    ['FTF', 'Fort Fincastle', 0.5, 3],
    ['FTC', 'Fort Charlotte', 0.5, 3],
    ['PIR', 'Pirates of Nassau museum', 0.5, 3],
    ['ART', 'National Art Gallery', 0.5, 3],
    ['JOH', 'John Watling\'s Distillery', 0.5, 3],
    ['ARA', 'Arawak Cay fish fry', 0.5, 3, 'pm'],
    ['CON', 'Conch salad', 0.5, 3],
    ['JUN', 'Junkanoo', 0.5, 3, 'pm'],
    ['CAB', 'Cable Beach', 0.5, 3],
    ['ARD', 'Ardastra Gardens flamingos', 0.5, 3],
    ['CLI', 'Clifton Heritage Park', 0.5, 3],
  ],
  paradiseIsland: [
    ['ATL', 'Atlantis Aquaventure', 1, 3],
    ['CAA', 'Cabbage Beach', 0.5, 2],
    ['VER', 'Versailles Gardens', 0.5, 2],
    ['ROS', 'Rose Island', 1, 3],
    ['BLU', 'Blue Lagoon Island', 1, 2],
  ],
  exumas: [
    ['PIG', 'Swimming pigs at Big Major Cay', 1, 3],
    ['THU', 'Thunderball Grotto', 0.5, 3],
    ['NUR', 'Nurse sharks at Compass Cay', 0.5, 3],
    ['IGU', 'Allen\'s Cay iguanas', 0.5, 3],
    ['SAN', 'Sandbar at Exuma', 0.5, 3],
    ['ELE', 'Exuma Land and Sea Park', 1, 3],
    ['GTW', 'George Town', 1, 3],
    ['STO', 'Stocking Island', 1, 3],
  ],
  eleutheraAndHarbourIsland: [
    ['PIN', 'Harbour Island pink sand', 1, 3],
    ['GLA', 'Glass Window Bridge', 0.5, 3],
    ['QBA', 'Queen\'s Baths', 0.5, 3],
    ['PRE', 'Preacher\'s Cave', 0.5, 3],
    ['GOV', 'Governor\'s Harbour', 1, 3],
    ['DUN', 'Dunmore Town', 0.5, 3],
  ],
  grandBahama: [
    ['GBI', 'Grand Bahama', 1, 3],
    ['LUC', 'Lucayan National Park caves', 1, 2],
    ['GOL', 'Gold Rock Beach', 0.5, 2],
    ['DOL', 'Dolphin swim', 0.5, 2],
    ['PPM', 'Port Lucaya Marketplace', 0.5, 2],
  ],
  outIslands: [
    ['AND', 'Andros blue holes', 1, 3],
    ['DBH', 'Dean\'s Blue Hole, Long Island', 1, 3],
    ['BIM', 'Bimini', 1, 3],
    ['ABA', 'Abaco', 1, 3],
    ['HOP', 'Hope Town lighthouse', 0.5, 3],
    ['CAT', 'Cat Island', 1, 3],
    ['INA', 'Inagua flamingos', 1, 3],
    ['BER', 'Berry Islands', 1, 3],
    ['SSL', 'San Salvador', 1, 3],
  ],
  water: [
    ['SHA', 'Shark dive', 0.5, 3],
    ['SNO', 'Snorkel the reef', 0.5, 3],
    ['BON', 'Bonefishing', 1, 3],
    ['SAI', 'Sailing day', 1, 3],
  ],
  transport: [
    ['$MAI', 'Mailboat', 0.5, 3],
    ['$FST', 'Bahamas Fast Ferry', 0.5, 3],
    ['$FLT', 'Island-hopper flight', 0.5, 3],
    ['$JIT', 'Jitney bus', 0.5, 2],
    ['$GOL', 'Golf cart', 0.5, 2],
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
  ['$MAI', 'NAS'], ['$MAI', 'AND'], ['$MAI', 'CAT'], ['$MAI', 'ABA'], ['$MAI', 'ELE'], ['$MAI', 'INA'],
  ['$MAI', 'GTW'], ['$FST', 'NAS'], ['$FST', 'DUN'], ['$FST', 'GOV'], ['$FST', 'GTW'], ['$FLT', 'NAS'],
  ['$FLT', 'GBI'], ['$FLT', 'GTW'], ['$FLT', 'BIM'], ['$FLT', 'ABA'], ['$FLT', 'INA'], ['$FLT', 'SSL'],
  ['$FLT', 'GOV'], ['$JIT', 'NAS'], ['$JIT', 'BAY'], ['$JIT', 'CAB'], ['$JIT', 'ARD'], ['$GOL', 'PIN'],
  ['$GOL', 'DUN'], ['$GOL', 'HOP'], ['$GOL', 'STO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
