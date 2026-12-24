// St Petersburg destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from the Hermitage pier for the Peterhof hydrofoil, Moskovsky station for Novgorod, Finlyandsky for Vyborg, or Pulkovo Airport (LED).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'StpetersburgDeck',
  title: 'St Petersburg',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.98, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  palaceSquare: [
    ['HER', 'Hermitage', 0.5, 1],
    ['WIN', 'Winter Palace', 0.5, 1],
    ['GEN', 'General Staff Building', 0.5, 1],
    ['PSQ', 'Palace Square', 0.5, 1],
    ['ALC', 'Alexander Column', 0.5, 1],
    ['ATL', 'Atlantes of the New Hermitage', 0.5, 1],
  ],
  nevskyProspekt: [
    ['NEV', 'Nevsky Prospekt', 0.5, 2],
    ['KAZ', 'Kazan Cathedral', 0.5, 2],
    ['SPB', 'Church of the Savior on Spilled Blood', 0.5, 2],
    ['SIN', 'Singer House bookshop', 0.5, 2],
    ['ELI', 'Eliseyev Emporium', 0.5, 2],
    ['GOS', 'Gostiny Dvor', 0.5, 2],
    ['RUS', 'Russian Museum', 0.5, 2],
    ['FAB', 'Fabergé Museum', 0.5, 2],
    ['ANI', 'Anichkov Bridge horses', 0.5, 2],
    ['ALS', 'Alexander Nevsky Lavra', 0.5, 2],
    ['LIT', 'Literary Café', 0.5, 2],
    ['PYS', 'Pyshki at Pyshechnaya', 0.5, 2],
    ['VIT', 'Vitebsky station', 0.5, 2],
  ],
  admiraltyAndStIsaacS: [
    ['ISA', 'St Isaac\'s Cathedral colonnade', 0.5, 1],
    ['BRH', 'Bronze Horseman', 0.5, 1],
    ['ADM', 'Admiralty', 0.5, 2],
    ['YUS', 'Yusupov Palace', 0.5, 1],
    ['MAR', 'Mariinsky ballet', 0.5, 1, 'pm'],
    ['NHO', 'New Holland Island', 0.5, 1],
    ['NAB', 'Nabokov Museum', 0.5, 1],
    ['SEN', 'Sennaya Square', 0.5, 1],
  ],
  petrogradSide: [
    ['PPF', 'Peter and Paul Fortress', 0.5, 1],
    ['NOO', 'Noon cannon', 0.5, 1],
    ['AUR', 'Cruiser Aurora', 0.5, 1],
    ['MOS', 'Mosque', 0.5, 1],
    ['KAM', 'Kamenny Island', 0.5, 1],
    ['BOT', 'Botanical Garden', 0.5, 1],
    ['PCB', 'Peter the Great\'s cabin', 0.5, 1],
  ],
  vasilyevskyIsland: [
    ['SPI', 'Strelka and the Rostral Columns', 0.5, 1],
    ['KUN', 'Kunstkamera', 0.5, 1],
    ['ERA', 'Erarta Museum', 0.5, 1],
    ['MEN', 'Menshikov Palace', 0.5, 1],
    ['SEV', 'Sevkabel Port', 0.5, 1],
    ['ACA', 'Academy of Arts and the sphinxes', 0.5, 1],
  ],
  canalsAndNights: [
    ['CAN', 'Canal cruise', 0.5, 1],
    ['BRI', 'Bridges opening at night', 0.5, 1, 'pm'],
    ['WHN', 'White Nights', 0.5, 1, 'pm'],
    ['ROO', 'Rooftop tour', 0.5, 1, 'pm'],
    ['SMO', 'Smolny Cathedral', 0.5, 1],
    ['SUM', 'Summer Garden', 0.5, 2],
    ['DOS', 'Dostoevsky Museum', 0.5, 1],
    ['LOF', 'Loft Project Etagi', 0.5, 1],
    ['BAN', 'Banya', 0.5, 1],
    ['KUZ', 'Kuznechny market', 0.5, 1],
    ['TAU', 'Tauride Garden', 0.5, 1],
  ],
  food: [
    ['BOR', 'Borscht and pirozhki', 0.5, 1],
    ['CAV', 'Caviar tasting', 0.5, 1, 'pm'],
    ['PEL', 'Pelmeni', 0.5, 1],
    ['GEO', 'Georgian dinner', 0.5, 1],
  ],
  dayTrips: [
    ['PET', 'Peterhof fountains', 1, 1],
    ['CAT', 'Catherine Palace and the Amber Room', 1, 1],
    ['PAV', 'Pavlovsk', 1, 1],
    ['GAT', 'Gatchina', 1, 1],
    ['KRO', 'Kronstadt', 1, 1],
    ['VYB', 'Vyborg', 1, 1],
    ['NOV', 'Veliky Novgorod', 1, 1],
    ['VAL', 'Valaam Monastery', 1, 1],
    ['KIZ', 'Kizhi wooden churches', 1, 1],
    ['LED', 'Pulkovo Airport', 0.5, 1],
    ['ORE', 'Oreshek fortress', 1, 1],
    ['REP', 'Repino and the gulf', 1, 1],
  ],
  transport: [
    ['$M2', 'Metro line 2', 0.5, 2],
    ['$M3', 'Metro line 3', 0.5, 2],
    ['$M5', 'Metro line 5', 0.5, 2],
    ['$TR7', 'Trolleybus up Nevsky', 0.5, 2],
    ['$HYD', 'Hydrofoil to Peterhof', 0.5, 1],
    ['$ELV', 'Elektrichka towards Vyborg', 0.5, 1],
    ['$ELS', 'Elektrichka to Pushkin', 0.5, 2],
    ['$BAL', 'Train from the Baltic station', 0.5, 1],
    ['$LAS', 'Lastochka to Novgorod', 0.5, 2],
    ['$ORE', 'Bus to Shlisselburg', 0.5, 2],
    ['$CRU', 'River cruise to Valaam and Kizhi', 0.5, 2],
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
  
  // retune: transport lines and new links
  ['$M2', 'nevskyProspekt'], ['$M2', 'admiraltyAndStIsaacS'], ['$M2', 'petrogradSide'], ['$M2', 'LED'], ['$M3', 'nevskyProspekt'], ['$M3', 'vasilyevskyIsland'], ['$M5', 'palaceSquare'],
  ['$M5', 'admiraltyAndStIsaacS'], ['$M5', 'nevskyProspekt'], ['$TR7', 'palaceSquare'], ['$TR7', 'nevskyProspekt'], ['$TR7', 'canalsAndNights'], ['$HYD', 'palaceSquare'], ['$HYD', 'PET'],
  ['$HYD', 'KRO'], ['$ELV', 'petrogradSide'], ['$ELV', 'REP'], ['$ELV', 'VYB'], ['$ELS', 'nevskyProspekt'], ['$ELS', 'CAT'], ['$ELS', 'PAV'],
  ['$BAL', 'admiraltyAndStIsaacS'], ['$BAL', 'PET'], ['$BAL', 'GAT'], ['$LAS', 'nevskyProspekt'], ['$LAS', 'NOV'], ['$ORE', 'nevskyProspekt'], ['$ORE', 'ORE'],
  ['$CRU', 'canalsAndNights'], ['$CRU', 'VAL'], ['$CRU', 'KIZ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['VAL', 'PET'], ['VAL', 'CAT'], ['VAL', 'PAV'], ['VAL', 'GAT'], ['VAL', 'KRO'], ['VAL', 'VYB'], ['VAL', 'NOV'], ['VAL', 'ORE'],
  ['VAL', 'REP'], ['VAL', 'LED'], ['KIZ', 'PET'], ['KIZ', 'CAT'], ['KIZ', 'PAV'], ['KIZ', 'GAT'], ['KIZ', 'KRO'], ['KIZ', 'VYB'],
  ['KIZ', 'NOV'], ['KIZ', 'ORE'], ['KIZ', 'REP'], ['KIZ', 'LED'], ['NOV', 'PET'], ['NOV', 'KRO'], ['NOV', 'REP'], ['NOV', 'VYB'],
  ['NOV', 'ORE'], ['VYB', 'CAT'], ['VYB', 'PAV'], ['VYB', 'GAT'], ['VYB', 'ORE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
