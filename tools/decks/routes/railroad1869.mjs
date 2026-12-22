// The first transcontinental railroad (1869) journey deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A journey under the United States of 1861.
// Omaha to Sacramento in the year the Union Pacific and Central Pacific met at Promontory Summit: a week by train where
// the wagons had taken months. Each leg is a stop along the line.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'TranscontinentalRailroadDeck',
  title: 'The first transcontinental railroad',
  kind: 'journey',
  countries: ['USA'],
  tileSet: 'TranscontinentalRailroad',
  era: 'then',
  year: 1869,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Omaha', days: 2, full: [], places: [
      p('UPD', 'The Union Pacific depot'), p('MSR', 'The Missouri ferry'), p('TKT', 'A ticket west'),
      p('PLM', 'A Pullman sleeper'), p('IMM', 'The emigrant car'), p('HTL', 'The Herndon House'),
      p('SHP', 'The railroad shops'), p('TEL', 'The telegraph office'), g('PLT', 'The Platte line'), g('CNB', 'Council Bluffs'),
    ],
  },
  {
    name: 'Cheyenne', days: 2, full: [], places: [
      p('HLT', 'Hell on Wheels town'), p('SHR', 'Sherman Summit'), p('DLB', 'Dale Creek Bridge'),
      p('FRT', 'Fort D. A. Russell'), p('CTL', 'Cattle pens'), p('SAL', 'A saloon', 'pm'),
      p('BUF', 'Buffalo from the train'), p('LRM', 'Laramie'), g('DEP', 'The Cheyenne depot'), g('YRD', 'The rail yard'),
    ],
  },
  {
    name: 'Promontory', days: 2, full: [], places: [
      p('GSP', 'The golden spike'), p('DNE', '"DONE"'), p('JUP', 'The Jupiter'),
      p('ENG', 'Engine No. 119'), p('TEN', 'Ten miles of track in a day'), p('CHN', 'Chinese track crews'),
      p('IRS', 'Irish track crews'), p('OGD', 'Ogden'), g('UPE', 'The Union Pacific end'), g('CPE', 'The Central Pacific end'),
    ],
  },
  {
    name: 'Sacramento', days: 2, full: [], places: [
      p('CPS', 'The Central Pacific station'), p('BIG', 'The Big Four'), p('CAP', 'The state capitol'),
      p('RVR', 'The riverboats to San Francisco'), p('OLD', 'Old Sacramento'), p('GLD', 'Gold rush stores'),
      p('SUT', 'Sutter\'s Fort'), p('ORC', 'Fruit orchards'), g('FRN', 'Front Street'), g('LVL', 'The levee'),
    ],
  },
];

export const travel = [
  ['$PLN', 'Across the plains', 'PLT', 'DEP', 2],
  ['$NBR', 'Along the Platte', 'CNB', 'YRD', 2],
  ['$WAS', 'Through the Wasatch', 'DEP', 'UPE', 2],
  ['$ECH', 'Down Echo Canyon', 'YRD', 'CPE', 2],
  ['$SRA', 'Over the Sierra Nevada', 'UPE', 'FRN', 2],
  ['$SNS', 'Through the snowsheds', 'CPE', 'LVL', 2],
];

export const weather = [
  ['~SNO', 'Snow on the Sierra', 9],
  ['~HRD', 'Buffalo on the track', 3],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
