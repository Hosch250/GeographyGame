// Mesa Verde (1250) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City
// deck under North America. Not balanced yet.
// The Ancestral Puebloan villages of the mesa in their last generation, when families moved into the cliff alcoves:
// Cliff Palace, Balcony House, Spruce Tree House, the kivas, and maize, bean and squash fields on the mesa top.
// They left around 1280 for the Rio Grande and Hopi country, where their descendants live today.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MesaVerde1250Deck',
  title: 'Mesa Verde',
  tripDays: 5,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.3 (mean 0.94, 2.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1250,
};

export const areas = {
  cliffPalace: [
    ['CLP', 'Cliff Palace', 0.5, 2], ['TWR', 'The square tower', 0.5, 1], ['KIV', 'A kiva', 0.5, 2],
    ['TOE', 'Toeholds up the cliff', 0.5, 1, 'am'], ['PLZ', 'The alcove plaza', 0.5, 2],
  ],
  balcony: [
    ['BLC', 'Balcony House', 0.5, 1], ['TNL', 'The crawl tunnel', 0.5, 1], ['LDR', 'The long ladder', 0.5, 1],
    ['SPR', 'The spring at the back', 0.5, 2], ['VEW', 'Views over Soda Canyon', 0.5, 1, 'pm'],
  ],
  spruceTree: [
    ['SPT', 'Spruce Tree House', 0.5, 2], ['RFK', 'A roofed kiva', 0.5, 2], ['GRN', 'Grinding corn', 0.5, 1, 'am'],
    ['PTT', 'Black-on-white pottery', 0.5, 2], ['TRK', 'Turkey pens', 0.5, 1],
  ],
  mesaTop: [
    ['FRM', 'Maize, beans and squash', 0.5, 2], ['CHK', 'Check dams', 0.5, 2], ['RSV', 'Morefield reservoir', 0.5, 2],
    ['SUN', 'Sun Temple', 0.5, 2], ['FPT', 'Far View pueblo', 0.5, 2], ['PTH', 'Mesa-top paths', 0.5, 2],
    ['CTT', 'Cedar Tree Tower', 0.5, 2],
  ],
  canyons: [
    ['SQT', 'Square Tower House', 0.5, 1], ['LNG', 'Long House', 0.5, 1], ['STE', 'Step House', 0.5, 1],
    ['OAK', 'Oak Tree House', 0.5, 1], ['PTR', 'Petroglyph Point', 0.5, 2],
  ],
  life: [
    ['WEV', 'Weaving turkey-feather blankets', 0.5, 2], ['YUC', 'Yucca sandals', 0.5, 1], ['DNC', 'A kiva ceremony', 0.5, 1, 'pm'],
    ['STR', 'Stories by the fire', 0.5, 1, 'pm'], ['HNT', 'Deer hunting', 0.5, 1, 'am'],
  ],
  dayTrips: [
    ['SND', 'Sand Canyon pueblo', 1, 2], ['YLJ', 'Yellow Jacket', 1, 2], ['HVN', 'Hovenweep towers', 1, 2], ['LWY', 'Lowry pueblo', 1, 2],
    ['MCN', 'The Montezuma Valley', 1, 2], ['UTE', 'Ute Mountain', 1, 2], ['CHC', 'The road to Chaco', 1, 2], ['AZT', 'Aztec ruins', 1, 2],
  ],
  transport: [
    ['$TRL', 'A canyon trail', 0.5, 1], ['$LDR', 'Ladders and handholds', 0.5, 1], ['$RUN', 'A runner', 0.5, 2],
  ],
};

export const links = [
  ['KIV', 'SPR'], ['TOE', 'TNL'], ['PLZ', 'SUN'], ['TOE', 'PTH'], ['SPR', 'SUN'], ['TNL', 'PTH'], ['GRN', 'PTH'],
  ['PTT', 'FRM'], ['GRN', 'PTR'], ['RFK', 'SQT'], ['PTR', 'PTH'], ['OAK', 'SUN'], ['WEV', 'PTT'], ['YUC', 'RFK'],
  ['STR', 'PLZ'], ['DNC', 'KIV'], ['$TRL', 'STE'], ['$TRL', 'SND'], ['$TRL', 'MCN'], ['$TRL', 'UTE'], ['$LDR', 'CLP'],
  ['$LDR', 'BLC'], ['$LDR', 'SPT'], ['$RUN', 'RSV'], ['$RUN', 'YLJ'], ['$RUN', 'HVN'], ['$RUN', 'LWY'], ['$RUN', 'CHC'],
  ['$RUN', 'AZT'], ['SND', 'YLJ'], ['HVN', 'SND'], ['CHC', 'AZT'], ['UTE', 'MCN'], ['PTH', 'MCN'], ['FPT', 'MCN'],
  ['HNT', 'UTE'],
  // retune: transport lines and new links
  ['TWR', 'STR'], ['CLP', 'DNC'], ['RFK', 'WEV'], ['CLP', 'STR'], ['SPT', 'WEV'], ['PTT', 'YUC'], ['TWR', 'DNC'],
  ['KIV', 'STR'], ['PLZ', 'DNC'], ['SPT', 'YUC'], ['GRN', 'WEV'], ['TOE', 'DNC'],
  // retune: transport lines and new links
  ['SND', 'FPT'], ['YLJ', 'FPT'], ['LWY', 'FPT'], ['HVN', 'FPT'], ['AZT', 'FPT'], ['CHC', 'FPT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
