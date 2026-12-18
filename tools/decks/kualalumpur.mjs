// Kuala Lumpur destination deck (Grand Tour plan). City deck under Malaysia. Not balanced yet.
// Day trips leave from KL Sentral, the TBS bus terminal or KLIA (KUL); the KLIA Ekspres runs from KL Sentral.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KualalumpurDeck',
  title: 'Kuala Lumpur',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 5.3 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  klcc: [
    ['PET', 'Petronas Towers skybridge', 0.5, 2],
    ['KLP', 'KLCC Park fountain show', 0.5, 2, 'pm'],
    ['AQU', 'Aquaria KLCC', 0.5, 2],
    ['SUR', 'Suria KLCC', 0.5, 2],
    ['HEL', 'Heli Lounge rooftop', 0.5, 2, 'pm'],
    ['TRX', 'TRX and Exchange 106', 0.5, 2],
  ],
  bukitBintang: [
    ['JAL', 'Jalan Alor night food', 0.5, 2, 'pm'],
    ['PAV', 'Pavilion KL', 0.5, 2],
    ['CAN', 'Changkat bars', 0.5, 2, 'pm'],
    ['REF', 'Reflexology on Bintang Walk', 0.5, 2],
    ['KLT', 'KL Tower and the sky box', 0.5, 2],
    ['ECO', 'KL Forest Eco Park', 0.5, 2, 'am'],
  ],
  merdekaAndTheOldCentre: [
    ['MER', 'Merdeka Square', 0.5, 3],
    ['SAB', 'Sultan Abdul Samad Building', 0.5, 2],
    ['MJM', 'Masjid Jamek', 0.5, 3],
    ['RIV', 'River of Life at night', 0.5, 2, 'pm'],
    ['CMK', 'Central Market', 0.5, 2],
    ['KAS', 'Kasturi Walk', 0.5, 2],
    ['TEX', 'Textile Museum', 0.5, 2],
    ['MOE', 'Merdeka 118', 0.5, 2],
  ],
  chinatown: [
    ['PTS', 'Petaling Street', 0.5, 2, 'pm'],
    ['SRI', 'Sri Mahamariamman Temple', 0.5, 2],
    ['GUA', 'Guan Di Temple', 0.5, 2],
    ['KWA', 'Kwai Chai Hong lanes', 0.5, 2],
    ['ZIC', 'Chinatown dim sum', 0.5, 2, 'am'],
  ],
  brickfieldsAndTheSouth: [
    ['LIN', 'Little India', 0.5, 3],
    ['THE', 'Thean Hou Temple', 0.5, 2],
    ['NMU', 'National Museum', 0.5, 2],
    ['MAB', 'Mid Valley Megamall', 0.5, 2],
  ],
  lakeGardens: [
    ['PER', 'Perdana Botanical Garden', 0.5, 2],
    ['BIR', 'KL Bird Park', 0.5, 2],
    ['BUT', 'Butterfly Park', 0.5, 2],
    ['IAM', 'Islamic Arts Museum', 0.5, 2],
    ['NMQ', 'National Mosque', 0.5, 2],
    ['TUG', 'National Monument', 0.5, 2],
    ['OLD', 'Old KL railway station', 0.5, 2],
  ],
  kampungBaruAndChowKit: [
    ['KBA', 'Kampung Baru nasi lemak', 0.5, 2, 'am'],
    ['CHK', 'Chow Kit market', 0.5, 2, 'am'],
    ['PNA', 'Saloma Link bridge at night', 0.5, 2, 'pm'],
  ],
  food: [
    ['ROT', 'Roti canai and teh tarik', 0.5, 2, 'am'],
    ['SAT', 'Satay at Kajang', 0.5, 2, 'pm'],
    ['COO', 'Malaysian cooking class', 0.5, 2],
  ],
  dayTrips: [
    ['BAT', 'Batu Caves', 0.5, 2, 'am'],
    ['PUT', 'Putrajaya', 0.5, 3],
    ['GEN', 'Genting Highlands', 1, 3],
    ['FRA', 'Fraser\'s Hill', 1, 3],
    ['CAM', 'Cameron Highlands tea', 1, 3],
    ['MEL', 'Melaka', 1, 3],
    ['FIR', 'Kuala Selangor fireflies', 0.5, 2, 'pm'],
    ['SKY', 'Sky Mirror at Kuala Selangor', 1, 3],
    ['KAN', 'Kanching waterfalls', 0.5, 3],
    ['IPO', 'Ipoh', 1, 3],
    ['KUL', 'KLIA Airport', 0.5, 3],
  ],
  transport: [
    ['$LRT', 'LRT and MRT', 0.5, 2],
    ['$MON', 'KL Monorail', 0.5, 2],
    ['$GOK', 'Go KL free bus', 0.5, 2],
    ['$KLX', 'KLIA Ekspres', 0.5, 2],
    ['$ETS', 'ETS train', 0.5, 2],
  ],
};

export const links = [
  // KLCC
  ['PET', 'KLP'], ['KLP', 'AQU'], ['PET', 'SUR'], ['SUR', 'HEL'], ['HEL', 'TRX'],
  // Bukit Bintang
  ['JAL', 'PAV'], ['PAV', 'CAN'], ['CAN', 'KLT'], ['KLT', 'ECO'], ['REF', 'JAL'], ['TRX', 'PAV'], ['PAV', 'KLP'],
  // Merdeka and the old centre
  ['MER', 'SAB'], ['SAB', 'MJM'], ['MJM', 'RIV'], ['MER', 'TEX'], ['CMK', 'KAS'], ['KAS', 'PTS'], ['MOE', 'PTS'],
  ['RIV', 'CMK'],
  // Chinatown
  ['PTS', 'SRI'], ['SRI', 'GUA'], ['GUA', 'KWA'], ['KWA', 'ZIC'], ['PTS', 'KWA'],
  // Brickfields and the south
  ['LIN', 'NMU'], ['NMU', 'THE'], ['MAB', 'THE'], ['NMU', 'PER'],
  // the Lake Gardens
  ['PER', 'BIR'], ['BIR', 'BUT'], ['BUT', 'IAM'], ['IAM', 'NMQ'], ['NMQ', 'OLD'], ['PER', 'TUG'], ['TUG', 'MER'],
  // Kampung Baru and Chow Kit
  ['KBA', 'CHK'], ['CHK', 'PNA'], ['PNA', 'KLP'], ['KBA', 'PET'],
  // food
  ['ROT', 'MJM'], ['SAT', 'JAL'], ['COO', 'CAN'],
  // day trips
  ['CHK', 'BAT'], ['BAT', 'GEN'], ['GEN', 'FRA'], ['FRA', 'CAM'], ['CAM', 'IPO'], ['PUT', 'KUL'], ['KUL', 'MEL'],
  ['FIR', 'SKY'], ['KAN', 'BAT'], ['SAT', 'PUT'], ['LIN', 'KUL'],
  // transport
  ['$LRT', 'PET'], ['$LRT', 'MJM'], ['$LRT', 'PTS'], ['$LRT', 'LIN'], ['$LRT', 'KBA'], ['$LRT', 'PUT'],
  ['$MON', 'LIN'], ['$MON', 'PAV'], ['$MON', 'JAL'], ['$MON', 'CHK'], ['$GOK', 'PET'], ['$GOK', 'PAV'],
  ['$GOK', 'MER'], ['$GOK', 'CMK'], ['$GOK', 'KLT'], ['$KLX', 'LIN'], ['$KLX', 'KUL'], ['$KLX', 'PUT'],
  ['$ETS', 'LIN'], ['$ETS', 'IPO'], ['$ETS', 'CAM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
