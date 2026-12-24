// Malaysia destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// KLIA (KUL) is the hub; the ETS runs north to Penang, ferries reach the islands, and Borneo is an AirAsia flight away.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MalaysiaDeck',
  title: 'Malaysia',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.82, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kualaLumpur: [
    ['PET', 'Petronas Towers skybridge', 0.5, 1],
    ['KLT', 'KL Tower', 0.5, 2],
    ['BAT', 'Batu Caves', 0.5, 2],
    ['MER', 'Merdeka Square', 0.5, 2],
    ['CEN', 'Central Market', 0.5, 2],
    ['PEA', 'Petaling Street', 0.5, 2],
    ['JAL', 'Jalan Alor night food', 0.5, 1, 'pm'],
    ['BUK', 'Bukit Bintang', 0.5, 1, 'pm'],
    ['ISL', 'Islamic Arts Museum', 0.5, 2],
    ['THE', 'Thean Hou Temple', 0.5, 2],
    ['KLE', 'KL Forest Eco Park', 0.5, 2],
    ['NAS', 'Nasi lemak breakfast', 0.5, 2],
    ['ROO', 'Rooftop bar', 0.5, 1, 'pm'],
    ['JAM', 'Masjid Jamek', 0.5, 2],
    ['CHK', 'Chow Kit market', 0.5, 2],
    ['KLB', 'KL Bird Park', 0.5, 2],
    ['LIT', 'Little India, Brickfields', 0.5, 2],
    ['KAM', 'Kampung Baru', 0.5, 2],
    ['AQU', 'Aquaria KLCC', 0.5, 2],
    ['NMM', 'National Museum', 0.5, 2],
  ],
  klia: [
    ['KUL', 'KLIA', 0.5, 1],
  ],
  putrajaya: [
    ['PUT', 'Putrajaya', 1, 1],
    ['PMQ', 'Putra Mosque', 0.5, 1],
  ],
  genting: [
    ['GEN', 'Genting Highlands', 1, 1],
    ['CHN', 'Chin Swee Caves Temple', 0.5, 1],
  ],
  kualaSelangor: [
    ['KUA', 'Kuala Selangor fireflies', 0.5, 1, 'pm'],
  ],
  penang: [
    ['PEN', 'Penang', 1, 1],
    ['GTN', 'George Town street art', 0.5, 1],
    ['HAW', 'Penang hawker food', 0.5, 1, 'pm'],
    ['KEK', 'Kek Lok Si', 0.5, 1],
    ['PHI', 'Penang Hill', 0.5, 1],
    ['CLA', 'Clan jetties', 0.5, 1],
    ['PPM', 'Pinang Peranakan Mansion', 0.5, 1],
    ['BTF', 'Batu Ferringhi', 0.5, 1],
    ['BOT', 'Penang Botanic Gardens', 0.5, 1],
    ['BLM', 'Blue Mansion', 0.5, 1],
    ['ENT', 'Entopia butterfly farm', 0.5, 1],
  ],
  ipoh: [
    ['IPO', 'Ipoh', 1, 1],
    ['IPC', 'Ipoh cave temples', 0.5, 1],
    ['WCO', 'Ipoh old town white coffee', 0.5, 1],
    ['KEL', 'Kellie\'s Castle', 0.5, 1],
    ['GUA', 'Gua Tempurung', 0.5, 1],
    ['CON', 'Concubine Lane', 0.5, 1],
  ],
  cameronHighlands: [
    ['CAM', 'Cameron Highlands', 1, 1],
    ['TEA', 'BOH tea plantation', 0.5, 1],
    ['MOS', 'Mossy Forest', 0.5, 1],
    ['SFA', 'Strawberry farms', 0.5, 1],
    ['BRI', 'Brinchang night market', 0.5, 1],
  ],
  langkawi: [
    ['LAN', 'Langkawi', 1, 1],
    ['SKY', 'Langkawi Sky Bridge', 0.5, 1],
    ['MAN', 'Kilim mangroves', 0.5, 1],
    ['PCE', 'Pantai Cenang', 0.5, 1],
    ['TWS', 'Seven Wells waterfall', 0.5, 1],
    ['EAG', 'Eagle Square', 0.5, 1],
  ],
  melaka: [
    ['MEL', 'Melaka', 1, 1],
    ['JON', 'Jonker Street night market', 0.5, 1, 'pm'],
    ['STP', 'St. Paul\'s Hill', 0.5, 1],
    ['MRC', 'Melaka river cruise', 0.5, 1, 'pm'],
    ['AFA', 'A Famosa', 0.5, 1],
    ['CHM', 'Cheng Hoon Teng', 0.5, 1],
    ['BAB', 'Baba Nyonya Heritage Museum', 0.5, 1],
  ],
  pangkor: [
    ['PAN', 'Pangkor Island', 1, 1],
  ],
  tamanNegara: [
    ['TAM', 'Taman Negara', 1, 1],
    ['CAN', 'Canopy walkway', 0.5, 1],
    ['LBR', 'Lata Berkoh rapids', 0.5, 1],
  ],
  perhentian: [
    ['PER', 'Perhentian Islands', 1, 1],
  ],
  redang: [
    ['RED', 'Redang', 1, 1],
  ],
  tioman: [
    ['TIO', 'Tioman', 1, 1],
    ['JUA', 'Juara beach', 0.5, 1],
  ],
  kotaBharu: [
    ['KOT', 'Kota Bharu market', 1, 1],
  ],
  kualaTerengganu: [
    ['KUT', 'Kuala Terengganu', 1, 1],
  ],
  cherating: [
    ['CHE', 'Cherating turtles', 1, 1],
  ],
  kotaKinabalu: [
    ['BKI', 'Kota Kinabalu', 1, 1],
    ['TUN', 'Tunku Abdul Rahman islands', 1, 1],
    ['GAY', 'Gaya Street Sunday market', 0.5, 1],
    ['SIG', 'Signal Hill', 0.5, 1],
  ],
  kinabalu: [
    ['KIN', 'Mount Kinabalu', 1, 1],
    ['KIP', 'Kinabalu Park', 1, 1],
    ['POR', 'Poring hot springs', 0.5, 1],
    ['DES', 'Desa dairy farm', 0.5, 1],
  ],
  sandakan: [
    ['SEP', 'Sepilok orangutans', 1, 1],
    ['SUN', 'Sun Bear Centre', 0.5, 1],
  ],
  kinabatangan: [
    ['KIA', 'Kinabatangan River', 1, 1],
  ],
  danumValley: [
    ['DAN', 'Danum Valley', 1, 1],
  ],
  semporna: [
    ['SIP', 'Sipadan', 1, 1],
    ['MAB', 'Mabul', 1, 1],
  ],
  kuching: [
    ['KCH', 'Kuching', 1, 1],
    ['SEM', 'Semenggoh orangutans', 0.5, 1],
    ['BAK', 'Bako proboscis monkeys', 1, 1],
    ['RAI', 'Rainforest World Music Festival', 1, 1],
    ['SCV', 'Sarawak Cultural Village', 0.5, 1],
    ['WAT', 'Kuching waterfront', 0.5, 1],
    ['CTM', 'Cat Museum', 0.5, 1],
  ],
  longhouse: [
    ['LON', 'Longhouse stay', 1, 1],
  ],
  mulu: [
    ['MUL', 'Mulu caves', 1, 1],
    ['PIN', 'Mulu Pinnacles', 1, 1],
  ],
  niah: [
    ['NIA', 'Niah Caves', 1, 1],
  ],
  transport: [
    ['$ETS', 'ETS train', 1, 2],
    ['$GRB', 'Grab around KL', 0.5, 2],
    ['$FPL', 'Ferry Penang–Langkawi', 0.5, 1],
    ['$BEI', 'Boat to the east-coast islands', 0.5, 1],
    ['$JUN', 'Jungle Railway', 1, 1],
    ['$FKB', 'Flight KL–Kota Kinabalu', 0.5, 1],
    ['$FKC', 'Flight KL–Kuching', 0.5, 1],
    ['$FCM', 'Flight Kuching–Mulu', 0.5, 1],
    ['$FKL', 'Flight KL–Langkawi', 0.5, 1],
    ['$BKS', 'Bus Kota Kinabalu–Sandakan', 1, 1],
  ],
};

