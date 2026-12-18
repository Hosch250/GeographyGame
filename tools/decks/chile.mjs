// Chile destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Santiago (SCL) is the hub; domestic flights reach the Atacama, Patagonia and Easter Island, and buses and the Carretera Austral cover the long middle.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChileDeck',
  title: 'Chile',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  santiagoAndTheCentre: [
    ['SCL', 'Santiago Airport', 0.5, 1],
    ['PDA', 'Santiago\'s Plaza de Armas', 0.5, 1],
    ['SCR', 'Cerro San Cristóbal', 0.5, 1],
    ['CHA', 'La Chascona', 0.5, 1],
    ['MER', 'Mercado Central', 0.5, 1],
    ['COS', 'Sky Costanera', 0.5, 1, 'pm'],
    ['MAI', 'Maipo Valley wine', 1, 2],
    ['COL', 'Colchagua Valley', 1, 1],
    ['CDM', 'Cajón del Maipo', 1, 2],
    ['VAL', 'Valle Nevado skiing', 1, 1],
    ['POR', 'Portillo', 1, 1],
    ['VAP', 'Valparaíso', 1, 1],
    ['VIN', 'Viña del Mar', 1, 1],
    ['ISN', 'Isla Negra', 1, 1],
    ['PIC', 'Pichilemu surf', 1, 1],
  ],
  north: [
    ['ATA', 'San Pedro de Atacama', 1, 1],
    ['MOO', 'Valle de la Luna', 1, 1],
    ['GEY', 'El Tatio geysers at dawn', 1, 1],
    ['PIE', 'Piedras Rojas and the altiplano lagoons', 1, 1],
    ['CHX', 'Chaxa flamingos', 0.5, 2],
    ['CEJ', 'Laguna Cejar float', 0.5, 2],
    ['STA', 'Atacama stargazing', 0.5, 1, 'pm'],
    ['ALM', 'ALMA observatory', 1, 2],
    ['PAR', 'Paranal observatory', 1, 1],
    ['HAN', 'Hand of the Desert', 0.5, 1],
    ['HUM', 'Humberstone ghost town', 1, 1],
    ['LAU', 'Lauca National Park', 1, 1],
    ['ELQ', 'Elqui Valley pisco', 1, 1],
    ['LSE', 'La Serena', 1, 1],
  ],
  lakeDistrict: [
    ['PUC', 'Pucón', 1, 2],
    ['VIL', 'Villarrica volcano', 1, 1],
    ['TER', 'Termas Geométricas', 1, 1],
    ['HUE', 'Huerquehue', 1, 1],
    ['PVR', 'Puerto Varas', 1, 2],
    ['OSO', 'Osorno volcano', 1, 1],
    ['PET', 'Petrohué waterfalls', 1, 1],
    ['LLA', 'Llanquihue German towns', 1, 1],
    ['VDV', 'Valdivia', 1, 1],
  ],
  chiloeAndCarreteraAustral: [
    ['CHI', 'Chiloé wooden churches', 1, 1],
    ['CAS', 'Castro palafitos', 1, 1],
    ['PEN', 'Chiloé penguins', 1, 1],
    ['PUM', 'Pumalín', 1, 1],
    ['MAR', 'Marble Caves', 1, 1],
    ['QUE', 'Queulat hanging glacier', 1, 1],
    ['CAR', 'Carretera Austral', 1, 1],
    ['SRL', 'San Rafael Glacier', 1, 1],
  ],
  patagonia: [
    ['PNT', 'Puerto Natales', 1, 1],
    ['TOR', 'Torres del Paine', 1, 1],
    ['GRE', 'Grey Glacier', 1, 1],
    ['PUQ', 'Punta Arenas', 1, 1],
    ['MAG', 'Magdalena Island penguins', 1, 1],
    ['HOR', 'Cape Horn', 1, 1],
  ],
  islands: [
    ['IPC', 'Easter Island moai', 1, 1],
    ['TON', 'Ahu Tongariki sunrise', 0.5, 1, 'am'],
    ['RAN', 'Rano Raraku quarry', 0.5, 1],
    ['ANA', 'Anakena beach', 0.5, 1],
    ['ORO', 'Orongo', 0.5, 1],
    ['JFE', 'Juan Fernández Islands', 1, 1],
  ],
  food: [
    ['PIS', 'Pisco sour', 0.5, 1, 'pm'],
    ['EMP', 'Empanadas', 0.5, 1],
    ['CUR', 'Curanto', 0.5, 1],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$BUS', 'Overnight bus', 0.5, 1],
    ['$FER', 'Navimag ferry', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 1],
    ['$TRN', 'EFE train', 0.5, 1],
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

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SCL', 'VAP'], ['COL', 'SCL'], ['LSE', 'SCL'], ['MER', 'SCL'], ['SCL', 'SCR'], ['ATA', 'LSE'], ['SCL', 'VAL'], ['COL', 'VAP'],
  ['SCL', 'VIN'], ['PDA', 'SCL'], ['CHA', 'MER'], ['COS', 'MAI'], ['COL', 'POR'], ['CDM', 'VAP'], ['ISN', 'PIC'], ['ATA', 'MOO'],
  ['ATA', 'GEY'], ['CHX', 'LSE'], ['PDA', 'SCR'], ['CHA', 'SCL'], ['MER', 'VAL'], ['COS', 'POR'], ['MAI', 'VAP'], ['COL', 'VIN'],
  ['CDM', 'ISN'], ['ATA', 'PIE'], ['CEJ', 'STA'], ['ALM', 'PAR'], ['HAN', 'HUM'], ['LAU', 'LSE'], ['PDA', 'PIC'], ['ATA', 'ELQ'],
  ['SCR', 'VAL'], ['CHA', 'COS'], ['MER', 'POR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
