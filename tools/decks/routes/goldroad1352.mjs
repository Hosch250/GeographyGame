// The Trans-Saharan gold road (1352) journey deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A journey under the Mali Empire.
// Ibn Battuta's last journey: from Sijilmasa across the Sahara by the salt mines of Taghaza to Walata, on to the
// capital of Mali, and home by Timbuktu, Gao and Takedda in 1353–54.
// Source: Ibn Battuta, the Rihla, the only eyewitness account of Mali's court.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'TransSaharanGoldRoadDeck',
  title: 'The Trans-Saharan gold road',
  kind: 'journey',
  countries: ['MAR', 'MRT', 'MLI'],
  tileSet: 'TransSaharanGoldRoad',
  era: 'then',
  year: 1352,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.86); a game averages 41 rounds and 28.0 tiles put back (1,000 games, seed 11, 4 players)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Sijilmasa', days: 2, full: [], places: [
      p('DTS', 'The finest dates'), p('MNT', 'The gold mint'), p('WLL', 'The town walls'),
      p('ZIZ', 'The Ziz oasis'), p('CML', 'Buying camels'), p('CRV', 'Joining the caravan'),
      p('MRK', 'The market'), p('KSR', 'The ksour'), g('SGT', 'The south gate'), g('OAS', 'The oasis edge'),
    ],
  },
  {
    name: 'Walata', days: 2, full: [], places: [
      p('FRB', 'The farba\'s welcome'), p('MLK', 'Millet in a gourd'), p('WMN', 'The women of Walata'),
      p('MSF', 'The Massufa'), p('SLT', 'Salt for gold'), p('PNT', 'Painted walls'),
      p('MSQ', 'The mosque'), p('HEA', 'Waiting out the heat'), g('CMP', 'The caravan camp'), g('SRD', 'The south road'),
    ],
  },
  {
    name: 'Mali', days: 2, full: [], places: [
      p('MNS', 'Mansa Sulayman'), p('AUD', 'The audience pavilion'), p('DUS', 'Dust on the head'),
      p('FST', 'The festival of the Breaking of the Fast', 'pm'), p('GRT', 'The griot Dugha'), p('GFT', 'A disappointing gift'),
      p('JUS', 'Safety on the roads'), p('QRN', 'Children chained to learn the Quran'), g('RVR', 'The Niger crossing'), g('EST', 'The east road'),
    ],
  },
  {
    name: 'Timbuktu', days: 2, full: [], places: [
      p('DJG', 'The Djinguereber mosque'), p('SNK', 'The Sankore quarter'), p('SAH', 'Abu Ishaq al-Sahili\'s tomb'),
      p('BKS', 'Scholars and books'), p('TGS', 'Salt slabs from Taghaza'), p('KBR', 'Kabara port'),
      p('MSM', 'Massufa merchants'), p('HIP', 'Hippos in the river'), g('NGR', 'The Niger quay'), g('GAO', 'The Gao road'),
    ],
  },
];

export const travel = [
  ['$TGZ', 'By the salt mines of Taghaza', 'SGT', 'CMP', 2],
  ['$TSR', 'Across the waterless Tasarahla', 'OAS', 'CMP', 2],
  ['$SAV', 'Through the savanna', 'SRD', 'RVR', 2],
  ['$BAO', 'Past the baobabs', 'CMP', 'EST', 2],
  ['$CNO', 'By canoe down the Niger', 'RVR', 'NGR', 2],
  ['$OVL', 'Overland by the Niger bend', 'EST', 'GAO', 2],
];

export const weather = [
  ['~SAN', 'Sandstorm', 3],
  ['~RAN', 'The rains', 9],
];

