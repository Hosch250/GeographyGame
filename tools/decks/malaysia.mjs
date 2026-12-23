// Malaysia destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// KLIA (KUL) is the hub; the ETS runs north to Penang, ferries reach the islands, and Borneo is an AirAsia flight away.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MalaysiaDeck',
  title: 'Malaysia',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kualaLumpur: [
    ['PET', 'Petronas Towers skybridge', 0.5, 4],
    ['KLT', 'KL Tower', 0.5, 3],
    ['BAT', 'Batu Caves', 0.5, 4],
    ['MER', 'Merdeka Square', 0.5, 4],
    ['CEN', 'Central Market', 0.5, 4],
    ['PEA', 'Petaling Street', 0.5, 3],
    ['JAL', 'Jalan Alor night food', 0.5, 3, 'pm'],
    ['BUK', 'Bukit Bintang', 0.5, 3, 'pm'],
    ['ISL', 'Islamic Arts Museum', 0.5, 4],
    ['THE', 'Thean Hou Temple', 0.5, 4],
    ['KLE', 'KL Forest Eco Park', 0.5, 4],
    ['NAS', 'Nasi lemak breakfast', 0.5, 3],
    ['ROO', 'Rooftop bar', 0.5, 3, 'pm'],
  ],
  klia: [
    ['KUL', 'KLIA', 0.5, 3],
  ],
  putrajaya: [
    ['PUT', 'Putrajaya', 1, 3],
  ],
  genting: [
    ['GEN', 'Genting Highlands', 1, 3],
  ],
  kualaSelangor: [
    ['KUA', 'Kuala Selangor fireflies', 0.5, 3, 'pm'],
  ],
  penang: [
    ['PEN', 'Penang', 1, 3],
    ['GTN', 'George Town street art', 0.5, 3],
    ['HAW', 'Penang hawker food', 0.5, 3, 'pm'],
    ['KEK', 'Kek Lok Si', 0.5, 3],
    ['PHI', 'Penang Hill', 0.5, 3],
    ['CLA', 'Clan jetties', 0.5, 3],
  ],
  ipoh: [
    ['IPO', 'Ipoh', 1, 3],
    ['IPC', 'Ipoh cave temples', 0.5, 3],
  ],
  cameronHighlands: [
    ['CAM', 'Cameron Highlands', 1, 3],
    ['TEA', 'BOH tea plantation', 0.5, 3],
    ['MOS', 'Mossy Forest', 0.5, 3],
  ],
  langkawi: [
    ['LAN', 'Langkawi', 1, 3],
    ['SKY', 'Langkawi Sky Bridge', 0.5, 3],
    ['MAN', 'Kilim mangroves', 0.5, 3],
  ],
  melaka: [
    ['MEL', 'Melaka', 1, 3],
    ['JON', 'Jonker Street night market', 0.5, 3, 'pm'],
    ['STP', 'St. Paul\'s Hill', 0.5, 3],
  ],
  pangkor: [
    ['PAN', 'Pangkor Island', 1, 3],
  ],
  tamanNegara: [
    ['TAM', 'Taman Negara', 1, 3],
    ['CAN', 'Canopy walkway', 0.5, 3],
  ],
  perhentian: [
    ['PER', 'Perhentian Islands', 1, 3],
  ],
  redang: [
    ['RED', 'Redang', 1, 3],
  ],
  tioman: [
    ['TIO', 'Tioman', 1, 3],
  ],
  kotaBharu: [
    ['KOT', 'Kota Bharu market', 1, 3],
  ],
  kualaTerengganu: [
    ['KUT', 'Kuala Terengganu', 1, 3],
  ],
  cherating: [
    ['CHE', 'Cherating turtles', 1, 3],
  ],
  kotaKinabalu: [
    ['BKI', 'Kota Kinabalu', 1, 3],
    ['TUN', 'Tunku Abdul Rahman islands', 1, 3],
  ],
  kinabalu: [
    ['KIN', 'Mount Kinabalu', 1, 3],
    ['KIP', 'Kinabalu Park', 1, 3],
  ],
  sandakan: [
    ['SEP', 'Sepilok orangutans', 1, 3],
    ['SUN', 'Sun Bear Centre', 0.5, 3],
  ],
  kinabatangan: [
    ['KIA', 'Kinabatangan River', 1, 3],
  ],
  danumValley: [
    ['DAN', 'Danum Valley', 1, 3],
  ],
  semporna: [
    ['SIP', 'Sipadan', 1, 3],
    ['MAB', 'Mabul', 1, 3],
  ],
  kuching: [
    ['KCH', 'Kuching', 1, 3],
    ['SEM', 'Semenggoh orangutans', 0.5, 3],
    ['BAK', 'Bako proboscis monkeys', 1, 3],
    ['RAI', 'Rainforest World Music Festival', 1, 3],
  ],
  longhouse: [
    ['LON', 'Longhouse stay', 1, 3],
  ],
  mulu: [
    ['MUL', 'Mulu caves', 1, 3],
    ['PIN', 'Mulu Pinnacles', 1, 3],
  ],
  niah: [
    ['NIA', 'Niah Caves', 1, 3],
  ],
  transport: [
    ['$ETS', 'ETS train', 1, 3],
    ['$GRB', 'Grab', 0.5, 3],
    ['$FER', 'Island ferry', 0.5, 3],
    ['$JUN', 'Jungle Railway', 1, 3],
    ['$DOM', 'AirAsia flight', 0.5, 3],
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
  ['$ETS', 'KUL'], ['$ETS', 'IPO'], ['$ETS', 'PEN'], ['$ETS', 'BAT'], ['$GRB', 'KUL'], ['$GRB', 'PET'],
  ['$GRB', 'MER'], ['$GRB', 'BUK'], ['$GRB', 'BAT'], ['$FER', 'PEN'], ['$FER', 'LAN'], ['$FER', 'PAN'],
  ['$FER', 'PER'], ['$FER', 'RED'], ['$FER', 'TIO'], ['$FER', 'TUN'], ['$FER', 'SIP'], ['$JUN', 'TAM'],
  ['$JUN', 'KOT'], ['$DOM', 'KUL'], ['$DOM', 'PEN'], ['$DOM', 'LAN'], ['$DOM', 'KOT'], ['$DOM', 'BKI'],
  ['$DOM', 'KCH'], ['$DOM', 'MUL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
