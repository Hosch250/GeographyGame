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
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.19, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1250,
};

export const areas = {
  cliffPalace: [
    ['CLP', 'Cliff Palace', 0.5, 3], ['TWR', 'The square tower', 0.5, 3], ['KIV', 'A kiva', 0.5, 3],
    ['TOE', 'Toeholds up the cliff', 0.5, 2, 'am'], ['PLZ', 'The alcove plaza', 0.5, 3],
  ],
  balcony: [
    ['BLC', 'Balcony House', 0.5, 3], ['TNL', 'The crawl tunnel', 0.5, 3], ['LDR', 'The long ladder', 0.5, 3],
    ['SPR', 'The spring at the back', 0.5, 3], ['VEW', 'Views over Soda Canyon', 0.5, 2, 'pm'],
  ],
  spruceTree: [
    ['SPT', 'Spruce Tree House', 0.5, 3], ['RFK', 'A roofed kiva', 0.5, 3], ['GRN', 'Grinding corn', 0.5, 2, 'am'],
    ['PTT', 'Black-on-white pottery', 0.5, 3], ['TRK', 'Turkey pens', 0.5, 3],
  ],
  mesaTop: [
    ['FRM', 'Maize, beans and squash', 0.5, 3], ['CHK', 'Check dams', 0.5, 3], ['RSV', 'Morefield reservoir', 0.5, 3],
    ['SUN', 'Sun Temple', 0.5, 3], ['FPT', 'Far View pueblo', 0.5, 1], ['PTH', 'Mesa-top paths', 0.5, 2],
  ],
  canyons: [
    ['SQT', 'Square Tower House', 0.5, 3], ['LNG', 'Long House', 0.5, 3], ['STE', 'Step House', 0.5, 3],
    ['OAK', 'Oak Tree House', 0.5, 3], ['PTR', 'Petroglyph Point', 0.5, 3],
  ],
  life: [
    ['WEV', 'Weaving turkey-feather blankets', 0.5, 3], ['YUC', 'Yucca sandals', 0.5, 3], ['DNC', 'A kiva ceremony', 0.5, 2, 'pm'],
    ['STR', 'Stories by the fire', 0.5, 4, 'pm'], ['DRT', 'The drought years', 0.5, 3], ['HNT', 'Deer hunting', 0.5, 3, 'am'],
  ],
  dayTrips: [
    ['SND', 'Sand Canyon pueblo', 1, 2], ['YLJ', 'Yellow Jacket', 1, 1], ['HVN', 'Hovenweep towers', 1, 2], ['LWY', 'Lowry pueblo', 1, 2],
    ['MCN', 'The Montezuma Valley', 1, 2], ['UTE', 'Ute Mountain', 1, 2], ['CHC', 'The road to Chaco', 1, 2], ['AZT', 'Aztec ruins', 1, 2],
  ],
  transport: [
    ['$TRL', 'A canyon trail', 0.5, 2], ['$LDR', 'Ladders and handholds', 0.5, 3], ['$RUN', 'A runner', 0.5, 3],
  ],
};

export const links = [
  ['cliffPalace', 'balcony'], ['cliffPalace', 'mesaTop'], ['balcony', 'mesaTop'], ['spruceTree', 'mesaTop'], ['spruceTree', 'canyons'],
  ['canyons', 'mesaTop'], ['life', 'spruceTree'], ['life', 'cliffPalace'],
  ['$TRL', 'canyons'], ['$TRL', 'SND'], ['$TRL', 'MCN'], ['$TRL', 'UTE'], ['$LDR', 'cliffPalace'], ['$LDR', 'balcony'],
  ['$LDR', 'spruceTree'], ['$RUN', 'mesaTop'], ['$RUN', 'YLJ'], ['$RUN', 'HVN'], ['$RUN', 'LWY'], ['$RUN', 'CHC'], ['$RUN', 'AZT'],
  ['SND', 'YLJ'], ['HVN', 'SND'], ['CHC', 'AZT'], ['UTE', 'MCN'],
  // straight from a half-day place to a day trip, as the balanced decks have
  ['PTH', 'MCN'], ['FPT', 'MCN'], ['HNT', 'UTE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
