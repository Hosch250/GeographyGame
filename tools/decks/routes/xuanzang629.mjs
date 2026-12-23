// Xuanzang's road to India (629) journey deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A journey under Tang China.
// The monk Xuanzang left Chang'an in 629 against an imperial ban, crossed the Gobi and the Tian Shan, and reached
// India to study at Nalanda, coming home in 645 with 657 texts. Each leg is a city he stayed in.
// Sources: Xuanzang, Great Tang Records on the Western Regions; Huili, Life of Xuanzang.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'XuanzangsRoadDeck',
  title: 'Xuanzang\'s road to India',
  kind: 'journey',
  countries: ['CHN', 'KGZ', 'UZB', 'AFG', 'IND'],
  tileSet: 'XuanzangsRoad',
  era: 'then',
  year: 629,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.69); a game averages 34 rounds and 27.7 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Chang\'an', days: 2, full: [], places: [
      p('DXS', 'Daxingshan monastery'), p('WMK', 'The West Market'), p('ZQM', 'The Zhuque gate'),
      p('KMP', 'The Kunming pool'), p('SUT', 'Studying the sutras'), p('DJS', 'The Dajue monastery'),
      p('PGD', 'The Great Wild Goose Pagoda site'), p('EST', 'The East Market'), g('KGG', 'The Kaiyuan gate'), g('LZH', 'The road to Liangzhou'),
      p('QJP', 'The Qujiang pool'), p('LZO', 'Liangzhou'), p('HOR', 'Buying an old red horse'),
    ],
  },
  {
    name: 'Gaochang', days: 2, full: [], places: [
      p('KNG', 'The king\'s palace'), p('LEC', 'Lecturing the court'), p('AST', 'The Astana tombs'),
      p('TYQ', 'The Toyuq caves'), p('BZK', 'The Bezeklik caves'), p('FLM', 'The Flaming Mountains'),
      p('KRZ', 'Karez wells'), p('GRP', 'Turpan grapes'), g('YMN', 'The Yumen pass'), g('KCH', 'The road to Kucha'),
      p('BEA', 'The five beacon towers'), p('GCW', 'The walls of Gaochang'), p('JHE', 'Jiaohe'),
    ],
  },
  {
    name: 'Samarkand', days: 2, full: [], places: [
      p('KHG', 'The khagan\'s tent camp'), p('FRE', 'Fire temples'), p('SGD', 'Sogdian merchants'),
      p('AFR', 'Afrasiab'), p('PPR', 'Paper and silk'), p('RLC', 'Two empty Buddhist halls'),
      p('IRG', 'Irrigated gardens'), p('IRN', 'The Iron Gate pass'), g('TRM', 'Termez on the Oxus'), g('BLK', 'Balkh'),
      p('CHC', 'Chach'), p('ISK', 'The warm lake'), p('BAM', 'The Bamiyan Buddhas'),
    ],
  },
  {
    name: 'Nalanda', days: 2, full: [], places: [
      p('SLB', 'Studying with the abbot'), p('LBR', 'The libraries'), p('TMP', 'The temple towers'),
      p('DBT', 'A great debate', 'pm'), p('BDG', 'Bodh Gaya'), p('RJG', 'Rajgir and Vulture Peak'),
      p('PTL', 'The ruins of Pataliputra'), p('HRS', 'King Harsha\'s assembly'), g('GNG', 'The Ganges'), g('KNJ', 'The road from Kanauj'),
      p('VSL', 'Vaishali'), p('PRY', 'Prayag'), p('SRN', 'Sarnath'),
    ],
  },
];

export const travel = [
  ['$GBI', 'Across the Gobi alone', 'KGG', 'YMN', 2],
  ['$HXI', 'Through the Hexi corridor', 'LZH', 'YMN', 2],
  ['$TSH', 'Over the Tian Shan glaciers', 'KCH', 'TRM', 2],
  ['$ISK', 'Past Issyk Kul', 'YMN', 'BLK', 2],
  ['$HKS', 'Over the Hindu Kush', 'BLK', 'KNJ', 2],
  ['$GND', 'Through Gandhara and Kashmir', 'TRM', 'GNG', 2],
];

export const weather = [
  ['~SAN', 'Black sandstorm in the Gobi', 3],
  ['~AVA', 'Avalanche in the Tian Shan', 6],
];

