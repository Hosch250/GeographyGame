// Colombia destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Bogotá (BOG), Medellín (MDE) and Cartagena (CTG) are the hubs; domestic flights and overnight buses join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ColombiaDeck',
  title: 'Colombia',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  bogota: [
    ['BOG', 'Bogotá Airport', 0.5, 2],
    ['CAN', 'La Candelaria', 0.5, 1],
    ['GOL', 'Gold Museum', 0.5, 1],
    ['BOT', 'Botero Museum', 0.5, 1],
    ['MON', 'Monserrate', 0.5, 1, 'am'],
    ['BOL', 'Plaza de Bolívar', 0.5, 1],
    ['GRA', 'Graffiti tour', 0.5, 1],
    ['USA', 'Usaquén flea market', 0.5, 1, 'am'],
    ['PLO', 'Paloquemao market', 0.5, 1, 'am'],
    ['AJI', 'Ajiaco', 0.5, 1],
    ['ZIP', 'Zipaquirá Salt Cathedral', 1, 1],
    ['GUA', 'Guatavita lagoon', 1, 1],
    ['VDL', 'Villa de Leyva', 1, 1],
  ],
  medellinAndAntioquia: [
    ['MDE', 'Medellín Airport', 0.5, 1],
    ['COM', 'Comuna 13', 0.5, 1],
    ['PLA', 'Plaza Botero', 0.5, 1],
    ['POB', 'El Poblado nights', 0.5, 1, 'pm'],
    ['GTP', 'Guatapé and El Peñol', 1, 1],
    ['JAR', 'Jardín', 1, 1],
    ['SFA', 'Santa Fe de Antioquia', 1, 1],
    ['FLO', 'Flower festival', 0.5, 1],
  ],
  coffeeRegion: [
    ['SAL', 'Salento', 1, 1],
    ['COC', 'Cocora Valley wax palms', 1, 1],
    ['FIN', 'Coffee finca tour', 1, 1],
    ['FIL', 'Filandia', 1, 1],
    ['TER', 'Santa Rosa hot springs', 1, 1],
    ['PAR', 'Los Nevados', 1, 1],
    ['MAN', 'Manizales', 1, 1],
  ],
  caribbean: [
    ['CTG', 'Cartagena Airport', 0.5, 2],
    ['WAL', 'Cartagena walled city', 0.5, 2],
    ['GET', 'Getsemaní', 0.5, 1, 'pm'],
    ['ROS', 'Rosario Islands', 1, 2],
    ['BAR', 'Playa Blanca', 1, 2],
    ['MOM', 'Mompox', 1, 2],
    ['SMA', 'Santa Marta', 1, 2],
    ['TAY', 'Tayrona National Park', 1, 2],
    ['MIN', 'Minca', 1, 2],
    ['CIU', 'Ciudad Perdida', 1, 2],
    ['PAL', 'Palomino', 1, 2],
    ['GUJ', 'La Guajira\'s Cabo de la Vela', 1, 2],
    ['PDG', 'Punta Gallinas', 1, 2],
    ['BAQ', 'Barranquilla Carnival', 1, 2],
    ['SAN', 'San Andrés', 1, 2],
    ['PRO', 'Providencia', 1, 2],
  ],
  southAndWest: [
    ['CAL', 'Cali salsa', 1, 2],
    ['POP', 'Popayán', 1, 1],
    ['SAG', 'San Agustín statues', 1, 1],
    ['TIE', 'Tierradentro tombs', 1, 1],
    ['TAT', 'Tatacoa Desert', 1, 1],
    ['CNC', 'Caño Cristales', 1, 1],
    ['PAC', 'Pacific coast humpback whales', 1, 1],
    ['SBR', 'San Gil rafting', 1, 1],
    ['BAI', 'Barichara', 1, 1],
    ['CHI', 'Chicamocha Canyon', 1, 1],
  ],
  amazon: [
    ['LET', 'Leticia', 1, 1],
    ['PUE', 'Puerto Nariño', 1, 1],
    ['AMA', 'Amacayacu', 1, 1],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$BUS', 'Overnight bus', 0.5, 1],
    ['$CAB', 'Metrocable', 0.5, 1],
    ['$CHI', 'Chiva bus', 0.5, 1],
    ['$BOA', 'Boat', 0.5, 1],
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
  ['SMA', 'MIN'], ['MIN', 'CIU'], ['TAY', 'PAL'], ['PAL', 'GUJ'], ['GUJ', 'PDG'], ['BAQ', 'SMA'], ['BAQ', 'CTG'],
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
