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
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.69); a game averages 35 rounds and 19.8 tiles put back (1,000 games, seed 11, 4 players)',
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

export const icons = {
  UPD: '🚉', MSR: '⛴️', TKT: '🎫', PLM: '🛏️', IMM: '🚃', HTL: '🏨', SHP: '🔧', TEL: '📟', PLT: '🛤️', CNB: '🏘️',
  HLT: '⛺', SHR: '⛰️', DLB: '🌉', FRT: '🏰', CTL: '🐄', SAL: '🍺', BUF: '🦬', LRM: '🏘️', DEP: '🚉', YRD: '🛤️',
  GSP: '🪙', DNE: '📟', JUP: '🚂', ENG: '🚂', TEN: '🛤️', CHN: '👷', IRS: '👷', OGD: '🏘️', UPE: '🛤️', CPE: '🛤️',
  CPS: '🚉', BIG: '💰', CAP: '🏛️', RVR: '🚢', OLD: '🏘️', GLD: '🏪', SUT: '🏰', ORC: '🍑', FRN: '🛣️', LVL: '🌊',
  $PLN: '🚂', $NBR: '🚂', $WAS: '⛰️', $ECH: '🏞️', $SRA: '🏔️', $SNS: '🚂', '~SNO': '❄️', '~HRD': '🦬',
};

