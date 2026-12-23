// Melbourne destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from Southern Cross for V/Line country trains, Flinders Street for the suburbs, or Tullamarine (MEL) by SkyBus.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MelbourneDeck',
  title: 'Melbourne',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.58, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  cbd: [
    ['FED', 'Federation Square', 0.5, 3],
    ['FLI', 'Flinders Street Station', 0.5, 3],
    ['HOS', 'Hosier Lane street art', 0.5, 2],
    ['DEG', 'Degraves Street coffee', 0.5, 2, 'am'],
    ['LAN', 'Laneways and arcades walk', 0.5, 2],
    ['ROY', 'Royal Arcade', 0.5, 2],
    ['SLV', 'State Library Victoria', 0.5, 2],
    ['OGL', 'Old Melbourne Gaol', 0.5, 3],
    ['QVM', 'Queen Victoria Market', 0.5, 2, 'am'],
    ['QVN', 'Queen Victoria night market', 0.5, 2, 'pm'],
    ['CHI', 'Chinatown dumplings', 0.5, 2],
    ['ROO', 'Rooftop bar', 0.5, 3, 'pm'],
    ['ACM', 'ACMI screen museum', 0.5, 2],
    ['EUR', 'Melbourne Skydeck', 0.5, 3],
  ],
  southbankAndTheArts: [
    ['NGV', 'NGV International', 0.5, 2],
    ['ART', 'Arts Centre performance', 0.5, 2, 'pm'],
    ['CRN', 'Crown casino fire show', 0.5, 2, 'pm'],
    ['YAR', 'Yarra River cruise', 0.5, 2],
  ],
  parksAndSport: [
    ['MCG', 'MCG and the sports museum', 0.5, 2],
    ['AFL', 'AFL footy at the MCG', 0.5, 2, 'pm'],
    ['TEN', 'Rod Laver Arena tennis', 0.5, 2],
    ['BOT', 'Royal Botanic Gardens', 0.5, 2],
    ['SHR', 'Shrine of Remembrance', 0.5, 2],
    ['FIT', 'Fitzroy Gardens and Cooks\' Cottage', 0.5, 2],
    ['ALB', 'Albert Park lake', 0.5, 2],
    ['ZOO', 'Melbourne Zoo', 0.5, 2],
  ],
  innerSuburbs: [
    ['FTZ', 'Fitzroy\'s Brunswick Street', 0.5, 2],
    ['COL', 'Collingwood bars', 0.5, 1, 'pm'],
    ['CAR', 'Carlton\'s Lygon Street', 0.5, 2, 'pm'],
    ['MUS', 'Melbourne Museum', 0.5, 2],
    ['REB', 'Royal Exhibition Building', 0.5, 2],
    ['RIC', 'Richmond\'s Victoria Street pho', 0.5, 2],
    ['PRA', 'Prahran Market', 0.5, 2, 'am'],
    ['CHA', 'Chapel Street', 0.5, 2],
    ['BRU', 'Brunch in Fitzroy', 0.5, 2, 'am'],
  ],
  bayside: [
    ['STK', 'St Kilda pier penguins', 0.5, 2, 'pm'],
    ['LUN', 'Luna Park', 0.5, 2],
    ['ACL', 'Acland Street cake shops', 0.5, 2],
    ['BRI', 'Brighton bathing boxes', 0.5, 2],
    ['WIL', 'Williamstown', 0.5, 2],
  ],
  greatOceanRoad: [
    ['GOR', 'Great Ocean Road', 1, 3],
    ['APO', 'Twelve Apostles', 1, 3],
  ],
  phillipIsland: [
    ['PHI', 'Phillip Island penguin parade', 1, 3],
  ],
  yarraValley: [
    ['YVA', 'Yarra Valley wineries', 1, 2],
    ['HEA', 'Healesville Sanctuary', 1, 2],
  ],
  dandenongs: [
    ['DAN', 'Dandenong Ranges', 1, 3],
    ['PUF', 'Puffing Billy steam train', 0.5, 3],
  ],
  mornington: [
    ['MOR', 'Mornington Peninsula hot springs', 1, 3],
  ],
  wilsonsProm: [
    ['WIS', 'Wilsons Promontory', 1, 2],
  ],
  grampians: [
    ['GRM', 'The Grampians', 1, 3],
  ],
  ballarat: [
    ['BAL', 'Ballarat\'s Sovereign Hill', 1, 3],
  ],
  hangingRock: [
    ['HAN', 'Hanging Rock', 0.5, 3],
  ],
  tullamarine: [
    ['MEL', 'Tullamarine Airport', 0.5, 3],
  ],
  transport: [
    ['$TRM', 'Free tram zone', 0.5, 2],
    ['$CCT', 'City Circle tram', 0.5, 2],
    ['$VLN', 'V/Line train', 0.5, 2],
    ['$FER', 'Ferry to Williamstown', 0.5, 2],
    ['$SKB', 'SkyBus', 0.5, 2],
  ],
};

