// Cuba destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Havana (HAV) is the hub; Víazul buses and colectivos run the length of the island.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CubaDeck',
  title: 'Cuba',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.78, 0.2% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  havana: [
    ['HAV', 'Havana Airport', 0.5, 2],
    ['OHV', 'Old Havana squares', 0.5, 1],
    ['MAL', 'Malecón at sunset', 0.5, 1, 'pm'],
    ['CAP', 'El Capitolio', 0.5, 1],
    ['CLA', 'Classic car tour', 0.5, 1],
    ['REV', 'Museum of the Revolution', 0.5, 1],
    ['FLO', 'El Floridita', 0.5, 1, 'pm'],
    ['BOD', 'La Bodeguita del Medio', 0.5, 1, 'pm'],
    ['TRO', 'Tropicana cabaret', 0.5, 1, 'pm'],
    ['FAB', 'Fábrica de Arte Cubano', 0.5, 1, 'pm'],
    ['MOR', 'El Morro', 0.5, 1],
    ['CAN', 'Cañonazo ceremony', 0.5, 1, 'pm'],
    ['FUS', 'Fusterlandia', 0.5, 1],
    ['HEM', 'Hemingway\'s Finca Vigía', 0.5, 1],
    ['PDE', 'Playas del Este', 1, 1],
    ['HAM', 'Callejón de Hamel rumba', 0.5, 1],
    ['PRV', 'Plaza de la Revolución', 0.5, 1],
  ],
  west: [
    ['VIN', 'Viñales Valley', 1, 1],
    ['MOG', 'Mogotes on horseback', 0.5, 1],
    ['TOB', 'Tobacco farm', 0.5, 1],
    ['CUE', 'Cueva del Indio', 0.5, 1],
    ['CAY', 'Cayo Jutías', 1, 1],
    ['LST', 'Las Terrazas', 1, 1],
    ['SOR', 'Soroa orchids', 1, 1],
    ['MLG', 'María la Gorda diving', 1, 1],
    ['PCF', 'Pinar del Río cigar factory', 0.5, 1],
  ],
  matanzasAndVaradero: [
    ['VAR', 'Varadero beach', 1, 1],
    ['MAT', 'Matanzas', 1, 1],
    ['BAY', 'Bay of Pigs', 1, 1],
    ['CDZ', 'Zapata Swamp', 1, 1],
    ['CNO', 'Cenote snorkel at Playa Girón', 0.5, 1],
    ['BEL', 'Bellamar caves', 0.5, 1],
    ['SAT', 'Saturno cave', 0.5, 1],
  ],
  centre: [
    ['CIE', 'Cienfuegos', 1, 1],
    ['ELN', 'El Nicho waterfalls', 1, 1],
    ['TRI', 'Trinidad\'s Plaza Mayor', 1, 1],
    ['CAS', 'Casa de la Música steps', 0.5, 1, 'pm'],
    ['VDI', 'Valle de los Ingenios', 1, 1],
    ['ANC', 'Playa Ancón', 1, 1],
    ['TOP', 'Topes de Collantes', 1, 1],
    ['SCL', 'Santa Clara\'s Che memorial', 1, 2],
    ['REM', 'Remedios', 1, 2],
    ['CSM', 'Cayo Santa María', 1, 1],
    ['CAM', 'Camagüey', 1, 2],
    ['CCO', 'Cayo Coco', 1, 1],
    ['CGU', 'Cayo Guillermo', 1, 1],
    ['SAN', 'Sancti Spíritus', 1, 2],
    ['HAN', 'Hanabanilla reservoir', 0.5, 1],
    ['CLB', 'Cayo Las Brujas', 0.5, 1],
  ],
  east: [
    ['SCU', 'Santiago de Cuba', 1, 1],
    ['CDM', 'Castillo del Morro, Santiago', 0.5, 1],
    ['CAR', 'Santiago Carnival', 1, 1],
    ['TRV', 'Trova music', 0.5, 1, 'pm'],
    ['COB', 'El Cobre basilica', 0.5, 1],
    ['GRA', 'Gran Piedra', 1, 1],
    ['BAR', 'Baracoa', 1, 1],
    ['YUN', 'El Yunque, Baracoa', 1, 1],
    ['HUM', 'Alejandro de Humboldt National Park', 1, 1],
    ['HOL', 'Holguín', 1, 2],
    ['GUA', 'Guardalavaca', 1, 1],
    ['BAA', 'Bayamo', 1, 1],
    ['SMA', 'Sierra Maestra and Comandancia de la Plata', 1, 1],
    ['SIB', 'Playa Siboney', 0.5, 1],
    ['GIB', 'Gibara', 0.5, 1],
  ],
  islaDeLaJuventud: [
    ['IJU', 'Isla de la Juventud', 1, 1],
    ['PUN', 'Punta Francés diving', 1, 1],
  ],
  experiences: [
    ['SAL', 'Salsa lesson', 0.5, 1],
    ['CIG', 'Cigar rolling', 0.5, 1],
    ['MOJ', 'Mojito', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$TRN', 'Train', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$FER', 'Ferry', 0.5, 1],
    ['$VVI', 'Víazul to Viñales', 0.5, 2],
    ['$VCC', 'Víazul down the Carretera Central', 0.5, 2],
    ['$VVT', 'Víazul Varadero–Trinidad', 0.5, 2],
    ['$CCW', 'Colectivo over the causeway', 0.5, 1],
  ],
};

