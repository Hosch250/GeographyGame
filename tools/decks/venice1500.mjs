// Venice (1500) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Europe of 1453. Not balanced yet.
// The Serenissima at its richest, the year Jacopo de' Barbari printed his great bird's-eye view: the Arsenal, the Rialto
// market, Aldus Manutius's press, the spice galleys, and the first news of the Portuguese route to India.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Venice1500Deck',
  title: 'Venice',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.18, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1500,
};

export const areas = {
  sanMarco: [
    ['SMK', 'St Mark\'s', 0.5, 4], ['DOG', 'The Doge\'s palace', 0.5, 4], ['GRC', 'The Great Council', 0.5, 3, 'am'],
    ['CLK', 'The new clock tower', 0.5, 4], ['PIA', 'The Piazza', 0.5, 4], ['HRS', 'The bronze horses', 0.5, 4],
  ],
  rialto: [
    ['RIA', 'The wooden Rialto bridge', 0.5, 4], ['MKT', 'The Rialto market', 0.5, 3, 'am'], ['BNK', 'The bankers\' benches', 0.5, 3, 'am'],
    ['FON', 'The Fondaco dei Tedeschi', 0.5, 4], ['SPC', 'The spice warehouses', 0.5, 4], ['FSH', 'The fish market', 0.5, 3, 'am'],
  ],
  arsenal: [
    ['ARS', 'The Arsenal', 0.5, 3], ['GAL', 'A galley built in a day', 0.5, 4], ['ROP', 'The rope walk', 0.5, 3],
    ['BUC', 'The Bucintoro', 0.5, 3], ['SPZ', 'San Pietro di Castello', 0.5, 3],
  ],
  printers: [
    ['ALD', 'Aldus Manutius\'s press', 0.5, 4], ['BKS', 'The booksellers of the Merceria', 0.5, 4], ['SCU', 'The Scuola di San Marco', 0.5, 4],
    ['FRA', 'The Frari', 0.5, 4], ['BEL', 'Giovanni Bellini\'s studio', 0.5, 4], ['SRO', 'San Rocco', 0.5, 4],
  ],
  canal: [
    ['GCN', 'The Grand Canal', 0.5, 4], ['GON', 'A gondola', 0.5, 4], ['CDO', 'The Ca\' d\'Oro', 0.5, 4],
    ['TRA', 'A regatta', 0.5, 3, 'pm'], ['GHE', 'The Ghetto foundries', 0.5, 4], ['CRT', 'A courtesan\'s salon', 0.5, 3, 'pm'],
  ],
  lagoon: [
    ['MUR', 'Murano glass', 0.5, 4], ['BUR', 'Burano lace', 0.5, 4], ['TOR', 'Torcello', 0.5, 4],
    ['LDO', 'The Lido', 0.5, 4], ['SGM', 'San Giorgio Maggiore', 0.5, 4],
  ],
  dayTrips: [
    ['PAD', 'Padua', 1, 3], ['TRV', 'Treviso', 1, 3], ['BRE', 'The Brenta', 1, 3], ['CHI', 'Chioggia', 1, 3],
    ['ASO', 'Asolo, Caterina Cornaro\'s court', 1, 3], ['VIC', 'Vicenza', 1, 3], ['FUS', 'Fusina', 1, 3],
    ['PEL', 'Pellestrina', 1, 3],
  ],
  transport: [
    ['$GON', 'A hired gondola', 0.5, 3], ['$BUR', 'A burchiello on the Brenta', 0.5, 3], ['$TRG', 'A traghetto', 0.5, 4],
  ],
};

export const links = [
  ['sanMarco', 'rialto'], ['sanMarco', 'arsenal'], ['sanMarco', 'canal'], ['rialto', 'printers'], ['rialto', 'canal'],
  ['printers', 'canal'], ['arsenal', 'lagoon'], ['sanMarco', 'lagoon'],
  ['$GON', 'canal'], ['$GON', 'lagoon'], ['$GON', 'CHI'], ['$GON', 'PEL'], ['$GON', 'FUS'], ['$BUR', 'FUS'], ['$BUR', 'BRE'],
  ['$BUR', 'PAD'], ['$BUR', 'VIC'], ['$BUR', 'TRV'], ['$BUR', 'ASO'], ['$TRG', 'rialto'], ['$TRG', 'printers'], ['$TRG', 'sanMarco'],
  ['$BUR', 'canal'], ['PAD', 'VIC'], ['BRE', 'PAD'], ['CHI', 'PEL'], ['FUS', 'BRE'], ['TRV', 'ASO'],
  // straight from a half-day place to a day trip, as the balanced decks have
  ['LDO', 'PEL'], ['FSH', 'CHI'], ['GCN', 'FUS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