// For the Guidebook. On 10 May 1869 the Union Pacific, building west from Omaha, met the Central Pacific, building east
// from Sacramento, at Promontory Summit in Utah.
export const history = {
  UPD: { now: 'Omaha, Nebraska, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The Union Pacific began building west from Omaha in 1865.' },
  MSR: { now: 'Omaha, Nebraska, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Passengers from the east crossed the Missouri by ferry until a bridge opened in 1872.' },
  TKT: { now: 'Omaha, Nebraska, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The trip to California shrank from months to about a week.' },
  PLM: { now: 'Omaha, Nebraska, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Pullman sleeping cars for those who could pay.' },
  IMM: { now: 'Omaha, Nebraska, USA', src: 'Stevenson, Across the Plains', text: 'Emigrants rode in crowded cars with wooden benches, as Robert Louis Stevenson did in 1879.' },
  HTL: { now: 'Omaha, Nebraska, USA', src: 'Ambrose, Nothing Like It in the World', text: 'A hotel used as Union Pacific offices.' },
  SHP: { now: 'Omaha, Nebraska, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The company\'s workshops.' },
  TEL: { now: 'Omaha, Nebraska, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The telegraph followed the track.' },
  PLT: { now: 'Nebraska, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The line ran up the Platte valley, the route of the old Oregon Trail.' },
  CNB: { now: 'Council Bluffs, Iowa, USA', src: 'Ambrose, Nothing Like It in the World', text: 'President Lincoln named it the line\'s eastern end.' },
  HLT: { now: 'Wyoming, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Tent towns of saloons and gambling moved with the railhead.' },
  SHR: { now: 'Wyoming, USA', src: 'Ambrose, Nothing Like It in the World', text: 'At 8,247 feet, the highest point on the line.' },
  DLB: { now: 'Wyoming, USA', src: 'Ambrose, Nothing Like It in the World', text: 'A tall wooden trestle over a deep ravine.' },
  FRT: { now: 'Cheyenne, Wyoming, USA', src: 'Ambrose, Nothing Like It in the World', text: 'An army post founded in 1867 to guard the line.' },
  CTL: { now: 'Cheyenne, Wyoming, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The railroad would carry cattle to eastern markets.' },
  SAL: { now: 'Cheyenne, Wyoming, USA', src: 'Ambrose, Nothing Like It in the World', text: 'A saloon.' },
  BUF: { now: 'Plains, USA', src: 'Isenberg, The Destruction of the Bison', text: 'Passengers shot buffalo from the windows. The herds were nearly wiped out within twenty years.' },
  LRM: { now: 'Laramie, Wyoming, USA', src: 'Ambrose, Nothing Like It in the World', text: 'A town born with the railroad in 1868.' },
  DEP: { now: 'Cheyenne, Wyoming, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Cheyenne grew from nothing in 1867.' },
  YRD: { now: 'Cheyenne, Wyoming, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The rail yard.' },
  GSP: { now: 'Promontory, Utah, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Leland Stanford tapped in a ceremonial golden spike on 10 May 1869.' },
  DNE: { now: 'Promontory, Utah, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The telegraph flashed one word to the nation: DONE.' },
  JUP: { now: 'Promontory, Utah, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The Central Pacific\'s locomotive at the ceremony.' },
  ENG: { now: 'Promontory, Utah, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The Union Pacific\'s locomotive, which met the Jupiter nose to nose.' },
  TEN: { now: 'Utah, USA', src: 'Ambrose, Nothing Like It in the World', text: 'On 28 April 1869 a Central Pacific crew laid just over ten miles of track in a day, a record.' },
  CHN: { now: 'Promontory, Utah, USA', src: 'Chang, Ghosts of Gold Mountain', text: 'Most Central Pacific workers were Chinese. They did the hardest work and were left out of the celebration photographs.' },
  IRS: { now: 'Promontory, Utah, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Many Union Pacific workers were Irish immigrants and Civil War veterans.' },
  OGD: { now: 'Ogden, Utah, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Soon to become the junction of the two lines.' },
  UPE: { now: 'Promontory, Utah, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The Union Pacific\'s end of track.' },
  CPE: { now: 'Promontory, Utah, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The Central Pacific\'s end of track.' },
  CPS: { now: 'Sacramento, California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The Central Pacific began building east from here in 1863.' },
  BIG: { now: 'Sacramento, California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Stanford, Huntington, Hopkins and Crocker, merchants who became railroad barons.' },
  CAP: { now: 'Sacramento, California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The state capitol, still being built, finished in 1874.' },
  RVR: { now: 'Sacramento, California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Riverboats carried passengers on to San Francisco.' },
  OLD: { now: 'Sacramento, California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The gold-rush town by the river.' },
  GLD: { now: 'Sacramento, California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Huntington and Hopkins had made their money selling hardware to miners.' },
  SUT: { now: 'Sacramento, California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'John Sutter\'s old fort.' },
  ORC: { now: 'California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Fruit could now reach eastern markets.' },
  FRN: { now: 'Sacramento, California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'Ground was broken on Front Street in January 1863.' },
  LVL: { now: 'Sacramento, California, USA', src: 'Ambrose, Nothing Like It in the World', text: 'The levee along the Sacramento River.' },
  $PLN: { src: 'Ambrose, Nothing Like It in the World', text: 'Across the plains.' },
  $NBR: { src: 'Ambrose, Nothing Like It in the World', text: 'Along the Platte.' },
  $WAS: { src: 'Ambrose, Nothing Like It in the World', text: 'Through the Wasatch mountains.' },
  $ECH: { src: 'Ambrose, Nothing Like It in the World', text: 'Down a red-rock canyon, where Mormon crews built the grade.' },
  $SRA: { src: 'Ambrose, Nothing Like It in the World', text: 'The Central Pacific blasted tunnels through the Sierra granite.' },
  $SNS: { src: 'Ambrose, Nothing Like It in the World', text: 'Miles of wooden sheds kept snow off the track.' },
  '~SNO': { src: 'Ambrose, Nothing Like It in the World', text: 'Deep snow in the Sierra. It locks day 9 until the next turn of whoever drew it.' },
  '~HRD': { src: 'Isenberg, The Destruction of the Bison', text: 'A buffalo herd crossing the line. It locks day 3 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'CPE': 2, 'DEP': 2, 'UPE': 2, 'YRD': 2, 'CNB': 2, 'FRN': 2, 'LVL': 2, 'PLT': 2, 'BIG': 2, 'BUF': 2,
  'CAP': 2, 'CHN': 2, 'CPS': 2, 'CTL': 2, 'DLB': 2, 'DNE': 2, 'ENG': 2, 'FRT': 2, 'GLD': 2, 'GSP': 2,
  'HLT': 2, 'HTL': 2, 'IMM': 2, 'IRS': 2, 'JUP': 2, 'LRM': 2, 'MSR': 2, 'OGD': 2, 'OLD': 2, 'ORC': 2,
  'PLM': 2, 'RVR': 2, 'SAL': 2, 'SHP': 2, 'SHR': 1, 'SUT': 1, 'TEL': 1, 'TEN': 1, 'TKT': 1, 'UPD': 1,
  '$ECH': 1, '$NBR': 1, '$PLN': 1, '$SNS': 1, '$SRA': 1, '$WAS': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
