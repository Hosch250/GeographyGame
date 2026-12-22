// The Viking road east (950) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under the Byzantine Empire.
// Rus traders from Birka in Sweden up the rivers to Ladoga, down the Dnieper past its rapids to Kiev, and over the
// Black Sea to Constantinople, the way the emperor Constantine VII described it around 950.
// Sources: Constantine VII, De Administrando Imperio 9; the Russian Primary Chronicle; Ibn Fadlan.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'VikingRoadEastDeck',
  title: 'The Viking road east',
  kind: 'journey',
  countries: ['SWE', 'RUS', 'UKR', 'TUR'],
  tileSet: 'VikingRoadEast',
  era: 'then',
  year: 950,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Birka', days: 2, full: [], places: [
      p('MKT', 'The market'), p('HLL', 'The hill fort'), p('GRV', 'The grave fields'),
      p('SLV', 'Weighing Arab silver'), p('FRS', 'Furs and slaves for sale'), p('ANS', 'Ansgar\'s church'),
      p('FST', 'A feast in the hall', 'pm'), p('ADL', 'Adelsö royal estate'), g('HRB', 'The harbour'), g('MLR', 'Lake Mälaren'),
    ],
  },
  {
    name: 'Ladoga', days: 2, full: [], places: [
      p('FRT', 'The fortress'), p('VLK', 'The Volkhov'), p('BSM', 'The bead makers'),
      p('RRK', 'Rurik\'s mound'), p('NVG', 'Novgorod\'s Gorodishche'), p('WIN', 'The winter market'),
      p('SNA', 'A bathhouse', 'pm'), p('PRT', 'Portage rollers'), g('LDG', 'The Ladoga landing'), g('LOV', 'The Lovat'),
    ],
  },
  {
    name: 'Kiev', days: 2, full: [], places: [
      p('PDL', 'The Podil traders'), p('HIL', 'Olga\'s hill'), p('OLG', 'Princess Olga\'s court'),
      p('PRN', 'The idol of Perun'), p('POL', 'The polyudie tribute round'), p('MON', 'Building the monoxyla'),
      p('DRZ', 'A feast with the druzhina', 'pm'), p('VYS', 'Vyshgorod'), g('DNP', 'The Dnieper wharf'), g('VTC', 'Vitichev'),
    ],
  },
  {
    name: 'Constantinople', days: 2, full: [], places: [
      p('HSO', 'Hagia Sophia'), p('PAL', 'The Great Palace'), p('HPD', 'The Hippodrome'),
      p('MAM', 'The quarter of St Mamas'), p('SLK', 'The silk market'), p('VAR', 'The Varangian Guard'),
      p('GRF', 'Runes carved in Hagia Sophia'), p('TRT', 'The trade treaty'), g('BSP', 'The Bosphorus'), g('GHN', 'The Golden Horn'),
    ],
  },
];

export const travel = [
  ['$BAL', 'Across the Baltic', 'HRB', 'LDG', 2],
  ['$NEV', 'Up the Neva', 'MLR', 'LDG', 2],
  ['$PTG', 'Portage to the Dnieper', 'LOV', 'VTC', 2],
  ['$DVN', 'Down the Dnieper', 'LDG', 'DNP', 2],
  ['$RAP', 'Past the Dnieper rapids', 'DNP', 'BSP', 2],
  ['$BLK', 'Along the Black Sea coast', 'VTC', 'GHN', 2],
];

export const weather = [
  ['~ICE', 'River ice', 4],
  ['~PCH', 'Pecheneg ambush', 9],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
