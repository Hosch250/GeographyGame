// St Petersburg (1913) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The imperial capital in the Romanov tercentenary year, the last before the war: the Winter Palace, Nevsky Prospect,
// the Mariinsky ballet, the Stray Dog cabaret, and the factories of the Vyborg side.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'StPetersburg1913Deck',
  title: 'St Petersburg',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.17, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1913,
};

export const areas = {
  palace: [
    ['WPL', 'The Winter Palace', 0.5, 4], ['HRM', 'The Hermitage', 0.5, 4], ['PSQ', 'Palace Square', 0.5, 4],
    ['ADM', 'The Admiralty', 0.5, 4], ['HRS', 'The Bronze Horseman', 0.5, 4], ['ISA', 'St Isaac\'s', 0.5, 4],
  ],
  nevsky: [
    ['NEV', 'Nevsky Prospect', 0.5, 4], ['KZN', 'The Kazan Cathedral', 0.5, 4], ['SNG', 'The Singer building', 0.5, 4],
    ['GST', 'Gostiny Dvor', 0.5, 3, 'am'], ['ELS', 'Eliseyev\'s food hall', 0.5, 3], ['SPB', 'The Church on Spilled Blood', 0.5, 4],
  ],
  theatres: [
    ['MAR', 'The Mariinsky ballet', 0.5, 3, 'pm'], ['ALX', 'The Alexandrinsky', 0.5, 3, 'pm'], ['DOG', 'The Stray Dog cabaret', 0.5, 3, 'pm'],
    ['CNS', 'The Conservatory', 0.5, 3], ['ROM', 'The tercentenary celebrations', 0.5, 3],
  ],
  islands: [
    ['PPF', 'The Peter and Paul Fortress', 0.5, 3], ['GUN', 'The noon gun', 0.5, 3, 'am'], ['MSQ', 'The new mosque', 0.5, 3],
    ['SPT', 'The Spit of Vasilievsky Island', 0.5, 3], ['KUN', 'The Kunstkamera', 0.5, 4], ['ACD', 'The Academy of Arts', 0.5, 4],
  ],
  vyborg: [
    ['PUT', 'The Putilov works', 0.5, 3], ['FIN', 'The Finland Station', 0.5, 3], ['STR', 'A strike meeting', 0.5, 3],
    ['SMO', 'The Smolny Institute', 0.5, 3], ['TAU', 'The Duma at the Tauride Palace', 0.5, 3, 'am'],
  ],
  canals: [
    ['FON', 'The Fontanka', 0.5, 4], ['MOI', 'The Moika and the Yusupov palace', 0.5, 4], ['SUM', 'The Summer Garden', 0.5, 4],
    ['HAY', 'The Haymarket', 0.5, 3, 'am'], ['DST', 'Dostoevsky\'s streets', 0.5, 4], ['WHN', 'The white nights', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['TSK', 'Tsarskoye Selo', 1, 3], ['PTH', 'Peterhof fountains', 1, 3], ['PAV', 'Pavlovsk', 1, 3], ['KRN', 'Kronstadt', 1, 3],
    ['GAT', 'Gatchina', 1, 3], ['OZK', 'The islands\' dachas', 1, 3], ['TRK', 'The Terijoki seaside', 1, 4],
    ['SLB', 'Shlisselburg fortress', 1, 3],
  ],
  transport: [
    ['$TRM', 'The tram', 0.5, 3], ['$DRS', 'A droshky', 0.5, 4], ['$STM', 'A Neva steamer', 0.5, 2],
  ],
};

export const links = [
  ['palace', 'nevsky'], ['palace', 'islands'], ['palace', 'canals'], ['nevsky', 'theatres'], ['nevsky', 'canals'],
  ['theatres', 'canals'], ['islands', 'vyborg'], ['nevsky', 'vyborg'],
  ['$TRM', 'nevsky'], ['$TRM', 'vyborg'], ['$TRM', 'islands'], ['$TRM', 'OZK'], ['$DRS', 'palace'], ['$DRS', 'theatres'],
  ['$DRS', 'canals'], ['$DRS', 'TSK'], ['$DRS', 'PAV'], ['$DRS', 'GAT'], ['$STM', 'islands'], ['$STM', 'PTH'], ['$STM', 'KRN'],
  ['$STM', 'SLB'], ['$STM', 'TRK'], ['$STM', 'palace'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
