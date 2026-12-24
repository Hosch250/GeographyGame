// Kuala Lumpur destination deck (Grand Tour plan). City deck under Malaysia. Not balanced yet.
// Day trips leave from KL Sentral, the TBS bus terminal or KLIA (KUL); the KLIA Ekspres runs from KL Sentral.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KualalumpurDeck',
  title: 'Kuala Lumpur',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.98, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  klcc: [
    ['PET', 'Petronas Towers skybridge', 0.5, 2],
    ['KLP', 'KLCC Park fountain show', 0.5, 2, 'pm'],
    ['AQU', 'Aquaria KLCC', 0.5, 2],
    ['SUR', 'Suria KLCC', 0.5, 2],
    ['HEL', 'Heli Lounge rooftop', 0.5, 1, 'pm'],
    ['TRX', 'TRX and Exchange 106', 0.5, 2],
    ['GPE', 'Galeri Petronas', 0.5, 2],
    ['ASY', 'Asy-Syakirin mosque', 0.5, 2],
  ],
  bukitBintang: [
    ['JAL', 'Jalan Alor night food', 0.5, 1, 'pm'],
    ['PAV', 'Pavilion KL', 0.5, 2],
    ['CAN', 'Changkat bars', 0.5, 2, 'pm'],
    ['REF', 'Reflexology on Bintang Walk', 0.5, 2],
    ['KLT', 'KL Tower and the sky box', 0.5, 2],
    ['ECO', 'KL Forest Eco Park', 0.5, 1, 'am'],
    ['HUT', 'Lot 10 Hutong food court', 0.5, 2],
    ['BTS', 'Berjaya Times Square', 0.5, 2],
  ],
  merdekaAndTheOldCentre: [
    ['MER', 'Merdeka Square', 0.5, 2],
    ['SAB', 'Sultan Abdul Samad Building', 0.5, 2],
    ['MJM', 'Masjid Jamek', 0.5, 2],
    ['RIV', 'River of Life at night', 0.5, 2, 'pm'],
    ['CMK', 'Central Market', 0.5, 2],
    ['KAS', 'Kasturi Walk', 0.5, 2],
    ['TEX', 'Textile Museum', 0.5, 2],
    ['MOE', 'Merdeka 118', 0.5, 2],
    ['RSC', 'Royal Selangor Club', 0.5, 2],
    ['KLG', 'KL City Gallery', 0.5, 2],
  ],
  chinatown: [
    ['PTS', 'Petaling Street', 0.5, 2, 'pm'],
    ['SRI', 'Sri Mahamariamman Temple', 0.5, 2],
    ['GUA', 'Guan Di Temple', 0.5, 2],
    ['KWA', 'Kwai Chai Hong lanes', 0.5, 2],
    ['ZIC', 'Chinatown dim sum', 0.5, 1, 'am'],
    ['CSY', 'Chan See Shu Yuen temple', 0.5, 2],
    ['MLN', 'Merchant\'s Lane café', 0.5, 2],
  ],
  brickfieldsAndTheSouth: [
    ['LIN', 'Little India', 0.5, 2],
    ['THE', 'Thean Hou Temple', 0.5, 2],
    ['NMU', 'National Museum', 0.5, 2],
    ['MAB', 'Mid Valley Megamall', 0.5, 2],
    ['BLR', 'Banana leaf rice', 0.5, 2],
    ['BMV', 'Buddhist Maha Vihara', 0.5, 2],
    ['BGS', 'Bangsar bars', 0.5, 2],
  ],
  lakeGardens: [
    ['PER', 'Perdana Botanical Garden', 0.5, 2],
    ['BIR', 'KL Bird Park', 0.5, 2],
    ['BUT', 'Butterfly Park', 0.5, 2],
    ['IAM', 'Islamic Arts Museum', 0.5, 2],
    ['NMQ', 'National Mosque', 0.5, 2],
    ['TUG', 'National Monument', 0.5, 2],
    ['OLD', 'Old KL railway station', 0.5, 1],
    ['ROY', 'Royal Museum', 0.5, 2],
  ],
  kampungBaruAndChowKit: [
    ['KBA', 'Kampung Baru nasi lemak', 0.5, 1, 'am'],
    ['CHK', 'Chow Kit market', 0.5, 1, 'am'],
    ['PNA', 'Saloma Link bridge at night', 0.5, 1, 'pm'],
    ['MKB', 'Kampung Baru mosque', 0.5, 1],
  ],
  food: [
    ['ROT', 'Roti canai and teh tarik', 0.5, 1, 'am'],
    ['SAT', 'Satay at Kajang', 0.5, 1, 'pm'],
    ['COO', 'Malaysian cooking class', 0.5, 2],
    ['BKT', 'Bak kut teh in Klang', 0.5, 2],
    ['DUR', 'Durian stall', 0.5, 2],
    ['CEN', 'Cendol', 0.5, 2],
    ['NLV', 'Nasi lemak', 0.5, 2],
  ],
  batuCaves: [
    ['BAT', 'Batu Caves', 0.5, 1, 'am'],
  ],
  putrajaya: [
    ['PUT', 'Putrajaya', 0.5, 1],
  ],
  genting: [
    ['GEN', 'Genting Highlands', 1, 1],
    ['CSW', 'Chin Swee Caves Temple', 0.5, 1],
  ],
  frasersHill: [
    ['FRA', 'Fraser\'s Hill', 1, 1],
    ['FCT', 'Fraser\'s Hill clock tower', 0.5, 1],
  ],
  cameronHighlands: [
    ['CAM', 'Cameron Highlands tea', 1, 1],
    ['BRN', 'Brinchang night market', 0.5, 1],
  ],
  melaka: [
    ['MEL', 'Melaka', 1, 1],
    ['JON', 'Jonker Street', 0.5, 1],
  ],
  kualaSelangor: [
    ['FIR', 'Kuala Selangor fireflies', 0.5, 1, 'pm'],
    ['SKY', 'Sky Mirror at Kuala Selangor', 1, 1],
    ['RDG', 'Redang fishing village', 0.5, 1],
  ],
  kanching: [
    ['KAN', 'Kanching waterfalls', 0.5, 1],
  ],
  ipoh: [
    ['IPO', 'Ipoh', 1, 1],
    ['IWC', 'Ipoh old town white coffee', 0.5, 1],
  ],
  klia: [
    ['KUL', 'KLIA Airport', 0.5, 2],
  ],
  dayTrips: [
    ['PDS', 'Port Dickson beaches', 1, 2],
    ['KGE', 'Kuala Gandah elephant sanctuary', 1, 2],
    ['SEK', 'Sekinchan paddy fields', 1, 2],
    ['TNG', 'Taman Negara', 1, 2],
  ],
  portDickson: [
    ['PDT', 'Teluk Kemang', 0.5, 1],
  ],
  pahang: [
    ['BEN', 'Bentong', 0.5, 1],
    ['KTJ', 'Kuala Tahan jetty', 0.5, 1],
  ],
  transport: [
    ['$KLX', 'KLIA Ekspres', 0.5, 1],
    ['$ETS', 'ETS train', 0.5, 2],
    ['$LRT', 'LRT Kelana Jaya line', 0.5, 2],
    ['$MON', 'KL Monorail', 0.5, 2],
    ['$GOK', 'Go KL free bus', 0.5, 2],
    ['$KTM', 'Komuter to Batu Caves', 0.5, 2],
    ['$GEN', 'Bus and Skyway to Genting', 0.5, 1],
    ['$KKB', 'Komuter north and taxi up the hill', 0.5, 2],
    ['$MLB', 'Bus to Melaka', 0.5, 1],
    ['$KSB', 'Bus to Kuala Selangor and Sekinchan', 0.5, 1],
    ['$PDB', 'Bus to Port Dickson', 0.5, 1],
    ['$KGB', 'Bus east to Kuala Gandah and Taman Negara', 0.5, 2],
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
  ['FIR', 'SKY'], ['FIR', 'BAT'], ['KAN', 'BAT'], ['SAT', 'PUT'], ['LIN', 'KUL'],
  // transport
  ['$KLX', 'LIN'], ['$KLX', 'KUL'], ['$KLX', 'PUT'],
  ['$ETS', 'LIN'], ['$ETS', 'IPO'], ['$ETS', 'CAM'],
  // retune: transport lines and new links
  ['$LRT', 'klcc'], ['$LRT', 'merdekaAndTheOldCentre'], ['$LRT', 'chinatown'], ['$LRT', 'brickfieldsAndTheSouth'], ['$LRT', 'kampungBaruAndChowKit'], ['$LRT', 'PUT'], ['$MON', 'brickfieldsAndTheSouth'],
  ['$MON', 'bukitBintang'], ['$MON', 'kampungBaruAndChowKit'], ['$GOK', 'klcc'], ['$GOK', 'bukitBintang'], ['$GOK', 'merdekaAndTheOldCentre'], ['$GOK', 'chinatown'], ['$GOK', 'lakeGardens'],
  ['$KTM', 'brickfieldsAndTheSouth'], ['$KTM', 'OLD'], ['$KTM', 'batuCaves'],
  // retune: transport lines and new links
  ['$GEN', 'LIN'], ['$GEN', 'BTS'], ['$GEN', 'GEN'], ['$KKB', 'OLD'], ['$KKB', 'BAT'], ['$KKB', 'KAN'], ['$KKB', 'FRA'],
  ['$MLB', 'MAB'], ['$MLB', 'KUL'], ['$MLB', 'MEL'], 
  // retune: transport lines and new links
  ['$KSB', 'CHK'], ['$KSB', 'FIR'], ['$KSB', 'SKY'], ['$KSB', 'SEK'], ['$PDB', 'MAB'], ['$PDB', 'PDS'], ['$KGB', 'PTS'],
  ['$KGB', 'KGE'], ['$KGB', 'TNG'],
  // retune: transport lines and new links
  ['CSW', 'GEN'], ['$GEN', 'CSW'], ['FCT', 'FRA'], ['$KKB', 'FCT'], ['BRN', 'CAM'], ['$ETS', 'BRN'], ['JON', 'MEL'],
  ['$MLB', 'JON'], ['IWC', 'IPO'], ['$ETS', 'IWC'], ['PDT', 'PDS'], ['$PDB', 'PDT'], ['BEN', 'KGE'], ['BEN', 'GEN'],
  ['KTJ', 'TNG'], ['$KGB', 'BEN'], ['$KGB', 'KTJ'], ['RDG', 'SEK'], ['$KSB', 'RDG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
