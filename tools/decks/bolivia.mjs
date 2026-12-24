// Bolivia destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// La Paz (LPB) is the hub; overnight buses and domestic flights reach Uyuni, Sucre and the lowlands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BoliviaDeck',
  title: 'Bolivia',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.71, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  laPaz: [
    ['LPB', 'El Alto Airport', 0.5, 2],
    ['WIT', 'Witches\' Market', 0.5, 1],
    ['TEL', 'Mi Teleférico', 0.5, 1],
    ['CHO', 'Cholita wrestling', 0.5, 1, 'pm'],
    ['PMU', 'Plaza Murillo', 0.5, 1],
    ['MOO', 'Valle de la Luna', 0.5, 1],
    ['DEA', 'Death Road by bike', 1, 1],
    ['CHA', 'Chacaltaya', 1, 1],
    ['HUA', 'Huayna Potosí', 1, 1],
    ['TIW', 'Tiwanaku', 1, 1],
    ['COR', 'Coroico', 1, 1],
    ['SFC', 'San Francisco church', 0.5, 1],
    ['VAN', 'Valle de las Ánimas', 0.5, 1],
    ['KIL', 'Killi Killi lookout', 0.5, 1],
  ],
  lakeTiticaca: [
    ['COP', 'Copacabana', 1, 1],
    ['SOL', 'Isla del Sol', 1, 1],
    ['LUN', 'Isla de la Luna', 1, 1],
    ['SOR', 'Sorata', 1, 1],
    ['CCA', 'Cerro Calvario at sunset', 0.5, 1, 'pm'],
  ],
  uyuniAndTheSouthwest: [
    ['UYU', 'Salar de Uyuni', 1, 2],
    ['MIR', 'Salt flat mirror at sunset', 0.5, 1, 'pm'],
    ['TRA', 'Train cemetery', 0.5, 1],
    ['INC', 'Isla Incahuasi cacti', 0.5, 1],
    ['COL', 'Laguna Colorada flamingos', 1, 2],
    ['VER', 'Laguna Verde', 1, 2],
    ['SDM', 'Sol de Mañana geysers', 1, 2],
    ['ARB', 'Árbol de Piedra', 0.5, 2],
    ['DAL', 'Salvador Dalí Desert', 1, 1],
    ['POL', 'Polques hot springs', 0.5, 1],
    ['TUP', 'Tupiza canyons on horseback', 1, 2],
    ['SAL', 'Salt hotel night', 0.5, 1, 'pm'],
    ['CLC', 'Colchani salt cooperative', 0.5, 1],
    ['HED', 'Laguna Hedionda', 0.5, 1],
    ['VRO', 'Valle de Rocas', 0.5, 1],
    ['PUL', 'Pulacayo ghost town', 0.5, 1],
  ],
  potosiAndSucre: [
    ['POT', 'Potosí silver mines', 1, 1],
    ['CDM', 'Casa de la Moneda', 0.5, 1],
    ['SUC', 'Sucre\'s white city', 1, 1],
    ['REC', 'Recoleta viewpoint', 0.5, 1, 'pm'],
    ['DIN', 'Dinosaur footprints', 0.5, 1],
    ['TAR', 'Tarabuco market', 1, 1],
    ['MAR', 'Maragua crater', 1, 1],
    ['OJO', 'Ojos del Inca hot lake', 0.5, 1],
    ['GLO', 'Castillo de la Glorieta', 0.5, 1],
  ],
  cochabambaAndTheCentre: [
    ['CBB', 'Cochabamba Cristo de la Concordia', 1, 1],
    ['TOR', 'Torotoro dinosaur canyons', 1, 1],
    ['INA', 'Incallajta', 1, 1],
    ['ORU', 'Oruro Carnival', 1, 1],
    ['SAJ', 'Sajama', 1, 1],
    ['CAN', 'La Cancha market', 0.5, 1],
    ['MAC', 'Parque Machía', 0.5, 1],
  ],
  lowlands: [
    ['SCZ', 'Santa Cruz', 1, 1],
    ['SAM', 'Samaipata and El Fuerte', 1, 1],
    ['AMB', 'Amboró cloud forest', 1, 1],
    ['JES', 'Jesuit missions of Chiquitos', 1, 1],
    ['RUR', 'Rurrenabaque', 1, 1],
    ['MAD', 'Madidi jungle', 1, 1],
    ['PAM', 'Pampas wildlife tour', 1, 1],
    ['NKM', 'Noel Kempff Mercado', 1, 1],
    ['GUE', 'Biocentro Güembé', 0.5, 1],
    ['LOM', 'Lomas de Arena dunes', 0.5, 1],
    ['TRI', 'Trinidad and the Mamoré', 0.5, 1],
  ],
  south: [
    ['TJA', 'Tarija wine', 1, 1],
    ['SIN', 'Singani tasting', 0.5, 1],
  ],
  food: [
    ['SLT', 'Salteñas', 0.5, 1, 'am'],
    ['API', 'Api morado', 0.5, 1, 'am'],
    ['MAN', 'Sopa de maní lunch', 0.5, 1],
  ],
  transport: [
    ['$JEE', 'Salt flat 4x4', 0.5, 1],
    ['$CAB', 'Teleférico', 0.5, 1],
    ['$TRN', 'Uyuni train', 0.5, 1],
    ['$FLU', 'Flight La Paz–Uyuni', 0.5, 1],
    ['$FLR', 'Flight La Paz–Rurrenabaque', 0.5, 1],
    ['$FST', 'Flight Santa Cruz–Sucre–Tarija', 0.5, 1],
    ['$BLO', 'Bus La Paz–Oruro–Uyuni', 0.5, 2],
    ['$BUP', 'Bus Uyuni–Potosí', 0.5, 2],
    ['$BCO', 'Bus to Copacabana', 0.5, 2],
  ],
};

