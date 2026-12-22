// Zheng He's fourth voyage (1413) journey deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A journey under Ming China.
// The admiral's treasure fleet left Nanjing in 1413 and went further than before, to Hormuz; a squadron went on to
// East Africa and brought a giraffe back to the Yongle emperor. Each leg is a port the fleet stayed in.
// Sources: Ma Huan, Yingya Shenglan (Ma Huan sailed on this voyage); the Liujiagang and Changle inscriptions.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'ZhengHeDeck',
  title: 'Zheng He\'s fourth voyage',
  kind: 'journey',
  countries: ['CHN', 'MYS', 'IND', 'IRN'],
  tileSet: 'ZhengHe',
  era: 'then',
  year: 1413,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Nanjing', days: 2, full: [], places: [
      p('LJG', 'The Longjiang shipyard'), p('BAO', 'A treasure ship on the slip'), p('PRC', 'The porcelain tower site'),
      p('EMP', 'The emperor\'s orders'), p('SLK', 'Loading silk and porcelain'), p('TNF', 'The Tianfei temple'),
      p('CRW', 'Mustering 27,000 men'), p('MAH', 'Ma Huan, the interpreter'), g('LJA', 'Liujiagang'), g('CHL', 'Changle'),
    ],
  },
  {
    name: 'Malacca', days: 2, full: [], places: [
      p('SLT', 'The sultan\'s court'), p('STK', 'The fleet\'s stockade'), p('WHS', 'The warehouses'),
      p('TIN', 'Tin ingots'), p('MRK', 'The great market'), p('PRP', 'Paramesvara\'s envoys'),
      p('JNG', 'The jungle edge'), p('RVR', 'The Malacca river'), g('STR', 'The strait'), g('ANC', 'The anchorage'),
    ],
  },
  {
    name: 'Calicut', days: 2, full: [], places: [
      p('ZMR', 'The Zamorin'), p('PEP', 'The pepper market'), p('TBL', 'The stone tablet'),
      p('BRK', 'Brokers counting on their fingers'), p('CHT', 'Chettiar merchants'), p('TMP', 'The temple'),
      p('CCN', 'Coconut groves'), p('GEM', 'Gems from Ceylon'), g('HRB', 'The roadstead'), g('BEA', 'The beach landing'),
    ],
  },
  {
    name: 'Hormuz', days: 2, full: [], places: [
      p('KNG', 'The king of Hormuz'), p('PRL', 'Pearls from the gulf'), p('HRS', 'Arabian horses'),
      p('LON', 'Lions for the emperor'), p('BZR', 'The bazaar'), p('SMT', 'The salt mountain'),
      p('GRF', 'Word of the giraffe'), p('ENV', 'Envoys bound for China'), g('PRT', 'The port'), g('JRN', 'Jarun island'),
    ],
  },
];

export const travel = [
  ['$CMP', 'By Champa', 'LJA', 'STR', 2],
  ['$JAV', 'By Java and Palembang', 'CHL', 'ANC', 2],
  ['$CEY', 'By Ceylon', 'STR', 'HRB', 2],
  ['$SUM', 'By Samudera and the Nicobars', 'ANC', 'BEA', 2],
  ['$ARB', 'Across the Arabian Sea', 'HRB', 'PRT', 2],
  ['$MLD', 'By the Maldives', 'BEA', 'JRN', 2],
];

export const weather = [
  ['~TYP', 'Typhoon', 3],
  ['~MNS', 'Waiting for the monsoon', 6],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
