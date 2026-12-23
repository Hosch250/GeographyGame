// Ibn Battuta (1325) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A journey
// under the Abbasid Caliphate.
// Ibn Battuta left Tangier for Mecca in 1325, aged 21, and didn't come home for 24 years. This journey follows his
// first years: Tangier, Cairo, the hajj to Mecca, and Delhi, where he served the sultan as a judge.
// Source: Ibn Battuta and Ibn Juzayy, the Rihla (1355).
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'IbnBattutaDeck',
  title: 'Ibn Battuta',
  kind: 'journey',
  countries: ['MAR', 'EGY', 'SAU', 'IND'],
  tileSet: 'IbnBattuta',
  era: 'then',
  year: 1325,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.72); a game averages 35 rounds and 29.1 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Tangier', days: 2, full: [], places: [
      p('KSB', 'The kasbah'), p('MDN', 'The medina'), p('MSQ', 'The Great Mosque'),
      p('BCH', 'The beach of Tangier bay'), p('STR', 'The Strait'), p('SCH', 'Studying law'),
      p('SUQ', 'The souk'), p('HRC', 'The Caves of Hercules'), g('BAB', 'The east gate'), g('PRT', 'The port'),
      p('SPA', 'Cape Spartel'), p('CEU', 'Ceuta across the bay'), p('ASL', 'Asilah'),
    ],
  },
  {
    name: 'Cairo', days: 2, full: [], places: [
      p('AZH', 'Al-Azhar'), p('CTD', 'The citadel'), p('MRS', 'The Mansuri hospital'),
      p('NIL', 'The Nile'), p('PYR', 'The pyramids'), p('KHN', 'Khan el-Khalili'),
      p('SFI', 'A Sufi lodge', 'pm'), p('ALX', 'The lighthouse at Alexandria'), g('AYD', 'The road to Aydhab'), g('DMS', 'The road to Damascus'),
      p('BYQ', 'Bayn al-Qasrayn'), p('NLM', 'The Nilometer'), p('QRF', 'The Qarafa'),
    ],
  },
  {
    name: 'Mecca', days: 2, full: [], places: [
      p('KBA', 'The Kaaba'), p('ZMZ', 'The well of Zamzam'), p('ARF', 'Mount Arafat'),
      p('MNA', 'Mina'), p('SAI', 'Between Safa and Marwa'), p('MED', 'The Prophet\'s mosque at Medina'),
      p('IHR', 'Putting on the ihram'), p('CRV', 'Joining the Iraqi caravan'), g('JDH', 'Jeddah'), g('NJD', 'The Najd road'),
      p('KSW', 'The Kiswa'), p('KEY', 'Inside the Kaaba'), p('QBS', 'Jabal Abu Qubays'),
    ],
  },
  {
    name: 'Delhi', days: 2, full: [], places: [
      p('ALD', 'The Alai Darwaza'), p('QTB', 'The Qutb Minar'), p('QWM', 'The Quwwat al-Islam mosque'),
      p('SRI', 'Siri'), p('JHP', 'Jahanpanah'), p('HZK', 'Hauz Khas'),
      p('TGQ', 'Tughlaqabad', 'pm'), p('NZM', 'Nizamuddin\'s shrine'), g('MLT', 'The Multan road'), g('IND', 'The Indus crossing'),
      p('IRN', 'The iron pillar'), p('HZS', 'The Palace of a Thousand Pillars'), p('HSH', 'The Hauz-i Shamsi tank'),
    ],
  },
];

export const travel = [
  ['$TLM', 'Along the coast by Tlemcen and Tunis', 'BAB', 'DMS', 2],
  ['$SHP', 'By ship to Alexandria', 'PRT', 'DMS', 2],
  ['$HAJ', 'The Damascus pilgrim caravan', 'DMS', 'NJD', 2],
  ['$RED', 'Across the Red Sea', 'AYD', 'JDH', 2],
  ['$ANT', 'By Anatolia and the steppe', 'JDH', 'IND', 2],
  ['$HKS', 'Over the Hindu Kush', 'NJD', 'MLT', 2],
];

