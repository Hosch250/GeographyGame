// Mumbai destination deck (Grand Tour plan). City deck under South India. Not balanced yet.
// Day trips leave from CST for the Deccan trains, the Gateway of India for Elephanta and Alibaug ferries, or Mumbai Airport (BOM).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MumbaiDeck',
  title: 'Mumbai',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.28, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  colabaAndTheFort: [
    ['GOI', 'Gateway of India', 0.5, 3, 'am'],
    ['TAJ', 'Taj Mahal Palace', 0.5, 3],
    ['COL', 'Colaba Causeway', 0.5, 3],
    ['LEO', 'Leopold Café', 0.5, 3],
    ['CSM', 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya', 0.5, 3],
    ['NGM', 'National Gallery of Modern Art', 0.5, 3],
    ['KAL', 'Kala Ghoda', 0.5, 3],
    ['KGF', 'Kala Ghoda Arts Festival', 0.5, 3],
    ['CST', 'Chhatrapati Shivaji Terminus', 0.5, 3],
    ['UNI', 'University of Mumbai clock tower', 0.5, 3],
    ['FLO', 'Flora Fountain', 0.5, 3],
    ['HOR', 'Horniman Circle', 0.5, 3],
  ],
  southMumbai: [
    ['MAR', 'Marine Drive at sunset', 0.5, 3, 'pm'],
    ['CHO', 'Chowpatty Beach bhel puri', 0.5, 3, 'pm'],
    ['MAL', 'Malabar Hill and the Hanging Gardens', 0.5, 3],
    ['BAN', 'Banganga Tank', 0.5, 3],
    ['HAJ', 'Haji Ali Dargah', 0.5, 3],
    ['MAH', 'Mahalaxmi Temple', 0.5, 3],
    ['DHO', 'Dhobi Ghat', 0.5, 3, 'am'],
    ['MAN', 'Mani Bhavan, Gandhi\'s house', 0.5, 3],
    ['CRA', 'Crawford Market', 0.5, 3, 'am'],
    ['CHB', 'Chor Bazaar', 0.5, 3],
    ['MOH', 'Mohammed Ali Road iftar food', 0.5, 3, 'pm'],
    ['ZAV', 'Zaveri Bazaar', 0.5, 3],
  ],
  centralAndTheSuburbs: [
    ['DHA', 'Dharavi tour', 0.5, 4],
    ['SID', 'Siddhivinayak Temple', 0.5, 3],
    ['WOR', 'Worli Sea Face', 0.5, 4],
    ['SEA', 'Bandra-Worli Sea Link', 0.5, 3],
    ['BSA', 'Bandra street art', 0.5, 2],
    ['BAD', 'Bandstand and Mannat', 0.5, 3],
    ['MTM', 'Mount Mary Church', 0.5, 3],
    ['JUH', 'Juhu Beach', 0.5, 3, 'pm'],
    ['BOL', 'Bollywood studio tour', 0.5, 3],
    ['FIL', 'Bollywood film in a single-screen cinema', 0.5, 3, 'pm'],
    ['PRI', 'Prithvi Theatre', 0.5, 3, 'pm'],
    ['ISK', 'ISKCON Juhu', 0.5, 3],
    ['SGN', 'Sanjay Gandhi National Park', 0.5, 3],
    ['KAN', 'Kanheri Caves', 0.5, 3],
    ['GLO', 'Global Vipassana Pagoda', 0.5, 3],
  ],
  foodAndNights: [
    ['VAD', 'Vada pav', 0.5, 3],
    ['PAV', 'Pav bhaji', 0.5, 4, 'pm'],
    ['IRA', 'Irani café', 0.5, 3, 'am'],
    ['DAB', 'Dabbawalas at lunchtime', 0.5, 3],
    ['CRI', 'Cricket at Wankhede', 0.5, 3, 'pm'],
    ['GAN', 'Ganesh Chaturthi', 0.5, 3],
    ['ROO', 'Rooftop bar', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['ELE', 'Elephanta Caves', 0.5, 3],
    ['LON', 'Lonavala', 1, 3],
    ['KAR', 'Karla Caves', 1, 3],
    ['MAT', 'Matheran toy train', 1, 3],
    ['ALI', 'Alibaug', 1, 3],
    ['MUR', 'Murud-Janjira fort', 1, 3],
    ['NAS', 'Nashik wineries', 1, 3],
    ['AJA', 'Ajanta Caves', 1, 3],
    ['ELL', 'Ellora Caves', 1, 3],
    ['BOM', 'Mumbai Airport', 0.5, 3],
  ],
  transport: [
    ['$LOC', 'Local train', 0.5, 3],
    ['$FER', 'Ferry from the Gateway', 0.5, 3],
    ['$MET', 'Mumbai Metro', 0.5, 4],
    ['$KAA', 'Kaali-peeli taxi', 0.5, 3],
    ['$RIC', 'Auto-rickshaw', 0.5, 3],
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
  ['$LOC', 'CST'], ['$LOC', 'CHO'], ['$LOC', 'MAH'], ['$LOC', 'DHA'], ['$LOC', 'BSA'], ['$LOC', 'JUH'],
  ['$LOC', 'BOL'], ['$LOC', 'GLO'], ['$FER', 'GOI'], ['$FER', 'ELE'], ['$FER', 'ALI'], ['$MET', 'BOM'],
  ['$MET', 'JUH'], ['$MET', 'SID'], ['$MET', 'WOR'], ['$KAA', 'GOI'], ['$KAA', 'CST'], ['$KAA', 'MAR'],
  ['$KAA', 'HAJ'], ['$KAA', 'COL'], ['$RIC', 'BSA'], ['$RIC', 'JUH'], ['$RIC', 'BOL'], ['$RIC', 'BOM'],
  ['$RIC', 'DHA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
