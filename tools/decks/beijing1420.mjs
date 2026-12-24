// Beijing (1420) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Ming China. Not balanced yet.
// The Yongle emperor's new capital, finished the year the court moved north: the Forbidden City, the Temple of Heaven
// and the walls all brand new, with the Grand Canal feeding the city and Zheng He's envoys bringing tribute.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Beijing1420Deck',
  title: 'Beijing',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.5 (mean 1.19, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1420,
};

export const areas = {
  forbiddenCity: [
    ['WMN', 'The Meridian Gate', 0.5, 2], ['FTD', 'The Hall of Supreme Harmony', 0.5, 1], ['AUD', 'The New Year audience', 0.5, 1, 'am'],
    ['INN', 'The inner court', 0.5, 1], ['IGD', 'The imperial garden', 0.5, 2], ['EUN', 'The eunuchs\' offices', 0.5, 2],
  ],
  imperialCity: [
    ['TAM', 'Chengtian gate', 0.5, 2], ['ANC', 'The Ancestral Temple', 0.5, 1], ['SOL', 'The Altar of Land and Grain', 0.5, 2],
    ['LAK', 'The Western Lakes', 0.5, 2], ['COA', 'Coal Hill', 0.5, 2], ['MIN', 'The ministries', 0.5, 2],
  ],
  heaven: [
    ['TOH', 'The Temple of Heaven', 0.5, 1], ['SAC', 'The winter sacrifice', 0.5, 1, 'am'], ['AGR', 'The Altar of Agriculture', 0.5, 1],
    ['PLW', 'The emperor\'s ploughing', 0.5, 1], ['QMN', 'The Zhengyang gate', 0.5, 2],
  ],
  markets: [
    ['DSM', 'The Drum Tower', 0.5, 2], ['BEL', 'The Bell Tower', 0.5, 1], ['JSH', 'Jishuitan harbour', 0.5, 2],
    ['MKT', 'The Dongsi market', 0.5, 1, 'am'], ['TBT', 'Tribute envoys\' hostel', 0.5, 2], ['GRF', 'The giraffe from Bengal', 0.5, 2],
  ],
  temples: [
    ['WTS', 'The White Dagoba', 0.5, 2], ['CFX', 'The Confucius temple', 0.5, 2], ['GZJ', 'The Imperial Academy', 0.5, 2],
    ['NJM', 'The Niujie mosque', 0.5, 2], ['FYT', 'Fayuan temple', 0.5, 1], ['DYG', 'The Dongyue temple', 0.5, 1],
  ],
  hutongs: [
    ['HUT', 'The hutongs', 0.5, 2], ['SQY', 'A courtyard house', 0.5, 1], ['TEA', 'A teahouse', 0.5, 2],
    ['OPR', 'A southern opera troupe', 0.5, 1, 'pm'], ['DMP', 'Dumplings at a street stall', 0.5, 2], ['LNT', 'The Lantern Festival', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['MTB', 'The Ming tombs site', 1, 2], ['JYG', 'Juyong Pass', 1, 2], ['WAL', 'The Great Wall', 1, 2], ['TGZ', 'Tongzhou canal port', 1, 2],
    ['XSH', 'The Fragrant Hills', 1, 2], ['TNZ', 'Tanzhe temple', 1, 2],
    ['YQS', 'Jade Spring Hill', 1, 2],
    ['YJS', 'The stone sutras of Yunju temple', 1, 2],
    ['JTS', 'The Jietai temple', 1, 2],
    ['TJN', 'The Tianjin garrison', 1, 2],
  ],
  gates: [
    ['DSG', 'The Desheng gate', 0.5, 2],
    ['CWM', 'The Chongwen gate', 0.5, 2],
    ['XWM', 'The Xuanwu gate', 0.5, 2],
  ],
  west: [
    ['BYG', 'The White Cloud abbey', 0.5, 1],
    ['TNP', 'The Tianning temple pagoda', 0.5, 1],
    ['GJS', 'The Guangji temple', 0.5, 2],
  ],
  east: [
    ['NXC', 'The Nanxin granary', 0.5, 1],
  ],
  lgq: [['LGQ', 'The Lugou bridge', 0.5, 1]],
  transport: [
    ['$SDN', 'A sedan chair', 0.5, 2], ['$CML', 'A camel train', 0.5, 2], ['$CNL', 'A Grand Canal boat', 0.5, 1],
  ],
};

export const links = [
  ['WMN', 'SOL'], ['IGD', 'COA'], ['MIN', 'QMN'], ['TAM', 'TOH'], ['LAK', 'GRF'], ['MIN', 'TBT'], ['LAK', 'WTS'],
  ['COA', 'GZJ'], ['TBT', 'DMP'], ['DSM', 'HUT'], ['QMN', 'TEA'], ['PLW', 'OPR'], ['GZJ', 'SQY'], ['CFX', 'HUT'],
  ['QMN', 'WMN'], ['TOH', 'AUD'], ['$SDN', 'WMN'], ['$SDN', 'NJM'], ['$SDN', 'OPR'], ['$SDN', 'XSH'], ['$SDN', 'YQS'],
  ['$CML', 'MTB'], ['$CML', 'JYG'], ['$CML', 'WAL'], ['$CML', 'TNZ'], ['$CML', 'LGQ'], ['$CML', 'JSH'], ['$CNL', 'JSH'],
  ['$CNL', 'TGZ'], ['MTB', 'JYG'], ['JYG', 'WAL'], ['XSH', 'YQS'], ['TNZ', 'XSH'], ['TGZ', 'JSH'], ['DSG', 'JSH'],
  ['CWM', 'TBT'], ['CWM', 'QMN'], ['XWM', 'PLW'], ['GJS', 'WTS'], ['TNP', 'NJM'], ['NXC', 'MKT'], ['DSG', 'JYG'],
  ['DSG', 'MTB'], ['DSG', '$CML'], ['CWM', 'TGZ'], ['CWM', '$CNL'], ['XWM', 'LGQ'], ['XWM', '$SDN'], ['BYG', 'XSH'],
  ['TNP', 'XWM'], ['GJS', 'LAK'], ['NXC', '$CNL'], ['YJS', 'LGQ'], ['YJS', '$CML'], ['JTS', 'TNZ'], ['JTS', 'XWM'],
  ['TJN', 'TGZ'], ['TJN', '$CNL'],
  // retune: transport lines and new links
  ['MIN', 'DMP'], ['MIN', 'TEA'], ['TAM', 'DMP'], ['WMN', 'ANC'], ['EUN', 'GRF'],
  // retune: transport lines and new links
  ['WAL', 'DSG'], ['TNZ', 'XWM'], ['YQS', 'GJS'], ['YJS', 'XWM'], ['TJN', 'CWM'], ['JTS', 'GJS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
