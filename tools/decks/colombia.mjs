// Colombia destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Bogotá (BOG), Medellín (MDE) and Cartagena (CTG) are the hubs; domestic flights and overnight buses join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ColombiaDeck',
  title: 'Colombia',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.79, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  bogota: [
    ['BOG', 'Bogotá Airport', 0.5, 2],
    ['CAN', 'La Candelaria', 0.5, 2],
    ['GOL', 'Gold Museum', 0.5, 2],
    ['BOT', 'Botero Museum', 0.5, 2],
    ['MON', 'Monserrate', 0.5, 1, 'am'],
    ['BOL', 'Plaza de Bolívar', 0.5, 2],
    ['GRA', 'Graffiti tour', 0.5, 2],
    ['USA', 'Usaquén flea market', 0.5, 1, 'am'],
    ['PLO', 'Paloquemao market', 0.5, 1, 'am'],
    ['AJI', 'Ajiaco', 0.5, 2],
    ['QDB', 'Quinta de Bolívar', 0.5, 2],
    ['CDQ', 'Chorro de Quevedo', 0.5, 2],
  ],
  zipaquira: [
    ['ZIP', 'Zipaquirá Salt Cathedral', 1, 2],
  ],
  guatavita: [
    ['GUA', 'Guatavita lagoon', 1, 2],
  ],
  villaDeLeyva: [
    ['VDL', 'Villa de Leyva', 1, 1],
    ['RAQ', 'Ráquira pottery', 0.5, 1],
    ['POZ', 'Pozos Azules', 0.5, 1],
    ['FOS', 'El Fósil', 0.5, 1],
    ['IGU', 'Iguaque sanctuary', 0.5, 1],
  ],
  medellin: [
    ['MDE', 'Medellín Airport', 0.5, 2],
    ['COM', 'Comuna 13', 0.5, 2],
    ['PLA', 'Plaza Botero', 0.5, 2],
    ['POB', 'El Poblado nights', 0.5, 1, 'pm'],
    ['FLO', 'Flower festival', 0.5, 2],
    ['PPA', 'Pueblito Paisa', 0.5, 2],
    ['ARV', 'Parque Arví by Metrocable', 0.5, 2],
    ['MAE', 'Museo de Antioquia', 0.5, 2],
    ['JBM', 'Medellín Botanical Garden', 0.5, 2],
  ],
  guatape: [
    ['GTP', 'Guatapé and El Peñol', 1, 2],
  ],
  jardin: [
    ['JAR', 'Jardín', 1, 1],
  ],
  santaFeDeAntioquia: [
    ['SFA', 'Santa Fe de Antioquia', 1, 2],
    ['OCC', 'Puente de Occidente', 0.5, 1],
  ],
  salento: [
    ['SAL', 'Salento', 1, 1],
    ['COC', 'Cocora Valley wax palms', 1, 1],
    ['FIN', 'Coffee finca tour', 1, 1],
    ['FIL', 'Filandia', 1, 1],
    ['SVH', 'San Vicente hot springs', 0.5, 1],
    ['PNC', 'Parque del Café', 0.5, 1],
  ],
  manizales: [
    ['MAN', 'Manizales', 1, 1],
    ['TER', 'Santa Rosa hot springs', 1, 1],
    ['PAR', 'Los Nevados', 1, 1],
    ['RDP', 'Recinto del Pensamiento', 0.5, 1],
  ],
  cartagena: [
    ['CTG', 'Cartagena Airport', 0.5, 2],
    ['WAL', 'Cartagena walled city', 0.5, 1],
    ['GET', 'Getsemaní', 0.5, 1, 'pm'],
    ['CSF', 'Castillo San Felipe', 0.5, 1],
    ['BOC', 'Bocagrande beach', 0.5, 1],
    ['CVR', 'Convento de la Popa', 0.5, 1],
    ['PDO', 'Palace of the Inquisition', 0.5, 1],
  ],
  rosario: [
    ['ROS', 'Rosario Islands', 1, 2],
    ['BAR', 'Playa Blanca', 1, 1],
  ],
  mompox: [
    ['MOM', 'Mompox', 1, 1],
  ],
  santaMarta: [
    ['SMA', 'Santa Marta', 1, 2],
    ['TAY', 'Tayrona National Park', 1, 1],
    ['MIN', 'Minca', 1, 1],
    ['TAG', 'Taganga', 0.5, 1],
    ['QSP', 'Quinta de San Pedro Alejandrino', 0.5, 1],
    ['RDC', 'El Rodadero', 0.5, 1],
  ],
  ciudadPerdida: [
    ['CIU', 'Ciudad Perdida', 1, 1],
  ],
  palomino: [
    ['PAL', 'Palomino', 1, 1],
  ],
  guajira: [
    ['GUJ', 'La Guajira\'s Cabo de la Vela', 1, 1],
    ['PDG', 'Punta Gallinas', 1, 2],
  ],
  barranquilla: [
    ['BAQ', 'Barranquilla Carnival', 1, 1],
    ['MCB', 'Museo del Caribe', 0.5, 1],
    ['MAL', 'Gran Malecón', 0.5, 1],
  ],
  sanAndres: [
    ['SAN', 'San Andrés', 1, 1],
    ['PRO', 'Providencia', 1, 1],
    ['JHN', 'Johnny Cay', 0.5, 1],
    ['ACU', 'El Acuario', 0.5, 1],
  ],
  cali: [
    ['CAL', 'Cali salsa', 1, 2],
    ['CRI', 'Cristo Rey', 0.5, 1],
    ['SAA', 'San Antonio neighbourhood', 0.5, 1],
    ['ZOO', 'Cali Zoo', 0.5, 1],
    ['GAT', 'El Gato del Río', 0.5, 1],
  ],
  pacificCoast: [
    ['PAC', 'Pacific coast humpback whales', 1, 1],
  ],
  popayan: [
    ['POP', 'Popayán', 1, 1],
    ['PUR', 'Puracé National Park', 0.5, 1],
    ['SIL', 'Silvia market', 0.5, 1],
  ],
  sanAgustin: [
    ['SAG', 'San Agustín statues', 1, 1],
  ],
  tierradentro: [
    ['TIE', 'Tierradentro tombs', 1, 1],
  ],
  tatacoa: [
    ['TAT', 'Tatacoa Desert', 1, 1],
  ],
  canoCristales: [
    ['CNC', 'Caño Cristales', 1, 1],
  ],
  santander: [
    ['SBR', 'San Gil rafting', 1, 1],
    ['BAI', 'Barichara', 1, 1],
    ['CHI', 'Chicamocha Canyon', 1, 1],
    ['JUA', 'Juan Curí waterfall', 0.5, 1],
    ['CDS', 'Camino Real to Guane', 0.5, 1],
  ],
  amazon: [
    ['LET', 'Leticia', 1, 1],
    ['PUE', 'Puerto Nariño', 1, 1],
    ['AMA', 'Amacayacu', 1, 1],
    ['TAR', 'Lake Tarapoto', 0.5, 1],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$BUS', 'Overnight bus', 0.5, 2],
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
