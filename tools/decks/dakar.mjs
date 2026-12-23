// Dakar destination deck (Grand Tour plan). City deck under Senegal. Not balanced yet.
// Day trips leave from the Gare des Baux Maraîchers sept-place station, the TER from Dakar station, or Blaise Diagne Airport (DSS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DakarDeck',
  title: 'Dakar',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.7 (mean 0.51, 1.9% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  plateau: [
    ['IND', 'Place de l\'Indépendance', 0.5, 4],
    ['PRE', 'Presidential Palace', 0.5, 4],
    ['CAT', 'Dakar Cathedral', 0.5, 4],
    ['KER', 'Kermel Market', 0.5, 4, 'am'],
    ['SAN', 'Sandaga Market', 0.5, 4],
    ['IFA', 'Théodore Monod Museum of African Art', 0.5, 4],
    ['MCN', 'Museum of Black Civilisations', 0.5, 4],
    ['RAI', 'Old Dakar railway station', 0.5, 4],
    ['THI', 'Thiéboudienne lunch', 0.5, 4],
    ['YAS', 'Yassa chicken', 0.5, 4, 'pm'],
  ],
  corniche: [
    ['REN', 'African Renaissance Monument', 0.5, 4, 'pm'],
    ['MAM', 'Mamelles Lighthouse', 0.5, 4],
    ['CRN', 'Corniche run', 0.5, 4, 'am'],
    ['GMO', 'Grand Mosque of Dakar', 0.5, 4],
    ['DIV', 'Mosque of the Divinity', 0.5, 4],
    ['SOU', 'Soumbédioune fish market', 0.5, 4, 'pm'],
    ['VCA', 'Soumbédioune crafts village', 0.5, 4],
    ['ALM', 'Pointe des Almadies', 0.5, 4],
    ['NGO', 'N\'Gor beach', 0.5, 4],
    ['NGI', 'N\'Gor Island', 0.5, 4],
    ['YOF', 'Yoff fishing beach', 0.5, 4, 'pm'],
    ['SUR', 'Surf at Ouakam', 0.5, 4],
  ],
  musicAndNights: [
    ['MBA', 'Mbalax club night', 0.5, 3, 'pm'],
    ['JAZ', 'Jazz club', 0.5, 4, 'pm'],
    ['WRE', 'Laamb wrestling match', 0.5, 3, 'pm'],
    ['ART', 'Village des Arts', 0.5, 4],
    ['BIE', 'Dak\'Art Biennale', 0.5, 4],
  ],
  goree: [
    ['GOR', 'Gorée Island', 0.5, 4],
    ['HOS', 'House of Slaves', 0.5, 4],
    ['CAS', 'Gorée castle hill', 0.5, 4],
    ['GAR', 'Gorée artists', 0.5, 4],
  ],
  dayTrips: [
    ['ROS', 'Lac Rose', 1, 4],
    ['BAN', 'Bandia Reserve', 1, 4],
    ['TOU', 'Toubab Dialaw', 1, 4],
    ['POP', 'Popenguine', 1, 4],
    ['SAL', 'Saly', 1, 4],
    ['JOA', 'Joal-Fadiouth shell island', 1, 4],
    ['SAM', 'Sine-Saloum Delta', 1, 4],
    ['MAN', 'Saloum mangrove pirogue', 1, 4],
    ['KAO', 'Kaolack', 1, 3],
    ['TOB', 'Touba Grand Mosque', 1, 4],
    ['STL', 'Saint-Louis', 1, 4],
    ['DJO', 'Djoudj bird sanctuary', 1, 4],
    ['LOM', 'Lompoul desert', 1, 4],
    ['CAP', 'Cap Skirring', 1, 4],
    ['ZIG', 'Ziguinchor and the Casamance', 1, 4],
    ['NIO', 'Niokolo-Koba', 1, 4],
    ['DSS', 'Blaise Diagne Airport', 0.5, 4],
  ],
  transport: [
    ['$FER', 'Gorée ferry', 0.5, 4],
    ['$TER', 'TER train', 0.5, 4],
    ['$CAR', 'Car rapide', 0.5, 4],
    ['$SET', 'Sept-place taxi', 0.5, 4],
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
