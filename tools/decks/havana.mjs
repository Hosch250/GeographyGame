// Havana destination deck (Grand Tour plan). City deck under Cuba. Not balanced yet.
// Day trips leave from José Martí Airport (HAV), the Víazul terminal in Nuevo Vedado or the ferry quay at Old Havana.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HavanaDeck',
  title: 'Havana',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.33, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldHavana: [
    ['CAT', 'Plaza de la Catedral', 0.5, 3],
    ['ARM', 'Plaza de Armas book market', 0.5, 4],
    ['VIE', 'Plaza Vieja', 0.5, 4],
    ['SFA', 'Plaza de San Francisco', 0.5, 4],
    ['OBI', 'Calle Obispo', 0.5, 4],
    ['BOD', 'La Bodeguita del Medio mojito', 0.5, 3, 'pm'],
    ['FLO', 'El Floridita daiquiri', 0.5, 3, 'pm'],
    ['MUN', 'Hemingway\'s room at Ambos Mundos', 0.5, 3],
    ['CAP', 'Palacio de los Capitanes Generales', 0.5, 4],
    ['FUE', 'Castillo de la Real Fuerza', 0.5, 4],
    ['CHO', 'Chocolate museum', 0.5, 3],
    ['CAM', 'Camera obscura', 0.5, 4],
    ['RUM', 'Havana Club Rum Museum', 0.5, 3],
  ],
  centroHabana: [
    ['ELC', 'El Capitolio', 0.5, 3],
    ['GTH', 'Gran Teatro de La Habana ballet', 0.5, 3, 'pm'],
    ['PAR', 'Parque Central', 0.5, 3],
    ['PRA', 'Paseo del Prado', 0.5, 3],
    ['REV', 'Museum of the Revolution', 0.5, 3],
    ['BEL', 'Bellas Artes', 0.5, 3],
    ['CHI', 'Barrio Chino', 0.5, 3],
    ['HAM', 'Callejón de Hamel rumba', 0.5, 3],
    ['PCS', 'Partagás cigar shop', 0.5, 3],
  ],
  malecon: [
    ['MAL', 'Malecón at sunset', 0.5, 2, 'pm'],
    ['NAC', 'Hotel Nacional terrace', 0.5, 2, 'pm'],
    ['MAN', 'Monumento al Maine', 0.5, 3],
  ],
  vedado: [
    ['UNI', 'University of Havana', 0.5, 3],
    ['COP', 'Coppelia ice cream', 0.5, 3],
    ['PDL', 'Plaza de la Revolución', 0.5, 3],
    ['COL', 'Colón Cemetery', 0.5, 3],
    ['JZZ', 'Jazz club in Vedado', 0.5, 3, 'pm'],
    ['FAB', 'Fábrica de Arte Cubano', 0.5, 3, 'pm'],
    ['JOH', 'John Lennon Park', 0.5, 3],
  ],
  miramarAndTheWest: [
    ['FUS', 'Fusterlandia', 0.5, 3],
    ['QUI', 'Quinta Avenida mansions', 0.5, 3],
    ['TRO', 'Tropicana cabaret', 0.5, 2, 'pm'],
    ['ALM', 'Almendares Park', 0.5, 3],
  ],
  acrossTheBay: [
    ['MOR', 'El Morro fortress', 0.5, 3],
    ['CAN', 'Cañonazo ceremony at La Cabaña', 0.5, 2, 'pm'],
    ['CRI', 'Christ of Havana', 0.5, 3],
    ['REG', 'Regla and Casablanca', 0.5, 3],
  ],
  foodAndCulture: [
    ['PAL', 'Paladar dinner', 0.5, 2, 'pm'],
    ['SAL', 'Salsa lesson', 0.5, 3],
    ['CLA', 'Classic car ride', 0.5, 3],
    ['CIG', 'Cigar rolling demonstration', 0.5, 3],
    ['BUE', 'Buena Vista Social Club show', 0.5, 3, 'pm'],
  ],
  fincaVigia: [
    ['HEM', 'Finca Vigía, Hemingway\'s home', 0.5, 3],
  ],
  cojimar: [
    ['COJ', 'Cojímar', 0.5, 3],
  ],
  playasDelEste: [
    ['PLE', 'Playas del Este', 1, 3],
  ],
  vinales: [
    ['VIN', 'Viñales Valley', 1, 3],
  ],
  lasTerrazas: [
    ['LST', 'Las Terrazas', 1, 3],
  ],
  matanzasAndVaradero: [
    ['MAT', 'Matanzas', 1, 3],
    ['VAR', 'Varadero', 1, 3],
  ],
  joseMartiAirport: [
    ['HAV', 'José Martí Airport', 0.5, 3],
  ],
  transport: [
    ['$CCO', 'Coco taxi', 0.5, 3],
    ['$FER', 'Lancha ferry across the bay', 0.5, 3],
    ['$HSB', 'Hop-on bus', 0.5, 3],
    ['$VIA', 'Víazul bus', 0.5, 3],
  ],
};

export const links = [
  // Old Havana
  ['CAT', 'ARM'], ['ARM', 'FUE'], ['FUE', 'CAP'], ['CAP', 'OBI'], ['OBI', 'BOD'], ['BOD', 'CAT'], ['OBI', 'FLO'],
  ['OBI', 'MUN'], ['VIE', 'SFA'], ['SFA', 'RUM'], ['CHO', 'OBI'], ['CAM', 'VIE'], ['SFA', 'ARM'],
  // Centro and the Malecón
  ['ELC', 'GTH'], ['GTH', 'PAR'], ['PAR', 'PRA'], ['PRA', 'REV'], ['REV', 'BEL'], ['BEL', 'PAR'], ['CHI', 'ELC'],
  ['HAM', 'MAL'], ['PCS', 'ELC'], ['FLO', 'PAR'], ['PRA', 'MAL'], ['MAL', 'NAC'], ['NAC', 'MAN'],
  // Vedado and the west
  ['UNI', 'COP'], ['COP', 'NAC'], ['PDL', 'COL'], ['UNI', 'PDL'], ['JZZ', 'COP'], ['FAB', 'COL'], ['JOH', 'ALM'],
  ['FUS', 'QUI'], ['QUI', 'ALM'], ['TRO', 'ALM'], ['FAB', 'ALM'],
  // across the bay
  ['MOR', 'CAN'], ['CAN', 'CRI'], ['REG', 'CRI'], ['MOR', 'FUE'], ['REG', 'SFA'],
  // food and culture
  ['PAL', 'VIE'], ['SAL', 'VIE'], ['CLA', 'PAR'], ['CIG', 'PCS'], ['BUE', 'PRA'],
  // day trips
  ['HAV', 'PDL'], ['COJ', 'MOR'], ['COJ', 'HEM'], ['PLE', 'COJ'], ['VIN', 'LST'], ['MAT', 'VAR'],
  ['PLE', 'MAT'],
  // transport
  ['$CCO', 'OBI'], ['$CCO', 'ELC'], ['$CCO', 'MAL'], ['$CCO', 'COP'], ['$FER', 'SFA'], ['$FER', 'REG'],
  ['$FER', 'CRI'], ['$HSB', 'PAR'], ['$HSB', 'PDL'], ['$HSB', 'QUI'], ['$HSB', 'PLE'], ['$HSB', 'MOR'],
  ['$VIA', 'HAV'], ['$VIA', 'VIN'], ['$VIA', 'VAR'], ['$VIA', 'MAT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
