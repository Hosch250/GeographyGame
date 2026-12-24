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
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.06, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1913,
};

export const areas = {
  palace: [
    ['WPL', 'The Winter Palace', 0.5, 2], ['HRM', 'The Hermitage', 0.5, 2], ['PSQ', 'Palace Square', 0.5, 2],
    ['ADM', 'The Admiralty', 0.5, 2], ['HRS', 'The Bronze Horseman', 0.5, 2], ['ISA', 'St Isaac\'s', 0.5, 2],
    ['MBL', 'The Marble Palace', 0.5, 2],
    ['SEN', 'The Senate and Synod', 0.5, 2],
    ['NHL', 'New Holland island', 0.5, 2],
  ],
  nevsky: [
    ['NEV', 'Nevsky Prospect', 0.5, 2], ['KZN', 'The Kazan Cathedral', 0.5, 2], ['SNG', 'The Singer building', 0.5, 2],
    ['GST', 'Gostiny Dvor', 0.5, 1, 'am'], ['ELS', 'Eliseyev\'s food hall', 0.5, 2], ['SPB', 'The Church on Spilled Blood', 0.5, 2],
    ['ANI', 'The Anichkov bridge horses', 0.5, 2],
    ['LIB', 'The Imperial Public Library', 0.5, 2],
    ['MSK', 'The Nikolaevsky station', 0.5, 2],
  ],
  theatres: [
    ['MAR', 'The Mariinsky ballet', 0.5, 1, 'pm'], ['ALX', 'The Alexandrinsky', 0.5, 1, 'pm'], ['DOG', 'The Stray Dog cabaret', 0.5, 1, 'pm'],
    ['CNS', 'The Conservatory', 0.5, 1], ['ROM', 'The tercentenary celebrations', 0.5, 2],
  ],
  islands: [
    ['PPF', 'The Peter and Paul Fortress', 0.5, 2], ['GUN', 'The noon gun', 0.5, 1, 'am'], ['MSQ', 'The new mosque', 0.5, 2],
    ['SPT', 'The Spit of Vasilievsky Island', 0.5, 2], ['KUN', 'The Kunstkamera', 0.5, 2], ['ACD', 'The Academy of Arts', 0.5, 2],
    ['BRS', 'The Stock Exchange and Rostral columns', 0.5, 2],
  ],
  vyborg: [
    ['PUT', 'The Putilov works', 0.5, 1], ['FIN', 'The Finland Station', 0.5, 2], ['STR', 'A strike meeting', 0.5, 2],
    ['SMO', 'The Smolny Institute', 0.5, 1], ['TAU', 'The Duma at the Tauride Palace', 0.5, 1, 'am'],
  ],
  canals: [
    ['FON', 'The Fontanka', 0.5, 2], ['MOI', 'The Moika and the Yusupov palace', 0.5, 2], ['SUM', 'The Summer Garden', 0.5, 1],
    ['HAY', 'The Haymarket', 0.5, 1, 'am'], ['DST', 'Dostoevsky\'s streets', 0.5, 1], ['WHN', 'The white nights', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['TSK', 'Tsarskoye Selo', 1, 2], ['PTH', 'Peterhof fountains', 1, 2], ['PAV', 'Pavlovsk', 1, 2], ['KRN', 'Kronstadt', 1, 2],
    ['GAT', 'Gatchina', 1, 2], ['OZK', 'The islands\' dachas', 1, 2], ['TRK', 'The Terijoki seaside', 1, 2],
    ['SLB', 'Shlisselburg fortress', 1, 2],
    ['ORB', 'Oranienbaum', 1, 2],
    ['PEN', 'Repin\'s Penaty', 1, 2],
    ['VYB', 'Vyborg', 1, 2],
  ],
  petrograd: [
    ['KSH', 'The Kshesinskaya mansion', 0.5, 1],
    ['CAB', 'Peter the Great\'s cabin', 0.5, 1],
    ['YEL', 'The Yelagin Palace', 0.5, 1],
  ],
  south: [
    ['ALV', 'The Alexander Nevsky Lavra', 0.5, 2],
    ['VIT', 'The Vitebsk station', 0.5, 2],
    ['WRS', 'The Warsaw station', 0.5, 1],
    ['NRV', 'The Narva Triumphal Gate', 0.5, 1],
  ],
  baltic: [
    ['BAL', 'The Baltic station', 0.5, 1],
  ],
  transport: [
    ['$TRM', 'The tram', 0.5, 2], ['$DRS', 'A droshky', 0.5, 2], ['$STM', 'A Neva steamer', 0.5, 2],
    ['$BLT', 'The Baltic railway', 0.5, 1],
    ['$FNR', 'The Finland railway', 0.5, 1],
    ['$TSR', 'The Tsarskoye Selo railway', 0.5, 1],
  ],
};

export const links = [
  ['MBL', 'SPB'], ['PSQ', 'SNG'], ['ADM', 'KUN'], ['SEN', 'ACD'], ['MBL', 'WHN'], ['NHL', 'MOI'], ['LIB', 'ALX'],
  ['NEV', 'DOG'], ['ANI', 'FON'], ['SPB', 'WHN'], ['ALX', 'FON'], ['CNS', 'MOI'], ['MSQ', 'STR'], ['PPF', 'FIN'],
  ['MSK', 'TAU'], ['SPB', 'FIN'], ['$TRM', 'GST'], ['$TRM', 'STR'], ['$TRM', 'KUN'], ['$TRM', 'OZK'], ['$DRS', 'NHL'],
  ['$DRS', 'CNS'], ['$DRS', 'DST'], ['$DRS', 'TSK'], ['$DRS', 'PAV'], ['$DRS', 'GAT'], ['$STM', 'ACD'], ['$STM', 'PTH'],
  ['$STM', 'KRN'], ['$STM', 'SLB'], ['$STM', 'TRK'], ['$STM', 'NHL'], ['KSH', 'MSQ'], ['CAB', 'PPF'], ['VIT', 'GST'],
  ['ALV', 'MSK'], ['NRV', 'PUT'], ['ALV', 'SMO'], ['ORB', 'PTH'], ['ORB', '$STM'], ['PEN', 'FIN'], ['PEN', 'TRK'],
  ['VYB', 'FIN'], ['VIT', 'TSK'], ['VIT', '$TRM'], ['WRS', 'GAT'], ['YEL', 'OZK'], ['YEL', '$TRM'],
  // retune: transport lines and new links
  ['PSQ', 'ROM'], ['WPL', 'ROM'], ['HRM', 'ROM'], ['GST', 'ALX'], ['ELS', 'ALX'], ['ELS', 'FON'], ['SNG', 'DOG'],
  ['ADM', 'ROM'], ['LIB', 'FON'], ['LIB', 'DOG'], ['ANI', 'ALX'], ['MAR', 'MOI'],
  // retune: transport lines and new links
  ['BAL', 'WRS'], ['BAL', 'NRV'], ['ORB', 'KRN'], ['SLB', 'ALV'], ['$BLT', 'BAL'], ['$BLT', 'PTH'], ['$BLT', 'ORB'],
  ['$BLT', 'GAT'], ['$FNR', 'FIN'], ['$FNR', 'OZK'], ['$FNR', 'TRK'], ['$FNR', 'PEN'], ['$FNR', 'VYB'], ['$TSR', 'VIT'],
  ['$TSR', 'TSK'], ['$TSR', 'PAV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
