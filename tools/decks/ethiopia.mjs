// Ethiopia destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Addis Ababa (ADD) is the hub; Ethiopian Airlines flies the historic circuit, and 4x4s cover the south and the Danakil.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'EthiopiaDeck',
  title: 'Ethiopia',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.83, 0.2% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['CUL', 'Cultural dinner and dance', 0.5, 1, 'pm'],
    ['TOM', 'Tomoca coffee', 0.5, 2],
    ['TEJ', 'Tej house', 0.5, 1, 'pm'],
    ['SGC', 'St George\'s Cathedral', 0.5, 2],
    ['ETM', 'Ethnological Museum', 0.5, 2],
    ['RTM', 'Red Terror Martyrs\' Museum', 0.5, 2],
  ],
  northernHistoricCircuit: [
    ['LAL', 'Lalibela rock churches', 1, 1],
    ['BGI', 'Bete Giyorgis', 0.5, 1],
    ['LMS', 'Lalibela Mass at dawn', 0.5, 1, 'am'],
    ['ASH', 'Asheton Maryam', 1, 1],
    ['YIM', 'Yemrehanna Kristos', 1, 1],
    ['GON', 'Gondar\'s Fasil Ghebbi', 1, 2],
    ['DEB', 'Debre Berhan Selassie', 0.5, 2],
    ['FAS', 'Fasilides\' Bath', 0.5, 2],
    ['TIM', 'Timkat festival', 1, 2],
    ['BAH', 'Bahir Dar', 1, 2],
    ['TAN', 'Lake Tana monasteries', 1, 2],
    ['BLN', 'Blue Nile Falls', 1, 2],
    ['AXU', 'Axum obelisks', 1, 1],
    ['QUE', 'Queen of Sheba\'s palace', 0.5, 1],
    ['ARK', 'Church of Our Lady Mary of Zion', 0.5, 1],
    ['YEH', 'Yeha temple', 1, 1],
    ['GOR', 'Gorgora on Lake Tana', 0.5, 2],
    ['NAK', 'Na\'akuto La\'ab', 0.5, 1],
    ['KAL', 'Tomb of King Kaleb, Axum', 0.5, 1],
  ],
  mountains: [
    ['SIM', 'Simien Mountains', 1, 1],
    ['GEL', 'Gelada baboons', 1, 1],
    ['RAS', 'Ras Dashen', 1, 1],
    ['WAL', 'Walia ibex', 1, 1],
    ['BAL', 'Bale Mountains', 1, 1],
    ['WOL', 'Ethiopian wolves', 1, 1],
    ['HAR', 'Harenna Forest', 1, 1],
    ['SOF', 'Sof Omar caves', 1, 1],
    ['CHE', 'Chennek camp in the Simiens', 0.5, 1],
  ],
  tigray: [
    ['TIG', 'Gheralta rock churches', 1, 2],
    ['ABU', 'Abuna Yemata Guh', 1, 1],
    ['DAN', 'Danakil Depression', 1, 1],
    ['ERT', 'Erta Ale lava lake', 1, 1],
    ['DAL', 'Dallol', 1, 1],
    ['SAL', 'Salt caravans', 1, 1],
    ['DDA', 'Debre Damo monastery', 0.5, 1],
  ],
  east: [
    ['HOT', 'Harar old town', 1, 1],
    ['HYE', 'Hyena feeding', 0.5, 1, 'pm'],
    ['RIM', 'Rimbaud\'s House', 0.5, 1],
    ['DIR', 'Dire Dawa', 1, 1],
    ['AWA', 'Awash National Park', 1, 1],
    ['BAB', 'Babile elephant sanctuary', 0.5, 1],
  ],
  south: [
    ['RIF', 'Rift Valley lakes', 1, 2],
    ['LAN', 'Lake Langano', 1, 2],
    ['ABI', 'Abijatta-Shalla', 1, 2],
    ['HAW', 'Hawassa fish market', 1, 2],
    ['ARB', 'Arba Minch', 1, 2],
    ['CHA', 'Lake Chamo crocodiles', 1, 2],
    ['DOR', 'Dorze village', 1, 2],
    ['OMO', 'Omo Valley tribes', 1, 1],
    ['JIN', 'Jinka', 1, 1],
    ['MAG', 'Mago National Park', 1, 1],
    ['TIY', 'Tiya stelae', 1, 2],
    ['KAF', 'Kaffa wild coffee forest', 1, 1],
    ['KON', 'Konso terraces', 1, 2],
    ['WEN', 'Wenchi crater lake', 1, 2],
  ],
  transport: [
    ['$TRN', 'Addis–Djibouti railway', 0.5, 1],
    ['$BUS', 'Sky Bus', 0.5, 1],
    ['$FHI', 'Flight on the historic route', 0.5, 1],
    ['$FSO', 'Flight to the south', 0.5, 2],
    ['$JSI', '4x4 into the Simiens', 0.5, 2],
    ['$JRB', '4x4 from the Rift Valley to Bale', 0.5, 2],
    ['$FAX', 'Flight to Axum', 0.5, 1],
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
  ['$TRN', 'ADD'], ['$TRN', 'DIR'], ['$TRN', 'AWA'], ['$BUS', 'ADD'],
  ['$BUS', 'BAH'], ['$BUS', 'GON'], ['$BUS', 'HAW'], ['$BUS', 'ARB'],
  // retune: transport lines and new links
  ['$FHI', 'ADD'], ['$FHI', 'LAL'], ['$FSO', 'ADD'], ['$FSO', 'ARB'], 
  // retune: transport lines and new links
  ['$JSI', 'GON'], ['$JSI', 'DEB'], ['$JSI', 'FAS'], ['$JSI', 'TIM'], ['$JSI', 'GOR'], ['$JSI', 'SIM'], ['$JSI', 'GEL'],
  ['$JSI', 'RAS'], ['$JSI', 'WAL'], ['$JSI', 'CHE'], ['$JRB', 'RIF'], ['$JRB', 'LAN'], ['$JRB', 'ABI'], ['$JRB', 'HAW'],
  ['$JRB', 'BAL'], ['$JRB', 'WOL'], ['$JRB', 'HAR'], ['$JRB', 'SOF'],
  // retune: transport lines and new links
  ['$FAX', 'ADD'], ['$FAX', 'AXU'],
];
// Links that do not hold: the far sides of spread-out areas.
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SIM', 'BAL'], ['SIM', 'WOL'], ['SIM', 'HAR'], ['SIM', 'SOF'], ['GEL', 'BAL'], ['GEL', 'WOL'], ['GEL', 'HAR'], ['GEL', 'SOF'],
  ['RAS', 'BAL'], ['RAS', 'WOL'], ['RAS', 'HAR'], ['RAS', 'SOF'], ['WAL', 'BAL'], ['WAL', 'WOL'], ['WAL', 'HAR'], ['WAL', 'SOF'],
  ['CHE', 'BAL'], ['CHE', 'WOL'], ['CHE', 'HAR'], ['CHE', 'SOF'], ['LAL', 'GON'], ['LAL', 'DEB'], ['LAL', 'FAS'], ['LAL', 'TIM'],
  ['LAL', 'GOR'], ['LAL', 'BAH'], ['LAL', 'TAN'], ['LAL', 'BLN'], ['LAL', 'AXU'], ['LAL', 'QUE'], ['LAL', 'ARK'], ['LAL', 'YEH'],
  ['LAL', 'KAL'], ['BGI', 'GON'], ['BGI', 'DEB'], ['BGI', 'FAS'], ['BGI', 'TIM'], ['BGI', 'GOR'], ['BGI', 'BAH'], ['BGI', 'TAN'],
  ['BGI', 'BLN'], ['BGI', 'AXU'], ['BGI', 'QUE'], ['BGI', 'ARK'], ['BGI', 'YEH'], ['BGI', 'KAL'], ['LMS', 'GON'], ['LMS', 'DEB'],
  ['LMS', 'FAS'], ['LMS', 'TIM'], ['LMS', 'GOR'], ['LMS', 'BAH'], ['LMS', 'TAN'], ['LMS', 'BLN'], ['LMS', 'AXU'], ['LMS', 'QUE'],
  ['LMS', 'ARK'], ['LMS', 'YEH'], ['LMS', 'KAL'], ['ASH', 'GON'], ['ASH', 'DEB'], ['ASH', 'FAS'], ['ASH', 'TIM'], ['ASH', 'GOR'],
  ['ASH', 'BAH'], ['ASH', 'TAN'], ['ASH', 'BLN'], ['ASH', 'AXU'], ['ASH', 'QUE'], ['ASH', 'ARK'], ['ASH', 'YEH'], ['ASH', 'KAL'],
  ['YIM', 'GON'], ['YIM', 'DEB'], ['YIM', 'FAS'], ['YIM', 'TIM'], ['YIM', 'GOR'], ['YIM', 'BAH'], ['YIM', 'TAN'], ['YIM', 'BLN'],
  ['YIM', 'AXU'], ['YIM', 'QUE'], ['YIM', 'ARK'], ['YIM', 'YEH'], ['YIM', 'KAL'], ['NAK', 'GON'], ['NAK', 'DEB'], ['NAK', 'FAS'],
  ['NAK', 'TIM'], ['NAK', 'GOR'], ['NAK', 'BAH'], ['NAK', 'TAN'], ['NAK', 'BLN'], ['NAK', 'AXU'], ['NAK', 'QUE'], ['NAK', 'ARK'],
  ['NAK', 'YEH'], ['NAK', 'KAL'], ['AXU', 'GON'], ['AXU', 'DEB'], ['AXU', 'FAS'], ['AXU', 'TIM'], ['AXU', 'GOR'], ['AXU', 'BAH'],
  ['AXU', 'TAN'], ['AXU', 'BLN'], ['QUE', 'GON'], ['QUE', 'DEB'], ['QUE', 'FAS'], ['QUE', 'TIM'], ['QUE', 'GOR'], ['QUE', 'BAH'],
  ['QUE', 'TAN'], ['QUE', 'BLN'], ['ARK', 'GON'], ['ARK', 'DEB'], ['ARK', 'FAS'], ['ARK', 'TIM'], ['ARK', 'GOR'], ['ARK', 'BAH'],
  ['ARK', 'TAN'], ['ARK', 'BLN'], ['YEH', 'GON'], ['YEH', 'DEB'], ['YEH', 'FAS'], ['YEH', 'TIM'], ['YEH', 'GOR'], ['YEH', 'BAH'],
  ['YEH', 'TAN'], ['YEH', 'BLN'], ['KAL', 'GON'], ['KAL', 'DEB'], ['KAL', 'FAS'], ['KAL', 'TIM'], ['KAL', 'GOR'], ['KAL', 'BAH'],
  ['KAL', 'TAN'], ['KAL', 'BLN'], ['RIF', 'OMO'], ['RIF', 'JIN'], ['RIF', 'MAG'], ['LAN', 'OMO'], ['LAN', 'JIN'], ['LAN', 'MAG'],
  ['ABI', 'OMO'], ['ABI', 'JIN'], ['ABI', 'MAG'], ['HAW', 'OMO'], ['HAW', 'JIN'], ['HAW', 'MAG'], ['TIY', 'OMO'], ['TIY', 'JIN'],
  ['TIY', 'MAG'], ['WEN', 'OMO'], ['WEN', 'JIN'], ['WEN', 'MAG'], ['KAF', 'OMO'], ['KAF', 'JIN'], ['KAF', 'MAG'], ['KAF', 'ARB'],
  ['KAF', 'CHA'], ['KAF', 'DOR'], ['KAF', 'KON'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
