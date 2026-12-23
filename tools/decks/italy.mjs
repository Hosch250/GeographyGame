// Italy destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Rome (FCO), Florence (FLR), Venice (VCE) and Milan (MXP) are the hubs; the Frecciarossa joins them, and ferries cross to Sicily and Sardinia.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ItalyDeck',
  title: 'Italy',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  rome: [
    ['FCO', 'Rome Fiumicino Airport', 0.5, 1],
    ['COL', 'Colosseum and the Forum', 0.5, 1],
    ['VAT', 'Vatican Museums and the Sistine Chapel', 0.5, 1],
    ['STP', 'St Peter\'s Basilica', 0.5, 1],
    ['PAN', 'Pantheon and Piazza Navona', 0.5, 2],
    ['TRE', 'Trevi Fountain', 0.5, 1],
    ['TRA', 'Trastevere dinner', 0.5, 1, 'pm'],
    ['TIV', 'Tivoli', 1, 1],
  ],
  florenceAndTuscany: [
    ['FLR', 'Florence Airport', 0.5, 2],
    ['DUO', 'Florence\'s Duomo', 0.5, 2],
    ['UFF', 'Uffizi Gallery', 0.5, 1],
    ['DAV', 'Michelangelo\'s David', 0.5, 2],
    ['PVE', 'Ponte Vecchio', 0.5, 2],
    ['PIS', 'Pisa', 1, 2],
    ['SIE', 'Siena', 1, 1],
    ['SGI', 'San Gimignano', 1, 1],
    ['CHI', 'Chianti', 1, 2],
    ['VDO', 'Val d\'Orcia', 1, 1],
    ['LUC', 'Lucca', 1, 2],
  ],
  veniceAndTheNortheast: [
    ['VCE', 'Venice Marco Polo Airport', 0.5, 1],
    ['SMB', 'St Mark\'s Square', 0.5, 1],
    ['GON', 'Gondola ride', 0.5, 2],
    ['MUR', 'Murano and Burano', 1, 2],
    ['VRN', 'Verona', 1, 1],
    ['PAD', 'Padua', 1, 2],
    ['DOL', 'The Dolomites', 1, 2],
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
    ['CIN', 'Cinque Terre', 1, 2],
    ['POR', 'Portofino', 1, 1],
    ['GEN', 'Genoa', 1, 2],
    ['TUR', 'Turin', 1, 1],
    ['LAN', 'Langhe truffles and Barolo', 1, 2],
  ],
  central: [
    ['BOL', 'Bologna food tour', 1, 1],
    ['MOD', 'Modena balsamic and Parmigiano', 1, 2],
    ['RAV', 'Ravenna mosaics', 1, 1],
    ['ASS', 'Assisi', 1, 2],
    ['ORV', 'Orvieto', 1, 2],
    ['CIV', 'Civita di Bagnoregio', 1, 2],
  ],
  south: [
    ['NAP', 'Naples pizza', 0.5, 1],
    ['POM', 'Pompeii', 1, 2],
    ['VES', 'Mount Vesuvius', 0.5, 1],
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
    ['ETN', 'Mount Etna', 1, 2],
    ['AGR', 'Valley of the Temples', 1, 2],
    ['SYR', 'Syracuse and Ortigia', 1, 1],
    ['SAR', 'Sardinia\'s Costa Smeralda', 1, 1],
  ],
  transport: [
    ['$FRE', 'Frecciarossa', 0.5, 2],
    ['$REG', 'Regional train', 0.5, 2],
    ['$FER', 'Ferry', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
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

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['FLR', 'PIS'], ['SIE', 'VDO'], ['FLR', 'SIE'], ['PIS', 'VDO'], ['CHI', 'LUC'], ['AMA', 'NAP'], ['COL', 'NAP'], ['FLR', 'UFF'],
  ['DUO', 'PVE'], ['DAV', 'PIS'], ['SGI', 'SIE'], ['CHI', 'VDO'], ['FLR', 'LUC'], ['VCE', 'VRN'], ['NAP', 'POM'], ['DUO', 'UFF'],
  ['DAV', 'PVE'], ['PIS', 'SIE'], ['SGI', 'VDO'], ['MDU', 'MXP'], ['AMA', 'CAP'], ['ALB', 'NAP'], ['COL', 'FCO'], ['DUO', 'LUC'],
  ['CHI', 'FLR'], ['MUR', 'VRN'], ['COM', 'MDU'], ['AMA', 'LEC'], ['UFF', 'VDO'], ['DAV', 'SIE'], ['PVE', 'SGI'], ['CHI', 'PIS'],
  ['DOL', 'VCE'], ['GAR', 'MDU'], ['NAP', 'VES'], ['POM', 'POS'], ['CAP', 'MAT'], ['ALB', 'LEC'], ['PMO', 'SAR'], ['$FRE', 'FCO'],
  ['DAV', 'LUC'], ['SMB', 'VRN'], ['FCO', 'VAT'], ['COL', 'STP'], ['PAN', 'TRE'], ['TIV', 'TRA'], ['FLR', 'PVE'], ['DUO', 'PIS'],
  ['SIE', 'UFF'], ['CHI', 'SGI'], ['LUC', 'VDO'], ['GON', 'VCE'], ['MUR', 'PAD'], ['DOL', 'VRN'], ['MXP', 'SCA'], ['LSC', 'MDU'],
  ['COM', 'GAR'], ['BER', 'MAG'], ['BOL', 'ORV'], ['CIV', 'SAR'], ['NAP', 'POS'], ['POM', 'VES'], ['AMA', 'MAT'], ['CAP', 'LEC'],
  ['SMB', 'TRI'], ['NAP', 'PMO'], ['ALB', 'POM'], ['$FRE', 'FLR'], ['$REG', 'PIS'], ['FCO', 'STP'], ['COL', 'VAT'], ['PAN', 'TRA'],
  ['TIV', 'TRE'], ['DUO', 'SIE'], ['DAV', 'UFF'], ['PVE', 'VDO'], ['LUC', 'SGI'], ['GON', 'MUR'], ['PAD', 'VCE'], ['DOL', 'TRI'],
  ['MDU', 'SCA'], ['LSC', 'MXP'], ['COM', 'MAG'], ['GAR', 'VRN'], ['CIN', 'TUR'], ['BOL', 'MOD'], ['ASS', 'ORV'], ['AMA', 'VES'],
  ['CAP', 'POS'], ['ALB', 'MAT'], ['$FER', 'PMO'], ['$CAR', 'CHI'], ['$FLT', 'SAR'], ['BER', 'MXP'], ['BOL', 'CIV'], ['LEC', 'NAP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
