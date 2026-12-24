// Timbuktu (1510) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under the Mali Empire's lands, by then ruled by Songhai. Not balanced yet.
// Timbuktu under the Songhai askia Muhammad, when Leo Africanus visited: the Djinguereber and Sankore mosques, scholars
// and their book collections, salt from Taghaza and gold from the south, and the port at Kabara on the Niger.
// Source: Leo Africanus, Description of Africa; the Tarikh al-Sudan.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Timbuktu1510Deck',
  title: 'Timbuktu',
  tripDays: 5,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.2 (mean 0.89, 1.9% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1510,
};

export const areas = {
  djinguereber: [
    ['DJG', 'The Djinguereber mosque', 0.5, 1], ['FRY', 'Friday prayers', 0.5, 1, 'am'], ['MSA', 'Mansa Musa\'s minaret', 0.5, 1],
    ['PLS', 'Replastering the mosque', 0.5, 1], ['IMM', 'The imam\'s house', 0.5, 2],
  ],
  sankore: [
    ['SNK', 'The Sankore mosque', 0.5, 1], ['SCH', 'Scholars teaching', 0.5, 1, 'am'], ['LBR', 'A family library', 0.5, 2],
    ['CPY', 'Copying manuscripts', 0.5, 2], ['AST', 'Astronomy texts', 0.5, 2], ['QDI', 'The qadi\'s court', 0.5, 2],
  ],
  market: [
    ['MKT', 'The great market', 0.5, 1, 'am'], ['SLT', 'Salt slabs from Taghaza', 0.5, 2], ['GLD', 'Gold dust from the south', 0.5, 2],
    ['BKS', 'Books sold for more than any goods', 0.5, 2], ['CLT', 'Cloth from the Maghreb', 0.5, 2], ['KOL', 'Kola nuts', 0.5, 2],
  ],
  quarters: [
    ['SDY', 'The Sidi Yahya mosque', 0.5, 2], ['HSE', 'Mud brick houses', 0.5, 2], ['WEV', 'Weavers', 0.5, 2],
    ['TLR', 'Tailors\' workshops', 0.5, 1], ['MSC', 'Musicians', 0.5, 2, 'pm'], ['GRT', 'A griot', 0.5, 2, 'pm'],
  ],
  palace: [
    ['PAL', 'The governor\'s palace', 0.5, 1], ['AUD', 'The askia\'s governor', 0.5, 1, 'am'], ['GRD', 'The guards', 0.5, 1],
    ['LEO', 'Leo Africanus\'s visit', 0.5, 1], ['FST', 'A feast', 0.5, 1, 'pm'],
  ],
  edges: [
    ['WEL', 'The wells', 0.5, 2], ['DUN', 'The dunes', 0.5, 2, 'pm'], ['TRG', 'Tuareg camps', 0.5, 1],
    ['CML', 'The camel market', 0.5, 2], ['GRV', 'The Three Hundred and Thirty-three Saints\' tombs', 0.5, 2],
  ],
  dayTrips: [
    ['NGR', 'The Niger', 1, 2], ['FGB', 'Lake Faguibine', 1, 2], ['ARW', 'Araouane', 1, 2],
    ['DRE', 'Diré', 1, 2], ['GND', 'Goundam', 1, 2], ['TSK', 'The Tosaye narrows', 1, 2], ['SWT', 'The swamps of the inland delta', 1, 2],
  ],
  kbr: [['KBR', 'Kabara port', 0.5, 2]],
  transport: [
    ['$CNO', 'A pirogue', 0.5, 2], ['$CML', 'A camel', 0.5, 1], ['$DNK', 'A donkey', 0.5, 1],
  ],
};

export const links = [
  ['IMM', 'BKS'], ['FRY', 'CLT'], ['IMM', 'WEV'], ['FRY', 'SDY'], ['LBR', 'KOL'], ['QDI', 'SLT'], ['QDI', 'GRT'],
  ['LBR', 'HSE'], ['CLT', 'LEO'], ['BKS', 'FST'], ['WEV', 'WEL'], ['SDY', 'GRV'], ['AUD', 'FRY'], ['PAL', 'IMM'],
  ['BKS', 'WEL'], ['CLT', 'GRV'], ['$CNO', 'KBR'], ['$CNO', 'NGR'], ['$CNO', 'DRE'], ['$CNO', 'TSK'], ['$CNO', 'SWT'],
  ['$CML', 'WEL'], ['$CML', 'ARW'], ['$CML', 'GND'], ['$CML', 'FGB'], ['$DNK', 'CLT'], ['$DNK', 'KBR'], ['$DNK', 'SDY'],
  ['KBR', 'NGR'], ['FGB', 'GND'], ['SWT', 'DRE'], ['WEL', 'KBR'], ['KBR', 'MKT'],
  // retune: transport lines and new links
  ['SLT', 'MSC'], ['SLT', 'GRT'], ['BKS', 'MSC'], ['MKT', 'MSC'], ['MKT', 'GRT'], ['BKS', 'GRT'], ['KOL', 'GRT'],
  ['SLT', 'HSE'], ['GLD', 'GRT'], ['GLD', 'MSC'], ['CLT', 'MSC'], ['KOL', 'MSC'],
  // retune: transport lines and new links
  ['FGB', 'DUN'], ['ARW', 'CML'], ['DRE', 'KBR'], ['GND', 'DUN'], ['TSK', 'KBR'], ['SWT', 'KBR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
