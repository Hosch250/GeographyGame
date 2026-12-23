// Ecuador destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Quito (UIO) and Guayaquil (GYE) are the hubs; flights leave Guayaquil for the Galápagos (GPS), and buses run the Avenue of the Volcanoes.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'EcuadorDeck',
  title: 'Ecuador',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  quito: [
    ['UIO', 'Quito Airport', 0.5, 3],
    ['OLD', 'Quito Old Town', 0.5, 2],
    ['CDC', 'La Compañía church', 0.5, 2],
    ['BAS', 'Basílica del Voto Nacional', 0.5, 2],
    ['RON', 'La Ronda at night', 0.5, 2, 'pm'],
    ['TEL', 'TelefériQo', 0.5, 2, 'am'],
    ['MDM', 'Mitad del Mundo', 0.5, 2],
    ['GUA', 'Capilla del Hombre', 0.5, 2],
  ],
  northernAndes: [
    ['OTA', 'Otavalo market', 1, 3],
    ['CUI', 'Cuicocha', 1, 3],
    ['COT', 'Cotopaxi', 1, 3],
    ['QUI', 'Quilotoa Loop', 1, 3],
    ['PAP', 'Papallacta hot springs', 1, 3],
    ['MIN', 'Mindo cloud forest', 1, 3],
    ['BAN', 'Baños', 1, 3],
    ['SWI', 'Casa del Árbol swing', 0.5, 3],
    ['PDD', 'Pailón del Diablo', 0.5, 3],
    ['CHI', 'Chimborazo', 1, 3],
    ['NAR', 'Nariz del Diablo train', 1, 3],
    ['ING', 'Ingapirca', 1, 3],
  ],
  southernAndes: [
    ['CUE', 'Cuenca\'s old town', 1, 2],
    ['HAT', 'Panama hat weavers', 0.5, 2],
    ['CAJ', 'El Cajas', 1, 2],
    ['VIL', 'Vilcabamba', 1, 2],
    ['POD', 'Podocarpus', 1, 2],
  ],
  amazon: [
    ['TEN', 'Tena rafting', 1, 3],
    ['YAS', 'Yasuní lodge', 1, 2],
    ['CUY', 'Cuyabeno lagoons', 1, 2],
    ['PAR', 'Parrot clay lick', 0.5, 2, 'am'],
    ['CAN', 'Canopy tower', 0.5, 2],
    ['KIC', 'Kichwa community', 0.5, 2],
    ['PIR', 'Piranha fishing', 0.5, 2],
    ['MIS', 'Misahuallí', 1, 2],
  ],
  pacificCoast: [
    ['GYE', 'Guayaquil Airport', 0.5, 3],
    ['MAL', 'Guayaquil\'s Malecón 2000', 0.5, 3],
    ['LPN', 'Las Peñas', 0.5, 3],
    ['IGU', 'Iguana Park', 0.5, 3],
    ['MON', 'Montañita', 1, 3],
    ['ISL', 'Isla de la Plata', 1, 2],
    ['PDL', 'Puerto López whales', 1, 2],
    ['MAC', 'Machalilla', 1, 2],
    ['CAO', 'Canoa', 1, 3],
    ['MOM', 'Mompiche', 1, 2],
  ],
  galapagos: [
    ['GPS', 'Galápagos Airport', 0.5, 3],
    ['SCZ', 'Santa Cruz and the giant tortoises', 1, 3],
    ['DAR', 'Charles Darwin Research Station', 0.5, 3],
    ['TOR', 'Tortuga Bay', 0.5, 3],
    ['BAR', 'Bartolomé', 1, 3],
    ['ISA', 'Isabela', 1, 3],
    ['TUN', 'Los Túneles', 1, 3],
    ['SNC', 'San Cristóbal sea lions', 1, 3],
    ['KIK', 'Kicker Rock', 1, 3],
    ['ESP', 'Española albatross', 1, 3],
    ['NSY', 'North Seymour boobies', 1, 3],
    ['GEN', 'Genovesa', 1, 3],
    ['FER', 'Fernandina iguanas', 1, 3],
    ['FLO', 'Floreana', 1, 3],
  ],
  food: [
    ['CEV', 'Ecuadorian ceviche', 0.5, 2],
    ['CHO', 'Chocolate tasting', 0.5, 2],
  ],
  transport: [
    ['$FLT', 'Flight to the Galápagos', 0.5, 2],
    ['$BUS', 'Andean bus', 0.5, 2],
    ['$TRN', 'Tren Ecuador', 0.5, 2],
    ['$YAC', 'Galápagos yacht', 0.5, 2],
    ['$CAN', 'Motor canoe', 0.5, 2],
  ],
};

