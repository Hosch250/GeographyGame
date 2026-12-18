// Senegal destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Blaise Diagne Airport (DSS) is the hub; the TER runs into Dakar, sept-place taxis cover the country, and a ferry sails to Ziguinchor.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SenegalDeck',
  title: 'Senegal',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 5.6 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  dakar: [
    ['DSS', 'Blaise Diagne Airport', 0.5, 3],
    ['REN', 'African Renaissance Monument', 0.5, 3],
    ['GOR', 'Gorée Island', 1, 3],
    ['SLA', 'House of Slaves', 0.5, 3],
    ['MCN', 'Museum of Black Civilizations', 0.5, 3],
    ['IFA', 'Théodore Monod Museum', 0.5, 3],
    ['SAN', 'Sandaga Market', 0.5, 3],
    ['SOU', 'Soumbédioune fish market', 0.5, 3, 'pm'],
    ['ALM', 'Pointe des Almadies', 0.5, 3],
    ['NGO', 'N\'Gor Island', 0.5, 3],
    ['YOF', 'Yoff fishermen', 0.5, 3],
    ['OUA', 'Ouakam mosque', 0.5, 3],
    ['THI', 'Thieboudienne lunch', 0.5, 3],
    ['MBA', 'Mbalax club', 0.5, 3, 'pm'],
    ['LUT', 'Senegalese wrestling', 0.5, 3, 'pm'],
    ['VDN', 'Village des Arts', 0.5, 3],
  ],
  capVert: [
    ['ROS', 'Lake Retba (Lac Rose)', 1, 3],
    ['BAN', 'Bandia reserve', 1, 3],
    ['KAY', 'Kayar fishing beach', 1, 3],
    ['TOU', 'Touba', 1, 3],
    ['THS', 'Thiès tapestries', 1, 3],
  ],
  petiteCote: [
    ['SAL', 'Saly', 1, 3],
    ['SOM', 'Somone lagoon', 1, 3],
    ['POP', 'Popenguine', 1, 3],
    ['MBO', 'Mbour fish market', 0.5, 3],
    ['JOA', 'Joal-Fadiouth shell island', 1, 3],
  ],
  sineSaloum: [
    ['SAO', 'Saloum Delta', 1, 3],
    ['MAN', 'Mangrove pirogue', 1, 3],
    ['PAL', 'Palmarin', 1, 3],
    ['TOB', 'Toubacouta', 1, 3],
    ['FAT', 'Fathala reserve', 1, 3],
    ['KAO', 'Kaolack market', 1, 3],
  ],
  north: [
    ['STL', 'Saint-Louis', 1, 3],
    ['FAI', 'Faidherbe Bridge', 0.5, 3],
    ['GUE', 'Guet Ndar', 0.5, 3],
    ['JAZ', 'Saint-Louis Jazz Festival', 1, 3],
    ['DJO', 'Djoudj bird sanctuary', 1, 3],
    ['LAN', 'Langue de Barbarie', 1, 3],
    ['LOM', 'Lompoul desert', 1, 3],
    ['POD', 'Podor', 1, 3],
    ['SEN', 'Senegal River cruise', 1, 3],
  ],
  casamance: [
    ['ZIG', 'Ziguinchor', 1, 3],
    ['CAP', 'Cap Skirring', 1, 3],
    ['OUS', 'Oussouye kingdom', 1, 3],
    ['ELI', 'Elinkine', 1, 3],
    ['KAR', 'Karabane Island', 1, 3],
    ['IMP', 'Impluvium houses', 1, 3],
    ['KAF', 'Kafountine', 1, 3],
  ],
  east: [
    ['TAM', 'Tambacounda', 1, 3],
    ['NIO', 'Niokolo-Koba', 1, 3],
    ['KED', 'Kédougou', 1, 3],
    ['DIN', 'Dindéfélo Falls', 1, 3],
    ['BAS', 'Bassari country', 1, 3],
  ],
  transport: [
    ['$SEP', 'Sept-place taxi', 1, 3],
    ['$TER', 'TER train', 0.5, 2],
    ['$CAR', 'Car rapide', 0.5, 3],
    ['$FER', 'Dakar–Ziguinchor ferry', 1, 3],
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
