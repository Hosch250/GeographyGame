// The Swahili coast (1331) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Africa.
// Ibn Battuta sailed down the East African coast in 1331, on the monsoon: from Aden to Mogadishu, Mombasa and Kilwa,
// which he called one of the most beautiful cities in the world.
// Source: Ibn Battuta, the Rihla; the excavations at Kilwa Kisiwani.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'SwahiliCoastDeck',
  title: 'The Swahili coast',
  kind: 'journey',
  countries: ['YEM', 'SOM', 'KEN', 'TZA'],
  tileSet: 'SwahiliCoast',
  era: 'then',
  year: 1331,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.68); a game averages 32 rounds and 18.3 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Aden', days: 2, full: [], places: [
      p('CST', 'The cisterns'), p('CRT', 'The crater town'), p('IND', 'The Indian merchants\' quarter'),
      p('RSL', 'The Rasulid customs house'), p('INC', 'Incense from Dhofar'), p('MSQ', 'The great mosque'),
      p('SHM', 'Jabal Shamsan'), p('WTR', 'Buying rainwater'), g('HRB', 'The harbour'), g('ZLA', 'The Zeila crossing'),
      p('ZEI', 'Zeila'), p('SHP', 'Ships from Calicut and Cambay'), p('SIR', 'Sira island'),
    ],
  },
  {
    name: 'Mogadishu', days: 2, full: [], places: [
      p('SHK', 'The sultan\'s welcome'), p('FST', 'A feast of rice and mango'), p('CLT', 'Mogadishu cloth'),
      p('QDI', 'The qadi\'s court'), p('FKR', 'The Fakr ad-Din mosque'), p('CML', 'The camel market'),
      p('HMR', 'Hamar Weyne'), p('BNR', 'Hosted by a merchant'), g('RDS', 'The roadstead'), g('BCH', 'The beach'),
      p('BTL', 'Betel and rose water'), p('PRO', 'The sultan\'s procession'), p('FIS', 'The fish market'),
    ],
  },
  {
    name: 'Mombasa', days: 2, full: [], places: [
      p('ISL', 'The island town'), p('WDM', 'The wooden mosques'), p('BAN', 'Bananas and lemons'),
      p('FSH', 'Fish markets'), p('CRL', 'Coral stone houses'), p('MNG', 'Mangrove poles'),
      p('MLD', 'Malindi nearby'), p('TUD', 'Tudor creek'), g('OLD', 'The old harbour'), g('KLN', 'Kilindini'),
      p('JLM', 'Jumba la Mtwana'), p('GED', 'Gede'), p('JAM', 'Jammun fruit'),
    ],
  },
  {
    name: 'Kilwa', days: 2, full: [], places: [
      p('HSK', 'Husuni Kubwa palace'), p('GMQ', 'The Great Mosque'), p('MKT', 'The beach market'),
      p('GLD', 'Sofala gold'), p('CNS', 'Kilwa\'s copper coins'), p('PRC', 'Chinese porcelain'),
      p('IVR', 'Ivory'), p('MKB', 'Makutani'), g('BAY', 'The bay'), g('SGO', 'Songo Mnara'),
      p('DOM', 'The hall of domes'), p('FRY', 'Friday prayer with the sultan'), p('POL', 'The palace pool'),
    ],
  },
];

export const travel = [
  ['$DHW', 'A dhow on the monsoon', 'HRB', 'RDS', 2],
  ['$HRN', 'Round the Horn of Africa', 'ZLA', 'BCH', 2],
  ['$BRW', 'By Barawa', 'RDS', 'OLD', 2],
  ['$LMU', 'By Lamu and Pate', 'BCH', 'KLN', 2],
  ['$ZNZ', 'By Pemba and Zanzibar', 'OLD', 'BAY', 2],
  ['$MFA', 'By Mafia island', 'KLN', 'SGO', 2],
];

export const weather = [
  ['~KAS', 'The kaskazi wind fails', 3],
  ['~SQL', 'Squall', 9],
];

export const icons = {
  CST: '💧', CRT: '🌋', IND: '🧺', RSL: '📜', INC: '🌿', MSQ: '🕌', SHM: '⛰️', WTR: '💧', HRB: '⚓', ZLA: '⛵',
  SHK: '👑', FST: '🍚', CLT: '🧵', QDI: '⚖️', FKR: '🕌', CML: '🐫', HMR: '🏘️', BNR: '🏠', RDS: '⚓', BCH: '🏖️',
  ISL: '🏝️', WDM: '🕌', BAN: '🍌', FSH: '🐟', CRL: '🪸', MNG: '🌳', MLD: '🏘️', TUD: '🛶', OLD: '⚓', KLN: '⚓',
  HSK: '🏰', GMQ: '🕌', MKT: '🐟', GLD: '🪙', CNS: '🪙', PRC: '🍶', IVR: '🐘', MKB: '🏛️', BAY: '🌊', SGO: '🏘️',
  $DHW: '⛵', $HRN: '⛵', $BRW: '⛵', $LMU: '⛵', $ZNZ: '⛵', $MFA: '⛵', '~KAS': '🌬️', '~SQL': '⛈️',
  ZEI: '🐟', SHP: '⛵', SIR: '🏝️', BTL: '🍃', PRO: '☂️', FIS: '🐟', JLM: '🏘️', GED: '🌳', JAM: '🫒', DOM: '🕌',
  FRY: '🙏', POL: '💧',
};

