// Chile destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Santiago (SCL) is the hub; domestic flights reach the Atacama, Patagonia and Easter Island, and buses and the Carretera Austral cover the long middle.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChileDeck',
  title: 'Chile',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  santiagoAndTheCentre: [
    ['SCL', 'Santiago Airport', 0.5, 2],
    ['PDA', 'Santiago\'s Plaza de Armas', 0.5, 1],
    ['SCR', 'Cerro San Cristóbal', 0.5, 1],
    ['CHA', 'La Chascona', 0.5, 1],
    ['MER', 'Mercado Central', 0.5, 2],
    ['COS', 'Sky Costanera', 0.5, 1, 'pm'],
    ['MAI', 'Maipo Valley wine', 1, 1],
    ['COL', 'Colchagua Valley', 1, 2],
    ['CDM', 'Cajón del Maipo', 1, 1],
    ['VAL', 'Valle Nevado skiing', 1, 1],
    ['POR', 'Portillo', 1, 1],
    ['VAP', 'Valparaíso', 1, 2],
    ['VIN', 'Viña del Mar', 1, 1],
    ['ISN', 'Isla Negra', 1, 1],
    ['PIC', 'Pichilemu surf', 1, 1],
    ['MON', 'La Moneda Palace', 0.5, 1],
    ['CSB', 'Casablanca Valley wine', 0.5, 1],
    ['BEL', 'Barrio Bellavista', 0.5, 2],
    ['MPC', 'Museum of Pre-Columbian Art', 0.5, 1],
    ['MMD', 'Museum of Memory and Human Rights', 0.5, 1],
    ['SLU', 'Cerro Santa Lucía', 0.5, 1],
    ['VAF', 'Valparaíso funiculars', 0.5, 1],
    ['CYT', 'Concha y Toro winery', 0.5, 1],
  ],
  north: [
    ['ATA', 'San Pedro de Atacama', 1, 1],
    ['MOO', 'Valle de la Luna', 1, 1],
    ['GEY', 'El Tatio geysers at dawn', 1, 1],
    ['PIE', 'Piedras Rojas and the altiplano lagoons', 1, 1],
    ['CHX', 'Chaxa flamingos', 0.5, 1],
    ['CEJ', 'Laguna Cejar float', 0.5, 1],
    ['STA', 'Atacama stargazing', 0.5, 1, 'pm'],
    ['ALM', 'ALMA observatory', 1, 1],
    ['PAR', 'Paranal observatory', 1, 1],
    ['HAN', 'Hand of the Desert', 0.5, 1],
    ['HUM', 'Humberstone ghost town', 1, 1],
    ['LAU', 'Lauca National Park', 1, 1],
    ['ELQ', 'Elqui Valley pisco', 1, 1],
    ['LSE', 'La Serena', 1, 1],
    ['ARI', 'Arica and the Chinchorro mummies', 1, 1],
    ['IQQ', 'Iquique and Cavancha beach', 0.5, 1],
    ['VDA', 'Valle del Arcoíris', 0.5, 1],
    ['PUR', 'Puritama hot springs', 0.5, 1],
    ['CHU', 'Chuquicamata copper mine', 1, 1],
    ['PNA', 'Pan de Azúcar National Park', 1, 1],
  ],
  lakeDistrict: [
    ['PUC', 'Pucón', 1, 1],
    ['VIL', 'Villarrica volcano', 1, 1],
    ['TER', 'Termas Geométricas', 1, 1],
    ['HUE', 'Huerquehue', 1, 1],
    ['PVR', 'Puerto Varas', 1, 1],
    ['OSO', 'Osorno volcano', 1, 1],
    ['PET', 'Petrohué waterfalls', 1, 1],
    ['LLA', 'Llanquihue German towns', 1, 1],
    ['VDV', 'Valdivia', 1, 1],
    ['FRU', 'Frutillar\'s Teatro del Lago', 0.5, 1],
    ['HUI', 'Huilo-Huilo reserve', 1, 1],
    ['TDS', 'Lake Todos los Santos boat', 0.5, 1],
    ['CGL', 'Conguillío National Park', 1, 1],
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
    ['COY', 'Coyhaique', 0.5, 1],
    ['MUE', 'Muelle de las Almas', 0.5, 1],
    ['CEC', 'Cerro Castillo trek', 1, 1],
  ],
  patagonia: [
    ['PNT', 'Puerto Natales', 1, 1],
    ['TOR', 'Torres del Paine', 1, 1],
    ['GRE', 'Grey Glacier', 1, 1],
    ['PUQ', 'Punta Arenas', 1, 1],
    ['MAG', 'Magdalena Island penguins', 1, 1],
    ['HOR', 'Cape Horn', 1, 1],
    ['MIL', 'Milodon Cave', 0.5, 1],
    ['FBU', 'Fuerte Bulnes', 0.5, 1],
    ['PWI', 'Puerto Williams and the Dientes de Navarino', 1, 1],
  ],
  islands: [
    ['IPC', 'Easter Island moai', 1, 1],
    ['TON', 'Ahu Tongariki sunrise', 0.5, 2, 'am'],
    ['RAN', 'Rano Raraku quarry', 0.5, 1],
    ['ANA', 'Anakena beach', 0.5, 1],
    ['ORO', 'Orongo', 0.5, 1],
    ['JFE', 'Juan Fernández Islands', 1, 1],
    ['PPA', 'Puna Pau topknot quarry', 0.5, 1],
    ['AKV', 'Ahu Akivi', 0.5, 1],
  ],
  food: [
    ['PIS', 'Pisco sour', 0.5, 1, 'pm'],
    ['EMP', 'Empanadas', 0.5, 1],
    ['CUR', 'Curanto', 0.5, 1],
  ],
  transport: [
    ['$BUS', 'Overnight bus', 0.5, 1],
    ['$FER', 'Navimag ferry', 0.5, 1],
    ['$TRN', 'EFE train', 0.5, 1],
    ['$FCA', 'Flight Santiago–Calama', 0.5, 1],
    ['$FPA', 'Flight Santiago–Puerto Montt–Punta Arenas', 0.5, 1],
    ['$FEI', 'Flight to Easter Island', 0.5, 1],
    ['$CAU', 'Carretera Austral drive', 0.5, 2],
    ['$R5B', 'Overnight bus up Ruta 5', 0.5, 1],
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
  ['$BUS', 'SCL'], ['$BUS', 'VAP'], ['$BUS', 'LSE'], ['$BUS', 'ATA'],
  ['$BUS', 'PUC'], ['$BUS', 'PVR'], ['$BUS', 'PNT'], ['$FER', 'PVR'], ['$FER', 'CHI'], ['$FER', 'PNT'],
  ['$TRN', 'SCL'],
  ['$TRN', 'COL'],
  // retune: transport lines and new links
  ['$FCA', 'SCL'], ['$FCA', 'ATA'], ['$FPA', 'SCL'], ['$FPA', 'PVR'], ['$FPA', 'PUQ'], ['$FEI', 'SCL'], ['$FEI', 'IPC'],
  ['$CAU', 'lakeDistrict'], ['$CAU', 'chiloeAndCarreteraAustral'], ['$R5B', 'ATA'], ['$R5B', 'HUM'], ['$R5B', 'LSE'], ['$R5B', 'ARI'], ['$R5B', 'IQQ'],
  // retune: transport lines and new links
  ['PVR', 'CAS'], ['PVR', 'PUM'],
];
// Links that do not hold: balance.mjs cuts and the far sides of spread-out areas.
// Links that do not hold: the far sides of spread-out areas.
// Links that do not hold: the far sides of spread-out areas.
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ATA', 'HUM'], ['ATA', 'LAU'], ['ATA', 'ELQ'], ['ATA', 'LSE'], ['ATA', 'ARI'], ['ATA', 'IQQ'], ['MOO', 'HUM'], ['MOO', 'LAU'],
  ['MOO', 'ELQ'], ['MOO', 'LSE'], ['MOO', 'ARI'], ['MOO', 'IQQ'], ['GEY', 'HUM'], ['GEY', 'LAU'], ['GEY', 'ELQ'], ['GEY', 'LSE'],
  ['GEY', 'ARI'], ['GEY', 'IQQ'], ['PIE', 'HUM'], ['PIE', 'LAU'], ['PIE', 'ELQ'], ['PIE', 'LSE'], ['PIE', 'ARI'], ['PIE', 'IQQ'],
  ['CHX', 'HUM'], ['CHX', 'LAU'], ['CHX', 'ELQ'], ['CHX', 'LSE'], ['CHX', 'ARI'], ['CHX', 'IQQ'], ['CEJ', 'HUM'], ['CEJ', 'LAU'],
  ['CEJ', 'ELQ'], ['CEJ', 'LSE'], ['CEJ', 'ARI'], ['CEJ', 'IQQ'], ['STA', 'HUM'], ['STA', 'LAU'], ['STA', 'ELQ'], ['STA', 'LSE'],
  ['STA', 'ARI'], ['STA', 'IQQ'], ['ALM', 'HUM'], ['ALM', 'LAU'], ['ALM', 'ELQ'], ['ALM', 'LSE'], ['ALM', 'ARI'], ['ALM', 'IQQ'],
  ['VDA', 'HUM'], ['VDA', 'LAU'], ['VDA', 'ELQ'], ['VDA', 'LSE'], ['VDA', 'ARI'], ['VDA', 'IQQ'], ['VDA', 'PNA'], ['PUR', 'HUM'],
  ['PUR', 'LAU'], ['PUR', 'ELQ'], ['PUR', 'LSE'], ['PUR', 'ARI'], ['PUR', 'IQQ'], ['PUR', 'PNA'], ['CHU', 'HUM'], ['CHU', 'LAU'],
  ['CHU', 'ELQ'], ['CHU', 'LSE'], ['CHU', 'ARI'], ['CHU', 'IQQ'], ['CHU', 'PNA'], ['PNA', 'ATA'], ['PNA', 'MOO'], ['PNA', 'GEY'],
  ['PNA', 'PIE'], ['PNA', 'CHX'], ['PNA', 'CEJ'], ['PNA', 'STA'], ['PNA', 'ALM'], ['PNA', 'HUM'], ['PNA', 'LAU'], ['PNA', 'ARI'],
  ['PNA', 'IQQ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
