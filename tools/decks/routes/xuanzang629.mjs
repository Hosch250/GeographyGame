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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
