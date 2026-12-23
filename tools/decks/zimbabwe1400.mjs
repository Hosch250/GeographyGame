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
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.22, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1400,
};

export const areas = {
  hill: [
    ['HLL', 'The Hill Complex', 0.5, 3], ['WEN', 'The Western Enclosure', 0.5, 3], ['EEN', 'The Eastern Enclosure', 0.5, 3],
    ['BRD', 'The soapstone birds', 0.5, 3], ['ECH', 'The echo cave', 0.5, 3], ['ASC', 'The ancient ascent', 0.5, 3, 'am'],
  ],
  greatEnclosure: [
    ['GEN', 'The Great Enclosure', 0.5, 2], ['TWR', 'The conical tower', 0.5, 3], ['PSG', 'The narrow passage', 0.5, 3],
    ['CHV', 'Chevron patterned walls', 0.5, 3], ['ROY', 'The royal wives\' homes', 0.5, 3],
  ],
  valley: [
    ['VLY', 'The valley ruins', 0.5, 4], ['DAG', 'Daga clay houses', 0.5, 4], ['MKT', 'The market', 0.5, 3, 'am'],
    ['GRN', 'Grain bins', 0.5, 4], ['BER', 'Beer for the ancestors', 0.5, 3, 'pm'], ['DRM', 'Mbira and drums', 0.5, 3, 'pm'],
  ],
  craft: [
    ['GLD', 'Goldsmiths', 0.5, 3], ['IRN', 'Iron smelting', 0.5, 3], ['CPR', 'Copper wire', 0.5, 3],
    ['SPN', 'Spindle whorls', 0.5, 3], ['STN', 'Dressing granite blocks', 0.5, 3],
  ],
  trade: [
    ['PRC', 'Chinese porcelain', 0.5, 3], ['BDS', 'Glass beads', 0.5, 4], ['CLT', 'Cloth from the coast', 0.5, 4],
    ['IVR', 'Ivory', 0.5, 3], ['CTL', 'The king\'s cattle', 0.5, 3, 'am'], ['TRB', 'Tribute from the chiefs', 0.5, 3],
  ],
  spirit: [
    ['SPR', 'Spirit mediums', 0.5, 3], ['RAN', 'A rain ceremony', 0.5, 3], ['ANC', 'The ancestors\' shrine', 0.5, 3],
    ['NGT', 'Night by the fire', 0.5, 3, 'pm'], ['VEW', 'The view from the hilltop', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['MUT', 'Lake Mutirikwi\'s valley', 1, 3], ['KYM', 'The Kyle hills', 1, 3], ['GMR', 'The goldfields', 1, 3], ['SVE', 'The Save river', 1, 3],
    ['MAP', 'Mapungubwe\'s old hill', 1, 3], ['CTP', 'The cattle posts', 1, 4], ['RCK', 'Rock art shelters', 1, 3], ['MTP', 'The Matopos hills', 1, 3],
  ],
  transport: [
    ['$PTR', 'A porter', 0.5, 3], ['$CTL', 'Ox drovers', 0.5, 3], ['$CNO', 'A river canoe', 0.5, 3],
  ],
};

export const links = [
  ['hill', 'valley'], ['hill', 'spirit'], ['valley', 'greatEnclosure'], ['valley', 'craft'], ['valley', 'trade'],
  ['greatEnclosure', 'spirit'], ['craft', 'trade'],
  ['$PTR', 'hill'], ['$PTR', 'trade'], ['$PTR', 'GMR'], ['$PTR', 'RCK'], ['$PTR', 'KYM'], ['$CTL', 'CTP'], ['$CTL', 'MAP'],
  ['$CTL', 'MTP'], ['$CTL', 'valley'], ['$CNO', 'SVE'], ['$CNO', 'MUT'], ['$CNO', 'MAP'],
  ['$CNO', 'valley'], ['MUT', 'KYM'], ['SVE', 'MUT'], ['CTP', 'CTL'], ['GMR', 'GLD'], ['MTP', 'RCK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
