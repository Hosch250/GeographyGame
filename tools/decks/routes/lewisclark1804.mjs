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
  summary: 'mean + 1 SD of reshuffles before a win is 0.8 (mean 0.29); a game averages 29 rounds and 18.9 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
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

export const icons = {
  DUB: '⛺', DRL: '🥁', KEL: '⛵', PRS: '🎖️', TRN: '🚩', MPS: '🧭', YRK: '👤', STC: '🏘️', MSR: '🌊', LND: '⚓',
  FRT: '🏰', MND: '🏘️', HDT: '🏘️', SAC: '👩', BAP: '👶', BUF: '🦬', CLD: '🥶', BLK: '🔨', KBR: '⛵', PIR: '🛶',
  CAM: '⛺', CMW: '🤝', HRS: '🐎', LMH: '⛰️', SLM: '🐟', BEA: '🪨', THR: '🌊', GRF: '🌊', BRT: '⛰️', LLO: '🌲',
  OCN: '🌊', VTE: '🗳️', CLT: '🏘️', SLT: '🧂', WHL: '🐋', ELK: '🦌', RAN: '🌧️', MAP: '🗺️', CLM: '🌊', CAP: '🗼',
  $UPM: '⛵', $TET: '⚠️', $GFL: '🌊', $MRA: '🌊', $NPC: '🛶', $DLS: '🌊', '~BLZ': '🌨️', '~SNO': '❄️',
};

