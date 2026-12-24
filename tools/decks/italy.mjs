// Italy destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Rome (FCO), Florence (FLR), Venice (VCE) and Milan (MXP) are the hubs; the Frecciarossa joins them, and ferries cross to Sicily and Sardinia.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ItalyDeck',
  title: 'Italy',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.82, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  rome: [
    ['FCO', 'Rome Fiumicino Airport', 0.5, 1],
    ['COL', 'Colosseum and the Forum', 0.5, 1],
    ['VAT', 'Vatican Museums and the Sistine Chapel', 0.5, 1],
    ['STP', 'St Peter\'s Basilica', 0.5, 1],
    ['PAN', 'Pantheon and Piazza Navona', 0.5, 1],
    ['TRE', 'Trevi Fountain', 0.5, 1],
    ['TRA', 'Trastevere dinner', 0.5, 1, 'pm'],
    ['TIV', 'Tivoli', 1, 1],
  ],
  florenceAndTuscany: [
    ['FLR', 'Florence Airport', 0.5, 2],
    ['DUO', 'Florence\'s Duomo', 0.5, 2],
    ['UFF', 'Uffizi Gallery', 0.5, 2],
    ['DAV', 'Michelangelo\'s David', 0.5, 2],
    ['PVE', 'Ponte Vecchio', 0.5, 2],
    ['PIS', 'Pisa', 1, 2],
    ['SIE', 'Siena', 1, 1],
    ['SGI', 'San Gimignano', 1, 1],
    ['CHI', 'Chianti', 1, 1],
    ['VDO', 'Val d\'Orcia', 1, 2],
    ['LUC', 'Lucca', 1, 1],
  ],
  veniceAndTheNortheast: [
    ['VCE', 'Venice Marco Polo Airport', 0.5, 1],
    ['SMB', 'St Mark\'s Square', 0.5, 1],
    ['GON', 'Gondola ride', 0.5, 1],
    ['MUR', 'Murano and Burano', 1, 1],
    ['VRN', 'Verona', 1, 1],
    ['PAD', 'Padua', 1, 1],
    ['DOL', 'The Dolomites', 1, 1],
    ['TRI', 'Trieste', 1, 1],
  ],
  lombardyAndTheLakes: [
    ['MXP', 'Milan Malpensa Airport', 0.5, 1],
    ['MDU', 'Milan\'s Duomo', 0.5, 2],
    ['LSC', 'The Last Supper', 0.5, 1],
    ['SCA', 'La Scala opera', 0.5, 1, 'pm'],
    ['COM', 'Lake Como', 1, 1],
    ['GAR', 'Lake Garda', 1, 1],
    ['MAG', 'Lake Maggiore\'s Borromean Islands', 1, 1],
    ['BER', 'Bergamo', 1, 1],
  ],
  northwest: [
    ['CIN', 'Cinque Terre', 1, 1],
    ['POR', 'Portofino', 1, 1],
    ['GEN', 'Genoa', 1, 1],
    ['TUR', 'Turin', 1, 1],
    ['LAN', 'Langhe truffles and Barolo', 1, 1],
  ],
  central: [
    ['BOL', 'Bologna food tour', 1, 1],
    ['MOD', 'Modena balsamic and Parmigiano', 1, 1],
    ['RAV', 'Ravenna mosaics', 1, 1],
    ['ASS', 'Assisi', 1, 1],
    ['ORV', 'Orvieto', 1, 1],
    ['CIV', 'Civita di Bagnoregio', 1, 1],
  ],
  south: [
    ['NAP', 'Naples pizza', 0.5, 2],
    ['POM', 'Pompeii', 1, 1],
    ['VES', 'Mount Vesuvius', 0.5, 1],
    ['AMA', 'Amalfi Coast', 1, 1],
    ['POS', 'Positano', 1, 1],
    ['CAP', 'Capri and the Blue Grotto', 1, 1],
    ['MAT', 'Matera', 1, 1],
    ['ALB', 'Alberobello trulli', 1, 1],
    ['LEC', 'Lecce', 1, 1],
  ],
  sicilyAndSardinia: [
    ['PMO', 'Palermo', 1, 1],
    ['TAO', 'Taormina', 1, 1],
    ['ETN', 'Mount Etna', 1, 1],
    ['AGR', 'Valley of the Temples', 1, 1],
    ['SYR', 'Syracuse and Ortigia', 1, 1],
    ['SAR', 'Sardinia\'s Costa Smeralda', 1, 1],
  ],
  transport: [
    ['$FER', 'Ferry', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 1],
    ['$FMN', 'Frecciarossa Milan–Bologna–Florence–Rome–Naples', 0.5, 2],
    ['$FMV', 'Frecciarossa Milan–Verona–Venice', 0.5, 1],
    ['$FTM', 'Frecciarossa Turin–Milan', 0.5, 1],
    ['$RFP', 'Regionale Florence–Pisa–La Spezia', 0.5, 1],
    ['$RRO', 'Regionale Rome–Orvieto', 0.5, 1],
    ['$FRP', 'Flight Rome–Palermo', 0.5, 2],
    ['$FMB', 'Flight Milan–Brindisi', 0.5, 1],
  ],
};

