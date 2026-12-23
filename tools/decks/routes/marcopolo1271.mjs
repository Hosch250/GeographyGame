// Marco Polo (1271) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A journey
// under the Mongol Empire.
// Marco, his father and his uncle left Venice in 1271 and reached Kublai Khan's summer capital about 1275. Each leg is
// a city his book describes: Venice, Hormuz, Kashgar and Khanbaliq.
// Source: Marco Polo and Rustichello, The Description of the World (about 1300). Some of it is second-hand, and how
// much is still argued over.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'MarcoPoloDeck',
  title: 'Marco Polo',
  kind: 'journey',
  countries: ['ITA', 'IRN', 'CHN'],
  tileSet: 'MarcoPolo',
  era: 'then',
  year: 1271,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.85); a game averages 43 rounds and 30.7 tiles put back (1,000 games, seed 11, 4 players)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Venice', days: 2, full: [], places: [
      p('SMK', 'St Mark\'s'), p('RLT', 'The Rialto'), p('ARS', 'The Arsenal'),
      p('POL', 'The Polo house'), p('LTR', 'The pope\'s letters'), p('OIL', 'Oil from the Holy Sepulchre'),
      p('DOG', 'The Doge\'s palace'), p('GLS', 'Glassmakers'), g('LDO', 'The Lido'), g('ACR', 'The galley to Acre'),
    ],
  },
  {
    name: 'Hormuz', days: 2, full: [], places: [
      p('PRT', 'The port of Hormuz'), p('HRS', 'Horses for India'), p('SPC', 'Spices and pearls'),
      p('SHP', 'Stitched ships with no nails'), p('DTS', 'Date wine'), p('HEA', 'The burning wind'),
      p('KRM', 'Kerman turquoise'), p('MRK', 'The market'), g('TBZ', 'The road from Tabriz'), g('BLK', 'The road to Balkh'),
    ],
  },
  {
    name: 'Kashgar', days: 2, full: [], places: [
      p('BZR', 'The bazaar'), p('CTN', 'Cotton fields'), p('NST', 'Nestorian Christians'),
      p('YRK', 'Yarkand'), p('KHT', 'Khotan jade'), p('OVS', 'Marco Polo sheep'),
      p('GRD', 'Gardens and vineyards'), p('LOP', 'Lop Nur'), g('PMR', 'The Pamir road'), g('DNH', 'The road to Dunhuang'),
    ],
  },
  {
    name: 'Khanbaliq', days: 2, full: [], places: [
      p('PLC', 'The khan\'s palace'), p('XND', 'Shangdu, the summer capital'), p('PPR', 'Paper money'),
      p('YAM', 'The relay stations'), p('FST', 'The White Feast', 'pm'), p('COL', 'Black stones that burn'),
      p('LGC', 'Lugou bridge'), p('HNT', 'The khan\'s hunt'), g('NGT', 'The north gate'), g('WGT', 'The west gate'),
    ],
  },
];

export const travel = [
  ['$ARM', 'Through Lesser Armenia', 'ACR', 'TBZ', 2],
  ['$PRS', 'Across Persia', 'LDO', 'TBZ', 2],
  ['$BDK', 'Through Badakhshan', 'BLK', 'PMR', 2],
  ['$PMR', 'Over the Pamirs, the roof of the world', 'TBZ', 'PMR', 2],
  ['$TKL', 'Across the Taklamakan', 'DNH', 'WGT', 2],
  ['$HXI', 'Through Tangut', 'PMR', 'NGT', 2],
];

export const weather = [
  ['~SAN', 'Desert voices of the Lop', 9],
  ['~HEA', 'The burning wind of Hormuz', 4],
];

