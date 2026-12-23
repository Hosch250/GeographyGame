// Timbuktu (1510) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under the Mali Empire's lands, by then ruled by Songhai. Not balanced yet.
// Timbuktu under the Songhai askia Muhammad, when Leo Africanus visited: the Djinguereber and Sankore mosques, scholars
// and their book collections, salt from Taghaza and gold from the south, and the port at Kabara on the Niger.
// Source: Leo Africanus, Description of Africa; the Tarikh al-Sudan.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Timbuktu1510Deck',
  title: 'Timbuktu',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.1 (mean 0.10, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1510,
};

export const areas = {
  djinguereber: [
    ['DJG', 'The Djinguereber mosque', 0.5, 3], ['FRY', 'Friday prayers', 0.5, 2, 'am'], ['MSA', 'Mansa Musa\'s minaret', 0.5, 3],
    ['PLS', 'Replastering the mosque', 0.5, 3], ['IMM', 'The imam\'s house', 0.5, 3],
  ],
  sankore: [
    ['SNK', 'The Sankore mosque', 0.5, 2], ['SCH', 'Scholars teaching', 0.5, 2, 'am'], ['LBR', 'A family library', 0.5, 3],
    ['CPY', 'Copying manuscripts', 0.5, 3], ['AST', 'Astronomy texts', 0.5, 3], ['QDI', 'The qadi\'s court', 0.5, 3],
  ],
  market: [
    ['MKT', 'The great market', 0.5, 2, 'am'], ['SLT', 'Salt slabs from Taghaza', 0.5, 3], ['GLD', 'Gold dust from the south', 0.5, 3],
    ['BKS', 'Books sold for more than any goods', 0.5, 3], ['CLT', 'Cloth from the Maghreb', 0.5, 3], ['KOL', 'Kola nuts', 0.5, 3],
  ],
  quarters: [
    ['SDY', 'The Sidi Yahya mosque', 0.5, 3], ['HSE', 'Mud brick houses', 0.5, 3], ['WEV', 'Weavers', 0.5, 3],
    ['TLR', 'Tailors\' workshops', 0.5, 3], ['MSC', 'Musicians', 0.5, 2, 'pm'], ['GRT', 'A griot', 0.5, 2, 'pm'],
  ],
  palace: [
    ['PAL', 'The governor\'s palace', 0.5, 2], ['AUD', 'The askia\'s governor', 0.5, 2, 'am'], ['GRD', 'The guards', 0.5, 2],
    ['LEO', 'Leo Africanus\'s visit', 0.5, 2], ['FST', 'A feast', 0.5, 1, 'pm'],
  ],
  edges: [
    ['WEL', 'The wells', 0.5, 2], ['DUN', 'The dunes', 0.5, 2, 'pm'], ['TRG', 'Tuareg camps', 0.5, 3],
    ['CML', 'The camel market', 0.5, 3], ['GRV', 'The Three Hundred and Thirty-three Saints\' tombs', 0.5, 3],
  ],
  dayTrips: [
    ['KBR', 'Kabara port', 1, 2], ['NGR', 'The Niger', 1, 2], ['FGB', 'Lake Faguibine', 1, 2], ['ARW', 'Araouane', 1, 2],
    ['DRE', 'Diré', 1, 2], ['GND', 'Goundam', 1, 2], ['TSK', 'The Tosaye narrows', 1, 2], ['SWT', 'The swamps of the inland delta', 1, 1],
  ],
  transport: [
    ['$CNO', 'A pirogue', 0.5, 1], ['$CML', 'A camel', 0.5, 2], ['$DNK', 'A donkey', 0.5, 2],
  ],
};

export const links = [
  ['djinguereber', 'market'], ['djinguereber', 'quarters'], ['sankore', 'market'], ['sankore', 'quarters'], ['market', 'palace'],
  ['quarters', 'edges'], ['palace', 'djinguereber'], ['market', 'edges'],
  ['$CNO', 'KBR'], ['$CNO', 'NGR'], ['$CNO', 'DRE'], ['$CNO', 'TSK'], ['$CNO', 'SWT'], ['$CML', 'edges'], ['$CML', 'ARW'],
  ['$CML', 'GND'], ['$CML', 'FGB'], ['$DNK', 'market'], ['$DNK', 'KBR'], ['$DNK', 'quarters'],
  ['KBR', 'NGR'], ['FGB', 'GND'], ['SWT', 'DRE'], ['KBR', 'edges'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
