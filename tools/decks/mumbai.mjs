// Mumbai destination deck (Grand Tour plan). City deck under South India. Not balanced yet.
// Day trips leave from CST for the Deccan trains, the Gateway of India for Elephanta and Alibaug ferries, or Mumbai Airport (BOM).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MumbaiDeck',
  title: 'Mumbai',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (mean 0.83, 0.5% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  colabaAndTheFort: [
    ['GOI', 'Gateway of India', 0.5, 2, 'am'],
    ['TAJ', 'Taj Mahal Palace', 0.5, 2],
    ['COL', 'Colaba Causeway', 0.5, 2],
    ['LEO', 'Leopold Café', 0.5, 2],
    ['CSM', 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya', 0.5, 2],
    ['NGM', 'National Gallery of Modern Art', 0.5, 2],
    ['KAL', 'Kala Ghoda', 0.5, 2],
    ['KGF', 'Kala Ghoda Arts Festival', 0.5, 2],
    ['CST', 'Chhatrapati Shivaji Terminus', 0.5, 2],
    ['UNI', 'University of Mumbai clock tower', 0.5, 2],
    ['FLO', 'Flora Fountain', 0.5, 2],
    ['HOR', 'Horniman Circle', 0.5, 2],
    ['AFG', 'Afghan Church', 0.5, 2],
    ['SAS', 'Sassoon Dock at dawn', 0.5, 2],
  ],
  southMumbai: [
    ['MAR', 'Marine Drive at sunset', 0.5, 2, 'pm'],
    ['CHO', 'Chowpatty Beach bhel puri', 0.5, 2, 'pm'],
    ['MAL', 'Malabar Hill and the Hanging Gardens', 0.5, 2],
    ['BAN', 'Banganga Tank', 0.5, 2],
    ['HAJ', 'Haji Ali Dargah', 0.5, 2],
    ['MAH', 'Mahalaxmi Temple', 0.5, 2],
    ['DHO', 'Dhobi Ghat', 0.5, 2, 'am'],
    ['MAN', 'Mani Bhavan, Gandhi\'s house', 0.5, 2],
    ['CRA', 'Crawford Market', 0.5, 2, 'am'],
    ['CHB', 'Chor Bazaar', 0.5, 2],
    ['MOH', 'Mohammed Ali Road iftar food', 0.5, 2, 'pm'],
    ['ZAV', 'Zaveri Bazaar', 0.5, 2],
    ['KOT', 'Khotachiwadi', 0.5, 2],
    ['BDL', 'Bhau Daji Lad Museum', 0.5, 2],
    ['JIJ', 'Jijamata Udyan', 0.5, 2],
  ],
  centralAndTheSuburbs: [
    ['DHA', 'Dharavi tour', 0.5, 2],
    ['SID', 'Siddhivinayak Temple', 0.5, 2],
    ['WOR', 'Worli Sea Face', 0.5, 2],
    ['SEA', 'Bandra-Worli Sea Link', 0.5, 2],
    ['BSA', 'Bandra street art', 0.5, 2],
    ['BAD', 'Bandstand and Mannat', 0.5, 2],
    ['MTM', 'Mount Mary Church', 0.5, 2],
    ['JUH', 'Juhu Beach', 0.5, 1, 'pm'],
    ['BOL', 'Bollywood studio tour', 0.5, 2],
    ['FIL', 'Bollywood film in a single-screen cinema', 0.5, 2, 'pm'],
    ['PRI', 'Prithvi Theatre', 0.5, 1, 'pm'],
    ['ISK', 'ISKCON Juhu', 0.5, 2],
    ['SGN', 'Sanjay Gandhi National Park', 0.5, 2],
    ['KAN', 'Kanheri Caves', 0.5, 2],
    ['GLO', 'Global Vipassana Pagoda', 0.5, 2],
    ['VER', 'Versova Koliwada', 0.5, 2],
    ['CAR', 'Carter Road promenade', 0.5, 2],
  ],
  foodAndNights: [
    ['VAD', 'Vada pav', 0.5, 2],
    ['PAV', 'Pav bhaji', 0.5, 1, 'pm'],
    ['IRA', 'Irani café', 0.5, 1, 'am'],
    ['DAB', 'Dabbawalas at lunchtime', 0.5, 2],
    ['CRI', 'Cricket at Wankhede', 0.5, 1, 'pm'],
    ['GAN', 'Ganesh Chaturthi', 0.5, 2],
    ['ROO', 'Rooftop bar', 0.5, 1, 'pm'],
    ['BSW', 'Bombay sandwich', 0.5, 2],
    ['BDM', 'Kebabs at Bademiya', 0.5, 2],
    ['CHA', 'Cutting chai', 0.5, 2],
  ],
  dayTrips: [
    ['ELE', 'Elephanta Caves', 0.5, 1],
    ['LON', 'Lonavala', 1, 1],
    ['KAR', 'Karla Caves', 1, 1],
    ['MAT', 'Matheran toy train', 1, 1],
    ['ALI', 'Alibaug', 1, 1],
    ['MUR', 'Murud-Janjira fort', 1, 1],
    ['NAS', 'Nashik wineries', 1, 1],
    ['AJA', 'Ajanta Caves', 1, 1],
    ['ELL', 'Ellora Caves', 1, 1],
    ['BOM', 'Mumbai Airport', 0.5, 1],
    ['PUN', 'Pune and Sinhagad', 1, 1],
    ['MBW', 'Mahabaleshwar', 1, 1],
    ['BHA', 'Bhandardara', 1, 1],
  ],
  lonavala: [
    ['LCH', 'Lonavala chikki shops', 0.5, 1],
  ],
  konkan: [
    ['MBE', 'Murud beach', 0.5, 1],
  ],
  aurangabad: [
    ['BKM', 'Bibi ka Maqbara', 0.5, 1],
  ],
  pune: [
    ['SWD', 'Shaniwar Wada', 0.5, 1],
    ['PGN', 'Panchgani tableland', 0.5, 2],
  ],
  nashik: [
    ['PNC', 'Panchavati ghats', 0.5, 1],
  ],
  matheran: [
    ['NRL', 'Neral junction', 0.5, 1],
  ],
  transport: [
    ['$FER', 'Ferry from the Gateway', 0.5, 1],
    ['$WRL', 'Western line local', 0.5, 2],
    ['$CRL', 'Central line local', 0.5, 2],
    ['$M1', 'Metro line 1', 0.5, 1],
    ['$M3', 'Metro Aqua line', 0.5, 2],
    ['$TAX', 'Kaali-peeli taxi', 0.5, 2],
    ['$DEC', 'Deccan Queen to Pune', 0.5, 2],
    ['$NER', 'Local to Neral', 0.5, 2],
    ['$NAS', 'Train to Nashik', 0.5, 2],
    ['$AUR', 'Flight to Aurangabad', 0.5, 1],
    ['$MUB', 'Ferry and bus to Murud', 0.5, 1],
  ],
};

export const links = [
  // Colaba and the Fort
  ['GOI', 'TAJ'], ['TAJ', 'COL'], ['COL', 'LEO'], ['GOI', 'CSM'], ['CSM', 'NGM'], ['NGM', 'KAL'], ['KAL', 'KGF'],
  ['KAL', 'HOR'], ['HOR', 'FLO'], ['FLO', 'UNI'], ['FLO', 'CST'], ['CST', 'CRA'],
  // south Mumbai
  ['UNI', 'MAR'], ['MAR', 'CHO'], ['CHO', 'MAL'], ['MAL', 'BAN'], ['CHO', 'MAN'], ['MAN', 'HAJ'], ['HAJ', 'MAH'],
  ['MAH', 'DHO'], ['CRA', 'MOH'], ['MOH', 'ZAV'], ['ZAV', 'CHB'], ['CRA', 'ZAV'],
  // central Mumbai and the suburbs
  ['HAJ', 'WOR'], ['WOR', 'SEA'], ['SEA', 'BSA'], ['BSA', 'BAD'], ['BAD', 'MTM'], ['WOR', 'SID'], ['SID', 'DHA'],
  ['DHA', 'BOM'], ['BSA', 'JUH'], ['JUH', 'ISK'], ['JUH', 'PRI'], ['BOL', 'SGN'], ['SGN', 'KAN'], ['KAN', 'GLO'],
  ['FIL', 'CST'],
  // food and nights
  ['VAD', 'CST'], ['PAV', 'CHO'], ['IRA', 'KAL'], ['DAB', 'CST'], ['CRI', 'MAR'], ['GAN', 'CHO'], ['ROO', 'WOR'],
  // day trips
  ['GOI', 'ELE'], ['ALI', 'MUR'], ['CST', 'MAT'], ['MAT', 'LON'], ['LON', 'KAR'], ['KAR', 'NAS'], ['NAS', 'ELL'],
  ['ELL', 'AJA'],
  // transport
  ['$FER', 'GOI'], ['$FER', 'ELE'], ['$FER', 'ALI'], 
  // retune: transport lines and new links
  ['KAR', 'LON'],
  // retune: transport lines and new links
  ['$WRL', 'colabaAndTheFort'], ['$WRL', 'southMumbai'], ['$WRL', 'centralAndTheSuburbs'], ['$CRL', 'colabaAndTheFort'], ['$CRL', 'southMumbai'], ['$CRL', 'DHA'], ['$M1', 'JUH'],
  ['$M1', 'VER'], ['$M1', 'BOM'], ['$M3', 'colabaAndTheFort'], ['$M3', 'southMumbai'], ['$M3', 'SID'], ['$M3', 'WOR'], ['$M3', 'BOM'],
  ['$TAX', 'colabaAndTheFort'], ['$TAX', 'southMumbai'], ['$DEC', 'colabaAndTheFort'], ['$DEC', 'LON'], ['$DEC', 'PUN'], ['$NER', 'colabaAndTheFort'], ['$NER', 'MAT'],
  ['$NAS', 'colabaAndTheFort'], ['$NAS', 'NAS'], ['$NAS', 'BHA'], ['$AUR', 'BOM'], ['$AUR', 'AJA'],
  ['$AUR', 'ELL'], 
  // retune: transport lines and new links
  ['$MUB', 'GOI'], ['$MUB', 'MUR'],
  // retune: transport lines and new links
  ['LCH', 'LON'], ['LCH', 'KAR'], ['$DEC', 'LCH'], ['MBE', 'MUR'], ['$MUB', 'MBE'], ['BKM', 'AJA'], ['BKM', 'ELL'],
  ['$AUR', 'BKM'], ['SWD', 'PUN'], ['PGN', 'MBW'], ['$DEC', 'SWD'], ['SWD', 'PGN'], ['PNC', 'NAS'], ['PNC', 'BHA'],
  ['$NAS', 'PNC'], ['NRL', 'MAT'], ['$NER', 'NRL'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['DHA', 'JUH'], ['DHA', 'PRI'], ['DHA', 'ISK'], ['DHA', 'VER'], ['DHA', 'BOL'], ['DHA', 'SGN'], ['DHA', 'KAN'], ['DHA', 'GLO'],
  ['SID', 'JUH'], ['SID', 'PRI'], ['SID', 'ISK'], ['SID', 'VER'], ['SID', 'BOL'], ['SID', 'SGN'], ['SID', 'KAN'], ['SID', 'GLO'],
  ['WOR', 'JUH'], ['WOR', 'PRI'], ['WOR', 'ISK'], ['WOR', 'VER'], ['WOR', 'BOL'], ['WOR', 'SGN'], ['WOR', 'KAN'], ['WOR', 'GLO'],
  ['SEA', 'JUH'], ['SEA', 'PRI'], ['SEA', 'ISK'], ['SEA', 'VER'], ['SEA', 'BOL'], ['SEA', 'SGN'], ['SEA', 'KAN'], ['SEA', 'GLO'],
  ['BSA', 'BOL'], ['BSA', 'SGN'], ['BSA', 'KAN'], ['BSA', 'GLO'], ['BAD', 'BOL'], ['BAD', 'SGN'], ['BAD', 'KAN'], ['BAD', 'GLO'],
  ['MTM', 'BOL'], ['MTM', 'SGN'], ['MTM', 'KAN'], ['MTM', 'GLO'], ['CAR', 'BOL'], ['CAR', 'SGN'], ['CAR', 'KAN'], ['CAR', 'GLO'],
  ['ALI', 'LON'], ['ALI', 'KAR'], ['ALI', 'MAT'], ['ALI', 'PUN'], ['ALI', 'MBW'], ['ALI', 'NAS'], ['ALI', 'BHA'], ['ALI', 'AJA'],
  ['ALI', 'ELL'], ['ALI', 'BOM'], ['MUR', 'LON'], ['MUR', 'KAR'], ['MUR', 'MAT'], ['MUR', 'PUN'], ['MUR', 'MBW'], ['MUR', 'NAS'],
  ['MUR', 'BHA'], ['MUR', 'AJA'], ['MUR', 'ELL'], ['MUR', 'BOM'], ['LON', 'NAS'], ['LON', 'BHA'], ['LON', 'AJA'], ['LON', 'ELL'],
  ['KAR', 'NAS'], ['KAR', 'BHA'], ['KAR', 'AJA'], ['KAR', 'ELL'], ['MAT', 'NAS'], ['MAT', 'BHA'], ['MAT', 'AJA'], ['MAT', 'ELL'],
  ['PUN', 'NAS'], ['PUN', 'BHA'], ['PUN', 'AJA'], ['PUN', 'ELL'], ['PUN', 'MAT'], ['MBW', 'NAS'], ['MBW', 'BHA'], ['MBW', 'AJA'],
  ['MBW', 'ELL'], ['MBW', 'MAT'], ['NAS', 'AJA'], ['NAS', 'ELL'], ['BHA', 'AJA'], ['BHA', 'ELL'], ['MBW', 'LON'], ['MBW', 'KAR'],
  ['AJA', 'ELE'], ['AJA', 'BOM'], ['ELL', 'ELE'], ['ELL', 'BOM'], ['ELE', 'LON'], ['ELE', 'KAR'], ['ELE', 'MAT'], ['ELE', 'PUN'],
  ['ELE', 'MBW'], ['ELE', 'NAS'], ['ELE', 'BHA'], ['ELE', 'MUR'], ['BOM', 'LON'], ['BOM', 'KAR'], ['BOM', 'MAT'], ['BOM', 'NAS'],
  ['BOM', 'PUN'], ['BOM', 'MBW'], ['BOM', 'BHA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
