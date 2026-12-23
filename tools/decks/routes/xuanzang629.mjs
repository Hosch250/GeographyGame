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
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.81); a game averages 40 rounds and 25.2 tiles put back (1,000 games, seed 11, 4 players)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Chang\'an', days: 2, full: [], places: [
      p('DXS', 'Daxingshan monastery'), p('WMK', 'The West Market'), p('ZQM', 'The Zhuque gate'),
      p('BAN', 'The ban on leaving'), p('SUT', 'Studying the sutras'), p('DRM', 'Xuanzang\'s dream of Mount Sumeru'),
      p('PGD', 'The Great Wild Goose Pagoda site'), p('EST', 'The East Market'), g('KGG', 'The Kaiyuan gate'), g('LZH', 'The road to Liangzhou'),
    ],
  },
  {
    name: 'Gaochang', days: 2, full: [], places: [
      p('KNG', 'King Qu Wentai'), p('LEC', 'Lecturing the court'), p('HNG', 'A hunger strike to leave'),
      p('GFT', 'Gifts for the journey'), p('BZK', 'The Bezeklik caves'), p('FLM', 'The Flaming Mountains'),
      p('KRZ', 'Karez wells'), p('GRP', 'Turpan grapes'), g('YMN', 'The Yumen pass'), g('KCH', 'The road to Kucha'),
    ],
  },
  {
    name: 'Samarkand', days: 2, full: [], places: [
      p('KHG', 'The Western Turkic khagan'), p('FRE', 'Fire temples'), p('SGD', 'Sogdian merchants'),
      p('AFR', 'Afrasiab'), p('PPR', 'Paper and silk'), p('RLC', 'Two empty Buddhist halls'),
      p('IRG', 'Irrigated gardens'), p('IRN', 'The Iron Gate pass'), g('TRM', 'Termez on the Oxus'), g('BLK', 'Balkh'),
    ],
  },
  {
    name: 'Nalanda', days: 2, full: [], places: [
      p('SLB', 'Studying with Shilabhadra'), p('LBR', 'The libraries'), p('TMP', 'The temple towers'),
      p('DBT', 'A great debate', 'pm'), p('BDG', 'Bodh Gaya'), p('RJG', 'Rajgir and Vulture Peak'),
      p('PTL', 'The ruins of Pataliputra'), p('HRS', 'King Harsha\'s assembly'), g('GNG', 'The Ganges'), g('KNJ', 'The road from Kanauj'),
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
  DXS: '🛕', WMK: '🧺', ZQM: '🚪', BAN: '🚫', SUT: '📜', DRM: '⛰️', PGD: '🛕', EST: '🧺', KGG: '🚪', LZH: '🛣️',
  KNG: '👑', LEC: '🗣️', HNG: '🍚', GFT: '🎁', BZK: '🛕', FLM: '🔥', KRZ: '💧', GRP: '🍇', YMN: '🚧', KCH: '🛣️',
  KHG: '👑', FRE: '🔥', SGD: '🐫', AFR: '🏰', PPR: '📜', RLC: '🛕', IRG: '🌳', IRN: '🚪', TRM: '⛴️', BLK: '🏛️',
  SLB: '🙏', LBR: '📚', TMP: '🛕', DBT: '🗣️', BDG: '🌳', RJG: '⛰️', PTL: '🧱', HRS: '👑', GNG: '🌊', KNJ: '🛣️',
  $GBI: '🏜️', $HXI: '🛣️', $TSH: '🏔️', $ISK: '🌊', $HKS: '🏔️', $GND: '🛕', '~SAN': '🌪️', '~AVA': '🏔️',
};

// For the Guidebook. The monk Xuanzang left China in 629 against an imperial ban and came back in 645 with 657
// scriptures. His Records of the Western Regions and his disciple Huili's Life of Xuanzang tell the story.
export const history = {
  DXS: { now: 'Xi\'an, China', src: 'Huili, Life of Xuanzang', text: 'Chang\'an\'s great Buddhist monasteries, where Xuanzang studied and grew dissatisfied with the translations he had.' },
  WMK: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'The market where caravans from the west arrived.' },
  ZQM: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'The main southern gate of the imperial city.' },
  BAN: { now: 'Xi\'an, China', src: 'Huili, Life of Xuanzang', text: 'The new Tang dynasty forbade travel abroad. Xuanzang\'s request was refused, so he left in secret.' },
  SUT: { now: 'Xi\'an, China', src: 'Huili, Life of Xuanzang', text: 'He wanted the full texts of the Yogacara teachings from India.' },
  DRM: { now: 'Xi\'an, China', src: 'Huili, Life of Xuanzang', text: 'He dreamt of crossing a great sea on stone lotus flowers to the world mountain, Sumeru.' },
  PGD: { now: 'Xi\'an, China', src: 'Huili, Life of Xuanzang', text: 'The pagoda was built in 652 to hold the scriptures he brought back.' },
  EST: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'The East Market.' },
  KGG: { now: 'Xi\'an, China', src: 'Xiong, Sui-Tang Chang\'an', text: 'The city gate to the western road.' },
  LZH: { now: 'Wuwei, China', src: 'Huili, Life of Xuanzang', text: 'Liangzhou\'s governor ordered him back; friends smuggled him on.' },
  KNG: { now: 'Gaochang ruins, Turpan, China', src: 'Huili, Life of Xuanzang', text: 'King Qu Wentai of Gaochang, a devout Buddhist, wanted Xuanzang to stay as his teacher.' },
  LEC: { now: 'Gaochang ruins, Turpan, China', src: 'Huili, Life of Xuanzang', text: 'He agreed to lecture for a month before going on.' },
  HNG: { now: 'Gaochang ruins, Turpan, China', src: 'Huili, Life of Xuanzang', text: 'When the king would not let him go, Xuanzang refused food for three days until he relented.' },
  GFT: { now: 'Gaochang ruins, Turpan, China', src: 'Huili, Life of Xuanzang', text: 'The king gave him gold, silk, horses, servants and letters to 24 kings on the road.' },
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
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'YMN': 2, 'BLK': 2, 'TRM': 2, 'GNG': 2, 'KCH': 2, 'KGG': 2, 'KNJ': 2, 'LZH': 2, 'AFR': 2, 'BAN': 2,
  'BDG': 2, 'BZK': 2, 'DBT': 2, 'DRM': 2, 'DXS': 2, 'EST': 2, 'FLM': 2, 'FRE': 2, 'GFT': 2, 'GRP': 2,
  'HNG': 2, 'HRS': 2, 'IRG': 2, 'IRN': 2, 'KHG': 2, 'KNG': 2, 'KRZ': 2, 'LBR': 2, 'LEC': 2, 'PGD': 2,
  'PPR': 2, 'PTL': 2, 'RJG': 2, 'RLC': 2, 'SGD': 2, 'SLB': 2, 'SUT': 2, 'TMP': 2, 'WMK': 2, 'ZQM': 2,
  '$GBI': 1, '$GND': 1, '$HKS': 1, '$HXI': 1, '$ISK': 1, '$TSH': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
