// Venice (1500) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Europe of 1453. Not balanced yet.
// The Serenissima at its richest, the year Jacopo de' Barbari printed his great bird's-eye view: the Arsenal, the Rialto
// market, Aldus Manutius's press, the spice galleys, and the first news of the Portuguese route to India.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Venice1500Deck',
  title: 'Venice',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.7 (mean 1.11, 0.8% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1500,
};

export const areas = {
  sanMarco: [
    ['SMK', 'St Mark\'s', 0.5, 2], ['DOG', 'The Doge\'s palace', 0.5, 2], ['GRC', 'The Great Council', 0.5, 1, 'am'],
    ['CLK', 'The new clock tower', 0.5, 2], ['PIA', 'The Piazza', 0.5, 2], ['HRS', 'The bronze horses', 0.5, 2],
  ],
  rialto: [
    ['RIA', 'The wooden Rialto bridge', 0.5, 2], ['MKT', 'The Rialto market', 0.5, 1, 'am'], ['BNK', 'The bankers\' benches', 0.5, 1, 'am'],
    ['FON', 'The Fondaco dei Tedeschi', 0.5, 2], ['SPC', 'The spice warehouses', 0.5, 2], ['FSH', 'The fish market', 0.5, 1, 'am'],
    ['SGR', 'San Giacomo di Rialto', 0.5, 2],
    ['BOV', 'The Bovolo staircase', 0.5, 2],
  ],
  arsenal: [
    ['ARS', 'The Arsenal', 0.5, 2], ['GAL', 'A galley built in a day', 0.5, 1], ['ROP', 'The rope walk', 0.5, 1],
    ['BUC', 'The Bucintoro', 0.5, 2], ['SPZ', 'San Pietro di Castello', 0.5, 1],
  ],
  printers: [
    ['ALD', 'Aldus Manutius\'s press', 0.5, 2], ['BKS', 'The booksellers of the Merceria', 0.5, 2], ['SCU', 'The Scuola di San Marco', 0.5, 2],
    ['FRA', 'The Frari', 0.5, 1], ['BEL', 'Giovanni Bellini\'s studio', 0.5, 2], ['SRO', 'San Rocco', 0.5, 2],
  ],
  canal: [
    ['GCN', 'The Grand Canal', 0.5, 2], ['GON', 'A gondola', 0.5, 2], ['CDO', 'The Ca\' d\'Oro', 0.5, 2],
    ['TRA', 'A regatta', 0.5, 1, 'pm'], ['GHE', 'The Ghetto foundries', 0.5, 2], ['CRT', 'A courtesan\'s salon', 0.5, 1, 'pm'],
  ],
  lagoon: [
    ['MUR', 'Murano glass', 0.5, 2], ['BUR', 'Burano lace', 0.5, 2], ['TOR', 'Torcello', 0.5, 1],
    ['LDO', 'The Lido', 0.5, 2], ['SGM', 'San Giorgio Maggiore', 0.5, 2],
    ['LAZ', 'The Lazzaretto island', 0.5, 1],
  ],
  dayTrips: [
    ['PAD', 'Padua', 1, 2], ['TRV', 'Treviso', 1, 2], ['BRE', 'The Brenta', 1, 2], ['CHI', 'Chioggia', 1, 2],
    ['ASO', 'Asolo, Caterina Cornaro\'s court', 1, 2], ['VIC', 'Vicenza', 1, 2], 
    ['VER', 'Verona', 1, 2],
    ['CFR', 'Castelfranco', 1, 2],
    ['ARQ', 'Petrarch\'s house at Arquà', 1, 2],
  ],
  castello: [
    ['SZA', 'San Zaccaria', 0.5, 2],
    ['SGP', 'Santi Giovanni e Paolo', 0.5, 1],
    ['MIR', 'Santa Maria dei Miracoli', 0.5, 2],
  ],
  cannaregio: [
    ['MDO', 'The Madonna dell\'Orto', 0.5, 2],
    ['SMI', 'San Michele island', 0.5, 1],
  ],
  dorsoduro: [
    ['CFO', 'Ca\' Foscari', 0.5, 1],
    ['DGM', 'The sea customs point', 0.5, 1],
    ['GIU', 'The Giudecca gardens', 0.5, 1],
  ],
  mestre: [
    ['MES', 'Mestre\'s landing', 0.5, 2],
  ],
  paduaTown: [
    ['SAN', 'The Basilica of St Anthony', 0.5, 1],
    ['SCV', 'The Scrovegni chapel', 0.5, 1],
  ],
  veronaTown: [
    ['CVV', 'Castelvecchio', 0.5, 2],
  ],
  fus: [['FUS', 'Fusina', 0.5, 1]],
  pel: [['PEL', 'Pellestrina', 0.5, 1]],
  transport: [
    ['$GON', 'A hired gondola', 0.5, 2], ['$BUR', 'A burchiello on the Brenta', 0.5, 2], ['$TRG', 'A traghetto', 0.5, 2],
  ],
};

