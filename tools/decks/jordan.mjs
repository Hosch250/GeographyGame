// Jordan destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Amman (AMM) and Aqaba (AQJ) are the airports; JETT buses run Amman to Petra and Aqaba, and a rental car does the King's Highway.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JordanDeck',
  title: 'Jordan',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.83, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  amman: [
    ['AMM', 'Amman Airport', 0.5, 2],
    ['CIT', 'Amman Citadel', 0.5, 2],
    ['TEM', 'Temple of Hercules', 0.5, 2],
    ['ROM', 'Roman Theatre', 0.5, 2],
    ['RAI', 'Rainbow Street', 0.5, 1, 'pm'],
    ['DOW', 'Downtown souks', 0.5, 2],
    ['HAS', 'Hashem falafel', 0.5, 2],
    ['KNA', 'Kunafa at Habibah', 0.5, 2],
    ['KAM', 'King Abdullah Mosque', 0.5, 2],
    ['JMU', 'Jordan Museum', 0.5, 2],
    ['DAR', 'Darat al Funun', 0.5, 2],
    ['COO', 'Jordanian cooking class', 0.5, 2],
    ['MAN', 'Mansaf dinner', 0.5, 1, 'pm'],
    ['WJC', 'Wild Jordan Center', 0.5, 2],
    ['NYM', 'Nymphaeum', 0.5, 2],
  ],
  north: [
    ['JER', 'Jerash', 1, 2],
    ['JFS', 'Jerash Festival', 0.5, 1, 'pm'],
    ['AJL', 'Ajloun Castle', 1, 1],
    ['AJF', 'Ajloun Forest', 1, 2],
    ['UMQ', 'Umm Qais', 1, 2],
    ['PEL', 'Pella', 1, 2],
    ['DES', 'Desert castles', 1, 2],
    ['QAM', 'Qusayr Amra frescoes', 0.5, 1],
    ['AZR', 'Azraq wetlands', 1, 1],
    ['IAA', 'Iraq al-Amir', 0.5, 1],
  ],
  deadSeaAndTheJordanValley: [
    ['DSF', 'Floating in the Dead Sea', 0.5, 1],
    ['DSM', 'Dead Sea mud', 0.5, 1],
    ['BAP', 'Baptism Site', 1, 2],
    ['NEB', 'Mount Nebo', 0.5, 2],
    ['MAD', 'Madaba mosaic map', 0.5, 2],
    ['MUJ', 'Wadi Mujib Siq Trail', 1, 2],
    ['MAI', 'Ma\'in hot springs', 1, 1],
    ['MUK', 'Mukawir, Herod\'s fortress', 1, 1],
    ['LOT', 'Lot\'s Cave', 0.5, 1],
  ],
  kingSHighway: [
    ['KER', 'Kerak Castle', 1, 2],
    ['DAN', 'Dana Biosphere Reserve', 1, 1],
    ['FEY', 'Feynan Ecolodge', 1, 1],
    ['SHO', 'Shobak Castle', 1, 1],
    ['DHA', 'Wadi Dana hike', 1, 1],
    ['GHU', 'Wadi Ghuweir', 1, 1],
    ['WHS', 'Wadi Hasa hike', 1, 1],
  ],
  petra: [
    ['SIQ', 'The Siq', 0.5, 1, 'am'],
    ['TRE', 'The Treasury', 0.5, 2],
    ['MON', 'The Monastery', 1, 2],
    ['HPS', 'High Place of Sacrifice', 0.5, 2],
    ['ROY', 'Royal Tombs', 0.5, 2],
    ['STR', 'Street of Facades', 0.5, 2],
    ['BAC', 'Petra back trail', 1, 2],
    ['NIG', 'Petra by Night', 0.5, 1, 'pm'],
    ['LIT', 'Little Petra', 0.5, 2],
    ['WMU', 'Wadi Musa', 0.5, 2],
    ['TUR', 'Turkish bath in Wadi Musa', 0.5, 1, 'pm'],
    ['PKC', 'Petra Kitchen cooking class', 0.5, 1, 'pm'],
    ['JHA', 'Jabal Haroun', 1, 2],
  ],
  wadiRum: [
    ['JEE', 'Wadi Rum jeep tour', 1, 2],
    ['CAM', 'Camel trek', 0.5, 1],
    ['CMP', 'Bedouin camp night', 0.5, 1, 'pm'],
    ['STA', 'Stargazing', 0.5, 1, 'pm'],
    ['BAL', 'Hot-air balloon over Wadi Rum', 0.5, 1, 'am'],
    ['KHA', 'Khazali Canyon', 0.5, 1],
    ['LAW', 'Lawrence\'s Spring', 0.5, 1],
    ['BUR', 'Burdah Rock Bridge', 1, 1],
    ['ZAR', 'Zarb barbecue', 0.5, 1, 'pm'],
  ],
  aqaba: [
    ['AQJ', 'Aqaba Airport', 0.5, 1],
    ['SNO', 'Red Sea snorkel', 0.5, 1],
    ['DIV', 'Wreck diving', 1, 1],
    ['AQF', 'Aqaba Fort', 0.5, 1],
    ['GLA', 'Glass-bottom boat', 0.5, 1],
    ['BER', 'Berenice beach', 0.5, 1],
  ],
  transport: [
    ['$JET', 'JETT bus', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 1],
    ['$HOR', 'Horse ride into Petra', 0.5, 2],
    ['$TRN', 'Hejaz Railway', 0.5, 1],
    ['$MDH', 'Minibus down the Desert Highway', 0.5, 2],
    ['$FAA', 'Flight Amman–Aqaba', 0.5, 1],
  ],
};

