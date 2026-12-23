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
  summary: 'mean + 1 SD of reshuffles before a win is 0.9 (mean 0.35); a game averages 30 rounds and 19.6 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Nanjing', days: 2, full: [], places: [
      p('LJG', 'The Longjiang shipyard'), p('BAO', 'A treasure ship on the slip'), p('PRC', 'The porcelain tower site'),
      p('EMP', 'The emperor\'s orders'), p('SLK', 'Loading silk and porcelain'), p('TNF', 'The Tianfei temple'),
      p('CRW', 'Mustering 27,000 men'), p('MAH', 'Ma Huan, the interpreter'), g('LJA', 'Liujiagang'), g('CHL', 'Changle'),
    ],
  },
  {
    name: 'Malacca', days: 2, full: [], places: [
      p('SLT', 'The sultan\'s court'), p('STK', 'The fleet\'s stockade'), p('WHS', 'The warehouses'),
      p('TIN', 'Tin ingots'), p('MRK', 'The great market'), p('PRP', 'Paramesvara\'s envoys'),
      p('JNG', 'The jungle edge'), p('RVR', 'The Malacca river'), g('STR', 'The strait'), g('ANC', 'The anchorage'),
    ],
  },
  {
    name: 'Calicut', days: 2, full: [], places: [
      p('ZMR', 'The Zamorin'), p('PEP', 'The pepper market'), p('TBL', 'The stone tablet'),
      p('BRK', 'Brokers counting on their fingers'), p('CHT', 'Chettiar merchants'), p('TMP', 'The temple'),
      p('CCN', 'Coconut groves'), p('GEM', 'Gems from Ceylon'), g('HRB', 'The roadstead'), g('BEA', 'The beach landing'),
    ],
  },
  {
    name: 'Hormuz', days: 2, full: [], places: [
      p('KNG', 'The king of Hormuz'), p('PRL', 'Pearls from the gulf'), p('HRS', 'Arabian horses'),
      p('LON', 'Lions for the emperor'), p('BZR', 'The bazaar'), p('SMT', 'The salt mountain'),
      p('GRF', 'Word of the giraffe'), p('ENV', 'Envoys bound for China'), g('PRT', 'The port'), g('JRN', 'Jarun island'),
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
  LJG: '🔨', BAO: '🚢', PRC: '🗼', EMP: '👑', SLK: '🧵', TNF: '⛩️', CRW: '👥', MAH: '📜', LJA: '⚓', CHL: '⚓',
  SLT: '👑', STK: '🏰', WHS: '📦', TIN: '🪙', MRK: '🧺', PRP: '🤝', JNG: '🌴', RVR: '🌊', STR: '🌊', ANC: '⚓',
  ZMR: '👑', PEP: '🌶️', TBL: '🪨', BRK: '🖐️', CHT: '🧺', TMP: '🛕', CCN: '🥥', GEM: '💎', HRB: '⚓', BEA: '🏖️',
  KNG: '👑', PRL: '🦪', HRS: '🐎', LON: '🦁', BZR: '🧺', SMT: '🧂', GRF: '🦒', ENV: '🤝', PRT: '⚓', JRN: '🏝️',
  $CMP: '⛵', $JAV: '⛵', $CEY: '⛵', $SUM: '⛵', $ARB: '⛵', $MLD: '⛵', '~TYP': '🌀', '~MNS': '🌬️',
};

// For the Guidebook. Admiral Zheng He's fourth voyage (1413–1415) was the first to sail beyond India to Hormuz. Ma Huan,
// a Muslim interpreter on board, wrote The Overall Survey of the Ocean's Shores.
export const history = {
  LJG: { now: 'Nanjing, China', src: 'Levathes, When China Ruled the Seas', text: 'The shipyards on the Yangtze where the fleet was built.' },
  BAO: { now: 'Nanjing, China', src: 'Levathes, When China Ruled the Seas', text: 'The largest ships of the fleet, the "treasure ships".', debated: 'Their size is argued: the old figure of 130 metres long seems too large to many historians.' },
  PRC: { now: 'Nanjing, China', src: 'Levathes, When China Ruled the Seas', text: 'The emperor began a nine-storey porcelain-clad pagoda in 1412.' },
  EMP: { now: 'Nanjing, China', src: 'Ming Shilu', text: 'The Yongle emperor sent the fleets to show Ming power and bring envoys to court.' },
  SLK: { now: 'Nanjing, China', src: 'Ma Huan, Overall Survey', text: 'Silk and porcelain went as gifts and trade.' },
  TNF: { now: 'Nanjing, China', src: 'Changle inscription, 1431', text: 'A temple to the sea goddess Tianfei, protector of sailors.' },
  CRW: { now: 'Nanjing, China', src: 'Ming Shi', text: 'The fleets carried about 27,000 men.' },
  MAH: { now: 'Nanjing, China', src: 'Ma Huan, Overall Survey', text: 'Ma Huan, a Muslim who knew Arabic, joined this voyage and wrote it up.' },
  LJA: { now: 'Taicang, China', src: 'Liujiagang inscription, 1431', text: 'The fleet gathered at the Yangtze mouth.' },
  CHL: { now: 'Changle, Fujian, China', src: 'Changle inscription, 1431', text: 'The fleet waited here for the northeast monsoon.' },
  SLT: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'Malacca\'s ruler had been recognised as a king by China and paid visits to the emperor.' },
  STK: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'The fleet built a walled depot with gates and watchtowers to store goods between voyages.' },
  WHS: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'Warehouses for the fleet\'s goods.' },
  TIN: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'Tin cast into blocks was used as money.' },
  MRK: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'A market for spices from the islands and cloth from India.' },
  PRP: { now: 'Malacca, Malaysia', src: 'Ming Shilu', text: 'Malacca\'s founder, Parameswara, had visited the Ming court in 1411.' },
  JNG: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'Tigers sometimes came into the town, Ma Huan says.' },
  RVR: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'The river through the town, with a bridge.' },
  STR: { now: 'Strait of Malacca', src: 'Ma Huan, Overall Survey', text: 'The strait between Sumatra and the Malay peninsula.' },
  ANC: { now: 'Malacca, Malaysia', src: 'Ma Huan, Overall Survey', text: 'The fleet\'s anchorage.' },
  ZMR: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'The ruler of Calicut, a great port.' },
  PEP: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Pepper from the hills was the great trade.' },
  TBL: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Zheng He set up a stone tablet here in 1407 to mark the visit.' },
  BRK: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Brokers settled prices counting on their fingers and toes, with no mistakes.' },
  CHT: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Merchant communities handled the trade.' },
  TMP: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Temples, and mosques for the Muslim merchants.' },
  CCN: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Ma Huan lists ten uses of the coconut palm.' },
  GEM: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Precious stones from Ceylon.' },
  HRB: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Ships anchored off the open beach.' },
  BEA: { now: 'Kozhikode, India', src: 'Ma Huan, Overall Survey', text: 'Goods came ashore by boat.' },
  KNG: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'The king of Hormuz, rich from trade, sent envoys to China.' },
  PRL: { now: 'Persian Gulf', src: 'Ma Huan, Overall Survey', text: 'Pearls from the gulf.' },
  HRS: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'Fine horses.' },
  LON: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'Lions, leopards and ostriches went back as tribute.' },
  BZR: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'Merchants from everywhere came to its bazaars, Ma Huan says.' },
  SMT: { now: 'Hormuz, Iran', src: 'Ma Huan, Overall Survey', text: 'A mountain of salt, red and white, carved into dishes.' },
  GRF: { now: 'Hormuz, Iran', src: 'Levathes, When China Ruled the Seas', text: 'In 1414 a giraffe reached the emperor from Bengal and was hailed as a qilin, an omen of good rule.' },
  ENV: { now: 'Hormuz, Iran', src: 'Ming Shilu', text: 'Envoys from many states sailed back with the fleet.' },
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
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'ANC': 3, 'BEA': 3, 'HRB': 3, 'STR': 3, 'CHL': 3, 'JRN': 3, 'LJA': 2, 'PRT': 2, 'BAO': 2, 'BRK': 2,
  'BZR': 2, 'CCN': 2, 'CHT': 2, 'CRW': 2, 'EMP': 2, 'ENV': 2, 'GEM': 2, 'GRF': 2, 'HRS': 2, 'JNG': 2,
  'KNG': 2, 'LJG': 2, 'LON': 2, 'MAH': 2, 'MRK': 2, 'PEP': 1, 'PRC': 1, 'PRL': 1, 'PRP': 1, 'RVR': 1,
  'SLK': 1, 'SLT': 1, 'SMT': 1, 'STK': 1, 'TBL': 1, 'TIN': 1, 'TMP': 1, 'TNF': 1, 'WHS': 1, 'ZMR': 1,
  '$ARB': 1, '$CEY': 1, '$CMP': 1, '$JAV': 1, '$MLD': 1, '$SUM': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
