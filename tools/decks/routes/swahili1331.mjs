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
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Aden', days: 2, full: [], places: [
      p('CST', 'The cisterns'), p('CRT', 'The crater town'), p('IND', 'Indian merchants'),
      p('RSL', 'The Rasulid customs house'), p('INC', 'Incense from Dhofar'), p('MSQ', 'The great mosque'),
      p('HOT', 'The heat'), p('WTR', 'Buying rainwater'), g('HRB', 'The harbour'), g('ZLA', 'The Zeila crossing'),
    ],
  },
  {
    name: 'Mogadishu', days: 2, full: [], places: [
      p('SHK', 'The sultan\'s welcome'), p('FST', 'A feast of rice and mango'), p('CLT', 'Mogadishu cloth'),
      p('QDI', 'The qadi\'s court'), p('FKR', 'The Fakr ad-Din mosque'), p('CML', 'Camel butchers'),
      p('HMR', 'Hamar Weyne'), p('BNR', 'Hosted by a merchant'), g('RDS', 'The roadstead'), g('BCH', 'The beach'),
    ],
  },
  {
    name: 'Mombasa', days: 2, full: [], places: [
      p('ISL', 'The island town'), p('WDM', 'The wooden mosques'), p('BAN', 'Bananas and lemons'),
      p('FSH', 'Fish markets'), p('CRL', 'Coral stone houses'), p('MNG', 'Mangrove poles'),
      p('MLD', 'Malindi nearby'), p('PEO', 'The pious townspeople'), g('OLD', 'The old harbour'), g('KLN', 'Kilindini'),
    ],
  },
  {
    name: 'Kilwa', days: 2, full: [], places: [
      p('HSK', 'Husuni Kubwa palace'), p('GMQ', 'The Great Mosque'), p('SLT', 'Sultan al-Hasan, "father of gifts"'),
      p('GLD', 'Sofala gold'), p('CNS', 'Kilwa\'s copper coins'), p('PRC', 'Chinese porcelain'),
      p('IVR', 'Ivory'), p('MKB', 'Makutani'), g('BAY', 'The bay'), g('SGO', 'Songo Mnara'),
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