export const icons = {
  DTS: '🌴', MNT: '🪙', WLL: '🧱', ZIZ: '🌴', CML: '🐫', CRV: '🐫', MRK: '🧺', KSR: '🏰', SGT: '🚪', OAS: '🌴',
  FRB: '👑', MLK: '🥣', WMN: '👩', MSF: '🧭', SLT: '🧂', PNT: '🎨', MSQ: '🕌', HEA: '☀️', CMP: '⛺', SRD: '🛣️',
  MNS: '👑', AUD: '🏛️', DUS: '🙇', FST: '🎉', GRT: '🗣️', GFT: '🎁', JUS: '⚖️', QRN: '📖', RVR: '🌊', EST: '🛣️',
  DJG: '🕌', SNK: '📚', SAH: '🪦', BKS: '📚', TGS: '🧂', KBR: '⚓', MSM: '🐫', HIP: '🦛', NGR: '⚓', GAO: '🛣️',
  $TGZ: '🧂', $TSR: '🏜️', $SAV: '🌾', $BAO: '🌳', $CNO: '🛶', $OVL: '🛣️', '~SAN': '🌪️', '~RAN': '🌧️',
};

// For the Guidebook. In 1352 Ibn Battuta crossed the Sahara with a salt caravan to visit Mali, the last journey of his
// travels. His Rihla is the only eyewitness account of Mali at its height.
export const history = {
  DTS: { now: 'Rissani, Morocco', src: 'Ibn Battuta, Rihla', text: 'He praised the dates of Sijilmasa as the best anywhere.' },
  MNT: { now: 'Rissani, Morocco', src: 'Messier & Miller, The Last Civilized Place', text: 'Sijilmasa minted gold coins from West African gold.' },
  WLL: { now: 'Rissani, Morocco', src: 'Messier & Miller, The Last Civilized Place', text: 'The walls of the great caravan city.' },
  ZIZ: { now: 'Tafilalt, Morocco', src: 'Ibn Battuta, Rihla', text: 'The river oasis.' },
  CML: { now: 'Rissani, Morocco', src: 'Ibn Battuta, Rihla', text: 'He bought camels and fed them for four months before setting out.' },
  CRV: { now: 'Rissani, Morocco', src: 'Ibn Battuta, Rihla', text: 'He left in February 1352 with a caravan of merchants.' },
  MRK: { now: 'Rissani, Morocco', src: 'Messier & Miller, The Last Civilized Place', text: 'The market at the northern end of the desert road.' },
  KSR: { now: 'Tafilalt, Morocco', src: 'Messier & Miller, The Last Civilized Place', text: 'Fortified villages along the oasis.' },
  SGT: { now: 'Rissani, Morocco', src: 'Ibn Battuta, Rihla', text: 'The road south into the desert.' },
  OAS: { now: 'Tafilalt, Morocco', src: 'Ibn Battuta, Rihla', text: 'The edge of the oasis.' },
  FRB: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The mansa\'s governor received the merchants sitting, through an interpreter. Ibn Battuta was offended.' },
  MLK: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The welcome meal was millet with honey and sour milk in a gourd. He nearly turned back.' },
  WMN: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'Women went unveiled and had men friends, which shocked him.' },
  MSF: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'Among the Massufa, a man\'s heirs were his sister\'s sons, not his own.' },
  SLT: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'Salt from the north was exchanged for gold from the south.' },
  PNT: { now: 'Oualata, Mauritania', src: 'Fuglestad, Oualata', text: 'Oualata is known for the painted decoration of its houses.' },
  MSQ: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The mosque.' },
  HEA: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'He stayed about fifty days in the great heat.' },
  CMP: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The caravan camp.' },
  SRD: { now: 'Mauritania–Mali', src: 'Ibn Battuta, Rihla', text: 'The road south to the capital.' },
  MNS: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'Mansa Sulayman, Musa\'s brother, a stingy king, Ibn Battuta thought.' },
  AUD: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The king held audience under a silk-draped pavilion, with musicians and armed guards.' },
  DUS: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'Subjects humbled themselves by throwing dust on their heads.' },
  FST: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'At the end of Ramadan the king rode to the prayer ground in great state.' },
  GRT: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'Dugha the interpreter sang the king\'s praises; masked poets recited his ancestors\' deeds.' },
  GFT: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The king\'s welcome gift was three loaves, a piece of fried beef and a gourd of sour milk. Ibn Battuta laughed.' },
  JUS: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'He praised the safety of the roads: a traveller had nothing to fear from thieves.' },
  QRN: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'Children who had not memorised the Quran were kept in chains until they did.' },
  RVR: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'He took the Niger for the Nile.' },
  EST: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The road east to Timbuktu.' },
  DJG: { now: 'Timbuktu, Mali', src: 'Tarikh al-Sudan', text: 'The great mosque built for Mansa Musa after his pilgrimage.' },
  SNK: { now: 'Timbuktu, Mali', src: 'Saad, Social History of Timbuktu', text: 'The northern quarter, later famous for its scholars.' },
  SAH: { now: 'Timbuktu, Mali', src: 'Ibn Battuta, Rihla', text: 'Ibn Battuta saw the grave of al-Sahili, the poet Musa brought from Mecca.' },
  BKS: { now: 'Timbuktu, Mali', src: 'Saad, Social History of Timbuktu', text: 'Timbuktu was becoming a town of scholars.' },
  TGS: { now: 'Timbuktu, Mali', src: 'Ibn Battuta, Rihla', text: 'Slabs of salt from Taghaza.' },
  KBR: { now: 'Kabara, Mali', src: 'Ibn Battuta, Rihla', text: 'The river port.' },
  MSM: { now: 'Timbuktu, Mali', src: 'Ibn Battuta, Rihla', text: 'Most of the people were Massufa, he says.' },
  HIP: { now: 'Niger River, Mali', src: 'Ibn Battuta, Rihla', text: 'He saw hippos in the river and took them for elephants at first.' },
  NGR: { now: 'Timbuktu, Mali', src: 'Ibn Battuta, Rihla', text: 'The quay on the Niger.' },
  GAO: { now: 'Gao, Mali', src: 'Ibn Battuta, Rihla', text: 'He went on by canoe to Gao, a great city.' },
  $TGZ: { src: 'Ibn Battuta, Rihla', text: 'At Taghaza even the houses and the mosque were built of salt; there was no tree, only sand.' },
  $TSR: { src: 'Ibn Battuta, Rihla', text: 'Ten days without water across the Tasarahla.' },
  $SAV: { src: 'Ibn Battuta, Rihla', text: 'Into the grasslands south of the desert.' },
  $BAO: { src: 'Ibn Battuta, Rihla', text: 'He saw a weaver at work inside a hollow baobab tree.' },
  $CNO: { src: 'Ibn Battuta, Rihla', text: 'Down the Niger in a canoe cut from a single tree.' },
  $OVL: { src: 'Ibn Battuta, Rihla', text: 'Overland along the Niger bend.' },
  '~SAN': { src: 'Ibn Battuta, Rihla', text: 'A sandstorm. A man who strayed from the caravan was never found. It locks day 3 until the next turn of whoever drew it.' },
  '~RAN': { src: 'Ibn Battuta, Rihla', text: 'The summer rains. It locks day 9 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'CMP': 2, 'EST': 2, 'RVR': 2, 'GAO': 2, 'NGR': 2, 'OAS': 2, 'SGT': 2, 'SRD': 2, 'AUD': 2, 'BKS': 2,
  'CML': 2, 'CRV': 2, 'DJG': 2, 'DTS': 2, 'DUS': 2, 'FRB': 2, 'FST': 2, 'GFT': 2, 'GRT': 2, 'HEA': 2,
  'HIP': 2, 'JUS': 2, 'KBR': 2, 'KSR': 2, 'MLK': 2, 'MNS': 2, 'MNT': 2, 'MRK': 2, 'MSF': 2, 'MSM': 2,
  'MSQ': 2, 'PNT': 2, 'QRN': 2, 'SAH': 2, 'SLT': 2, 'SNK': 2, 'TGS': 2, 'WLL': 2, 'WMN': 2, 'ZIZ': 2,
  '$BAO': 2, '$CNO': 1, '$OVL': 1, '$SAV': 1, '$TGZ': 1, '$TSR': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
