// Santa Fe and northern New Mexico destination deck (Grand Tour plan). Trip deck under the USA. Not balanced yet.
// Albuquerque Sunport (ABQ) is the hub. The Rail Runner and I-25 climb to Santa Fe; the High Road and the Rio Grande
// run north to Taos; Los Alamos and Bandelier sit on the Pajarito Plateau west of Santa Fe, and Abiquiu beyond them.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SantaFeDeck',
  title: 'Santa Fe',
  tripDays: 8,
  templateFullDays: 2,
  highlights: ['PLZ', 'CNR', 'TPB', 'BAN', 'GHR', 'CHA'],
  summary: 'not balanced yet',
};

export const areas = {
  santaFe: [
    ['PLZ', 'Santa Fe Plaza', 0.5, 2],
    ['PGV', 'Palace of the Governors', 0.5, 2],
    ['CNR', 'Canyon Road', 0.5, 2],
    ['OKF', 'Georgia O\'Keeffe Museum', 0.5, 2],
    ['LOR', 'Loretto Chapel', 0.5, 2],
    ['CAT', 'Cathedral of St Francis', 0.5, 2],
    ['MEW', 'Meow Wolf', 0.5, 2],
    ['MMH', 'Museum Hill', 0.5, 2],
    ['RLW', 'Railyard', 0.5, 2],
    ['GCH', 'Green chile', 0.5, 2],
    ['OPR', 'Santa Fe Opera', 0.5, 2, 'pm'],
    ['TNH', 'Ten Thousand Waves', 0.5, 2],
    ['SKY', 'Starry desert skies', 0.5, 2, 'pm'],
  ],
  albuquerque: [
    ['ABQ', 'Albuquerque Sunport', 0.5, 2],
    ['OTA', 'Old Town Albuquerque', 0.5, 2],
    ['IPC', 'Indian Pueblo Cultural Center', 0.5, 2],
    ['TRM', 'Sandia Peak Tramway', 0.5, 2],
    ['PET', 'Petroglyph National Monument', 0.5, 2],
    ['BLN', 'Hot-air balloon ride', 0.5, 2, 'am'],
    ['RT6', 'Route 66 on Central Avenue', 0.5, 2, 'pm'],
  ],
  taos: [
    ['TPB', 'Taos Pueblo', 0.5, 2],
    ['TPZ', 'Taos Plaza', 0.5, 2],
    ['RGG', 'Rio Grande Gorge Bridge', 0.5, 2],
    ['SFR', 'San Francisco de Asís church', 0.5, 2],
    ['EAR', 'Earthships', 0.5, 2],
    ['TSV', 'Taos Ski Valley', 0.5, 2],
  ],
  highRoad: [
    ['CHM', 'El Santuario de Chimayó', 0.5, 2],
    ['TRS', 'Las Trampas', 0.5, 2],
    ['TRU', 'Truchas', 0.5, 2],
    ['WEV', 'Weavers of Chimayó', 0.5, 2],
  ],
  plateau: [
    ['BAN', 'Bandelier', 0.5, 2],
    ['LAM', 'Los Alamos', 0.5, 2],
    ['VCL', 'Valles Caldera', 0.5, 2],
  ],
  dayTrips: [
    ['GHR', 'Ghost Ranch', 1, 2],
    ['ABI', 'Abiquiu', 1, 2],
    ['CHA', 'Chaco Canyon', 1, 2],
    ['ACM', 'Acoma Sky City', 1, 2],
    ['KKT', 'Kasha-Katuwe Tent Rocks', 1, 2],
    ['OJO', 'Ojo Caliente', 1, 2],
    ['JMZ', 'Jemez Springs', 1, 2],
    ['ENC', 'Enchanted Circle drive', 1, 2],
    ['TRF', 'Rafting the Taos Box', 1, 2],
  ],
  transport: [
    ['$RRX', 'Rail Runner Express', 0.5, 2],
    ['$I25', 'Drive up I-25', 0.5, 2],
    ['$LRD', 'The Low Road to Taos', 0.5, 2],
  ],
};

export const links = [
  // Albuquerque and Santa Fe
  ['OTA', 'PLZ'], ['IPC', 'MMH'], ['ABQ', 'PLZ'], ['TRM', 'TNH'], ['GCH', 'OTA'],
  // the plateau
  ['BAN', 'PLZ'], ['LAM', 'PLZ'], ['VCL', 'JMZ'], ['BAN', 'KKT'], ['LAM', 'GHR'], ['VCL', 'GHR'],
  // the High Road and Taos
  ['CHM', 'PLZ'], ['CHM', 'CNR'], ['TRS', 'SFR'], ['TRU', 'TPZ'], ['SFR', 'TRS'],
  // day trips
  ['GHR', 'ABI'], ['ABI', 'OJO'], ['OJO', 'TPZ'], ['OKF', 'GHR'], ['OKF', 'ABI'], ['ACM', 'ABQ'], ['ACM', 'OTA'],
  ['CHA', 'ABQ'], ['CHA', 'IPC'], ['KKT', 'ABQ'], ['KKT', 'PLZ'], ['JMZ', 'ABQ'], ['ENC', 'TPZ'], ['ENC', 'TSV'],
  ['TRF', 'RGG'], ['TRF', 'TPZ'], ['ACM', 'CHA'], ['PET', 'ACM'],
  // transport
  ['$RRX', 'ABQ'], ['$RRX', 'OTA'], ['$RRX', 'RLW'], ['$RRX', 'PLZ'], ['$I25', 'ABQ'], ['$I25', 'PLZ'], ['$I25', 'KKT'],
  ['$I25', 'IPC'], ['$LRD', 'PLZ'], ['$LRD', 'TPZ'], ['$LRD', 'OJO'], ['$LRD', 'RGG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
