// Venice destination deck (Grand Tour plan). City deck under Italy. Not balanced yet.
// Day trips leave from Santa Lucia station for Padua, Verona and the Dolomites, Piazzale Roma for the Brenta buses, or Marco Polo Airport (VCE) by Alilaguna.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VeniceDeck',
  title: 'Venice',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.72, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  sanMarco: [
    ['SMB', 'St Mark\'s Basilica', 0.5, 2, 'am'],
    ['DOG', 'Doge\'s Palace', 0.5, 2],
    ['SEC', 'Secret Itineraries tour of the Doge\'s Palace', 0.5, 2],
    ['CAM', 'Campanile di San Marco', 0.5, 2],
    ['FLO', 'Caffè Florian on the piazza', 0.5, 2, 'pm'],
    ['COR', 'Museo Correr', 0.5, 2],
    ['BRS', 'Bridge of Sighs', 0.5, 3],
    ['FEN', 'La Fenice opera', 0.5, 2, 'pm'],
    ['BOV', 'Scala Contarini del Bovolo', 0.5, 2],
  ],
  rialtoAndSanPolo: [
    ['RIA', 'Rialto Bridge', 0.5, 2],
    ['MKT', 'Rialto fish market', 0.5, 3, 'am'],
    ['BAC', 'Bacari cicchetti crawl', 0.5, 2, 'pm'],
    ['FRA', 'Frari basilica', 0.5, 2],
    ['SRO', 'Scuola Grande di San Rocco', 0.5, 2],
    ['FDT', 'Fondaco dei Tedeschi terrace', 0.5, 2],
  ],
  dorsoduro: [
    ['ACC', 'Gallerie dell\'Accademia', 0.5, 2],
    ['PGC', 'Peggy Guggenheim Collection', 0.5, 2],
    ['SAL', 'Santa Maria della Salute', 0.5, 1],
    ['PDP', 'Punta della Dogana', 0.5, 2],
    ['ZAT', 'Zattere at sunset', 0.5, 1, 'pm'],
    ['SQU', 'Squero di San Trovaso gondola yard', 0.5, 2],
    ['CAR', 'Ca\' Rezzonico', 0.5, 3],
  ],
  cannaregio: [
    ['GHE', 'Jewish Ghetto', 0.5, 3],
    ['MOR', 'Madonna dell\'Orto', 0.5, 2],
    ['CDO', 'Ca\' d\'Oro', 0.5, 2],
    ['FON', 'Fondamenta della Misericordia aperitivo', 0.5, 2, 'pm'],
    ['MIR', 'Santa Maria dei Miracoli', 0.5, 2],
  ],
  castello: [
    ['ARS', 'The Arsenale', 0.5, 3],
    ['BIE', 'Biennale gardens', 0.5, 2],
    ['ZAN', 'Santi Giovanni e Paolo', 0.5, 2],
    ['LIB', 'Libreria Acqua Alta', 0.5, 2],
    ['VIA', 'Via Garibaldi', 0.5, 2],
    ['SEL', 'Sant\'Elena park', 0.5, 2],
  ],
  giudeccaAndSanGiorgio: [
    ['SGM', 'San Giorgio Maggiore bell tower', 0.5, 2],
    ['RED', 'Il Redentore', 0.5, 3],
    ['GIU', 'Giudecca stroll', 0.5, 2],
  ],
  canals: [
    ['GON', 'Gondola ride', 0.5, 2],
    ['GRC', 'Grand Canal by vaporetto', 0.5, 2],
    ['TRA', 'Traghetto across the Grand Canal', 0.5, 2],
    ['ROW', 'Venetian rowing lesson', 0.5, 2],
    ['KAY', 'Kayak the back canals', 0.5, 2, 'am'],
    ['MAS', 'Mask-making workshop', 0.5, 2],
  ],
  lagoonIslands: [
    ['MUR', 'Murano glassblowing', 0.5, 2],
    ['BUR', 'Burano\'s colored houses', 0.5, 3],
    ['TOR', 'Torcello', 0.5, 2],
    ['LID', 'Lido beach', 0.5, 3],
    ['SLZ', 'San Lazzaro degli Armeni', 0.5, 2],
    ['PEL', 'Pellestrina', 1, 2],
  ],
  dayTrips: [
    ['PAD', 'Padua and the Scrovegni Chapel', 1, 2],
    ['VER', 'Verona', 1, 2],
    ['PRO', 'Prosecco Hills', 1, 2],
    ['DOL', 'The Dolomites', 1, 2],
    ['BRE', 'Brenta Riviera villas', 1, 2],
    ['VCE', 'Marco Polo Airport', 0.5, 3],
  ],
  transport: [
    ['$VAP', 'Vaporetto', 0.5, 3],
    ['$ALI', 'Alilaguna water bus', 0.5, 2],
    ['$WTX', 'Water taxi', 0.5, 2],
    ['$FRE', 'Frecciarossa from Santa Lucia', 0.5, 1],
  ],
};

