// Madrid destination deck (Grand Tour plan). City deck under Spain. Not balanced yet.
// Day trips leave from Atocha for Toledo and Cuenca, Chamartín for Segovia and Ávila, Príncipe Pío for El Escorial, or Barajas (MAD).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MadridDeck',
  title: 'Madrid',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 1.03, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  paseoDelArte: [
    ['PRA', 'The Prado', 0.5, 2],
    ['REI', 'Reina Sofía and Guernica', 0.5, 2],
    ['THY', 'Thyssen-Bornemisza', 0.5, 2],
    ['CXF', 'CaixaForum vertical garden', 0.5, 2],
    ['RET', 'Retiro Park', 0.5, 2],
    ['CRY', 'Crystal Palace in the Retiro', 0.5, 2],
    ['ROW', 'Rowing on the Retiro lake', 0.5, 2],
    ['ATO', 'Atocha station garden', 0.5, 2],
    ['BOT', 'Royal Botanical Garden', 0.5, 2],
    ['NAV', 'Naval Museum', 0.5, 2],
    ['MOY', 'Cuesta de Moyano bookstalls', 0.5, 2],
  ],
  austrias: [
    ['PLM', 'Plaza Mayor', 0.5, 2],
    ['SMI', 'Mercado de San Miguel', 0.5, 2],
    ['ROY', 'Royal Palace', 0.5, 2],
    ['ALM', 'Almudena Cathedral', 0.5, 2],
    ['SAB', 'Sabatini Gardens', 0.5, 2],
    ['ORI', 'Plaza de Oriente', 0.5, 2],
    ['TEM', 'Temple of Debod at sunset', 0.5, 1, 'pm'],
    ['DES', 'Descalzas Reales', 0.5, 2],
    ['SBT', 'Sobrino de Botín', 0.5, 1, 'pm'],
    ['VIL', 'Plaza de la Villa', 0.5, 2],
    ['CAR', 'Carboneras convent cookies', 0.5, 2],
    ['PPI', 'Príncipe Pío station', 0.5, 2],
  ],
  solAndHuertas: [
    ['SOL', 'Puerta del Sol', 0.5, 2],
    ['HUE', 'Huertas tapas', 0.5, 1, 'pm'],
    ['CHU', 'Chocolate con churros at San Ginés', 0.5, 1],
    ['FLA', 'Flamenco show', 0.5, 1, 'pm'],
    ['ZAR', 'Zarzuela theatre', 0.5, 1, 'pm'],
    ['CIR', 'Círculo de Bellas Artes rooftop', 0.5, 1, 'pm'],
    ['LAB', 'Casa Labra cod croquettes', 0.5, 1],
    ['RAB', 'Royal Academy of Fine Arts', 0.5, 1],
    ['CCJ', 'Café Central jazz', 0.5, 1],
  ],
  laLatinaAndLavapies: [
    ['RAS', 'El Rastro flea market', 0.5, 1, 'am'],
    ['LAT', 'La Latina vermouth', 0.5, 2],
    ['CAV', 'Cava Baja', 0.5, 1, 'pm'],
    ['LAV', 'Lavapiés', 0.5, 2],
    ['MAT', 'Matadero', 0.5, 2],
    ['SFG', 'San Francisco el Grande', 0.5, 1],
    ['TAB', 'Tabacalera', 0.5, 1],
    ['ESB', 'Estación Sur bus station', 0.5, 2],
    ['PEL', 'Plaza Elíptica', 0.5, 2],
  ],
  granViaAndTheNorth: [
    ['GRV', 'Gran Vía', 0.5, 2],
    ['MET', 'Metropolis Building', 0.5, 2],
    ['CIB', 'Cibeles Palace view', 0.5, 2],
    ['MAL', 'Malasaña', 0.5, 1, 'pm'],
    ['CHC', 'Chueca', 0.5, 1, 'pm'],
    ['SAL', 'Salamanca shopping', 0.5, 2],
    ['SOR', 'Sorolla Museum', 0.5, 2],
    ['LAZ', 'Lázaro Galdiano Museum', 0.5, 2],
    ['MAN', 'National Archaeological Museum', 0.5, 2],
    ['SAN', 'Mercado de San Antón', 0.5, 2],
    ['ROM', 'Museum of Romanticism', 0.5, 2],
    ['PES', 'Plaza de España', 0.5, 2],
    ['CHM', 'Chamartín station', 0.5, 2],
    ['PCA', 'Plaza de Castilla towers', 0.5, 2],
  ],
  stadiumsAndParks: [
    ['BER', 'Bernabéu tour', 0.5, 2],
    ['MCH', 'Real Madrid match', 0.5, 1, 'pm'],
    ['WMS', 'Metropolitano stadium', 0.5, 1],
    ['RIO', 'Madrid Río', 0.5, 2],
    ['CAM', 'Casa de Campo cable car', 0.5, 2],
    ['VEN', 'Las Ventas bullring', 0.5, 2],
    ['ROS', 'Parque del Oeste rose garden', 0.5, 1],
    ['FAR', 'Faro de Moncloa', 0.5, 2],
  ],
  toledo: [
    ['TOL', 'Toledo', 1, 1],
    ['MZP', 'Marzipan in Toledo', 0.5, 1],
  ],
  segovia: [
    ['SEG', 'Segovia\'s aqueduct', 1, 1],
    ['COC', 'Segovia\'s roast suckling pig', 0.5, 1],
  ],
  elEscorial: [
    ['ESC', 'El Escorial', 1, 1],
  ],
  avila: [
    ['AVI', 'Ávila\'s walls', 1, 1],
    ['YEM', 'Yemas de Santa Teresa', 0.5, 1],
  ],
  alcala: [
    ['ALC', 'Alcalá de Henares', 0.5, 1],
  ],
  aranjuezAndChinchon: [
    ['ARA', 'Aranjuez', 1, 1],
    ['CHN', 'Chinchón', 0.5, 1],
  ],
  cuenca: [
    ['CUE', 'Cuenca\'s hanging houses', 1, 1],
  ],
  salamanca: [
    ['SLM', 'Salamanca', 1, 1],
  ],
  barajas: [
    ['MAD', 'Barajas Airport', 0.5, 1],
  ],
  siguenza: [
    ['SIG', 'Sigüenza', 1, 1],
  ],
  manzanares: [
    ['MZR', 'Manzanares el Real', 1, 1],
  ],
  transport: [
    ['$C3', 'Cercanías to Aranjuez', 0.5, 1],
    ['$C8', 'Cercanías to El Escorial', 0.5, 1],
    ['$C2', 'Cercanías to Alcalá', 0.5, 1],
    ['$C1', 'Cercanías to the airport', 0.5, 1],
    ['$AVE', 'High-speed train east', 0.5, 1],
    ['$AVS', 'High-speed train to Segovia', 0.5, 1],
    ['$AVL', 'Train to Ávila and Salamanca', 0.5, 1],
    ['$BTO', 'Bus to Toledo', 0.5, 1],
    ['$BSE', 'Bus to Segovia', 0.5, 1],
    ['$BES', 'Bus to El Escorial', 0.5, 1],
    ['$BAV', 'Bus to Ávila and Salamanca', 0.5, 1],
    ['$BCH', 'Bus to Chinchón', 0.5, 1],
    ['$SIT', 'Train to Sigüenza', 0.5, 1],
    ['$BMZ', 'Bus to Manzanares el Real', 0.5, 1],
    ['$L1', 'Metro Line 1', 0.5, 1],
    ['$L2', 'Metro Line 2', 0.5, 1],
    ['$L5', 'Metro Line 5', 0.5, 1],
    ['$L10', 'Metro Line 10', 0.5, 1],
    ['$L6', 'Metro Line 6', 0.5, 1],
    ['$L8', 'Metro Line 8', 0.5, 1],
    ['$BIC', 'BiciMAD bike', 0.5, 1],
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
  
  // retune: transport lines and new links
  
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$C3', 'SOL'], ['$C3', 'ATO'], ['$C3', 'ARA'], ['$C8', 'ATO'], ['$C8', 'CHM'], ['$C8', 'ESC'], ['$C2', 'ATO'],
  ['$C2', 'CHM'], ['$C2', 'ALC'], ['$C1', 'PPI'], ['$C1', 'ATO'], ['$C1', 'CHM'], ['$C1', 'MAD'], ['$AVE', 'ATO'],
  ['$AVE', 'TOL'], ['$AVE', 'CUE'], ['$AVS', 'CHM'], ['$AVS', 'SEG'], ['$AVL', 'PPI'], ['$AVL', 'AVI'], ['$AVL', 'SLM'],
  ['$BTO', 'PEL'], ['$BTO', 'TOL'], ['$BSE', 'FAR'], ['$BSE', 'SEG'], ['$BES', 'FAR'], ['$BES', 'ESC'], ['$BAV', 'ESB'],
  ['$BAV', 'AVI'], ['$BAV', 'SLM'], ['$BCH', 'RET'], ['$BCH', 'CHN'], ['$SIT', 'CHM'], ['$SIT', 'SIG'], ['$BMZ', 'PCA'],
  ['$BMZ', 'MZR'], ['$L1', 'CHM'], ['$L1', 'PCA'], ['$L1', 'MAL'], ['$L1', 'GRV'], ['$L1', 'SOL'], ['$L1', 'HUE'],
  ['$L1', 'ATO'], ['$L2', 'SAL'], ['$L2', 'RET'], ['$L2', 'CIB'], ['$L2', 'SOL'], ['$L2', 'ORI'], ['$L5', 'RIO'],
  ['$L5', 'LAT'], ['$L5', 'ORI'], ['$L5', 'GRV'], ['$L5', 'CHC'], ['$L5', 'VEN'], ['$L10', 'CAM'], ['$L10', 'PPI'],
  ['$L10', 'PES'], ['$L10', 'MAL'], ['$L10', 'BER'], ['$L10', 'PCA'], ['$L10', 'CHM'], ['$L6', 'FAR'], ['$L6', 'PPI'],
  ['$L6', 'PEL'], ['$L6', 'MAT'], ['$L6', 'ESB'], ['$L8', 'BER'], ['$L8', 'MAD'], ['$BIC', 'ROY'], ['$BIC', 'TEM'],
  ['$BIC', 'ROS'], ['$BIC', 'RIO'], ['$BIC', 'MAT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
