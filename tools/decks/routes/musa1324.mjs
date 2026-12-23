// Mansa Musa's hajj (1324) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under the Mali Empire.
// The king of Mali crossed the Sahara to Mecca with, the chroniclers say, thousands of followers and so much gold
// that its price in Cairo fell for years. Each leg is a city where the caravan stayed.
// Sources: al-Umari, who talked to Cairenes who had met him; Ibn Khaldun; the Timbuktu chronicles.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'MansaMusasHajjDeck',
  title: 'Mansa Musa\'s hajj',
  kind: 'journey',
  countries: ['MLI', 'MRT', 'EGY', 'SAU'],
  tileSet: 'MansaMusasHajj',
  era: 'then',
  year: 1324,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.61); a game averages 33 rounds and 20.0 tiles put back (1,000 games, seed 11, 4 players)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Niani', days: 2, full: [], places: [
      p('PLC', 'The royal palace'), p('AUD', 'The mansa\'s audience'), p('GRT', 'The griots'),
      p('GLD', 'Loading the gold'), p('SLV', 'Five hundred servants with gold staffs'), p('CML', 'Eighty camels'),
      p('MSQ', 'The mosque'), p('NGR', 'The Niger'), g('GTE', 'The town gate'), g('RVR', 'The river landing'),
    ],
  },
  {
    name: 'Walata', days: 2, full: [], places: [
      p('MRK', 'The desert market'), p('SLT', 'Salt slabs'), p('PNT', 'Painted houses'),
      p('GVR', 'The mansa\'s governor'), p('WLL', 'The wells'), p('MDM', 'The mud mosque'),
      p('GDE', 'Hiring a takshif scout'), p('MSF', 'The Massufa guides'), g('CRV', 'The caravan camp'), g('DUN', 'The dunes road'),
    ],
  },
  {
    name: 'Cairo', days: 2, full: [], places: [
      p('NSR', 'Sultan al-Nasir Muhammad'), p('PRS', 'Refusing to kiss the ground'), p('QRF', 'Camped at Qarafa'),
      p('GFT', 'Gifts of gold'), p('PRC', 'The price of gold falls'), p('AZH', 'Al-Azhar'),
      p('BKS', 'Buying books'), p('PYR', 'The pyramids'), g('BRK', 'Birkat al-Hajj'), g('NIL', 'The Nile quay'),
    ],
  },
  {
    name: 'Mecca', days: 2, full: [], places: [
      p('KBA', 'The Kaaba'), p('ARF', 'Mount Arafat'), p('ZMZ', 'Zamzam'),
      p('MED', 'Medina'), p('SHR', 'Finding scholars to take home'), p('ALM', 'Alms to the poor'),
      p('IHR', 'The ihram'), p('MNA', 'Mina'), g('JDH', 'The Jeddah road'), g('HJZ', 'The Hijaz road'),
    ],
  },
];

export const travel = [
  ['$SAH', 'Into the Sahara', 'GTE', 'CRV', 2],
  ['$TMB', 'By Timbuktu', 'RVR', 'DUN', 2],
  ['$TWT', 'By the Tuwat oases', 'CRV', 'BRK', 2],
  ['$GHT', 'By Ghat and Fezzan', 'DUN', 'NIL', 2],
  ['$AQB', 'Across Sinai by Aqaba', 'BRK', 'HJZ', 2],
  ['$RED', 'Across the Red Sea', 'NIL', 'JDH', 2],
];

export const weather = [
  ['~SAN', 'Sandstorm', 3],
  ['~HEA', 'Summer heat', 9],
];