export const weather = [
  ['~SIM', 'Simoom wind', 6],
  ['~MNS', 'Monsoon rains', 10],
];

export const icons = {
  KSB: '🏰', MDN: '🏘️', MSQ: '🕌', BCH: '🏖️', STR: '🌊', SCH: '📖', SUQ: '🧺', HRC: '🕳️', BAB: '🚪', PRT: '⚓',
  AZH: '🕌', CTD: '🏰', MRS: '🏥', NIL: '🌊', PYR: '🔺', KHN: '🏬', SFI: '🌀', ALX: '🗼', AYD: '🛣️', DMS: '🛣️',
  KBA: '🕋', ZMZ: '💧', ARF: '⛰️', MNA: '⛺', SAI: '🚶', MED: '🕌', IHR: '🤍', CRV: '🐫', JDH: '⚓', NJD: '🛣️',
  ALD: '🕌', QTB: '🗼', QWM: '🕌', SRI: '🏰', JHP: '🏰', HZK: '💧', TGQ: '🏯', NZM: '🕌', MLT: '🛣️', IND: '🌊',
  $TLM: '🛣️', $SHP: '⛵', $HAJ: '🐫', $RED: '⛵', $ANT: '🐎', $HKS: '🏔️', '~SIM': '🌪️', '~MNS': '🌧️',
  SPA: '🌊', CEU: '🏰', ASL: '🌅', BYQ: '🛣️', NLM: '📏', QRF: '🪦', KSW: '🕋', KEY: '🗝️', QBS: '⛰️', IRN: '🗿',
  HZS: '🏛️', HSH: '💧',
};

