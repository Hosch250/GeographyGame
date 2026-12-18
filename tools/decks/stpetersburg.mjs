// St Petersburg destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from the Hermitage pier for the Peterhof hydrofoil, Moskovsky station for Novgorod, Finlyandsky for Vyborg, or Pulkovo Airport (LED).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'StpetersburgDeck',
  title: 'St Petersburg',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 5.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  palaceSquare: [
    ['HER', 'Hermitage', 0.5, 2],
    ['WIN', 'Winter Palace', 0.5, 2],
    ['GEN', 'General Staff Building', 0.5, 2],
    ['PSQ', 'Palace Square', 0.5, 3],
    ['ALC', 'Alexander Column', 0.5, 2],
    ['ATL', 'Atlantes of the New Hermitage', 0.5, 2],
  ],
  nevskyProspekt: [
    ['NEV', 'Nevsky Prospekt', 0.5, 3],
    ['KAZ', 'Kazan Cathedral', 0.5, 3],
    ['SPB', 'Church of the Savior on Spilled Blood', 0.5, 3],
    ['SIN', 'Singer House bookshop', 0.5, 3],
    ['ELI', 'Eliseyev Emporium', 0.5, 3],
    ['GOS', 'Gostiny Dvor', 0.5, 3],
    ['RUS', 'Russian Museum', 0.5, 3],
    ['FAB', 'Fabergé Museum', 0.5, 3],
    ['ANI', 'Anichkov Bridge horses', 0.5, 3],
    ['ALS', 'Alexander Nevsky Lavra', 0.5, 3],
  ],
  admiraltyAndStIsaacS: [
    ['ISA', 'St Isaac\'s Cathedral colonnade', 0.5, 2],
    ['BRH', 'Bronze Horseman', 0.5, 2],
    ['ADM', 'Admiralty', 0.5, 2],
    ['YUS', 'Yusupov Palace', 0.5, 2],
    ['MAR', 'Mariinsky ballet', 0.5, 2, 'pm'],
    ['NHO', 'New Holland Island', 0.5, 2],
  ],
  petrogradSide: [
    ['PPF', 'Peter and Paul Fortress', 0.5, 2],
    ['NOO', 'Noon cannon', 0.5, 2],
    ['AUR', 'Cruiser Aurora', 0.5, 2],
    ['MOS', 'Mosque', 0.5, 2],
    ['KAM', 'Kamenny Island', 0.5, 2],
  ],
  vasilyevskyIsland: [
    ['SPI', 'Strelka and the Rostral Columns', 0.5, 2],
    ['KUN', 'Kunstkamera', 0.5, 2],
    ['ERA', 'Erarta Museum', 0.5, 2],
    ['MEN', 'Menshikov Palace', 0.5, 2],
  ],
  canalsAndNights: [
    ['CAN', 'Canal cruise', 0.5, 3],
    ['BRI', 'Bridges opening at night', 0.5, 2, 'pm'],
    ['WHN', 'White Nights', 0.5, 2, 'pm'],
    ['ROO', 'Rooftop tour', 0.5, 2, 'pm'],
    ['SMO', 'Smolny Cathedral', 0.5, 2],
    ['SUM', 'Summer Garden', 0.5, 3],
    ['DOS', 'Dostoevsky Museum', 0.5, 3],
    ['LOF', 'Loft Project Etagi', 0.5, 3],
    ['BAN', 'Banya', 0.5, 2],
  ],
  food: [
    ['BOR', 'Borscht and pirozhki', 0.5, 2],
    ['CAV', 'Caviar tasting', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['PET', 'Peterhof fountains', 1, 3],
    ['CAT', 'Catherine Palace and the Amber Room', 1, 3],
    ['PAV', 'Pavlovsk', 1, 3],
    ['GAT', 'Gatchina', 1, 3],
    ['KRO', 'Kronstadt', 1, 3],
    ['VYB', 'Vyborg', 1, 3],
    ['NOV', 'Veliky Novgorod', 1, 3],
    ['VAL', 'Valaam Monastery', 1, 3],
    ['KIZ', 'Kizhi wooden churches', 1, 3],
    ['LED', 'Pulkovo Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Metro', 0.5, 2],
    ['$HYD', 'Hydrofoil to Peterhof', 0.5, 2],
    ['$SAP', 'Sapsan to Moscow', 0.5, 2],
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
