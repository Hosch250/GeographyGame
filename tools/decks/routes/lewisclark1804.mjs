// Lewis and Clark (1804) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under the United States of 1861.
// The Corps of Discovery left Camp Dubois in May 1804, wintered with the Mandan, crossed the Rockies with Shoshone
// horses and reached the Pacific in November 1805. Each leg is a place they stayed.
// Sources: the journals of Lewis, Clark and the enlisted men (Moulton edition).
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'LewisAndClarkDeck',
  title: 'Lewis and Clark',
  kind: 'journey',
  countries: ['USA'],
  tileSet: 'LewisAndClark',
  era: 'then',
  year: 1804,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'St. Louis', days: 2, full: [], places: [
      p('DUB', 'Camp Dubois'), p('DRL', 'Drilling the Corps'), p('KEL', 'The keelboat'),
      p('PRS', 'Presents for the nations'), p('TRN', 'The transfer of Upper Louisiana'), p('MPS', 'Maps and instruments'),
      p('YRK', 'York, Clark\'s enslaved man'), p('STC', 'St. Charles'), g('MSR', 'The Missouri mouth'), g('LND', 'The St. Charles landing'),
    ],
  },
  {
    name: 'Fort Mandan', days: 2, full: [], places: [
      p('FRT', 'Building the fort'), p('MND', 'The Mandan villages'), p('HDT', 'The Hidatsa'),
      p('SAC', 'Sacagawea and Charbonneau'), p('BAP', 'Jean Baptiste is born'), p('BUF', 'The buffalo hunt'),
      p('CLD', 'Forty below', 'am'), p('BLK', 'The blacksmith\'s trade'), g('KBR', 'Sending the keelboat home'), g('PIR', 'The pirogues'),
    ],
  },
  {
    name: 'Shoshone country', days: 2, full: [], places: [
      p('CAM', 'Camp Fortunate'), p('CMW', 'Cameahwait, Sacagawea\'s brother'), p('HRS', 'Trading for horses'),
      p('LMH', 'Lemhi Pass'), p('SLM', 'Salmon from the Pacific side'), p('BEA', 'Beaverhead Rock'),
      p('THR', 'The Three Forks'), p('GRF', 'The Great Falls portage'), g('BRT', 'The Bitterroot trail'), g('LLO', 'The Lolo trail'),
    ],
  },
  {
    name: 'Fort Clatsop', days: 2, full: [], places: [
      p('OCN', '"Ocian in view! O! the joy"'), p('VTE', 'The vote on where to winter'), p('CLT', 'The Clatsop'),
      p('SLT', 'Making salt by the sea'), p('WHL', 'The beached whale'), p('ELK', 'Elk meat'),
      p('RAN', 'Rain', 'am'), p('MAP', 'Clark\'s map'), g('CLM', 'The Columbia'), g('CAP', 'Cape Disappointment'),
    ],
  },
];

export const travel = [
  ['$UPM', 'Up the Missouri', 'MSR', 'PIR', 2],
  ['$TET', 'Past the Teton Sioux', 'LND', 'KBR', 2],
  ['$GFL', 'Round the Great Falls', 'KBR', 'BRT', 2],
  ['$MRA', 'By the Marias', 'PIR', 'LLO', 2],
  ['$NPC', 'Nez Perce canoes', 'BRT', 'CLM', 2],
  ['$DLS', 'Through the Columbia Gorge', 'LLO', 'CAP', 2],
];

export const weather = [
  ['~BLZ', 'Blizzard on the plains', 3],
  ['~SNO', 'Snow on the Bitterroots', 9],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
