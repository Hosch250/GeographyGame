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
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.73); a game averages 36 rounds and 29.3 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Sijilmasa', days: 2, full: [], places: [
      p('DTS', 'The finest dates'), p('MNT', 'The gold mint'), p('WLL', 'The town walls'),
      p('ZIZ', 'The Ziz oasis'), p('CML', 'Buying camels'), p('CRV', 'Joining the caravan'),
      p('MRK', 'The market'), p('KSR', 'The ksour'), g('SGT', 'The south gate'), g('OAS', 'The oasis edge'),
      p('BSR', 'Lodging with a jurist'), p('GMQ', 'The great mosque'), p('TGZ', 'The salt village of Taghaza'),
    ],
  },
  {
    name: 'Walata', days: 2, full: [], places: [
      p('FRB', 'The farba\'s welcome'), p('MLK', 'Millet in a gourd'), p('WEL', 'The wells of Walata'),
      p('MSF', 'The Massufa tents'), p('SLT', 'Salt for gold'), p('PNT', 'Painted walls'),
      p('MSQ', 'The mosque'), p('CVM', 'The caravan market'), g('CMP', 'The caravan camp'), g('SRD', 'The south road'),
      p('TKS', 'Hiring a takshif scout'), p('MLN', 'Melons under the palms'), p('CLT', 'The cloth market'),
    ],
  },
  {
    name: 'Mali', days: 2, full: [], places: [
      p('MNS', 'The mansa\'s palace'), p('AUD', 'The audience pavilion'), p('SHE', 'Shea butter trees'),
      p('FST', 'The festival of the Breaking of the Fast', 'pm'), p('GRT', 'The griot Dugha'), p('SNS', 'The Sansara ferry'),
      p('BAB', 'The hollow baobab'), p('FRI', 'Friday prayer in white'), g('RVR', 'The Niger crossing'), g('EST', 'The east road'),
      p('QDI', 'The qadi\'s house'), p('WHT', 'The merchants\' quarter'), p('MSK', 'Watching the poets in bird masks'),
    ],
  },
  {
    name: 'Timbuktu', days: 2, full: [], places: [
      p('DJG', 'The Djinguereber mosque'), p('SNK', 'The Sankore quarter'), p('SAH', 'Abu Ishaq al-Sahili\'s tomb'),
      p('BKS', 'Scholars and books'), p('TGS', 'Salt slabs from Taghaza'), p('KBR', 'Kabara port'),
      p('MSM', 'The Massufa merchants\' quarter'), p('HIP', 'Hippos in the river'), g('NGR', 'The Niger quay'), g('GAO', 'The Gao road'),
      p('BOT', 'A dugout down the Niger'), p('GOV', 'The governor\'s residence'), p('CRC', 'Crocodiles at the bank'),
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
  FRB: '👑', MLK: '🥣', WEL: '💧', MSF: '🧭', SLT: '🧂', PNT: '🎨', MSQ: '🕌', CVM: '🐪', CMP: '⛺', SRD: '🛣️',
  MNS: '👑', AUD: '🏛️', SHE: '🌳', FST: '🎉', GRT: '🗣️', SNS: '⛴️', BAB: '🌳', FRI: '🕌', RVR: '🌊', EST: '🛣️',
  DJG: '🕌', SNK: '📚', SAH: '🪦', BKS: '📚', TGS: '🧂', KBR: '⚓', MSM: '🐫', HIP: '🦛', NGR: '⚓', GAO: '🛣️',
  $TGZ: '🧂', $TSR: '🏜️', $SAV: '🌾', $BAO: '🌳', $CNO: '🛶', $OVL: '🛣️', '~SAN': '🌪️', '~RAN': '🌧️',
  BSR: '🏠', GMQ: '🕌', TGZ: '🧂', TKS: '🐪', MLN: '🍈', CLT: '🧵', QDI: '⚖️', WHT: '🏘️', MSK: '🐦', BOT: '🛶',
  GOV: '🏛️', CRC: '🐊',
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
  WEL: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The wells that made Walata the first stop south of the desert.' },
  MSF: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'Tents of the Massufa, the Berbers who ran the desert caravans.' },
  SLT: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'Salt from the north was exchanged for gold from the south.' },
  PNT: { now: 'Oualata, Mauritania', src: 'Fuglestad, Oualata', text: 'Oualata is known for the painted decoration of its houses.' },
  MSQ: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The mosque.' },
  CVM: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'Where the caravan from Sijilmasa unloaded and sold its goods.' },
  CMP: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The caravan camp.' },
  SRD: { now: 'Mauritania–Mali', src: 'Ibn Battuta, Rihla', text: 'The road south to the capital.' },
  MNS: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The palace of Mansa Sulayman, Musa\'s brother, with its domed audience hall.' },
  AUD: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The king held audience under a silk-draped pavilion, with musicians and armed guards.' },
  SHE: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'Trees whose nuts give a butter used for cooking, lamps and skin.' },
  FST: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'At the end of Ramadan the king rode to the prayer ground in great state.' },
  GRT: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'Dugha the interpreter sang the king\'s praises; masked poets recited his ancestors\' deeds.' },
  SNS: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The river crossing near the capital, guarded by a ferry post.' },
  BAB: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'A baobab so wide that a weaver had set up his loom inside it.' },
  FRI: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'On Fridays the townspeople came to the mosque in clean white clothes, so crowded that some sent servants to save a place.' },
  RVR: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'He took the Niger for the Nile.' },
  EST: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The road east to Timbuktu.' },
  DJG: { now: 'Timbuktu, Mali', src: 'Tarikh al-Sudan', text: 'The great mosque built for Mansa Musa after his pilgrimage.' },
  SNK: { now: 'Timbuktu, Mali', src: 'Saad, Social History of Timbuktu', text: 'The northern quarter, later famous for its scholars.' },
  SAH: { now: 'Timbuktu, Mali', src: 'Ibn Battuta, Rihla', text: 'Ibn Battuta saw the grave of al-Sahili, the poet Musa brought from Mecca.' },
  BKS: { now: 'Timbuktu, Mali', src: 'Saad, Social History of Timbuktu', text: 'Timbuktu was becoming a town of scholars.' },
  TGS: { now: 'Timbuktu, Mali', src: 'Ibn Battuta, Rihla', text: 'Slabs of salt from Taghaza.' },
  KBR: { now: 'Kabara, Mali', src: 'Ibn Battuta, Rihla', text: 'The river port.' },
  MSM: { now: 'Timbuktu, Mali', src: 'Ibn Battuta, Rihla', text: 'Most of Timbuktu\'s people were Massufa, he says.' },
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
  BSR: { now: 'Rissani, Morocco', src: 'Ibn Battuta, Rihla', text: 'He stayed with the jurist al-Bushri, whose brother he had met years before in China.' },
  GMQ: { now: 'Rissani, Morocco', src: 'al-Bakri, Kitab al-Masalik wa-l-Mamalik', text: 'Al-Bakri described the town\'s fine congregational mosque, among houses of mud and gardens watered by canals.' },
  TGZ: { now: 'Taghaza, Mali', src: 'Ibn Battuta, Rihla', text: 'A village built of salt blocks roofed with camel hides, where he drank brackish water for ten days.' },
  TKS: { now: 'Western Sahara', src: 'Ibn Battuta, Rihla', text: 'Caravans hired a Massufa scout to ride ahead to Walata and send water back.' },
  MLN: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'A few palm trees shaded plots where the townspeople grew melons in the sand.' },
  CLT: { now: 'Oualata, Mauritania', src: 'Ibn Battuta, Rihla', text: 'The townspeople dressed in fine Egyptian cloth bought from the caravans.' },
  QDI: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'The house of the qadi of Mali, a Black scholar who welcomed Ibn Battuta.' },
  WHT: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'He lodged in the quarter of the white merchants, North Africans and Egyptians, near the cemetery.' },
  MSK: { now: 'Mali', src: 'Ibn Battuta, Rihla', text: 'At the festival, poets in feathered costumes with wooden bird heads recited before the sultan.' },
  BOT: { now: 'Niger river, Mali', src: 'Ibn Battuta, Rihla', text: 'He left Timbuktu in a small boat cut from a single tree, bound downriver for Gao.' },
  GOV: { now: 'Timbuktu, Mali', src: 'Ibn Battuta, Rihla', text: 'The house of the Massufa governor who ruled Timbuktu for the mansa.' },
  CRC: { now: 'Niger river, Mali', src: 'Ibn Battuta, Rihla', text: 'A local man stood guard between him and the river while he went down to the water, for fear of crocodiles.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BAO': 2, '$CNO': 2, '$OVL': 2, '$SAV': 1, '$TGZ': 1, '$TSR': 1, 'CMP': 2, 'EST': 2, 'RVR': 2, 'GAO': 2,
  'NGR': 2, 'OAS': 2, 'SGT': 2, 'SRD': 2, 'AUD': 2, 'BAB': 1, 'BKS': 2, 'BOT': 2, 'BSR': 2, 'CLT': 1,
  'CML': 2, 'CRC': 2, 'CRV': 2, 'CVM': 1, 'DJG': 2, 'DTS': 1, 'FRB': 1, 'FRI': 1, 'FST': 1, 'GMQ': 1,
  'GOV': 1, 'GRT': 1, 'HIP': 1, 'KBR': 1, 'KSR': 1, 'MLK': 1, 'MLN': 1, 'MNS': 1, 'MNT': 1, 'MRK': 1,
  'MSF': 1, 'MSK': 1, 'MSM': 1, 'MSQ': 1, 'PNT': 1, 'QDI': 1, 'SAH': 1, 'SHE': 1, 'SLT': 1, 'SNK': 1,
  'SNS': 1, 'TGS': 1, 'TGZ': 1, 'TKS': 1, 'WEL': 1, 'WHT': 1, 'WLL': 1, 'ZIZ': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