// For the Guidebook. In 1331 Ibn Battuta sailed from Aden down the East African coast to Kilwa and back, on the
// monsoon winds. His Rihla is the source.
export const history = {
  CST: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'Rainwater was stored in great cisterns.', debated: 'How old the surviving Tawila tanks are is unknown.' },
  CRT: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'The town sits inside an old volcanic crater by the sea.' },
  IND: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'The port of the Indians, he called it, where great ships came from India.' },
  RSL: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'The Rasulid sultans of Yemen taxed the trade.' },
  INC: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'Frankincense came from the hills of Dhofar.' },
  MSQ: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'The town\'s mosque.' },
  SHM: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'The crater rim above the town, with paths up to the cisterns.' },
  WTR: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'Aden had no wells or crops; drinking water was sold.' },
  HRB: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'The harbour.' },
  ZLA: { now: 'Zeila, Somalia', src: 'Ibn Battuta, Rihla', text: 'The dirtiest and smelliest town in the world, he said, for its fish and slaughtered camels; he slept on the ship.' },
  SHK: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'The sultan, whom locals called the shaykh, welcomed the scholar with clothes and food.' },
  FST: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'Rice in ghee with stews, plantain in milk, pickled mango and ginger.' },
  CLT: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'Fine cloth woven here was exported to Egypt.' },
  QDI: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'The sultan sat with his judges and scholars to hear cases.' },
  FKR: { now: 'Mogadishu, Somalia', src: 'Inscription of 1269', text: 'A coral stone mosque from 1269.' },
  CML: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'Hundreds of camels were sold and slaughtered every day, he says.' },
  HMR: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'The old town by the sea.' },
  BNR: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'Young men rowed out to arriving ships, each claiming a merchant as his guest and handling his trade.' },
  RDS: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'Ships anchored offshore.' },
  BCH: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'The beach landing.' },
  ISL: { now: 'Mombasa, Kenya', src: 'Ibn Battuta, Rihla', text: 'A large island town, a day\'s sail from the mainland.' },
  WDM: { now: 'Mombasa, Kenya', src: 'Ibn Battuta, Rihla', text: 'Mosques of wood, finely built.' },
  BAN: { now: 'Mombasa, Kenya', src: 'Ibn Battuta, Rihla', text: 'Bananas, lemons and citrons grew, but grain came from the mainland.' },
  FSH: { now: 'Mombasa, Kenya', src: 'Ibn Battuta, Rihla', text: 'People ate fish and bananas.' },
  CRL: { now: 'Mombasa, Kenya', src: 'Horton, Shanga', text: 'Coral stone buildings spread along the coast in this era.' },
  MNG: { now: 'Mombasa, Kenya', src: 'Horton & Middleton, The Swahili', text: 'Mangrove poles for roofs, a coastal export.' },
  MLD: { now: 'Malindi, Kenya', src: 'Horton & Middleton, The Swahili', text: 'A rival port up the coast.' },
  TUD: { now: 'Mombasa, Kenya', src: 'Kirkman, Men and Monuments on the East African Coast', text: 'The island\'s sheltered creek, where dhows anchored.' },
  OLD: { now: 'Mombasa, Kenya', src: 'Horton & Middleton, The Swahili', text: 'The old harbour on the island\'s east side.' },
  KLN: { now: 'Mombasa, Kenya', src: 'Horton & Middleton, The Swahili', text: 'The deep-water harbour on the west.' },
  HSK: { now: 'Kilwa Kisiwani, Tanzania', src: 'Chittick, Kilwa', text: 'The sultan\'s vast cliff-top palace, built in these years.' },
  GMQ: { now: 'Kilwa Kisiwani, Tanzania', src: 'Chittick, Kilwa', text: 'The great coral stone mosque.' },
  MKT: { now: 'Kilwa Kisiwani, Tanzania', src: 'Ibn Battuta, Rihla', text: 'Where boats unloaded fish and goods below the town.' },
  GLD: { now: 'Kilwa Kisiwani, Tanzania', src: 'Ibn Battuta, Rihla', text: 'Gold from Sofala, far to the south, made Kilwa rich.' },
  CNS: { now: 'Kilwa Kisiwani, Tanzania', src: 'Chittick, Kilwa', text: 'Kilwa minted its own copper coins.' },
  PRC: { now: 'Kilwa Kisiwani, Tanzania', src: 'Chittick, Kilwa', text: 'Chinese porcelain found in the ruins.' },
  IVR: { now: 'Kilwa Kisiwani, Tanzania', src: 'Chittick, Kilwa', text: 'Ivory went to India.' },
  MKB: { now: 'Kilwa Kisiwani, Tanzania', src: 'Chittick, Kilwa', text: 'The site of a palace built in the 1700s.' },
  BAY: { now: 'Kilwa Kisiwani, Tanzania', src: 'Ibn Battuta, Rihla', text: 'One of the most beautiful and best-built towns in the world, he wrote.' },
  SGO: { now: 'Songo Mnara, Tanzania', src: 'Chittick, Kilwa', text: 'A stone town on the next island, built later in the century.' },
  $DHW: { src: 'Ibn Battuta, Rihla', text: 'Ships sailed south on the northeast monsoon and home on the southwest.' },
  $HRN: { src: 'Ibn Battuta, Rihla', text: 'Round the Horn of Africa.' },
  $BRW: { src: 'Horton & Middleton, The Swahili', text: 'By Barawa, a port south of Mogadishu.' },
  $LMU: { src: 'Horton & Middleton, The Swahili', text: 'By the islands of Lamu and Pate.' },
  $ZNZ: { src: 'Horton & Middleton, The Swahili', text: 'By the islands of Pemba and Zanzibar.' },
  $MFA: { src: 'Horton & Middleton, The Swahili', text: 'By Mafia island.' },
  '~KAS': { src: 'Horton & Middleton, The Swahili', text: 'The northeast monsoon, the kaskazi, failed to blow. It locks day 3 until the next turn of whoever drew it.' },
  '~SQL': { src: 'Ibn Battuta, Rihla', text: 'A squall at sea. It locks day 9 until the next turn of whoever drew it.' },
  ZEI: { now: 'Zeila, Somalia', src: 'Ibn Battuta, Rihla', text: 'Across the strait, the dirtiest town he had seen, stinking of fish and camels\' blood.' },
  SHP: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'Aden was the port for India, and big ships came in from Calicut, Cambay and Quilon.' },
  SIR: { now: 'Aden, Yemen', src: 'Ibn Battuta, Rihla', text: 'The rocky island guarding Aden\'s harbour.' },
  BTL: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'Guests were greeted with betel leaves, areca nuts and rose water.' },
  PRO: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'On Fridays the sultan walked from the mosque under four silk canopies topped with golden birds.' },
  FIS: { now: 'Mogadishu, Somalia', src: 'Ibn Battuta, Rihla', text: 'Fish and camel meat for a town that ate well, Ibn Battuta says.' },
  JLM: { now: 'Mtwapa, Kenya', src: 'Kirkman, Men and Monuments on the East African Coast', text: 'A stone town of coral houses and mosques up the coast at Mtwapa creek.' },
  GED: { now: 'Gede, Kenya', src: 'Kirkman, Gedi: The Palace', text: 'A walled Swahili town in the forest near Malindi, with a great mosque and palace.' },
  JAM: { now: 'Mombasa, Kenya', src: 'Ibn Battuta, Rihla', text: 'Besides bananas and lemons, the island grew a fruit like an olive with a stone, called jammun.' },
  DOM: { now: 'Kilwa Kisiwani, Tanzania', src: 'Ibn Battuta, Rihla', text: 'Sultan al-Hasan added a hall of domes and vaults to the Great Mosque.' },
  FRY: { now: 'Kilwa Kisiwani, Tanzania', src: 'Ibn Battuta, Rihla', text: 'Ibn Battuta prayed beside Sultan al-Hasan in the Great Mosque in 1331.' },
  POL: { now: 'Kilwa Kisiwani, Tanzania', src: 'Chittick, Kilwa', text: 'An eight-sided bathing pool in the courtyard of the cliff-top palace.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BRW': 1, '$DHW': 1, '$HRN': 1, '$LMU': 1, '$MFA': 1, '$ZNZ': 1, 'BCH': 2, 'KLN': 2, 'OLD': 2, 'RDS': 2,
  'BAY': 2, 'HRB': 2, 'SGO': 2, 'ZLA': 2, 'BAN': 2, 'BNR': 2, 'BTL': 2, 'CLT': 2, 'CML': 2, 'CNS': 2,
  'CRL': 2, 'CRT': 2, 'CST': 2, 'DOM': 2, 'FIS': 1, 'FKR': 1, 'FRY': 2, 'FSH': 1, 'FST': 1, 'GED': 1,
  'GLD': 1, 'GMQ': 1, 'HMR': 1, 'HSK': 1, 'INC': 1, 'IND': 1, 'ISL': 1, 'IVR': 1, 'JAM': 1, 'JLM': 1,
  'MKB': 1, 'MKT': 1, 'MLD': 1, 'MNG': 1, 'MSQ': 1, 'POL': 1, 'PRC': 1, 'PRO': 1, 'QDI': 1, 'RSL': 1,
  'SHK': 1, 'SHM': 1, 'SHP': 1, 'SIR': 1, 'TUD': 1, 'WDM': 1, 'WTR': 1, 'ZEI': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
