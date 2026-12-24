// Dakar destination deck (Grand Tour plan). City deck under Senegal. Not balanced yet.
// Day trips leave from the Gare des Baux Maraîchers sept-place station, the TER from Dakar station, or Blaise Diagne Airport (DSS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DakarDeck',
  title: 'Dakar',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.99, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['TIL', 'Marché Tilène', 0.5, 2],
    ['HDV', 'Dakar City Hall', 0.5, 2],
    ['IFR', 'Institut Français garden café', 0.5, 2],
    ['MED', 'Médina quarter', 0.5, 2],
    ['HLM', 'Marché HLM fabrics', 0.5, 2],
    ['CKC', 'Cooking class', 0.5, 2],
    ['CHT', 'Chambre de Commerce square', 0.5, 2],
    ['MAF', 'Mafé lunch', 0.5, 2],
    ['CAF', 'Café Touba', 0.5, 2],
    ['PAS', 'Pastéef rooftop bar', 0.5, 2],
  ],
  corniche: [
    ['REN', 'African Renaissance Monument', 0.5, 2, 'pm'],
    ['MAM', 'Mamelles Lighthouse', 0.5, 2],
    ['CRN', 'Corniche run', 0.5, 1, 'am'],
    ['GMO', 'Grand Mosque of Dakar', 0.5, 2],
    ['DIV', 'Mosque of the Divinity', 0.5, 2],
    ['SOU', 'Soumbédioune fish market', 0.5, 1, 'pm'],
    ['VCA', 'Soumbédioune crafts village', 0.5, 2],
    ['ALM', 'Pointe des Almadies', 0.5, 2],
    ['NGO', 'N\'Gor beach', 0.5, 2],
    ['NGI', 'N\'Gor Island', 0.5, 2],
    ['YOF', 'Yoff fishing beach', 0.5, 1, 'pm'],
    ['SUR', 'Surf at Ouakam', 0.5, 2],
    ['MAG', 'Magic Land', 0.5, 2],
    ['ANB', 'Anse Bernard beach', 0.5, 2],
    ['VIR', 'Plage du Virage', 0.5, 2],
    ['LAY', 'Layène mausoleum, Yoff', 0.5, 2],
    ['PHA', 'Phare des Mamelles walk', 0.5, 2],
    ['OCE', 'Ocean swimming at Fann', 0.5, 2],
    ['CRA', 'Crafts at Ngor', 0.5, 2],
  ],
  musicAndNights: [
    ['MBA', 'Mbalax club night', 0.5, 1, 'pm'],
    ['JAZ', 'Jazz club', 0.5, 1, 'pm'],
    ['WRE', 'Laamb wrestling match', 0.5, 1, 'pm'],
    ['ART', 'Village des Arts', 0.5, 2],
    ['BIE', 'Dak\'Art Biennale', 0.5, 2],
    ['SAB', 'Sabar drumming class', 0.5, 2],
    ['SOR', 'Théâtre Daniel Sorano', 0.5, 2],
    ['MNG', 'Galerie Le Manège', 0.5, 2],
    ['CEN', 'Youssou N\'Dour\'s Thiossane club', 0.5, 2],
    ['KOR', 'Kora concert', 0.5, 2],
  ],
  goree: [
    ['GOR', 'Gorée Island', 0.5, 2],
    ['HOS', 'House of Slaves', 0.5, 1],
    ['CAS', 'Gorée castle hill', 0.5, 1],
    ['GAR', 'Gorée artists', 0.5, 1],
    ['FEM', 'Women\'s Museum', 0.5, 1],
    ['GBE', 'Gorée beach', 0.5, 1],
    ['GHM', 'Gorée Historical Museum', 0.5, 1],
    ['CAN', 'Gorée cannons', 0.5, 1],
  ],
  dayTrips: [
    ['ROS', 'Lac Rose', 0.5, 1],
    ['BAN', 'Bandia Reserve', 0.5, 1],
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
    ['ZIG', 'Ziguinchor and the Casamance', 1, 1],
    ['NIO', 'Niokolo-Koba', 1, 1],
    ['DSS', 'Blaise Diagne Airport', 0.5, 1],
  ],
  saintLouis: [
    ['FDB', 'Faidherbe Bridge, Saint-Louis', 0.5, 1],
  ],
  saloum: [
    ['JFM', 'Joal fish market', 0.5, 1],
    ['NDA', 'Ndangane pirogue jetty', 0.5, 1],
    ['KCM', 'Kaolack central market', 0.5, 1],
  ],
  touba: [
    ['TBM', 'Touba Ocass market', 0.5, 1],
  ],
  casamance: [
    ['ZGM', 'Ziguinchor port', 0.5, 1],
  ],
  transport: [
    ['$FER', 'Gorée ferry', 0.5, 1],
    ['$FCS', 'Flight to Cap Skirring', 0.5, 1],
    ['$TER', 'TER train', 0.5, 1],
    ['$ROS', 'Taxi to Lac Rose', 0.5, 1],
    ['$ZIF', 'Ferry to Ziguinchor', 0.5, 1],
    ['$CAR', 'Taxi between the Plateau and the Corniche', 0.5, 2],
    ['$NIT', 'Taxi to the music venues', 0.5, 2],
    ['$PCO', 'Bus down the Petite Côte', 0.5, 2],
    ['$SLM', 'Sept-place to the Saloum', 0.5, 1],
    ['$TOB', 'Bus to Touba', 0.5, 1],
    ['$NIO', 'Bus to Niokolo-Koba', 0.5, 1],
    ['$STL', 'Bus north to Saint-Louis', 0.5, 1],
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
  ['$FER', 'KER'], ['$FER', 'GOR'], 
  // retune: transport lines and new links
  ['$FCS', 'DSS'], ['$FCS', 'CAP'], ['$FCS', 'ZIG'],
  // retune: transport lines and new links
  ['TOU', 'POP'], ['POP', 'SAL'], ['STL', 'DJO'], ['ZIG', 'CAP'], 
  // retune: transport lines and new links
  ['$TER', 'RAI'], ['$TER', 'SAN'], ['$TER', 'DSS'], ['$ROS', 'YOF'], ['$ROS', 'NGO'], ['$ROS', 'ROS'], 
  ['$ZIF', 'KER'],
  ['$ZIF', 'IND'], ['$ZIF', 'ZIG'],
  // retune: transport lines and new links
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$CAR', 'plateau'], ['$CAR', 'SOU'], ['$CAR', 'VCA'], ['$CAR', 'ANB'], ['$CAR', 'CRN'], ['$CAR', 'GMO'], ['$CAR', 'REN'],
  ['$CAR', 'MAM'], ['$NIT', 'MED'], ['$NIT', 'musicAndNights'],
  // retune: transport lines and new links
  ['$PCO', 'SAN'], ['$PCO', 'CAF'], ['$PCO', 'BAN'], ['$PCO', 'TOU'], ['$PCO', 'POP'], ['$PCO', 'SAL'], ['$PCO', 'JOA'],
  ['$SLM', 'MED'], ['$SLM', 'TIL'], ['$SLM', 'KAO'], ['$SLM', 'SAM'], ['$SLM', 'MAN'], ['$TOB', 'HLM'], ['$TOB', 'CAT'],
  ['$TOB', 'TOB'], ['$NIO', 'TIL'], ['$NIO', 'HLM'], ['$NIO', 'NIO'], ['$STL', 'RAI'], ['$STL', 'MED'], ['$STL', 'LOM'],
  ['$STL', 'STL'], ['$STL', 'DJO'],
  // retune: transport lines and new links
  ['FDB', 'STL'], ['FDB', 'DJO'], ['$STL', 'FDB'], ['JFM', 'JOA'], ['NDA', 'SAM'], ['NDA', 'MAN'], ['KCM', 'KAO'],
  ['$PCO', 'JFM'], ['$SLM', 'NDA'], ['$SLM', 'KCM'], ['TBM', 'TOB'], ['$TOB', 'TBM'], ['ZGM', 'CAP'], ['$FCS', 'ZGM'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['STL', 'CAP'], ['STL', 'ZIG'], ['STL', 'NIO'], ['STL', 'SAM'], ['STL', 'MAN'], ['STL', 'JOA'], ['STL', 'KAO'], ['DJO', 'CAP'],
  ['DJO', 'ZIG'], ['DJO', 'NIO'], ['DJO', 'SAM'], ['DJO', 'MAN'], ['DJO', 'JOA'], ['DJO', 'KAO'], ['LOM', 'CAP'], ['LOM', 'ZIG'],
  ['LOM', 'NIO'], ['LOM', 'SAM'], ['LOM', 'MAN'], ['LOM', 'JOA'], ['LOM', 'KAO'], ['TOB', 'CAP'], ['TOB', 'ZIG'], ['TOB', 'NIO'],
  ['TOB', 'SAM'], ['TOB', 'MAN'], ['TOB', 'JOA'], ['TOB', 'KAO'], ['ROS', 'CAP'], ['ROS', 'ZIG'], ['ROS', 'NIO'], ['BAN', 'CAP'],
  ['BAN', 'ZIG'], ['BAN', 'NIO'], ['TOU', 'CAP'], ['TOU', 'ZIG'], ['TOU', 'NIO'], ['POP', 'CAP'], ['POP', 'ZIG'], ['POP', 'NIO'],
  ['SAL', 'CAP'], ['SAL', 'ZIG'], ['SAL', 'NIO'], ['DSS', 'CAP'], ['DSS', 'ZIG'], ['DSS', 'NIO'], ['ALM', 'SOU'], ['ALM', 'VCA'],
  ['ALM', 'ANB'], ['ALM', 'MAG'], ['ALM', 'GMO'], ['ALM', 'CRN'], ['NGO', 'SOU'], ['NGO', 'VCA'], ['NGO', 'ANB'], ['NGO', 'MAG'],
  ['NGO', 'GMO'], ['NGO', 'CRN'], ['NGI', 'SOU'], ['NGI', 'VCA'], ['NGI', 'ANB'], ['NGI', 'MAG'], ['NGI', 'GMO'], ['NGI', 'CRN'],
  ['YOF', 'SOU'], ['YOF', 'VCA'], ['YOF', 'ANB'], ['YOF', 'MAG'], ['YOF', 'GMO'], ['YOF', 'CRN'], ['CRA', 'SOU'], ['CRA', 'VCA'],
  ['CRA', 'ANB'], ['CRA', 'MAG'], ['CRA', 'GMO'], ['CRA', 'CRN'], ['VIR', 'SOU'], ['VIR', 'VCA'], ['VIR', 'ANB'], ['VIR', 'MAG'],
  ['VIR', 'GMO'], ['VIR', 'CRN'], ['ALM', 'IND'], ['ALM', 'PRE'], ['ALM', 'CAT'], ['ALM', 'KER'], ['ALM', 'SAN'], ['ALM', 'IFA'],
  ['ALM', 'MCN'], ['ALM', 'RAI'], ['ALM', 'THI'], ['ALM', 'YAS'], ['ALM', 'TIL'], ['ALM', 'HDV'], ['ALM', 'IFR'], ['ALM', 'MED'],
  ['ALM', 'HLM'], ['ALM', 'CKC'], ['ALM', 'CHT'], ['ALM', 'MAF'], ['ALM', 'CAF'], ['ALM', 'PAS'], ['NGO', 'IND'], ['NGO', 'PRE'],
  ['NGO', 'CAT'], ['NGO', 'KER'], ['NGO', 'SAN'], ['NGO', 'IFA'], ['NGO', 'MCN'], ['NGO', 'RAI'], ['NGO', 'THI'], ['NGO', 'YAS'],
  ['NGO', 'TIL'], ['NGO', 'HDV'], ['NGO', 'IFR'], ['NGO', 'MED'], ['NGO', 'HLM'], ['NGO', 'CKC'], ['NGO', 'CHT'], ['NGO', 'MAF'],
  ['NGO', 'CAF'], ['NGO', 'PAS'], ['NGI', 'IND'], ['NGI', 'PRE'], ['NGI', 'CAT'], ['NGI', 'KER'], ['NGI', 'SAN'], ['NGI', 'IFA'],
  ['NGI', 'MCN'], ['NGI', 'RAI'], ['NGI', 'THI'], ['NGI', 'YAS'], ['NGI', 'TIL'], ['NGI', 'HDV'], ['NGI', 'IFR'], ['NGI', 'MED'],
  ['NGI', 'HLM'], ['NGI', 'CKC'], ['NGI', 'CHT'], ['NGI', 'MAF'], ['NGI', 'CAF'], ['NGI', 'PAS'], ['YOF', 'IND'], ['YOF', 'PRE'],
  ['YOF', 'CAT'], ['YOF', 'KER'], ['YOF', 'SAN'], ['YOF', 'IFA'], ['YOF', 'MCN'], ['YOF', 'RAI'], ['YOF', 'THI'], ['YOF', 'YAS'],
  ['YOF', 'TIL'], ['YOF', 'HDV'], ['YOF', 'IFR'], ['YOF', 'MED'], ['YOF', 'HLM'], ['YOF', 'CKC'], ['YOF', 'CHT'], ['YOF', 'MAF'],
  ['YOF', 'CAF'], ['YOF', 'PAS'], ['LAY', 'SOU'], ['LAY', 'VCA'], ['LAY', 'ANB'], ['LAY', 'CRN'], ['LAY', 'GMO'], ['LAY', 'IND'],
  ['LAY', 'PRE'], ['LAY', 'CAT'], ['LAY', 'KER'], ['LAY', 'SAN'], ['LAY', 'IFA'], ['LAY', 'MCN'], ['LAY', 'RAI'], ['LAY', 'THI'],
  ['LAY', 'YAS'], ['LAY', 'TIL'], ['LAY', 'HDV'], ['LAY', 'IFR'], ['LAY', 'MED'], ['LAY', 'HLM'], ['LAY', 'CKC'], ['LAY', 'CHT'],
  ['LAY', 'MAF'], ['LAY', 'CAF'], ['LAY', 'PAS'], ['CRA', 'IND'], ['CRA', 'PRE'], ['CRA', 'CAT'], ['CRA', 'KER'], ['CRA', 'SAN'],
  ['CRA', 'IFA'], ['CRA', 'MCN'], ['CRA', 'RAI'], ['CRA', 'THI'], ['CRA', 'YAS'], ['CRA', 'TIL'], ['CRA', 'HDV'], ['CRA', 'IFR'],
  ['CRA', 'MED'], ['CRA', 'HLM'], ['CRA', 'CKC'], ['CRA', 'CHT'], ['CRA', 'MAF'], ['CRA', 'CAF'], ['CRA', 'PAS'], ['VIR', 'IND'],
  ['VIR', 'PRE'], ['VIR', 'CAT'], ['VIR', 'KER'], ['VIR', 'SAN'], ['VIR', 'IFA'], ['VIR', 'MCN'], ['VIR', 'RAI'], ['VIR', 'THI'],
  ['VIR', 'YAS'], ['VIR', 'TIL'], ['VIR', 'HDV'], ['VIR', 'IFR'], ['VIR', 'MED'], ['VIR', 'HLM'], ['VIR', 'CKC'], ['VIR', 'CHT'],
  ['VIR', 'MAF'], ['VIR', 'CAF'], ['VIR', 'PAS'], ['ROS', 'TOU'], ['ROS', 'POP'], ['ROS', 'SAL'], ['ROS', 'JOA'], ['ROS', 'SAM'],
  ['ROS', 'MAN'], ['ROS', 'KAO'], ['ROS', 'TOB'], ['ROS', 'STL'], ['ROS', 'DJO'], ['BAN', 'JOA'], ['BAN', 'SAM'], ['BAN', 'MAN'],
  ['BAN', 'KAO'], ['BAN', 'TOB'], ['BAN', 'STL'], ['BAN', 'DJO'], ['BAN', 'LOM'], ['DSS', 'TOU'], ['DSS', 'POP'], ['DSS', 'JOA'],
  ['DSS', 'SAM'], ['DSS', 'MAN'], ['DSS', 'KAO'], ['DSS', 'TOB'], ['DSS', 'STL'], ['DSS', 'DJO'], ['DSS', 'LOM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
