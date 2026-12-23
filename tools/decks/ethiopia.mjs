// Ethiopia destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Addis Ababa (ADD) is the hub; Ethiopian Airlines flies the historic circuit, and 4x4s cover the south and the Danakil.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'EthiopiaDeck',
  title: 'Ethiopia',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.33, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  addisAbaba: [
    ['ADD', 'Bole Airport', 0.5, 3],
    ['NMU', 'National Museum and Lucy', 0.5, 3],
    ['HTC', 'Holy Trinity Cathedral', 0.5, 3],
    ['MER', 'Merkato', 0.5, 3],
    ['UNP', 'Unity Park', 0.5, 3],
    ['ENT', 'Entoto', 0.5, 3],
    ['CER', 'Coffee ceremony', 0.5, 3],
    ['CUL', 'Cultural dinner and dance', 0.5, 4, 'pm'],
    ['TOM', 'Tomoca coffee', 0.5, 3],
    ['TEJ', 'Tej house', 0.5, 3, 'pm'],
  ],
  northernHistoricCircuit: [
    ['LAL', 'Lalibela rock churches', 1, 4],
    ['BGI', 'Bete Giyorgis', 0.5, 3],
    ['LMS', 'Lalibela Mass at dawn', 0.5, 3, 'am'],
    ['ASH', 'Asheton Maryam', 1, 3],
    ['YIM', 'Yemrehanna Kristos', 1, 3],
    ['GON', 'Gondar\'s Fasil Ghebbi', 1, 3],
    ['DEB', 'Debre Berhan Selassie', 0.5, 3],
    ['FAS', 'Fasilides\' Bath', 0.5, 3],
    ['TIM', 'Timkat festival', 1, 3],
    ['BAH', 'Bahir Dar', 1, 4],
    ['TAN', 'Lake Tana monasteries', 1, 3],
    ['BLN', 'Blue Nile Falls', 1, 3],
    ['AXU', 'Axum obelisks', 1, 3],
    ['QUE', 'Queen of Sheba\'s palace', 0.5, 3],
    ['ARK', 'Church of Our Lady Mary of Zion', 0.5, 3],
    ['YEH', 'Yeha temple', 1, 3],
  ],
  mountains: [
    ['SIM', 'Simien Mountains', 1, 3],
    ['GEL', 'Gelada baboons', 1, 3],
    ['RAS', 'Ras Dashen', 1, 3],
    ['WAL', 'Walia ibex', 1, 3],
    ['BAL', 'Bale Mountains', 1, 3],
    ['WOL', 'Ethiopian wolves', 1, 3],
    ['HAR', 'Harenna Forest', 1, 3],
    ['SOF', 'Sof Omar caves', 1, 3],
  ],
  tigray: [
    ['TIG', 'Gheralta rock churches', 1, 3],
    ['ABU', 'Abuna Yemata Guh', 1, 3],
    ['DAN', 'Danakil Depression', 1, 3],
    ['ERT', 'Erta Ale lava lake', 1, 3],
    ['DAL', 'Dallol', 1, 3],
    ['SAL', 'Salt caravans', 1, 1],
  ],
  east: [
    ['HOT', 'Harar old town', 1, 3],
    ['HYE', 'Hyena feeding', 0.5, 3, 'pm'],
    ['RIM', 'Rimbaud\'s House', 0.5, 4],
    ['DIR', 'Dire Dawa', 1, 3],
    ['AWA', 'Awash National Park', 1, 2],
  ],
  south: [
    ['RIF', 'Rift Valley lakes', 1, 3],
    ['LAN', 'Lake Langano', 1, 3],
    ['ABI', 'Abijatta-Shalla', 1, 3],
    ['HAW', 'Hawassa fish market', 1, 3],
    ['ARB', 'Arba Minch', 1, 3],
    ['CHA', 'Lake Chamo crocodiles', 1, 3],
    ['DOR', 'Dorze village', 1, 3],
    ['OMO', 'Omo Valley tribes', 1, 3],
    ['JIN', 'Jinka', 1, 3],
    ['MAG', 'Mago National Park', 1, 3],
    ['TIY', 'Tiya stelae', 1, 3],
    ['KAF', 'Kaffa wild coffee forest', 1, 3],
  ],
  transport: [
    ['$FLT', 'Ethiopian Airlines domestic flight', 0.5, 3],
    ['$JEE', '4x4', 0.5, 3],
    ['$TRN', 'Addis–Djibouti railway', 0.5, 4],
    ['$BUS', 'Sky Bus', 0.5, 3],
  ],
};

export const links = [
  // Addis Ababa
  ['ADD', 'NMU'], ['NMU', 'HTC'], ['HTC', 'UNP'], ['ADD', 'MER'], ['MER', 'TOM'], ['ENT', 'HTC'], ['CER', 'HTC'],
  ['CUL', 'ADD'], ['TEJ', 'MER'],
  // the historic north
  ['LAL', 'BGI'], ['BGI', 'LMS'], ['LAL', 'ASH'], ['ASH', 'YIM'], ['GON', 'DEB'], ['GON', 'FAS'], ['FAS', 'TIM'],
  ['BAH', 'TAN'], ['TAN', 'BLN'], ['GON', 'BAH'], ['AXU', 'QUE'], ['AXU', 'ARK'], ['AXU', 'YEH'], ['LAL', 'GON'],
  ['BAH', 'ADD'],
  // the mountains and Tigray
  ['SIM', 'GEL'], ['SIM', 'RAS'], ['SIM', 'WAL'], ['GON', 'SIM'], ['BAL', 'WOL'], ['BAL', 'HAR'], ['SOF', 'BAL'],
  ['TIG', 'ABU'], ['TIG', 'AXU'], ['TIG', 'DAN'], ['DAN', 'ERT'], ['DAN', 'DAL'], ['DAL', 'SAL'], ['YEH', 'TIG'],
  // the east
  ['HOT', 'HYE'], ['HOT', 'RIM'], ['HOT', 'DIR'], ['AWA', 'ADD'], ['DIR', 'AWA'],
  // the south
  ['RIF', 'LAN'], ['LAN', 'ABI'], ['ABI', 'HAW'], ['ARB', 'CHA'], ['ARB', 'DOR'], ['OMO', 'JIN'], ['JIN', 'MAG'],
  ['ADD', 'TIY'], ['TIY', 'RIF'], ['HAW', 'ARB'], ['ARB', 'JIN'], ['KAF', 'JIN'], ['HAW', 'BAL'],
  // transport
  ['$FLT', 'ADD'], ['$FLT', 'LAL'], ['$FLT', 'GON'], ['$FLT', 'BAH'], ['$FLT', 'AXU'], ['$FLT', 'DIR'],
  ['$FLT', 'ARB'], ['$FLT', 'JIN'], ['$JEE', 'ADD'], ['$JEE', 'DAN'], ['$JEE', 'OMO'], ['$JEE', 'BAL'],
  ['$JEE', 'SIM'], ['$JEE', 'RIF'], ['$TRN', 'ADD'], ['$TRN', 'DIR'], ['$TRN', 'AWA'], ['$BUS', 'ADD'],
  ['$BUS', 'BAH'], ['$BUS', 'GON'], ['$BUS', 'HAW'], ['$BUS', 'ARB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
