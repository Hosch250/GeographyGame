// Zheng He's fourth voyage (1413) journey deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A journey under Ming China.
// The admiral's treasure fleet left Nanjing in 1413 and went further than before, to Hormuz; a squadron went on to
// East Africa and brought a giraffe back to the Yongle emperor. Each leg is a port the fleet stayed in.
// Sources: Ma Huan, Yingya Shenglan (Ma Huan sailed on this voyage); the Liujiagang and Changle inscriptions.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'ZhengHeDeck',
  title: 'Zheng He\'s fourth voyage',
  kind: 'journey',
  countries: ['CHN', 'MYS', 'IND', 'IRN'],
  tileSet: 'ZhengHe',
  era: 'then',
  year: 1413,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.69); a game averages 32 rounds and 18.4 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Nanjing', days: 2, full: [], places: [
      p('LJG', 'The Longjiang shipyard'), p('BAO', 'A treasure ship on the slip'), p('PRC', 'The porcelain tower site'),
      p('IMP', 'The imperial palace'), p('SLK', 'Loading silk and porcelain'), p('TNF', 'The Tianfei temple'),
      p('DRT', 'The Drum Tower'), p('MAH', 'Hiring Arabic interpreters'), g('LJA', 'Liujiagang'), g('CHL', 'Changle'),
      p('WAL', 'The city wall'), p('QHR', 'The Qinhuai river'), p('MAP', 'The navigation charts'),
    ],
  },
  {
    name: 'Malacca', days: 2, full: [], places: [
      p('SLT', 'The sultan\'s court'), p('STK', 'The fleet\'s stockade'), p('WHS', 'The warehouses'),
      p('TIN', 'Tin ingots'), p('MRK', 'The great market'), p('BKC', 'Bukit Cina'),
      p('JNG', 'The jungle edge'), p('RVR', 'The Malacca river'), g('STR', 'The strait'), g('ANC', 'The anchorage'),
      p('MSQ', 'Malacca\'s mosque'), p('STL', 'Houses on stilts'), p('SMD', 'Samudera'),
    ],
  },
  {
    name: 'Calicut', days: 2, full: [], places: [
      p('ZMR', 'The Zamorin\'s palace'), p('PEP', 'The pepper market'), p('TBL', 'The stone tablet'),
      p('BRK', 'Haggling with the brokers'), p('CHT', 'The Chettiar quarter'), p('TMP', 'The temple'),
      p('CCN', 'Coconut groves'), p('GEM', 'Gems from Ceylon'), g('HRB', 'The roadstead'), g('BEA', 'The beach landing'),
      p('MSK', 'The merchant\'s mosque'), p('KPD', 'Kappad beach'), p('BEY', 'Beypore shipyards'),
    ],
  },
  {
    name: 'Hormuz', days: 2, full: [], places: [
      p('KNG', 'The king\'s palace'), p('PRL', 'Pearls from the gulf'), p('HRS', 'Arabian horses'),
      p('LON', 'Buying lions for the emperor'), p('BZR', 'The bazaar'), p('SMT', 'The salt mountain'),
      p('RDH', 'The red earth hills'), p('MNB', 'The gardens of Minab'), g('PRT', 'The port'), g('JRN', 'Jarun island'),
      p('GOA', 'The climbing goat'), p('CST', 'The cisterns'), p('CRP', 'Carpets and fine cloth'),
    ],
  },
];

export const travel = [
  ['$CMP', 'By Champa', 'LJA', 'STR', 2],
  ['$JAV', 'By Java and Palembang', 'CHL', 'ANC', 2],
  ['$CEY', 'By Ceylon', 'STR', 'HRB', 2],
  ['$SUM', 'By Samudera and the Nicobars', 'ANC', 'BEA', 2],
  ['$ARB', 'Across the Arabian Sea', 'HRB', 'PRT', 2],
  ['$MLD', 'By the Maldives', 'BEA', 'JRN', 2],
];

export const weather = [
  ['~TYP', 'Typhoon', 3],
  ['~MNS', 'Waiting for the monsoon', 6],
];

export const icons = {
  LJG: '🔨', BAO: '🚢', PRC: '🗼', IMP: '🏯', SLK: '🧵', TNF: '⛩️', DRT: '🥁', MAH: '📜', LJA: '⚓', CHL: '⚓',
  SLT: '👑', STK: '🏰', WHS: '📦', TIN: '🪙', MRK: '🧺', BKC: '⛰️', JNG: '🌴', RVR: '🌊', STR: '🌊', ANC: '⚓',
  ZMR: '👑', PEP: '🌶️', TBL: '🪨', BRK: '🖐️', CHT: '🧺', TMP: '🛕', CCN: '🥥', GEM: '💎', HRB: '⚓', BEA: '🏖️',
  KNG: '👑', PRL: '🦪', HRS: '🐎', LON: '🦁', BZR: '🧺', SMT: '🧂', RDH: '⛰️', MNB: '🌴', PRT: '⚓', JRN: '🏝️',
  $CMP: '⛵', $JAV: '⛵', $CEY: '⛵', $SUM: '⛵', $ARB: '⛵', $MLD: '⛵', '~TYP': '🌀', '~MNS': '🌬️',
  WAL: '🧱', QHR: '🛶', MAP: '🗺️', MSQ: '🕌', STL: '🏠', SMD: '🌶️', MSK: '🕌', KPD: '🏖️', BEY: '🛶', GOA: '🐐',
  CST: '💧', CRP: '🧶',
};