export const links = [
  // San Marco
  ['SMB', 'DOG'], ['DOG', 'SEC'], ['DOG', 'BRS'], ['SMB', 'CAM'], ['SMB', 'FLO'], ['FLO', 'COR'], ['COR', 'FEN'],
  ['FEN', 'BOV'],
  // Rialto and San Polo
  ['BOV', 'RIA'], ['RIA', 'MKT'], ['MKT', 'BAC'], ['RIA', 'FDT'], ['FRA', 'SRO'], ['BAC', 'FRA'],
  // Dorsoduro
  ['ACC', 'PGC'], ['PGC', 'SAL'], ['SAL', 'PDP'], ['ACC', 'CAR'], ['CAR', 'SQU'], ['SQU', 'ZAT'], ['ZAT', 'PDP'],
  ['CAR', 'FRA'],
  // Cannaregio
  ['GHE', 'MOR'], ['MOR', 'FON'], ['FON', 'CDO'], ['CDO', 'MIR'], ['MIR', 'FDT'],
  // Castello
  ['BRS', 'ZAN'], ['ZAN', 'MIR'], ['ZAN', 'LIB'], ['BRS', 'ARS'], ['ARS', 'VIA'], ['VIA', 'BIE'], ['BIE', 'SEL'],
  // Giudecca and San Giorgio
  ['SMB', 'SGM'], ['ZAT', 'GIU'], ['SGM', 'GIU'], ['GIU', 'RED'],
  // the canals
  ['GON', 'RIA'], ['GRC', 'RIA'], ['TRA', 'MKT'], ['ROW', 'CAR'], ['KAY', 'GHE'], ['MAS', 'SMB'],
  // the lagoon islands
  ['FON', 'MUR'], ['SEL', 'LID'], ['MUR', 'BUR'], ['BUR', 'TOR'], ['LID', 'PEL'], ['LID', 'SLZ'],
  // day trips
  ['GHE', 'BRE'], ['VCE', 'BRE'], ['BRE', 'PAD'], ['PAD', 'VER'], ['VER', 'PRO'], ['PRO', 'DOL'],
  // transport
  ['$VAP', 'SMB'], ['$VAP', 'RIA'], ['$VAP', 'ACC'], ['$VAP', 'CDO'], ['$VAP', 'SAL'], ['$VAP', 'MUR'],
  ['$VAP', 'BUR'], ['$VAP', 'LID'], ['$VAP', 'GIU'], ['$VAP', 'SGM'], ['$VAP', 'ARS'], ['$VAP', 'GHE'],
  ['$ALI', 'VCE'], ['$ALI', 'SMB'], ['$ALI', 'MUR'], ['$ALI', 'LID'], ['$WTX', 'VCE'], ['$WTX', 'SMB'],
  ['$WTX', 'RIA'], ['$WTX', 'MUR'], ['$WTX', 'BUR'], ['$WTX', 'TOR'], ['$FRE', 'GHE'], ['$FRE', 'PAD'],
  ['$FRE', 'VER'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
