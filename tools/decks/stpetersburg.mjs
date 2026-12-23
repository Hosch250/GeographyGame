// St Petersburg destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from the Hermitage pier for the Peterhof hydrofoil, Moskovsky station for Novgorod, Finlyandsky for Vyborg, or Pulkovo Airport (LED).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'StpetersburgDeck',
  title: 'St Petersburg',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.60, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  palaceSquare: [
    ['HER', 'Hermitage', 0.5, 4],
    ['WIN', 'Winter Palace', 0.5, 4],
    ['GEN', 'General Staff Building', 0.5, 4],
    ['PSQ', 'Palace Square', 0.5, 3],
    ['ALC', 'Alexander Column', 0.5, 4],
    ['ATL', 'Atlantes of the New Hermitage', 0.5, 4],
  ],
  nevskyProspekt: [
    ['NEV', 'Nevsky Prospekt', 0.5, 3],
    ['KAZ', 'Kazan Cathedral', 0.5, 4],
    ['SPB', 'Church of the Savior on Spilled Blood', 0.5, 1],
    ['SIN', 'Singer House bookshop', 0.5, 4],
    ['ELI', 'Eliseyev Emporium', 0.5, 4],
    ['GOS', 'Gostiny Dvor', 0.5, 3],
    ['RUS', 'Russian Museum', 0.5, 4],
    ['FAB', 'Fabergé Museum', 0.5, 4],
    ['ANI', 'Anichkov Bridge horses', 0.5, 4],
    ['ALS', 'Alexander Nevsky Lavra', 0.5, 4],
  ],
  admiraltyAndStIsaacS: [
    ['ISA', 'St Isaac\'s Cathedral colonnade', 0.5, 4],
    ['BRH', 'Bronze Horseman', 0.5, 3],
    ['ADM', 'Admiralty', 0.5, 4],
    ['YUS', 'Yusupov Palace', 0.5, 3],
    ['MAR', 'Mariinsky ballet', 0.5, 4, 'pm'],
    ['NHO', 'New Holland Island', 0.5, 2],
  ],
  petrogradSide: [
    ['PPF', 'Peter and Paul Fortress', 0.5, 4],
    ['NOO', 'Noon cannon', 0.5, 3],
    ['AUR', 'Cruiser Aurora', 0.5, 3],
    ['MOS', 'Mosque', 0.5, 3],
    ['KAM', 'Kamenny Island', 0.5, 4],
  ],
  vasilyevskyIsland: [
    ['SPI', 'Strelka and the Rostral Columns', 0.5, 4],
    ['KUN', 'Kunstkamera', 0.5, 3],
    ['ERA', 'Erarta Museum', 0.5, 3],
    ['MEN', 'Menshikov Palace', 0.5, 3],
  ],
  canalsAndNights: [
    ['CAN', 'Canal cruise', 0.5, 4],
    ['BRI', 'Bridges opening at night', 0.5, 3, 'pm'],
    ['WHN', 'White Nights', 0.5, 3, 'pm'],
    ['ROO', 'Rooftop tour', 0.5, 3, 'pm'],
    ['SMO', 'Smolny Cathedral', 0.5, 4],
    ['SUM', 'Summer Garden', 0.5, 4],
    ['DOS', 'Dostoevsky Museum', 0.5, 4],
    ['LOF', 'Loft Project Etagi', 0.5, 4],
    ['BAN', 'Banya', 0.5, 4],
  ],
  food: [
    ['BOR', 'Borscht and pirozhki', 0.5, 4],
    ['CAV', 'Caviar tasting', 0.5, 4, 'pm'],
  ],
  dayTrips: [
    ['PET', 'Peterhof fountains', 1, 4],
    ['CAT', 'Catherine Palace and the Amber Room', 1, 4],
    ['PAV', 'Pavlovsk', 1, 4],
    ['GAT', 'Gatchina', 1, 4],
    ['KRO', 'Kronstadt', 1, 4],
    ['VYB', 'Vyborg', 1, 4],
    ['NOV', 'Veliky Novgorod', 1, 4],
    ['VAL', 'Valaam Monastery', 1, 4],
    ['KIZ', 'Kizhi wooden churches', 1, 4],
    ['LED', 'Pulkovo Airport', 0.5, 4],
  ],
  transport: [
    ['$MET', 'Metro', 0.5, 4],
    ['$HYD', 'Hydrofoil to Peterhof', 0.5, 3],
    ['$SAP', 'Sapsan to Moscow', 0.5, 3],
    ['$TRM', 'Tram', 0.5, 3],
  ],
};

export const links = [
  // Palace Square
  ['PSQ', 'WIN'], ['WIN', 'HER'], ['HER', 'ATL'], ['PSQ', 'GEN'], ['PSQ', 'ALC'],
  // Nevsky Prospekt
  ['PSQ', 'NEV'], ['NEV', 'KAZ'], ['KAZ', 'SIN'], ['SIN', 'SPB'], ['SPB', 'RUS'], ['NEV', 'ELI'], ['ELI', 'GOS'],
  ['GOS', 'ANI'], ['ANI', 'FAB'], ['NEV', 'ALS'], ['RUS', 'SUM'],
  // the Admiralty and St Isaac's
  ['PSQ', 'ADM'], ['ADM', 'BRH'], ['BRH', 'ISA'], ['ISA', 'YUS'], ['YUS', 'MAR'], ['MAR', 'NHO'], ['NHO', 'ISA'],
  // the Petrograd Side
  ['PPF', 'NOO'], ['PPF', 'AUR'], ['AUR', 'MOS'], ['MOS', 'KAM'],
  // Vasilyevsky Island
  ['SPI', 'KUN'], ['KUN', 'MEN'], ['MEN', 'ERA'], ['SPI', 'PPF'], ['ADM', 'SPI'],
  // canals and nights
  ['CAN', 'SPB'], ['BRI', 'SPI'], ['WHN', 'BRI'], ['ROO', 'NEV'], ['SMO', 'SUM'], ['SUM', 'SPB'], ['DOS', 'ALS'],
  ['LOF', 'ALS'], ['BAN', 'DOS'],
  // food
  ['BOR', 'ELI'], ['CAV', 'ELI'],
  // day trips
  ['LED', 'PAV'], ['PAV', 'CAT'], ['CAT', 'GAT'], ['LED', 'NOV'], ['KRO', 'PET'], ['KAM', 'VYB'], ['VAL', 'KIZ'],
  ['VYB', 'VAL'],
  // transport
  ['$MET', 'NEV'], ['$MET', 'GOS'], ['$MET', 'ALS'], ['$MET', 'PPF'], ['$MET', 'ISA'], ['$MET', 'DOS'],
  ['$MET', 'LED'], ['$HYD', 'HER'], ['$HYD', 'PET'], ['$HYD', 'KRO'], ['$SAP', 'ALS'], ['$SAP', 'NOV'],
  ['$TRM', 'PSQ'], ['$TRM', 'ISA'], ['$TRM', 'SPI'], ['$TRM', 'KAM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
