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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
