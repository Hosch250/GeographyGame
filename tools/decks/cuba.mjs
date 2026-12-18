// Cuba destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Havana (HAV) is the hub; Víazul buses and colectivos run the length of the island.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CubaDeck',
  title: 'Cuba',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  havana: [
    ['HAV', 'Havana Airport', 0.5, 2],
    ['OHV', 'Old Havana squares', 0.5, 2],
    ['MAL', 'Malecón at sunset', 0.5, 2, 'pm'],
    ['CAP', 'El Capitolio', 0.5, 2],
    ['CLA', 'Classic car tour', 0.5, 2],
    ['REV', 'Museum of the Revolution', 0.5, 2],
    ['FLO', 'El Floridita', 0.5, 2, 'pm'],
    ['BOD', 'La Bodeguita del Medio', 0.5, 2, 'pm'],
    ['TRO', 'Tropicana cabaret', 0.5, 2, 'pm'],
    ['FAB', 'Fábrica de Arte Cubano', 0.5, 2, 'pm'],
    ['MOR', 'El Morro', 0.5, 2],
    ['CAN', 'Cañonazo ceremony', 0.5, 2, 'pm'],
    ['FUS', 'Fusterlandia', 0.5, 2],
    ['HEM', 'Hemingway\'s Finca Vigía', 0.5, 2],
    ['PDE', 'Playas del Este', 1, 2],
  ],
  west: [
    ['VIN', 'Viñales Valley', 1, 2],
    ['MOG', 'Mogotes on horseback', 0.5, 2],
    ['TOB', 'Tobacco farm', 0.5, 2],
    ['CUE', 'Cueva del Indio', 0.5, 2],
    ['CAY', 'Cayo Jutías', 1, 2],
    ['LST', 'Las Terrazas', 1, 2],
    ['SOR', 'Soroa orchids', 1, 2],
    ['MLG', 'María la Gorda diving', 1, 2],
  ],
  matanzasAndVaradero: [
    ['VAR', 'Varadero beach', 1, 2],
    ['MAT', 'Matanzas', 1, 2],
    ['BAY', 'Bay of Pigs', 1, 2],
    ['CDZ', 'Zapata Swamp', 1, 2],
    ['CNO', 'Cenote snorkel at Playa Girón', 0.5, 2],
    ['BEL', 'Bellamar caves', 0.5, 2],
  ],
  centre: [
    ['CIE', 'Cienfuegos', 1, 2],
    ['ELN', 'El Nicho waterfalls', 1, 2],
    ['TRI', 'Trinidad\'s Plaza Mayor', 1, 2],
    ['CAS', 'Casa de la Música steps', 0.5, 2, 'pm'],
    ['VDI', 'Valle de los Ingenios', 1, 2],
    ['ANC', 'Playa Ancón', 1, 2],
    ['TOP', 'Topes de Collantes', 1, 2],
    ['SCL', 'Santa Clara\'s Che memorial', 1, 2],
    ['REM', 'Remedios', 1, 2],
    ['CSM', 'Cayo Santa María', 1, 2],
    ['CAM', 'Camagüey', 1, 2],
    ['CCO', 'Cayo Coco', 1, 2],
    ['CGU', 'Cayo Guillermo', 1, 2],
    ['SAN', 'Sancti Spíritus', 1, 2],
  ],
  east: [
    ['SCU', 'Santiago de Cuba', 1, 2],
    ['CDM', 'Castillo del Morro, Santiago', 0.5, 2],
    ['CAR', 'Santiago Carnival', 1, 2],
    ['TRV', 'Trova music', 0.5, 2, 'pm'],
    ['COB', 'El Cobre basilica', 0.5, 2],
    ['GRA', 'Gran Piedra', 1, 2],
    ['BAR', 'Baracoa', 1, 2],
    ['YUN', 'El Yunque, Baracoa', 1, 2],
    ['HUM', 'Alejandro de Humboldt National Park', 1, 2],
    ['HOL', 'Holguín', 1, 2],
    ['GUA', 'Guardalavaca', 1, 2],
    ['BAA', 'Bayamo', 1, 2],
    ['SMA', 'Sierra Maestra and Comandancia de la Plata', 1, 2],
  ],
  islaDeLaJuventud: [
    ['IJU', 'Isla de la Juventud', 1, 2],
    ['PUN', 'Punta Francés diving', 1, 2],
  ],
  experiences: [
    ['SAL', 'Salsa lesson', 0.5, 2],
    ['CIG', 'Cigar rolling', 0.5, 2],
    ['MOJ', 'Mojito', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$VIA', 'Víazul bus', 0.5, 2],
    ['$COL', 'Colectivo taxi', 0.5, 2],
    ['$TRN', 'Train', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$FER', 'Ferry', 0.5, 2],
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
  ['$VIA', 'HAV'], ['$VIA', 'VIN'], ['$VIA', 'VAR'], ['$VIA', 'TRI'], ['$VIA', 'CIE'], ['$VIA', 'SCL'],
  ['$VIA', 'CAM'], ['$VIA', 'SCU'], ['$VIA', 'BAR'], ['$COL', 'HAV'], ['$COL', 'VIN'], ['$COL', 'TRI'],
  ['$COL', 'CIE'], ['$COL', 'VAR'], ['$TRN', 'HAV'], ['$TRN', 'SCL'], ['$TRN', 'CAM'], ['$TRN', 'SCU'],
  ['$FLT', 'HAV'], ['$FLT', 'SCU'], ['$FLT', 'HOL'], ['$FLT', 'BAR'], ['$FLT', 'CCO'], ['$FLT', 'IJU'],
  ['$FER', 'IJU'], ['$FER', 'HAV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
