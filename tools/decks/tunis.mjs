// Tunis destination deck (Grand Tour plan). City deck under Tunisia. Not balanced yet.
// Day trips leave from the Bab Saadoun and Moncef Bey louage stations, Tunis Ville station for the trains south, or Tunis-Carthage Airport (TUN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TunisDeck',
  title: 'Tunis',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.63, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  medina: [
    ['MED', 'Medina of Tunis', 0.5, 4],
    ['ZIT', 'Zitouna Mosque', 0.5, 4],
    ['SOU', 'Souk el Attarine perfumes', 0.5, 4],
    ['CHE', 'Chechia hat makers', 0.5, 4],
    ['DAR', 'Dar Ben Abdallah', 0.5, 4],
    ['TOU', 'Tourbet el Bey', 0.5, 4],
    ['KAS', 'Kasbah Square', 0.5, 4],
    ['BAB', 'Bab el Bhar', 0.5, 4],
    ['ROO', 'Rooftop café over the medina', 0.5, 4],
    ['HAM', 'Hammam', 0.5, 4],
    ['MAL', 'Malouf music evening', 0.5, 2, 'pm'],
  ],
  villeNouvelle: [
    ['HAB', 'Avenue Habib Bourguiba', 0.5, 3],
    ['CAT', 'St Vincent de Paul Cathedral', 0.5, 4],
    ['THE', 'Municipal Theatre', 0.5, 3, 'pm'],
    ['CEN', 'Central Market', 0.5, 3, 'am'],
    ['BEL', 'Belvédère Park', 0.5, 3],
    ['BRI', 'Brik and lablabi', 0.5, 3],
    ['COU', 'Couscous lunch', 0.5, 3],
  ],
  bardo: [
    ['BAR', 'Bardo Museum mosaics', 0.5, 3],
  ],
  carthage: [
    ['CAR', 'Carthage ruins', 0.5, 3],
    ['BYR', 'Byrsa Hill', 0.5, 3],
    ['ANT', 'Antonine Baths', 0.5, 3],
    ['TOP', 'Tophet', 0.5, 3],
    ['PUN', 'Punic ports', 0.5, 2],
    ['AMP', 'Roman amphitheatre', 0.5, 3],
    ['VIL', 'Roman villas', 0.5, 2],
  ],
  coast: [
    ['SBS', 'Sidi Bou Said', 0.5, 3],
    ['CDN', 'Café des Nattes mint tea', 0.5, 3],
    ['LAM', 'La Marsa beach', 0.5, 3],
    ['GAM', 'Gammarth', 0.5, 3, 'pm'],
    ['GOU', 'La Goulette seafood', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['DOU', 'Dougga', 1, 4],
    ['BUL', 'Bulla Regia', 1, 4],
    ['ZAG', 'Zaghouan water temple', 1, 4],
    ['HAA', 'Hammamet', 1, 4],
    ['NAB', 'Nabeul pottery', 1, 4],
    ['KEL', 'Kelibia', 1, 4],
    ['BIZ', 'Bizerte', 1, 4],
    ['TAB', 'Tabarka', 1, 4],
    ['SOS', 'Sousse', 1, 4],
    ['MON', 'Monastir', 1, 4],
    ['ELJ', 'El Jem amphitheatre', 1, 4],
    ['KAI', 'Kairouan Great Mosque', 1, 4],
    ['TOZ', 'Tozeur oasis', 1, 4],
    ['CHG', 'Chott el Djerid', 1, 4],
    ['STW', 'Star Wars sets near Tozeur', 1, 4],
    ['MAT', 'Matmata cave homes', 1, 4],
    ['DJE', 'Djerba', 1, 4],
    ['DOZ', 'Douz Sahara camel ride', 1, 4],
    ['TUN', 'Tunis-Carthage Airport', 0.5, 4],
  ],
  transport: [
    ['$TGM', 'TGM light rail', 0.5, 3],
    ['$LOU', 'Louage shared taxi', 0.5, 3],
    ['$TRN', 'SNCFT train', 0.5, 3],
    ['$FLT', 'Flight to Djerba', 0.5, 3],
  ],
};

export const links = [
  // the medina
  ['MED', 'ZIT'], ['ZIT', 'SOU'], ['SOU', 'CHE'], ['CHE', 'KAS'], ['KAS', 'DAR'], ['DAR', 'TOU'], ['TOU', 'MED'],
  ['MED', 'BAB'], ['ROO', 'ZIT'], ['HAM', 'MED'], ['MAL', 'DAR'],
  // the Ville Nouvelle
  ['BAB', 'HAB'], ['HAB', 'CAT'], ['CAT', 'THE'], ['THE', 'HAB'], ['HAB', 'CEN'], ['CEN', 'BRI'], ['HAB', 'BEL'],
  ['COU', 'CEN'],
  // the Bardo
  ['KAS', 'BAR'],
  // Carthage
  ['CAR', 'BYR'], ['BYR', 'ANT'], ['ANT', 'TOP'], ['TOP', 'PUN'], ['BYR', 'AMP'], ['AMP', 'VIL'], ['VIL', 'CAR'],
  // the coast
  ['CAR', 'SBS'], ['SBS', 'CDN'], ['SBS', 'LAM'], ['LAM', 'GAM'], ['PUN', 'GOU'], ['GOU', 'HAB'], ['TUN', 'GOU'],
  // day trips
  ['BAR', 'DOU'], ['DOU', 'BUL'], ['BUL', 'TAB'], ['BIZ', 'GAM'], ['TUN', 'ZAG'], ['ZAG', 'HAA'], ['HAA', 'NAB'],
  ['NAB', 'KEL'], ['HAA', 'SOS'], ['SOS', 'MON'], ['SOS', 'ELJ'], ['SOS', 'KAI'], ['KAI', 'TOZ'], ['TOZ', 'CHG'],
  ['CHG', 'DOZ'], ['TOZ', 'STW'], ['DOZ', 'MAT'], ['MAT', 'DJE'],
  // transport
  ['$TGM', 'BAB'], ['$TGM', 'GOU'], ['$TGM', 'CAR'], ['$TGM', 'SBS'], ['$TGM', 'LAM'], ['$LOU', 'MED'],
  ['$LOU', 'DOU'], ['$LOU', 'HAA'], ['$LOU', 'KAI'], ['$LOU', 'TOZ'], ['$LOU', 'DOZ'], ['$LOU', 'BIZ'],
  ['$TRN', 'HAB'], ['$TRN', 'HAA'], ['$TRN', 'SOS'], ['$TRN', 'ELJ'], ['$TRN', 'MON'], ['$FLT', 'TUN'],
  ['$FLT', 'DJE'], ['$FLT', 'TOZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