// For the Guidebook. In 1804–06 the Corps of Discovery, sent by President Jefferson, crossed the continent to the Pacific
// and back. The captains' journals, edited by Gary Moulton, are the source.
export const history = {
  DUB: { now: 'Hartford, Illinois, USA', src: 'Moulton, ed., Journals of the Lewis and Clark Expedition', text: 'The winter camp of 1803–04, across from the Missouri\'s mouth.' },
  DRL: { now: 'Hartford, Illinois, USA', src: 'Ambrose, Undaunted Courage', text: 'Clark drilled the men and turned them into a disciplined corps.' },
  KEL: { now: 'Hartford, Illinois, USA', src: 'Moulton, ed., Journals', text: 'A 55-foot keelboat that could be sailed, rowed, poled or towed.' },
  PRS: { now: 'St. Louis, Missouri, USA', src: 'Moulton, ed., Journals', text: 'Peace medals, flags, beads and cloth to give to the nations met on the way.' },
  TRN: { now: 'St. Louis, Missouri, USA', src: 'Ambrose, Undaunted Courage', text: 'Lewis witnessed the handover of Upper Louisiana to the United States in March 1804.' },
  MPS: { now: 'St. Louis, Missouri, USA', src: 'Ambrose, Undaunted Courage', text: 'Lewis had trained in Philadelphia in astronomy, botany and medicine.' },
  YRK: { now: 'St. Louis, Missouri, USA', src: 'Moulton, ed., Journals', text: 'York, enslaved by Clark, did a full share of the work and voted at Fort Clatsop. Clark refused to free him for years after.' },
  STC: { now: 'St. Charles, Missouri, USA', src: 'Moulton, ed., Journals', text: 'Lewis joined the boats here on 21 May 1804.' },
  MSR: { now: 'Missouri–Illinois, USA', src: 'Moulton, ed., Journals', text: 'The Corps set out up the Missouri on 14 May 1804.' },
  LND: { now: 'St. Charles, Missouri, USA', src: 'Moulton, ed., Journals', text: 'The landing.' },
  FRT: { now: 'Near Washburn, North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The Corps built a log fort to winter in, 1804–05.' },
  MND: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'Earth-lodge villages of the Mandan, a great trading centre.' },
  HDT: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The Hidatsa villages nearby told the captains about the route west.' },
  SAC: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'They hired the trader Charbonneau and his young Shoshone wife Sacagawea as interpreters.' },
  BAP: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'Sacagawea gave birth to Jean Baptiste on 11 February 1805, and carried him across the continent.' },
  BUF: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The men hunted buffalo with the Mandan in winter.' },
  CLD: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'Clark recorded 40 below zero in December.' },
  BLK: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The blacksmiths made axes to trade for Mandan corn.' },
  KBR: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'In April 1805 the keelboat went back with specimens for Jefferson, including a live prairie dog.' },
  PIR: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The Corps went on in two pirogues and six dugouts.' },
  CAM: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'Where the Corps met the Shoshone in August 1805.' },
  CMW: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'The Shoshone chief Cameahwait turned out to be Sacagawea\'s brother.' },
  HRS: { now: 'Montana–Idaho, USA', src: 'Moulton, ed., Journals', text: 'Without Shoshone horses the Corps could not have crossed the mountains.' },
  LMH: { now: 'Montana–Idaho, USA', src: 'Moulton, ed., Journals', text: 'Lewis crossed the Continental Divide on 12 August 1805 and saw only more mountains, not a river to the sea.' },
  SLM: { now: 'Idaho, USA', src: 'Moulton, ed., Journals', text: 'The Shoshone gave Lewis salmon, proof of a river to the Pacific.' },
  BEA: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'Sacagawea recognised this rock near her people\'s summer home.' },
  THR: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'The captains named the three rivers for Jefferson, Madison and Gallatin.' },
  GRF: { now: 'Great Falls, Montana, USA', src: 'Moulton, ed., Journals', text: 'Carrying the boats 18 miles round the falls took a month.' },
  BRT: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'The Bitterroot valley.' },
  LLO: { now: 'Idaho, USA', src: 'Moulton, ed., Journals', text: 'Crossing the mountains in snow, the starving men ate candles and colts.' },
  OCN: { now: 'Columbia estuary, Washington, USA', src: 'Moulton, ed., Journals', text: 'Clark wrote this on 7 November 1805, seeing the Columbia\'s wide estuary.' },
  VTE: { now: 'Washington, USA', src: 'Moulton, ed., Journals', text: 'Everyone voted on where to winter, including York and Sacagawea.' },
  CLT: { now: 'Oregon, USA', src: 'Moulton, ed., Journals', text: 'The Clatsop people, neighbours of the winter fort.' },
  SLT: { now: 'Seaside, Oregon, USA', src: 'Moulton, ed., Journals', text: 'Men boiled seawater for salt all winter.' },
  WHL: { now: 'Cannon Beach, Oregon, USA', src: 'Moulton, ed., Journals', text: 'Sacagawea insisted on going to see a beached whale.' },
  ELK: { now: 'Oregon, USA', src: 'Moulton, ed., Journals', text: 'Elk meat, often spoiled, fed them through the winter.' },
  RAN: { now: 'Oregon, USA', src: 'Moulton, ed., Journals', text: 'It rained on all but twelve days of the winter.' },
  MAP: { now: 'Oregon, USA', src: 'Moulton, ed., Journals', text: 'Clark drew maps of the West through the winter.' },
  CLM: { now: 'Columbia River, USA', src: 'Moulton, ed., Journals', text: 'The great river of the West.' },
  CAP: { now: 'Ilwaco, Washington, USA', src: 'Moulton, ed., Journals', text: 'The headland at the river\'s mouth.' },
  $UPM: { src: 'Moulton, ed., Journals', text: 'Hauling boats up the Missouri against the current.' },
  $TET: { src: 'Moulton, ed., Journals', text: 'In September 1804 a standoff with the Lakota nearly came to a fight.' },
  $GFL: { src: 'Moulton, ed., Journals', text: 'Carrying everything round the Great Falls on wheeled frames.' },
  $MRA: { src: 'Moulton, ed., Journals', text: 'On the way home in 1806 Lewis explored the Marias, where a clash with Blackfeet left two dead.' },
  $NPC: { src: 'Moulton, ed., Journals', text: 'The Nez Perce fed the starving Corps and kept their horses for them.' },
  $DLS: { src: 'Moulton, ed., Journals', text: 'Down the Columbia through rapids and falls.' },
  '~BLZ': { src: 'Moulton, ed., Journals', text: 'Winter storms on the plains. It locks day 3 until the next turn of whoever drew it.' },
  '~SNO': { src: 'Moulton, ed., Journals', text: 'Snow on the Bitterroots in September 1805. It locks day 9 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'BRT': 3, 'KBR': 3, 'LLO': 3, 'PIR': 3, 'CAP': 3, 'CLM': 3, 'LND': 3, 'MSR': 3, 'BAP': 3, 'BEA': 2,
  'BLK': 2, 'BUF': 2, 'CAM': 2, 'CLD': 2, 'CLT': 2, 'CMW': 2, 'DRL': 2, 'DUB': 2, 'ELK': 2, 'FRT': 2,
  'GRF': 2, 'HDT': 2, 'HRS': 1, 'KEL': 1, 'LMH': 1, 'MAP': 1, 'MND': 1, 'MPS': 1, 'OCN': 1, 'PRS': 1,
  'RAN': 1, 'SAC': 1, 'SLM': 1, 'SLT': 1, 'STC': 1, 'THR': 1, 'TRN': 1, 'VTE': 1, 'WHL': 1, 'YRK': 1,
  '$DLS': 1, '$GFL': 1, '$MRA': 1, '$NPC': 1, '$TET': 1, '$UPM': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