// For the Guidebook. Ibn Battuta left Tangier in 1325 at 21 and travelled for 29 years. His Rihla, dictated to Ibn
// Juzayy in 1355, is the source; parts were borrowed from earlier writers.
export const history = {
  KSB: { now: 'Tangier, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'The fortress over the town.' },
  MDN: { now: 'Tangier, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'The old walled town where Ibn Battuta grew up in a family of judges.' },
  MSQ: { now: 'Tangier, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'The town\'s main mosque.' },
  BCH: { now: 'Tangier, Morocco', src: 'al-Idrisi, Nuzhat al-Mushtaq', text: 'The long beach curving east from the port.' },
  STR: { now: 'Strait of Gibraltar', src: 'Dunn, The Adventures of Ibn Battuta', text: 'Tangier faces Spain across the strait.' },
  SCH: { now: 'Tangier, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'He had trained in Maliki law, which later won him posts as a judge abroad.' },
  SUQ: { now: 'Tangier, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'The market.' },
  HRC: { now: 'Cape Spartel, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'Sea caves west of the town, linked by legend to Hercules.' },
  BAB: { now: 'Tangier, Morocco', src: 'Ibn Battuta, Rihla', text: 'The road east along North Africa.' },
  PRT: { now: 'Tangier, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'The harbour.' },
  AZH: { now: 'Cairo, Egypt', src: 'Ibn Battuta, Rihla', text: 'The great mosque and school.' },
  CTD: { now: 'Cairo, Egypt', src: 'Ibn Battuta, Rihla', text: 'Seat of the Mamluk sultan al-Nasir Muhammad.' },
  MRS: { now: 'Cairo, Egypt', src: 'Ibn Battuta, Rihla', text: 'Qalawun\'s hospital, which Ibn Battuta said was beyond description.' },
  NIL: { now: 'Cairo, Egypt', src: 'Ibn Battuta, Rihla', text: 'The Nile, he wrote, surpasses all rivers in sweetness and breadth.' },
  PYR: { now: 'Giza, Egypt', src: 'Ibn Battuta, Rihla', text: 'He described the pyramids as cones of hewn stone without doors.' },
  KHN: { now: 'Cairo, Egypt', src: 'Raymond, Cairo', text: 'The great market here was built in 1382, after his visit.' },
  SFI: { now: 'Cairo, Egypt', src: 'Ibn Battuta, Rihla', text: 'He stayed in Sufi lodges, which fed and housed travellers.' },
  ALX: { now: 'Alexandria, Egypt', src: 'Ibn Battuta, Rihla', text: 'He saw the lighthouse with one side in ruins. When he passed again in 1349 it was a heap.' },
  AYD: { now: 'Red Sea coast, Sudan', src: 'Ibn Battuta, Rihla', text: 'He went up the Nile to sail from Aydhab, found the port closed by war and turned back.' },
  DMS: { now: 'Damascus, Syria', src: 'Ibn Battuta, Rihla', text: 'The road to Damascus, where he joined the pilgrim caravan.' },
  KBA: { now: 'Mecca, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'He made his first pilgrimage in 1326, and returned several times.' },
  ZMZ: { now: 'Mecca, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'The holy well in the mosque.' },
  ARF: { now: 'Arafat, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'Pilgrims stand on the plain of Arafat, the heart of the hajj.' },
  MNA: { now: 'Mina, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'Pilgrims camp and throw stones at the pillars.' },
  SAI: { now: 'Mecca, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'Pilgrims walk seven times between two hills.' },
  MED: { now: 'Medina, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'The caravan from Damascus visited the Prophet\'s tomb on the way.' },
  IHR: { now: 'Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'Pilgrims put on white unsewn cloth.' },
  CRV: { now: 'Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'After the hajj he joined the caravan going home to Iraq, and kept travelling.' },
  JDH: { now: 'Jeddah, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'Mecca\'s port.' },
  NJD: { now: 'Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'The caravan road across Arabia to Iraq.' },
  ALD: { now: 'Mehrauli, Delhi', src: 'Ibn Battuta, Rihla', text: 'The domed red sandstone gate of the great mosque.' },
  QTB: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'A minaret with no equal in the lands of Islam, he said.' },
  QWM: { now: 'Mehrauli, Delhi', src: 'Ibn Battuta, Rihla', text: 'Delhi\'s great mosque beside the Qutb Minar, with its iron pillar.' },
  SRI: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'One of the four walled cities that made up Delhi, built by Ala al-Din.' },
  JHP: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'A new walled city the sultan built to join older parts of Delhi.' },
  HZK: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'A great reservoir outside the city.' },
  TGQ: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'The fortress city of the sultan\'s father, with his tomb by the walls.' },
  NZM: { now: 'Delhi, India', src: 'Dunn, The Adventures of Ibn Battuta', text: 'The shrine of the Sufi saint Nizamuddin Auliya, who died in 1325.' },
  MLT: { now: 'Multan, Pakistan', src: 'Ibn Battuta, Rihla', text: 'The road to Delhi from the west.' },
  IND: { now: 'Pakistan', src: 'Ibn Battuta, Rihla', text: 'He crossed the Indus in 1333; the sultan\'s spies reported his arrival.' },
  $TLM: { src: 'Ibn Battuta, Rihla', text: 'East along the coast with caravans.' },
  $SHP: { src: 'Ibn Battuta, Rihla', text: 'By sea along the coast.' },
  $HAJ: { src: 'Ibn Battuta, Rihla', text: 'The great caravan from Damascus to Mecca.' },
  $RED: { src: 'Ibn Battuta, Rihla', text: 'Across the Red Sea.' },
  $ANT: { src: 'Ibn Battuta, Rihla', text: 'Through Anatolia and across the steppe of the Golden Horde.' },
  $HKS: { src: 'Ibn Battuta, Rihla', text: 'The mountains were called Hindu Kush, "Hindu killer", he says, for the slaves who died of cold there.' },
  '~SIM': { src: 'Ibn Battuta, Rihla', text: 'The poison wind of the desert dried up water skins. It locks day 6 until the next turn of whoever drew it.' },
  '~MNS': { src: 'Ibn Battuta, Rihla', text: 'The monsoon rains. It locks day 10 until the next turn of whoever drew it.' },
  SPA: { now: 'Cape Spartel, Morocco', src: 'al-Idrisi, Nuzhat al-Mushtaq', text: 'The headland west of Tangier where the Atlantic meets the Strait.' },
  CEU: { now: 'Ceuta, Spain', src: 'Ibn Battuta, Rihla', text: 'The walled port east of Tangier, facing Gibraltar across the strait.' },
  ASL: { now: 'Asilah, Morocco', src: 'al-Idrisi, Nuzhat al-Mushtaq', text: 'A small walled port down the Atlantic coast from Tangier.' },
  BYQ: { now: 'Cairo, Egypt', src: 'al-Maqrizi, Khitat', text: '\'Between the Two Palaces\', the Fatimid heart of the city, lined with Mamluk monuments.' },
  NLM: { now: 'Roda Island, Cairo', src: 'Ibn Battuta, Rihla', text: 'A column in a well measured the Nile flood, which set the year\'s taxes.' },
  QRF: { now: 'Cairo, Egypt', src: 'Ibn Battuta, Rihla', text: 'The great southern cemetery, where Cairenes built domed tombs and spent the night at them.' },
  KSW: { now: 'Mecca, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'The Kaaba\'s black silk covering, sent each year from Cairo with the Egyptian caravan.' },
  KEY: { now: 'Mecca, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'On Fridays the Banu Shayba opened the Kaaba\'s door and pilgrims climbed in to pray.' },
  QBS: { now: 'Mecca, Saudi Arabia', src: 'Ibn Battuta, Rihla', text: 'The hill overlooking the Haram, with a small mosque on top, which pilgrims climbed for the view.' },
  IRN: { now: 'Mehrauli, Delhi', src: 'Ibn Battuta, Rihla', text: 'In the mosque court stood a pillar of a metal no one could name, which no file could scratch.' },
  HZS: { now: 'Jahanpanah, Delhi', src: 'Ibn Battuta, Rihla', text: 'The sultan\'s great hall, where Ibn Battuta was received.' },
  HSH: { now: 'Mehrauli, Delhi', src: 'Ibn Battuta, Rihla', text: 'A great reservoir outside the city, its water drunk by all of Delhi.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$ANT': 2, '$HAJ': 2, '$HKS': 2, '$RED': 1, '$SHP': 1, '$TLM': 1, 'DMS': 2, 'JDH': 2, 'NJD': 2, 'AYD': 2,
  'BAB': 2, 'IND': 2, 'MLT': 2, 'PRT': 2, 'ALD': 1, 'ALX': 2, 'ARF': 2, 'ASL': 1, 'AZH': 2, 'BCH': 1,
  'BYQ': 2, 'CEU': 1, 'CRV': 2, 'CTD': 2, 'HRC': 1, 'HSH': 2, 'HZK': 1, 'HZS': 1, 'IHR': 1, 'IRN': 1,
  'JHP': 1, 'KBA': 1, 'KEY': 1, 'KHN': 1, 'KSB': 1, 'KSW': 1, 'MDN': 1, 'MED': 1, 'MNA': 1, 'MRS': 1,
  'MSQ': 1, 'NIL': 1, 'NLM': 1, 'NZM': 1, 'PYR': 1, 'QBS': 1, 'QRF': 1, 'QTB': 1, 'QWM': 1, 'SAI': 1,
  'SCH': 1, 'SFI': 1, 'SPA': 1, 'SRI': 1, 'STR': 1, 'SUQ': 1, 'TGQ': 2, 'ZMZ': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
