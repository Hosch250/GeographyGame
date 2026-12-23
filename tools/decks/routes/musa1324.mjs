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
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.72); a game averages 33 rounds and 18.6 tiles put back (0.1% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Niani', days: 2, full: [], places: [
      p('PLC', 'The royal palace'), p('AUD', 'The mansa\'s audience'), p('GRT', 'The griots'),
      p('GLD', 'Loading the gold'), p('TRS', 'The royal treasury'), p('CML', 'The camel lines'),
      p('MSQ', 'The mosque'), p('NGR', 'The Niger'), g('GTE', 'The town gate'), g('RVR', 'The river landing'),
      p('SNK', 'The Sankarani river'), p('KLA', 'The kola market'), p('BMB', 'The goldfields'),
    ],
  },
  {
    name: 'Walata', days: 2, full: [], places: [
      p('MRK', 'The desert market'), p('SLT', 'Salt slabs'), p('PNT', 'Painted houses'),
      p('GVR', 'The governor\'s house'), p('WLL', 'The wells'), p('MDM', 'The mud mosque'),
      p('GDE', 'Hiring a takshif scout'), p('MSF', 'The Massufa tents'), g('CRV', 'The caravan camp'), g('DUN', 'The dunes road'),
      p('TKD', 'Takedda copper'), p('TGZ', 'The salt mines of Taghaza'), p('TUA', 'The Tuat oases'),
    ],
  },
  {
    name: 'Cairo', days: 2, full: [], places: [
      p('BYN', 'Bayn al-Qasrayn'), p('ITM', 'The mosque of Ibn Tulun'), p('QRF', 'The Qarafa camp'),
      p('GFT', 'Gifts of gold'), p('GSM', 'The goldsmiths\' market'), p('AZH', 'Al-Azhar'),
      p('BKS', 'Buying books'), p('PYR', 'The pyramids'), g('BRK', 'Birkat al-Hajj'), g('NIL', 'The Nile quay'),
      p('CTD', 'The Citadel'), p('BLQ', 'The port of Bulaq'), p('HRS', 'The horse market'),
    ],
  },
  {
    name: 'Mecca', days: 2, full: [], places: [
      p('KBA', 'The Kaaba'), p('ARF', 'Mount Arafat'), p('ZMZ', 'Zamzam'),
      p('MED', 'Medina'), p('SHR', 'Finding scholars to take home'), p('ALM', 'Alms to the poor'),
      p('IHR', 'The ihram'), p('MNA', 'Mina'), g('JDH', 'The Jeddah road'), g('HJZ', 'The Hijaz road'),
      p('HRA', 'The cave of Hira'), p('BQI', 'Al-Baqi cemetery'), p('TAF', 'The gardens of Taif'),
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
  PLC: '🏛️', AUD: '👑', GRT: '🗣️', GLD: '🪙', TRS: '💰', CML: '🐫', MSQ: '🕌', NGR: '🌊', GTE: '🚪', RVR: '⚓',
  MRK: '🧺', SLT: '🧂', PNT: '🎨', GVR: '👑', WLL: '💧', MDM: '🕌', GDE: '🏃', MSF: '🧭', CRV: '⛺', DUN: '🏜️',
  BYN: '🏛️', ITM: '🕌', QRF: '⛺', GFT: '🎁', GSM: '💍', AZH: '🕌', BKS: '📚', PYR: '🔺', BRK: '💧', NIL: '🌊',
  KBA: '🕋', ARF: '⛰️', ZMZ: '💧', MED: '🕌', SHR: '📖', ALM: '🤲', IHR: '🤍', MNA: '⛺', JDH: '🛣️', HJZ: '🛣️',
  $SAH: '🐫', $TMB: '🏘️', $TWT: '🌴', $GHT: '🌴', $AQB: '🏜️', $RED: '⛵', '~SAN': '🌪️', '~HEA': '☀️',
  SNK: '🌊', KLA: '🌰', BMB: '🪙', TKD: '🥉', TGZ: '🧂', TUA: '🌴', CTD: '🏰', BLQ: '⚓', HRS: '🐎', HRA: '⛰️',
  BQI: '🪦', TAF: '🍇',
};

// For the Guidebook. Mansa Musa of Mali made the pilgrimage to Mecca in 1324–25. Al-Umari, who wrote in Cairo a few
// years later from people who had met him, is the main source; later accounts swell the numbers.
export const history = {
  PLC: { now: 'Mali or Guinea', src: 'Ibn Battuta, Rihla (Mali, 1352)', text: 'The capital of the empire of Mali.', debated: 'Where the capital stood is debated; Niani in Guinea is only one candidate.', where: true },
  AUD: { now: 'Mali or Guinea', src: 'Ibn Battuta, Rihla', text: 'The mansa sat under a silk canopy; subjects threw dust on their heads before him.' },
  GRT: { now: 'Mali or Guinea', src: 'Ibn Battuta, Rihla', text: 'Griots sang the history and praise of the kings.' },
  GLD: { now: 'Mali or Guinea', src: 'Al-Umari, Masalik al-Absar', text: 'Mali controlled the gold fields of West Africa.' },
  TRS: { now: 'Mali', src: 'al-Umari, Masalik al-Absar', text: 'Where the mansa\'s gold was kept, some of it in nuggets too large to lift.' },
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
  BYN: { now: 'Cairo, Egypt', src: 'al-Maqrizi, Khitat', text: 'The grand street of Cairo, lined with al-Nasir\'s and Qalawun\'s buildings.' },
  ITM: { now: 'Cairo, Egypt', src: 'al-Maqrizi, Khitat', text: 'Cairo\'s oldest great mosque, with its spiral minaret.' },
  QRF: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'He camped at the Qarafa, outside the city.' },
  GFT: { now: 'Cairo, Egypt', src: 'Al-Umari, Masalik al-Absar', text: 'He gave away gold to officials and to the poor.' },
  GSM: { now: 'Cairo, Egypt', src: 'al-Maqrizi, Khitat', text: 'The street of goldsmiths and money changers, where Mali\'s gold was sold.' },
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
  SNK: { now: 'Guinea and Mali', src: 'Levtzion, Ancient Ghana and Mali', text: 'The river by the capital, linking it to the Niger.' },
  KLA: { now: 'Mali', src: 'Levtzion, Ancient Ghana and Mali', text: 'Kola nuts from the southern forests, chewed by everyone, were traded in the capital.' },
  BMB: { now: 'Bambuk and Bure, Mali and Guinea', src: 'al-Umari, Masalik al-Absar', text: 'Musa\'s gold came from fields worked by peoples who paid tribute but kept the mining to themselves.' },
  TKD: { now: 'Azelik, Niger', src: 'al-Umari, Masalik al-Absar', text: 'Musa said copper from a town in his realm, traded south for gold, was his best revenue after gold.' },
  TGZ: { now: 'Taghaza, Mali', src: 'Ibn Battuta, Rihla', text: 'Mali\'s salt came from Taghaza, where even the houses were built of salt blocks.' },
  TUA: { now: 'Touat, Algeria', src: 'Levtzion, Ancient Ghana and Mali', text: 'A chain of oases on the road north, where caravans watered before the long crossing.' },
  CTD: { now: 'Cairo, Egypt', src: 'al-Maqrizi, Khitat', text: 'Saladin\'s fortress on the Muqattam, seat of the Mamluk sultans, where Musa was received.' },
  BLQ: { now: 'Cairo, Egypt', src: 'al-Maqrizi, Khitat', text: 'The new river port on land the Nile had left, growing fast in al-Nasir\'s reign.' },
  HRS: { now: 'Cairo, Egypt', src: 'al-Maqrizi, Khitat', text: 'Horses were traded in the square below the Citadel.' },
  HRA: { now: 'Mecca, Saudi Arabia', src: 'Ibn Jubayr, Rihla', text: 'The hill outside Mecca with the cave where the Prophet received his first revelation.' },
  BQI: { now: 'Medina, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'Medina\'s cemetery, where the Prophet\'s family and companions are buried.' },
  TAF: { now: 'Taif, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'The cool hill town above Mecca whose fruit fed the pilgrims.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$AQB': 1, '$GHT': 1, '$RED': 1, '$SAH': 1, '$TMB': 1, '$TWT': 1, 'BRK': 2, 'CRV': 2, 'DUN': 2, 'NIL': 2,
  'GTE': 2, 'HJZ': 2, 'JDH': 2, 'RVR': 2, 'ALM': 2, 'ARF': 2, 'AUD': 2, 'AZH': 2, 'BKS': 2, 'BLQ': 2,
  'BMB': 2, 'BQI': 1, 'BYN': 1, 'CML': 2, 'CTD': 2, 'GDE': 1, 'GFT': 1, 'GLD': 1, 'GRT': 1, 'GSM': 1,
  'GVR': 1, 'HRA': 1, 'HRS': 1, 'IHR': 1, 'ITM': 1, 'KBA': 1, 'KLA': 2, 'MDM': 1, 'MED': 1, 'MNA': 1,
  'MRK': 1, 'MSF': 1, 'MSQ': 1, 'NGR': 1, 'PLC': 1, 'PNT': 1, 'PYR': 1, 'QRF': 1, 'SHR': 1, 'SLT': 1,
  'SNK': 2, 'TAF': 1, 'TGZ': 1, 'TKD': 1, 'TRS': 1, 'TUA': 1, 'WLL': 1, 'ZMZ': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
