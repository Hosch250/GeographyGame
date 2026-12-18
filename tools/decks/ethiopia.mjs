// Ethiopia destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Addis Ababa (ADD) is the hub; Ethiopian Airlines flies the historic circuit, and 4x4s cover the south and the Danakil.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'EthiopiaDeck',
  title: 'Ethiopia',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  addisAbaba: [
    ['ADD', 'Bole Airport', 0.5, 2],
    ['NMU', 'National Museum and Lucy', 0.5, 2],
    ['HTC', 'Holy Trinity Cathedral', 0.5, 2],
    ['MER', 'Merkato', 0.5, 2],
    ['UNP', 'Unity Park', 0.5, 2],
    ['ENT', 'Entoto', 0.5, 2],
    ['CER', 'Coffee ceremony', 0.5, 2],
    ['CUL', 'Cultural dinner and dance', 0.5, 2, 'pm'],
    ['TOM', 'Tomoca coffee', 0.5, 2],
    ['TEJ', 'Tej house', 0.5, 2, 'pm'],
  ],
  northernHistoricCircuit: [
    ['LAL', 'Lalibela rock churches', 1, 2],
    ['BGI', 'Bete Giyorgis', 0.5, 2],
    ['LMS', 'Lalibela Mass at dawn', 0.5, 2, 'am'],
    ['ASH', 'Asheton Maryam', 1, 2],
    ['YIM', 'Yemrehanna Kristos', 1, 2],
    ['GON', 'Gondar\'s Fasil Ghebbi', 1, 2],
    ['DEB', 'Debre Berhan Selassie', 0.5, 2],
    ['FAS', 'Fasilides\' Bath', 0.5, 2],
    ['TIM', 'Timkat festival', 1, 2],
    ['BAH', 'Bahir Dar', 1, 2],
    ['TAN', 'Lake Tana monasteries', 1, 2],
    ['BLN', 'Blue Nile Falls', 1, 2],
    ['AXU', 'Axum obelisks', 1, 2],
    ['QUE', 'Queen of Sheba\'s palace', 0.5, 2],
    ['ARK', 'Church of Our Lady Mary of Zion', 0.5, 2],
    ['YEH', 'Yeha temple', 1, 2],
  ],
  mountains: [
    ['SIM', 'Simien Mountains', 1, 2],
    ['GEL', 'Gelada baboons', 1, 2],
    ['RAS', 'Ras Dashen', 1, 2],
    ['WAL', 'Walia ibex', 1, 2],
    ['BAL', 'Bale Mountains', 1, 2],
    ['WOL', 'Ethiopian wolves', 1, 2],
    ['HAR', 'Harenna Forest', 1, 2],
    ['SOF', 'Sof Omar caves', 1, 2],
  ],
  tigray: [
    ['TIG', 'Gheralta rock churches', 1, 2],
    ['ABU', 'Abuna Yemata Guh', 1, 2],
    ['DAN', 'Danakil Depression', 1, 2],
    ['ERT', 'Erta Ale lava lake', 1, 2],
    ['DAL', 'Dallol', 1, 2],
    ['SAL', 'Salt caravans', 1, 2],
  ],
  east: [
    ['HOT', 'Harar old town', 1, 2],
    ['HYE', 'Hyena feeding', 0.5, 2, 'pm'],
    ['RIM', 'Rimbaud\'s House', 0.5, 2],
    ['DIR', 'Dire Dawa', 1, 2],
    ['AWA', 'Awash National Park', 1, 2],
  ],
  south: [
    ['RIF', 'Rift Valley lakes', 1, 2],
    ['LAN', 'Lake Langano', 1, 2],
    ['ABI', 'Abijatta-Shalla', 1, 2],
    ['HAW', 'Hawassa fish market', 1, 2],
    ['ARB', 'Arba Minch', 1, 2],
    ['CHA', 'Lake Chamo crocodiles', 1, 2],
    ['DOR', 'Dorze village', 1, 2],
    ['OMO', 'Omo Valley tribes', 1, 2],
    ['JIN', 'Jinka', 1, 2],
    ['MAG', 'Mago National Park', 1, 2],
    ['TIY', 'Tiya stelae', 1, 2],
    ['KAF', 'Kaffa wild coffee forest', 1, 2],
  ],
  transport: [
    ['$FLT', 'Ethiopian Airlines domestic flight', 0.5, 2],
    ['$JEE', '4x4', 0.5, 2],
    ['$TRN', 'Addis–Djibouti railway', 0.5, 2],
    ['$BUS', 'Sky Bus', 0.5, 2],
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
