// Colombia destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Bogotá (BOG), Medellín (MDE) and Cartagena (CTG) are the hubs; domestic flights and overnight buses join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ColombiaDeck',
  title: 'Colombia',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.76, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  bogota: [
    ['BOG', 'Bogotá Airport', 0.5, 2],
    ['CAN', 'La Candelaria', 0.5, 2],
    ['GOL', 'Gold Museum', 0.5, 2],
    ['BOT', 'Botero Museum', 0.5, 2],
    ['MON', 'Monserrate', 0.5, 2, 'am'],
    ['BOL', 'Plaza de Bolívar', 0.5, 2],
    ['GRA', 'Graffiti tour', 0.5, 2],
    ['USA', 'Usaquén flea market', 0.5, 2, 'am'],
    ['PLO', 'Paloquemao market', 0.5, 2, 'am'],
    ['AJI', 'Ajiaco', 0.5, 2],
  ],
  zipaquira: [
    ['ZIP', 'Zipaquirá Salt Cathedral', 1, 2],
  ],
  guatavita: [
    ['GUA', 'Guatavita lagoon', 1, 2],
  ],
  villaDeLeyva: [
    ['VDL', 'Villa de Leyva', 1, 2],
  ],
  medellin: [
    ['MDE', 'Medellín Airport', 0.5, 2],
    ['COM', 'Comuna 13', 0.5, 2],
    ['PLA', 'Plaza Botero', 0.5, 2],
    ['POB', 'El Poblado nights', 0.5, 2, 'pm'],
    ['FLO', 'Flower festival', 0.5, 2],
  ],
  guatape: [
    ['GTP', 'Guatapé and El Peñol', 1, 2],
  ],
  jardin: [
    ['JAR', 'Jardín', 1, 2],
  ],
  santaFeDeAntioquia: [
    ['SFA', 'Santa Fe de Antioquia', 1, 2],
  ],
  salento: [
    ['SAL', 'Salento', 1, 2],
    ['COC', 'Cocora Valley wax palms', 1, 2],
    ['FIN', 'Coffee finca tour', 1, 2],
    ['FIL', 'Filandia', 1, 2],
  ],
  manizales: [
    ['MAN', 'Manizales', 1, 2],
    ['TER', 'Santa Rosa hot springs', 1, 2],
    ['PAR', 'Los Nevados', 1, 2],
  ],
  cartagena: [
    ['CTG', 'Cartagena Airport', 0.5, 2],
    ['WAL', 'Cartagena walled city', 0.5, 2],
    ['GET', 'Getsemaní', 0.5, 2, 'pm'],
  ],
  rosario: [
    ['ROS', 'Rosario Islands', 1, 2],
    ['BAR', 'Playa Blanca', 1, 2],
  ],
  mompox: [
    ['MOM', 'Mompox', 1, 1],
  ],
  santaMarta: [
    ['SMA', 'Santa Marta', 1, 2],
    ['TAY', 'Tayrona National Park', 1, 2],
    ['MIN', 'Minca', 1, 2],
  ],
  ciudadPerdida: [
    ['CIU', 'Ciudad Perdida', 1, 2],
  ],
  palomino: [
    ['PAL', 'Palomino', 1, 2],
  ],
  guajira: [
    ['GUJ', 'La Guajira\'s Cabo de la Vela', 1, 2],
    ['PDG', 'Punta Gallinas', 1, 1],
  ],
  barranquilla: [
    ['BAQ', 'Barranquilla Carnival', 1, 2],
  ],
  sanAndres: [
    ['SAN', 'San Andrés', 1, 2],
    ['PRO', 'Providencia', 1, 2],
  ],
  cali: [
    ['CAL', 'Cali salsa', 1, 2],
  ],
  pacificCoast: [
    ['PAC', 'Pacific coast humpback whales', 1, 2],
  ],
  popayan: [
    ['POP', 'Popayán', 1, 2],
  ],
  sanAgustin: [
    ['SAG', 'San Agustín statues', 1, 2],
  ],
  tierradentro: [
    ['TIE', 'Tierradentro tombs', 1, 2],
  ],
  tatacoa: [
    ['TAT', 'Tatacoa Desert', 1, 2],
  ],
  canoCristales: [
    ['CNC', 'Caño Cristales', 1, 3],
  ],
  santander: [
    ['SBR', 'San Gil rafting', 1, 2],
    ['BAI', 'Barichara', 1, 2],
    ['CHI', 'Chicamocha Canyon', 1, 2],
  ],
  amazon: [
    ['LET', 'Leticia', 1, 2],
    ['PUE', 'Puerto Nariño', 1, 2],
    ['AMA', 'Amacayacu', 1, 2],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$BUS', 'Overnight bus', 0.5, 2],
    ['$CAB', 'Metrocable', 0.5, 2],
    ['$CHI', 'Chiva bus', 0.5, 2],
    ['$BOA', 'Boat', 0.5, 2],
  ],
};

