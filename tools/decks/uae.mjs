// United Arab Emirates destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Dubai (DXB) and Abu Dhabi (AUH) are the hubs; the Metro runs through Dubai, Etihad Rail and the intercity buses join the emirates, and a rental car reaches the mountains and Liwa.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UaeDeck',
  title: 'United Arab Emirates',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.82, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  dubai: [
    ['DXB', 'Dubai Airport', 0.5, 2],
    ['BUR', 'Burj Khalifa', 0.5, 2],
    ['FOU', 'Dubai Fountain', 0.5, 1, 'pm'],
    ['MAL', 'Dubai Mall', 0.5, 2],
    ['FUT', 'Museum of the Future', 0.5, 2],
    ['ABR', 'Abra across the creek', 0.5, 2],
    ['GLD', 'Gold and Spice Souks', 0.5, 2],
    ['FAH', 'Al Fahidi', 0.5, 2],
    ['BUA', 'Burj Al Arab', 0.5, 1, 'pm'],
    ['MAD', 'Madinat Jumeirah', 0.5, 2],
    ['PAL', 'The Palm', 0.5, 2],
    ['ATL', 'Atlantis Aquaventure', 1, 2],
    ['MAR', 'Dubai Marina', 0.5, 1, 'pm'],
    ['SKY', 'Skydive Dubai', 0.5, 1, 'am'],
    ['FRA', 'Dubai Frame', 0.5, 2],
    ['GLV', 'Global Village', 0.5, 1, 'pm'],
    ['SKI', 'Ski Dubai', 0.5, 1],
    ['MIR', 'Miracle Garden', 0.5, 1],
    ['SAF', 'Desert safari', 0.5, 1, 'pm'],
    ['BAL', 'Desert balloon', 0.5, 1, 'am'],
    ['SHI', 'Al Shindagha Museum', 0.5, 1],
    ['LAM', 'La Mer beach', 0.5, 2],
  ],
  abuDhabi: [
    ['AUH', 'Abu Dhabi Airport', 0.5, 1],
    ['SZG', 'Sheikh Zayed Grand Mosque', 0.5, 1],
    ['LOU', 'Louvre Abu Dhabi', 0.5, 1],
    ['QAW', 'Qasr Al Watan', 0.5, 1],
    ['EMP', 'Emirates Palace', 0.5, 1],
    ['COR', 'Abu Dhabi Corniche', 0.5, 1],
    ['FER', 'Ferrari World', 1, 1],
    ['YAS', 'Yas Island', 1, 1],
    ['MAN', 'Mangrove kayak', 0.5, 1],
    ['ZNM', 'Zayed National Museum', 0.5, 1],
    ['SAD', 'Saadiyat beach', 0.5, 1],
    ['WBW', 'Warner Bros. World', 0.5, 1],
  ],
  sharjah: [
    ['SHJ', 'Sharjah Museum of Islamic Civilization', 0.5, 1],
    ['BLU', 'Blue Souk', 0.5, 1],
    ['ART', 'Sharjah Art Foundation', 0.5, 1],
    ['RAI', 'Rain Room', 0.5, 1],
    ['MLE', 'Mleiha archaeology and desert', 1, 1],
    ['ALN', 'Al Noor Island', 0.5, 1],
    ['QAS', 'Al Qasba', 0.5, 1],
  ],
  ajmanAndUmmAlQuwain: [
    ['AJM', 'Ajman beach', 0.5, 1],
    ['UAQ', 'Umm Al Quwain mangroves', 1, 1],
    ['DRM', 'Dreamland water park', 1, 2],
  ],
  rasAlKhaimah: [
    ['JAI', 'Jebel Jais', 1, 1],
    ['ZIP', 'Jais Flight zip line', 0.5, 1],
    ['DHA', 'Dhayah Fort', 0.5, 1],
    ['JAZ', 'Al Jazirat Al Hamra ghost town', 0.5, 1],
    ['RAK', 'RAK pearl farm', 0.5, 1],
    ['WSH', 'Wadi Shawka', 0.5, 1],
  ],
  fujairahAndTheEastCoast: [
    ['FUJ', 'Fujairah Fort', 0.5, 1],
    ['BID', 'Al Bidya Mosque', 0.5, 1],
    ['SNO', 'Snoopy Island snorkel', 0.5, 1],
    ['DIB', 'Dibba dhow cruise', 1, 1],
    ['WAD', 'Wadi Wurayah', 1, 1],
    ['FFM', 'Friday Market', 0.5, 1],
    ['KFK', 'Khor Fakkan amphitheatre and beach', 0.5, 1],
  ],
  alAin: [
    ['AIN', 'Al Ain Oasis', 1, 1],
    ['JHA', 'Jebel Hafeet', 1, 1],
    ['AZO', 'Al Ain Zoo', 1, 1],
    ['JAH', 'Al Jahili Fort', 0.5, 1],
    ['CMK', 'Camel market', 0.5, 1, 'am'],
    ['APM', 'Al Ain Palace Museum', 0.5, 1],
  ],
  westernRegion: [
    ['LIW', 'Liwa Oasis', 1, 1],
    ['MOR', 'Moreeb Dune', 1, 1],
    ['SBY', 'Sir Bani Yas Island', 1, 1],
    ['SAR', 'Qasr Al Sarab', 1, 1],
  ],
  hatta: [
    ['HAT', 'Hatta Dam kayak', 1, 1],
    ['HMB', 'Hatta mountain biking', 1, 1],
  ],
  transport: [
    ['$MET', 'Dubai Metro', 0.5, 1],
    ['$ETR', 'Etihad Rail', 0.5, 1],
    ['$SEA', 'Seaplane', 0.5, 1],
    ['$EBD', 'E101 bus Dubai–Abu Dhabi', 0.5, 2],
    ['$BSF', 'Bus Sharjah–Fujairah', 0.5, 1],
    ['$BHT', 'Bus to Hatta', 0.5, 2],
    ['$DLW', 'Drive to Liwa', 0.5, 1],
    ['$MHF', 'Mountain road Hatta–Fujairah', 0.5, 1],
  ],
};

