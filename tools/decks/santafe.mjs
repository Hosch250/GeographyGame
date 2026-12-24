// Santa Fe and northern New Mexico destination deck (Grand Tour plan). Trip deck under the USA. Not balanced yet.
// Albuquerque Sunport (ABQ) is the hub. The Rail Runner and I-25 climb to Santa Fe; the High Road and the Rio Grande
// run north to Taos; Los Alamos and Bandelier sit on the Pajarito Plateau west of Santa Fe, and Abiquiu beyond them.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SantaFeDeck',
  title: 'Santa Fe',
  tripDays: 8,
  templateFullDays: 1,
  highlights: ['PLZ', 'CNR', 'TPB', 'BAN', 'GHR', 'CHA'],
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.03, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['OPR', 'Santa Fe Opera', 0.5, 1, 'pm'],
    ['TNH', 'Ten Thousand Waves', 0.5, 2],
    ['SKY', 'Starry desert skies', 0.5, 1, 'pm'],
    ['SMC', 'San Miguel Chapel', 0.5, 2],
    ['NMH', 'New Mexico History Museum', 0.5, 2],
    ['KAK', 'Kakawa Chocolate House', 0.5, 2],
    ['FMK', 'Santa Fe Farmers\' Market', 0.5, 2],
  ],
  albuquerque: [
    ['ABQ', 'Albuquerque Sunport', 0.5, 2],
    ['OTA', 'Old Town Albuquerque', 0.5, 2],
    ['IPC', 'Indian Pueblo Cultural Center', 0.5, 2],
    ['TRM', 'Sandia Peak Tramway', 0.5, 2],
    ['PET', 'Petroglyph National Monument', 0.5, 2],
    ['BLN', 'Hot-air balloon ride', 0.5, 1, 'am'],
    ['RT6', 'Route 66 on Central Avenue', 0.5, 1, 'pm'],
    ['BBT', 'Breaking Bad tour', 0.5, 2],
    ['BIO', 'ABQ BioPark', 0.5, 2],
    ['NOB', 'Nob Hill', 0.5, 2],
  ],
  taos: [
    ['TPB', 'Taos Pueblo', 0.5, 1],
    ['TPZ', 'Taos Plaza', 0.5, 2],
    ['RGG', 'Rio Grande Gorge Bridge', 0.5, 2],
    ['SFR', 'San Francisco de Asís church', 0.5, 2],
    ['EAR', 'Earthships', 0.5, 1],
    ['TSV', 'Taos Ski Valley', 0.5, 2],
    ['MRM', 'Millicent Rogers Museum', 0.5, 1],
    ['HAR', 'Harwood Museum', 0.5, 1],
  ],
  highRoad: [
    ['CHM', 'El Santuario de Chimayó', 0.5, 1],
    ['TRS', 'Las Trampas', 0.5, 1],
    ['TRU', 'Truchas', 0.5, 1],
    ['WEV', 'Weavers of Chimayó', 0.5, 1],
    ['NAM', 'Nambé Falls', 0.5, 1],
  ],
  plateau: [
    ['BAN', 'Bandelier', 0.5, 1],
    ['LAM', 'Los Alamos', 0.5, 1],
    ['VCL', 'Valles Caldera', 0.5, 1],
    ['BSM', 'Bradbury Science Museum', 0.5, 1],
    ['TSK', 'Tsankawi trail', 0.5, 1],
  ],
  dayTrips: [
    ['GHR', 'Ghost Ranch', 1, 2],
    ['ABI', 'Abiquiu', 1, 2],
    ['CHA', 'Chaco Canyon', 1, 1],
    ['ACM', 'Acoma Sky City', 1, 1],
    ['KKT', 'Kasha-Katuwe Tent Rocks', 1, 1],
    ['OJO', 'Ojo Caliente', 1, 1],
    ['JMZ', 'Jemez Springs', 1, 2],
    ['ENC', 'Enchanted Circle drive', 1, 1],
    ['TRF', 'Rafting the Taos Box', 1, 1],
    ['WSA', 'White Sands', 1, 1],
    ['BIS', 'Bisti Badlands', 1, 1],
  ],
  transport: [
    ['$RRX', 'Rail Runner', 0.5, 2],
    ['$CHB', 'Blue bus to Chimayó', 0.5, 1],
    ['$TAB', 'Bus to Taos', 0.5, 1],
    ['$ATM', 'Bus to Los Alamos', 0.5, 1],
    ['$ENC', 'Drive the Enchanted Circle', 0.5, 1],
    ['$CHV', 'Drive up the Chama valley', 0.5, 1],
    ['$CHA', 'Drive to Chaco and the Bisti', 0.5, 1],
    ['$ACM', 'Drive west on I-40', 0.5, 1],
    ['$WSA', 'Drive south to White Sands', 0.5, 1],
    ['$JMZ', 'Jemez Mountain Trail', 0.5, 1],
    ['$KKT', 'Drive to Tent Rocks', 0.5, 1],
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
  
  // retune: transport lines and new links
  ['$RRX', 'albuquerque'], ['$RRX', 'RLW'], ['$RRX', 'PLZ'], ['$CHB', 'PLZ'], ['$CHB', 'NAM'], ['$CHB', 'CHM'], ['$CHB', 'TRU'],
  ['$TAB', 'PLZ'], ['$TAB', 'RGG'], ['$TAB', 'TPZ'], ['$ATM', 'PLZ'], ['$ATM', 'plateau'], ['$ENC', 'TPZ'], ['$ENC', 'TSV'],
  ['$ENC', 'ENC'], ['$ENC', 'TRF'], ['$CHV', 'PLZ'], ['$CHV', 'OJO'], ['$CHV', 'ABI'], ['$CHV', 'GHR'], ['$CHA', 'ABQ'],
  ['$CHA', 'CHA'], ['$CHA', 'BIS'], ['$ACM', 'OTA'], ['$ACM', 'ACM'], ['$WSA', 'ABQ'], ['$WSA', 'WSA'], ['$JMZ', 'ABQ'],
  ['$JMZ', 'JMZ'], ['$JMZ', 'VCL'], ['$KKT', 'PLZ'], ['$KKT', 'KKT'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GHR', 'ACM'], ['GHR', 'WSA'], ['GHR', 'KKT'], ['ABI', 'ACM'], ['ABI', 'WSA'], ['ABI', 'KKT'], ['OJO', 'ACM'], ['OJO', 'WSA'],
  ['OJO', 'KKT'], ['CHA', 'ACM'], ['CHA', 'WSA'], ['CHA', 'KKT'], ['CHA', 'ENC'], ['CHA', 'TRF'], ['CHA', 'OJO'], ['BIS', 'ACM'],
  ['BIS', 'WSA'], ['BIS', 'KKT'], ['BIS', 'ENC'], ['BIS', 'TRF'], ['BIS', 'OJO'], ['ACM', 'ENC'], ['ACM', 'TRF'], ['ACM', 'JMZ'],
  ['WSA', 'ENC'], ['WSA', 'TRF'], ['WSA', 'JMZ'], ['WSA', 'KKT'], ['ENC', 'KKT'], ['ENC', 'JMZ'], ['TRF', 'KKT'], ['TRF', 'JMZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