export const links = [
  // Bogotá
  ['BOG', 'CAN'], ['CAN', 'GOL'], ['CAN', 'BOT'], ['CAN', 'BOL'], ['CAN', 'MON'], ['GRA', 'CAN'], ['USA', 'BOG'],
  ['PLO', 'CAN'], ['AJI', 'PLO'], ['ZIP', 'GUA'], ['ZIP', 'BOG'], ['VDL', 'ZIP'],
  // Medellín and the coffee region
  ['MDE', 'POB'], ['POB', 'PLA'], ['PLA', 'COM'], ['POB', 'FLO'], ['MDE', 'GTP'], ['JAR', 'MDE'], ['SFA', 'MDE'],
  ['SAL', 'COC'], ['SAL', 'FIN'], ['FIN', 'FIL'], ['FIL', 'MAN'], ['MAN', 'TER'], ['TER', 'PAR'], ['MAN', 'MDE'],
  ['JAR', 'MAN'],
  // the Caribbean
  ['CTG', 'MDE'], ['CTG', 'WAL'], ['WAL', 'GET'], ['WAL', 'ROS'], ['ROS', 'BAR'], ['CTG', 'MOM'], ['SMA', 'TAY'],
  ['SMA', 'MIN'], ['MIN', 'CIU'], ['SMA', 'CIU'],
  // day tours from the centres of Bogotá and Medellín, boats from Cartagena, flights to Pereira for Salento
  ['bogota', 'ZIP'], ['bogota', 'GUA'], ['medellin', 'GTP'], ['medellin', 'SFA'], ['cartagena', 'rosario'], ['$FLT', 'SAL'], ['TAY', 'PAL'], ['PAL', 'GUJ'], ['GUJ', 'PDG'], ['BAQ', 'SMA'], ['BAQ', 'CTG'],
  ['SAN', 'PRO'], ['SAN', 'CTG'],
  // the south and west
  ['CAL', 'POP'], ['POP', 'SAG'], ['SAG', 'TIE'], ['TIE', 'POP'], ['TAT', 'SAG'], ['CAL', 'SAL'], ['PAC', 'CAL'],
  ['SBR', 'BAI'], ['SBR', 'CHI'], ['VDL', 'SBR'], ['TAT', 'BOG'], ['CNC', 'BOG'],
  // the Amazon
  ['LET', 'PUE'], ['PUE', 'AMA'], ['LET', 'BOG'],
  // transport
  ['$FLT', 'BOG'], ['$FLT', 'MDE'], ['$FLT', 'CTG'], ['$FLT', 'SMA'], ['$FLT', 'CAL'], ['$FLT', 'LET'],
  ['$FLT', 'SAN'], ['$FLT', 'CNC'], ['$FLT', 'PRO'], ['$BUS', 'BOG'], ['$BUS', 'MDE'], ['$BUS', 'SAL'],
  ['$BUS', 'SMA'], ['$BUS', 'CTG'], ['$BUS', 'SBR'], ['$BUS', 'CAL'], ['$BUS', 'POP'], ['$CAB', 'COM'],
  ['$CAB', 'MDE'], ['$CAB', 'MON'], ['$CHI', 'GTP'], ['$CHI', 'JAR'], ['$CHI', 'BAQ'], ['$CHI', 'FIN'],
  ['$BOA', 'ROS'], ['$BOA', 'LET'], ['$BOA', 'PUE'], ['$BOA', 'PAC'], ['$BOA', 'GTP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