export const links = [
  // Kuala Lumpur
  ['PET', 'KLT'], ['KLT', 'BUK'], ['BUK', 'JAL'], ['KLT', 'KLE'], ['MER', 'CEN'], ['CEN', 'PEA'], ['PEA', 'THE'],
  ['MER', 'ISL'], ['ISL', 'THE'], ['NAS', 'MER'], ['ROO', 'PET'], ['BUK', 'PET'], ['KUL', 'PUT'], ['PUT', 'THE'],
  ['BAT', 'GEN'], ['BAT', 'PET'], ['KUA', 'BAT'],
  // the west coast
  ['PEN', 'GTN'], ['GTN', 'HAW'], ['GTN', 'CLA'], ['PEN', 'KEK'], ['KEK', 'PHI'], ['IPO', 'IPC'], ['IPO', 'CAM'],
  ['CAM', 'TEA'], ['TEA', 'MOS'], ['IPO', 'PAN'], ['IPO', 'PEN'], ['LAN', 'SKY'], ['LAN', 'MAN'], ['MEL', 'JON'],
  ['JON', 'STP'], ['KUL', 'MEL'], ['BAT', 'IPO'],
  // the east coast
  ['GEN', 'TAM'], ['TAM', 'CAN'], ['KOT', 'PER'], ['KUT', 'RED'], ['KUT', 'CHE'], ['KOT', 'KUT'], ['CHE', 'TIO'], ['PER', 'RED'],
  ['TAM', 'KUT'],
  // Sabah
  ['BKI', 'TUN'], ['BKI', 'KIP'], ['KIP', 'KIN'], ['KIP', 'SEP'], ['SEP', 'SUN'], ['SEP', 'KIA'], ['KIA', 'DAN'],
  ['DAN', 'SIP'], ['SIP', 'MAB'],
  // Sarawak
  ['KCH', 'SEM'], ['KCH', 'BAK'], ['KCH', 'LON'], ['KCH', 'RAI'], ['MUL', 'PIN'], ['NIA', 'MUL'], ['NIA', 'LON'],
  // transport
  // retune: transport lines and new links
  ['$ETS', 'kualaLumpur'], ['$ETS', 'ipoh'], ['$ETS', 'penang'], ['$GRB', 'kualaLumpur'], ['$GRB', 'klia'], ['$GRB', 'putrajaya'], ['$GRB', 'genting'],
  ['$GRB', 'kualaSelangor'], ['$FPL', 'penang'], ['$FPL', 'langkawi'], ['$BEI', 'kotaBharu'], ['$BEI', 'perhentian'], ['$BEI', 'kualaTerengganu'], ['$BEI', 'redang'],
  ['$JUN', 'tamanNegara'], ['$JUN', 'kotaBharu'], ['$FKB', 'KUL'], ['$FKB', 'BKI'], ['$FKC', 'KUL'], ['$FKC', 'KCH'], ['$FCM', 'KCH'],
  ['$FCM', 'MUL'], ['$FKL', 'KUL'], ['$FKL', 'LAN'], ['$BKS', 'kotaKinabalu'], ['$BKS', 'kinabalu'], ['$BKS', 'sandakan'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