// For the Guidebook. Admiral Zheng He's fourth voyage (1413–1415) was the first to sail beyond India to Hormuz. Ma Huan,
// a Muslim interpreter on board, wrote The Overall Survey of the Ocean's Shores.
export const history = {
  LJG: { now: 'Nanjing, China', src: 'Levathes, When China Ruled the Seas', text: 'The shipyards on the Yangtze where the fleet was built.' },
  BAO: { now: 'Nanjing, China', src: 'Levathes, When China Ruled the Seas', text: 'The largest ships of the fleet, the "treasure ships".', debated: 'Their size is argued: the old figure of 130 metres long seems too large to many historians.' },
  PRC: { now: 'Nanjing, China', src: 'Levathes, When China Ruled the Seas', text: 'The emperor began a nine-storey porcelain-clad pagoda in 1412.' },
  IMP: { now: 'Nanjing, China', src: 'Ming Shi', text: 'The Ming palace inside the city wall, where the fleet\'s orders were issued.' },
  SLK: { now: 'Nanjing, China', src: 'Ma Huan, Overall Survey', text: 'Silk and porcelain went as gifts and trade.' },
  TNF: { now: 'Nanjing, China', src: 'Changle inscription, 1431', text: 'A temple to the sea goddess Tianfei, protector of sailors.' },
  DRT: { now: 'Nanjing, China', src: 'Ming Shi', text: 'The great drum tower at the centre of the city, built in 1382.' },
  MAH: { now: 'Nanjing, China', src: 'Ma Huan, Overall Survey', text: 'Ma Huan, a Muslim who knew Arabic, joined this voyage and wrote it up.' },
  LJA: { now: 'Taicang, China', src: 'Liujiagang inscription, 1431', text: 'The fleet gathered at the Yangtze mouth.' },
  CHL: { now: 'Changle, Fujian, China', src: 'Changle inscription, 1431', text: 'The fleet waited here for the northeast monsoon.' },
  SLT: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'Malacca\'s ruler had been recognised as a king by China and paid visits to the emperor.' },
  STK: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'The fleet built a walled depot with gates and watchtowers to store goods between voyages.' },
  WHS: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'Warehouses for the fleet\'s goods.' },
  TIN: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'Tin cast into blocks was used as money.' },
  MRK: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'A market for spices from the islands and cloth from India.' },
  BKC: { now: 'Melaka, Malaysia', src: 'Ma Huan, Yingya Shenglan', text: 'The hill behind the town where the Chinese camped.' },
  JNG: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'Tigers sometimes came into the town, Ma Huan says.' },
  RVR: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'The river through the town, with a bridge.' },
  STR: { now: 'Strait of Malacca', src: 'Ma Huan, Overall Survey', text: 'The strait between Sumatra and the Malay peninsula.' },
  ANC: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'The fleet\'s anchorage.' },
  ZMR: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'The palace of the ruler of Calicut, a great port.' },
  PEP: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Pepper from the hills was the great trade.' },
  TBL: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Zheng He set up a stone tablet here in 1407 to mark the visit.' },
  BRK: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Brokers settled prices counting on their fingers and toes, with no mistakes.' },
  CHT: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'The quarter of the merchant communities who handled the trade.' },
  TMP: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Temples, and mosques for the Muslim merchants.' },
  CCN: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Ma Huan lists ten uses of the coconut palm.' },
  GEM: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Precious stones from Ceylon.' },
  HRB: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Ships anchored off the open beach.' },
  BEA: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Goods came ashore by boat.' },
  KNG: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'The palace of the king of Hormuz, rich from trade.' },
  PRL: { now: 'Persian Gulf', src: 'Ma Huan, Overall Survey', text: 'Pearls from the gulf.' },
  HRS: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'Fine horses.' },
  LON: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'Lions, leopards and ostriches went back as tribute.' },
  BZR: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'Merchants from everywhere came to its bazaars, Ma Huan says.' },
  SMT: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'A mountain of salt, red and white, carved into dishes.' },
  RDH: { now: 'Hormuz Island, Iran', src: 'Ma Huan, Yingya Shenglan', text: 'Hills of red and ochre earth on the island, used for paint.' },
  MNB: { now: 'Minab, Iran', src: 'Ma Huan, Yingya Shenglan', text: 'The mainland gardens that sent fruit and water across to the island.' },
  PRT: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'The port on the island.' },
  JRN: { now: 'Hormuz island, Iran', src: 'Ma Huan, Overall Survey', text: 'The barren island where Hormuz had moved, safe from raids.' },
  $CMP: { src: 'Ma Huan, Overall Survey', text: 'The first stop, Champa, in today\'s Vietnam.' },
  $JAV: { src: 'Ma Huan, Overall Survey', text: 'By Java and Palembang, home to Chinese settlers.' },
  $CEY: { src: 'Ma Huan, Overall Survey', text: 'By Ceylon, where the fleet had fought the local king in 1411.' },
  $SUM: { src: 'Ma Huan, Overall Survey', text: 'At Samudera on this voyage the fleet captured a rebel, Sekandar, and took him to China.' },
  $ARB: { src: 'Ma Huan, Overall Survey', text: 'Across the Arabian Sea.' },
  $MLD: { src: 'Ma Huan, Overall Survey', text: 'By the Maldives, source of cowrie shells.' },
  '~TYP': { src: 'Levathes, When China Ruled the Seas', text: 'Storms off the China coast. It locks day 3 until the next turn of whoever drew it.' },
  '~MNS': { src: 'Ma Huan, Overall Survey', text: 'The fleet sailed and returned on the monsoon winds. It locks day 6 until the next turn of whoever drew it.' },
  WAL: { now: 'Nanjing, China', src: 'Ming Shi', text: 'Nanjing\'s brick wall, over 30 km round, finished in 1393.' },
  QHR: { now: 'Nanjing, China', src: 'Ming Shi', text: 'The canal of the southern city, lined with teahouses and the examination halls.' },
  MAP: { now: 'Nanjing, China', src: 'Mao Kun map, in Wubei Zhi (1621)', text: 'Strip charts gave compass bearings and star sightings from China to Africa.' },
  MSQ: { now: 'Melaka, Malaysia', src: 'Ma Huan, Yingya Shenglan', text: 'Malacca\'s king and people had become Muslims, and prayed in a timber mosque.' },
  STL: { now: 'Melaka, Malaysia', src: 'Ma Huan, Yingya Shenglan', text: 'Houses were raised on posts, with floors of split palm strips, and people sat cross-legged on them.' },
  SMD: { now: 'Aceh, Indonesia', src: 'Ma Huan, Yingya Shenglan', text: 'The pepper port across the strait, where the fleet called.' },
  MSK: { now: 'Kozhikode, India', src: 'Ma Huan, Yingya Shenglan', text: 'Calicut\'s tall timber mosques, built by Muslim ship owners.' },
  KPD: { now: 'Kappad, India', src: 'Ma Huan, Yingya Shenglan', text: 'The beach north of Calicut where ships anchored off the coast.' },
  BEY: { now: 'Beypore, India', src: 'Ma Huan, Yingya Shenglan', text: 'Shipwrights at the river mouth south of Calicut built teak trading ships.' },
  GOA: { now: 'Hormuz, Iran', src: 'Ma Huan, Yingya Shenglan', text: 'Ma Huan watched a trained goat climb a tall pole and balance on its tip.' },
  CST: { now: 'Hormuz, Iran', src: 'Ma Huan, Yingya Shenglan', text: 'The island had no rivers or rain, and its people kept water in cisterns.' },
  CRP: { now: 'Hormuz, Iran', src: 'Ma Huan, Yingya Shenglan', text: 'Merchants from everywhere brought carpets, brocades and gems to the island\'s markets.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$ARB': 1, '$CEY': 1, '$CMP': 1, '$JAV': 1, '$MLD': 1, '$SUM': 1, 'ANC': 2, 'BEA': 2, 'HRB': 2, 'STR': 2,
  'CHL': 2, 'JRN': 2, 'LJA': 2, 'PRT': 2, 'BAO': 2, 'BEY': 1, 'BKC': 1, 'BRK': 2, 'BZR': 2, 'CCN': 2,
  'CHT': 2, 'CRP': 2, 'CST': 2, 'DRT': 2, 'GEM': 1, 'GOA': 1, 'HRS': 1, 'IMP': 2, 'JNG': 1, 'KNG': 1,
  'KPD': 2, 'LJG': 1, 'LON': 1, 'MAH': 1, 'MAP': 1, 'MNB': 1, 'MRK': 1, 'MSK': 2, 'MSQ': 1, 'PEP': 1,
  'PRC': 1, 'PRL': 1, 'QHR': 1, 'RDH': 1, 'RVR': 1, 'SLK': 1, 'SLT': 1, 'SMD': 1, 'SMT': 1, 'STK': 1,
  'STL': 1, 'TBL': 1, 'TIN': 1, 'TMP': 1, 'TNF': 1, 'WAL': 1, 'WHS': 1, 'ZMR': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
