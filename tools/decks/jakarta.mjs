// Jakarta destination deck (Grand Tour plan). City deck under Indonesia. Not balanced yet.
// Day trips leave from Gambir station, Halim for the Whoosh, Marina Ancol for the islands or Soekarno-Hatta Airport (CGK).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JakartaDeck',
  title: 'Jakarta',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.70, 0.2% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kotaTua: [
    ['FAT', 'Fatahillah Square', 0.5, 3],
    ['HIS', 'Jakarta History Museum', 0.5, 3],
    ['WAY', 'Wayang Museum', 0.5, 3],
    ['FIN', 'Fine Arts and Ceramics Museum', 0.5, 3],
    ['BAT', 'Café Batavia', 0.5, 3],
    ['SUN', 'Sunda Kelapa harbour schooners', 0.5, 3, 'am'],
    ['MAR', 'Maritime Museum', 0.5, 3],
    ['BIK', 'Colourful bikes of Kota Tua', 0.5, 3],
    ['GLO', 'Glodok Chinatown', 0.5, 3],
    ['PET', 'Petak Sembilan market', 0.5, 3],
    ['DHA', 'Dharma Bhakti Temple', 0.5, 3],
  ],
  centralJakarta: [
    ['MON', 'Monas, the National Monument', 0.5, 3],
    ['IST', 'Istiqlal Mosque', 0.5, 3],
    ['CAT', 'Jakarta Cathedral', 0.5, 3],
    ['NAT', 'National Museum', 0.5, 3],
    ['GAL', 'National Gallery', 0.5, 3],
    ['MEN', 'Menteng', 0.5, 3],
    ['CIK', 'Cikini art centre', 0.5, 3],
    ['PAS', 'Pasar Baru', 0.5, 3],
    ['JAL', 'Jalan Sabang street food', 0.5, 3, 'pm'],
  ],
  southJakarta: [
    ['KEM', 'Kemang nightlife', 0.5, 3, 'pm'],
    ['SEN', 'SCBD rooftop bars', 0.5, 3, 'pm'],
    ['MAC', 'Museum MACAN', 0.5, 3],
    ['BLM', 'Blok M', 0.5, 3],
    ['RAG', 'Ragunan Zoo', 0.5, 3],
    ['SET', 'Setu Babakan Betawi village', 0.5, 3],
    ['GBK', 'Gelora Bung Karno', 0.5, 3],
  ],
  eastJakarta: [
    ['TMI', 'Taman Mini Indonesia Indah', 1, 3],
    ['LUB', 'Lubang Buaya monument', 0.5, 3],
  ],
  northJakarta: [
    ['ANC', 'Ancol Dreamland', 1, 3],
    ['SEA', 'SeaWorld Ancol', 0.5, 3],
    ['PIK', 'Pantai Indah Kapuk', 0.5, 3],
    ['MUA', 'Muara Angke fish market', 0.5, 3, 'am'],
    ['THO', 'Thousand Islands', 1, 3],
  ],
  food: [
    ['NAS', 'Nasi goreng', 0.5, 3],
    ['SAT', 'Satay', 0.5, 3, 'pm'],
    ['SOT', 'Soto Betawi', 0.5, 3],
    ['KER', 'Kerak telor', 0.5, 3],
    ['KOP', 'Kopi tubruk', 0.5, 3],
  ],
  dayTrips: [
    ['BOG', 'Bogor Botanical Gardens', 1, 3],
    ['PUN', 'Puncak tea plantations', 1, 3],
    ['BAN', 'Bandung', 1, 3],
    ['TAN', 'Tangkuban Perahu', 1, 3],
    ['KAW', 'Kawah Putih', 1, 3],
    ['UJK', 'Ujung Kulon', 1, 3],
    ['KRA', 'Krakatoa', 1, 3],
    ['ANY', 'Anyer beach', 1, 3],
    ['BAD', 'Baduy villages', 1, 3],
    ['CGK', 'Soekarno-Hatta Airport', 0.5, 3],
  ],
  transport: [
    ['$MRT', 'MRT Jakarta', 0.5, 3],
    ['$TRJ', 'TransJakarta', 0.5, 3],
    ['$OJE', 'Ojek', 0.5, 3],
    ['$BAJ', 'Bajaj', 0.5, 3],
    ['$WHO', 'Whoosh high-speed train', 0.5, 3],
  ],
};

export const links = [
  // Kota Tua
  ['FAT', 'HIS'], ['HIS', 'WAY'], ['WAY', 'FIN'], ['FAT', 'BAT'], ['FAT', 'BIK'], ['SUN', 'MAR'], ['GLO', 'PET'],
  ['PET', 'DHA'], ['GLO', 'FAT'], ['MAR', 'FAT'],
  // central Jakarta
  ['MON', 'IST'], ['IST', 'CAT'], ['MON', 'NAT'], ['NAT', 'GAL'], ['MEN', 'CIK'], ['PAS', 'IST'], ['JAL', 'MON'],
  ['GLO', 'MON'],
  // the south and east
  ['KEM', 'MAC'], ['SEN', 'GBK'], ['BLM', 'KEM'], ['RAG', 'SET'], ['MEN', 'SEN'], ['TMI', 'LUB'], ['TMI', 'GBK'],
  // the north
  ['ANC', 'SEA'], ['PIK', 'MUA'], ['MUA', 'SUN'], ['THO', 'ANC'], ['ANC', 'SUN'],
  // food
  ['NAS', 'JAL'], ['SAT', 'BLM'], ['SOT', 'SET'], ['KER', 'FAT'], ['KOP', 'GLO'],
  // day trips
  ['CGK', 'PIK'], ['CGK', 'dayTrips'], ['BOG', 'PUN'], ['PUN', 'BAN'], ['BAN', 'TAN'], ['TAN', 'KAW'], ['UJK', 'ANY'],
  ['ANY', 'KRA'], ['BAD', 'BOG'], ['CGK', 'FAT'],
  // transport
  ['$MRT', 'BLM'], ['$MRT', 'SEN'], ['$MRT', 'MON'], ['$MRT', 'GBK'], ['$TRJ', 'MON'], ['$TRJ', 'FAT'],
  ['$TRJ', 'BLM'], ['$TRJ', 'TMI'], ['$TRJ', 'ANC'], ['$TRJ', 'RAG'], ['$OJE', 'GLO'], ['$OJE', 'KEM'],
  ['$OJE', 'CIK'], ['$OJE', 'JAL'], ['$BAJ', 'PAS'], ['$BAJ', 'GLO'], ['$BAJ', 'PET'], ['$WHO', 'MON'],
  ['$WHO', 'BAN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