export const links = [
  // the CBD
  ['FED', 'FLI'], ['FLI', 'DEG'], ['DEG', 'HOS'], ['HOS', 'FED'], ['DEG', 'LAN'], ['LAN', 'ROY'], ['ROY', 'EUR'],
  ['LAN', 'CHI'], ['CHI', 'SLV'], ['SLV', 'OGL'], ['SLV', 'QVM'], ['QVM', 'QVN'], ['ROO', 'CHI'], ['ACM', 'FED'],
  ['EUR', 'YAR'],
  // Southbank and the arts
  ['FED', 'NGV'], ['NGV', 'ART'], ['ART', 'YAR'], ['YAR', 'CRN'],
  // parks and sport
  ['FED', 'MCG'], ['MCG', 'AFL'], ['MCG', 'TEN'], ['MCG', 'FIT'], ['TEN', 'BOT'], ['BOT', 'SHR'], ['SHR', 'NGV'],
  ['FIT', 'FED'], ['ALB', 'SHR'], ['ZOO', 'QVM'],
  // the inner suburbs
  ['FIT', 'FTZ'], ['FTZ', 'COL'], ['FTZ', 'BRU'], ['FTZ', 'CAR'], ['CAR', 'MUS'], ['MUS', 'REB'], ['REB', 'FIT'],
  ['COL', 'RIC'], ['RIC', 'TEN'], ['PRA', 'CHA'], ['CHA', 'ALB'], ['CAR', 'ZOO'],
  // bayside
  ['STK', 'LUN'], ['LUN', 'ACL'], ['STK', 'ALB'], ['STK', 'BRI'], ['WIL', 'YAR'],
  // day trips
  ['WIL', 'GOR'], ['GOR', 'APO'], ['APO', 'GRM'], ['GRM', 'BAL'], ['BAL', 'HAN'], ['HAN', 'MEL'], ['STK', 'MOR'],
  ['MOR', 'PHI'], ['PHI', 'WIS'], ['RIC', 'DAN'], ['DAN', 'PUF'], ['DAN', 'YVA'], ['YVA', 'HEA'],
  // transport
  ['$TRM', 'FED'], ['$TRM', 'FLI'], ['$TRM', 'QVM'], ['$TRM', 'STK'], ['$TRM', 'CHA'], ['$TRM', 'RIC'],
  ['$TRM', 'CAR'], ['$TRM', 'MUS'], ['$TRM', 'ALB'], ['$CCT', 'FLI'], ['$CCT', 'FED'], ['$CCT', 'OGL'],
  ['$CCT', 'REB'], ['$CCT', 'CRN'], ['$CCT', 'QVM'], ['$VLN', 'FLI'], ['$VLN', 'BAL'], ['$VLN', 'GRM'],
  ['$VLN', 'GOR'], ['$FER', 'WIL'], ['$FER', 'YAR'], ['$FER', 'STK'], ['$SKB', 'FLI'], ['$SKB', 'MEL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