export const icons = {
  SMK: '⛪', RLT: '🌉', ARS: '⚓', POL: '🏠', LTR: '📜', OIL: '🪔', DOG: '🏛️', GLS: '🫙', LDO: '🏖️', ACR: '⛵',
  PRT: '⚓', HRS: '🐎', SPC: '🌶️', SHP: '⛵', DTS: '🌴', HEA: '🔥', KRM: '💎', MRK: '🧺', TBZ: '🛣️', BLK: '🛣️',
  BZR: '🧺', CTN: '🌱', NST: '✝️', YRK: '🏘️', KHT: '💚', OVS: '🐏', GRD: '🍇', LOP: '🏜️', PMR: '🏔️', DNH: '🛣️',
  PLC: '🏯', XND: '🏯', PPR: '💵', YAM: '🐎', FST: '🐘', COL: '🪨', LGC: '🌉', HNT: '🦅', NGT: '🚪', WGT: '🚪',
  $ARM: '🛣️', $PRS: '🐫', $BDK: '💎', $PMR: '🏔️', $TKL: '🏜️', $HXI: '🛣️', '~SAN': '🌪️', '~HEA': '🔥',
};

// For the Guidebook. Marco Polo left Venice in 1271 with his father and uncle and came home in 1295. His book, written
// in a Genoese prison with Rustichello of Pisa, survives in many differing versions.
export const history = {
  SMK: { now: 'Venice, Italy', src: 'Polo, The Description of the World', text: 'The basilica of Venice\'s patron saint.' },
  RLT: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The market at the heart of Venice, crossed then by a wooden bridge.' },
  ARS: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The state shipyard, building galleys.' },
  POL: { now: 'Venice, Italy', src: 'Polo, The Description of the World', text: 'The Polo family\'s house, near San Giovanni Crisostomo.' },
  LTR: { now: 'Venice, Italy', src: 'Polo, The Description of the World', text: 'The new pope, Gregory X, gave the Polos letters for Kublai and two friars, who soon turned back.' },
  OIL: { now: 'Jerusalem', src: 'Polo, The Description of the World', text: 'Kublai had asked for oil from the lamp at Christ\'s tomb, which the Polos fetched from Jerusalem.' },
  DOG: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The doge\'s palace. The Gothic palace seen today was begun in 1340.' },
  GLS: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'Glassmakers worked in the city until moved to Murano in 1291.' },
  LDO: { now: 'Lido, Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The passage to the open sea.' },
  ACR: { now: 'Akko, Israel', src: 'Polo, The Description of the World', text: 'The Polos sailed to Acre, the last crusader port.' },
  PRT: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'A port where merchants came from India with spices, pearls, silk and ivory.' },
  HRS: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'Horses were shipped from Persia to India, where they did not breed well.' },
  SPC: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'Spices and pearls from India.' },
  SHP: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'Ships sewn with coconut fibre, no iron nails, which Polo thought dangerous. The Polos turned back and went overland.' },
  DTS: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'Wine made from dates and spices.' },
  HEA: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'In summer people lived in gardens by the water to escape the heat.' },
  KRM: { now: 'Kerman, Iran', src: 'Polo, The Description of the World', text: 'Turquoise was mined in the mountains.' },
  MRK: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'The market.' },
  TBZ: { now: 'Tabriz, Iran', src: 'Polo, The Description of the World', text: 'A great trading city.' },
  BLK: { now: 'Balkh, Afghanistan', src: 'Polo, The Description of the World', text: 'A great city, ruined by the Mongols.' },
  BZR: { now: 'Kashgar, China', src: 'Polo, The Description of the World', text: 'Merchants travelled the world from here, Polo says.' },
  CTN: { now: 'Kashgar, China', src: 'Polo, The Description of the World', text: 'Cotton, flax and hemp.' },
  NST: { now: 'Kashgar, China', src: 'Polo, The Description of the World', text: 'Nestorian Christians had their own churches.' },
  YRK: { now: 'Yarkant, China', src: 'Polo, The Description of the World', text: 'Many people had swollen legs and goitre, Polo says, from the water.' },
  KHT: { now: 'Hotan, China', src: 'Polo, The Description of the World', text: 'Jade found in the rivers.' },
  OVS: { now: 'Pamirs, Tajikistan', src: 'Polo, The Description of the World', text: 'Wild sheep with horns six palms long, now named after Polo.' },
  GRD: { now: 'Kashgar, China', src: 'Polo, The Description of the World', text: 'Gardens, orchards and vineyards.' },
  LOP: { now: 'Lop Nur, China', src: 'Polo, The Description of the World', text: 'A desert that took a month to cross.' },
  PMR: { now: 'Pamirs, Tajikistan', src: 'Polo, The Description of the World', text: 'The road over the high plateau.' },
  DNH: { now: 'Dunhuang, China', src: 'Polo, The Description of the World', text: 'The town at the end of the desert crossing.' },
  PLC: { now: 'Beijing, China', src: 'Polo, The Description of the World', text: 'The khan\'s palace in his new capital, Dadu.', debated: 'Some historians doubt Polo reached China; most accept that he did.' },
  XND: { now: 'Shangdu ruins, Inner Mongolia, China', src: 'Polo, The Description of the World', text: 'The summer capital, with a cane palace that could be taken down.' },
  PPR: { now: 'Beijing, China', src: 'Polo, The Description of the World', text: 'Paper money made from mulberry bark, which Polo marvelled at.' },
  YAM: { now: 'China', src: 'Polo, The Description of the World', text: 'Post stations with horses every 25 miles carried the khan\'s messengers.' },
  FST: { now: 'Beijing, China', src: 'Polo, The Description of the World', text: 'At the New Year feast everyone wore white, and the khan received gifts of white horses.' },
  COL: { now: 'China', src: 'Polo, The Description of the World', text: 'Black stones dug from the mountains burned like logs: coal.' },
  LGC: { now: 'Beijing, China', src: 'Polo, The Description of the World', text: 'A stone bridge with lions on its posts, now called the Marco Polo Bridge.' },
  HNT: { now: 'Hebei, China', src: 'Polo, The Description of the World', text: 'The khan hunted with leopards, lynxes and eagles.' },
  NGT: { now: 'Beijing, China', src: 'Polo, The Description of the World', text: 'A city gate.' },
  WGT: { now: 'Beijing, China', src: 'Polo, The Description of the World', text: 'A city gate.' },
  $ARM: { src: 'Polo, The Description of the World', text: 'Through Lesser Armenia, from the port of Ayas.' },
  $PRS: { src: 'Polo, The Description of the World', text: 'Across Persia.' },
  $BDK: { src: 'Polo, The Description of the World', text: 'Through Badakhshan, land of rubies, where Marco recovered from an illness for a year.' },
  $PMR: { src: 'Polo, The Description of the World', text: 'So high, Polo says, no birds fly and fire burns weakly.' },
  $TKL: { src: 'Polo, The Description of the World', text: 'Across the desert.' },
  $HXI: { src: 'Polo, The Description of the World', text: 'Through the land of the Tangut.' },
  '~SAN': { src: 'Polo, The Description of the World', text: 'Spirits in the desert called travellers by name and led them astray. It locks day 9 until the next turn of whoever drew it.' },
  '~HEA': { src: 'Polo, The Description of the World', text: 'A scorching wind at Hormuz, when people sat in water to their necks. It locks day 4 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'PMR': 2, 'TBZ': 2, 'ACR': 2, 'BLK': 2, 'DNH': 2, 'LDO': 2, 'NGT': 2, 'WGT': 2, 'ARS': 2, 'BZR': 2,
  'COL': 2, 'CTN': 2, 'DOG': 2, 'DTS': 2, 'FST': 2, 'GLS': 2, 'GRD': 2, 'HEA': 2, 'HNT': 2, 'HRS': 2,
  'KHT': 2, 'KRM': 2, 'LGC': 2, 'LOP': 2, 'LTR': 2, 'MRK': 2, 'NST': 2, 'OIL': 2, 'OVS': 2, 'PLC': 2,
  'POL': 2, 'PPR': 2, 'PRT': 2, 'RLT': 2, 'SHP': 2, 'SMK': 2, 'SPC': 2, 'XND': 2, 'YAM': 2, 'YRK': 2,
  '$ARM': 2, '$BDK': 1, '$HXI': 1, '$PMR': 1, '$PRS': 1, '$TKL': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
