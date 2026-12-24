// Havana destination deck (Grand Tour plan). City deck under Cuba. Not balanced yet.
// Day trips leave from José Martí Airport (HAV), the Víazul terminal in Nuevo Vedado or the ferry quay at Old Havana.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HavanaDeck',
  title: 'Havana',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.81, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldHavana: [
    ['CAT', 'Plaza de la Catedral', 0.5, 2],
    ['ARM', 'Plaza de Armas book market', 0.5, 2],
    ['VIE', 'Plaza Vieja', 0.5, 2],
    ['SFA', 'Plaza de San Francisco', 0.5, 2],
    ['OBI', 'Calle Obispo', 0.5, 2],
    ['BOD', 'La Bodeguita del Medio mojito', 0.5, 2, 'pm'],
    ['FLO', 'El Floridita daiquiri', 0.5, 2, 'pm'],
    ['MUN', 'Hemingway\'s room at Ambos Mundos', 0.5, 2],
    ['CAP', 'Palacio de los Capitanes Generales', 0.5, 2],
    ['FUE', 'Castillo de la Real Fuerza', 0.5, 2],
    ['CHO', 'Chocolate museum', 0.5, 2],
    ['CAM', 'Camera obscura', 0.5, 2],
    ['RUM', 'Havana Club Rum Museum', 0.5, 2],
    ['PCR', 'Plaza del Cristo', 0.5, 2],
    ['ROF', 'Rooftop bar in Old Havana', 0.5, 2],
    ['BAC', 'Bacardí Building', 0.5, 2],
  ],
  centroHabana: [
    ['ELC', 'El Capitolio', 0.5, 2],
    ['GTH', 'Gran Teatro de La Habana ballet', 0.5, 1, 'pm'],
    ['PAR', 'Parque Central', 0.5, 2],
    ['PRA', 'Paseo del Prado', 0.5, 2],
    ['REV', 'Museum of the Revolution', 0.5, 2],
    ['BEL', 'Bellas Artes', 0.5, 2],
    ['CHI', 'Barrio Chino', 0.5, 2],
    ['HAM', 'Callejón de Hamel rumba', 0.5, 2],
    ['PCS', 'Partagás cigar shop', 0.5, 2],
  ],
  malecon: [
    ['MAL', 'Malecón at sunset', 0.5, 1, 'pm'],
    ['NAC', 'Hotel Nacional terrace', 0.5, 1, 'pm'],
    ['MAN', 'Monumento al Maine', 0.5, 1],
  ],
  vedado: [
    ['UNI', 'University of Havana', 0.5, 2],
    ['COP', 'Coppelia ice cream', 0.5, 2],
    ['PDL', 'Plaza de la Revolución', 0.5, 2],
    ['COL', 'Colón Cemetery', 0.5, 2],
    ['JZZ', 'Jazz club in Vedado', 0.5, 1, 'pm'],
    ['FAB', 'Fábrica de Arte Cubano', 0.5, 1, 'pm'],
    ['JOH', 'John Lennon Park', 0.5, 2],
    ['HLB', 'Habana Libre lookout', 0.5, 2],
    ['NAP', 'Napoleonic Museum', 0.5, 1],
  ],
  miramarAndTheWest: [
    ['FUS', 'Fusterlandia', 0.5, 1],
    ['QUI', 'Quinta Avenida mansions', 0.5, 1],
    ['TRO', 'Tropicana cabaret', 0.5, 1, 'pm'],
    ['ALM', 'Almendares Park', 0.5, 2],
    ['CMM', 'Casa de la Música Miramar', 0.5, 1],
    ['ACU', 'National Aquarium', 0.5, 1],
  ],
  acrossTheBay: [
    ['MOR', 'El Morro fortress', 0.5, 1],
    ['CAN', 'Cañonazo ceremony at La Cabaña', 0.5, 1, 'pm'],
    ['CRI', 'Christ of Havana', 0.5, 1],
    ['REG', 'Regla and Casablanca', 0.5, 1],
    ['CHE', 'Che\'s headquarters at La Cabaña', 0.5, 1],
  ],
  foodAndCulture: [
    ['PAL', 'Paladar dinner', 0.5, 1, 'pm'],
    ['SAL', 'Salsa lesson', 0.5, 1],
    ['CLA', 'Classic car ride', 0.5, 1],
    ['CIG', 'Cigar rolling demonstration', 0.5, 1],
    ['BUE', 'Buena Vista Social Club show', 0.5, 1, 'pm'],
    ['ROP', 'Ropa vieja', 0.5, 1],
  ],
  fincaVigia: [
    ['HEM', 'Finca Vigía, Hemingway\'s home', 0.5, 1],
  ],
  cojimar: [
    ['COJ', 'Cojímar', 0.5, 1],
  ],
  playasDelEste: [
    ['PLE', 'Playas del Este', 1, 1],
  ],
  vinales: [
    ['VIN', 'Viñales Valley', 1, 1],
    ['VTS', 'Viñales main street', 0.5, 1],
  ],
  lasTerrazas: [
    ['LST', 'Las Terrazas', 1, 1],
    ['CMR', 'Café de María, Las Terrazas', 0.5, 1],
  ],
  matanzasAndVaradero: [
    ['MAT', 'Matanzas', 1, 2],
    ['VAR', 'Varadero', 1, 2],
    ['TRI', 'Trinidad', 1, 1],
    ['CFG', 'Cienfuegos', 1, 1],
    ['SOR', 'Soroa orchid garden', 1, 1],
    ['BOP', 'Bay of Pigs and Playa Girón', 1, 1],
    ['MPM', 'Matanzas pharmacy museum', 0.5, 1],
    ['VBB', 'Varadero beach bar', 0.5, 1],
  ],
  joseMartiAirport: [
    ['HAV', 'José Martí Airport', 0.5, 1],
  ],
  south: [
    ['PMT', 'Plaza Mayor, Trinidad', 0.5, 1],
    ['CPR', 'Cienfuegos Prado', 0.5, 1],
    ['GIR', 'Playa Girón museum', 0.5, 1],
  ],
  transport: [
    ['$FER', 'Lancha ferry across the bay', 0.5, 1],
    ['$HBT', 'HabanaBusTour T1', 0.5, 2],
    ['$T3', 'Beach bus', 0.5, 2],
    ['$CCO', 'Classic car ride', 0.5, 2],
    ['$COC', 'Coco-taxi', 0.5, 2],
    ['$MAQ', 'Shared almendrón', 0.5, 2],
    ['$HEM', 'Bus to San Francisco de Paula', 0.5, 2],
    ['$VZW', 'Víazul to Viñales', 0.5, 2],
    ['$VZE', 'Víazul to Varadero', 0.5, 2],
    ['$AIR', 'Airport taxi', 0.5, 2],
    ['$TRI', 'Viazul to Trinidad', 0.5, 1],
    ['$SOR', 'Bus to Soroa', 0.5, 1],
    ['$BMA', 'Bus to the Bay of Pigs', 0.5, 1],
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
  ['$FER', 'SFA'], ['$FER', 'REG'],
  ['$FER', 'CRI'], 
  // retune: transport lines and new links
  ['$HBT', 'centroHabana'], ['$HBT', 'vedado'], ['$HBT', 'miramarAndTheWest'], ['$T3', 'centroHabana'], ['$T3', 'COJ'], ['$T3', 'PLE'], ['$CCO', 'oldHavana'],
  ['$CCO', 'malecon'], ['$CCO', 'vedado'], ['$COC', 'oldHavana'], ['$COC', 'centroHabana'], ['$COC', 'acrossTheBay'], ['$MAQ', 'centroHabana'], ['$MAQ', 'vedado'],
  ['$MAQ', 'miramarAndTheWest'], ['$HEM', 'centroHabana'], ['$HEM', 'HEM'], ['$VZW', 'vedado'], ['$VZW', 'LST'], ['$VZW', 'VIN'], ['$VZE', 'vedado'],
  ['$VZE', 'MAT'], ['$VZE', 'VAR'], ['$AIR', 'HAV'], ['$AIR', 'centroHabana'],
  // retune: transport lines and new links
  ['$TRI', 'ELC'], ['$TRI', 'TRI'], ['$TRI', 'CFG'], ['$SOR', 'PAR'], ['$SOR', 'SOR'], ['$BMA', 'PAR'], ['$BMA', 'BOP'],
  // retune: transport lines and new links
  ['VTS', 'VIN'], ['$VZW', 'VTS'], ['CMR', 'LST'], ['CMR', 'SOR'], ['$SOR', 'CMR'], ['MPM', 'MAT'], ['VBB', 'VAR'],
  ['$VZE', 'MPM'], ['$VZE', 'VBB'], ['PMT', 'TRI'], ['CPR', 'CFG'], ['GIR', 'BOP'], ['$TRI', 'PMT'], ['$TRI', 'CPR'],
  ['$BMA', 'GIR'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MPM', 'TRI'], ['MPM', 'CFG'], ['MPM', 'SOR'], ['MPM', 'BOP'], ['VBB', 'TRI'], ['VBB', 'CFG'], ['VBB', 'SOR'], ['VBB', 'BOP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