export const links = [
  // La Paz and Lake Titicaca
  ['LPB', 'TEL'], ['TEL', 'WIT'], ['TEL', 'CHO'], ['WIT', 'PMU'], ['TEL', 'MOO'], ['LPB', 'DEA'], ['DEA', 'COR'],
  ['LPB', 'CHA'], ['CHA', 'HUA'], ['LPB', 'TIW'], ['TIW', 'COP'], ['COP', 'SOL'], ['SOL', 'LUN'], ['COP', 'SOR'],
  ['SOR', 'COR'], ['SLT', 'WIT'], ['API', 'PMU'],
  // Uyuni and the southwest
  ['UYU', 'MIR'], ['UYU', 'TRA'], ['UYU', 'INC'], ['UYU', 'SAL'], ['UYU', 'COL'], ['COL', 'ARB'], ['COL', 'SDM'],
  ['SDM', 'POL'], ['POL', 'VER'], ['VER', 'DAL'], ['UYU', 'TUP'], ['ORU', 'UYU'],
  // Potosí, Sucre and the centre
  ['POT', 'CDM'], ['POT', 'UYU'], ['POT', 'SUC'], ['SUC', 'REC'], ['SUC', 'DIN'], ['SUC', 'TAR'], ['TAR', 'MAR'],
  ['LPB', 'ORU'], ['ORU', 'SAJ'], ['SAJ', 'LPB'], ['ORU', 'CBB'], ['CBB', 'TOR'], ['CBB', 'INA'], ['TJA', 'SIN'],
  ['TJA', 'TUP'], ['TJA', 'POT'],
  // the lowlands
  ['CBB', 'SCZ'], ['SCZ', 'SAM'], ['SAM', 'AMB'], ['SCZ', 'JES'], ['JES', 'NKM'], ['LPB', 'RUR'], ['RUR', 'MAD'],
  ['RUR', 'PAM'], ['SAM', 'SUC'],
  // transport
  
  ['$JEE', 'UYU'], ['$JEE', 'COL'], ['$JEE', 'VER'],
  ['$JEE', 'SDM'], ['$JEE', 'TUP'], ['$CAB', 'LPB'], ['$CAB', 'TEL'], ['$CAB', 'WIT'], ['$CAB', 'MOO'],
  ['$TRN', 'ORU'], ['$TRN', 'UYU'], ['$TRN', 'TUP'],
  // retune: transport lines and new links
  ['$FLU', 'LPB'], ['$FLU', 'UYU'], ['$FLR', 'LPB'], ['$FLR', 'RUR'], ['$FST', 'SCZ'], ['$FST', 'SUC'], ['$FST', 'TJA'],
  ['$BLO', 'laPaz'], ['$BLO', 'cochabambaAndTheCentre'], ['$BLO', 'uyuniAndTheSouthwest'], ['$BUP', 'uyuniAndTheSouthwest'], ['$BUP', 'potosiAndSucre'], ['$BCO', 'laPaz'], ['$BCO', 'lakeTiticaca'],
];
// Links that do not hold: the far sides of spread-out areas.
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['RUR', 'SCZ'], ['RUR', 'SAM'], ['RUR', 'AMB'], ['RUR', 'JES'], ['RUR', 'NKM'], ['RUR', 'GUE'], ['RUR', 'LOM'], ['MAD', 'SCZ'],
  ['MAD', 'SAM'], ['MAD', 'AMB'], ['MAD', 'JES'], ['MAD', 'NKM'], ['MAD', 'GUE'], ['MAD', 'LOM'], ['PAM', 'SCZ'], ['PAM', 'SAM'],
  ['PAM', 'AMB'], ['PAM', 'JES'], ['PAM', 'NKM'], ['PAM', 'GUE'], ['PAM', 'LOM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
