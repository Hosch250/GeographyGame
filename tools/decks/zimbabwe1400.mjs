// Great Zimbabwe (1400) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City
// deck under Africa. Not balanced yet.
// The stone city of the Shona kings near its height: the Hill Complex, the Great Enclosure and its conical tower,
// soapstone birds, and cattle and gold that tied it to the Swahili coast. There are no written records from the city
// itself; much about how it worked is still argued over.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'GreatZimbabwe1400Deck',
  title: 'Great Zimbabwe',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 4.1 (mean 1.51, 2.6% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1400,
};

export const areas = {
  hill: [
    ['HLL', 'The Hill Complex', 0.5, 2], ['WEN', 'The Western Enclosure', 0.5, 2], ['EEN', 'The Eastern Enclosure', 0.5, 2],
    ['BRD', 'The soapstone birds', 0.5, 2], ['ECH', 'The echo cave', 0.5, 2], ['ASC', 'The ancient ascent', 0.5, 1, 'am'],
  ],
  greatEnclosure: [
    ['GEN', 'The Great Enclosure', 0.5, 2], ['TWR', 'The conical tower', 0.5, 1], ['PSG', 'The narrow passage', 0.5, 1],
    ['CHV', 'Chevron patterned walls', 0.5, 2], ['ROY', 'The royal wives\' homes', 0.5, 2],
  ],
  valley: [
    ['VLY', 'The valley ruins', 0.5, 2], ['DAG', 'Daga clay houses', 0.5, 2], ['MKT', 'The market', 0.5, 2, 'am'],
    ['GRN', 'Grain bins', 0.5, 1], ['BER', 'Beer for the ancestors', 0.5, 1, 'pm'], ['DRM', 'Mbira and drums', 0.5, 1, 'pm'],
  ],
  craft: [
    ['GLD', 'Goldsmiths', 0.5, 2], ['IRN', 'Iron smelting', 0.5, 1], ['CPR', 'Copper wire', 0.5, 1],
    ['SPN', 'Spindle whorls', 0.5, 2], ['STN', 'Dressing granite blocks', 0.5, 1],
  ],
  trade: [
    ['PRC', 'Chinese porcelain', 0.5, 2], ['BDS', 'Glass beads', 0.5, 2], ['CLT', 'Cloth from the coast', 0.5, 2],
    ['IVR', 'Ivory', 0.5, 2], ['CTL', 'The king\'s cattle', 0.5, 1, 'am'], ['TRB', 'Tribute from the chiefs', 0.5, 2],
  ],
  spirit: [
    ['SPR', 'Spirit mediums', 0.5, 2], ['RAN', 'A rain ceremony', 0.5, 2], ['ANC', 'The ancestors\' shrine', 0.5, 2],
    ['NGT', 'Night by the fire', 0.5, 1, 'pm'], ['VEW', 'The view from the hilltop', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['GMR', 'The goldfields', 1, 2], ['SVE', 'The Save river', 1, 2],
    ['MAP', 'Mapungubwe\'s old hill', 1, 2], ['CTP', 'The cattle posts', 1, 2], ['RCK', 'Rock art shelters', 1, 2], ['MTP', 'The Matopos hills', 1, 2],
  ],
  mut: [['MUT', 'Lake Mutirikwi\'s valley', 0.5, 1]],
  kym: [['KYM', 'The Kyle hills', 0.5, 2]],
  transport: [
    ['$PTR', 'A porter', 0.5, 2], ['$CTL', 'Ox drovers', 0.5, 1], ['$CNO', 'A river canoe', 0.5, 1],
  ],
};

export const links = [
  ['ASC', 'GRN'], ['EEN', 'DAG'], ['ECH', 'VEW'], ['EEN', 'RAN'], ['DRM', 'ROY'], ['MKT', 'GEN'], ['MKT', 'SPN'],
  ['DAG', 'GLD'], ['MKT', 'CLT'], ['VLY', 'BDS'], ['ROY', 'NGT'], ['GEN', 'RAN'], ['SPN', 'BDS'], ['GLD', 'IVR'],
  ['$PTR', 'WEN'], ['$PTR', 'PRC'], ['$PTR', 'GMR'], ['$PTR', 'RCK'], ['$PTR', 'KYM'], ['$CTL', 'CTP'], ['$CTL', 'MAP'],
  ['$CTL', 'MTP'], ['$CTL', 'MKT'], ['$CNO', 'SVE'], ['$CNO', 'MUT'], ['$CNO', 'MAP'], ['$CNO', 'BER'], ['MUT', 'KYM'],
  ['SVE', 'MUT'], ['CTP', 'CTL'], ['GMR', 'GLD'], ['MTP', 'RCK'], ['MUT', 'VLY'], ['KYM', 'VEW'],
  // retune: transport lines and new links
  ['HLL', 'VEW'], ['MKT', 'BDS'], ['VLY', 'NGT'], ['HLL', 'PRC'], ['MKT', 'IVR'], ['BRD', 'SPR'], ['EEN', 'SPR'],
  ['BRD', 'ANC'], ['WEN', 'PRC'], ['VLY', 'CLT'], ['BRD', 'RAN'], ['DAG', 'NGT'],
  // retune: transport lines and new links
  ['RCK', 'ECH'], ['MTP', 'CTL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
