// Dakar destination deck (Grand Tour plan). City deck under Senegal. Not balanced yet.
// Day trips leave from the Gare des Baux Maraîchers sept-place station, the TER from Dakar station, or Blaise Diagne Airport (DSS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DakarDeck',
  title: 'Dakar',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  plateau: [
    ['IND', 'Place de l\'Indépendance', 0.5, 2],
    ['PRE', 'Presidential Palace', 0.5, 2],
    ['CAT', 'Dakar Cathedral', 0.5, 2],
    ['KER', 'Kermel Market', 0.5, 2, 'am'],
    ['SAN', 'Sandaga Market', 0.5, 2],
    ['IFA', 'Théodore Monod Museum of African Art', 0.5, 2],
    ['MCN', 'Museum of Black Civilisations', 0.5, 2],
    ['RAI', 'Old Dakar railway station', 0.5, 2],
    ['THI', 'Thiéboudienne lunch', 0.5, 2],
    ['YAS', 'Yassa chicken', 0.5, 2, 'pm'],
  ],
  corniche: [
    ['REN', 'African Renaissance Monument', 0.5, 2, 'pm'],
    ['MAM', 'Mamelles Lighthouse', 0.5, 2],
    ['CRN', 'Corniche run', 0.5, 2, 'am'],
    ['GMO', 'Grand Mosque of Dakar', 0.5, 2],
    ['DIV', 'Mosque of the Divinity', 0.5, 2],
    ['SOU', 'Soumbédioune fish market', 0.5, 2, 'pm'],
    ['VCA', 'Soumbédioune crafts village', 0.5, 2],
    ['ALM', 'Pointe des Almadies', 0.5, 2],
    ['NGO', 'N\'Gor beach', 0.5, 2],
    ['NGI', 'N\'Gor Island', 0.5, 2],
    ['YOF', 'Yoff fishing beach', 0.5, 2, 'pm'],
    ['SUR', 'Surf at Ouakam', 0.5, 2],
  ],
  musicAndNights: [
    ['MBA', 'Mbalax club night', 0.5, 2, 'pm'],
    ['JAZ', 'Jazz club', 0.5, 2, 'pm'],
    ['WRE', 'Laamb wrestling match', 0.5, 2, 'pm'],
    ['ART', 'Village des Arts', 0.5, 2],
    ['BIE', 'Dak\'Art Biennale', 0.5, 2],
  ],
  goree: [
    ['GOR', 'Gorée Island', 0.5, 2],
    ['HOS', 'House of Slaves', 0.5, 2],
    ['CAS', 'Gorée castle hill', 0.5, 2],
    ['GAR', 'Gorée artists', 0.5, 2],
  ],
  dayTrips: [
    ['ROS', 'Lac Rose', 1, 2],
    ['BAN', 'Bandia Reserve', 1, 2],
    ['TOU', 'Toubab Dialaw', 1, 2],
    ['POP', 'Popenguine', 1, 2],
    ['SAL', 'Saly', 1, 2],
    ['JOA', 'Joal-Fadiouth shell island', 1, 2],
    ['SAM', 'Sine-Saloum Delta', 1, 2],
    ['MAN', 'Saloum mangrove pirogue', 1, 2],
    ['KAO', 'Kaolack', 1, 2],
    ['TOB', 'Touba Grand Mosque', 1, 2],
    ['STL', 'Saint-Louis', 1, 2],
    ['DJO', 'Djoudj bird sanctuary', 1, 2],
    ['LOM', 'Lompoul desert', 1, 2],
    ['CAP', 'Cap Skirring', 1, 2],
    ['ZIG', 'Ziguinchor and the Casamance', 1, 2],
    ['NIO', 'Niokolo-Koba', 1, 2],
    ['DSS', 'Blaise Diagne Airport', 0.5, 2],
  ],
  transport: [
    ['$FER', 'Gorée ferry', 0.5, 2],
    ['$TER', 'TER train', 0.5, 2],
    ['$CAR', 'Car rapide', 0.5, 2],
    ['$SET', 'Sept-place taxi', 0.5, 2],
  ],
};

export const links = [
  // the Plateau
  ['IND', 'PRE'], ['PRE', 'CAT'], ['IND', 'KER'], ['KER', 'SAN'], ['SAN', 'THI'], ['IFA', 'IND'], ['RAI', 'KER'],
  ['YAS', 'KER'], ['MCN', 'RAI'],
  // the Corniche
  ['REN', 'MAM'], ['MAM', 'ALM'], ['ALM', 'NGO'], ['NGO', 'NGI'], ['NGO', 'YOF'], ['YOF', 'SUR'], ['SUR', 'REN'],
  ['CRN', 'SOU'], ['SOU', 'VCA'], ['SOU', 'GMO'], ['DIV', 'MAM'], ['IFA', 'SOU'], ['CRN', 'IND'],
  // music, nights and Gorée
  ['GOR', 'KER'], ['MBA', 'ALM'], ['JAZ', 'IND'], ['WRE', 'YOF'], ['ART', 'YOF'], ['BIE', 'IND'], ['GOR', 'HOS'],
  ['HOS', 'CAS'], ['CAS', 'GAR'],
  // day trips
  ['DSS', 'RAI'], ['DSS', 'TOU'], ['DSS', 'dayTrips'], ['ROS', 'YOF'], ['BAN', 'POP'], ['TOU', 'POP'], ['POP', 'SAL'],
  ['SAL', 'JOA'], ['JOA', 'SAM'], ['SAM', 'MAN'], ['SAM', 'KAO'], ['KAO', 'TOB'], ['STL', 'DJO'], ['STL', 'LOM'],
  ['CAP', 'ZIG'], ['NIO', 'KAO'],
  // transport
  ['$FER', 'KER'], ['$FER', 'GOR'], ['$TER', 'RAI'], ['$TER', 'DSS'], ['$CAR', 'SAN'], ['$CAR', 'SOU'],
  ['$CAR', 'YOF'], ['$CAR', 'REN'], ['$CAR', 'KER'], ['$SET', 'SAN'], ['$SET', 'STL'], ['$SET', 'TOB'],
  ['$SET', 'KAO'], ['$SET', 'ZIG'], ['$SET', 'SAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
