// United Arab Emirates destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Dubai (DXB) and Abu Dhabi (AUH) are the hubs; the Metro runs through Dubai, Etihad Rail and the intercity buses join the emirates, and a rental car reaches the mountains and Liwa.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UaeDeck',
  title: 'United Arab Emirates',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  dubai: [
    ['DXB', 'Dubai Airport', 0.5, 2],
    ['BUR', 'Burj Khalifa', 0.5, 2],
    ['FOU', 'Dubai Fountain', 0.5, 2, 'pm'],
    ['MAL', 'Dubai Mall', 0.5, 2],
    ['FUT', 'Museum of the Future', 0.5, 2],
    ['ABR', 'Abra across the creek', 0.5, 2],
    ['GLD', 'Gold and Spice Souks', 0.5, 2],
    ['FAH', 'Al Fahidi', 0.5, 2],
    ['BUA', 'Burj Al Arab', 0.5, 2, 'pm'],
    ['MAD', 'Madinat Jumeirah', 0.5, 2],
    ['PAL', 'The Palm', 0.5, 2],
    ['ATL', 'Atlantis Aquaventure', 1, 2],
    ['MAR', 'Dubai Marina', 0.5, 2, 'pm'],
    ['SKY', 'Skydive Dubai', 0.5, 2, 'am'],
    ['FRA', 'Dubai Frame', 0.5, 2],
    ['GLV', 'Global Village', 0.5, 2, 'pm'],
    ['SKI', 'Ski Dubai', 0.5, 2],
    ['MIR', 'Miracle Garden', 0.5, 2],
    ['SAF', 'Desert safari', 0.5, 2, 'pm'],
    ['BAL', 'Desert balloon', 0.5, 2, 'am'],
  ],
  abuDhabi: [
    ['AUH', 'Abu Dhabi Airport', 0.5, 2],
    ['SZG', 'Sheikh Zayed Grand Mosque', 0.5, 2],
    ['LOU', 'Louvre Abu Dhabi', 0.5, 2],
    ['QAW', 'Qasr Al Watan', 0.5, 3],
    ['EMP', 'Emirates Palace', 0.5, 3],
    ['COR', 'Abu Dhabi Corniche', 0.5, 2],
    ['FER', 'Ferrari World', 1, 3],
    ['YAS', 'Yas Island', 1, 2],
    ['MAN', 'Mangrove kayak', 0.5, 2],
    ['ZNM', 'Zayed National Museum', 0.5, 3],
  ],
  sharjah: [
    ['SHJ', 'Sharjah Museum of Islamic Civilization', 0.5, 3],
    ['BLU', 'Blue Souk', 0.5, 2],
    ['ART', 'Sharjah Art Foundation', 0.5, 2],
    ['RAI', 'Rain Room', 0.5, 2],
    ['MLE', 'Mleiha archaeology and desert', 1, 2],
    ['ALN', 'Al Noor Island', 0.5, 2],
  ],
  ajmanAndUmmAlQuwain: [
    ['AJM', 'Ajman beach', 0.5, 2],
    ['UAQ', 'Umm Al Quwain mangroves', 1, 2],
    ['DRM', 'Dreamland water park', 1, 2],
  ],
  rasAlKhaimah: [
    ['JAI', 'Jebel Jais', 1, 2],
    ['ZIP', 'Jais Flight zip line', 0.5, 2],
    ['DHA', 'Dhayah Fort', 0.5, 2],
    ['JAZ', 'Al Jazirat Al Hamra ghost town', 0.5, 2],
    ['RAK', 'RAK pearl farm', 0.5, 2],
  ],
  fujairahAndTheEastCoast: [
    ['FUJ', 'Fujairah Fort', 0.5, 3],
    ['BID', 'Al Bidya Mosque', 0.5, 2],
    ['SNO', 'Snoopy Island snorkel', 0.5, 2],
    ['DIB', 'Dibba dhow cruise', 1, 2],
    ['WAD', 'Wadi Wurayah', 1, 2],
    ['FFM', 'Friday Market', 0.5, 2],
  ],
  alAin: [
    ['AIN', 'Al Ain Oasis', 1, 2],
    ['JHA', 'Jebel Hafeet', 1, 2],
    ['AZO', 'Al Ain Zoo', 1, 2],
    ['JAH', 'Al Jahili Fort', 0.5, 2],
    ['CMK', 'Camel market', 0.5, 2, 'am'],
  ],
  westernRegion: [
    ['LIW', 'Liwa Oasis', 1, 2],
    ['MOR', 'Moreeb Dune', 1, 2],
    ['SBY', 'Sir Bani Yas Island', 1, 2],
    ['SAR', 'Qasr Al Sarab', 1, 2],
  ],
  hatta: [
    ['HAT', 'Hatta Dam kayak', 1, 2],
    ['HMB', 'Hatta mountain biking', 1, 2],
  ],
  transport: [
    ['$MET', 'Dubai Metro', 0.5, 2],
    ['$ETR', 'Etihad Rail', 0.5, 2],
    ['$BUS', 'Intercity bus', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
    ['$SEA', 'Seaplane', 0.5, 2],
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
  ['$ETR', 'AUH'], ['$ETR', 'DXB'], ['$ETR', 'FUJ'], ['$ETR', 'SHJ'], ['$ETR', 'RAK'], ['$BUS', 'DXB'],
  ['$BUS', 'AUH'], ['$BUS', 'SHJ'], ['$BUS', 'AIN'], ['$BUS', 'FUJ'], ['$BUS', 'HAT'], ['$CAR', 'JAI'],
  ['$CAR', 'LIW'], ['$CAR', 'HAT'], ['$CAR', 'JHA'], ['$CAR', 'MLE'], ['$CAR', 'WAD'], ['$SEA', 'DXB'],
  ['$SEA', 'AUH'], ['$SEA', 'PAL'], ['$SEA', 'SBY'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['DXB', 'SAF'], ['DXB', 'MAR'], ['DXB', 'MAL'], ['BUR', 'SAF'], ['DXB', 'GLD'], ['FAH', 'PAL'], ['MAR', 'SAF'], ['DXB', 'FRA'],
  ['BUR', 'FOU'], ['MAL', 'PAL'], ['FUT', 'GLD'], ['ABR', 'FAH'], ['BUA', 'MAD'], ['ATL', 'MAR'], ['FRA', 'SKY'], ['GLV', 'SKI'],
  ['MIR', 'SAF'], ['ABR', 'BAL'], ['DXB', 'FOU'], ['BUR', 'MAL'], ['FUT', 'MAD'], ['GLD', 'PAL'], ['FAH', 'MAR'], ['BUA', 'SKY'],
  ['ATL', 'FRA'], ['GLV', 'MIR'], ['SAF', 'SKI'], ['ATL', 'BAL'], ['DXB', 'FUT'], ['BUR', 'GLD'], ['FOU', 'MAL'], ['ABR', 'BUA'],
  ['FAH', 'MAD'], ['PAL', 'SKY'], ['MAR', 'SKI'], ['FRA', 'GLV'], ['BAL', 'MIR'], ['FOU', 'SAF'], ['DXB', 'FAH'], ['BUR', 'FUT'],
  ['MAL', 'MAR'], ['ABR', 'GLD'], ['BUA', 'PAL'], ['MAD', 'SKY'], ['ATL', 'GLV'], ['FRA', 'SKI'], ['BAL', 'SAF'], ['DXB', 'MIR'],
  ['BUR', 'FAH'], ['FOU', 'FUT'], ['MAL', 'SKY'], ['ABR', 'MAD'], ['GLD', 'MAR'], ['BUA', 'FRA'], ['PAL', 'SKI'], ['ATL', 'MIR'],
  ['GLV', 'SAF'], ['BAL', 'DXB'], ['BUR', 'MAD'], ['FOU', 'GLD'], ['MAL', 'SKI'], ['FUT', 'PAL'], ['ABR', 'ATL'], ['FAH', 'SKY'],
  ['BUA', 'MAR'], ['FRA', 'MIR'], ['BAL', 'GLV'], ['MAL', 'SAF'], ['DXB', 'MAD'], ['BUR', 'PAL'], ['FOU', 'MAR'], ['FUT', 'SKY'],
  ['ABR', 'FRA'], ['GLD', 'GLV'], ['FAH', 'SKI'], ['BUA', 'MIR'], ['ATL', 'SAF'], ['BAL', 'BUR'], ['DXB', 'PAL'], ['FOU', 'MAD'],
  ['MAL', 'MIR'], ['FUT', 'MAR'], ['ABR', 'SKY'], ['GLD', 'SKI'], ['FAH', 'FRA'], ['BUA', 'GLV'], ['FUT', 'SAF'], ['ATL', 'DXB'],
  ['BAL', 'FOU'], ['AUH', 'YAS'], ['BUR', 'MAR'], ['ABR', 'MAL'], ['GLD', 'MAD'], ['FAH', 'GLV'], ['BUA', 'SKI'], ['PAL', 'SAF'],
  ['ATL', 'SKY'], ['BAL', 'FRA'], ['BUR', 'MIR'], ['AUH', 'SZG'], ['DXB', 'SKY'], ['FOU', 'PAL'], ['FUT', 'MAL'], ['ABR', 'MAR'],
  ['GLD', 'MIR'], ['FAH', 'SAF'], ['MAD', 'SKI'], ['ATL', 'BUA'], ['AUH', 'LOU'], ['DXB', 'GLV'], ['BUR', 'FRA'], ['BAL', 'MAL'],
  ['AUH', 'QAW'], ['FOU', 'SKY'], ['FUT', 'GLV'], ['ABR', 'PAL'], ['GLD', 'SAF'], ['FAH', 'MIR'], ['MAD', 'MAR'], ['ATL', 'SKI'],
  ['BAL', 'BUA'], ['AUH', 'EMP'], ['COR', 'FER'], ['YAS', 'ZNM'], ['FOU', 'FRA'], ['GLD', 'SHJ'], ['AUH', 'MAN'], ['DXB', 'SKI'],
  ['BUR', 'SKY'], ['FUT', 'MIR'], ['ABR', 'GLV'], ['FAH', 'MAL'], ['BUA', 'SAF'], ['MAD', 'PAL'], ['MAR', 'YAS'], ['SZG', 'ZNM'],
  ['LOU', 'QAW'], ['EMP', 'FER'], ['COR', 'MAN'], ['MLE', 'SHJ'], ['ATL', 'BUR'], ['FRA', 'MAL'], ['BAL', 'FUT'], ['FUJ', 'MLE'],
  ['FOU', 'GLV'], ['ABR', 'DXB'], ['GLD', 'SKY'], ['BUA', 'FAH'], ['MAD', 'MIR'], ['ATL', 'PAL'], ['FRA', 'MAR'], ['BAL', 'SKI'],
  ['AUH', 'COR'], ['SZG', 'YAS'], ['LOU', 'MAN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
