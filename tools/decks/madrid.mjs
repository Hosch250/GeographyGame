// Madrid destination deck (Grand Tour plan). City deck under Spain. Not balanced yet.
// Day trips leave from Atocha for Toledo and Cuenca, Chamartín for Segovia and Ávila, Príncipe Pío for El Escorial, or Barajas (MAD).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MadridDeck',
  title: 'Madrid',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.27, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  paseoDelArte: [
    ['PRA', 'The Prado', 0.5, 3],
    ['REI', 'Reina Sofía and Guernica', 0.5, 3],
    ['THY', 'Thyssen-Bornemisza', 0.5, 3],
    ['CXF', 'CaixaForum vertical garden', 0.5, 3],
    ['RET', 'Retiro Park', 0.5, 3],
    ['CRY', 'Crystal Palace in the Retiro', 0.5, 3],
    ['ROW', 'Rowing on the Retiro lake', 0.5, 3],
    ['ATO', 'Atocha station garden', 0.5, 3],
    ['BOT', 'Royal Botanical Garden', 0.5, 3],
  ],
  austrias: [
    ['PLM', 'Plaza Mayor', 0.5, 3],
    ['SMI', 'Mercado de San Miguel', 0.5, 3],
    ['ROY', 'Royal Palace', 0.5, 3],
    ['ALM', 'Almudena Cathedral', 0.5, 3],
    ['SAB', 'Sabatini Gardens', 0.5, 3],
    ['ORI', 'Plaza de Oriente', 0.5, 3],
    ['TEM', 'Temple of Debod at sunset', 0.5, 3, 'pm'],
    ['DES', 'Descalzas Reales', 0.5, 3],
    ['SBT', 'Sobrino de Botín', 0.5, 3, 'pm'],
    ['VIL', 'Plaza de la Villa', 0.5, 3],
  ],
  solAndHuertas: [
    ['SOL', 'Puerta del Sol', 0.5, 3],
    ['HUE', 'Huertas tapas', 0.5, 3, 'pm'],
    ['CHU', 'Chocolate con churros at San Ginés', 0.5, 3],
    ['FLA', 'Flamenco show', 0.5, 2, 'pm'],
    ['ZAR', 'Zarzuela theatre', 0.5, 2, 'pm'],
    ['CIR', 'Círculo de Bellas Artes rooftop', 0.5, 3, 'pm'],
  ],
  laLatinaAndLavapies: [
    ['RAS', 'El Rastro flea market', 0.5, 2, 'am'],
    ['LAT', 'La Latina vermouth', 0.5, 3],
    ['CAV', 'Cava Baja', 0.5, 3, 'pm'],
    ['LAV', 'Lavapiés', 0.5, 3],
    ['MAT', 'Matadero', 0.5, 3],
  ],
  granViaAndTheNorth: [
    ['GRV', 'Gran Vía', 0.5, 3],
    ['MET', 'Metropolis Building', 0.5, 3],
    ['CIB', 'Cibeles Palace view', 0.5, 3],
    ['MAL', 'Malasaña', 0.5, 3, 'pm'],
    ['CHC', 'Chueca', 0.5, 3, 'pm'],
    ['SAL', 'Salamanca shopping', 0.5, 3],
    ['SOR', 'Sorolla Museum', 0.5, 3],
    ['LAZ', 'Lázaro Galdiano Museum', 0.5, 3],
  ],
  stadiumsAndParks: [
    ['BER', 'Bernabéu tour', 0.5, 3],
    ['MCH', 'Real Madrid match', 0.5, 3, 'pm'],
    ['WMS', 'Metropolitano stadium', 0.5, 3],
    ['RIO', 'Madrid Río', 0.5, 3],
    ['CAM', 'Casa de Campo cable car', 0.5, 3],
    ['VEN', 'Las Ventas bullring', 0.5, 3],
  ],
  toledo: [
    ['TOL', 'Toledo', 1, 3],
  ],
  segovia: [
    ['SEG', 'Segovia\'s aqueduct', 1, 3],
  ],
  elEscorial: [
    ['ESC', 'El Escorial', 1, 3],
  ],
  avila: [
    ['AVI', 'Ávila\'s walls', 1, 3],
  ],
  alcala: [
    ['ALC', 'Alcalá de Henares', 0.5, 3],
  ],
  aranjuezAndChinchon: [
    ['ARA', 'Aranjuez', 1, 3],
    ['CHN', 'Chinchón', 0.5, 3],
  ],
  cuenca: [
    ['CUE', 'Cuenca\'s hanging houses', 1, 3],
  ],
  salamanca: [
    ['SLM', 'Salamanca', 1, 3],
  ],
  barajas: [
    ['MAD', 'Barajas Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Metro', 0.5, 3],
    ['$CER', 'Cercanías train', 0.5, 3],
    ['$AVE', 'AVE from Atocha', 0.5, 3],
    ['$BIC', 'BiciMAD', 0.5, 3],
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