export const links = [
  // Rome
  ['FCO', 'COL'], ['COL', 'PAN'], ['PAN', 'TRE'], ['TRE', 'STP'], ['STP', 'VAT'], ['TRA', 'PAN'], ['TIV', 'FCO'],
  // Florence and Tuscany
  ['FLR', 'DUO'], ['DUO', 'UFF'], ['UFF', 'PVE'], ['DAV', 'DUO'], ['PIS', 'FLR'], ['PIS', 'LUC'], ['LUC', 'FLR'],
  ['SIE', 'SGI'], ['SIE', 'CHI'], ['CHI', 'FLR'], ['SIE', 'VDO'], ['ORV', 'VDO'],
  // Venice and the northeast
  ['VCE', 'SMB'], ['SMB', 'GON'], ['SMB', 'MUR'], ['VRN', 'PAD'], ['PAD', 'VCE'], ['DOL', 'VRN'], ['TRI', 'VCE'],
  ['GAR', 'VRN'],
  // Lombardy and the lakes
  ['MXP', 'MDU'], ['MDU', 'LSC'], ['MDU', 'SCA'], ['COM', 'MDU'], ['GAR', 'BER'], ['BER', 'MDU'], ['MAG', 'MXP'],
  // the northwest
  ['CIN', 'POR'], ['POR', 'GEN'], ['GEN', 'MDU'], ['TUR', 'LAN'], ['TUR', 'MDU'], ['CIN', 'PIS'],
  // the centre
  ['BOL', 'MOD'], ['BOL', 'RAV'], ['BOL', 'FLR'], ['MOD', 'VRN'], ['ASS', 'ORV'], ['ORV', 'CIV'], ['CIV', 'COL'],
  ['ASS', 'SIE'],
  // the south and the islands
  ['NAP', 'POM'], ['POM', 'VES'], ['POM', 'AMA'], ['AMA', 'POS'], ['POS', 'CAP'], ['NAP', 'CAP'], ['NAP', 'COL'],
  ['MAT', 'ALB'], ['ALB', 'LEC'], ['MAT', 'NAP'], ['PMO', 'AGR'], ['AGR', 'SYR'], ['SYR', 'TAO'], ['TAO', 'ETN'],
  ['NAP', 'PMO'], ['SAR', 'CIV'],
  // transport
  
  ['$FER', 'NAP'], ['$FER', 'CAP'], ['$FER', 'PMO'],
  ['$FER', 'SAR'], ['$FER', 'MUR'], ['$FER', 'AMA'], ['$CAR', 'VDO'], ['$CAR', 'CHI'], ['$CAR', 'DOL'],
  ['$CAR', 'LAN'], ['$CAR', 'ALB'], ['$CAR', 'AMA'], 
  // retune: transport lines and new links
  ['$FMN', 'MXP'], ['$FMN', 'MDU'], ['$FMN', 'LSC'], ['$FMN', 'SCA'], ['$FMN', 'BOL'], ['$FMN', 'FLR'], ['$FMN', 'DUO'],
  ['$FMN', 'UFF'], ['$FMN', 'DAV'], ['$FMN', 'PVE'], ['$FMN', 'rome'], ['$FMN', 'NAP'], ['$FMV', 'MXP'], ['$FMV', 'MDU'],
  ['$FMV', 'LSC'], ['$FMV', 'SCA'], ['$FMV', 'VRN'], ['$FMV', 'PAD'], ['$FMV', 'VCE'], ['$FMV', 'SMB'], ['$FMV', 'GON'],
  ['$FTM', 'TUR'], ['$FTM', 'MXP'], ['$FTM', 'MDU'], ['$FTM', 'LSC'], ['$FTM', 'SCA'], ['$RFP', 'FLR'], ['$RFP', 'DUO'],
  ['$RFP', 'UFF'], ['$RFP', 'DAV'], ['$RFP', 'PVE'], ['$RFP', 'PIS'], ['$RFP', 'LUC'], ['$RFP', 'CIN'], ['$RRO', 'rome'],
  ['$RRO', 'ORV'], ['$FRP', 'FCO'], ['$FRP', 'PMO'], ['$FMB', 'MXP'], ['$FMB', 'LEC'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
