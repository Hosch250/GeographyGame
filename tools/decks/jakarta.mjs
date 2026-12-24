// Jakarta destination deck (Grand Tour plan). City deck under Indonesia. Not balanced yet.
// Day trips leave from Gambir station, Halim for the Whoosh, Marina Ancol for the islands or Soekarno-Hatta Airport (CGK).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JakartaDeck',
  title: 'Jakarta',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.94, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kotaTua: [
    ['FAT', 'Fatahillah Square', 0.5, 2],
    ['HIS', 'Jakarta History Museum', 0.5, 2],
    ['WAY', 'Wayang Museum', 0.5, 2],
    ['FIN', 'Fine Arts and Ceramics Museum', 0.5, 2],
    ['BAT', 'Café Batavia', 0.5, 2],
    ['SUN', 'Sunda Kelapa harbour schooners', 0.5, 1, 'am'],
    ['MAR', 'Maritime Museum', 0.5, 2],
    ['BIK', 'Colourful bikes of Kota Tua', 0.5, 2],
    ['GLO', 'Glodok Chinatown', 0.5, 2],
    ['PET', 'Petak Sembilan market', 0.5, 2],
    ['DHA', 'Dharma Bhakti Temple', 0.5, 2],
    ['KOT', 'Kota tram station', 0.5, 2],
    ['TOK', 'Toko Merah', 0.5, 2],
  ],
  centralJakarta: [
    ['MON', 'Monas, the National Monument', 0.5, 2],
    ['IST', 'Istiqlal Mosque', 0.5, 2],
    ['CAT', 'Jakarta Cathedral', 0.5, 2],
    ['NAT', 'National Museum', 0.5, 2],
    ['GAL', 'National Gallery', 0.5, 2],
    ['MEN', 'Menteng', 0.5, 2],
    ['CIK', 'Cikini art centre', 0.5, 2],
    ['PAS', 'Pasar Baru', 0.5, 2],
    ['JAL', 'Jalan Sabang street food', 0.5, 1, 'pm'],
    ['TPA', 'Textile Museum', 0.5, 2],
    ['TAM', 'Taman Ismail Marzuki', 0.5, 2],
    ['PMB', 'Pasar Mayestik batik', 0.5, 2],
    ['GMB', 'Gambir station', 0.5, 2],
  ],
  southJakarta: [
    ['KEM', 'Kemang nightlife', 0.5, 1, 'pm'],
    ['SEN', 'SCBD rooftop bars', 0.5, 1, 'pm'],
    ['MAC', 'Museum MACAN', 0.5, 1],
    ['BLM', 'Blok M', 0.5, 1],
    ['RAG', 'Ragunan Zoo', 0.5, 1],
    ['SET', 'Setu Babakan Betawi village', 0.5, 1],
    ['GBK', 'Gelora Bung Karno', 0.5, 1],
    ['SNA', 'Senayan night market', 0.5, 1],
    ['TEB', 'Taman Literasi', 0.5, 1],
  ],
  eastJakarta: [
    ['TMI', 'Taman Mini Indonesia Indah', 1, 1],
    ['LUB', 'Lubang Buaya monument', 0.5, 1],
    ['PSR', 'Pasar Rebo', 0.5, 1],
    ['KEB', 'Kebun Raya Cibubur', 0.5, 1],
  ],
  northJakarta: [
    ['ANC', 'Ancol Dreamland', 1, 1],
    ['SEA', 'SeaWorld Ancol', 0.5, 1],
    ['PIK', 'Pantai Indah Kapuk', 0.5, 1],
    ['MUA', 'Muara Angke fish market', 0.5, 1, 'am'],
    ['THO', 'Thousand Islands', 1, 1],
    ['PIK2', 'Pantjoran PIK', 0.5, 1],
    ['KAL', 'Kalijodo park', 0.5, 1],
  ],
  food: [
    ['NAS', 'Nasi goreng', 0.5, 1],
    ['SAT', 'Satay', 0.5, 1, 'pm'],
    ['SOT', 'Soto Betawi', 0.5, 1],
    ['KER', 'Kerak telor', 0.5, 1],
    ['KOP', 'Kopi tubruk', 0.5, 1],
  ],
  dayTrips: [
    ['BOG', 'Bogor Botanical Gardens', 1, 1],
    ['PUN', 'Puncak tea plantations', 1, 1],
    ['BAN', 'Bandung', 1, 1],
    ['TAN', 'Tangkuban Perahu', 1, 1],
    ['KAW', 'Kawah Putih', 1, 1],
    ['UJK', 'Ujung Kulon', 1, 1],
    ['KRA', 'Krakatoa', 1, 1],
    ['ANY', 'Anyer beach', 1, 1],
    ['BAD', 'Baduy villages', 1, 1],
    ['CGK', 'Soekarno-Hatta Airport', 0.5, 1],
  ],
  bandung: [
    ['BRG', 'Braga Street, Bandung', 0.5, 1],
  ],
  puncak: [
    ['CIB', 'Cibodas Botanical Garden', 0.5, 1],
  ],
  transport: [
    ['$MRT', 'MRT north-south line', 0.5, 2],
    ['$TJ1', 'TransJakarta corridor 1', 0.5, 2],
    ['$TJ9', 'TransJakarta corridor 9', 0.5, 2],
    ['$JAK', 'JakLingko microbus', 0.5, 2],
    ['$BAJ', 'Bajaj', 0.5, 2],
    ['$KRL', 'KRL commuter rail', 0.5, 1],
    ['$LRT', 'LRT Jabodebek', 0.5, 1],
    ['$ANB', 'Bus to Ancol', 0.5, 1],
    ['$SPB', 'Speedboat to the islands', 0.5, 1],
    ['$WJB', 'Bus to West Java\'s coast', 0.5, 1],
    ['$ARL', 'Airport rail', 0.5, 1],
    ['$BDG', 'Train to Bandung', 0.5, 1],
    ['$PUB', 'Bus to Puncak', 0.5, 1],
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
  // retune: transport lines and new links
  ['$MRT', 'southJakarta'], ['$MRT', 'MON'], ['$MRT', 'IST'], ['$MRT', 'CAT'], ['$MRT', 'MEN'], ['$MRT', 'PAS'], ['$TJ1', 'BLM'],
  ['$TJ1', 'centralJakarta'], ['$TJ1', 'kotaTua'], ['$TJ9', 'southJakarta'], ['$TJ9', 'eastJakarta'], ['$TJ9', 'KAL'], ['$JAK', 'food'], ['$JAK', 'kotaTua'],
  ['$JAK', 'northJakarta'], ['$BAJ', 'kotaTua'], ['$BAJ', 'centralJakarta'], ['$BAJ', 'food'], ['$KRL', 'KOT'], ['$KRL', 'MON'], ['$KRL', 'PSR'],
  ['$KRL', 'BOG'], ['$LRT', 'SEN'], ['$LRT', 'TMI'], ['$LRT', 'KEB'], ['$LRT', 'PSR'], ['$ANB', 'KOT'], ['$ANB', 'SUN'],
  ['$ANB', 'northJakarta'], ['$SPB', 'ANC'], ['$SPB', 'MUA'], ['$SPB', 'THO'], 
  ['$WJB', 'PIK'], ['$WJB', 'ANY'], ['$WJB', 'BAD'],
  ['$WJB', 'UJK'], ['$WJB', 'KRA'], ['$ARL', 'CGK'], ['$ARL', 'KOT'], ['$ARL', 'SEN'],
  // retune: transport lines and new links
  ['BRG', 'BAN'], ['BRG', 'TAN'], ['BRG', 'KAW'], ['CIB', 'PUN'], ['CIB', 'BOG'], ['$BDG', 'GMB'], ['$BDG', 'BRG'],
  ['$BDG', 'BAN'], ['$PUB', 'PSR'], ['$PUB', 'CIB'], ['$PUB', 'PUN'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CGK', 'BOG'], ['CGK', 'PUN'], ['CGK', 'BAN'], ['CGK', 'TAN'], ['CGK', 'KAW'], ['CGK', 'UJK'], ['CGK', 'KRA'], ['CGK', 'ANY'],
  ['CGK', 'BAD'], ['THO', 'SEA'], ['THO', 'PIK'], ['THO', 'PIK2'], ['THO', 'KAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
