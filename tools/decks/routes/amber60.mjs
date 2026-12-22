// The Amber Road (AD 60) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under the Roman Empire.
// Pliny tells of a Roman knight Nero sent from Carnuntum to the Baltic coast to buy amber for the games, about AD 60.
// This journey runs the trade road the other way, the way the amber went: the Sambian coast, Carnuntum on the
// Danube, Aquileia where it was carved, and Rome.
// Source: Pliny, Natural History 37.45.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'AmberRoadDeck',
  title: 'The Amber Road',
  kind: 'journey',
  countries: ['RUS', 'POL', 'AUT', 'ITA'],
  tileSet: 'AmberRoad',
  era: 'then',
  year: 60,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'The Amber Coast', days: 2, full: [], places: [
      p('BCH', 'Gathering amber on the beach'), p('NET', 'Fishing amber from the surf'), p('AES', 'The Aestii villages'),
      p('LAG', 'The lagoon'), p('TRD', 'Trading with Roman bronze'), p('FIR', 'Burning amber by the fire', 'pm'),
      p('SAC', 'The sacred grove'), p('SPT', 'The Vistula spit'), g('VIS', 'The Vistula mouth'), g('CMP', 'The traders\' camp'),
    ],
  },
  {
    name: 'Carnuntum', days: 2, full: [], places: [
      p('LGN', 'The legionary fortress'), p('AMP', 'The amphitheatre'), p('BAT', 'The baths'),
      p('MRK', 'The amber market'), p('GOV', 'The governor\'s palace'), p('TMP', 'The temple of Jupiter'),
      p('TAV', 'A wine shop', 'pm'), p('FLT', 'The Danube fleet'), g('DNB', 'The Danube quay'), g('GTE', 'The south gate'),
    ],
  },
  {
    name: 'Aquileia', days: 2, full: [], places: [
      p('WRK', 'The amber carvers\' workshops'), p('FOR', 'The forum'), p('RPT', 'The river port'),
      p('GLS', 'The glassmakers'), p('HRB', 'The harbour warehouses'), p('VIL', 'A merchant\'s villa'),
      p('THR', 'The theatre', 'pm'), p('NEC', 'The cemetery road'), g('VPO', 'The Via Postumia'), g('PRT', 'The sea port'),
    ],
  },
  {
    name: 'Rome', days: 2, full: [], places: [
      p('FRM', 'The Forum Romanum'), p('PAL', 'The Palatine'), p('CIR', 'The Circus Maximus'),
      p('GMS', 'Nero\'s games hung with amber'), p('SPS', 'The Saepta shops'), p('BTH', 'The baths of Nero'),
      p('BAN', 'A banquet', 'pm'), p('PAN', 'The Pantheon of Agrippa'), g('OST', 'Ostia'), g('FLM', 'The Via Flaminia gate'),
    ],
  },
];

export const travel = [
  ['$AMB', 'The amber road south', 'VIS', 'DNB', 2],
  ['$MOR', 'Through the Moravian gate', 'CMP', 'GTE', 2],
  ['$NOR', 'Over Noricum', 'GTE', 'VPO', 2],
  ['$EMO', 'By Emona and Poetovio', 'DNB', 'VPO', 2],
  ['$ADR', 'By sea down the Adriatic', 'PRT', 'OST', 2],
  ['$FLA', 'The Via Flaminia', 'VPO', 'FLM', 2],
];

export const weather = [
  ['~STM', 'Baltic storm', 1],
  ['~SNO', 'Snow on the Alps', 6],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
