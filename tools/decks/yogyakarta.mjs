// Yogyakarta destination deck (Grand Tour plan). City deck under Indonesia. Not balanced yet.
// Day trips leave from Tugu station for Solo and the trains east, the Jombor and Giwangan bus terminals for Borobudur, or Yogyakarta Airport (YIA).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'YogyakartaDeck',
  title: 'Yogyakarta',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 1.00, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kraton: [
    ['KRA', 'Kraton Sultan\'s Palace', 0.5, 1, 'am'],
    ['GAM', 'Gamelan performance at the Kraton', 0.5, 1, 'am'],
    ['TAM', 'Taman Sari water castle', 0.5, 2],
    ['UND', 'Underground mosque', 0.5, 2],
    ['ALU', 'Alun-Alun Kidul twin banyans', 0.5, 1, 'pm'],
    ['SON', 'Sonobudoyo Museum', 0.5, 2],
    ['FOR', 'Fort Vredeburg', 0.5, 2],
    ['MGK', 'Masjid Gedhe Kauman', 0.5, 2],
    ['KRT', 'Kraton carriage museum', 0.5, 2],
  ],
  malioboro: [
    ['MAL', 'Malioboro Street', 0.5, 1, 'pm'],
    ['BER', 'Beringharjo market', 0.5, 1, 'am'],
    ['ANG', 'Angkringan street food', 0.5, 1, 'pm'],
    ['GUD', 'Gudeg', 0.5, 2],
    ['KOP', 'Kopi joss', 0.5, 1, 'pm'],
    ['BEC', 'Becak ride', 0.5, 2],
    ['TUG', 'Tugu monument', 0.5, 2],
    ['BAK', 'Bakpia Pathok', 0.5, 2],
    ['KRG', 'Pasar Kranggan', 0.5, 2],
  ],
  arts: [
    ['BAT', 'Batik workshop', 0.5, 2],
    ['SIL', 'Kotagede silversmiths', 0.5, 2],
    ['WAY', 'Wayang kulit shadow puppets', 0.5, 1, 'pm'],
    ['RAM', 'Ramayana Ballet at Prambanan', 0.5, 1, 'pm'],
    ['AFF', 'Affandi Museum', 0.5, 2],
    ['ULL', 'Ullen Sentalu Museum', 0.5, 2],
    ['STR', 'Street art', 0.5, 1],
    ['PRW', 'Prawirotaman cafés', 0.5, 2],
    ['JNM', 'Jogja National Museum', 0.5, 1],
    ['CEM', 'Cemeti art house', 0.5, 1],
    ['KAS', 'Kasongan pottery village', 0.5, 1],
  ],
  borobudur: [
    ['BOR', 'Borobudur at sunrise', 0.5, 1, 'am'],
    ['BUP', 'Borobudur upper terraces', 0.5, 1],
    ['SET', 'Setumbu Hill sunrise', 0.5, 1, 'am'],
    ['MEN', 'Mendut Temple', 0.5, 1],
    ['PAW', 'Pawon Temple', 0.5, 1],
    ['CHI', 'Chicken Church', 0.5, 1],
    ['VIL', 'Village cycling round Borobudur', 0.5, 1],
  ],
  prambanan: [
    ['PRA', 'Prambanan', 0.5, 2],
    ['SEW', 'Sewu Temple', 0.5, 1],
    ['PLA', 'Plaosan Temple', 0.5, 1],
    ['RAT', 'Ratu Boko at sunset', 0.5, 1, 'pm'],
    ['IJO', 'Ijo Temple', 0.5, 1],
    ['BAN', 'Banyunibo', 0.5, 1],
    ['KLS', 'Kalasan Temple', 0.5, 1],
    ['SAM', 'Sambisari Temple', 0.5, 1],
  ],
  merapi: [
    ['MER', 'Merapi lava tour jeep', 0.5, 1, 'am'],
    ['MRS', 'Merapi sunrise climb', 1, 1],
    ['KAL', 'Kaliurang', 0.5, 1],
    ['MVM', 'Merapi Volcano Museum', 0.5, 1],
  ],
  southCoastAndCaves: [
    ['JOM', 'Jomblang Cave light beam', 1, 1],
    ['PIN', 'Pindul Cave tubing', 0.5, 1],
    ['TIM', 'Timang Beach gondola', 1, 1],
    ['PAR', 'Parangtritis sand dunes', 0.5, 1, 'pm'],
    ['IND', 'Indrayanti beach', 1, 1],
    ['MAN', 'Mangunan pine forest', 0.5, 1],
    ['GRE', 'Gumuk Pasir sandboarding', 0.5, 1],
    ['IMO', 'Imogiri royal tombs', 0.5, 1],
    ['NGL', 'Nglanggeran ancient volcano', 0.5, 1],
  ],
  dayTrips: [
    ['DIE', 'Dieng Plateau', 1, 1],
    ['SOL', 'Solo (Surakarta)', 1, 1],
    ['CET', 'Candi Cetho', 1, 1],
    ['SUK', 'Candi Sukuh', 1, 1],
    ['BRO', 'Mount Bromo', 1, 1],
    ['IJE', 'Ijen blue fire', 1, 1],
    ['YIA', 'Yogyakarta Airport', 0.5, 1],
  ],
  transport: [
    ['$TRJ', 'Trans Jogja bus', 0.5, 2],
    ['$AND', 'Andong ride', 0.5, 2],
    ['$KRL', 'KRL commuter train to Solo', 0.5, 2],
    ['$YIA', 'Airport train', 0.5, 1],
    ['$BOR', 'Bus to Borobudur', 0.5, 2],
    ['$KLU', 'Bus to Kaliurang', 0.5, 2],
    ['$PAR', 'Bus to Parangtritis', 0.5, 1],
    ['$GUN', 'Bus to Gunung Kidul', 0.5, 2],
    ['$DIE', 'Bus to Dieng', 0.5, 1],
    ['$EJV', 'Train to East Java', 0.5, 1],
    ['$SOT', 'Train to Solo and the temples', 0.5, 1],
  ],
};

