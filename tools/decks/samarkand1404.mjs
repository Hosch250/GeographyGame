// Samarkand (1404) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Timur's capital in his last autumn, when the Castilian envoy Clavijo saw it: the Bibi-Khanym mosque going up, garden
// palaces and tent feasts outside the walls, and craftsmen brought from every city Timur had taken.
// Source: Ruy González de Clavijo, Embassy to Tamerlane.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Samarkand1404Deck',
  title: 'Samarkand',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.89, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1404,
};

export const areas = {
  citadel: [
    ['KSK', 'The Kök Saray', 0.5, 1], ['BST', 'The Bustan Saray', 0.5, 1], ['TRS', 'The treasury', 0.5, 1],
    ['AUD', 'An audience with Timur', 0.5, 1, 'am'], ['ARM', 'The armourers', 0.5, 2],
  ],
  bibiKhanym: [
    ['BBK', 'The Bibi-Khanym mosque', 0.5, 1], ['ELE', 'Elephants hauling stone', 0.5, 1], ['DOM', 'The great blue dome', 0.5, 1],
    ['QRN', 'The giant Quran stand', 0.5, 1], ['MDR', 'The madrasa of Bibi-Khanym', 0.5, 2],
  ],
  bazaar: [
    ['SYB', 'The Siyob bazaar', 0.5, 1, 'am'], ['TIM', 'The new covered market street', 0.5, 1], ['PPR', 'Samarkand paper', 0.5, 1],
    ['SLK', 'The silk weavers', 0.5, 2], ['MLN', 'Melons and grapes', 0.5, 2], ['CRV', 'A caravanserai', 0.5, 2],
    ['RGS', 'The Registan square', 0.5, 2],
  ],
  tombs: [
    ['SHZ', 'The Shah-i-Zinda tombs', 0.5, 2], ['QSM', 'The shrine of Qusam ibn Abbas', 0.5, 2], ['GUR', 'The Gur-e Amir', 0.5, 2],
    ['TIL', 'Tilework workshops', 0.5, 2], ['AFR', 'Afrasiab\'s old city', 0.5, 2],
    ['RUH', 'The Ruhabad mausoleum', 0.5, 2],
    ['KAD', 'The Khoja Abdi Darun shrine', 0.5, 1],
    ['KDN', 'The tomb of Daniel', 0.5, 2],
  ],
  gardens: [
    ['DLK', 'The Dilkusha garden', 0.5, 1], ['BAG', 'The Garden of Paradise', 0.5, 1], ['NQS', 'The Bagh-i Naqsh-i Jahan', 0.5, 2],
    ['TNT', 'A feast in Timur\'s tents', 0.5, 1, 'pm'], ['WIN', 'Wine from gold cups', 0.5, 1, 'pm'], ['CLV', 'Clavijo\'s embassy', 0.5, 2],
    ['BCH', 'The Bagh-i Chinar', 0.5, 1],
    ['BSM', 'The Bagh-i Shimal', 0.5, 1],
    ['BDW', 'The Bagh-i Dawlatabad', 0.5, 1],
  ],
  meadow: [
    ['KNG', 'The Kan-i Gil meadow', 0.5, 2], ['WED', 'A royal wedding', 0.5, 1, 'pm'], ['PLO', 'A polo match', 0.5, 1],
    ['JUG', 'Jugglers and acrobats', 0.5, 1], ['HRS', 'Horse races', 0.5, 1], ['ENV', 'Envoys from Ming China', 0.5, 2],
  ],
  dayTrips: [
    ['SHR', 'Shahrisabz', 1, 2], ['AKS', 'The Ak-Saray palace', 1, 2], ['BKH', 'Bukhara', 1, 1], ['ZRF', 'The Zarafshan valley', 1, 1],
    ['URG', 'Urgut\'s plane trees', 1, 1], ['PNJ', 'Panjakent', 1, 1], 
  ],
  shahrisabzTown: [
    ['DSA', 'The Dorus Saodat at Shahrisabz', 0.5, 1],
  ],
  bukharaTown: [
    ['KAL', 'The Kalyan minaret', 0.5, 1],
  ],
  drg: [['DRG', 'The Dargom canal', 1, 1]],
  chp: [['CHP', 'Chupan-Ata hill', 1, 1]],
  pass: [
    ['TKP', 'The Takhtakaracha pass', 0.5, 1],
  ],
  transport: [
    ['$HRS', 'A Turkmen horse', 0.5, 1], ['$CML', 'A Bactrian camel', 0.5, 1], ['$ARB', 'An arba cart', 0.5, 1],
  ],
};

export const links = [
  ['TRS', 'SLK'], ['ARM', 'RGS'], ['ARM', 'GUR'], ['TRS', 'RUH'], ['DOM', 'MLN'], ['BBK', 'SYB'], ['MDR', 'SHZ'],
  ['DOM', 'QSM'], ['RGS', 'CLV'], ['SLK', 'NQS'], ['CLV', 'ENV'], ['WIN', 'JUG'], ['GUR', 'CLV'], ['RUH', 'NQS'],
  ['$HRS', 'WED'], ['$HRS', 'SHR'], ['$HRS', 'AKS'], ['$HRS', 'URG'], ['$HRS', 'CHP'], ['$CML', 'CRV'], ['$CML', 'BKH'],
  ['$CML', 'PNJ'], ['$CML', 'ZRF'], ['$ARB', 'TNT'], ['$ARB', 'DRG'], ['$ARB', 'ARM'], ['$ARB', 'ZRF'], ['DSA', 'SHR'],
  ['DSA', 'AKS'], ['DSA', '$HRS'], ['KAL', 'BKH'], ['KAL', '$CML'], ['KDN', 'AFR'],
  // retune: transport lines and new links
  ['KSK', 'ENV'], ['AUD', 'ENV'], ['TRS', 'ENV'], ['ARM', 'ENV'], ['BBK', 'MLN'], ['QRN', 'MLN'], ['BST', 'ENV'],
  ['MDR', 'MLN'], ['DOM', 'SYB'], ['ELE', 'MLN'], ['QRN', 'SYB'], ['MDR', 'SYB'],
  // retune: transport lines and new links
  ['DRG', 'KNG'], ['CHP', 'AFR'], ['CHP', 'KDN'],
  // retune: transport lines and new links
  ['PPR', 'SHZ'], ['ELE', 'SYB'], ['ELE', 'TIM'], ['PPR', 'QSM'], ['QRN', 'TIM'], ['MDR', 'TIM'], ['SLK', 'TIL'],
  ['BBK', 'TIM'], ['DOM', 'TIM'], ['ARM', 'CLV'],
  // retune: transport lines and new links
  ['TKP', 'SHR'], ['TKP', 'AKS'], ['TKP', 'DSA'], ['TKP', 'KNG'], ['TKP', '$HRS'], ['URG', 'KNG'], ['PNJ', 'DRG'],
  // retune: transport lines and new links
  ['MDR', 'CRV'], ['RGS', 'TIL'], ['ELE', 'CRV'], ['QRN', 'CRV'], ['ELE', 'SLK'], ['BBK', 'CRV'], ['AUD', 'CLV'],
  ['TRS', 'CLV'], ['QRN', 'SLK'], ['RGS', 'RUH'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['PPR', 'SHZ'], ['ELE', 'SYB'], ['ELE', 'TIM'], ['PPR', 'QSM'], ['QRN', 'TIM'], ['MDR', 'TIM'], ['SLK', 'TIL'], ['BBK', 'TIM'],
  ['DOM', 'TIM'], ['ARM', 'CLV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
