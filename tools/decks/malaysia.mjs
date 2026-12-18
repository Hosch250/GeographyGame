// Malaysia destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// KLIA (KUL) is the hub; the ETS runs north to Penang, ferries reach the islands, and Borneo is an AirAsia flight away.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MalaysiaDeck',
  title: 'Malaysia',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kualaLumpur: [
    ['KUL', 'KLIA', 0.5, 2],
    ['PET', 'Petronas Towers skybridge', 0.5, 2],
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
    ['PUT', 'Putrajaya', 1, 2],
    ['KUA', 'Kuala Selangor fireflies', 0.5, 1, 'pm'],
    ['GEN', 'Genting Highlands', 1, 2],
  ],
  peninsulaWest: [
    ['PEN', 'Penang', 1, 2],
    ['GTN', 'George Town street art', 0.5, 2],
    ['HAW', 'Penang hawker food', 0.5, 2, 'pm'],
    ['KEK', 'Kek Lok Si', 0.5, 2],
    ['PHI', 'Penang Hill', 0.5, 2],
    ['CLA', 'Clan jetties', 0.5, 2],
    ['IPO', 'Ipoh', 1, 2],
    ['IPC', 'Ipoh cave temples', 0.5, 2],
    ['CAM', 'Cameron Highlands', 1, 2],
    ['TEA', 'BOH tea plantation', 0.5, 2],
    ['MOS', 'Mossy Forest', 0.5, 2],
    ['LAN', 'Langkawi', 1, 2],
    ['SKY', 'Langkawi Sky Bridge', 0.5, 2],
    ['MAN', 'Kilim mangroves', 0.5, 2],
    ['MEL', 'Melaka', 1, 2],
    ['JON', 'Jonker Street night market', 0.5, 2, 'pm'],
    ['STP', 'St. Paul\'s Hill', 0.5, 2],
    ['PAN', 'Pangkor Island', 1, 2],
  ],
  peninsulaEast: [
    ['TAM', 'Taman Negara', 1, 2],
    ['CAN', 'Canopy walkway', 0.5, 1],
    ['PER', 'Perhentian Islands', 1, 2],
    ['RED', 'Redang', 1, 2],
    ['TIO', 'Tioman', 1, 2],
    ['KOT', 'Kota Bharu market', 1, 2],
    ['KUT', 'Kuala Terengganu', 1, 1],
    ['CHE', 'Cherating turtles', 1, 1],
  ],
  borneoSabah: [
    ['BKI', 'Kota Kinabalu', 1, 2],
    ['KIN', 'Mount Kinabalu', 1, 2],
    ['KIP', 'Kinabalu Park', 1, 2],
    ['SEP', 'Sepilok orangutans', 1, 2],
    ['SUN', 'Sun Bear Centre', 0.5, 2],
    ['KIA', 'Kinabatangan River', 1, 2],
    ['DAN', 'Danum Valley', 1, 2],
    ['SIP', 'Sipadan', 1, 2],
    ['MAB', 'Mabul', 1, 2],
    ['TUN', 'Tunku Abdul Rahman islands', 1, 2],
  ],
  borneoSarawak: [
    ['KCH', 'Kuching', 1, 2],
    ['SEM', 'Semenggoh orangutans', 0.5, 1],
    ['BAK', 'Bako proboscis monkeys', 1, 2],
    ['LON', 'Longhouse stay', 1, 1],
    ['RAI', 'Rainforest World Music Festival', 1, 1],
    ['MUL', 'Mulu caves', 1, 2],
    ['PIN', 'Mulu Pinnacles', 1, 1],
    ['NIA', 'Niah Caves', 1, 1],
  ],
  transport: [
    ['$ETS', 'ETS train', 1, 1],
    ['$GRB', 'Grab', 0.5, 1],
    ['$FER', 'Island ferry', 0.5, 2],
    ['$JUN', 'Jungle Railway', 1, 1],
    ['$DOM', 'AirAsia flight', 0.5, 2],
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
  ['GEN', 'TAM'], ['TAM', 'CAN'], ['KOT', 'PER'], ['KUT', 'RED'], ['KUT', 'CHE'], ['KOT', 'KUT'], ['CHE', 'TIO'],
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
