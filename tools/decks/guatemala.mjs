// Guatemala destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// La Aurora (GUA) is the hub; tourist shuttles run between Antigua, Lake Atitlán and the highlands, and flights go to Flores.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'GuatemalaDeck',
  title: 'Guatemala',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.71, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  guatemalaCity: [
    ['GUA', 'La Aurora Airport', 0.5, 2],
    ['CEN', 'Historic centre', 0.5, 2],
    ['NAT', 'National Palace', 0.5, 2],
    ['CAT', 'Metropolitan Cathedral', 0.5, 2],
    ['CEM', 'Central Market', 0.5, 2],
    ['IXC', 'Ixchel Textile Museum', 0.5, 2],
    ['POP', 'Popol Vuh Museum', 0.5, 2],
    ['ZON', 'Zona 4', 0.5, 2, 'pm'],
    ['KAM', 'Kaminaljuyú', 0.5, 1],
  ],
  antigua: [
    ['ANT', 'Antigua\'s Parque Central', 0.5, 3],
    ['ARC', 'Santa Catalina Arch', 0.5, 2],
    ['MER', 'La Merced', 0.5, 2],
    ['ACR', 'Antigua Cathedral ruins', 0.5, 1],
    ['CER', 'Cerro de la Cruz', 0.5, 1, 'pm'],
    ['CHO', 'ChocoMuseo', 0.5, 2],
    ['COF', 'Coffee farm', 0.5, 2],
    ['JAD', 'Jade factory', 0.5, 2],
    ['SEM', 'Semana Santa processions', 1, 2],
    ['ALF', 'Alfombras carpets', 0.5, 2, 'am'],
    ['MAR', 'Antigua market', 0.5, 2],
    ['ROO', 'Rooftop bar facing Volcán de Agua', 0.5, 2, 'pm'],
    ['SPA', 'Spanish school', 0.5, 2],
    ['PAC', 'Pacaya volcano hike', 1, 2],
    ['ACA', 'Acatenango overnight', 1, 2],
    ['FUE', 'Fuego eruptions at night', 0.5, 2, 'pm'],
    ['HOB', 'Hobbitenango', 0.5, 2],
    ['CIU', 'San Juan del Obispo', 0.5, 2],
  ],
  lakeAtitlan: [
    ['PAN', 'Panajachel', 1, 2],
    ['SPL', 'San Pedro La Laguna', 1, 2],
    ['SJL', 'San Juan La Laguna weavers', 1, 2],
    ['SMA', 'San Marcos yoga', 1, 2],
    ['SAN', 'Santiago Atitlán and Maximón', 1, 2],
    ['IND', 'Indian Nose sunrise', 0.5, 2, 'am'],
    ['KAY', 'Atitlán kayak', 0.5, 2],
  ],
  highlands: [
    ['CHI', 'Chichicastenango market', 1, 2],
    ['XEL', 'Quetzaltenango', 1, 2],
    ['FGH', 'Fuentes Georginas hot springs', 1, 2],
    ['TAJ', 'Tajumulco', 1, 2],
    ['TOD', 'Todos Santos Cuchumatán', 1, 2],
    ['NEB', 'Nebaj', 1, 2],
  ],
  peten: [
    ['FRS', 'Flores', 1, 1],
    ['TIK', 'Tikal', 1, 2],
    ['TSN', 'Tikal sunrise', 0.5, 3, 'am'],
    ['TEM', 'Temple IV', 0.5, 2],
    ['YAX', 'Yaxhá sunset', 1, 2],
    ['MIR', 'El Mirador trek', 1, 2],
    ['CEI', 'Ceibal', 1, 2],
    ['UAX', 'Uaxactún', 1, 2],
  ],
  eastAndTheCaribbean: [
    ['SCP', 'Semuc Champey pools', 1, 2],
    ['KAN', 'K\'an Ba caves', 1, 2],
    ['LAN', 'Lanquín', 1, 2],
    ['RIO', 'Río Dulce', 1, 2],
    ['LIV', 'Lívingston', 1, 2],
    ['CAS', 'Castillo de San Felipe', 1, 2],
    ['QUI', 'Quiriguá', 1, 2],
    ['COP', 'Copán, Honduras', 1, 2],
    ['MON', 'Monterrico turtles', 1, 2],
  ],
  transport: [
    ['$CHB', 'Chicken bus', 0.5, 2],
    ['$SHU', 'Tourist shuttle', 0.5, 2],
    ['$LAN', 'Lancha', 0.5, 2],
    ['$TUK', 'Tuk-tuk', 0.5, 2],
    ['$FLT', 'Flight to Flores', 0.5, 1],
  ],
};

export const links = [
  // Guatemala City
  ['GUA', 'ZON'], ['ZON', 'POP'], ['POP', 'IXC'], ['CEN', 'NAT'], ['NAT', 'CAT'], ['CAT', 'CEM'], ['KAM', 'ZON'],
  ['GUA', 'CEN'],
  // Antigua
  ['ANT', 'ARC'], ['ARC', 'MER'], ['ANT', 'ACR'], ['ANT', 'MAR'], ['CER', 'ARC'], ['CHO', 'ANT'], ['COF', 'CIU'],
  ['JAD', 'ANT'], ['SEM', 'ACR'], ['ALF', 'SEM'], ['ROO', 'ANT'], ['SPA', 'MER'], ['PAC', 'GUA'], ['ACA', 'FUE'],
  ['HOB', 'CER'], ['CIU', 'ACA'], ['ANT', 'GUA'],
  // Lake Atitlán and the highlands
  ['PAN', 'SPL'], ['SPL', 'SJL'], ['SJL', 'SMA'], ['SPL', 'IND'], ['SAN', 'SPL'], ['KAY', 'PAN'], ['PAN', 'ANT'],
  ['PAN', 'CHI'], ['CHI', 'NEB'], ['XEL', 'FGH'], ['XEL', 'TAJ'], ['TOD', 'NEB'], ['XEL', 'SPL'],
  // Petén
  ['FRS', 'TIK'], ['TIK', 'TSN'], ['TIK', 'TEM'], ['FRS', 'YAX'], ['TIK', 'UAX'], ['UAX', 'MIR'], ['FRS', 'CEI'],
  // the east and the Caribbean
  ['SCP', 'KAN'], ['KAN', 'LAN'], ['LAN', 'GUA'], ['RIO', 'CAS'], ['RIO', 'LIV'], ['QUI', 'RIO'], ['COP', 'QUI'],
  ['MON', 'GUA'], ['RIO', 'FRS'],
  // transport
  ['$CHB', 'GUA'], ['$CHB', 'ANT'], ['$CHB', 'CHI'], ['$CHB', 'XEL'], ['$CHB', 'PAN'], ['$CHB', 'LAN'],
  ['$SHU', 'GUA'], ['$SHU', 'ANT'], ['$SHU', 'PAN'], ['$SHU', 'CHI'], ['$SHU', 'LAN'], ['$SHU', 'FRS'],
  ['$SHU', 'COP'], ['$LAN', 'PAN'], ['$LAN', 'SPL'], ['$LAN', 'SJL'], ['$LAN', 'SAN'], ['$LAN', 'RIO'],
  ['$LAN', 'LIV'], ['$TUK', 'ANT'], ['$TUK', 'SPL'], ['$TUK', 'PAN'], ['$TUK', 'FRS'], ['$FLT', 'GUA'],
  ['$FLT', 'FRS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
