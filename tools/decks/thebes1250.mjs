// Thebes (1250 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Egypt of the Pharaohs. Not balanced yet.
// Waset under Ramesses II: Karnak and Luxor on the east bank, the Ramesseum and the Valley of the Kings on the west,
// the tomb builders' village at Deir el-Medina, and the great festivals that carried the gods between temples.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Thebes1250BCDeck',
  title: 'Thebes',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.28, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -1250,
};

export const areas = {
  karnak: [
    ['KRN', 'Karnak', 0.5, 4], ['HYP', 'The hypostyle hall', 0.5, 4], ['LAK', 'The sacred lake', 0.5, 4],
    ['OBL', 'Hatshepsut\'s obelisks', 0.5, 4], ['MUT', 'The temple of Mut', 0.5, 4], ['PRS', 'Priests at dawn', 0.5, 4, 'am'],
  ],
  luxor: [
    ['LXR', 'Luxor temple', 0.5, 4], ['PYL', 'Ramesses II\'s pylon', 0.5, 4], ['SPH', 'The avenue of sphinxes', 0.5, 4],
    ['OPT', 'The Opet festival', 0.5, 4, 'pm'], ['COL', 'The colossi of the king', 0.5, 4],
  ],
  eastBank: [
    ['QAY', 'The east bank quays', 0.5, 4], ['MKT', 'The market', 0.5, 4, 'am'], ['HSE', 'Mudbrick houses', 0.5, 4],
    ['BRW', 'A brewery', 0.5, 4], ['SCB', 'A scribe\'s school', 0.5, 4], ['BNQ', 'A banquet with lotus flowers', 0.5, 4, 'pm'],
  ],
  westTemples: [
    ['RMS', 'The Ramesseum', 0.5, 4], ['DBH', 'Deir el-Bahari', 0.5, 3], ['MDH', 'Medinet Habu\'s old temple', 0.5, 3],
    ['MEM', 'The Colossi of Memnon', 0.5, 4], ['QRN', 'Gurna', 0.5, 4], ['VAL', 'The Beautiful Festival of the Valley', 0.5, 3, 'pm'],
  ],
  valleys: [
    ['VKG', 'The Valley of the Kings', 0.5, 4], ['SET', 'The tomb of Seti I', 0.5, 4], ['KVS', 'The tomb for Ramesses\'s sons', 0.5, 4],
    ['VQN', 'The Valley of the Queens', 0.5, 4], ['NFR', 'The tomb of Nefertari', 0.5, 4], ['PEK', 'The Peak, al-Qurn', 0.5, 4, 'am'],
  ],
  deirElMedina: [
    ['DMV', 'The workmen\'s village', 0.5, 2], ['OST', 'Ostraca notes and drawings', 0.5, 4], ['TMB', 'The workmen\'s painted tombs', 0.5, 4],
    ['STR', 'A dispute at the village court', 0.5, 4], ['HTH', 'The Hathor shrine', 0.5, 2],
  ],
  dayTrips: [
    ['DND', 'Dendera', 1, 3], ['ABY', 'Abydos', 1, 4], ['ESN', 'Esna', 1, 3], ['EDF', 'Edfu', 1, 3], ['KPT', 'Coptos', 1, 4],
    ['WHM', 'The Wadi Hammamat quarries', 1, 3], ['ARM', 'Armant', 1, 4], ['GBL', 'Gebelein', 1, 3],
  ],
  transport: [
    ['$FRY', 'The west bank ferry', 0.5, 4], ['$BRG', 'A Nile barge', 0.5, 4], ['$DNK', 'A donkey', 0.5, 4],
  ],
};

export const links = [
  ['karnak', 'luxor'], ['karnak', 'eastBank'], ['luxor', 'eastBank'], ['westTemples', 'valleys'], ['westTemples', 'deirElMedina'],
  ['valleys', 'deirElMedina'],
  ['$FRY', 'eastBank'], ['$FRY', 'westTemples'], ['$FRY', 'luxor'], ['$BRG', 'QAY'], ['$BRG', 'DND'], ['$BRG', 'ABY'], ['$BRG', 'ESN'],
  ['$BRG', 'EDF'], ['$BRG', 'ARM'], ['$BRG', 'GBL'], ['$DNK', 'valleys'], ['$DNK', 'deirElMedina'], ['$DNK', 'KPT'], ['$DNK', 'WHM'],
  ['DND', 'KPT'], ['KPT', 'WHM'], ['ESN', 'EDF'], ['ARM', 'GBL'], ['ABY', 'DND'],
  // straight from a half-day place to a day trip, as the balanced decks have
  ['MKT', 'KPT'], ['MDH', 'ARM'], ['QAY', 'DND'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
