// Baghdad (800) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Harun al-Rashid's Round City and the boom around it: the caliph's palace under the Green Dome, the paper mills, the
// scholars who would become the House of Wisdom, the Karkh markets and boats on the Tigris.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Baghdad800Deck',
  title: 'Baghdad',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.18, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 800,
};

export const areas = {
  roundCity: [
    ['GDM', 'The Green Dome palace', 0.5, 2], ['MSQ', 'The great mosque of al-Mansur', 0.5, 2], ['KHR', 'The Khurasan gate', 0.5, 2],
    ['KUF', 'The Kufa gate', 0.5, 2], ['WAL', 'The double walls', 0.5, 2], ['AUD', 'An audience with Harun al-Rashid', 0.5, 1, 'am'],
  ],
  scholars: [
    ['KHZ', 'The caliph\'s library', 0.5, 2], ['TRN', 'Translators of Greek', 0.5, 1], ['PPR', 'The paper mills', 0.5, 2],
    ['MTH', 'The astronomers and mathematicians', 0.5, 2], ['WRK', 'The booksellers\' street', 0.5, 2], ['MED', 'A hospital', 0.5, 2],
  ],
  karkh: [
    ['KRK', 'The Karkh market', 0.5, 1, 'am'], ['SPC', 'Spice merchants', 0.5, 2], ['SLK', 'Silk from China', 0.5, 2],
    ['BNK', 'Money changers', 0.5, 2], ['PFM', 'Perfumers', 0.5, 2], ['BAK', 'Bakers\' ovens', 0.5, 2],
    ['DBT', 'The melon house', 0.5, 2],
  ],
  tigris: [
    ['TGR', 'The Tigris quays', 0.5, 2], ['BRG', 'The bridge of boats', 0.5, 1], ['SHP', 'Ships from Basra', 0.5, 1],
    ['RSF', 'Rusafa', 0.5, 2], ['QSR', 'The Khuld palace', 0.5, 2],
  ],
  pleasures: [
    ['MSC', 'Musicians at court', 0.5, 1, 'pm'], ['POE', 'Abu Nuwas reciting', 0.5, 1, 'pm'], ['CHS', 'A game of chess', 0.5, 2],
    ['HMM', 'A hammam', 0.5, 1], ['PLO', 'Polo on the maidan', 0.5, 2], ['STY', 'Storytellers of the Thousand and One Nights', 0.5, 1, 'pm'],
  ],
  harbiyya: [
    ['HRB', 'The Harbiyya quarter', 0.5, 1], ['QRY', 'The Quraysh cemetery', 0.5, 2], ['BRM', 'The Barmakid palaces', 0.5, 1],
    ['GRD', 'Palace gardens', 0.5, 1], ['CNL', 'The Sarat canal', 0.5, 2],
  ],
  dayTrips: [
    ['CTS', 'Ctesiphon\'s arch', 1, 2], ['KFA', 'Kufa', 1, 2], ['RQA', 'Raqqa, the summer court', 1, 2], ['BAB', 'The ruins of Babylon', 1, 2],
    ['KRB', 'Karbala', 1, 2], ['ANB', 'Anbar', 1, 2], ['NHR', 'The Nahrawan canal', 1, 1],
  ],
  northBank: [
    ['SHM', 'The Shammasiyya quarter', 0.5, 1],
    ['BTQ', 'The Bab al-Taq', 0.5, 1],
    ['STH', 'The Tuesday market', 0.5, 1],
  ],
  westGates: [
    ['KDM', 'The tomb of Musa al-Kadhim', 0.5, 1],
    ['SHG', 'The Syria gate', 0.5, 2],
    ['BSG', 'The Basra gate', 0.5, 2],
  ],
  ctesiphonTown: [
    ['SLP', 'The tomb of Salman the Persian', 0.5, 1],
  ],
  dir: [['DIR', 'A Christian monastery\'s wine', 0.5, 1]],
  transport: [
    ['$ZAW', 'A zawraq river boat', 0.5, 2], ['$DNK', 'A donkey', 0.5, 2], ['$HRS', 'A barid post horse', 0.5, 2],
  ],
};

export const links = [
  ['KHR', 'KHZ'], ['MSQ', 'MTH'], ['KUF', 'BAK'], ['AUD', 'SLK'], ['KUF', 'CNL'], ['WAL', 'HRB'], ['BNK', 'SHP'],
  ['SLK', 'TGR'], ['QSR', 'MSC'], ['TGR', 'PLO'], ['WRK', 'BAK'], ['MED', 'BNK'], ['CHS', 'GDM'], ['PLO', 'MSQ'],
  ['GRD', 'RSF'], ['BRM', 'QSR'], ['$ZAW', 'QSR'], ['$ZAW', 'CTS'], ['$ZAW', 'NHR'], ['$ZAW', 'DIR'], ['$DNK', 'BAK'],
  ['$DNK', 'QRY'], ['$DNK', 'BAB'], ['$DNK', 'KRB'], ['$DNK', 'ANB'], ['$HRS', 'WAL'], ['$HRS', 'KFA'], ['$HRS', 'RQA'],
  ['$HRS', 'ANB'], ['BTQ', 'RSF'], ['SHM', 'QSR'], ['BSG', 'KUF'], ['SHG', 'WAL'], ['KDM', 'QRY'], ['BSG', 'CNL'],
  ['SHG', 'ANB'], ['SHG', '$HRS'], ['BAK', 'BSG'], ['BSG', 'KFA'], ['BSG', 'KRB'], ['SLP', 'CTS'], ['SLP', '$ZAW'],
  ['BTQ', 'BRG'], ['DIR', 'SHM'],
  // retune: transport lines and new links
  ['PPR', 'CNL'], ['AUD', 'CHS'], ['BNK', 'STY'], ['MSQ', 'CHS'], ['KRK', 'STY'], ['SLK', 'STY'], ['SPC', 'STY'],
  ['WRK', 'POE'], ['BNK', 'HMM'], ['PFM', 'STY'], ['BAK', 'STY'], ['MED', 'POE'],
  // retune: transport lines and new links
  ['RQA', 'SHG'], ['BAB', 'KUF'], ['NHR', 'SHM'],
  // retune: transport lines and new links
  ['STH', 'BTQ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
