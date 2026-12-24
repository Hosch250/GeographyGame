// Chiang Mai destination deck (Grand Tour plan). City deck under Thailand. Not balanced yet.
// Day trips leave from the Arcade bus station, the train station or Chiang Mai Airport (CNX).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChiangmaiDeck',
  title: 'Chiang Mai',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.86, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldCity: [
    ['WPS', 'Wat Phra Singh', 0.5, 2],
    ['WCL', 'Wat Chedi Luang', 0.5, 2],
    ['MCH', 'Monk chat at Wat Chedi Luang', 0.5, 2],
    ['WCM', 'Wat Chiang Man', 0.5, 2],
    ['THA', 'Tha Phae Gate', 0.5, 2],
    ['SWM', 'Sunday Walking Street', 0.5, 2, 'pm'],
    ['LAN', 'Lanna Folklife Museum', 0.5, 2],
    ['ART', 'Chiang Mai City Arts and Cultural Centre', 0.5, 2],
    ['THR', 'Three Kings Monument', 0.5, 2],
    ['MAS', 'Thai massage at the women\'s prison centre', 0.5, 2],
    ['WPP', 'Wat Phan Tao', 0.5, 2],
    ['WLO', 'Wat Lok Molee', 0.5, 2],
  ],
  nimmanAndTheWest: [
    ['NIM', 'Nimmanhaemin cafés', 0.5, 1],
    ['MAY', 'Maya Mall rooftop', 0.5, 1, 'pm'],
    ['UMO', 'Wat Umong tunnels', 0.5, 2],
    ['WSS', 'Wat Suan Dok', 0.5, 2],
    ['CMU', 'Ang Kaew reservoir at CMU', 0.5, 1],
    ['ZOO', 'Chiang Mai Zoo', 0.5, 2],
    ['NSF', 'Night Safari', 0.5, 1, 'pm'],
  ],
  doiSuthep: [
    ['DSU', 'Wat Phra That Doi Suthep', 0.5, 1, 'am'],
    ['MON', 'Monk\'s Trail', 0.5, 1, 'am'],
    ['BHU', 'Bhubing Palace', 0.5, 1],
    ['HMO', 'Doi Pui Hmong village', 0.5, 1],
    ['PHL', 'Wat Pha Lat', 0.5, 1],
  ],
  markets: [
    ['WAR', 'Warorot Market', 0.5, 1, 'am'],
    ['NBZ', 'Night Bazaar', 0.5, 1, 'pm'],
    ['SWS', 'Saturday Wualai Walking Street', 0.5, 1, 'pm'],
    ['JIN', 'Jing Jai farmers\' market', 0.5, 1, 'am'],
    ['KHA', 'Khao soi lunch', 0.5, 1],
    ['KAN', 'Khantoke dinner', 0.5, 1, 'pm'],
    ['COO', 'Thai cooking class on a farm', 0.5, 2],
    ['MUA', 'Muay Thai at Thapae Stadium', 0.5, 1, 'pm'],
    ['SMM', 'Somphet Market', 0.5, 1],
  ],
  crafts: [
    ['BOS', 'Bo Sang umbrella village', 0.5, 2],
    ['SAN', 'San Kamphaeng hot springs', 0.5, 2],
    ['BAA', 'Baan Kang Wat artists\' village', 0.5, 2],
    ['SIL', 'Silverware temple (Wat Sri Suphan)', 0.5, 2],
    ['CEL', 'Celadon workshop', 0.5, 2],
    ['WGS', 'Wat Sri Suphan', 0.5, 2],
  ],
  hillsAndNature: [
    ['ELE', 'Elephant sanctuary', 1, 2],
    ['STI', 'Sticky Waterfall', 0.5, 2],
    ['DIN', 'Doi Inthanon', 1, 2],
    ['MAE', 'Mae Kampong village', 1, 2],
    ['ZIP', 'Jungle zip line', 0.5, 2],
    ['RAF', 'Bamboo rafting on the Mae Taeng', 0.5, 2],
    ['CHD', 'Chiang Dao cave', 1, 2],
    ['GRC', 'Grand Canyon water park', 0.5, 2],
    ['YIP', 'Yi Peng lantern release', 0.5, 1, 'pm'],
    ['HUA', 'Huay Tung Tao lake', 0.5, 2],
    ['MSA', 'Mae Sa waterfall', 0.5, 2],
    ['MHS', 'Mae Hong Son loop', 1, 2],
  ],
  dayTrips: [
    ['WRK', 'Chiang Rai\'s White Temple', 1, 1],
    ['BLU', 'Blue Temple and Black House', 1, 1],
    ['GOL', 'Golden Triangle', 1, 1],
    ['PAI', 'Pai', 1, 1],
    ['LAM', 'Lampang horse carts', 1, 1],
    ['LPH', 'Lamphun', 0.5, 1],
    ['CNX', 'Chiang Mai Airport', 0.5, 2],
    ['CDY', 'Chiang Dao hot springs and Doi Luang', 1, 2],
  ],
  transport: [
    ['$RDT', 'Red songthaew round town', 0.5, 2],
    ['$TUK', 'Tuk-tuk to Nimman', 0.5, 2],
    ['$SDS', 'Songthaew up Doi Suthep', 0.5, 1],
    ['$WSG', 'White songthaew to San Kamphaeng', 0.5, 2],
    ['$YSG', 'Yellow songthaew to Mae Rim', 0.5, 1],
    ['$BIK', 'Bicycle round the moat', 0.5, 2],
    ['$SCN', 'Scooter to the hills', 0.5, 1],
    ['$AIR', 'Taxi to the airport', 0.5, 1],
    ['$DIN', 'Driver to Doi Inthanon', 0.5, 1],
    ['$CDB', 'Bus north to Chiang Dao', 0.5, 1],
    ['$GRN', 'Green bus to Chiang Rai', 0.5, 1],
    ['$PAI', 'Minibus to Pai', 0.5, 1],
    ['$SLP', 'Train to Lamphun and Lampang', 0.5, 1],
  ],
};