export const links = [
  // Dubai
  ['DXB', 'FRA'], ['FRA', 'FAH'], ['FAH', 'ABR'], ['ABR', 'GLD'], ['BUR', 'FOU'], ['FOU', 'MAL'], ['MAL', 'SKY'],
  ['BUR', 'FUT'], ['FUT', 'FRA'], ['BUA', 'MAD'], ['MAD', 'PAL'], ['PAL', 'ATL'], ['PAL', 'MAR'], ['MAR', 'SKY'],
  ['SKI', 'MAL'], ['GLV', 'MIR'], ['SAF', 'BAL'], ['BUR', 'BUA'], ['DXB', 'GLV'],
  // Abu Dhabi
  ['MAR', 'YAS'], ['SAF', 'AIN'], ['AUH', 'YAS'], ['YAS', 'FER'], ['AUH', 'SZG'], ['SZG', 'QAW'], ['QAW', 'EMP'],
  ['EMP', 'COR'], ['COR', 'LOU'], ['LOU', 'ZNM'], ['MAN', 'COR'],
  // Sharjah
  ['SHJ', 'BLU'], ['BLU', 'ART'], ['ART', 'RAI'], ['ALN', 'BLU'], ['MLE', 'SAF'], ['SHJ', 'GLD'],
  // Ajman and Umm Al Quwain
  ['AJM', 'SHJ'], ['AJM', 'UAQ'], ['UAQ', 'DRM'],
  // Ras Al Khaimah
  ['UAQ', 'JAZ'], ['JAZ', 'RAK'], ['RAK', 'DHA'], ['DHA', 'JAI'], ['JAI', 'ZIP'],
  // Fujairah and the east coast
  ['FUJ', 'FFM'], ['FFM', 'WAD'], ['WAD', 'BID'], ['BID', 'SNO'], ['SNO', 'DIB'], ['DIB', 'JAI'], ['MLE', 'FUJ'],
  // Al Ain
  ['AIN', 'JHA'], ['AIN', 'AZO'], ['AIN', 'JAH'], ['JAH', 'CMK'],
  // the Western Region and Hatta
  ['LIW', 'MOR'], ['LIW', 'SAR'], ['SBY', 'LIW'], ['AUH', 'LIW'], ['HAT', 'HMB'], ['HAT', 'FFM'], ['SAF', 'HAT'],
  // transport
  ['$MET', 'DXB'], ['$MET', 'BUR'], ['$MET', 'MAL'], ['$MET', 'FAH'], ['$MET', 'MAR'], ['$MET', 'FRA'],
  ['$ETR', 'AUH'], ['$ETR', 'DXB'], ['$ETR', 'FUJ'], ['$ETR', 'SHJ'], ['$ETR', 'RAK'], 
  ['$SEA', 'DXB'],
  ['$SEA', 'AUH'], ['$SEA', 'PAL'], ['$SEA', 'SBY'],
  // retune: transport lines and new links
  ['$EBD', 'dubai'], ['$EBD', 'abuDhabi'], ['$BSF', 'sharjah'], ['$BSF', 'fujairahAndTheEastCoast'], ['$BHT', 'dubai'], ['$BHT', 'hatta'], ['$DLW', 'abuDhabi'],
  ['$DLW', 'LIW'], ['$DLW', 'MOR'], ['$DLW', 'SAR'], ['$MHF', 'hatta'], ['$MHF', 'WAD'], ['$MHF', 'FUJ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