export const links = [
  // Amman
  ['AMM', 'CIT'], ['CIT', 'TEM'], ['TEM', 'ROM'], ['ROM', 'DOW'], ['DOW', 'HAS'], ['DOW', 'KNA'], ['RAI', 'DAR'],
  ['DAR', 'DOW'], ['KAM', 'JMU'], ['JMU', 'ROM'], ['COO', 'RAI'], ['MAN', 'RAI'], ['CIT', 'DAR'],
  // the north
  ['CIT', 'JER'], ['JER', 'JFS'], ['JER', 'AJL'], ['AJL', 'AJF'], ['AJL', 'UMQ'], ['UMQ', 'PEL'], ['AMM', 'DES'],
  ['DES', 'QAM'], ['DES', 'AZR'],
  // the Dead Sea and the Jordan Valley
  ['AMM', 'NEB'], ['NEB', 'MAD'], ['MAD', 'MUK'], ['MUK', 'MAI'], ['MAI', 'DSF'], ['DSF', 'DSM'], ['DSF', 'BAP'],
  ['BAP', 'PEL'], ['DSF', 'MUJ'],
  // the King's Highway
  ['MUJ', 'KER'], ['MAD', 'KER'], ['KER', 'DAN'], ['DAN', 'DHA'], ['DHA', 'FEY'], ['FEY', 'GHU'], ['DAN', 'SHO'],
  ['SHO', 'WMU'],
  // Petra
  ['WMU', 'SIQ'], ['SIQ', 'TRE'], ['TRE', 'STR'], ['STR', 'ROY'], ['ROY', 'HPS'], ['ROY', 'MON'], ['MON', 'BAC'],
  ['BAC', 'LIT'], ['LIT', 'WMU'], ['TRE', 'NIG'], ['WMU', 'TUR'],
  // Wadi Rum and Aqaba
  ['JEE', 'KHA'], ['KHA', 'LAW'], ['JEE', 'BUR'], ['CMP', 'JEE'], ['CMP', 'STA'], ['CMP', 'ZAR'], ['CAM', 'LAW'],
  ['BAL', 'CMP'], ['WMU', 'JEE'], ['AQJ', 'AQF'], ['AQF', 'GLA'], ['GLA', 'SNO'], ['SNO', 'DIV'], ['AQJ', 'JEE'],
  // transport
  ['$JET', 'AMM'], ['$JET', 'DOW'], ['$JET', 'WMU'], ['$JET', 'AQF'], ['$CAR', 'KER'], ['$CAR', 'DAN'],
  ['$CAR', 'SHO'], ['$CAR', 'DES'], ['$CAR', 'UMQ'], ['$CAR', 'MUJ'], ['$CAR', 'JEE'], ['$HOR', 'WMU'],
  ['$HOR', 'SIQ'], ['$TRN', 'AMM'], ['$TRN', 'JEE'],
  // retune: transport lines and new links
  ['$MDH', 'petra'], ['$MDH', 'wadiRum'], ['$MDH', 'aqaba'], ['$FAA', 'AMM'], ['$FAA', 'AQJ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