export const icons = {
  DXS: '🛕', WMK: '🧺', ZQM: '🚪', KMP: '🌊', SUT: '📜', DJS: '🛕', PGD: '🛕', EST: '🧺', KGG: '🚪', LZH: '🛣️',
  KNG: '👑', LEC: '🗣️', AST: '⚱️', TYQ: '🛕', BZK: '🛕', FLM: '🔥', KRZ: '💧', GRP: '🍇', YMN: '🚧', KCH: '🛣️',
  KHG: '👑', FRE: '🔥', SGD: '🐫', AFR: '🏰', PPR: '📜', RLC: '🛕', IRG: '🌳', IRN: '🚪', TRM: '⛴️', BLK: '🏛️',
  SLB: '🙏', LBR: '📚', TMP: '🛕', DBT: '🗣️', BDG: '🌳', RJG: '⛰️', PTL: '🧱', HRS: '👑', GNG: '🌊', KNJ: '🛣️',
  $GBI: '🏜️', $HXI: '🛣️', $TSH: '🏔️', $ISK: '🌊', $HKS: '🏔️', $GND: '🛕', '~SAN': '🌪️', '~AVA': '🏔️',
  QJP: '🌸', LZO: '🐫', HOR: '🐎', BEA: '🔥', GCW: '🧱', JHE: '🏚️', CHC: '🏙️', ISK: '🌊', BAM: '🗿', VSL: '🛕',
  PRY: '🌊', SRN: '🦌',
};