export const links = [
  // Havana
  ['HAV', 'OHV'], ['OHV', 'MAL'], ['OHV', 'CAP'], ['CAP', 'REV'], ['CLA', 'MAL'], ['FLO', 'OHV'], ['BOD', 'OHV'],
  ['TRO', 'FAB'], ['MOR', 'CAN'], ['MOR', 'MAL'], ['FUS', 'FAB'], ['HEM', 'PDE'], ['HAV', 'FUS'], ['SAL', 'OHV'],
  ['MOJ', 'BOD'],
  // the west
  ['VIN', 'MOG'], ['VIN', 'TOB'], ['VIN', 'CUE'], ['CUE', 'CAY'], ['LST', 'SOR'], ['SOR', 'VIN'], ['LST', 'HAV'],
  ['CIG', 'TOB'], ['MLG', 'VIN'],
  // Matanzas and Varadero
  ['VAR', 'MAT'], ['MAT', 'BEL'], ['MAT', 'PDE'], ['BAY', 'CDZ'], ['BAY', 'CNO'], ['VAR', 'HAV'], ['CDZ', 'HAV'],
  // the centre
  ['CIE', 'ELN'], ['CIE', 'TRI'], ['TRI', 'CAS'], ['TRI', 'VDI'], ['TRI', 'ANC'], ['TOP', 'ELN'], ['TOP', 'TRI'],
  ['SCL', 'REM'], ['REM', 'CSM'], ['SCL', 'CIE'], ['SAN', 'TRI'], ['SAN', 'CAM'], ['CAM', 'CCO'], ['CCO', 'CGU'],
  ['CIE', 'BAY'], ['SCL', 'VAR'],
  // the east and the islands
  ['SCU', 'CDM'], ['SCU', 'CAR'], ['SCU', 'TRV'], ['SCU', 'COB'], ['SCU', 'GRA'], ['BAR', 'YUN'], ['YUN', 'HUM'],
  ['SCU', 'BAR'], ['HOL', 'GUA'], ['HOL', 'BAA'], ['BAA', 'SMA'], ['SMA', 'SCU'], ['CAM', 'HOL'], ['IJU', 'PUN'],
  ['IJU', 'HAV'],
  // transport
  
  ['$TRN', 'HAV'], ['$TRN', 'SCL'], ['$TRN', 'CAM'], ['$TRN', 'SCU'],
  ['$FLT', 'HAV'], ['$FLT', 'SCU'], ['$FLT', 'HOL'], ['$FLT', 'BAR'], ['$FLT', 'CCO'], ['$FLT', 'IJU'],
  ['$FER', 'IJU'], ['$FER', 'HAV'],
  // retune: transport lines and new links
  ['$VVI', 'havana'], ['$VVI', 'west'], ['$VCC', 'havana'], ['$VCC', 'CIE'], ['$VCC', 'ELN'], ['$VCC', 'TRI'], ['$VCC', 'CAS'],
  ['$VCC', 'VDI'], ['$VCC', 'ANC'], ['$VCC', 'TOP'], ['$VCC', 'HAN'], ['$VCC', 'SCL'], ['$VCC', 'REM'], ['$VCC', 'CAM'],
  ['$VCC', 'SAN'], ['$VCC', 'east'], ['$VVT', 'matanzasAndVaradero'], ['$VVT', 'CIE'], ['$VVT', 'ELN'], ['$VVT', 'TRI'], ['$VVT', 'CAS'],
  ['$VVT', 'VDI'], ['$VVT', 'ANC'], ['$VVT', 'TOP'], ['$VVT', 'HAN'], ['$VVT', 'SCL'], ['$VVT', 'REM'], ['$VVT', 'SAN'],
  ['$CCW', 'REM'], ['$CCW', 'CSM'], ['$CCW', 'CLB'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CSM', 'CIE'], ['CSM', 'ELN'], ['CSM', 'TRI'], ['CSM', 'CAS'], ['CSM', 'VDI'], ['CSM', 'ANC'], ['CSM', 'TOP'], ['CSM', 'HAN'],
  ['CCO', 'CIE'], ['CCO', 'ELN'], ['CCO', 'TRI'], ['CCO', 'CAS'], ['CCO', 'VDI'], ['CCO', 'ANC'], ['CCO', 'TOP'], ['CCO', 'HAN'],
  ['CGU', 'CIE'], ['CGU', 'ELN'], ['CGU', 'TRI'], ['CGU', 'CAS'], ['CGU', 'VDI'], ['CGU', 'ANC'], ['CGU', 'TOP'], ['CGU', 'HAN'],
  ['CLB', 'CIE'], ['CLB', 'ELN'], ['CLB', 'TRI'], ['CLB', 'CAS'], ['CLB', 'VDI'], ['CLB', 'ANC'], ['CLB', 'TOP'], ['CLB', 'HAN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
