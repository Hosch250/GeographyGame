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
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.84); a game averages 37 rounds and 26.9 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Venice', days: 2, full: [], places: [
      p('SMK', 'St Mark\'s'), p('RLT', 'The Rialto'), p('ARS', 'The Arsenal'),
      p('POL', 'The Polo house'), p('MER', 'The Merceria'), p('PZT', 'The Piazzetta columns'),
      p('DOG', 'The Doge\'s palace'), p('GLS', 'Glassmakers'), g('LDO', 'The Lido'), g('ACR', 'The galley to Acre'),
      p('PDO', 'The Pala d\'Oro'), p('QUA', 'The four bronze horses'), p('FDT', 'The Fondaco dei Tedeschi'),
    ],
  },
  {
    name: 'Hormuz', days: 2, full: [], places: [
      p('PRT', 'The port of Hormuz'), p('HRS', 'Horses for India'), p('SPC', 'Spices and pearls'),
      p('SHP', 'Stitched ships with no nails'), p('DTS', 'Date wine'), p('PLN', 'The plain of Hormuz'),
      p('KRM', 'Kerman turquoise'), p('MRK', 'The market'), g('TBZ', 'The road from Tabriz'), g('BLK', 'The road to Balkh'),
      p('EMB', 'Kerman embroidery'), p('CBN', 'Cobinan\'s tutty kilns'), p('ARB', 'The Dry Tree'),
    ],
  },
  {
    name: 'Kashgar', days: 2, full: [], places: [
      p('BZR', 'The bazaar'), p('CTN', 'Cotton fields'), p('NST', 'The Nestorian church'),
      p('YRK', 'Yarkand'), p('KHT', 'Khotan jade'), p('OVS', 'Marco Polo sheep'),
      p('GRD', 'Gardens and vineyards'), p('LOP', 'Lop Nur'), g('PMR', 'The Pamir road'), g('DNH', 'The road to Dunhuang'),
      p('BAL', 'Balas rubies'), p('ROF', 'The Roof of the World'), p('PEM', 'The jasper river of Pem'),
    ],
  },
  {
    name: 'Khanbaliq', days: 2, full: [], places: [
      p('PLC', 'The khan\'s palace'), p('XND', 'Shangdu, the summer capital'), p('PPR', 'Changing silver for paper money'),
      p('YAM', 'The relay stations'), p('FST', 'The White Feast', 'pm'), p('COL', 'Baths heated with black stones'),
      p('LGC', 'Lugou bridge'), p('HNT', 'The khan\'s hunt'), g('NGT', 'The north gate'), g('WGT', 'The west gate'),
      p('GRN', 'The Green Mount'), p('DRM', 'The drum tower'), p('CRF', 'The bell tower'),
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
  SMK: '⛪', RLT: '🌉', ARS: '⚓', POL: '🏠', MER: '🛍️', PZT: '🏛️', DOG: '🏛️', GLS: '🫙', LDO: '🏖️', ACR: '⛵',
  PRT: '⚓', HRS: '🐎', SPC: '🌶️', SHP: '⛵', DTS: '🌴', PLN: '🌴', KRM: '💎', MRK: '🧺', TBZ: '🛣️', BLK: '🛣️',
  BZR: '🧺', CTN: '🌱', NST: '✝️', YRK: '🏘️', KHT: '💚', OVS: '🐏', GRD: '🍇', LOP: '🏜️', PMR: '🏔️', DNH: '🛣️',
  PLC: '🏯', XND: '🏯', PPR: '💵', YAM: '🐎', FST: '🐘', COL: '🪨', LGC: '🌉', HNT: '🦅', NGT: '🚪', WGT: '🚪',
  $ARM: '🛣️', $PRS: '🐫', $BDK: '💎', $PMR: '🏔️', $TKL: '🏜️', $HXI: '🛣️', '~SAN': '🌪️', '~HEA': '🔥',
  PDO: '✨', QUA: '🐎', FDT: '🏬', EMB: '🧵', CBN: '🔥', ARB: '🌳', BAL: '💎', ROF: '🏔️', PEM: '💎', GRN: '🌲',
  DRM: '🥁', CRF: '🔔',
};

// For the Guidebook. Marco Polo left Venice in 1271 with his father and uncle and came home in 1295. His book, written
// in a Genoese prison with Rustichello of Pisa, survives in many differing versions.
export const history = {
  SMK: { now: 'Venice, Italy', src: 'Polo, The Description of the World', text: 'The basilica of Venice\'s patron saint.' },
  RLT: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The market at the heart of Venice, crossed then by a wooden bridge.' },
  ARS: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The state shipyard, building galleys.' },
  POL: { now: 'Venice, Italy', src: 'Polo, The Description of the World', text: 'The Polo family\'s house, near San Giovanni Crisostomo.' },
  MER: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The shopping street from the Rialto to St Mark\'s.' },
  PZT: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'Two granite columns by the water, topped by St Mark\'s lion and St Theodore.' },
  DOG: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The doge\'s palace. The Gothic palace seen today was begun in 1340.' },
  GLS: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'Glassmakers worked in the city until moved to Murano in 1291.' },
  LDO: { now: 'Lido, Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The passage to the open sea.' },
  ACR: { now: 'Akko, Israel', src: 'Polo, The Description of the World', text: 'The Polos sailed to Acre, the last crusader port.' },
  PRT: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'A port where merchants came from India with spices, pearls, silk and ivory.' },
  HRS: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'Horses were shipped from Persia to India, where they did not breed well.' },
  SPC: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'Spices and pearls from India.' },
  SHP: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'Ships sewn with coconut fibre, no iron nails, which Polo thought dangerous. The Polos turned back and went overland.' },
  DTS: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'Wine made from dates and spices.' },
  PLN: { now: 'Minab, Iran', src: 'Marco Polo, Description of the World', text: 'A green plain of palms and streams on the mainland behind the port.' },
  KRM: { now: 'Kerman, Iran', src: 'Polo, The Description of the World', text: 'Turquoise was mined in the mountains.' },
  MRK: { now: 'Hormuz, Iran', src: 'Polo, The Description of the World', text: 'The market.' },
  TBZ: { now: 'Tabriz, Iran', src: 'Polo, The Description of the World', text: 'A great trading city.' },
  BLK: { now: 'Balkh, Afghanistan', src: 'Polo, The Description of the World', text: 'A great city, ruined by the Mongols.' },
  BZR: { now: 'Kashgar, China', src: 'Polo, The Description of the World', text: 'Merchants travelled the world from here, Polo says.' },
  CTN: { now: 'Kashgar, China', src: 'Polo, The Description of the World', text: 'Cotton, flax and hemp.' },
  NST: { now: 'Kashgar, China', src: 'Polo, The Description of the World', text: 'Kashgar\'s Nestorian Christians had their own churches.' },
  YRK: { now: 'Yarkant, China', src: 'Polo, The Description of the World', text: 'Many people had swollen legs and goitre, Polo says, from the water.' },
  KHT: { now: 'Hotan, China', src: 'Polo, The Description of the World', text: 'Jade found in the rivers.' },
  OVS: { now: 'Pamirs, Tajikistan', src: 'Polo, The Description of the World', text: 'Wild sheep with horns six palms long, now named after Polo.' },
  GRD: { now: 'Kashgar, China', src: 'Polo, The Description of the World', text: 'Gardens, orchards and vineyards.' },
  LOP: { now: 'Lop Nur, China', src: 'Polo, The Description of the World', text: 'A desert that took a month to cross.' },
  PMR: { now: 'Pamirs, Tajikistan', src: 'Polo, The Description of the World', text: 'The road over the high plateau.' },
  DNH: { now: 'Dunhuang, China', src: 'Polo, The Description of the World', text: 'The town at the end of the desert crossing.' },
  PLC: { now: 'Beijing, China', src: 'Polo, The Description of the World', text: 'The khan\'s palace in his new capital, Dadu.', debated: 'Some historians doubt Polo reached China; most accept that he did.' },
  XND: { now: 'Shangdu ruins, Inner Mongolia, China', src: 'Polo, The Description of the World', text: 'The summer capital, with a cane palace that could be taken down.' },
  PPR: { now: 'Beijing, China', src: 'Polo, The Description of the World', text: 'Merchants had to take the khan\'s paper money, made from mulberry bark.' },
  YAM: { now: 'China', src: 'Polo, The Description of the World', text: 'Post stations with horses every 25 miles carried the khan\'s messengers.' },
  FST: { now: 'Beijing, China', src: 'Polo, The Description of the World', text: 'At the New Year feast everyone wore white, and the khan received gifts of white horses.' },
  COL: { now: 'China', src: 'Polo, The Description of the World', text: 'Black stones dug from the mountains burned like logs, so everyone could bathe three times a week: coal.' },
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
  PDO: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'St Mark\'s golden altarpiece of enamels and gems, enriched with loot from Constantinople.' },
  QUA: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'Gilded bronze horses looted from Constantinople\'s hippodrome in 1204, set above St Mark\'s door.' },
  FDT: { now: 'Venice, Italy', src: 'Lane, Venice: A Maritime Republic', text: 'The German merchants\' warehouse by the Rialto, where they had to lodge and trade under Venetian eyes.' },
  EMB: { now: 'Kerman, Iran', src: 'Marco Polo, Description of the World', text: 'Kerman\'s women embroidered silks with birds and beasts, Polo says.' },
  CBN: { now: 'Kuhbanan, Iran', src: 'Marco Polo, Description of the World', text: 'A town making tutty, an eye salve, and mirrors of fine steel.' },
  ARB: { now: 'Khorasan, Iran', src: 'Marco Polo, Description of the World', text: 'A great lone tree on a plain, where Polo says Alexander fought Darius.' },
  BAL: { now: 'Badakhshan, Afghanistan', src: 'Marco Polo, Description of the World', text: 'The mountain mines of Badakhshan gave the rubies Polo calls balas, mined only for the king.' },
  ROF: { now: 'Pamir, Tajikistan', src: 'Marco Polo, Description of the World', text: 'A high plain with a great lake, where Polo noticed that fire burned weakly.' },
  PEM: { now: 'Keriya, China', src: 'Marco Polo, Description of the World', text: 'A town whose river gave jasper and chalcedony for the markets of Cathay.' },
  GRN: { now: 'Beijing, China', src: 'Marco Polo, Description of the World', text: 'A hill by the palace planted with evergreens, which Polo says were brought whole by elephants.' },
  DRM: { now: 'Beijing, China', src: 'Yuan History', text: 'The drum tower at the city\'s centre, built in 1272, sounded the hours.' },
  CRF: { now: 'Beijing, China', src: 'Marco Polo, Description of the World', text: 'A tower whose bell rang the curfew; after the third stroke no one could be out.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$ARM': 2, '$BDK': 2, '$HXI': 2, '$PMR': 2, '$PRS': 1, '$TKL': 1, 'PMR': 2, 'TBZ': 2, 'ACR': 2, 'BLK': 2,
  'DNH': 2, 'LDO': 2, 'NGT': 2, 'WGT': 2, 'ARB': 2, 'ARS': 2, 'BAL': 2, 'BZR': 2, 'CBN': 1, 'COL': 2,
  'CRF': 2, 'CTN': 2, 'DOG': 2, 'DRM': 2, 'DTS': 1, 'EMB': 2, 'FDT': 1, 'FST': 1, 'GLS': 1, 'GRD': 1,
  'GRN': 1, 'HNT': 1, 'HRS': 1, 'KHT': 1, 'KRM': 1, 'LGC': 1, 'LOP': 1, 'MER': 1, 'MRK': 1, 'NST': 1,
  'OVS': 1, 'PDO': 1, 'PEM': 1, 'PLC': 1, 'PLN': 1, 'POL': 1, 'PPR': 1, 'PRT': 1, 'PZT': 1, 'QUA': 1,
  'RLT': 1, 'ROF': 1, 'SHP': 1, 'SMK': 1, 'SPC': 1, 'XND': 1, 'YAM': 1, 'YRK': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
