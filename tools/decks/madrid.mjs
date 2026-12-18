// Madrid destination deck (Grand Tour plan). City deck under Spain. Not balanced yet.
// Day trips leave from Atocha for Toledo and Cuenca, Chamartín for Segovia and Ávila, Príncipe Pío for El Escorial, or Barajas (MAD).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MadridDeck',
  title: 'Madrid',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  paseoDelArte: [
    ['PRA', 'The Prado', 0.5, 2],
    ['REI', 'Reina Sofía and Guernica', 0.5, 2],
    ['THY', 'Thyssen-Bornemisza', 0.5, 3],
    ['CXF', 'CaixaForum vertical garden', 0.5, 2],
    ['RET', 'Retiro Park', 0.5, 3],
    ['CRY', 'Crystal Palace in the Retiro', 0.5, 2],
    ['ROW', 'Rowing on the Retiro lake', 0.5, 2],
    ['ATO', 'Atocha station garden', 0.5, 3],
    ['BOT', 'Royal Botanical Garden', 0.5, 2],
  ],
  austrias: [
    ['PLM', 'Plaza Mayor', 0.5, 3],
    ['SMI', 'Mercado de San Miguel', 0.5, 2],
    ['ROY', 'Royal Palace', 0.5, 2],
    ['ALM', 'Almudena Cathedral', 0.5, 3],
    ['SAB', 'Sabatini Gardens', 0.5, 2],
    ['ORI', 'Plaza de Oriente', 0.5, 2],
    ['TEM', 'Temple of Debod at sunset', 0.5, 2, 'pm'],
    ['DES', 'Descalzas Reales', 0.5, 2],
    ['SBT', 'Sobrino de Botín', 0.5, 2, 'pm'],
    ['VIL', 'Plaza de la Villa', 0.5, 2],
  ],
  solAndHuertas: [
    ['SOL', 'Puerta del Sol', 0.5, 2],
    ['HUE', 'Huertas tapas', 0.5, 2, 'pm'],
    ['CHU', 'Chocolate con churros at San Ginés', 0.5, 2],
    ['FLA', 'Flamenco show', 0.5, 2, 'pm'],
    ['ZAR', 'Zarzuela theatre', 0.5, 2, 'pm'],
    ['CIR', 'Círculo de Bellas Artes rooftop', 0.5, 2, 'pm'],
  ],
  laLatinaAndLavapies: [
    ['RAS', 'El Rastro flea market', 0.5, 2, 'am'],
    ['LAT', 'La Latina vermouth', 0.5, 2],
    ['CAV', 'Cava Baja', 0.5, 2, 'pm'],
    ['LAV', 'Lavapiés', 0.5, 2],
    ['MAT', 'Matadero', 0.5, 2],
  ],
  granViaAndTheNorth: [
    ['GRV', 'Gran Vía', 0.5, 2],
    ['MET', 'Metropolis Building', 0.5, 2],
    ['CIB', 'Cibeles Palace view', 0.5, 2],
    ['MAL', 'Malasaña', 0.5, 2, 'pm'],
    ['CHC', 'Chueca', 0.5, 2, 'pm'],
    ['SAL', 'Salamanca shopping', 0.5, 2],
    ['SOR', 'Sorolla Museum', 0.5, 2],
    ['LAZ', 'Lázaro Galdiano Museum', 0.5, 2],
  ],
  stadiumsAndParks: [
    ['BER', 'Bernabéu tour', 0.5, 2],
    ['MCH', 'Real Madrid match', 0.5, 2, 'pm'],
    ['WMS', 'Metropolitano stadium', 0.5, 2],
    ['RIO', 'Madrid Río', 0.5, 2],
    ['CAM', 'Casa de Campo cable car', 0.5, 2],
    ['VEN', 'Las Ventas bullring', 0.5, 2],
  ],
  dayTrips: [
    ['TOL', 'Toledo', 1, 3],
    ['SEG', 'Segovia\'s aqueduct', 1, 3],
    ['ESC', 'El Escorial', 1, 3],
    ['AVI', 'Ávila\'s walls', 1, 3],
    ['ALC', 'Alcalá de Henares', 0.5, 3],
    ['ARA', 'Aranjuez', 1, 3],
    ['CHN', 'Chinchón', 0.5, 2],
    ['CUE', 'Cuenca\'s hanging houses', 1, 3],
    ['SLM', 'Salamanca', 1, 2],
    ['MAD', 'Barajas Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Metro', 0.5, 3],
    ['$CER', 'Cercanías train', 0.5, 2],
    ['$AVE', 'AVE from Atocha', 0.5, 2],
    ['$BIC', 'BiciMAD', 0.5, 2],
  ],
};

