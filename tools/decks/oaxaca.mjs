// Oaxaca destination deck (Grand Tour plan). City deck under Mexico. Not balanced yet.
// Oaxaca Airport (OAX) and the ADO station are the hubs; colectivos run the valleys, mountain vans wind down to the coast, and small planes hop over the Sierra.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'OaxacaDeck',
  title: 'Oaxaca',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 5.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centro: [
    ['ZOC', 'Zócalo', 0.5, 3],
    ['SDO', 'Santo Domingo church', 0.5, 2],
    ['CUL', 'Museum of Oaxacan Cultures', 0.5, 2],
    ['ETH', 'Ethnobotanical Garden', 0.5, 2, 'am'],
    ['ALC', 'Andador Macedonio Alcalá', 0.5, 2],
    ['CAT', 'Oaxaca Cathedral', 0.5, 2],
    ['SOL', 'Basílica de la Soledad', 0.5, 2],
    ['MAC', 'MACO contemporary art', 0.5, 2],
    ['TAM', 'Rufino Tamayo Museum', 0.5, 2],
    ['TEX', 'Textile Museum', 0.5, 2],
    ['IAG', 'IAGO graphic arts', 0.5, 2],
    ['JAL', 'Jalatlaco street art', 0.5, 2],
    ['XOC', 'Xochimilco neighbourhood', 0.5, 2],
    ['FOR', 'Cerro del Fortín', 0.5, 2],
    ['GUE', 'Guelaguetza festival', 1, 2],
    ['DOD', 'Day of the Dead', 0.5, 2, 'pm'],
    ['CAL', 'Calenda parade', 0.5, 2, 'pm'],
  ],
  marketsAndFood: [
    ['MBJ', 'Mercado Benito Juárez', 0.5, 2, 'am'],
    ['MDN', 'Mercado 20 de Noviembre smoke alley', 0.5, 2],
    ['ABA', 'Central de Abasto', 0.5, 2, 'am'],
    ['MOL', 'Mole tasting', 0.5, 2],
    ['TLA', 'Tlayudas at night', 0.5, 2, 'pm'],
    ['CHO', 'Hot chocolate at Mayordomo', 0.5, 2],
    ['CHA', 'Chapulines', 0.5, 2],
    ['MEZ', 'Mezcal bar', 0.5, 2, 'pm'],
    ['COO', 'Oaxacan cooking class', 0.5, 2],
  ],
  valleyRuins: [
    ['MAL', 'Monte Albán', 0.5, 2, 'am'],
    ['MIT', 'Mitla', 0.5, 2],
    ['YAG', 'Yagul', 0.5, 2],
    ['LAM', 'Lambityeco', 0.5, 2],
    ['ATZ', 'Atzompa ruins', 0.5, 2],
  ],
  craftVillages: [
    ['TEO', 'Teotitlán del Valle rugs', 0.5, 2],
    ['ARR', 'San Bartolo Coyotepec black pottery', 0.5, 2],
    ['ALE', 'San Martín Tilcajete alebrijes', 0.5, 2],
    ['OCO', 'Ocotlán market', 0.5, 2],
    ['TLC', 'Tlacolula Sunday market', 0.5, 2, 'am'],
    ['SAN', 'Santa María del Tule tree', 0.5, 2],
    ['MZP', 'Mezcal palenque in Santiago Matatlán', 0.5, 2],
  ],
  mountainsAndSprings: [
    ['HIE', 'Hierve el Agua', 1, 2],
    ['PUE', 'Pueblos Mancomunados hike', 1, 2],
    ['CUA', 'Cuajimoloyas zip line', 0.5, 2],
    ['SJE', 'San José del Pacífico', 1, 2],
    ['APO', 'Apoala canyon', 1, 2],
  ],
  coast: [
    ['PES', 'Puerto Escondido', 1, 2],
    ['MAZ', 'Mazunte turtles', 1, 2],
    ['ZIP', 'Zipolite', 1, 2],
    ['HUA', 'Huatulco bays', 1, 2],
    ['CHC', 'Chacahua lagoon', 1, 2],
    ['BIO', 'Bioluminescent lagoon', 0.5, 2, 'pm'],
    ['OAX', 'Oaxaca Airport', 0.5, 2],
  ],
  transport: [
    ['$COL', 'Colectivo taxi', 0.5, 2],
    ['$ADO', 'ADO bus', 0.5, 2],
    ['$VAN', 'Mountain van to the coast', 0.5, 2],
    ['$FLT', 'Small-plane flight to the coast', 0.5, 2],
  ],
};

export const links = [
  // the Centro
  ['ZOC', 'CAT'], ['CAT', 'ALC'], ['ALC', 'SDO'], ['SDO', 'CUL'], ['SDO', 'ETH'], ['ALC', 'MAC'], ['SDO', 'IAG'],
  ['ZOC', 'TAM'], ['TAM', 'TEX'], ['TEX', 'SOL'], ['SOL', 'ZOC'], ['SDO', 'JAL'], ['JAL', 'XOC'], ['SOL', 'FOR'],
  ['FOR', 'GUE'], ['DOD', 'ZOC'], ['CAL', 'ALC'],
  // markets and food
  ['ZOC', 'MBJ'], ['MBJ', 'MDN'], ['MDN', 'ABA'], ['MOL', 'MBJ'], ['TLA', 'MDN'], ['CHO', 'MDN'], ['CHA', 'MBJ'],
  ['MEZ', 'ALC'], ['COO', 'ABA'],
  // the valley ruins
  ['FOR', 'MAL'], ['MAL', 'ATZ'], ['ZOC', 'SAN'], ['SAN', 'TLC'], ['TLC', 'LAM'], ['LAM', 'YAG'], ['YAG', 'MIT'],
  ['ATZ', 'ARR'],
  // the craft villages
  ['SAN', 'TEO'], ['TEO', 'TLC'], ['MIT', 'MZP'], ['MZP', 'HIE'], ['ABA', 'ARR'], ['ARR', 'ALE'], ['ALE', 'OCO'],
  ['OCO', 'OAX'], ['OAX', 'ARR'],
  // the mountains and springs
  ['HIE', 'PUE'], ['PUE', 'CUA'], ['TEO', 'PUE'], ['OCO', 'SJE'], ['APO', 'ATZ'],
  // the coast
  ['SJE', 'PES'], ['PES', 'CHC'], ['CHC', 'BIO'], ['PES', 'ZIP'], ['ZIP', 'MAZ'], ['MAZ', 'HUA'],
  // transport
  ['$COL', 'ZOC'], ['$COL', 'TLC'], ['$COL', 'MIT'], ['$COL', 'TEO'], ['$COL', 'OCO'], ['$COL', 'ARR'],
  ['$COL', 'SAN'], ['$ADO', 'ZOC'], ['$ADO', 'PES'], ['$ADO', 'HUA'], ['$VAN', 'ZOC'], ['$VAN', 'SJE'],
  ['$VAN', 'PES'], ['$VAN', 'MAZ'], ['$FLT', 'OAX'], ['$FLT', 'PES'], ['$FLT', 'HUA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