export const links = [
  // the Kraton
  ['KRA', 'GAM'], ['KRA', 'TAM'], ['TAM', 'UND'], ['KRA', 'ALU'], ['KRA', 'SON'], ['SON', 'FOR'],
  // Malioboro
  ['FOR', 'MAL'], ['MAL', 'BER'], ['BER', 'ANG'], ['ANG', 'KOP'], ['MAL', 'GUD'], ['BEC', 'MAL'],
  // the arts
  ['BAT', 'TAM'], ['SIL', 'KRA'], ['WAY', 'SON'], ['AFF', 'MAL'], ['ULL', 'KAL'], ['STR', 'PRW'], ['PRW', 'ALU'],
  // Borobudur
  ['BOR', 'BUP'], ['BOR', 'SET'], ['SET', 'CHI'], ['BOR', 'MEN'], ['MEN', 'PAW'], ['PAW', 'BOR'], ['VIL', 'BOR'],
  // Prambanan
  ['PRA', 'RAM'], ['PRA', 'SEW'], ['SEW', 'PLA'], ['PRA', 'RAT'], ['RAT', 'IJO'], ['PLA', 'BAN'],
  // Merapi
  ['MER', 'KAL'], ['MER', 'MRS'], ['KAL', 'PRA'], ['KAL', 'BOR'],
  // the south coast and caves
  ['PAR', 'GRE'], ['PAR', 'MAN'], ['MAN', 'JOM'], ['JOM', 'PIN'], ['PIN', 'TIM'], ['TIM', 'IND'], ['PRW', 'PAR'],
  // day trips
  ['BOR', 'DIE'], ['PRA', 'SOL'], ['SOL', 'CET'], ['CET', 'SUK'], ['SOL', 'BRO'], ['BRO', 'IJE'], ['YIA', 'BOR'],
  ['YIA', 'PAR'],
  // transport
  // retune: transport lines and new links
  ['$TRJ', 'malioboro'], ['$TRJ', 'kraton'], ['$TRJ', 'arts'], ['$TRJ', 'prambanan'], ['$AND', 'malioboro'], ['$AND', 'kraton'], ['$KRL', 'malioboro'],
  ['$KRL', 'prambanan'], ['$KRL', 'SOL'], ['$YIA', 'malioboro'], ['$YIA', 'YIA'], ['$BOR', 'malioboro'], ['$BOR', 'borobudur'], ['$KLU', 'malioboro'],
  ['$KLU', 'merapi'], ['$PAR', 'kraton'], ['$PAR', 'PAR'], ['$PAR', 'GRE'], ['$PAR', 'IMO'], ['$GUN', 'kraton'], ['$GUN', 'PIN'],
  ['$GUN', 'JOM'], ['$GUN', 'TIM'], ['$GUN', 'IND'], ['$GUN', 'NGL'], ['$DIE', 'borobudur'], ['$DIE', 'DIE'], 
  ['$EJV', 'malioboro'], ['$EJV', 'BRO'], ['$EJV', 'IJE'],
  // retune: transport lines and new links
  ['$SOT', 'MAL'], ['$SOT', 'CET'], ['$SOT', 'SUK'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['PAR', 'JOM'], ['PAR', 'PIN'], ['PAR', 'TIM'], ['PAR', 'IND'], ['PAR', 'NGL'], ['GRE', 'JOM'], ['GRE', 'PIN'], ['GRE', 'TIM'],
  ['GRE', 'IND'], ['GRE', 'NGL'], ['IMO', 'JOM'], ['IMO', 'PIN'], ['IMO', 'TIM'], ['IMO', 'IND'], ['IMO', 'NGL'], ['DIE', 'SOL'],
  ['DIE', 'CET'], ['DIE', 'SUK'], ['DIE', 'BRO'], ['DIE', 'IJE'], ['DIE', 'YIA'], ['SOL', 'BRO'], ['SOL', 'IJE'], ['SOL', 'YIA'],
  ['CET', 'BRO'], ['CET', 'IJE'], ['CET', 'YIA'], ['SUK', 'BRO'], ['SUK', 'IJE'], ['SUK', 'YIA'], ['BRO', 'YIA'], ['IJE', 'YIA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
