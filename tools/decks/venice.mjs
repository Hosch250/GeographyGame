// Venice destination deck (Grand Tour plan). City deck under Italy. Not balanced yet.
// Day trips leave from Santa Lucia station for Padua, Verona and the Dolomites, Piazzale Roma for the Brenta buses, or Marco Polo Airport (VCE) by Alilaguna.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VeniceDeck',
  title: 'Venice',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.13, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  sanMarco: [
    ['SMB', 'St Mark\'s Basilica', 0.5, 1, 'am'],
    ['DOG', 'Doge\'s Palace', 0.5, 2],
    ['SEC', 'Secret Itineraries tour of the Doge\'s Palace', 0.5, 2],
    ['CAM', 'Campanile di San Marco', 0.5, 2],
    ['FLO', 'Caffè Florian on the piazza', 0.5, 1, 'pm'],
    ['COR', 'Museo Correr', 0.5, 2],
    ['BRS', 'Bridge of Sighs', 0.5, 2],
    ['FEN', 'La Fenice opera', 0.5, 1, 'pm'],
    ['BOV', 'Scala Contarini del Bovolo', 0.5, 2],
    ['PGR', 'Palazzo Grassi', 0.5, 2],
  ],
  rialtoAndSanPolo: [
    ['RIA', 'Rialto Bridge', 0.5, 2],
    ['MKT', 'Rialto fish market', 0.5, 1, 'am'],
    ['BAC', 'Bacari cicchetti crawl', 0.5, 1, 'pm'],
    ['FRA', 'Frari basilica', 0.5, 2],
    ['SRO', 'Scuola Grande di San Rocco', 0.5, 2],
    ['FDT', 'Fondaco dei Tedeschi terrace', 0.5, 2],
    ['CPE', 'Ca\' Pesaro', 0.5, 1],
  ],
  dorsoduro: [
    ['ACC', 'Gallerie dell\'Accademia', 0.5, 1],
    ['PGC', 'Peggy Guggenheim Collection', 0.5, 1],
    ['SAL', 'Santa Maria della Salute', 0.5, 1],
    ['PDP', 'Punta della Dogana', 0.5, 1],
    ['ZAT', 'Zattere at sunset', 0.5, 1, 'pm'],
    ['SQU', 'Squero di San Trovaso gondola yard', 0.5, 1],
    ['CAR', 'Ca\' Rezzonico', 0.5, 2],
  ],
  cannaregio: [
    ['GHE', 'Jewish Ghetto', 0.5, 2],
    ['MOR', 'Madonna dell\'Orto', 0.5, 2],
    ['CDO', 'Ca\' d\'Oro', 0.5, 2],
    ['FON', 'Fondamenta della Misericordia aperitivo', 0.5, 1, 'pm'],
    ['MIR', 'Santa Maria dei Miracoli', 0.5, 2],
    ['ORM', 'Fondamenta degli Ormesini', 0.5, 1],
  ],
  castello: [
    ['ARS', 'The Arsenale', 0.5, 2],
    ['BIE', 'Biennale gardens', 0.5, 1],
    ['ZAN', 'Santi Giovanni e Paolo', 0.5, 2],
    ['LIB', 'Libreria Acqua Alta', 0.5, 1],
    ['VIA', 'Via Garibaldi', 0.5, 1],
    ['SEL', 'Sant\'Elena park', 0.5, 2],
    ['QUE', 'Querini Stampalia', 0.5, 1],
  ],
  giudeccaAndSanGiorgio: [
    ['SGM', 'San Giorgio Maggiore bell tower', 0.5, 1],
    ['RED', 'Il Redentore', 0.5, 1],
    ['GIU', 'Giudecca stroll', 0.5, 1],
    ['TOC', 'Casa dei Tre Oci', 0.5, 1],
  ],
  canals: [
    ['GON', 'Gondola ride', 0.5, 1],
    ['GRC', 'Grand Canal by vaporetto', 0.5, 1],
    ['TRA', 'Traghetto across the Grand Canal', 0.5, 1],
    ['ROW', 'Venetian rowing lesson', 0.5, 1],
    ['KAY', 'Kayak the back canals', 0.5, 1, 'am'],
    ['MAS', 'Mask-making workshop', 0.5, 1],
  ],
  lagoonIslands: [
    ['MUR', 'Murano glassblowing', 0.5, 2],
    ['BUR', 'Burano\'s colored houses', 0.5, 1],
    ['TOR', 'Torcello', 0.5, 1],
    ['LID', 'Lido beach', 0.5, 2],
    ['SLZ', 'San Lazzaro degli Armeni', 0.5, 1],
    ['PEL', 'Pellestrina', 1, 1],
  ],
  dayTrips: [
    ['PAD', 'Padua and the Scrovegni Chapel', 1, 2],
    ['VER', 'Verona', 1, 1],
    ['PRO', 'Prosecco Hills', 1, 2],
    ['DOL', 'The Dolomites', 1, 1],
    ['BRE', 'Brenta Riviera villas', 1, 2],
    ['VCE', 'Marco Polo Airport', 0.5, 2],
    ['TRV', 'Treviso', 0.5, 2],
    ['VIC', 'Vicenza and Palladio\'s villas', 1, 2],
    ['GAR', 'Lake Garda', 1, 1],
    ['BOL', 'Bologna', 1, 1],
    ['GRD', 'Aquileia and Grado', 1, 1],
    ['ASO', 'Asolo and Bassano', 1, 2],
  ],
  transport: [
    ['$V1', 'Vaporetto line 1', 0.5, 2],
    ['$V2', 'Vaporetto line 2', 0.5, 2],
    ['$V4', 'Vaporetto 4.1', 0.5, 2],
    ['$V12', 'Vaporetto 12', 0.5, 2],
    ['$V20', 'Vaporetto 20', 0.5, 2],
    ['$LDB', 'Bus and boat to Pellestrina', 0.5, 1],
    ['$ALI', 'Alilaguna from the airport', 0.5, 1],
    ['$BUS', 'Bus to the airport', 0.5, 1],
    ['$TPV', 'Train to Padua and Vicenza', 0.5, 1],
    ['$TVR', 'Train to Verona and Garda', 0.5, 1],
    ['$TBO', 'Train to Bologna', 0.5, 2],
    ['$TTR', 'Train north to Treviso', 0.5, 1],
    ['$ASB', 'Bus to Asolo and Bassano', 0.5, 1],
    ['$DOL', 'Bus to the Dolomites', 0.5, 1],
    ['$BRE', 'Burchiello boat up the Brenta', 0.5, 1],
    ['$GRD', 'Train to Aquileia and Grado', 0.5, 1],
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
  
  
  // retune: transport lines and new links
  ['$V1', 'rialtoAndSanPolo'], ['$V1', 'sanMarco'], ['$V1', 'dorsoduro'], ['$V1', 'LID'], ['$V2', 'cannaregio'], ['$V2', 'rialtoAndSanPolo'], ['$V2', 'sanMarco'],
  ['$V2', 'giudeccaAndSanGiorgio'], ['$V4', 'cannaregio'], ['$V4', 'castello'], ['$V4', 'MUR'], ['$V4', 'giudeccaAndSanGiorgio'], ['$V12', 'cannaregio'], ['$V12', 'MUR'],
  ['$V12', 'BUR'], ['$V12', 'TOR'], ['$V20', 'sanMarco'], ['$V20', 'SLZ'], ['$LDB', 'LID'], ['$LDB', 'PEL'], ['$ALI', 'VCE'],
  ['$ALI', 'MUR'], ['$ALI', 'LID'], ['$ALI', 'SMB'], ['$BUS', 'FRA'], ['$BUS', 'SRO'], ['$BUS', 'VCE'], ['$TPV', 'GHE'],
  ['$TPV', 'PAD'], ['$TPV', 'VIC'], ['$TVR', 'GHE'], ['$TVR', 'VER'], ['$TVR', 'GAR'], ['$TBO', 'GHE'], ['$TBO', 'BOL'],
  ['$TTR', 'GHE'], ['$TTR', 'TRV'], ['$TTR', 'PRO'], ['$ASB', 'TRV'], ['$ASB', 'ASO'], ['$DOL', 'FRA'], ['$DOL', 'SRO'],
  ['$DOL', 'DOL'], ['$BRE', 'SMB'], ['$BRE', 'BRE'], ['$BRE', 'PAD'], ['$GRD', 'GHE'], ['$GRD', 'GRD'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['VER', 'PRO'], ['VER', 'ASO'], ['VER', 'TRV'], ['VER', 'DOL'], ['VER', 'BOL'], ['VER', 'GRD'], ['VER', 'BRE'], ['GAR', 'PRO'],
  ['GAR', 'ASO'], ['GAR', 'TRV'], ['GAR', 'DOL'], ['GAR', 'BOL'], ['GAR', 'GRD'], ['GAR', 'BRE'], ['DOL', 'PAD'], ['DOL', 'VIC'],
  ['DOL', 'BRE'], ['DOL', 'BOL'], ['DOL', 'GRD'], ['BOL', 'PRO'], ['BOL', 'ASO'], ['BOL', 'TRV'], ['BOL', 'GRD'], ['GRD', 'PAD'],
  ['GRD', 'VIC'], ['GRD', 'BRE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
