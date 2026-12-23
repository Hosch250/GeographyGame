// Baghdad (800) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Harun al-Rashid's Round City and the boom around it: the caliph's palace under the Green Dome, the paper mills, the
// scholars who would become the House of Wisdom, the Karkh markets and boats on the Tigris.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Baghdad800Deck',
  title: 'Baghdad',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.2 (mean 0.18, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 800,
};

export const areas = {
  roundCity: [
    ['GDM', 'The Green Dome palace', 0.5, 2], ['MSQ', 'The great mosque of al-Mansur', 0.5, 4], ['KHR', 'The Khurasan gate', 0.5, 4],
    ['KUF', 'The Kufa gate', 0.5, 4], ['WAL', 'The double walls', 0.5, 3], ['AUD', 'An audience with Harun al-Rashid', 0.5, 4, 'am'],
  ],
  scholars: [
    ['KHZ', 'The caliph\'s library', 0.5, 4], ['TRN', 'Translators of Greek', 0.5, 4], ['PPR', 'The paper mills', 0.5, 4],
    ['MTH', 'The astronomers and mathematicians', 0.5, 4], ['WRK', 'The booksellers\' street', 0.5, 4], ['MED', 'A hospital', 0.5, 4],
  ],
  karkh: [
    ['KRK', 'The Karkh market', 0.5, 3, 'am'], ['SPC', 'Spice merchants', 0.5, 4], ['SLK', 'Silk from China', 0.5, 4],
    ['BNK', 'Money changers', 0.5, 4], ['PFM', 'Perfumers', 0.5, 4], ['BAK', 'Bakers\' ovens', 0.5, 4],
  ],
  tigris: [
    ['TGR', 'The Tigris quays', 0.5, 4], ['BRG', 'The bridge of boats', 0.5, 4], ['SHP', 'Ships from Basra', 0.5, 4],
    ['RSF', 'Rusafa', 0.5, 4], ['QSR', 'The Khuld palace', 0.5, 4],
  ],
  pleasures: [
    ['MSC', 'Musicians at court', 0.5, 4, 'pm'], ['POE', 'Abu Nuwas reciting', 0.5, 4, 'pm'], ['CHS', 'A game of chess', 0.5, 4],
    ['HMM', 'A hammam', 0.5, 4], ['PLO', 'Polo on the maidan', 0.5, 4], ['STY', 'Storytellers of the Thousand and One Nights', 0.5, 4, 'pm'],
  ],
  harbiyya: [
    ['HRB', 'The Harbiyya quarter', 0.5, 4], ['QRY', 'The Quraysh cemetery', 0.5, 4], ['BRM', 'The Barmakid palaces', 0.5, 4],
    ['GRD', 'Palace gardens', 0.5, 4], ['CNL', 'The Sarat canal', 0.5, 4],
  ],
  dayTrips: [
    ['CTS', 'Ctesiphon\'s arch', 1, 4], ['KFA', 'Kufa', 1, 3], ['RQA', 'Raqqa, the summer court', 1, 3], ['BAB', 'The ruins of Babylon', 1, 4],
    ['KRB', 'Karbala', 1, 3], ['ANB', 'Anbar', 1, 4], ['DIR', 'A Christian monastery\'s wine', 1, 4], ['NHR', 'The Nahrawan canal', 1, 3],
  ],
  transport: [
    ['$ZAW', 'A zawraq river boat', 0.5, 4], ['$DNK', 'A donkey', 0.5, 4], ['$HRS', 'A barid post horse', 0.5, 4],
  ],
};

export const links = [
  ['roundCity', 'scholars'], ['roundCity', 'karkh'], ['roundCity', 'harbiyya'], ['karkh', 'tigris'], ['tigris', 'pleasures'],
  ['scholars', 'karkh'], ['pleasures', 'roundCity'], ['harbiyya', 'tigris'],
  ['$ZAW', 'tigris'], ['$ZAW', 'CTS'], ['$ZAW', 'NHR'], ['$ZAW', 'DIR'], ['$DNK', 'karkh'], ['$DNK', 'harbiyya'], ['$DNK', 'BAB'],
  ['$DNK', 'KRB'], ['$DNK', 'ANB'], ['$HRS', 'roundCity'], ['$HRS', 'KFA'], ['$HRS', 'RQA'], ['$HRS', 'ANB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
