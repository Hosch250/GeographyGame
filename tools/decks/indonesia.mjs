// Indonesia destination deck (design/destinations-plan.md, expanded). Multi-day trips are cut to one full day. Base
// towns are added where flights land and the big sights are a day out: Surabaya, Labuan Bajo, Medan, Makassar,
// Manado, Ambon, Sorong, Wamena and Berau.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IndonesiaDeck',
  title: 'Indonesia',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  jakartaNorth: [
    ['CGK', 'Soekarno–Hatta Airport', 0.5, 4],
    ['KOT', 'Kota Tua (old town)', 0.5, 3],
  ],
  jakartaCentre: [
    ['MON', 'National Monument (Monas)', 0.5, 3],
    ['IST', 'Istiqlal Mosque', 0.5, 3],
  ],
  tmii: [['TMI', 'Taman Mini Indonesia Indah', 0.5, 3]],
  thousandIslands: [['TIS', 'Thousand Islands', 1, 3]],
  bogor: [['BGR', 'Bogor Botanical Gardens', 0.5, 3]],
  ujungKulon: [['UJK', 'Ujung Kulon National Park', 1, 3]],
  bandung: [
    ['BDG', 'Bandung & Tangkuban Perahu', 1, 3],
    ['KWP', 'Kawah Putih crater lake', 0.5, 3],
  ],
  yogyakarta: [
    ['YKR', 'Yogyakarta Kraton', 0.5, 3],
    ['MLB', 'Malioboro Street', 0.5, 3],
  ],
  yogyaCoast: [['PRT', 'Parangtritis beach', 0.5, 3]],
  temples: [
    ['BOR', 'Borobudur', 1, 3],
    ['PRB', 'Prambanan', 0.5, 3],
  ],
  dieng: [['DIE', 'Dieng Plateau', 1, 3]],
  jomblang: [['JOM', 'Jomblang Cave', 1, 3]],
  eastJava: [
    ['SUB', 'Surabaya', 0.5, 3],
    ['BRO', 'Mount Bromo sunrise', 1, 3],
  ],
  ijen: [['IJE', 'Ijen Crater blue fire', 1, 3]],
  baliSouth: [
    ['DPS', 'Bali Ngurah Rai Airport', 0.5, 3],
    ['ULU', 'Uluwatu & Kecak dance', 0.5, 3, 'pm'],
    ['JIM', 'Jimbaran Bay seafood', 0.5, 3, 'pm'],
  ],
  baliWest: [
    ['SEM', 'Seminyak & Canggu', 0.5, 3],
    ['TAN', 'Tanah Lot', 0.5, 3, 'pm'],
  ],
  sanur: [['SAN', 'Sanur', 0.5, 3]],
  ubud: [
    ['UBD', 'Ubud & Sacred Monkey Forest', 0.5, 3],
    ['TEG', 'Tegallalang rice terraces', 0.5, 3],
    ['TEM', 'Tirta Empul water temple', 0.5, 3],
  ],
  baliHighlands: [
    ['BES', 'Besakih Temple', 0.5, 3],
    ['BAT', 'Mount Batur sunrise', 1, 3],
  ],
  baliEast: [['LEM', 'Lempuyang Gates of Heaven', 0.5, 3]],
  baliNorth: [['LOV', 'Lovina dolphins & Sekumpul waterfall', 1, 3]],
  nusa: [
    ['NUS', 'Nusa Penida', 1, 3],
    ['NLE', 'Nusa Lembongan', 0.5, 3],
  ],
  lombok: [
    ['GIL', 'Gili Islands', 1, 3],
    ['LOM', 'Lombok & Mount Rinjani', 1, 3],
  ],
  flores: [
    ['LBJ', 'Labuan Bajo', 0.5, 3],
    ['KOM', 'Komodo National Park', 1, 3],
  ],
  kelimutu: [['KEL', 'Kelimutu crater lakes', 1, 3]],
  northSumatra: [
    ['MDN', 'Medan', 0.5, 3],
    ['TOB', 'Lake Toba & Samosir', 1, 3],
  ],
  bukitLawang: [['BKL', 'Bukit Lawang orangutans', 1, 3]],
  westSumatra: [
    ['BKT', 'Bukittinggi', 0.5, 3],
    ['HAR', 'Harau Valley', 0.5, 3],
  ],
  southSulawesi: [
    ['MKS', 'Makassar', 0.5, 3],
    ['TOR', 'Tana Toraja', 1, 3],
  ],
  northSulawesi: [
    ['MDC', 'Manado', 0.5, 3],
    ['BUN', 'Bunaken Marine Park', 1, 3],
  ],
  kalimantan: [['TPU', 'Tanjung Puting orangutans', 1, 3]],
  derawan: [
    ['BEJ', 'Berau', 0.5, 3],
    ['DER', 'Derawan Islands', 1, 3],
  ],
  maluku: [
    ['AMB', 'Ambon', 0.5, 3],
    ['BND', 'Banda Islands', 1, 3],
  ],
  rajaAmpat: [
    ['SOQ', 'Sorong', 0.5, 3],
    ['RAJ', 'Raja Ampat', 1, 3],
  ],
  baliem: [
    ['WMX', 'Wamena', 0.5, 3],
    ['BAL', 'Baliem Valley', 1, 3],
  ],
  transport: [
    ['$WH', 'Whoosh high-speed rail (Jakarta–Bandung)', 0.5, 3],
    ['$GF', 'Bali–Gili fast boat', 0.5, 3],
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
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
