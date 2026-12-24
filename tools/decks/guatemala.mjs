// Guatemala destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// La Aurora (GUA) is the hub; tourist shuttles run between Antigua, Lake Atitlán and the highlands, and flights go to Flores.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'GuatemalaDeck',
  title: 'Guatemala',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.71, 0.4% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  guatemalaCity: [
    ['GUA', 'La Aurora Airport', 0.5, 2],
    ['CEN', 'Historic centre', 0.5, 1],
    ['NAT', 'National Palace', 0.5, 1],
    ['CAT', 'Metropolitan Cathedral', 0.5, 1],
    ['CEM', 'Central Market', 0.5, 1],
    ['IXC', 'Ixchel Textile Museum', 0.5, 1],
    ['POP', 'Popol Vuh Museum', 0.5, 1],
    ['ZON', 'Zona 4', 0.5, 1, 'pm'],
    ['KAM', 'Kaminaljuyú', 0.5, 1],
    ['SEX', 'Paseo de la Sexta', 0.5, 1],
  ],
  antigua: [
    ['ANT', 'Antigua\'s Parque Central', 0.5, 2],
    ['ARC', 'Santa Catalina Arch', 0.5, 2],
    ['MER', 'La Merced', 0.5, 2],
    ['ACR', 'Antigua Cathedral ruins', 0.5, 2],
    ['CER', 'Cerro de la Cruz', 0.5, 1, 'pm'],
    ['CHO', 'ChocoMuseo', 0.5, 2],
    ['COF', 'Coffee farm', 0.5, 2],
    ['JAD', 'Jade factory', 0.5, 2],
    ['SEM', 'Semana Santa processions', 1, 2],
    ['ALF', 'Alfombras carpets', 0.5, 1, 'am'],
    ['MAR', 'Antigua market', 0.5, 2],
    ['ROO', 'Rooftop bar facing Volcán de Agua', 0.5, 1, 'pm'],
    ['SPA', 'Spanish school', 0.5, 2],
    ['PAC', 'Pacaya volcano hike', 1, 2],
    ['ACA', 'Acatenango overnight', 1, 2],
    ['FUE', 'Fuego eruptions at night', 0.5, 1, 'pm'],
    ['HOB', 'Hobbitenango', 0.5, 2],
    ['CIU', 'San Juan del Obispo', 0.5, 2],
    ['SAA', 'San Antonio Aguas Calientes weavers', 0.5, 2],
    ['CSD', 'Casa Santo Domingo', 0.5, 2],
    ['CAP', 'Las Capuchinas convent', 0.5, 2],
  ],
  lakeAtitlan: [
    ['PAN', 'Panajachel', 1, 2],
    ['SPL', 'San Pedro La Laguna', 1, 1],
    ['SJL', 'San Juan La Laguna weavers', 1, 1],
    ['SMA', 'San Marcos yoga', 1, 1],
    ['SAN', 'Santiago Atitlán and Maximón', 1, 1],
    ['IND', 'Indian Nose sunrise', 0.5, 1, 'am'],
    ['KAY', 'Atitlán kayak', 0.5, 1],
    ['SCL', 'Santa Cruz La Laguna', 0.5, 1],
  ],
  highlands: [
    ['CHI', 'Chichicastenango market', 1, 1],
    ['XEL', 'Quetzaltenango', 1, 1],
    ['FGH', 'Fuentes Georginas hot springs', 1, 1],
    ['TAJ', 'Tajumulco', 1, 1],
    ['TOD', 'Todos Santos Cuchumatán', 1, 1],
    ['NEB', 'Nebaj', 1, 1],
    ['LCH', 'Laguna Chicabal', 0.5, 1],
    ['IXI', 'Iximché ruins', 0.5, 1],
  ],
  peten: [
    ['FRS', 'Flores', 1, 1],
    ['TIK', 'Tikal', 1, 1],
    ['TSN', 'Tikal sunrise', 0.5, 1, 'am'],
    ['TEM', 'Temple IV', 0.5, 1],
    ['YAX', 'Yaxhá sunset', 1, 1],
    ['MIR', 'El Mirador trek', 1, 1],
    ['CEI', 'Ceibal', 1, 1],
    ['UAX', 'Uaxactún', 1, 1],
    ['IXP', 'Ixpanpajul skyway', 0.5, 1],
  ],
  eastAndTheCaribbean: [
    ['SCP', 'Semuc Champey pools', 1, 1],
    ['KAN', 'K\'an Ba caves', 1, 1],
    ['LAN', 'Lanquín', 1, 2],
    ['RIO', 'Río Dulce', 1, 1],
    ['LIV', 'Lívingston', 1, 1],
    ['CAS', 'Castillo de San Felipe', 1, 1],
    ['QUI', 'Quiriguá', 1, 1],
    ['COP', 'Copán, Honduras', 1, 1],
    ['MON', 'Monterrico turtles', 1, 1],
    ['FEP', 'Finca El Paraíso hot waterfall', 0.5, 1],
    ['SIE', 'Siete Altares', 0.5, 1],
  ],
  transport: [
    ['$LAN', 'Lancha', 0.5, 1],
    ['$TUK', 'Tuk-tuk', 0.5, 1],
    ['$FLT', 'Flight to Flores', 0.5, 1],
    ['$CBA', 'Chicken bus to Antigua', 0.5, 2],
    ['$CBI', 'Chicken bus along the Interamericana', 0.5, 2],
    ['$SAC', 'Shuttle Antigua–Atitlán–Chichi', 0.5, 2],
    ['$SAF', 'Shuttle Antigua–Lanquín–Flores', 0.5, 2],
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
  
  ['$LAN', 'PAN'], ['$LAN', 'SPL'], ['$LAN', 'SJL'], ['$LAN', 'SAN'], ['$LAN', 'RIO'],
  ['$LAN', 'LIV'], ['$TUK', 'ANT'], ['$TUK', 'SPL'], ['$TUK', 'PAN'], ['$TUK', 'FRS'], ['$FLT', 'GUA'],
  ['$FLT', 'FRS'],
  // retune: transport lines and new links
  ['$CBA', 'guatemalaCity'], ['$CBA', 'antigua'], ['$CBI', 'antigua'], ['$CBI', 'lakeAtitlan'], ['$CBI', 'IXI'], ['$CBI', 'XEL'], ['$CBI', 'FGH'],
  ['$CBI', 'LCH'], ['$SAC', 'antigua'], ['$SAC', 'lakeAtitlan'], ['$SAC', 'CHI'], ['$SAF', 'antigua'], ['$SAF', 'LAN'], ['$SAF', 'SCP'],
  ['$SAF', 'KAN'], ['$SAF', 'FRS'], ['$SAF', 'IXP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
