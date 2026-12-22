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
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 10.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1250,
};

export const areas = {
  cliffPalace: [
    ['CLP', 'Cliff Palace', 0.5, 4], ['TWR', 'The square tower', 0.5, 4], ['KIV', 'A kiva', 0.5, 4],
    ['TOE', 'Toeholds up the cliff', 0.5, 4, 'am'], ['PLZ', 'The alcove plaza', 0.5, 4],
  ],
  balcony: [
    ['BLC', 'Balcony House', 0.5, 4], ['TNL', 'The crawl tunnel', 0.5, 4], ['LDR', 'The long ladder', 0.5, 4],
    ['SPR', 'The spring at the back', 0.5, 4], ['VEW', 'Views over Soda Canyon', 0.5, 4, 'pm'],
  ],
  spruceTree: [
    ['SPT', 'Spruce Tree House', 0.5, 4], ['RFK', 'A roofed kiva', 0.5, 4], ['GRN', 'Grinding corn', 0.5, 4, 'am'],
    ['PTT', 'Black-on-white pottery', 0.5, 4], ['TRK', 'Turkey pens', 0.5, 4],
  ],
  mesaTop: [
    ['FRM', 'Maize, beans and squash', 0.5, 4], ['CHK', 'Check dams', 0.5, 4], ['RSV', 'Morefield reservoir', 0.5, 4],
    ['SUN', 'Sun Temple', 0.5, 4], ['FPT', 'Far View pueblo', 0.5, 4], ['PTH', 'Mesa-top paths', 0.5, 4],
  ],
  canyons: [
    ['SQT', 'Square Tower House', 0.5, 4], ['LNG', 'Long House', 0.5, 4], ['STE', 'Step House', 0.5, 4],
    ['OAK', 'Oak Tree House', 0.5, 4], ['PTR', 'Petroglyph Point', 0.5, 4],
  ],
  life: [
    ['WEV', 'Weaving turkey-feather blankets', 0.5, 4], ['YUC', 'Yucca sandals', 0.5, 4], ['DNC', 'A kiva ceremony', 0.5, 4, 'pm'],
    ['STR', 'Stories by the fire', 0.5, 4, 'pm'], ['DRT', 'The drought years', 0.5, 4], ['HNT', 'Deer hunting', 0.5, 4, 'am'],
  ],
  dayTrips: [
    ['SND', 'Sand Canyon pueblo', 1, 4], ['YLJ', 'Yellow Jacket', 1, 4], ['HVN', 'Hovenweep towers', 1, 4], ['LWY', 'Lowry pueblo', 1, 4],
    ['MCN', 'The Montezuma Valley', 1, 4], ['UTE', 'Ute Mountain', 1, 4], ['CHC', 'The road to Chaco', 1, 4], ['AZT', 'Aztec ruins', 1, 4],
  ],
  transport: [
    ['$TRL', 'A canyon trail', 0.5, 4], ['$LDR', 'Ladders and handholds', 0.5, 4], ['$RUN', 'A runner', 0.5, 4],
  ],
};

export const links = [
  ['cliffPalace', 'balcony'], ['cliffPalace', 'mesaTop'], ['balcony', 'mesaTop'], ['spruceTree', 'mesaTop'], ['spruceTree', 'canyons'],
  ['canyons', 'mesaTop'], ['life', 'spruceTree'], ['life', 'cliffPalace'],
  ['$TRL', 'canyons'], ['$TRL', 'SND'], ['$TRL', 'MCN'], ['$TRL', 'UTE'], ['$LDR', 'cliffPalace'], ['$LDR', 'balcony'],
  ['$LDR', 'spruceTree'], ['$RUN', 'mesaTop'], ['$RUN', 'YLJ'], ['$RUN', 'HVN'], ['$RUN', 'LWY'], ['$RUN', 'CHC'], ['$RUN', 'AZT'],
  ['SND', 'YLJ'], ['HVN', 'SND'], ['CHC', 'AZT'], ['UTE', 'MCN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