export const links = [
  // the Paseo del Arte
  ['PRA', 'THY'], ['PRA', 'BOT'], ['BOT', 'ATO'], ['ATO', 'REI'], ['REI', 'CXF'], ['CXF', 'PRA'], ['PRA', 'RET'],
  ['RET', 'CRY'], ['RET', 'ROW'], ['THY', 'CIB'],
  // the Madrid of the Austrias
  ['PLM', 'SMI'], ['PLM', 'VIL'], ['VIL', 'ALM'], ['ALM', 'ROY'], ['ROY', 'SAB'], ['ROY', 'ORI'], ['ORI', 'DES'],
  ['SAB', 'TEM'], ['SBT', 'PLM'],
  // Sol and Huertas
  ['SOL', 'PLM'], ['SOL', 'DES'], ['SOL', 'CHU'], ['SOL', 'HUE'], ['HUE', 'THY'], ['HUE', 'FLA'], ['ZAR', 'HUE'],
  ['CIR', 'SOL'],
  // La Latina and Lavapiés
  ['PLM', 'LAT'], ['LAT', 'CAV'], ['CAV', 'RAS'], ['RAS', 'LAV'], ['LAV', 'REI'], ['MAT', 'RIO'],
  // the Gran Vía and the north
  ['SOL', 'GRV'], ['GRV', 'MET'], ['MET', 'CIR'], ['MET', 'CIB'], ['GRV', 'MAL'], ['MAL', 'CHC'], ['CHC', 'SAL'],
  ['SAL', 'RET'], ['SOR', 'LAZ'], ['LAZ', 'SAL'], ['SOR', 'CHC'],
  // stadiums and parks
  ['BER', 'MCH'], ['BER', 'LAZ'], ['RIO', 'CAM'], ['CAM', 'TEM'], ['VEN', 'SAL'], ['WMS', 'RIO'], ['RIO', 'ALM'],
  // day trips
  ['TOL', 'ARA'], ['ARA', 'CHN'], ['CHN', 'ALC'], ['ALC', 'MAD'], ['SEG', 'AVI'], ['AVI', 'ESC'], ['ESC', 'SEG'],
  ['SEG', 'SLM'], ['AVI', 'SLM'], ['CUE', 'ARA'], ['MAD', 'BER'],
  // transport
  ['$MET', 'SOL'], ['$MET', 'ATO'], ['$MET', 'GRV'], ['$MET', 'BER'], ['$MET', 'PLM'], ['$MET', 'RIO'],
  ['$MET', 'MAD'], ['$MET', 'WMS'], ['$MET', 'VEN'], ['$CER', 'ATO'], ['$CER', 'SOL'], ['$CER', 'ESC'],
  ['$CER', 'ALC'], ['$CER', 'ARA'], ['$CER', 'MAD'], ['$AVE', 'ATO'], ['$AVE', 'TOL'], ['$AVE', 'SEG'],
  ['$AVE', 'CUE'], ['$BIC', 'RET'], ['$BIC', 'RIO'], ['$BIC', 'MAL'], ['$BIC', 'PLM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
