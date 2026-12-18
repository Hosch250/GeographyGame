// Senegal destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Blaise Diagne Airport (DSS) is the hub; the TER runs into Dakar, sept-place taxis cover the country, and a ferry sails to Ziguinchor.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SenegalDeck',
  title: 'Senegal',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  dakar: [
    ['DSS', 'Blaise Diagne Airport', 0.5, 2],
    ['REN', 'African Renaissance Monument', 0.5, 2],
    ['GOR', 'Gorée Island', 1, 2],
    ['SLA', 'House of Slaves', 0.5, 2],
    ['MCN', 'Museum of Black Civilizations', 0.5, 2],
    ['IFA', 'Théodore Monod Museum', 0.5, 2],
    ['SAN', 'Sandaga Market', 0.5, 2],
    ['SOU', 'Soumbédioune fish market', 0.5, 2, 'pm'],
    ['ALM', 'Pointe des Almadies', 0.5, 2],
    ['NGO', 'N\'Gor Island', 0.5, 2],
    ['YOF', 'Yoff fishermen', 0.5, 2],
    ['OUA', 'Ouakam mosque', 0.5, 2],
    ['THI', 'Thieboudienne lunch', 0.5, 2],
    ['MBA', 'Mbalax club', 0.5, 2, 'pm'],
    ['LUT', 'Senegalese wrestling', 0.5, 2, 'pm'],
    ['VDN', 'Village des Arts', 0.5, 2],
  ],
  capVert: [
    ['ROS', 'Lake Retba (Lac Rose)', 1, 2],
    ['BAN', 'Bandia reserve', 1, 2],
    ['KAY', 'Kayar fishing beach', 1, 2],
    ['TOU', 'Touba', 1, 2],
    ['THS', 'Thiès tapestries', 1, 2],
  ],
  petiteCote: [
    ['SAL', 'Saly', 1, 2],
    ['SOM', 'Somone lagoon', 1, 2],
    ['POP', 'Popenguine', 1, 2],
    ['MBO', 'Mbour fish market', 0.5, 2],
    ['JOA', 'Joal-Fadiouth shell island', 1, 2],
  ],
  sineSaloum: [
    ['SAO', 'Saloum Delta', 1, 2],
    ['MAN', 'Mangrove pirogue', 1, 2],
    ['PAL', 'Palmarin', 1, 2],
    ['TOB', 'Toubacouta', 1, 2],
    ['FAT', 'Fathala reserve', 1, 2],
    ['KAO', 'Kaolack market', 1, 2],
  ],
  north: [
    ['STL', 'Saint-Louis', 1, 2],
    ['FAI', 'Faidherbe Bridge', 0.5, 2],
    ['GUE', 'Guet Ndar', 0.5, 2],
    ['JAZ', 'Saint-Louis Jazz Festival', 1, 2],
    ['DJO', 'Djoudj bird sanctuary', 1, 2],
    ['LAN', 'Langue de Barbarie', 1, 2],
    ['LOM', 'Lompoul desert', 1, 2],
    ['POD', 'Podor', 1, 2],
    ['SEN', 'Senegal River cruise', 1, 2],
  ],
  casamance: [
    ['ZIG', 'Ziguinchor', 1, 2],
    ['CAP', 'Cap Skirring', 1, 2],
    ['OUS', 'Oussouye kingdom', 1, 2],
    ['ELI', 'Elinkine', 1, 2],
    ['KAR', 'Karabane Island', 1, 2],
    ['IMP', 'Impluvium houses', 1, 2],
    ['KAF', 'Kafountine', 1, 2],
  ],
  east: [
    ['TAM', 'Tambacounda', 1, 2],
    ['NIO', 'Niokolo-Koba', 1, 2],
    ['KED', 'Kédougou', 1, 2],
    ['DIN', 'Dindéfélo Falls', 1, 2],
    ['BAS', 'Bassari country', 1, 2],
  ],
  transport: [
    ['$SEP', 'Sept-place taxi', 1, 2],
    ['$TER', 'TER train', 0.5, 2],
    ['$CAR', 'Car rapide', 0.5, 2],
    ['$FER', 'Dakar–Ziguinchor ferry', 1, 2],
    ['$CHA', 'Gorée chaloupe', 0.5, 2],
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
