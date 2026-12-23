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
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.69); a game averages 32 rounds and 18.4 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'St. Louis', days: 2, full: [], places: [
      p('DUB', 'Camp Dubois'), p('DRL', 'Drilling the Corps'), p('KEL', 'The keelboat'),
      p('PRS', 'Presents for the nations'), p('TRN', 'The transfer of Upper Louisiana'), p('MPS', 'Maps and instruments'),
      p('BMD', 'The Big Mound'), p('STC', 'St. Charles'), g('MSR', 'The Missouri mouth'), g('LND', 'The St. Charles landing'),
      p('CAH', 'Cahokia village'), p('KAS', 'Kaskaskia'), p('CHT', 'The Chouteau house'),
    ],
  },
  {
    name: 'Fort Mandan', days: 2, full: [], places: [
      p('FRT', 'Building the fort'), p('MND', 'The Mandan villages'), p('HDT', 'The Hidatsa villages on the Knife'),
      p('SAC', 'Hiring interpreters'), p('CRN', 'Trading corn with the Mandan'), p('BUF', 'The buffalo hunt'),
      p('HNT', 'Hunting elk downriver', 'am'), p('BLK', 'The blacksmith\'s trade'), g('KBR', 'The keelboat landing'), g('PIR', 'The pirogues'),
      p('SHK', 'A Mandan chief\'s lodge'), p('AUR', 'Northern lights'), p('BDN', 'The buffalo dance'),
    ],
  },
  {
    name: 'Shoshone country', days: 2, full: [], places: [
      p('CAM', 'Camp Fortunate'), p('CMW', 'The Shoshone camp'), p('HRS', 'Trading for horses'),
      p('LMH', 'Lemhi Pass'), p('SLM', 'Salmon from the Pacific side'), p('BEA', 'Beaverhead Rock'),
      p('THR', 'The Three Forks'), p('GRF', 'The Great Falls portage'), g('BRT', 'The Bitterroot trail'), g('LLO', 'The Lolo trail'),
      p('TOB', 'Hiring a mountain guide'), p('ROS', 'Ross\'s Hole'), p('WEI', 'The Nez Perce at Weippe Prairie'),
    ],
  },
  {
    name: 'Fort Clatsop', days: 2, full: [], places: [
      p('OCN', 'Station Camp'), p('NET', 'The Netul river'), p('CLT', 'The Clatsop village'),
      p('SLT', 'Making salt by the sea'), p('WHL', 'The beached whale'), p('ELK', 'Elk meat'),
      p('MCS', 'Sewing moccasins', 'am'), p('MAP', 'Clark\'s map'), g('CLM', 'The Columbia'), g('CAP', 'Cape Disappointment'),
      p('TIL', 'Tillamook Head'), p('YNG', 'Young\'s Bay'), p('BLB', 'Trading blue beads'),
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
  DUB: '⛺', DRL: '🥁', KEL: '⛵', PRS: '🎖️', TRN: '🚩', MPS: '🧭', BMD: '⛰️', STC: '🏘️', MSR: '🌊', LND: '⚓',
  FRT: '🏰', MND: '🏘️', HDT: '🏘️', SAC: '👩', CRN: '🌽', BUF: '🦬', HNT: '🦌', BLK: '🔨', KBR: '⛵', PIR: '🛶',
  CAM: '⛺', CMW: '🤝', HRS: '🐎', LMH: '⛰️', SLM: '🐟', BEA: '🪨', THR: '🌊', GRF: '🌊', BRT: '⛰️', LLO: '🌲',
  OCN: '🌊', NET: '🌲', CLT: '🏘️', SLT: '🧂', WHL: '🐋', ELK: '🦌', MCS: '🥿', MAP: '🗺️', CLM: '🌊', CAP: '🗼',
  $UPM: '⛵', $TET: '⚠️', $GFL: '🌊', $MRA: '🌊', $NPC: '🛶', $DLS: '🌊', '~BLZ': '🌨️', '~SNO': '❄️',
  CAH: '🏘️', KAS: '🪖', CHT: '🏠', SHK: '🛖', AUR: '🌌', BDN: '🦬', TOB: '🧭', ROS: '🐎', WEI: '🐟', TIL: '⛰️',
  YNG: '🌲', BLB: '📿',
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
  BMD: { now: 'St. Louis, Missouri', src: 'Brackenridge, Views of Louisiana (1814)', text: 'The largest of the ancient Indian mounds north of town.' },
  STC: { now: 'St. Charles, Missouri, USA', src: 'Moulton, ed., Journals', text: 'Lewis joined the boats here on 21 May 1804.' },
  MSR: { now: 'Missouri–Illinois, USA', src: 'Moulton, ed., Journals', text: 'The Corps set out up the Missouri on 14 May 1804.' },
  LND: { now: 'St. Charles, Missouri, USA', src: 'Moulton, ed., Journals', text: 'The landing.' },
  FRT: { now: 'Near Washburn, North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The Corps built a log fort to winter in, 1804–05.' },
  MND: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'Earth-lodge villages of the Mandan, a great trading centre.' },
  HDT: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The Hidatsa earth-lodge villages up the Knife River, whose people told the captains about the route west.' },
  SAC: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'They hired the trader Charbonneau and his young Shoshone wife Sacagawea as interpreters.' },
  CRN: { now: 'Washburn, North Dakota', src: 'Lewis and Clark Journals, 1804–05', text: 'The Mandan grew corn and traded it for the blacksmiths\' work.' },
  BUF: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The men hunted buffalo with the Mandan in winter.' },
  HNT: { now: 'Washburn, North Dakota', src: 'Clark, Journals, February 1805', text: 'Clark led a hunting party down the frozen river for meat.' },
  BLK: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The blacksmiths made axes to trade for Mandan corn.' },
  KBR: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The landing below the fort where the keelboat was loaded with specimens for Jefferson.' },
  PIR: { now: 'North Dakota, USA', src: 'Moulton, ed., Journals', text: 'The Corps went on in two pirogues and six dugouts.' },
  CAM: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'Where the Corps met the Shoshone in August 1805.' },
  CMW: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'The Shoshone camp of Cameahwait, who turned out to be Sacagawea\'s brother.' },
  HRS: { now: 'Montana–Idaho, USA', src: 'Moulton, ed., Journals', text: 'Without Shoshone horses the Corps could not have crossed the mountains.' },
  LMH: { now: 'Montana–Idaho, USA', src: 'Moulton, ed., Journals', text: 'Lewis crossed the Continental Divide on 12 August 1805 and saw only more mountains, not a river to the sea.' },
  SLM: { now: 'Idaho, USA', src: 'Moulton, ed., Journals', text: 'The Shoshone gave Lewis salmon, proof of a river to the Pacific.' },
  BEA: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'Sacagawea recognised this rock near her people\'s summer home.' },
  THR: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'The captains named the three rivers for Jefferson, Madison and Gallatin.' },
  GRF: { now: 'Great Falls, Montana, USA', src: 'Moulton, ed., Journals', text: 'Carrying the boats 18 miles round the falls took a month.' },
  BRT: { now: 'Montana, USA', src: 'Moulton, ed., Journals', text: 'The Bitterroot valley.' },
  LLO: { now: 'Idaho, USA', src: 'Moulton, ed., Journals', text: 'Crossing the mountains in snow, the starving men ate candles and colts.' },
  OCN: { now: 'Columbia estuary, Washington, USA', src: 'Moulton, ed., Journals', text: 'The camp on the Columbia estuary where Clark wrote "Ocian in view! O! the joy".' },
  NET: { now: 'Astoria, Oregon', src: 'Lewis and Clark Journals, December 1805', text: 'The river where they built Fort Clatsop, today the Lewis and Clark River.' },
  CLT: { now: 'Oregon, USA', src: 'Moulton, ed., Journals', text: 'The village of the Clatsop, neighbours of the winter fort, who traded food and hats.' },
  SLT: { now: 'Seaside, Oregon, USA', src: 'Moulton, ed., Journals', text: 'Men boiled seawater for salt all winter.' },
  WHL: { now: 'Cannon Beach, Oregon, USA', src: 'Moulton, ed., Journals', text: 'Sacagawea insisted on going to see a beached whale.' },
  ELK: { now: 'Oregon, USA', src: 'Moulton, ed., Journals', text: 'Elk meat, often spoiled, fed them through the winter.' },
  MCS: { now: 'Astoria, Oregon', src: 'Lewis and Clark Journals, March 1806', text: 'The men made 338 pairs of elk-hide moccasins over the winter.' },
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
  CAH: { now: 'Cahokia, Illinois', src: 'Ambrose, Undaunted Courage', text: 'The French village across the Mississippi where Lewis gathered supplies and news.' },
  KAS: { now: 'Kaskaskia, Illinois', src: 'Ambrose, Undaunted Courage', text: 'The old French town and army post where Lewis picked soldiers for the Corps.' },
  CHT: { now: 'St. Louis, Missouri', src: 'Ambrose, Undaunted Courage', text: 'Auguste Chouteau\'s stone mansion, the grandest house in St. Louis, where Lewis was a guest.' },
  SHK: { now: 'Washburn, North Dakota', src: 'Lewis and Clark Journals, 1804–05', text: 'The earth lodge of Sheheke, called Big White, a Mandan chief and friend to the Corps.' },
  AUR: { now: 'Washburn, North Dakota', src: 'Clark, Journals, 5 November 1804', text: 'The guard woke Clark to see the aurora flaring over the fort.' },
  BDN: { now: 'Washburn, North Dakota', src: 'Clark, Journals, 5 January 1805', text: 'A Mandan ceremony to call the herds near, which some of the men were invited to join.' },
  TOB: { now: 'Lemhi Valley, Idaho', src: 'Lewis and Clark Journals, August 1805', text: 'They hired Old Toby, a Shoshone guide who knew the trail north over the Bitterroots.' },
  ROS: { now: 'Sula, Montana', src: 'Clark, Journals, 4 September 1805', text: 'A mountain valley where they met a large Salish camp and traded for more horses.' },
  WEI: { now: 'Weippe, Idaho', src: 'Clark, Journals, 20 September 1805', text: 'Out of the mountains, the Nez Perce fed them camas roots and salmon and kept their horses.' },
  TIL: { now: 'Tillamook Head, Oregon', src: 'Clark, Journals, January 1806', text: 'Clark climbed the headland for a view he called the grandest he had ever seen.' },
  YNG: { now: 'Astoria, Oregon', src: 'Lewis and Clark Journals, December 1805', text: 'The bay where Fort Clatsop stood, with elk in the woods around.' },
  BLB: { now: 'Astoria, Oregon', src: 'Lewis, Journals, January 1806', text: 'The Chinook and Clatsop prized blue beads above all else in trade.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$DLS': 1, '$GFL': 1, '$MRA': 1, '$NPC': 1, '$TET': 1, '$UPM': 1, 'BRT': 2, 'KBR': 2, 'LLO': 2, 'PIR': 2,
  'CAP': 2, 'CLM': 2, 'LND': 2, 'MSR': 2, 'AUR': 2, 'BDN': 2, 'BEA': 2, 'BLB': 2, 'BLK': 2, 'BMD': 1,
  'BUF': 2, 'CAH': 1, 'CAM': 2, 'CHT': 2, 'CLT': 2, 'CMW': 1, 'CRN': 2, 'DRL': 1, 'DUB': 1, 'ELK': 1,
  'FRT': 1, 'GRF': 1, 'HDT': 1, 'HNT': 2, 'HRS': 1, 'KAS': 1, 'KEL': 1, 'LMH': 1, 'MAP': 1, 'MCS': 1,
  'MND': 1, 'MPS': 1, 'NET': 1, 'OCN': 1, 'PRS': 1, 'ROS': 1, 'SAC': 1, 'SHK': 1, 'SLM': 1, 'SLT': 1,
  'STC': 1, 'THR': 1, 'TIL': 1, 'TOB': 1, 'TRN': 1, 'WEI': 1, 'WHL': 1, 'YNG': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