export const links = [
  // the old city
  ['WPS', 'WCL'], ['WCL', 'MCH'], ['WCM', 'THA'], ['THA', 'SWM'], ['THR', 'ART'], ['LAN', 'ART'], ['MAS', 'WPS'],
  ['THA', 'WCL'],
  // Nimman and Doi Suthep
  ['NIM', 'MAY'], ['NIM', 'WSS'], ['WSS', 'UMO'], ['UMO', 'CMU'], ['CMU', 'ZOO'], ['ZOO', 'NSF'], ['DSU', 'MON'],
  ['MON', 'UMO'], ['DSU', 'BHU'], ['BHU', 'HMO'], ['PHL', 'MON'], ['ZOO', 'PHL'],
  // the markets and the crafts
  ['WAR', 'NBZ'], ['NBZ', 'THA'], ['SWS', 'WPS'], ['JIN', 'WSS'], ['KHA', 'WAR'], ['KAN', 'NBZ'], ['COO', 'JIN'],
  ['MUA', 'THA'], ['BOS', 'SAN'], ['BOS', 'NBZ'], ['BAA', 'UMO'], ['SIL', 'SWS'], ['CEL', 'BOS'],
  // the hills
  ['ELE', 'MAE'], ['STI', 'CHD'], ['DIN', 'CNX'], ['MAE', 'SAN'], ['ZIP', 'MAE'], ['RAF', 'ELE'], ['CHD', 'ELE'],
  ['GRC', 'CNX'], ['YIP', 'THA'],
  // day trips
  ['CNX', 'WPS'], ['CNX', 'dayTrips'], ['WRK', 'BLU'], ['BLU', 'GOL'], ['PAI', 'CHD'], ['LAM', 'LPH'], ['LPH', 'CNX'],
  // transport
  
  // retune: transport lines and new links
  ['$RDT', 'oldCity'], ['$RDT', 'markets'], ['$RDT', 'WGS'], ['$TUK', 'THA'], ['$TUK', 'NBZ'], ['$TUK', 'nimmanAndTheWest'], ['$SDS', 'CMU'],
  ['$SDS', 'doiSuthep'], ['$WSG', 'WAR'], ['$WSG', 'crafts'], ['$YSG', 'WAR'], ['$YSG', 'HUA'], ['$YSG', 'MSA'], ['$YSG', 'ELE'],
  ['$YSG', 'ZIP'], ['$BIK', 'oldCity'], ['$BIK', 'UMO'], ['$BIK', 'WSS'], ['$BIK', 'BAA'], ['$SCN', 'THA'], ['$SCN', 'STI'],
  ['$SCN', 'GRC'], ['$SCN', 'RAF'], ['$SCN', 'MAE'], ['$AIR', 'CNX'], ['$AIR', 'SWS'], ['$AIR', 'MAY'], ['$DIN', 'MAY'],
  ['$DIN', 'DIN'], ['$CDB', 'WAR'], ['$CDB', 'CHD'], ['$CDB', 'CDY'], ['$GRN', 'WAR'], ['$GRN', 'WRK'], ['$GRN', 'BLU'],
  ['$GRN', 'GOL'], ['$PAI', 'THA'], ['$PAI', 'PAI'], ['$PAI', 'MHS'], ['$SLP', 'NBZ'], ['$SLP', 'LPH'], ['$SLP', 'LAM'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MHS', 'WRK'], ['MHS', 'BLU'], ['MHS', 'GOL'], ['MHS', 'LAM'], ['MHS', 'LPH'], ['MHS', 'MAE'], ['MHS', 'CHD'], ['MHS', 'CDY'],
  ['WRK', 'DIN'], ['WRK', 'PAI'], ['WRK', 'LAM'], ['WRK', 'LPH'], ['WRK', 'STI'], ['WRK', 'GRC'], ['WRK', 'MAE'], ['BLU', 'DIN'],
  ['BLU', 'PAI'], ['BLU', 'LAM'], ['BLU', 'LPH'], ['BLU', 'STI'], ['BLU', 'GRC'], ['BLU', 'MAE'], ['GOL', 'DIN'], ['GOL', 'PAI'],
  ['GOL', 'LAM'], ['GOL', 'LPH'], ['GOL', 'STI'], ['GOL', 'GRC'], ['GOL', 'MAE'], ['LAM', 'PAI'], ['LAM', 'CHD'], ['LAM', 'CDY'],
  ['LPH', 'PAI'], ['LPH', 'CHD'], ['LPH', 'CDY'], ['DIN', 'MAE'], ['DIN', 'CHD'], ['DIN', 'CDY'], ['DIN', 'STI'], ['DIN', 'PAI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
