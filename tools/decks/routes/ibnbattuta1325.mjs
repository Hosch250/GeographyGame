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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