// For the Guidebook. The monk Xuanzang left China in 629 against an imperial ban and came back in 645 with 657
// scriptures. His Records of the Western Regions and his disciple Huili's Life of Xuanzang tell the story.
export const history = {
  DXS: { now: 'Xi\'an, China', src: 'Huili, Life of Xuanzang', text: 'Chang\'an\'s great Buddhist monasteries, where Xuanzang studied and grew dissatisfied with the translations he had.' },
  WMK: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'The market where caravans from the west arrived.' },
  ZQM: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'The main southern gate of the imperial city.' },
  KMP: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'The old Han lake west of the city.' },
  SUT: { now: 'Xi\'an, China', src: 'Huili, Life of Xuanzang', text: 'He wanted the full texts of the Yogacara teachings from India.' },
  DJS: { now: 'Xi\'an, China', src: 'Huili, Biography of Xuanzang', text: 'The monastery where Xuanzang lodged and studied in Chang\'an.' },
  PGD: { now: 'Xi\'an, China', src: 'Huili, Life of Xuanzang', text: 'The pagoda was built in 652 to hold the scriptures he brought back.' },
  EST: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'The East Market.' },
  KGG: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'The city gate to the western road.' },
  LZH: { now: 'Wuwei, China', src: 'Huili, Life of Xuanzang', text: 'Liangzhou\'s governor ordered him back; friends smuggled him on.' },
  KNG: { now: 'Gaochang ruins, Turpan, China', src: 'Huili, Life of Xuanzang', text: 'The palace of King Qu Wentai of Gaochang, a devout Buddhist who wanted Xuanzang to stay as his teacher.' },
  LEC: { now: 'Gaochang ruins, Turpan, China', src: 'Huili, Life of Xuanzang', text: 'He agreed to lecture for a month before going on.' },
  AST: { now: 'Turpan, China', src: 'Stein, Innermost Asia', text: 'The cemetery of Gaochang\'s people outside the walls.' },
  TYQ: { now: 'Turpan, China', src: 'Stein, Innermost Asia', text: 'Buddhist cave temples in a gorge of the Flaming Mountains.' },
  BZK: { now: 'Turpan, China', src: 'Hansen, The Silk Road', text: 'Buddhist caves in a gorge near Gaochang.' },
  FLM: { now: 'Turpan, China', src: 'Hansen, The Silk Road', text: 'Red sandstone hills shimmering in the heat, later famous from the novel Journey to the West.' },
  KRZ: { now: 'Turpan, China', src: 'Hansen, The Silk Road', text: 'Underground channels carried water from the mountains.', debated: 'When the karez wells were first dug is debated.' },
  GRP: { now: 'Turpan, China', src: 'Hansen, The Silk Road', text: 'Turpan\'s grapes and raisins were famous.' },
  YMN: { now: 'Near Guazhou, China', src: 'Huili, Life of Xuanzang', text: 'He slipped past five watchtowers at night, almost shot by an archer at the first.' },
  KCH: { now: 'Kuqa, China', src: 'Records of the Western Regions, book 1', text: 'A Buddhist kingdom famous for music.' },
  KHG: { now: 'Near Tokmok, Kyrgyzstan', src: 'Huili, Life of Xuanzang', text: 'The khagan of the Western Turks received him in a tent of gold brocade near Lake Issyk Kul and gave him safe conduct.' },
  FRE: { now: 'Samarkand, Uzbekistan', src: 'Records of the Western Regions, book 1', text: 'The people of Samarkand worshipped fire.' },
  SGD: { now: 'Samarkand, Uzbekistan', src: 'de la Vaissière, Sogdian Traders', text: 'Sogdian merchants ran the trade of the Silk Road.' },
  AFR: { now: 'Samarkand, Uzbekistan', src: 'de la Vaissière, Sogdian Traders', text: 'The hill of old Samarkand.' },
  PPR: { now: 'Samarkand, Uzbekistan', src: 'de la Vaissière, Sogdian Traders', text: 'Chinese silk and paper passed west through Sogdiana.' },
  RLC: { now: 'Samarkand, Uzbekistan', src: 'Huili, Life of Xuanzang', text: 'Two Buddhist halls stood empty. Locals chased Xuanzang\'s novices away with fire, until he won the king over.' },
  IRG: { now: 'Zarafshan valley, Uzbekistan', src: 'Records of the Western Regions, book 1', text: 'A fertile land of trees and gardens.' },
  IRN: { now: 'Derbent pass, Uzbekistan', src: 'Records of the Western Regions, book 1', text: 'A narrow pass between cliffs, once closed with iron-clad gates.' },
  TRM: { now: 'Termez, Uzbekistan', src: 'Records of the Western Regions, book 1', text: 'A Buddhist city on the Oxus.' },
  BLK: { now: 'Balkh, Afghanistan', src: 'Records of the Western Regions, book 1', text: 'The "little Rajagriha", with the great Nava Vihara monastery.' },
  SLB: { now: 'Nalanda, India', src: 'Huili, Life of Xuanzang', text: 'The aged abbot Shilabhadra, who had waited, he said, for a monk from China, taught him for years.' },
  LBR: { now: 'Nalanda, India', src: 'Huili, Life of Xuanzang', text: 'Thousands of monks studied at the greatest Buddhist university in India.' },
  TMP: { now: 'Nalanda, India', src: 'Huili, Life of Xuanzang', text: 'Towers rose into the morning mist.' },
  DBT: { now: 'Kannauj, India', src: 'Huili, Life of Xuanzang', text: 'At a great assembly at Kanauj in 643, no one could refute Xuanzang in 18 days of debate.' },
  BDG: { now: 'Bodh Gaya, India', src: 'Records of the Western Regions, book 8', text: 'The tree where the Buddha found enlightenment. Xuanzang wept.' },
  RJG: { now: 'Rajgir, India', src: 'Records of the Western Regions, book 9', text: 'The hill where the Buddha preached.' },
  PTL: { now: 'Patna, India', src: 'Records of the Western Regions, book 8', text: 'The old Mauryan capital, now ruins.' },
  HRS: { now: 'Kannauj, India', src: 'Huili, Life of Xuanzang', text: 'King Harsha, ruler of northern India, honoured Xuanzang.' },
  GNG: { now: 'The Ganges, India', src: 'Huili, Life of Xuanzang', text: 'River pirates seized Xuanzang to sacrifice him; a sudden storm frightened them into letting him go.' },
  KNJ: { now: 'Kannauj, India', src: 'Records of the Western Regions, book 5', text: 'Harsha\'s capital.' },
  $GBI: { src: 'Huili, Life of Xuanzang', text: 'Alone in the desert he spilled his water bag and went four nights and five days without water before his horse found a spring.' },
  $HXI: { src: 'Huili, Life of Xuanzang', text: 'West along the corridor between the mountains and the desert.' },
  $TSH: { src: 'Huili, Life of Xuanzang', text: 'Crossing the icy pass took seven days; many of his party froze to death.' },
  $ISK: { src: 'Records of the Western Regions, book 1', text: 'The "hot sea", a great lake that never freezes.' },
  $HKS: { src: 'Records of the Western Regions, book 1', text: 'Over the mountains past the giant Buddhas of Bamiyan.' },
  $GND: { src: 'Records of the Western Regions, books 2–3', text: 'Through Gandhara, where Buddhism was fading, to Kashmir, where he studied for two years.' },
  '~SAN': { src: 'Huili, Life of Xuanzang', text: 'Sand storms in the desert, with spirits, he wrote. It locks day 3 until the next turn of whoever drew it.' },
  '~AVA': { src: 'Huili, Life of Xuanzang', text: 'Ice and avalanches in the Tian Shan. It locks day 6 until the next turn of whoever drew it.' },
  QJP: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'A park lake in the city\'s southeast corner, loved for spring outings.' },
  LZO: { now: 'Wuwei, China', src: 'Huili, Biography of Xuanzang', text: 'The busy frontier town where traders from the west gathered.' },
  HOR: { now: 'Guazhou, China', src: 'Huili, Biography of Xuanzang', text: 'An old man swapped him a thin red horse that had crossed the desert fifteen times and knew the way.' },
  BEA: { now: 'Gansu, China', src: 'Huili, Biography of Xuanzang', text: 'Past the Yumen pass he crept by the watchtowers at night, and an arrow nearly hit him at the first.' },
  GCW: { now: 'Turpan, China', src: 'Huili, Biography of Xuanzang', text: 'The Qu kingdom\'s capital of rammed earth, whose ruins still stand east of Turpan.' },
  JHE: { now: 'Turpan, China', src: 'Xuanzang, Great Tang Records on the Western Regions', text: 'A walled town on a river island near Turpan, carved out of the earth.' },
  CHC: { now: 'Tashkent, Uzbekistan', src: 'Xuanzang, Great Tang Records on the Western Regions', text: 'The oasis kingdom he passed through on the way to Samarkand.' },
  ISK: { now: 'Issyk-Kul, Kyrgyzstan', src: 'Xuanzang, Great Tang Records on the Western Regions', text: 'A great lake that never freezes, which he called the Hot Sea.' },
  BAM: { now: 'Bamyan, Afghanistan', src: 'Xuanzang, Great Tang Records on the Western Regions', text: 'Two giant standing Buddhas cut into the cliff, gleaming with gold, he wrote.' },
  VSL: { now: 'Bihar, India', src: 'Xuanzang, Great Tang Records on the Western Regions', text: 'The ruined city where the Buddha often taught, already deserted when Xuanzang came.' },
  PRY: { now: 'Prayagraj, India', src: 'Xuanzang, Great Tang Records on the Western Regions', text: 'Where the Ganges meets the Yamuna, a great place of pilgrimage.' },
  SRN: { now: 'Sarnath, India', src: 'Xuanzang, Great Tang Records on the Western Regions', text: 'The deer park where the Buddha first preached; he counted 1,500 monks there.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$GBI': 2, '$GND': 2, '$HKS': 2, '$HXI': 2, '$ISK': 1, '$TSH': 1, 'YMN': 2, 'BLK': 2, 'TRM': 2, 'GNG': 2,
  'KCH': 2, 'KGG': 2, 'KNJ': 2, 'LZH': 2, 'AFR': 2, 'AST': 1, 'BAM': 2, 'BDG': 2, 'BEA': 2, 'BZK': 2,
  'CHC': 2, 'DBT': 1, 'DJS': 1, 'DXS': 1, 'EST': 1, 'FLM': 1, 'FRE': 1, 'GCW': 1, 'GRP': 1, 'HOR': 1,
  'HRS': 1, 'IRG': 1, 'IRN': 1, 'ISK': 1, 'JHE': 1, 'KHG': 1, 'KMP': 2, 'KNG': 1, 'KRZ': 1, 'LBR': 1,
  'LEC': 1, 'LZO': 1, 'PGD': 1, 'PPR': 1, 'PRY': 1, 'PTL': 1, 'QJP': 1, 'RJG': 1, 'RLC': 1, 'SGD': 1,
  'SLB': 1, 'SRN': 1, 'SUT': 1, 'TMP': 1, 'TYQ': 1, 'VSL': 1, 'WMK': 1, 'ZQM': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
