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
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.71); a game averages 36 rounds and 23.3 tiles put back (1,000 games, seed 11, 4 players)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Tangier', days: 2, full: [], places: [
      p('KSB', 'The kasbah'), p('MDN', 'The medina'), p('MSQ', 'The Great Mosque'),
      p('FAM', 'Farewell to his parents'), p('STR', 'The Strait'), p('SCH', 'Studying law'),
      p('SUQ', 'The souk'), p('HRC', 'The Caves of Hercules'), g('BAB', 'The east gate'), g('PRT', 'The port'),
    ],
  },
  {
    name: 'Cairo', days: 2, full: [], places: [
      p('AZH', 'Al-Azhar'), p('CTD', 'The citadel'), p('MRS', 'The Mansuri hospital'),
      p('NIL', 'The Nile'), p('PYR', 'The pyramids'), p('KHN', 'Khan el-Khalili'),
      p('SFI', 'A Sufi lodge', 'pm'), p('ALX', 'The lighthouse at Alexandria'), g('AYD', 'The road to Aydhab'), g('DMS', 'The road to Damascus'),
    ],
  },
  {
    name: 'Mecca', days: 2, full: [], places: [
      p('KBA', 'The Kaaba'), p('ZMZ', 'The well of Zamzam'), p('ARF', 'Mount Arafat'),
      p('MNA', 'Mina'), p('SAI', 'Between Safa and Marwa'), p('MED', 'The Prophet\'s mosque at Medina'),
      p('IHR', 'Putting on the ihram'), p('CRV', 'The Iraqi caravan'), g('JDH', 'Jeddah'), g('NJD', 'The Najd road'),
    ],
  },
  {
    name: 'Delhi', days: 2, full: [], places: [
      p('SLT', 'Sultan Muhammad bin Tughluq'), p('QTB', 'The Qutb Minar'), p('JDG', 'Made a judge'),
      p('GFT', 'The sultan\'s gifts'), p('JHP', 'Jahanpanah'), p('HZK', 'Hauz Khas'),
      p('DBT', 'Debts to repay', 'pm'), p('NZM', 'Nizamuddin\'s shrine'), g('MLT', 'The Multan road'), g('IND', 'The Indus crossing'),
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
  KSB: '🏰', MDN: '🏘️', MSQ: '🕌', FAM: '👋', STR: '🌊', SCH: '📖', SUQ: '🧺', HRC: '🕳️', BAB: '🚪', PRT: '⚓',
  AZH: '🕌', CTD: '🏰', MRS: '🏥', NIL: '🌊', PYR: '🔺', KHN: '🏬', SFI: '🌀', ALX: '🗼', AYD: '🛣️', DMS: '🛣️',
  KBA: '🕋', ZMZ: '💧', ARF: '⛰️', MNA: '⛺', SAI: '🚶', MED: '🕌', IHR: '🤍', CRV: '🐫', JDH: '⚓', NJD: '🛣️',
  SLT: '👑', QTB: '🗼', JDG: '⚖️', GFT: '🎁', JHP: '🏰', HZK: '💧', DBT: '💰', NZM: '🕌', MLT: '🛣️', IND: '🌊',
  $TLM: '🛣️', $SHP: '⛵', $HAJ: '🐫', $RED: '⛵', $ANT: '🐎', $HKS: '🏔️', '~SIM': '🌪️', '~MNS': '🌧️',
};

// For the Guidebook. Ibn Battuta left Tangier in 1325 at 21 and travelled for 29 years. His Rihla, dictated to Ibn
// Juzayy in 1355, is the source; parts were borrowed from earlier writers.
export const history = {
  KSB: { now: 'Tangier, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'The fortress over the town.' },
  MDN: { now: 'Tangier, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'The old walled town where Ibn Battuta grew up in a family of judges.' },
  MSQ: { now: 'Tangier, Morocco', src: 'Dunn, The Adventures of Ibn Battuta', text: 'The town\'s main mosque.' },
  FAM: { now: 'Tangier, Morocco', src: 'Ibn Battuta, Rihla', text: 'He set out alone on 14 June 1325, leaving his parents in grief, he wrote, as a bird leaves its nest.' },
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
  SLT: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'Muhammad bin Tughluq, Ibn Battuta wrote, loved giving gifts and shedding blood above all things.' },
  QTB: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'A minaret with no equal in the lands of Islam, he said.' },
  JDG: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'The sultan made him a judge of Delhi.' },
  GFT: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'Gold, villages and robes, gifts that could turn to danger in a moment.' },
  JHP: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'A new walled city the sultan built to join older parts of Delhi.' },
  HZK: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'A great reservoir outside the city.' },
  DBT: { now: 'Delhi, India', src: 'Ibn Battuta, Rihla', text: 'Living far above his means, he ran up huge debts, which the sultan paid.' },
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
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'DMS': 2, 'JDH': 2, 'NJD': 2, 'AYD': 2, 'BAB': 2, 'IND': 2, 'MLT': 2, 'PRT': 2, 'ALX': 2, 'ARF': 2,
  'AZH': 2, 'CRV': 2, 'CTD': 2, 'DBT': 2, 'FAM': 2, 'GFT': 2, 'HRC': 2, 'HZK': 2, 'IHR': 2, 'JDG': 2,
  'JHP': 2, 'KBA': 2, 'KHN': 2, 'KSB': 2, 'MDN': 2, 'MED': 2, 'MNA': 2, 'MRS': 2, 'MSQ': 2, 'NIL': 2,
  'NZM': 2, 'PYR': 1, 'QTB': 1, 'SAI': 1, 'SCH': 1, 'SFI': 1, 'SLT': 1, 'STR': 1, 'SUQ': 1, 'ZMZ': 1,
  '$ANT': 1, '$HAJ': 1, '$HKS': 1, '$RED': 1, '$SHP': 1, '$TLM': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
