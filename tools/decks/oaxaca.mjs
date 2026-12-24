// Oaxaca destination deck (Grand Tour plan). City deck under Mexico. Not balanced yet.
// Oaxaca Airport (OAX) and the ADO station are the hubs; colectivos run the valleys, mountain vans wind down to the coast, and small planes hop over the Sierra.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'OaxacaDeck',
  title: 'Oaxaca',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.01, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centro: [
    ['ZOC', 'Zócalo', 0.5, 2],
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
    ['GUE', 'Guelaguetza festival', 1, 1],
    ['DOD', 'Day of the Dead', 0.5, 2, 'pm'],
    ['CAL', 'Calenda parade', 0.5, 2, 'pm'],
    ['CAR', 'Carmen Alto church', 0.5, 2],
    ['TRA', 'Teatro Macedonio Alcalá', 0.5, 2],
  ],
  marketsAndFood: [
    ['MBJ', 'Mercado Benito Juárez', 0.5, 1, 'am'],
    ['MDN', 'Mercado 20 de Noviembre smoke alley', 0.5, 2],
    ['ABA', 'Central de Abasto', 0.5, 1, 'am'],
    ['MOL', 'Mole tasting', 0.5, 2],
    ['TLA', 'Tlayudas at night', 0.5, 1, 'pm'],
    ['CHO', 'Hot chocolate at Mayordomo', 0.5, 2],
    ['CHA', 'Chapulines', 0.5, 2],
    ['MEZ', 'Mezcal bar', 0.5, 1, 'pm'],
    ['COO', 'Oaxacan cooking class', 0.5, 2],
    ['MEM', 'Memelas for breakfast', 0.5, 2],
    ['NIE', 'Nieve at the Soledad', 0.5, 2],
  ],
  valleyRuins: [
    ['MAL', 'Monte Albán', 0.5, 1, 'am'],
    ['MIT', 'Mitla', 0.5, 2],
    ['YAG', 'Yagul', 0.5, 1],
    ['LAM', 'Lambityeco', 0.5, 1],
    ['ATZ', 'Atzompa ruins', 0.5, 2],
    ['DAI', 'Dainzú', 0.5, 1],
    ['ZAA', 'Zaachila', 0.5, 1],
  ],
  craftVillages: [
    ['TEO', 'Teotitlán del Valle rugs', 0.5, 2],
    ['ARR', 'San Bartolo Coyotepec black pottery', 0.5, 2],
    ['ALE', 'San Martín Tilcajete alebrijes', 0.5, 2],
    ['OCO', 'Ocotlán market', 0.5, 2],
    ['TLC', 'Tlacolula Sunday market', 0.5, 1, 'am'],
    ['SAN', 'Santa María del Tule tree', 0.5, 2],
    ['MZP', 'Mezcal palenque in Santiago Matatlán', 0.5, 2],
    ['ATZ2', 'Atzompa green pottery', 0.5, 2],
    ['SIT', 'San Antonino flower embroidery', 0.5, 1],
  ],
  mountainsAndSprings: [
    ['HIE', 'Hierve el Agua', 1, 1],
    ['PUE', 'Pueblos Mancomunados hike', 1, 1],
    ['CUA', 'Cuajimoloyas zip line', 0.5, 1],
    ['SJE', 'San José del Pacífico', 1, 1],
    ['APO', 'Apoala canyon', 1, 1],
  ],
  coast: [
    ['PES', 'Puerto Escondido', 1, 2],
    ['MAZ', 'Mazunte turtles', 1, 2],
    ['ZIP', 'Zipolite', 1, 1],
    ['HUA', 'Huatulco bays', 1, 1],
    ['CHC', 'Chacahua lagoon', 1, 1],
    ['BIO', 'Bioluminescent lagoon', 0.5, 1, 'pm'],
    ['OAX', 'Oaxaca Airport', 0.5, 1],
    ['SAL', 'Salina Cruz and the Isthmus', 1, 1],
  ],
  transport: [
    ['$WLK', 'Andador walking', 0.5, 2],
    ['$COL', 'Colectivo east to Tlacolula', 0.5, 1],
    ['$COS', 'Colectivo south to Ocotlán', 0.5, 1],
    ['$MAB', 'Monte Albán shuttle', 0.5, 1],
    ['$HIE', 'Van to Hierve el Agua', 0.5, 1],
    ['$SNT', 'Van to the Sierra Norte', 0.5, 1],
    ['$APO', 'Van to the Mixteca', 0.5, 1],
    ['$VAN', 'Van over the Sierra Sur', 0.5, 1],
    ['$ADO', 'ADO bus to the coast', 0.5, 1],
    ['$CST', 'Coast colectivo', 0.5, 1],
    ['$FLT', 'Flight to Puerto Escondido', 0.5, 1],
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
  // retune: transport lines and new links
  ['$WLK', 'centro'], ['$WLK', 'marketsAndFood'], ['$COL', 'ABA'], ['$COL', 'TEO'], ['$COL', 'SAN'], ['$COL', 'TLC'], ['$COL', 'MIT'],
  ['$COL', 'YAG'], ['$COL', 'LAM'], ['$COL', 'DAI'], ['$COL', 'MZP'], ['$COS', 'ABA'], ['$COS', 'ARR'], ['$COS', 'ALE'],
  ['$COS', 'OCO'], ['$COS', 'SIT'], ['$COS', 'ZAA'], ['$MAB', 'ZOC'], ['$MAB', 'MAL'], ['$MAB', 'ATZ'], ['$MAB', 'ATZ2'],
  ['$HIE', 'MIT'], ['$HIE', 'HIE'], ['$SNT', 'ABA'], ['$SNT', 'PUE'], ['$SNT', 'CUA'], ['$APO', 'ABA'], ['$APO', 'APO'],
  ['$VAN', 'ABA'], ['$VAN', 'SJE'], ['$VAN', 'PES'], ['$VAN', 'MAZ'], ['$VAN', 'ZIP'], ['$ADO', 'ZOC'], ['$ADO', 'HUA'],
  ['$ADO', 'SAL'], ['$CST', 'PES'], ['$CST', 'CHC'], ['$CST', 'BIO'], ['$CST', 'MAZ'], ['$CST', 'ZIP'], ['$CST', 'HUA'],
  ['$FLT', 'OAX'], ['$FLT', 'PES'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['PES', 'HIE'], ['PES', 'PUE'], ['PES', 'CUA'], ['PES', 'APO'], ['MAZ', 'HIE'], ['MAZ', 'PUE'], ['MAZ', 'CUA'], ['MAZ', 'APO'],
  ['ZIP', 'HIE'], ['ZIP', 'PUE'], ['ZIP', 'CUA'], ['ZIP', 'APO'], ['HUA', 'HIE'], ['HUA', 'PUE'], ['HUA', 'CUA'], ['HUA', 'APO'],
  ['CHC', 'HIE'], ['CHC', 'PUE'], ['CHC', 'CUA'], ['CHC', 'APO'], ['BIO', 'HIE'], ['BIO', 'PUE'], ['BIO', 'CUA'], ['BIO', 'APO'],
  ['SAL', 'HIE'], ['SAL', 'PUE'], ['SAL', 'CUA'], ['SAL', 'APO'], ['SAL', 'PES'], ['SAL', 'CHC'], ['SAL', 'BIO'], ['SAL', 'ZIP'],
  ['SAL', 'MAZ'], ['APO', 'SJE'], ['APO', 'PUE'], ['APO', 'CUA'], ['APO', 'HIE'], ['GUE', 'SDO'], ['GUE', 'CUL'], ['GUE', 'ETH'],
  ['GUE', 'ALC'], ['GUE', 'CAT'], ['GUE', 'SOL'], ['GUE', 'MAC'], ['GUE', 'TAM'], ['GUE', 'TEX'], ['GUE', 'IAG'], ['GUE', 'JAL'],
  ['GUE', 'XOC'], ['GUE', 'DOD'], ['GUE', 'CAR'], ['GUE', 'TRA'], ['OAX', 'PES'], ['OAX', 'MAZ'], ['OAX', 'ZIP'], ['OAX', 'HUA'],
  ['OAX', 'CHC'], ['OAX', 'SAL'], ['BIO', 'MAZ'], ['BIO', 'ZIP'], ['BIO', 'HUA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
