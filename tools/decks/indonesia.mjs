// Indonesia destination deck (design/destinations-plan.md, expanded). Multi-day trips are cut to one full day. Base
// towns are added where flights land and the big sights are a day out: Surabaya, Labuan Bajo, Medan, Makassar,
// Manado, Ambon, Sorong, Wamena and Berau.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IndonesiaDeck',
  title: 'Indonesia',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.83, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  jakartaNorth: [
    ['CGK', 'Soekarno–Hatta Airport', 0.5, 2],
    ['KOT', 'Kota Tua (old town)', 0.5, 1],
    ['SKH', 'Sunda Kelapa harbour', 0.5, 1],
    ['ANC', 'Ancol bay front', 0.5, 1],
    ['GDK', 'Glodok Chinatown', 0.5, 1],
  ],
  jakartaCentre: [
    ['MON', 'National Monument (Monas)', 0.5, 2],
    ['IST', 'Istiqlal Mosque', 0.5, 2],
    ['NMU', 'National Museum', 0.5, 2],
    ['BLK', 'Blok M food stalls', 0.5, 2],
  ],
  tmii: [['TMI', 'Taman Mini Indonesia Indah', 0.5, 1]],
  thousandIslands: [['TIS', 'Thousand Islands', 1, 1]],
  bogor: [['BGR', 'Bogor Botanical Gardens', 0.5, 1]],
  ujungKulon: [['UJK', 'Ujung Kulon National Park', 1, 1]],
  bandung: [
    ['BDG', 'Bandung & Tangkuban Perahu', 1, 1],
    ['KWP', 'Kawah Putih crater lake', 0.5, 1],
    ['CIW', 'Ciwidey tea plantations', 0.5, 1],
    ['SAU', 'Saung Angklung Udjo', 0.5, 1],
    ['BRG', 'Braga street', 0.5, 1],
  ],
  yogyakarta: [
    ['YKR', 'Yogyakarta Kraton', 0.5, 2],
    ['MLB', 'Malioboro Street', 0.5, 2],
    ['TSW', 'Taman Sari water castle', 0.5, 2],
    ['BRJ', 'Beringharjo market', 0.5, 2],
    ['KTG', 'Kotagede silver', 0.5, 2],
    ['MER', 'Merapi lava tour', 0.5, 2],
  ],
  yogyaCoast: [['PRT', 'Parangtritis beach', 0.5, 1]],
  temples: [
    ['BOR', 'Borobudur', 1, 1],
    ['PRB', 'Prambanan', 0.5, 1],
    ['RBK', 'Ratu Boko at sunset', 0.5, 1, 'pm'],
    ['MEN', 'Mendut temple', 0.5, 1],
    ['PLA', 'Plaosan temples', 0.5, 1],
    ['SEW', 'Sewu temple', 0.5, 1],
  ],
  dieng: [['DIE', 'Dieng Plateau', 1, 1]],
  jomblang: [['JOM', 'Jomblang Cave', 1, 1]],
  eastJava: [
    ['SUB', 'Surabaya', 0.5, 1],
    ['BRO', 'Mount Bromo sunrise', 1, 1],
    ['TSE', 'Tumpak Sewu waterfall', 1, 1],
    ['MAL', 'Malang', 0.5, 1],
    ['MDK', 'Madakaripura falls', 0.5, 1],
  ],
  ijen: [['IJE', 'Ijen Crater blue fire', 1, 1]],
  baliSouth: [
    ['DPS', 'Bali Ngurah Rai Airport', 0.5, 2],
    ['ULU', 'Uluwatu & Kecak dance', 0.5, 1, 'pm'],
    ['JIM', 'Jimbaran Bay seafood', 0.5, 1, 'pm'],
    ['PPB', 'Padang Padang beach', 0.5, 1],
    ['KUT', 'Kuta beach', 0.5, 1],
    ['GWK', 'Garuda Wisnu Kencana', 0.5, 1],
    ['NDU', 'Nusa Dua', 0.5, 1],
  ],
  baliWest: [
    ['SEM', 'Seminyak & Canggu', 0.5, 2],
    ['TAN', 'Tanah Lot', 0.5, 1, 'pm'],
    ['MED', 'Medewi surf', 0.5, 1],
    ['ECH', 'Echo Beach, Canggu', 0.5, 1],
    ['WBN', 'West Bali National Park', 0.5, 1],
    ['MJG', 'Menjangan island snorkel', 0.5, 1],
  ],
  sanur: [
    ['SAN', 'Sanur', 0.5, 2],
    ['SNM', 'Sindhu night market', 0.5, 1],
  ],
  ubud: [
    ['UBD', 'Ubud & Sacred Monkey Forest', 0.5, 1],
    ['TEG', 'Tegallalang rice terraces', 0.5, 1],
    ['TEM', 'Tirta Empul water temple', 0.5, 1],
    ['GGJ', 'Goa Gajah', 0.5, 1],
    ['CPW', 'Campuhan ridge walk', 0.5, 1],
    ['UPA', 'Ubud Palace dance', 0.5, 1],
  ],
  baliHighlands: [
    ['BES', 'Besakih Temple', 0.5, 1],
    ['BAT', 'Mount Batur sunrise', 1, 1],
    ['UDB', 'Ulun Danu Bratan', 0.5, 1],
    ['JTL', 'Jatiluwih rice terraces', 0.5, 1],
  ],
  baliEast: [
    ['LEM', 'Lempuyang Gates of Heaven', 0.5, 1],
    ['TGG', 'Tirta Gangga', 0.5, 1],
    ['AMD', 'Amed snorkelling', 0.5, 1],
    ['TUL', 'Tulamben wreck', 0.5, 1],
    ['CAN', 'Candidasa & Padangbai', 0.5, 1],
  ],
  baliNorth: [
    ['LOV', 'Lovina dolphins & Sekumpul waterfall', 1, 1],
    ['SEK', 'Sekumpul waterfall', 0.5, 1],
  ],
  nusa: [
    ['NUS', 'Nusa Penida', 1, 1],
    ['NLE', 'Nusa Lembongan', 0.5, 1],
    ['MPS', 'Manta Point snorkel', 0.5, 1],
    ['KLB', 'Kelingking beach', 0.5, 1],
    ['DBT', 'Devil\'s Tear', 0.5, 1],
  ],
  lombok: [
    ['GIL', 'Gili Islands', 1, 1],
    ['LOM', 'Lombok & Mount Rinjani', 1, 1],
    ['KTL', 'Kuta Lombok beaches', 0.5, 1],
    ['SEN', 'Sendang Gile waterfall', 0.5, 1],
    ['SAD', 'Sade Sasak village', 0.5, 1],
  ],
  flores: [
    ['LBJ', 'Labuan Bajo', 0.5, 1],
    ['KOM', 'Komodo National Park', 1, 1],
    ['PAD', 'Padar island', 0.5, 1],
    ['PNK', 'Pink Beach', 0.5, 1],
    ['WAE', 'Wae Rebo village', 0.5, 1],
  ],
  kelimutu: [['KEL', 'Kelimutu crater lakes', 1, 1]],
  northSumatra: [
    ['MDN', 'Medan', 0.5, 1],
    ['TOB', 'Lake Toba & Samosir', 1, 1],
    ['BER', 'Berastagi & Sibayak', 0.5, 1],
    ['SIP', 'Sipiso-piso waterfall', 0.5, 1],
  ],
  bukitLawang: [['BKL', 'Bukit Lawang orangutans', 1, 1]],
  westSumatra: [
    ['BKT', 'Bukittinggi', 0.5, 1],
    ['HAR', 'Harau Valley', 0.5, 1],
    ['MNJ', 'Lake Maninjau', 0.5, 1],
    ['PAG', 'Pagaruyung palace', 0.5, 1],
  ],
  southSulawesi: [
    ['MKS', 'Makassar', 0.5, 1],
    ['TOR', 'Tana Toraja', 1, 1],
    ['FRT', 'Fort Rotterdam', 0.5, 1],
    ['RAM', 'Rammang-Rammang karst', 0.5, 1],
    ['LML', 'Lemo cliff graves', 0.5, 1],
  ],
  northSulawesi: [
    ['MDC', 'Manado', 0.5, 1],
    ['BUN', 'Bunaken Marine Park', 1, 1],
    ['TNG', 'Tangkoko tarsiers', 0.5, 1],
    ['LMB', 'Lembeh Strait', 0.5, 1],
  ],
  kalimantan: [['TPU', 'Tanjung Puting orangutans', 1, 1]],
  derawan: [
    ['BEJ', 'Berau', 0.5, 1],
    ['DER', 'Derawan Islands', 1, 1],
  ],
  maluku: [
    ['AMB', 'Ambon', 0.5, 1],
    ['BND', 'Banda Islands', 1, 1],
  ],
  rajaAmpat: [
    ['SOQ', 'Sorong', 0.5, 1],
    ['RAJ', 'Raja Ampat', 1, 1],
    ['PIA', 'Piaynemo lookout', 0.5, 1],
  ],
  baliem: [
    ['WMX', 'Wamena', 0.5, 1],
    ['BAL', 'Baliem Valley', 1, 1],
  ],
  transport: [
    ['$WH', 'Whoosh high-speed rail (Jakarta–Bandung)', 0.5, 1],
    ['$GF', 'Bali–Gili fast boat', 0.5, 1],
    ['$TJV', 'Train across Java', 0.5, 2],
    ['$FKG', 'Ferry Ketapang–Gilimanuk', 0.5, 1],
    ['$FLB', 'Flight Bali–Labuan Bajo', 0.5, 1],
    ['$GJK', 'Gojek ride across Jakarta', 0.5, 1],
    ['$BDR', 'Bali driver for the day', 1, 2],
    ['$PLB', 'Ferry Padangbai–Lembar', 0.5, 1],
    ['$KBT', 'Komodo boat trip', 0.5, 1],
    ['$DMB', 'Bus Medan–Lake Toba', 0.5, 1],
  ],
};

