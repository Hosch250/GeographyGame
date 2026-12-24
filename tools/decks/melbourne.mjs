// Melbourne destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from Southern Cross for V/Line country trains, Flinders Street for the suburbs, or Tullamarine (MEL) by SkyBus.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MelbourneDeck',
  title: 'Melbourne',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.84, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  cbd: [
    ['FED', 'Federation Square', 0.5, 2],
    ['FLI', 'Flinders Street Station', 0.5, 2],
    ['HOS', 'Hosier Lane street art', 0.5, 2],
    ['DEG', 'Degraves Street coffee', 0.5, 2, 'am'],
    ['LAN', 'Laneways and arcades walk', 0.5, 2],
    ['ROY', 'Royal Arcade', 0.5, 2],
    ['SLV', 'State Library Victoria', 0.5, 2],
    ['OGL', 'Old Melbourne Gaol', 0.5, 2],
    ['QVM', 'Queen Victoria Market', 0.5, 2, 'am'],
    ['QVN', 'Queen Victoria night market', 0.5, 2, 'pm'],
    ['CHI', 'Chinatown dumplings', 0.5, 2],
    ['ROO', 'Rooftop bar', 0.5, 2, 'pm'],
    ['ACM', 'ACMI screen museum', 0.5, 2],
    ['EUR', 'Melbourne Skydeck', 0.5, 2],
    ['BLA', 'Block Arcade', 0.5, 2],
    ['PAR', 'Parliament House', 0.5, 2],
    ['SPC', 'St Paul\'s Cathedral', 0.5, 2],
    ['DOC', 'Docklands', 0.5, 2],
  ],
  southbankAndTheArts: [
    ['NGV', 'NGV International', 0.5, 2],
    ['ART', 'Arts Centre performance', 0.5, 1, 'pm'],
    ['CRN', 'Crown casino fire show', 0.5, 2, 'pm'],
    ['YAR', 'Yarra River cruise', 0.5, 2],
    ['SMM', 'South Melbourne Market', 0.5, 2],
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
    ['COL', 'Collingwood bars', 0.5, 2, 'pm'],
    ['CAR', 'Carlton\'s Lygon Street', 0.5, 2, 'pm'],
    ['MUS', 'Melbourne Museum', 0.5, 2],
    ['REB', 'Royal Exhibition Building', 0.5, 2],
    ['RIC', 'Richmond\'s Victoria Street pho', 0.5, 2],
    ['PRA', 'Prahran Market', 0.5, 1, 'am'],
    ['CHA', 'Chapel Street', 0.5, 2],
    ['BRU', 'Brunch in Fitzroy', 0.5, 2, 'am'],
    ['ABB', 'Abbotsford Convent', 0.5, 2],
    ['SYD', 'Sydney Road', 0.5, 2],
    ['CER', 'CERES', 0.5, 2],
    ['FOO', 'Footscray food', 0.5, 1],
    ['YVL', 'Yarraville Sun Theatre', 0.5, 1],
    ['SCI', 'Scienceworks', 0.5, 1],
  ],
  bayside: [
    ['STK', 'St Kilda pier penguins', 0.5, 2, 'pm'],
    ['LUN', 'Luna Park', 0.5, 2],
    ['ACL', 'Acland Street cake shops', 0.5, 2],
    ['BRI', 'Brighton bathing boxes', 0.5, 2],
    ['WIL', 'Williamstown', 0.5, 2],
    ['ELW', 'Elwood beach', 0.5, 2],
  ],
  greatOceanRoad: [
    ['GOR', 'Great Ocean Road', 1, 1],
    ['APO', 'Twelve Apostles', 1, 1],
  ],
  phillipIsland: [
    ['PHI', 'Phillip Island penguin parade', 1, 1],
  ],
  yarraValley: [
    ['YVA', 'Yarra Valley wineries', 1, 1],
    ['HEA', 'Healesville Sanctuary', 1, 1],
  ],
  dandenongs: [
    ['DAN', 'Dandenong Ranges', 1, 2],
    ['PUF', 'Puffing Billy steam train', 0.5, 1],
  ],
  mornington: [
    ['MOR', 'Mornington Peninsula hot springs', 1, 1],
  ],
  wilsonsProm: [
    ['WIS', 'Wilsons Promontory', 1, 1],
  ],
  grampians: [
    ['GRM', 'The Grampians', 1, 1],
  ],
  ballarat: [
    ['BAL', 'Ballarat\'s Sovereign Hill', 1, 1],
  ],
  hangingRock: [
    ['HAN', 'Hanging Rock', 0.5, 1],
  ],
  tullamarine: [
    ['MEL', 'Tullamarine Airport', 0.5, 1],
  ],
  dayTrips: [
    ['DAY', 'Daylesford', 1, 1],
    ['BEN', 'Bendigo', 1, 1],
  ],
  transport: [
    ['$CCT', 'City Circle tram', 0.5, 2],
    ['$FER', 'Ferry to Williamstown', 0.5, 1],
    ['$SKB', 'SkyBus', 0.5, 1],
    ['$T96', 'Tram 96', 0.5, 2],
    ['$T86', 'Tram 86', 0.5, 2],
    ['$T1', 'Tram 1', 0.5, 2],
    ['$T19', 'Tram 19', 0.5, 2],
    ['$T78', 'Tram 78', 0.5, 1],
    ['$T70', 'Tram 70', 0.5, 2],
    ['$STK', 'St Kilda Road trams', 0.5, 2],
    ['$SAN', 'Sandringham line', 0.5, 1],
    ['$WIL', 'Williamstown line', 0.5, 2],
    ['$VBA', 'V/Line to Ballarat', 0.5, 1],
    ['$VBN', 'V/Line to Bendigo', 0.5, 2],
    ['$VGE', 'V/Line to Geelong', 0.5, 1],
    ['$BEL', 'Belgrave line', 0.5, 2],
    ['$LIL', 'Lilydale line to the Yarra Valley', 0.5, 1],
    ['$FRK', 'Frankston line to the peninsula', 0.5, 1],
    ['$PHI', 'Coach to Phillip Island', 0.5, 1],
    ['$WPC', 'Coach to Wilsons Prom', 0.5, 1],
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
  ['$CCT', 'FLI'], ['$CCT', 'FED'], ['$CCT', 'OGL'],
  ['$CCT', 'REB'], ['$CCT', 'CRN'], ['$CCT', 'QVM'], 
  ['$FER', 'WIL'], ['$FER', 'YAR'], ['$FER', 'STK'], ['$SKB', 'FLI'], ['$SKB', 'MEL'],
  // retune: transport lines and new links
  ['$T96', 'cbd'], ['$T96', 'FTZ'], ['$T96', 'STK'], ['$T96', 'ACL'], ['$T96', 'LUN'], ['$T86', 'cbd'], ['$T86', 'COL'],
  ['$T86', 'FTZ'], ['$T86', 'DOC'], ['$T1', 'cbd'], ['$T1', 'CAR'], ['$T1', 'MUS'], ['$T1', 'ART'], ['$T1', 'SMM'],
  ['$T19', 'cbd'], ['$T19', 'SYD'], ['$T19', 'CER'], ['$T78', 'RIC'], ['$T78', 'PRA'], ['$T78', 'CHA'], ['$T70', 'cbd'],
  ['$T70', 'MCG'], ['$T70', 'TEN'], ['$T70', 'AFL'], ['$T70', 'RIC'], ['$STK', 'southbankAndTheArts'], ['$STK', 'BOT'], ['$STK', 'SHR'],
  ['$STK', 'ALB'], ['$SAN', 'FLI'], ['$SAN', 'PRA'], ['$SAN', 'BRI'], ['$WIL', 'FLI'], ['$WIL', 'FOO'], ['$WIL', 'YVL'],
  ['$WIL', 'SCI'], ['$WIL', 'WIL'], ['$VBA', 'DOC'], ['$VBA', 'BAL'], ['$VBA', 'GRM'], ['$VBN', 'DOC'], ['$VBN', 'HAN'],
  ['$VBN', 'DAY'], ['$VBN', 'BEN'], ['$VGE', 'DOC'], ['$VGE', 'GOR'], ['$VGE', 'APO'], ['$BEL', 'FLI'], ['$BEL', 'DAN'],
  ['$BEL', 'PUF'], ['$LIL', 'FLI'], ['$LIL', 'YVA'], ['$LIL', 'HEA'], ['$FRK', 'FLI'], ['$FRK', 'MOR'], ['$PHI', 'DOC'],
  ['$PHI', 'PHI'], ['$WPC', 'DOC'], ['$WPC', 'WIS'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['FTZ', 'PRA'], ['FTZ', 'CHA'], ['COL', 'PRA'], ['COL', 'CHA'], ['CAR', 'PRA'], ['CAR', 'CHA'], ['MUS', 'PRA'], ['MUS', 'CHA'],
  ['REB', 'PRA'], ['REB', 'CHA'], ['BRU', 'PRA'], ['BRU', 'CHA'], ['SYD', 'PRA'], ['SYD', 'CHA'], ['CER', 'PRA'], ['CER', 'CHA'],
  ['ABB', 'PRA'], ['ABB', 'CHA'], ['FOO', 'FTZ'], ['FOO', 'COL'], ['FOO', 'CAR'], ['FOO', 'MUS'], ['FOO', 'REB'], ['FOO', 'BRU'],
  ['FOO', 'SYD'], ['FOO', 'CER'], ['FOO', 'ABB'], ['FOO', 'RIC'], ['FOO', 'PRA'], ['FOO', 'CHA'], ['YVL', 'FTZ'], ['YVL', 'COL'],
  ['YVL', 'CAR'], ['YVL', 'MUS'], ['YVL', 'REB'], ['YVL', 'BRU'], ['YVL', 'SYD'], ['YVL', 'CER'], ['YVL', 'ABB'], ['YVL', 'RIC'],
  ['YVL', 'PRA'], ['YVL', 'CHA'], ['SCI', 'FTZ'], ['SCI', 'COL'], ['SCI', 'CAR'], ['SCI', 'MUS'], ['SCI', 'REB'], ['SCI', 'BRU'],
  ['SCI', 'SYD'], ['SCI', 'CER'], ['SCI', 'ABB'], ['SCI', 'RIC'], ['SCI', 'PRA'], ['SCI', 'CHA'], ['WIL', 'STK'], ['WIL', 'LUN'],
  ['WIL', 'ACL'], ['WIL', 'ELW'], ['WIL', 'BRI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