export const icons = {
  PLC: '🏛️', AUD: '👑', GRT: '🗣️', GLD: '🪙', SLV: '🥇', CML: '🐫', MSQ: '🕌', NGR: '🌊', GTE: '🚪', RVR: '⚓',
  MRK: '🧺', SLT: '🧂', PNT: '🎨', GVR: '👑', WLL: '💧', MDM: '🕌', GDE: '🏃', MSF: '🧭', CRV: '⛺', DUN: '🏜️',
  NSR: '👑', PRS: '🙏', QRF: '⛺', GFT: '🎁', PRC: '📉', AZH: '🕌', BKS: '📚', PYR: '🔺', BRK: '💧', NIL: '🌊',
  KBA: '🕋', ARF: '⛰️', ZMZ: '💧', MED: '🕌', SHR: '📖', ALM: '🤲', IHR: '🤍', MNA: '⛺', JDH: '🛣️', HJZ: '🛣️',
  $SAH: '🐫', $TMB: '🏘️', $TWT: '🌴', $GHT: '🌴', $AQB: '🏜️', $RED: '⛵', '~SAN': '🌪️', '~HEA': '☀️',
};

// For the Guidebook. Mansa Musa of Mali made the pilgrimage to Mecca in 1324–25. Al-Umari, who wrote in Cairo a few
// years later from people who had met him, is the main source; later accounts swell the numbers.
export const history = {
  PLC: { now: 'Mali or Guinea', src: 'Ibn Battuta, Rihla (Mali, 1352)', text: 'The capital of the empire of Mali.', debated: 'Where the capital stood is debated; Niani in Guinea is only one candidate.', where: true },
  AUD: { now: 'Mali or Guinea', src: 'Ibn Battuta, Rihla', text: 'The mansa sat under a silk canopy; subjects threw dust on their heads before him.' },
  GRT: { now: 'Mali or Guinea', src: 'Ibn Battuta, Rihla', text: 'Griots sang the history and praise of the kings.' },
  GLD: { now: 'Mali or Guinea', src: 'Al-Umari, Masalik al-Absar', text: 'Mali controlled the gold fields of West Africa.' },
  SLV: { now: 'Mali or Guinea', src: 'Al-Umari; later chronicles', text: 'Later accounts tell of hundreds of servants carrying gold staffs.', debated: 'The numbers grew with each retelling.' },
  CML: { now: 'Mali or Guinea', src: 'Ibn Khaldun, Kitab al-Ibar', text: 'Camels carried gold dust for the journey, 80 loads by one account.', debated: 'Accounts disagree on how much gold he took.' },
  MSQ: { now: 'Mali or Guinea', src: 'Ibn Battuta, Rihla', text: 'The royal mosque.' },
  NGR: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The Niger, Mali\'s highway.' },
  GTE: { now: 'Mali or Guinea', src: 'Ibn Battuta, Rihla', text: 'The town gate.' },
  RVR: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The river landing.' },
  MRK: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The first town of Mali for caravans from the north.' },
  SLT: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'Salt from the desert mines was traded south for gold.' },
  PNT: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'Houses whose decorated walls Oualata is still known for.' },
  GVR: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The mansa\'s governor received merchants through an interpreter.' },
  WLL: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'Wells at the desert\'s edge.' },
  MDM: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'A mosque.' },
  GDE: { now: 'Sahara', src: 'Ibn Battuta, Rihla', text: 'A scout rode ahead to arrange water and lodgings; if he died, the caravan might be lost.' },
  MSF: { now: 'Sahara', src: 'Ibn Battuta, Rihla', text: 'Berber guides of the Massufa led the caravans.' },
  CRV: { now: 'Sahara', src: 'Ibn Battuta, Rihla', text: 'The caravan camp.' },
  DUN: { now: 'Sahara', src: 'Ibn Battuta, Rihla', text: 'The road across the dunes.' },
  NSR: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'The Mamluk sultan al-Nasir Muhammad received him.' },
  PRS: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'Musa refused at first to kiss the ground before the sultan, then bowed, saying he bowed to God.' },
  QRF: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'He camped at the Qarafa, outside the city.' },
  GFT: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'He gave away gold to officials and to the poor.' },
  PRC: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'So much gold flooded Cairo that its value was still low twelve years later.' },
  AZH: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'The great mosque and school.' },
  BKS: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'Musa bought books of Maliki law to take home.' },
  PYR: { now: 'Giza, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'The pyramids across the river.' },
  BRK: { now: 'Cairo, Egypt', src: 'Raymond, Cairo', text: 'The pond where pilgrims gathered before leaving for Mecca.' },
  NIL: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'The Nile.' },
  KBA: { now: 'Mecca, Saudi Arabia', src: 'Al-Umari, Masalik al-Absar', text: 'The goal of the pilgrimage.' },
  ARF: { now: 'Arafat, Saudi Arabia', src: 'Al-Umari, Masalik al-Absar', text: 'The plain of Arafat.' },
  ZMZ: { now: 'Mecca, Saudi Arabia', src: 'Al-Umari, Masalik al-Absar', text: 'The holy well.' },
  MED: { now: 'Medina, Saudi Arabia', src: 'Al-Umari, Masalik al-Absar', text: 'The Prophet\'s city.' },
  SHR: { now: 'Mecca, Saudi Arabia', src: 'Ibn Khaldun, Kitab al-Ibar', text: 'He brought home scholars and the Andalusian poet al-Sahili, credited with buildings in Mali.' },
  ALM: { now: 'Mecca, Saudi Arabia', src: 'Al-Umari, Masalik al-Absar', text: 'He gave so much that he had to borrow money in Cairo for the way home.' },
  IHR: { now: 'Saudi Arabia', src: 'Al-Umari, Masalik al-Absar', text: 'Pilgrims put on white unsewn cloth.' },
  MNA: { now: 'Mina, Saudi Arabia', src: 'Al-Umari, Masalik al-Absar', text: 'The pilgrims\' camp.' },
  JDH: { now: 'Saudi Arabia', src: 'Al-Umari, Masalik al-Absar', text: 'The road to the coast.' },
  HJZ: { now: 'Saudi Arabia', src: 'Al-Umari, Masalik al-Absar', text: 'The road through the Hijaz.' },
  $SAH: { src: 'Ibn Battuta, Rihla', text: 'Into the desert with the caravans.' },
  $TMB: { src: 'Tarikh al-Sudan', text: 'By Timbuktu, where he ordered the great mosque built on his return.' },
  $TWT: { src: 'Ibn Khaldun, Kitab al-Ibar', text: 'By the oases of Tuwat.' },
  $GHT: { src: 'Ibn Battuta, Rihla', text: 'By Ghat and the Fezzan.' },
  $AQB: { src: 'Al-Umari, Masalik al-Absar', text: 'With the Egyptian caravan across Sinai.' },
  $RED: { src: 'Al-Umari, Masalik al-Absar', text: 'Across the Red Sea.' },
  '~SAN': { src: 'Ibn Battuta, Rihla', text: 'Sandstorms in the desert. It locks day 3 until the next turn of whoever drew it.' },
  '~HEA': { src: 'Ibn Battuta, Rihla', text: 'Summer heat. It locks day 9 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'BRK': 2, 'CRV': 2, 'DUN': 2, 'NIL': 2, 'GTE': 2, 'HJZ': 2, 'JDH': 2, 'RVR': 2, 'ALM': 2, 'ARF': 2,
  'AUD': 2, 'AZH': 2, 'BKS': 2, 'CML': 2, 'GDE': 2, 'GFT': 2, 'GLD': 2, 'GRT': 2, 'GVR': 2, 'IHR': 2,
  'KBA': 2, 'MDM': 2, 'MED': 2, 'MNA': 2, 'MRK': 2, 'MSF': 2, 'MSQ': 2, 'NGR': 2, 'NSR': 2, 'PLC': 2,
  'PNT': 2, 'PRC': 1, 'PRS': 1, 'PYR': 1, 'QRF': 1, 'SHR': 1, 'SLT': 1, 'SLV': 1, 'WLL': 1, 'ZMZ': 1,
  '$AQB': 1, '$GHT': 1, '$RED': 1, '$SAH': 1, '$TMB': 1, '$TWT': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