export const links = [
  ['PIA', 'BOV'], ['HRS', 'FON'], ['DOG', 'BUC'], ['GRC', 'ARS'], ['PIA', 'GON'], ['CLK', 'CRT'], ['FON', 'BEL'],
  ['RIA', 'BKS'], ['FSH', 'CDO'], ['BOV', 'GON'], ['BEL', 'CDO'], ['ALD', 'CRT'], ['BUC', 'SGM'], ['SPZ', 'LDO'],
  ['GRC', 'SGM'], ['HRS', 'MUR'], ['$GON', 'TRA'], ['$GON', 'SGM'], ['$GON', 'CHI'], ['$GON', 'PEL'], ['$GON', 'FUS'],
  ['$BUR', 'FUS'], ['$BUR', 'BRE'], ['$BUR', 'PAD'], ['$BUR', 'VIC'], ['$BUR', 'TRV'], ['$BUR', 'ASO'], ['$TRG', 'BOV'],
  ['$TRG', 'BKS'], ['$TRG', 'PIA'], ['$BUR', 'TRA'], ['PAD', 'VIC'], ['BRE', 'PAD'], ['CHI', 'PEL'], ['FUS', 'BRE'],
  ['TRV', 'ASO'], ['LDO', 'PEL'], ['FSH', 'CHI'], ['GCN', 'FUS'], ['SZA', 'DOG'], ['MIR', 'HRS'], ['SZA', 'BUC'],
  ['SGP', 'ARS'], ['MDO', 'GHE'], ['SMI', 'CDO'], ['CFO', 'TRA'], ['DGM', 'GCN'], ['DGM', 'PIA'], ['CFO', 'CLK'],
  ['SMI', 'MUR'], ['LAZ', 'LDO'], ['VER', 'VIC'], ['VER', '$BUR'], ['CFR', 'TRV'], ['CFR', 'ASO'], ['ARQ', 'PAD'],
  ['ARQ', '$BUR'], ['GIU', '$TRG'], ['DGM', '$TRG'],
  // retune: transport lines and new links
  ['TRV', 'MDO'], ['CFR', 'MDO'], ['CFR', 'GHE'], ['ASO', 'MDO'],
  // retune: transport lines and new links
  ['SCU', 'SGP'], ['RIA', 'BEL'], ['BEL', 'MIR'], ['BNK', 'BEL'], ['SGR', 'BEL'], ['MKT', 'CDO'], ['HRS', 'BKS'],
  ['CLK', 'BKS'], ['SPC', 'CDO'], ['SCU', 'MIR'], ['SMK', 'BKS'], ['PIA', 'BKS'], ['FON', 'MIR'], ['GRC', 'SZA'],
  ['SRO', 'CFO'], ['BNK', 'CDO'], ['RIA', 'CRT'], ['SMK', 'SZA'], ['BNK', 'CRT'], ['SGR', 'CRT'],
  // retune: transport lines and new links
  ['MES', 'MDO'], ['MES', 'GHE'], ['MES', 'TRV'], ['MES', 'CFR'], ['MES', 'ASO'], ['MES', 'PAD'], ['MES', '$GON'],
  ['SAN', 'PAD'], ['SCV', 'PAD'], ['SAN', 'ARQ'], ['SCV', '$BUR'], ['CVV', 'VER'], ['CVV', 'VIC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
