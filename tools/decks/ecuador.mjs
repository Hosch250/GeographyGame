// Ecuador destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Quito (UIO) and Guayaquil (GYE) are the hubs; flights leave Guayaquil for the Galápagos (GPS), and buses run the Avenue of the Volcanoes.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'EcuadorDeck',
  title: 'Ecuador',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.80, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  quito: [
    ['UIO', 'Quito Airport', 0.5, 1],
    ['OLD', 'Quito Old Town', 0.5, 1],
    ['CDC', 'La Compañía church', 0.5, 1],
    ['BAS', 'Basílica del Voto Nacional', 0.5, 1],
    ['RON', 'La Ronda at night', 0.5, 1, 'pm'],
    ['TEL', 'TelefériQo', 0.5, 1, 'am'],
    ['MDM', 'Mitad del Mundo', 0.5, 1],
    ['GUA', 'Capilla del Hombre', 0.5, 1],
    ['SFR', 'Iglesia de San Francisco', 0.5, 1],
  ],
  northernAndes: [
    ['OTA', 'Otavalo market', 1, 1],
    ['CUI', 'Cuicocha', 1, 1],
    ['COT', 'Cotopaxi', 1, 2],
    ['QUI', 'Quilotoa Loop', 1, 1],
    ['PAP', 'Papallacta hot springs', 1, 2],
    ['MIN', 'Mindo cloud forest', 1, 1],
    ['BAN', 'Baños', 1, 2],
    ['SWI', 'Casa del Árbol swing', 0.5, 1],
    ['PDD', 'Pailón del Diablo', 0.5, 1],
    ['CHI', 'Chimborazo', 1, 1],
    ['NAR', 'Nariz del Diablo train', 1, 1],
    ['ING', 'Ingapirca', 1, 2],
    ['COC', 'Cotacachi leather town', 0.5, 1],
    ['ANS', 'Antisana condors', 0.5, 1],
  ],
  southernAndes: [
    ['CUE', 'Cuenca\'s old town', 1, 1],
    ['HAT', 'Panama hat weavers', 0.5, 1],
    ['CAJ', 'El Cajas', 1, 1],
    ['VIL', 'Vilcabamba', 1, 1],
    ['POD', 'Podocarpus', 1, 1],
  ],
  amazon: [
    ['TEN', 'Tena rafting', 1, 1],
    ['YAS', 'Yasuní lodge', 1, 1],
    ['CUY', 'Cuyabeno lagoons', 1, 1],
    ['PAR', 'Parrot clay lick', 0.5, 1, 'am'],
    ['CAN', 'Canopy tower', 0.5, 1],
    ['KIC', 'Kichwa community', 0.5, 1],
    ['PIR', 'Piranha fishing', 0.5, 1],
    ['MIS', 'Misahuallí', 1, 1],
    ['JUC', 'Jumandy caves', 0.5, 1],
  ],
  pacificCoast: [
    ['GYE', 'Guayaquil Airport', 0.5, 2],
    ['MAL', 'Guayaquil\'s Malecón 2000', 0.5, 1],
    ['LPN', 'Las Peñas', 0.5, 1],
    ['IGU', 'Iguana Park', 0.5, 1],
    ['MON', 'Montañita', 1, 1],
    ['ISL', 'Isla de la Plata', 1, 1],
    ['PDL', 'Puerto López whales', 1, 1],
    ['MAC', 'Machalilla', 1, 1],
    ['CAO', 'Canoa', 1, 1],
    ['MOM', 'Mompiche', 1, 1],
    ['FRA', 'Los Frailes beach', 0.5, 1],
  ],
  galapagos: [
    ['GPS', 'Galápagos Airport', 0.5, 1],
    ['SCZ', 'Santa Cruz and the giant tortoises', 1, 1],
    ['DAR', 'Charles Darwin Research Station', 0.5, 1],
    ['TOR', 'Tortuga Bay', 0.5, 1],
    ['BAR', 'Bartolomé', 1, 1],
    ['ISA', 'Isabela', 1, 1],
    ['TUN', 'Los Túneles', 1, 1],
    ['SNC', 'San Cristóbal sea lions', 1, 1],
    ['KIK', 'Kicker Rock', 1, 1],
    ['ESP', 'Española albatross', 1, 1],
    ['NSY', 'North Seymour boobies', 1, 1],
    ['GEN', 'Genovesa', 1, 1],
    ['FER', 'Fernandina iguanas', 1, 1],
    ['FLO', 'Floreana', 1, 1],
    ['GRI', 'Las Grietas swim', 0.5, 1],
    ['SNV', 'Sierra Negra volcano', 1, 1],
    ['BTC', 'Black Turtle Cove', 0.5, 1],
  ],
  food: [
    ['CEV', 'Ecuadorian ceviche', 0.5, 1],
    ['CHO', 'Chocolate tasting', 0.5, 1],
  ],
  transport: [
    ['$FLT', 'Flight to the Galápagos', 0.5, 1],
    ['$TRN', 'Tren Ecuador', 0.5, 1],
    ['$YAC', 'Galápagos yacht', 0.5, 1],
    ['$CAN', 'Motor canoe', 0.5, 1],
    ['$BPA', 'Bus down the Panamericana', 0.5, 2],
    ['$BCG', 'Bus Cuenca–Guayaquil', 0.5, 2],
    ['$BTE', 'Bus to Tena', 0.5, 2],
    ['$ISB', 'Inter-island speedboat', 0.5, 1],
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
  ['$FLT', 'GYE'], ['$FLT', 'UIO'], ['$FLT', 'GPS'], ['$FLT', 'SNC'], 
  ['$TRN', 'UIO'], ['$TRN', 'COT'], ['$TRN', 'NAR'], ['$TRN', 'GYE'], ['$YAC', 'SCZ'], ['$YAC', 'BAR'],
  ['$YAC', 'ISA'], ['$YAC', 'ESP'], ['$YAC', 'GEN'], ['$YAC', 'FER'], ['$YAC', 'FLO'], ['$CAN', 'MIS'],
  ['$CAN', 'YAS'], ['$CAN', 'CUY'], ['$CAN', 'KIC'],
  // retune: transport lines and new links
  ['$BPA', 'quito'], ['$BPA', 'northernAndes'], ['$BPA', 'southernAndes'], ['$BCG', 'southernAndes'], ['$BCG', 'pacificCoast'], ['$BTE', 'quito'], ['$BTE', 'amazon'],
  ['$ISB', 'SCZ'], ['$ISB', 'ISA'], ['$ISB', 'SNC'], ['$ISB', 'FLO'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GPS', 'ISA'], ['GPS', 'TUN'], ['GPS', 'SNV'], ['GPS', 'FER'], ['SCZ', 'ISA'], ['SCZ', 'TUN'], ['SCZ', 'SNV'], ['SCZ', 'FER'],
  ['DAR', 'ISA'], ['DAR', 'TUN'], ['DAR', 'SNV'], ['DAR', 'FER'], ['TOR', 'ISA'], ['TOR', 'TUN'], ['TOR', 'SNV'], ['TOR', 'FER'],
  ['GRI', 'ISA'], ['GRI', 'TUN'], ['GRI', 'SNV'], ['GRI', 'FER'], ['BTC', 'ISA'], ['BTC', 'TUN'], ['BTC', 'SNV'], ['BTC', 'FER'],
  ['NSY', 'ISA'], ['NSY', 'TUN'], ['NSY', 'SNV'], ['NSY', 'FER'], ['BAR', 'ISA'], ['BAR', 'TUN'], ['BAR', 'SNV'], ['BAR', 'FER'],
  ['GEN', 'ISA'], ['GEN', 'TUN'], ['GEN', 'SNV'], ['GEN', 'FER'], ['GPS', 'SNC'], ['GPS', 'KIK'], ['GPS', 'ESP'], ['SCZ', 'SNC'],
  ['SCZ', 'KIK'], ['SCZ', 'ESP'], ['DAR', 'SNC'], ['DAR', 'KIK'], ['DAR', 'ESP'], ['TOR', 'SNC'], ['TOR', 'KIK'], ['TOR', 'ESP'],
  ['GRI', 'SNC'], ['GRI', 'KIK'], ['GRI', 'ESP'], ['BTC', 'SNC'], ['BTC', 'KIK'], ['BTC', 'ESP'], ['NSY', 'SNC'], ['NSY', 'KIK'],
  ['NSY', 'ESP'], ['BAR', 'SNC'], ['BAR', 'KIK'], ['BAR', 'ESP'], ['GEN', 'SNC'], ['GEN', 'KIK'], ['GEN', 'ESP'], ['GPS', 'FLO'],
  ['SCZ', 'FLO'], ['DAR', 'FLO'], ['TOR', 'FLO'], ['GRI', 'FLO'], ['BTC', 'FLO'], ['NSY', 'FLO'], ['BAR', 'FLO'], ['GEN', 'FLO'],
  ['ISA', 'SNC'], ['ISA', 'KIK'], ['ISA', 'ESP'], ['TUN', 'SNC'], ['TUN', 'KIK'], ['TUN', 'ESP'], ['SNV', 'SNC'], ['SNV', 'KIK'],
  ['SNV', 'ESP'], ['FER', 'SNC'], ['FER', 'KIK'], ['FER', 'ESP'], ['ISA', 'FLO'], ['TUN', 'FLO'], ['SNV', 'FLO'], ['FER', 'FLO'],
  ['SNC', 'FLO'], ['KIK', 'FLO'], ['ESP', 'FLO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
