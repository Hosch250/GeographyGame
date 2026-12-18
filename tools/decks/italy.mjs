// Italy destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Rome (FCO), Florence (FLR), Venice (VCE) and Milan (MXP) are the hubs; the Frecciarossa joins them, and ferries cross to Sicily and Sardinia.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ItalyDeck',
  title: 'Italy',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  rome: [
    ['FCO', 'Rome Fiumicino Airport', 0.5, 2],
    ['COL', 'Colosseum and the Forum', 0.5, 2],
    ['VAT', 'Vatican Museums and the Sistine Chapel', 0.5, 2],
    ['STP', 'St Peter\'s Basilica', 0.5, 2],
    ['PAN', 'Pantheon and Piazza Navona', 0.5, 2],
    ['TRE', 'Trevi Fountain', 0.5, 2],
    ['TRA', 'Trastevere dinner', 0.5, 1, 'pm'],
    ['TIV', 'Tivoli', 1, 2],
  ],
  florenceAndTuscany: [
    ['FLR', 'Florence Airport', 0.5, 2],
    ['DUO', 'Florence\'s Duomo', 0.5, 2],
    ['UFF', 'Uffizi Gallery', 0.5, 2],
    ['DAV', 'Michelangelo\'s David', 0.5, 2],
    ['PVE', 'Ponte Vecchio', 0.5, 2],
    ['PIS', 'Pisa', 1, 2],
    ['SIE', 'Siena', 1, 2],
    ['SGI', 'San Gimignano', 1, 2],
    ['CHI', 'Chianti', 1, 2],
    ['VDO', 'Val d\'Orcia', 1, 2],
    ['LUC', 'Lucca', 1, 2],
  ],
  veniceAndTheNortheast: [
    ['VCE', 'Venice Marco Polo Airport', 0.5, 2],
    ['SMB', 'St Mark\'s Square', 0.5, 2],
    ['GON', 'Gondola ride', 0.5, 2],
    ['MUR', 'Murano and Burano', 1, 2],
    ['VRN', 'Verona', 1, 2],
    ['PAD', 'Padua', 1, 2],
    ['DOL', 'The Dolomites', 1, 2],
    ['TRI', 'Trieste', 1, 2],
  ],
  lombardyAndTheLakes: [
    ['MXP', 'Milan Malpensa Airport', 0.5, 2],
    ['MDU', 'Milan\'s Duomo', 0.5, 2],
    ['LSC', 'The Last Supper', 0.5, 2],
    ['SCA', 'La Scala opera', 0.5, 1, 'pm'],
    ['COM', 'Lake Como', 1, 2],
    ['GAR', 'Lake Garda', 1, 2],
    ['MAG', 'Lake Maggiore\'s Borromean Islands', 1, 2],
    ['BER', 'Bergamo', 1, 2],
  ],
  northwest: [
    ['CIN', 'Cinque Terre', 1, 1],
    ['POR', 'Portofino', 1, 1],
    ['GEN', 'Genoa', 1, 1],
    ['TUR', 'Turin', 1, 1],
    ['LAN', 'Langhe truffles and Barolo', 1, 1],
  ],
  central: [
    ['BOL', 'Bologna food tour', 1, 2],
    ['MOD', 'Modena balsamic and Parmigiano', 1, 1],
    ['RAV', 'Ravenna mosaics', 1, 1],
    ['ASS', 'Assisi', 1, 1],
    ['ORV', 'Orvieto', 1, 2],
    ['CIV', 'Civita di Bagnoregio', 1, 2],
  ],
  south: [
    ['NAP', 'Naples pizza', 0.5, 2],
    ['POM', 'Pompeii', 1, 2],
    ['VES', 'Mount Vesuvius', 0.5, 2],
    ['AMA', 'Amalfi Coast', 1, 2],
    ['POS', 'Positano', 1, 2],
    ['CAP', 'Capri and the Blue Grotto', 1, 2],
    ['MAT', 'Matera', 1, 2],
    ['ALB', 'Alberobello trulli', 1, 2],
    ['LEC', 'Lecce', 1, 2],
  ],
  sicilyAndSardinia: [
    ['PMO', 'Palermo', 1, 2],
    ['TAO', 'Taormina', 1, 1],
    ['ETN', 'Mount Etna', 1, 1],
    ['AGR', 'Valley of the Temples', 1, 1],
    ['SYR', 'Syracuse and Ortigia', 1, 1],
    ['SAR', 'Sardinia\'s Costa Smeralda', 1, 2],
  ],
  transport: [
    ['$FRE', 'Frecciarossa', 0.5, 2],
    ['$REG', 'Regional train', 0.5, 2],
    ['$FER', 'Ferry', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 1],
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
  ['$FRE', 'FCO'], ['$FRE', 'FLR'], ['$FRE', 'VCE'], ['$FRE', 'MDU'], ['$FRE', 'NAP'], ['$FRE', 'BOL'],
  ['$FRE', 'TUR'], ['$FRE', 'VRN'], ['$REG', 'PIS'], ['$REG', 'LUC'], ['$REG', 'SIE'], ['$REG', 'CIN'],
  ['$REG', 'COM'], ['$REG', 'ORV'], ['$REG', 'POM'], ['$FER', 'NAP'], ['$FER', 'CAP'], ['$FER', 'PMO'],
  ['$FER', 'SAR'], ['$FER', 'MUR'], ['$FER', 'AMA'], ['$CAR', 'VDO'], ['$CAR', 'CHI'], ['$CAR', 'DOL'],
  ['$CAR', 'LAN'], ['$CAR', 'ALB'], ['$CAR', 'AMA'], ['$FLT', 'FCO'], ['$FLT', 'MXP'], ['$FLT', 'VCE'],
  ['$FLT', 'PMO'], ['$FLT', 'SAR'], ['$FLT', 'LEC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
