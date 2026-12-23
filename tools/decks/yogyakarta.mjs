// Yogyakarta destination deck (Grand Tour plan). City deck under Indonesia. Not balanced yet.
// Day trips leave from Tugu station for Solo and the trains east, the Jombor and Giwangan bus terminals for Borobudur, or Yogyakarta Airport (YIA).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'YogyakartaDeck',
  title: 'Yogyakarta',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.70, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kraton: [
    ['KRA', 'Kraton Sultan\'s Palace', 0.5, 2, 'am'],
    ['GAM', 'Gamelan performance at the Kraton', 0.5, 2, 'am'],
    ['TAM', 'Taman Sari water castle', 0.5, 3],
    ['UND', 'Underground mosque', 0.5, 2],
    ['ALU', 'Alun-Alun Kidul twin banyans', 0.5, 2, 'pm'],
    ['SON', 'Sonobudoyo Museum', 0.5, 3],
    ['FOR', 'Fort Vredeburg', 0.5, 3],
  ],
  malioboro: [
    ['MAL', 'Malioboro Street', 0.5, 2, 'pm'],
    ['BER', 'Beringharjo market', 0.5, 2, 'am'],
    ['ANG', 'Angkringan street food', 0.5, 2, 'pm'],
    ['GUD', 'Gudeg', 0.5, 2],
    ['KOP', 'Kopi joss', 0.5, 2, 'pm'],
    ['BEC', 'Becak ride', 0.5, 2],
  ],
  arts: [
    ['BAT', 'Batik workshop', 0.5, 3],
    ['SIL', 'Kotagede silversmiths', 0.5, 3],
    ['WAY', 'Wayang kulit shadow puppets', 0.5, 2, 'pm'],
    ['RAM', 'Ramayana Ballet at Prambanan', 0.5, 2, 'pm'],
    ['AFF', 'Affandi Museum', 0.5, 3],
    ['ULL', 'Ullen Sentalu Museum', 0.5, 3],
    ['STR', 'Street art', 0.5, 3],
    ['PRW', 'Prawirotaman cafés', 0.5, 3],
  ],
  borobudur: [
    ['BOR', 'Borobudur at sunrise', 0.5, 3, 'am'],
    ['BUP', 'Borobudur upper terraces', 0.5, 3],
    ['SET', 'Setumbu Hill sunrise', 0.5, 2, 'am'],
    ['MEN', 'Mendut Temple', 0.5, 3],
    ['PAW', 'Pawon Temple', 0.5, 3],
    ['CHI', 'Chicken Church', 0.5, 3],
    ['VIL', 'Village cycling round Borobudur', 0.5, 3],
  ],
  prambanan: [
    ['PRA', 'Prambanan', 0.5, 3],
    ['SEW', 'Sewu Temple', 0.5, 2],
    ['PLA', 'Plaosan Temple', 0.5, 2],
    ['RAT', 'Ratu Boko at sunset', 0.5, 2, 'pm'],
    ['IJO', 'Ijo Temple', 0.5, 2],
    ['BAN', 'Banyunibo', 0.5, 2],
  ],
  merapi: [
    ['MER', 'Merapi lava tour jeep', 0.5, 2, 'am'],
    ['MRS', 'Merapi sunrise climb', 1, 2],
    ['KAL', 'Kaliurang', 0.5, 3],
  ],
  southCoastAndCaves: [
    ['JOM', 'Jomblang Cave light beam', 1, 3],
    ['PIN', 'Pindul Cave tubing', 0.5, 3],
    ['TIM', 'Timang Beach gondola', 1, 3],
    ['PAR', 'Parangtritis sand dunes', 0.5, 2, 'pm'],
    ['IND', 'Indrayanti beach', 1, 3],
    ['MAN', 'Mangunan pine forest', 0.5, 3],
    ['GRE', 'Gumuk Pasir sandboarding', 0.5, 3],
  ],
  dayTrips: [
    ['DIE', 'Dieng Plateau', 1, 3],
    ['SOL', 'Solo (Surakarta)', 1, 3],
    ['CET', 'Candi Cetho', 1, 3],
    ['SUK', 'Candi Sukuh', 1, 3],
    ['BRO', 'Mount Bromo', 1, 3],
    ['IJE', 'Ijen blue fire', 1, 3],
    ['YIA', 'Yogyakarta Airport', 0.5, 3],
  ],
  transport: [
    ['$TRJ', 'Trans Jogja bus', 0.5, 2],
    ['$TRN', 'Prambanan Express train', 0.5, 2],
    ['$SCO', 'Scooter', 0.5, 2],
    ['$JEE', 'Merapi jeep', 0.5, 2],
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
  ['$TRJ', 'MAL'], ['$TRJ', 'KRA'], ['$TRJ', 'PRA'], ['$TRJ', 'PRW'], ['$TRJ', 'AFF'], ['$TRN', 'MAL'],
  ['$TRN', 'PRA'], ['$TRN', 'SOL'], ['$TRN', 'YIA'], ['$SCO', 'MAL'], ['$SCO', 'PRW'], ['$SCO', 'PAR'],
  ['$SCO', 'BOR'], ['$SCO', 'KAL'], ['$JEE', 'MER'], ['$JEE', 'MRS'], ['$JEE', 'KAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