export const links = [
  // Jakarta and West Java
  ['KOT', 'MON'], ['TMI', 'MON'], ['TIS', 'KOT'], ['BGR', 'MON'], ['UJK', 'CGK'],
  ['$WH', 'jakartaCentre'], ['$WH', 'bandung'],
  // Central and East Java
  ['temples', 'yogyakarta'], ['PRT', 'YKR'], ['DIE', 'MLB'], ['DIE', 'BOR'], ['JOM', 'YKR'], ['BRO', 'IJE'],
  // flights from Jakarta and Bali land at the base towns
  ['CGK', 'YKR'], ['CGK', 'SUB'], ['CGK', 'DPS'], ['CGK', 'MDN'], ['CGK', 'BKT'], ['CGK', 'MKS'], ['CGK', 'TPU'],
  ['CGK', 'BEJ'], ['DPS', 'YKR'], ['DPS', 'SUB'], ['DPS', 'LOM'], ['DPS', 'LBJ'], ['DPS', 'MKS'],
  ['MKS', 'MDC'], ['MKS', 'AMB'], ['MKS', 'SOQ'], ['MKS', 'WMX'], ['MKS', 'BEJ'], ['MDC', 'SOQ'], ['AMB', 'SOQ'],
  ['LBJ', 'KEL'], // overland across Flores
  // Bali
  ['IJE', 'baliWest'], // ferry from Banyuwangi
  ['SEM', 'DPS'], ['SAN', 'DPS'], ['SAN', 'UBD'], ['UBD', 'SEM'], ['BES', 'UBD'], ['BAT', 'ubud'], ['LEM', 'BES'],
  ['LOV', 'BAT'], ['nusa', 'SAN'],
  ['$GF', 'SAN'], ['$GF', 'SEM'], ['$GF', 'lombok'],
  // Sumatra
  ['BKT', 'TOB'], ['BKL', 'MDN'],
  // retune: transport lines and new links
  ['$TJV', 'jakartaCentre'], ['$TJV', 'yogyakarta'], ['$TJV', 'eastJava'], ['$FKG', 'ijen'], ['$FKG', 'baliWest'], ['$FLB', 'DPS'], ['$FLB', 'LBJ'],
  // retune: transport lines and new links
  ['jakartaNorth', 'jakartaCentre'], ['TMI', 'jakartaCentre'], ['PRT', 'yogyakarta'], ['DIE', 'temples'], ['eastJava', 'BRO'], ['SAN', 'baliSouth'], ['SEM', 'baliSouth'],
  ['SEM', 'ECH'], ['UBD', 'baliHighlands'], ['LEM', 'baliEast'], ['BES', 'baliEast'], ['LOV', 'baliNorth'], ['KEL', 'WAE'], ['MKS', 'FRT'],
  ['$GJK', 'jakartaNorth'], ['$GJK', 'jakartaCentre'], ['$GJK', 'TMI'], ['$BDR', 'baliSouth'], ['$BDR', 'ubud'], ['$BDR', 'baliHighlands'], ['$BDR', 'baliEast'],
  ['$BDR', 'baliNorth'], ['$PLB', 'CAN'], ['$PLB', 'LEM'], ['$PLB', 'TGG'], ['$PLB', 'lombok'], ['$KBT', 'flores'], ['$DMB', 'northSumatra'],
  ['$DMB', 'bukitLawang'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
