// Chiang Mai destination deck (Grand Tour plan). City deck under Thailand. Not balanced yet.
// Day trips leave from the Arcade bus station, the train station or Chiang Mai Airport (CNX).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChiangmaiDeck',
  title: 'Chiang Mai',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.77, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldCity: [
    ['WPS', 'Wat Phra Singh', 0.5, 3],
    ['WCL', 'Wat Chedi Luang', 0.5, 2],
    ['MCH', 'Monk chat at Wat Chedi Luang', 0.5, 2],
    ['WCM', 'Wat Chiang Man', 0.5, 2],
    ['THA', 'Tha Phae Gate', 0.5, 3],
    ['SWM', 'Sunday Walking Street', 0.5, 2, 'pm'],
    ['LAN', 'Lanna Folklife Museum', 0.5, 3],
    ['ART', 'Chiang Mai City Arts and Cultural Centre', 0.5, 3],
    ['THR', 'Three Kings Monument', 0.5, 2],
    ['MAS', 'Thai massage at the women\'s prison centre', 0.5, 2],
  ],
  nimmanAndTheWest: [
    ['NIM', 'Nimmanhaemin cafés', 0.5, 2],
    ['MAY', 'Maya Mall rooftop', 0.5, 2, 'pm'],
    ['UMO', 'Wat Umong tunnels', 0.5, 2],
    ['WSS', 'Wat Suan Dok', 0.5, 2],
    ['CMU', 'Ang Kaew reservoir at CMU', 0.5, 2],
    ['ZOO', 'Chiang Mai Zoo', 0.5, 2],
    ['NSF', 'Night Safari', 0.5, 2, 'pm'],
  ],
  doiSuthep: [
    ['DSU', 'Wat Phra That Doi Suthep', 0.5, 2, 'am'],
    ['MON', 'Monk\'s Trail', 0.5, 2, 'am'],
    ['BHU', 'Bhubing Palace', 0.5, 2],
    ['HMO', 'Doi Pui Hmong village', 0.5, 2],
    ['PHL', 'Wat Pha Lat', 0.5, 2],
  ],
  markets: [
    ['WAR', 'Warorot Market', 0.5, 2, 'am'],
    ['NBZ', 'Night Bazaar', 0.5, 2, 'pm'],
    ['SWS', 'Saturday Wualai Walking Street', 0.5, 2, 'pm'],
    ['JIN', 'Jing Jai farmers\' market', 0.5, 2, 'am'],
    ['KHA', 'Khao soi lunch', 0.5, 2],
    ['KAN', 'Khantoke dinner', 0.5, 2, 'pm'],
    ['COO', 'Thai cooking class on a farm', 0.5, 2],
    ['MUA', 'Muay Thai at Thapae Stadium', 0.5, 2, 'pm'],
  ],
  crafts: [
    ['BOS', 'Bo Sang umbrella village', 0.5, 2],
    ['SAN', 'San Kamphaeng hot springs', 0.5, 2],
    ['BAA', 'Baan Kang Wat artists\' village', 0.5, 2],
    ['SIL', 'Silverware temple (Wat Sri Suphan)', 0.5, 2],
    ['CEL', 'Celadon workshop', 0.5, 2],
  ],
  hillsAndNature: [
    ['ELE', 'Elephant sanctuary', 1, 2],
    ['STI', 'Sticky Waterfall', 0.5, 2],
    ['DIN', 'Doi Inthanon', 1, 3],
    ['MAE', 'Mae Kampong village', 1, 3],
    ['ZIP', 'Jungle zip line', 0.5, 2],
    ['RAF', 'Bamboo rafting on the Mae Taeng', 0.5, 2],
    ['CHD', 'Chiang Dao cave', 1, 3],
    ['GRC', 'Grand Canyon water park', 0.5, 3],
    ['YIP', 'Yi Peng lantern release', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['WRK', 'Chiang Rai\'s White Temple', 1, 2],
    ['BLU', 'Blue Temple and Black House', 1, 2],
    ['GOL', 'Golden Triangle', 1, 2],
    ['PAI', 'Pai', 1, 2],
    ['LAM', 'Lampang horse carts', 1, 2],
    ['LPH', 'Lamphun', 0.5, 2],
    ['CNX', 'Chiang Mai Airport', 0.5, 3],
  ],
  transport: [
    ['$SGT', 'Songthaew red truck', 0.5, 2],
    ['$TUK', 'Tuk-tuk', 0.5, 2],
    ['$SCO', 'Scooter', 0.5, 2],
    ['$SLP', 'Sleeper train to Bangkok', 0.5, 2],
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
  ['$SGT', 'THA'], ['$SGT', 'WAR'], ['$SGT', 'DSU'], ['$SGT', 'NIM'], ['$SGT', 'CNX'], ['$SGT', 'BOS'],
  ['$TUK', 'THA'], ['$TUK', 'NBZ'], ['$TUK', 'WPS'], ['$TUK', 'NIM'], ['$SCO', 'MON'], ['$SCO', 'MAE'],
  ['$SCO', 'DIN'], ['$SCO', 'PAI'], ['$SCO', 'STI'], ['$SLP', 'CNX'], ['$SLP', 'LAM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