export const links = [
  // Quito
  ['UIO', 'OLD'], ['OLD', 'CDC'], ['OLD', 'BAS'], ['OLD', 'RON'], ['OLD', 'TEL'], ['MDM', 'UIO'], ['GUA', 'TEL'],
  // the Andes
  ['OTA', 'CUI'], ['OTA', 'UIO'], ['PAP', 'UIO'], ['MIN', 'MDM'], ['COT', 'QUI'], ['COT', 'UIO'], ['BAN', 'SWI'],
  ['BAN', 'PDD'], ['COT', 'BAN'], ['CHI', 'BAN'], ['CHI', 'NAR'], ['NAR', 'ING'], ['ING', 'CUE'], ['CUE', 'HAT'],
  ['CUE', 'CAJ'], ['VIL', 'POD'], ['CUE', 'VIL'],
  // the Amazon
  ['PAP', 'TEN'], ['TEN', 'MIS'], ['MIS', 'KIC'], ['BAN', 'TEN'], ['YAS', 'PAR'], ['YAS', 'CAN'], ['CUY', 'PIR'],
  ['TEN', 'YAS'], ['CUY', 'UIO'],
  // the Pacific coast
  ['GYE', 'MAL'], ['MAL', 'LPN'], ['GYE', 'IGU'], ['GYE', 'MON'], ['MON', 'PDL'], ['PDL', 'ISL'], ['PDL', 'MAC'],
  ['CAO', 'MOM'], ['MON', 'CAO'], ['CAJ', 'GYE'], ['CEV', 'MAL'], ['CHO', 'LPN'],
  // the Galápagos
  ['GPS', 'SCZ'], ['SCZ', 'DAR'], ['SCZ', 'TOR'], ['SCZ', 'BAR'], ['SCZ', 'NSY'], ['ISA', 'TUN'], ['SCZ', 'ISA'],
  ['SNC', 'KIK'], ['SNC', 'ESP'], ['SCZ', 'SNC'], ['GEN', 'SCZ'], ['FER', 'ISA'], ['FLO', 'SCZ'], ['GPS', 'GYE'],
  // transport
  ['$FLT', 'GYE'], ['$FLT', 'UIO'], ['$FLT', 'GPS'], ['$FLT', 'SNC'], ['$BUS', 'UIO'], ['$BUS', 'OTA'],
  ['$BUS', 'BAN'], ['$BUS', 'CUE'], ['$BUS', 'GYE'], ['$BUS', 'MON'], ['$BUS', 'TEN'], ['$BUS', 'QUI'],
  ['$TRN', 'UIO'], ['$TRN', 'COT'], ['$TRN', 'NAR'], ['$TRN', 'GYE'], ['$YAC', 'SCZ'], ['$YAC', 'BAR'],
  ['$YAC', 'ISA'], ['$YAC', 'ESP'], ['$YAC', 'GEN'], ['$YAC', 'FER'], ['$YAC', 'FLO'], ['$CAN', 'MIS'],
  ['$CAN', 'YAS'], ['$CAN', 'CUY'], ['$CAN', 'KIC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
