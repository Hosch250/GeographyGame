// Thebes (1250 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Egypt of the Pharaohs. Not balanced yet.
// Waset under Ramesses II: Karnak and Luxor on the east bank, the Ramesseum and the Valley of the Kings on the west,
// the tomb builders' village at Deir el-Medina, and the great festivals that carried the gods between temples.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Thebes1250BCDeck',
  title: 'Thebes',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.0 (mean 0.95, 1.6% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -1250,
};

export const areas = {
  karnak: [
    ['KRN', 'Karnak', 0.5, 2], ['HYP', 'The hypostyle hall', 0.5, 1], ['LAK', 'The sacred lake', 0.5, 1],
    ['OBL', 'Hatshepsut\'s obelisks', 0.5, 1], ['MUT', 'The temple of Mut', 0.5, 2], ['PRS', 'Priests at dawn', 0.5, 1, 'am'],
    ['PTH', 'The temple of Ptah at Karnak', 0.5, 1],
    ['MNT', 'The Montu precinct', 0.5, 2],
  ],
  luxor: [
    ['LXR', 'Luxor temple', 0.5, 1], ['PYL', 'Ramesses II\'s pylon', 0.5, 1], ['SPH', 'The avenue of sphinxes', 0.5, 2],
    ['OPT', 'The Opet festival', 0.5, 2, 'pm'], ['COL', 'The colossi of the king', 0.5, 1],
  ],
  eastBank: [
    ['QAY', 'The east bank quays', 0.5, 2], ['MKT', 'The market', 0.5, 1, 'am'], ['HSE', 'Mudbrick houses', 0.5, 2],
    ['BRW', 'A brewery', 0.5, 1], ['SCB', 'A scribe\'s school', 0.5, 1], ['BNQ', 'A banquet with lotus flowers', 0.5, 1, 'pm'],
  ],
  westTemples: [
    ['RMS', 'The Ramesseum', 0.5, 2], ['DBH', 'Deir el-Bahari', 0.5, 2], ['MDH', 'Medinet Habu\'s old temple', 0.5, 2],
    ['MEM', 'The Colossi of Memnon', 0.5, 2], ['QRN', 'Gurna', 0.5, 2], ['VAL', 'The Beautiful Festival of the Valley', 0.5, 1, 'pm'],
    ['STQ', 'The temple of Seti I at Qurna', 0.5, 2],
    ['MLQ', 'The Malqata palace', 0.5, 2],
    ['BKH', 'The Birket Habu harbour', 0.5, 2],
    ['AHP', 'The temple of Amenhotep son of Hapu', 0.5, 2],
    ['RKM', 'The tomb of Rekhmire', 0.5, 2],
  ],
  valleys: [
    ['VKG', 'The Valley of the Kings', 0.5, 1], ['SET', 'The tomb of Seti I', 0.5, 1], ['KVS', 'The tomb for Ramesses\'s sons', 0.5, 1],
    ['VQN', 'The Valley of the Queens', 0.5, 1], ['NFR', 'The tomb of Nefertari', 0.5, 1], ['PEK', 'The Peak, al-Qurn', 0.5, 1, 'am'],
  ],
  deirElMedina: [
    ['DMV', 'The workmen\'s village', 0.5, 1], ['OST', 'Ostraca notes and drawings', 0.5, 1], ['TMB', 'The workmen\'s painted tombs', 0.5, 1],
    ['STR', 'A dispute at the village court', 0.5, 1], ['HTH', 'The Hathor shrine', 0.5, 2],
  ],
  dayTrips: [
    ['DND', 'Dendera', 1, 2], ['ABY', 'Abydos', 1, 2], ['ESN', 'Esna', 1, 2], ['EDF', 'Edfu', 1, 2], ['KPT', 'Coptos', 1, 2],
    ['WHM', 'The Wadi Hammamat quarries', 1, 2], ['ARM', 'Armant', 1, 2], ['GBL', 'Gebelein', 1, 2],
    ['TOD', 'Tod', 1, 2],
  ],
  north: [
    ['MDM', 'The temple at Medamud', 0.5, 1],
  ],
  transport: [
    ['$FRY', 'The west bank ferry', 0.5, 1], ['$BRG', 'A Nile barge', 0.5, 2], ['$DNK', 'A donkey', 0.5, 1],
    ['$FRN', 'The northern ferry', 0.5, 1],
    ['$FRS', 'The southern ferry', 0.5, 1],
  ],
};

export const links = [
  ['MUT', 'OPT'], ['KRN', 'SPH'], ['KRN', 'SCB'], ['MUT', 'HSE'], ['SPH', 'BRW'], ['OPT', 'HSE'], ['DBH', 'KVS'],
  ['VAL', 'VKG'], ['MDH', 'STR'], ['RMS', 'HTH'], ['PEK', 'TMB'], ['VQN', 'DMV'], ['$FRY', 'BNQ'], ['$FRY', 'BKH'],
  ['$FRY', 'LXR'], ['$BRG', 'QAY'], ['$BRG', 'DND'], ['$BRG', 'ABY'], ['$BRG', 'ESN'], ['$BRG', 'EDF'], ['$BRG', 'ARM'],
  ['$BRG', 'GBL'], ['$DNK', 'KVS'], ['$DNK', 'HTH'], ['$DNK', 'KPT'], ['$DNK', 'WHM'], ['DND', 'KPT'], ['KPT', 'WHM'],
  ['ESN', 'EDF'], ['ARM', 'GBL'], ['ABY', 'DND'], ['MKT', 'KPT'], ['MDH', 'ARM'], ['QAY', 'DND'], ['MDM', 'MNT'],
  ['MDM', '$DNK'], ['TOD', 'ARM'], ['TOD', '$BRG'],
  // retune: transport lines and new links
  ['OPT', 'BRW'], ['PEK', 'HTH'], ['SPH', 'BNQ'], ['PEK', 'OST'], ['PEK', 'DMV'], ['PEK', 'STR'], ['OPT', 'BNQ'],
  ['OPT', 'MKT'], ['SPH', 'HSE'], ['SPH', 'MKT'],
  // retune: transport lines and new links
  ['ABY', 'QAY'], ['WHM', 'QAY'], ['GBL', 'MLQ'], ['ESN', 'BKH'], ['EDF', 'BKH'], ['TOD', 'MLQ'],
  // retune: transport lines and new links
  ['$FRN', 'KRN'], ['$FRN', 'QAY'], ['$FRN', 'STQ'], ['$FRN', 'QRN'], ['$FRN', 'DBH'], ['$FRS', 'LXR'], ['$FRS', 'MDH'],
  ['$FRS', 'MLQ'], ['$FRS', 'BKH'], ['$FRS', 'MEM'],
  // retune: transport lines and new links
  ['COL', 'BNQ'], ['PYL', 'BNQ'], ['MUT', 'SCB'], ['HYP', 'SCB'], ['DBH', 'VKG'], ['VAL', 'KVS'], ['OBL', 'SCB'],
  ['LXR', 'BNQ'], ['PRS', 'SCB'], ['LAK', 'SCB'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['COL', 'BNQ'], ['PYL', 'BNQ'], ['MUT', 'SCB'], ['HYP', 'SCB'], ['DBH', 'VKG'], ['VAL', 'KVS'], ['OBL', 'SCB'], ['LXR', 'BNQ'],
  ['PRS', 'SCB'], ['LAK', 'SCB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
