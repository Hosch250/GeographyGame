// Bolivia destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// La Paz (LPB) is the hub; overnight buses and domestic flights reach Uyuni, Sucre and the lowlands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BoliviaDeck',
  title: 'Bolivia',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 5.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  laPaz: [
    ['LPB', 'El Alto Airport', 0.5, 2],
    ['WIT', 'Witches\' Market', 0.5, 2],
    ['TEL', 'Mi Teleférico', 0.5, 2],
    ['CHO', 'Cholita wrestling', 0.5, 2, 'pm'],
    ['PMU', 'Plaza Murillo', 0.5, 2],
    ['MOO', 'Valle de la Luna', 0.5, 2],
    ['DEA', 'Death Road by bike', 1, 2],
    ['CHA', 'Chacaltaya', 1, 2],
    ['HUA', 'Huayna Potosí', 1, 2],
    ['TIW', 'Tiwanaku', 1, 2],
    ['COR', 'Coroico', 1, 2],
  ],
  lakeTiticaca: [
    ['COP', 'Copacabana', 1, 2],
    ['SOL', 'Isla del Sol', 1, 2],
    ['LUN', 'Isla de la Luna', 1, 2],
    ['SOR', 'Sorata', 1, 2],
  ],
  uyuniAndTheSouthwest: [
    ['UYU', 'Salar de Uyuni', 1, 3],
    ['MIR', 'Salt flat mirror at sunset', 0.5, 2, 'pm'],
    ['TRA', 'Train cemetery', 0.5, 2],
    ['INC', 'Isla Incahuasi cacti', 0.5, 2],
    ['COL', 'Laguna Colorada flamingos', 1, 2],
    ['VER', 'Laguna Verde', 1, 2],
    ['SDM', 'Sol de Mañana geysers', 1, 2],
    ['ARB', 'Árbol de Piedra', 0.5, 2],
    ['DAL', 'Salvador Dalí Desert', 1, 2],
    ['POL', 'Polques hot springs', 0.5, 2],
    ['TUP', 'Tupiza canyons on horseback', 1, 3],
    ['SAL', 'Salt hotel night', 0.5, 2, 'pm'],
  ],
  potosiAndSucre: [
    ['POT', 'Potosí silver mines', 1, 3],
    ['CDM', 'Casa de la Moneda', 0.5, 2],
    ['SUC', 'Sucre\'s white city', 1, 3],
    ['REC', 'Recoleta viewpoint', 0.5, 2, 'pm'],
    ['DIN', 'Dinosaur footprints', 0.5, 2],
    ['TAR', 'Tarabuco market', 1, 2],
    ['MAR', 'Maragua crater', 1, 2],
  ],
  cochabambaAndTheCentre: [
    ['CBB', 'Cochabamba Cristo de la Concordia', 1, 3],
    ['TOR', 'Torotoro dinosaur canyons', 1, 2],
    ['INA', 'Incallajta', 1, 2],
    ['ORU', 'Oruro Carnival', 1, 2],
    ['SAJ', 'Sajama', 1, 2],
  ],
  lowlands: [
    ['SCZ', 'Santa Cruz', 1, 3],
    ['SAM', 'Samaipata and El Fuerte', 1, 2],
    ['AMB', 'Amboró cloud forest', 1, 3],
    ['JES', 'Jesuit missions of Chiquitos', 1, 3],
    ['RUR', 'Rurrenabaque', 1, 3],
    ['MAD', 'Madidi jungle', 1, 2],
    ['PAM', 'Pampas wildlife tour', 1, 2],
    ['NKM', 'Noel Kempff Mercado', 1, 2],
  ],
  south: [
    ['TJA', 'Tarija wine', 1, 2],
    ['SIN', 'Singani tasting', 0.5, 2],
  ],
  food: [
    ['SLT', 'Salteñas', 0.5, 2, 'am'],
    ['API', 'Api morado', 0.5, 2, 'am'],
  ],
  transport: [
    ['$FLT', 'BoA domestic flight', 0.5, 3],
    ['$BUS', 'Overnight bus', 0.5, 3],
    ['$JEE', 'Salt flat 4x4', 0.5, 2],
    ['$CAB', 'Teleférico', 0.5, 2],
    ['$TRN', 'Uyuni train', 0.5, 2],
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
  ['$FLT', 'LPB'], ['$FLT', 'UYU'], ['$FLT', 'SUC'], ['$FLT', 'SCZ'], ['$FLT', 'RUR'], ['$FLT', 'TJA'],
  ['$FLT', 'CBB'], ['$BUS', 'LPB'], ['$BUS', 'UYU'], ['$BUS', 'POT'], ['$BUS', 'SUC'], ['$BUS', 'ORU'],
  ['$BUS', 'CBB'], ['$BUS', 'COP'], ['$BUS', 'TUP'], ['$JEE', 'UYU'], ['$JEE', 'COL'], ['$JEE', 'VER'],
  ['$JEE', 'SDM'], ['$JEE', 'TUP'], ['$CAB', 'LPB'], ['$CAB', 'TEL'], ['$CAB', 'WIT'], ['$CAB', 'MOO'],
  ['$TRN', 'ORU'], ['$TRN', 'UYU'], ['$TRN', 'TUP'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TUP', 'UYU'], ['LPB', 'WIT'], ['UYU', 'VER'], ['COL', 'UYU'], ['LPB', 'TEL'], ['SDM', 'UYU'], ['LPB', 'PMU'], ['MIR', 'TUP'],
  ['LPB', 'MOO'], ['TRA', 'UYU'], ['INC', 'TUP'], ['LPB', 'TIW'], ['COL', 'TUP'], ['ARB', 'UYU'], ['COR', 'LPB'], ['SDM', 'VER'],
  ['DAL', 'UYU'], ['POL', 'TUP'], ['TEL', 'WIT'], ['MIR', 'SAL'], ['CHO', 'LPB'], ['PMU', 'WIT'], ['MOO', 'TIW'], ['DEA', 'HUA'],
  ['CHA', 'COR'], ['TRA', 'VER'], ['INC', 'UYU'], ['COL', 'SDM'], ['ARB', 'DAL'], ['POL', 'SAL'], ['TRA', 'TUP'], ['LPB', 'RUR'],
  ['TEL', 'TIW'], ['CHO', 'WIT'], ['MOO', 'PMU'], ['CHA', 'DEA'], ['COR', 'HUA'], ['MIR', 'UYU'], ['INC', 'VER'], ['COL', 'DAL'],
  ['SDM', 'TUP'], ['ARB', 'POL'], ['POT', 'SUC'], ['INC', 'SAL'], ['SAM', 'SCZ'], ['LPB', 'ORU'], ['CHO', 'TEL'], ['PMU', 'TIW'],
  ['MOO', 'WIT'], ['CHA', 'HUA'], ['COR', 'DEA'], ['MIR', 'TRA'], ['COL', 'VER'], ['ARB', 'SDM'], ['DAL', 'POL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
