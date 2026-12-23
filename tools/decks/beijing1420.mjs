// Beijing (1420) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Ming China. Not balanced yet.
// The Yongle emperor's new capital, finished the year the court moved north: the Forbidden City, the Temple of Heaven
// and the walls all brand new, with the Grand Canal feeding the city and Zheng He's envoys bringing tribute.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Beijing1420Deck',
  title: 'Beijing',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.15, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1420,
};

export const areas = {
  forbiddenCity: [
    ['WMN', 'The Meridian Gate', 0.5, 3], ['FTD', 'The Hall of Supreme Harmony', 0.5, 3], ['AUD', 'The New Year audience', 0.5, 3, 'am'],
    ['INN', 'The inner court', 0.5, 3], ['IGD', 'The imperial garden', 0.5, 3], ['EUN', 'The eunuchs\' offices', 0.5, 3],
  ],
  imperialCity: [
    ['TAM', 'Chengtian gate', 0.5, 4], ['ANC', 'The Ancestral Temple', 0.5, 4], ['SOL', 'The Altar of Land and Grain', 0.5, 4],
    ['LAK', 'The Western Lakes', 0.5, 4], ['COA', 'Coal Hill', 0.5, 2], ['MIN', 'The ministries', 0.5, 4],
  ],
  heaven: [
    ['TOH', 'The Temple of Heaven', 0.5, 4], ['SAC', 'The winter sacrifice', 0.5, 3, 'am'], ['AGR', 'The Altar of Agriculture', 0.5, 4],
    ['PLW', 'The emperor\'s ploughing', 0.5, 4], ['QMN', 'The Zhengyang gate', 0.5, 4],
  ],
  markets: [
    ['DSM', 'The Drum Tower', 0.5, 3], ['BEL', 'The Bell Tower', 0.5, 3], ['JSH', 'Jishuitan harbour', 0.5, 3],
    ['MKT', 'The Dongsi market', 0.5, 3, 'am'], ['TBT', 'Tribute envoys\' hostel', 0.5, 3], ['GRF', 'The giraffe from Bengal', 0.5, 3],
  ],
  temples: [
    ['WTS', 'The White Dagoba', 0.5, 3], ['CFX', 'The Confucius temple', 0.5, 3], ['GZJ', 'The Imperial Academy', 0.5, 3],
    ['NJM', 'The Niujie mosque', 0.5, 3], ['FYT', 'Fayuan temple', 0.5, 3], ['DYG', 'The Dongyue temple', 0.5, 3],
  ],
  hutongs: [
    ['HUT', 'The hutongs', 0.5, 4], ['SQY', 'A courtyard house', 0.5, 4], ['TEA', 'A teahouse', 0.5, 4],
    ['OPR', 'A southern opera troupe', 0.5, 3, 'pm'], ['DMP', 'Dumplings at a street stall', 0.5, 4], ['LNT', 'The Lantern Festival', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['MTB', 'The Ming tombs site', 1, 3], ['JYG', 'Juyong Pass', 1, 3], ['WAL', 'The Great Wall', 1, 3], ['TGZ', 'Tongzhou canal port', 1, 3],
    ['LGQ', 'The Lugou bridge', 1, 3], ['XSH', 'The Fragrant Hills', 1, 3], ['TNZ', 'Tanzhe temple', 1, 3],
    ['YQS', 'Jade Spring Hill', 1, 3],
  ],
  transport: [
    ['$SDN', 'A sedan chair', 0.5, 4], ['$CML', 'A camel train', 0.5, 3], ['$CNL', 'A Grand Canal boat', 0.5, 2],
  ],
};

export const links = [
  ['forbiddenCity', 'imperialCity'], ['imperialCity', 'heaven'], ['imperialCity', 'markets'], ['imperialCity', 'temples'],
  ['markets', 'hutongs'], ['heaven', 'hutongs'], ['temples', 'hutongs'], ['heaven', 'forbiddenCity'],
  ['$SDN', 'forbiddenCity'], ['$SDN', 'temples'], ['$SDN', 'hutongs'], ['$SDN', 'XSH'], ['$SDN', 'YQS'], ['$CML', 'MTB'],
  ['$CML', 'JYG'], ['$CML', 'WAL'], ['$CML', 'TNZ'], ['$CML', 'LGQ'], ['$CML', 'markets'], ['$CNL', 'JSH'], ['$CNL', 'TGZ'],
  ['MTB', 'JYG'], ['JYG', 'WAL'], ['XSH', 'YQS'], ['TNZ', 'XSH'], ['TGZ', 'JSH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
