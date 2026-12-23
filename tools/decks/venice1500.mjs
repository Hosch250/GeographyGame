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
  summary: 'mean + 1 SD of reshuffles before a win is 5.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1500,
};

export const areas = {
  sanMarco: [
    ['SMK', 'St Mark\'s', 0.5, 3], ['DOG', 'The Doge\'s palace', 0.5, 3], ['GRC', 'The Great Council', 0.5, 3, 'am'],
    ['CLK', 'The new clock tower', 0.5, 3], ['PIA', 'The Piazza', 0.5, 3], ['HRS', 'The bronze horses', 0.5, 3],
  ],
  rialto: [
    ['RIA', 'The wooden Rialto bridge', 0.5, 3], ['MKT', 'The Rialto market', 0.5, 3, 'am'], ['BNK', 'The bankers\' benches', 0.5, 3, 'am'],
    ['FON', 'The Fondaco dei Tedeschi', 0.5, 3], ['SPC', 'The spice warehouses', 0.5, 3], ['FSH', 'The fish market', 0.5, 3, 'am'],
  ],
  arsenal: [
    ['ARS', 'The Arsenal', 0.5, 3], ['GAL', 'A galley built in a day', 0.5, 3], ['ROP', 'The rope walk', 0.5, 3],
    ['BUC', 'The Bucintoro', 0.5, 3], ['SPZ', 'San Pietro di Castello', 0.5, 3],
  ],
  printers: [
    ['ALD', 'Aldus Manutius\'s press', 0.5, 3], ['BKS', 'The booksellers of the Merceria', 0.5, 3], ['SCU', 'The Scuola di San Marco', 0.5, 3],
    ['FRA', 'The Frari', 0.5, 3], ['BEL', 'Giovanni Bellini\'s studio', 0.5, 3], ['SRO', 'San Rocco', 0.5, 3],
  ],
  canal: [
    ['GCN', 'The Grand Canal', 0.5, 3], ['GON', 'A gondola', 0.5, 3], ['CDO', 'The Ca\' d\'Oro', 0.5, 3],
    ['TRA', 'A regatta', 0.5, 3, 'pm'], ['GHE', 'The Ghetto foundries', 0.5, 3], ['CRT', 'A courtesan\'s salon', 0.5, 3, 'pm'],
  ],
  lagoon: [
    ['MUR', 'Murano glass', 0.5, 3], ['BUR', 'Burano lace', 0.5, 3], ['TOR', 'Torcello', 0.5, 3],
    ['LDO', 'The Lido', 0.5, 3], ['SGM', 'San Giorgio Maggiore', 0.5, 3],
  ],
  dayTrips: [
    ['PAD', 'Padua', 1, 2], ['TRV', 'Treviso', 1, 2], ['BRE', 'The Brenta', 1, 2], ['CHI', 'Chioggia', 1, 2],
    ['ASO', 'Asolo, Caterina Cornaro\'s court', 1, 2], ['VIC', 'Vicenza', 1, 2], ['FUS', 'Fusina', 1, 2],
    ['PEL', 'Pellestrina', 1, 2],
  ],
  transport: [
    ['$GON', 'A hired gondola', 0.5, 3], ['$BUR', 'A burchiello on the Brenta', 0.5, 3], ['$TRG', 'A traghetto', 0.5, 3],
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
