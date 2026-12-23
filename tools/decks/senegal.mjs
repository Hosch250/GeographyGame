// Senegal destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Blaise Diagne Airport (DSS) is the hub; the TER runs into Dakar, sept-place taxis cover the country, and a ferry sails to Ziguinchor.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SenegalDeck',
  title: 'Senegal',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.01, 0.7% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  dakar: [
    ['DSS', 'Blaise Diagne Airport', 0.5, 4],
    ['REN', 'African Renaissance Monument', 0.5, 4],
    ['GOR', 'Gorée Island', 1, 4],
    ['SLA', 'House of Slaves', 0.5, 4],
    ['MCN', 'Museum of Black Civilizations', 0.5, 4],
    ['IFA', 'Théodore Monod Museum', 0.5, 4],
    ['SAN', 'Sandaga Market', 0.5, 4],
    ['SOU', 'Soumbédioune fish market', 0.5, 4, 'pm'],
    ['ALM', 'Pointe des Almadies', 0.5, 4],
    ['NGO', 'N\'Gor Island', 0.5, 4],
    ['YOF', 'Yoff fishermen', 0.5, 4],
    ['OUA', 'Ouakam mosque', 0.5, 4],
    ['THI', 'Thieboudienne lunch', 0.5, 4],
    ['MBA', 'Mbalax club', 0.5, 4, 'pm'],
    ['LUT', 'Senegalese wrestling', 0.5, 4, 'pm'],
    ['VDN', 'Village des Arts', 0.5, 4],
  ],
  capVert: [
    ['ROS', 'Lake Retba (Lac Rose)', 1, 4],
    ['BAN', 'Bandia reserve', 1, 4],
    ['KAY', 'Kayar fishing beach', 1, 4],
    ['TOU', 'Touba', 1, 4],
    ['THS', 'Thiès tapestries', 1, 4],
  ],
  petiteCote: [
    ['SAL', 'Saly', 1, 3],
    ['SOM', 'Somone lagoon', 1, 4],
    ['POP', 'Popenguine', 1, 3],
    ['MBO', 'Mbour fish market', 0.5, 4],
    ['JOA', 'Joal-Fadiouth shell island', 1, 4],
  ],
  sineSaloum: [
    ['SAO', 'Saloum Delta', 1, 4],
    ['MAN', 'Mangrove pirogue', 1, 4],
    ['PAL', 'Palmarin', 1, 4],
    ['TOB', 'Toubacouta', 1, 4],
    ['FAT', 'Fathala reserve', 1, 4],
    ['KAO', 'Kaolack market', 1, 4],
  ],
  north: [
    ['STL', 'Saint-Louis', 1, 4],
    ['FAI', 'Faidherbe Bridge', 0.5, 4],
    ['GUE', 'Guet Ndar', 0.5, 4],
    ['JAZ', 'Saint-Louis Jazz Festival', 1, 4],
    ['DJO', 'Djoudj bird sanctuary', 1, 4],
    ['LAN', 'Langue de Barbarie', 1, 4],
    ['LOM', 'Lompoul desert', 1, 4],
    ['POD', 'Podor', 1, 4],
    ['SEN', 'Senegal River cruise', 1, 4],
  ],
  casamance: [
    ['ZIG', 'Ziguinchor', 1, 4],
    ['CAP', 'Cap Skirring', 1, 4],
    ['OUS', 'Oussouye kingdom', 1, 4],
    ['ELI', 'Elinkine', 1, 4],
    ['KAR', 'Karabane Island', 1, 4],
    ['IMP', 'Impluvium houses', 1, 4],
    ['KAF', 'Kafountine', 1, 4],
  ],
  east: [
    ['TAM', 'Tambacounda', 1, 4],
    ['NIO', 'Niokolo-Koba', 1, 4],
    ['KED', 'Kédougou', 1, 4],
    ['DIN', 'Dindéfélo Falls', 1, 4],
    ['BAS', 'Bassari country', 1, 4],
  ],
  transport: [
    ['$SEP', 'Sept-place taxi', 1, 4],
    ['$TER', 'TER train', 0.5, 3],
    ['$CAR', 'Car rapide', 0.5, 3],
    ['$FER', 'Dakar–Ziguinchor ferry', 1, 4],
    ['$CHA', 'Gorée chaloupe', 0.5, 4],
  ],
};

export const links = [
  // Dakar
  ['DSS', 'BAN'], ['SAN', 'IFA'], ['IFA', 'MCN'], ['MCN', 'SAN'], ['SAN', 'SOU'], ['SOU', 'OUA'], ['OUA', 'REN'],
  ['REN', 'VDN'], ['OUA', 'ALM'], ['ALM', 'NGO'], ['NGO', 'YOF'], ['YOF', 'DSS'], ['THI', 'SAN'], ['MBA', 'ALM'],
  ['LUT', 'REN'], ['GOR', 'SLA'],
  // Cap-Vert
  ['YOF', 'ROS'], ['ROS', 'KAY'], ['KAY', 'THS'], ['THS', 'TOU'], ['THS', 'DSS'],
  // the Petite Côte
  ['BAN', 'SOM'], ['SOM', 'SAL'], ['SAL', 'MBO'], ['MBO', 'JOA'], ['POP', 'SOM'],
  // the Sine-Saloum
  ['JOA', 'PAL'], ['PAL', 'SAO'], ['SAO', 'MAN'], ['SAO', 'TOB'], ['TOB', 'FAT'], ['KAO', 'SAO'], ['KAO', 'TOU'],
  // the north
  ['KAY', 'LOM'], ['LOM', 'STL'], ['STL', 'FAI'], ['FAI', 'GUE'], ['STL', 'JAZ'], ['STL', 'LAN'], ['STL', 'DJO'],
  ['STL', 'POD'], ['POD', 'SEN'],
  // the Casamance
  ['ZIG', 'OUS'], ['OUS', 'CAP'], ['CAP', 'ELI'], ['ELI', 'KAR'], ['OUS', 'IMP'], ['ZIG', 'KAF'], ['TOB', 'KAF'],
  // the east
  ['KAO', 'TAM'], ['TAM', 'NIO'], ['NIO', 'KED'], ['KED', 'DIN'], ['KED', 'BAS'],
  // transport
  ['$SEP', 'SAN'], ['$SEP', 'STL'], ['$SEP', 'KAO'], ['$SEP', 'TAM'], ['$SEP', 'ZIG'], ['$SEP', 'TOU'],
  ['$SEP', 'MBO'], ['$TER', 'SAN'], ['$TER', 'DSS'], ['$CAR', 'SAN'], ['$CAR', 'SOU'], ['$CAR', 'OUA'],
  ['$CAR', 'YOF'], ['$FER', 'SAN'], ['$FER', 'ZIG'], ['$FER', 'KAR'], ['$CHA', 'SAN'], ['$CHA', 'GOR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
