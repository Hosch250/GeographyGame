// Senegal destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Blaise Diagne Airport (DSS) is the hub; the TER runs into Dakar, sept-place taxis cover the country, and a ferry sails to Ziguinchor.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SenegalDeck',
  title: 'Senegal',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.68, 0.5% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['GMD', 'Great Mosque of Dakar', 0.5, 2],
    ['KER', 'Marché Kermel', 0.5, 2],
    ['MAD', 'Île de la Madeleine', 0.5, 2],
    ['CSA', 'Cathédrale du Souvenir Africain', 0.5, 2],
  ],
  capVert: [
    ['ROS', 'Lake Retba (Lac Rose)', 1, 1],
    ['BAN', 'Bandia reserve', 1, 1],
    ['KAY', 'Kayar fishing beach', 1, 1],
    ['TOU', 'Touba', 1, 1],
    ['THS', 'Thiès tapestries', 1, 1],
    ['KMO', 'Keur Moussa monastery kora Mass', 0.5, 1, 'am'],
  ],
  petiteCote: [
    ['SAL', 'Saly', 1, 1],
    ['SOM', 'Somone lagoon', 1, 1],
    ['POP', 'Popenguine', 1, 1],
    ['MBO', 'Mbour fish market', 0.5, 1],
    ['JOA', 'Joal-Fadiouth shell island', 1, 1],
  ],
  sineSaloum: [
    ['SAO', 'Saloum Delta', 1, 1],
    ['MAN', 'Mangrove pirogue', 1, 1],
    ['PAL', 'Palmarin', 1, 1],
    ['TOB', 'Toubacouta', 1, 1],
    ['FAT', 'Fathala reserve', 1, 1],
    ['KAO', 'Kaolack market', 1, 1],
    ['DJF', 'Djifer and the Pointe de Sangomar', 1, 1],
    ['DIO', 'Dioron Boumak shell mound', 0.5, 1],
  ],
  north: [
    ['STL', 'Saint-Louis', 1, 1],
    ['FAI', 'Faidherbe Bridge', 0.5, 2],
    ['GUE', 'Guet Ndar', 0.5, 2],
    ['JAZ', 'Saint-Louis Jazz Festival', 1, 2],
    ['DJO', 'Djoudj bird sanctuary', 1, 1],
    ['LAN', 'Langue de Barbarie', 1, 2],
    ['LOM', 'Lompoul desert', 1, 1],
    ['POD', 'Podor', 1, 1],
    ['SEN', 'Senegal River cruise', 1, 1],
    ['CAL', 'Saint-Louis colonial quarter by horse cart', 0.5, 2],
    ['RTL', 'Richard-Toll\'s Folie du Baron Roger', 0.5, 1],
  ],
  casamance: [
    ['ZIG', 'Ziguinchor', 1, 1],
    ['CAP', 'Cap Skirring', 1, 1],
    ['OUS', 'Oussouye kingdom', 1, 1],
    ['ELI', 'Elinkine', 1, 1],
    ['KAR', 'Karabane Island', 1, 1],
    ['IMP', 'Impluvium houses', 1, 1],
    ['KAF', 'Kafountine', 1, 1],
    ['DBG', 'Diembering', 0.5, 1],
    ['MLO', 'Mlomp two-storey clay houses', 0.5, 1],
  ],
  east: [
    ['TAM', 'Tambacounda', 1, 1],
    ['NIO', 'Niokolo-Koba', 1, 1],
    ['KED', 'Kédougou', 1, 1],
    ['DIN', 'Dindéfélo Falls', 1, 1],
    ['BAS', 'Bassari country', 1, 1],
    ['IWO', 'Bedik village of Iwol', 0.5, 1],
  ],
  transport: [
    ['$TER', 'TER train', 0.5, 1],
    ['$CAR', 'Car rapide', 0.5, 1],
    ['$FER', 'Dakar–Ziguinchor ferry', 1, 1],
    ['$CHA', 'Gorée chaloupe', 0.5, 1],
    ['$STO', 'Sept-place to Touba', 1, 2],
    ['$SN1', 'Sept-place on the N1', 1, 2],
    ['$SSL', 'Sept-place to Saint-Louis', 1, 2],
    ['$FZC', 'Flight Dakar–Casamance', 0.5, 1],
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
  ['$TER', 'SAN'], ['$TER', 'DSS'], ['$CAR', 'SAN'], ['$CAR', 'SOU'], ['$CAR', 'OUA'],
  ['$CAR', 'YOF'], ['$FER', 'SAN'], ['$FER', 'ZIG'], ['$FER', 'KAR'], ['$CHA', 'SAN'], ['$CHA', 'GOR'],
  // retune: transport lines and new links
  ['$STO', 'dakar'],
  ['$STO', 'capVert'],
  // retune: transport lines and new links
  ['$SN1', 'dakar'], ['$SN1', 'petiteCote'], ['$SN1', 'KAO'], ['$SN1', 'TAM'], ['$SN1', 'NIO'], ['$SSL', 'dakar'], ['$SSL', 'STL'],
  ['$SSL', 'FAI'], ['$SSL', 'GUE'], ['$SSL', 'JAZ'], ['$SSL', 'CAL'], ['$SSL', 'LAN'], ['$SSL', 'LOM'],
  // retune: transport lines and new links
  ['$FZC', 'DSS'], ['$FZC', 'ZIG'], ['$FZC', 'CAP'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['POD', 'STL'], ['POD', 'FAI'], ['POD', 'GUE'], ['POD', 'JAZ'], ['POD', 'CAL'], ['POD', 'LAN'], ['POD', 'LOM'], ['LOM', 'SEN'],
  ['LOM', 'RTL'], ['LOM', 'DJO'], ['TAM', 'KED'], ['TAM', 'DIN'], ['TAM', 'BAS'], ['TAM', 'IWO'], ['TOU', 'ROS'], ['TOU', 'KAY'],
  ['TOU', 'BAN'], ['TOU', 'KMO'], ['KAO', 'SAO'], ['KAO', 'MAN'], ['KAO', 'PAL'], ['KAO', 'TOB'], ['KAO', 'FAT'], ['KAO', 'DJF'],
  ['KAO', 'DIO'], ['KAF', 'CAP'], ['KAF', 'OUS'], ['KAF', 'ELI'], ['KAF', 'KAR'], ['KAF', 'DBG'], ['KAF', 'MLO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
