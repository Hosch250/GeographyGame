// Chile destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Santiago (SCL) is the hub; domestic flights reach the Atacama, Patagonia and Easter Island, and buses and the Carretera Austral cover the long middle.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChileDeck',
  title: 'Chile',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  santiagoAndTheCentre: [
    ['SCL', 'Santiago Airport', 0.5, 2],
    ['PDA', 'Santiago\'s Plaza de Armas', 0.5, 2],
    ['SCR', 'Cerro San Cristóbal', 0.5, 2],
    ['CHA', 'La Chascona', 0.5, 2],
    ['MER', 'Mercado Central', 0.5, 2],
    ['COS', 'Sky Costanera', 0.5, 2, 'pm'],
    ['MAI', 'Maipo Valley wine', 1, 2],
    ['COL', 'Colchagua Valley', 1, 2],
    ['CDM', 'Cajón del Maipo', 1, 2],
    ['VAL', 'Valle Nevado skiing', 1, 2],
    ['POR', 'Portillo', 1, 2],
    ['VAP', 'Valparaíso', 1, 2],
    ['VIN', 'Viña del Mar', 1, 2],
    ['ISN', 'Isla Negra', 1, 2],
    ['PIC', 'Pichilemu surf', 1, 2],
  ],
  north: [
    ['ATA', 'San Pedro de Atacama', 1, 2],
    ['MOO', 'Valle de la Luna', 1, 2],
    ['GEY', 'El Tatio geysers at dawn', 1, 2],
    ['PIE', 'Piedras Rojas and the altiplano lagoons', 1, 2],
    ['CHX', 'Chaxa flamingos', 0.5, 2],
    ['CEJ', 'Laguna Cejar float', 0.5, 2],
    ['STA', 'Atacama stargazing', 0.5, 2, 'pm'],
    ['ALM', 'ALMA observatory', 1, 2],
    ['PAR', 'Paranal observatory', 1, 2],
    ['HAN', 'Hand of the Desert', 0.5, 2],
    ['HUM', 'Humberstone ghost town', 1, 2],
    ['LAU', 'Lauca National Park', 1, 2],
    ['ELQ', 'Elqui Valley pisco', 1, 2],
    ['LSE', 'La Serena', 1, 2],
  ],
  lakeDistrict: [
    ['PUC', 'Pucón', 1, 2],
    ['VIL', 'Villarrica volcano', 1, 2],
    ['TER', 'Termas Geométricas', 1, 2],
    ['HUE', 'Huerquehue', 1, 2],
    ['PVR', 'Puerto Varas', 1, 2],
    ['OSO', 'Osorno volcano', 1, 2],
    ['PET', 'Petrohué waterfalls', 1, 2],
    ['LLA', 'Llanquihue German towns', 1, 2],
    ['VDV', 'Valdivia', 1, 2],
  ],
  chiloeAndCarreteraAustral: [
    ['CHI', 'Chiloé wooden churches', 1, 2],
    ['CAS', 'Castro palafitos', 1, 2],
    ['PEN', 'Chiloé penguins', 1, 2],
    ['PUM', 'Pumalín', 1, 2],
    ['MAR', 'Marble Caves', 1, 2],
    ['QUE', 'Queulat hanging glacier', 1, 2],
    ['CAR', 'Carretera Austral', 1, 2],
    ['SRL', 'San Rafael Glacier', 1, 2],
  ],
  patagonia: [
    ['PNT', 'Puerto Natales', 1, 2],
    ['TOR', 'Torres del Paine', 1, 2],
    ['GRE', 'Grey Glacier', 1, 2],
    ['PUQ', 'Punta Arenas', 1, 2],
    ['MAG', 'Magdalena Island penguins', 1, 2],
    ['HOR', 'Cape Horn', 1, 2],
  ],
  islands: [
    ['IPC', 'Easter Island moai', 1, 2],
    ['TON', 'Ahu Tongariki sunrise', 0.5, 2, 'am'],
    ['RAN', 'Rano Raraku quarry', 0.5, 2],
    ['ANA', 'Anakena beach', 0.5, 2],
    ['ORO', 'Orongo', 0.5, 2],
    ['JFE', 'Juan Fernández Islands', 1, 2],
  ],
  food: [
    ['PIS', 'Pisco sour', 0.5, 2, 'pm'],
    ['EMP', 'Empanadas', 0.5, 2],
    ['CUR', 'Curanto', 0.5, 2],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$BUS', 'Overnight bus', 0.5, 2],
    ['$FER', 'Navimag ferry', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
    ['$TRN', 'EFE train', 0.5, 2],
  ],
};

export const links = [
  // Santiago and the centre
  ['SCL', 'PDA'], ['PDA', 'MER'], ['PDA', 'CHA'], ['CHA', 'SCR'], ['SCR', 'COS'], ['SCL', 'MAI'], ['MAI', 'COL'],
  ['CDM', 'SCL'], ['VAL', 'SCL'], ['POR', 'VAL'], ['VAP', 'VIN'], ['VAP', 'SCL'], ['ISN', 'VAP'], ['PIC', 'COL'],
  ['PIS', 'MER'], ['EMP', 'VAP'],
  // the north
  ['ATA', 'MOO'], ['ATA', 'GEY'], ['ATA', 'PIE'], ['ATA', 'CHX'], ['CHX', 'CEJ'], ['STA', 'ATA'], ['ALM', 'ATA'],
  ['PAR', 'HAN'], ['HAN', 'ATA'], ['HUM', 'LAU'], ['ELQ', 'LSE'], ['LSE', 'SCL'], ['PAR', 'LSE'], ['HUM', 'ATA'],
  // the Lake District and Chiloé
  ['PUC', 'VIL'], ['PUC', 'TER'], ['PUC', 'HUE'], ['PVR', 'OSO'], ['OSO', 'PET'], ['PVR', 'LLA'], ['VDV', 'PUC'],
  ['VDV', 'PVR'], ['CHI', 'CAS'], ['CAS', 'PEN'], ['CHI', 'PVR'], ['PUM', 'CHI'], ['CAR', 'PUM'], ['CAR', 'QUE'],
  ['CAR', 'MAR'], ['MAR', 'SRL'], ['PUC', 'SCL'], ['CUR', 'CAS'],
  // Patagonia and the islands
  ['PNT', 'TOR'], ['TOR', 'GRE'], ['PUQ', 'PNT'], ['PUQ', 'MAG'], ['PUQ', 'HOR'], ['CAR', 'PNT'], ['IPC', 'TON'],
  ['IPC', 'RAN'], ['IPC', 'ANA'], ['IPC', 'ORO'], ['IPC', 'SCL'], ['JFE', 'SCL'],
  // transport
  ['$FLT', 'SCL'], ['$FLT', 'ATA'], ['$FLT', 'PUQ'], ['$FLT', 'IPC'], ['$FLT', 'PVR'], ['$FLT', 'LSE'],
  ['$FLT', 'PUC'], ['$FLT', 'JFE'], ['$BUS', 'SCL'], ['$BUS', 'VAP'], ['$BUS', 'LSE'], ['$BUS', 'ATA'],
  ['$BUS', 'PUC'], ['$BUS', 'PVR'], ['$BUS', 'PNT'], ['$FER', 'PVR'], ['$FER', 'CHI'], ['$FER', 'PNT'],
  ['$CAR', 'ATA'], ['$CAR', 'CAR'], ['$CAR', 'PUC'], ['$CAR', 'TOR'], ['$CAR', 'COL'], ['$TRN', 'SCL'],
  ['$TRN', 'COL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
