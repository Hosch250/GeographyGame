// Samarkand (1404) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Timur's capital in his last autumn, when the Castilian envoy Clavijo saw it: the Bibi-Khanym mosque going up, garden
// palaces and tent feasts outside the walls, and craftsmen brought from every city Timur had taken.
// Source: Ruy González de Clavijo, Embassy to Tamerlane.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Samarkand1404Deck',
  title: 'Samarkand',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.22, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1404,
};

export const areas = {
  citadel: [
    ['KSK', 'The Kök Saray', 0.5, 4], ['BST', 'The Bustan Saray', 0.5, 4], ['TRS', 'The treasury', 0.5, 4],
    ['AUD', 'An audience with Timur', 0.5, 3, 'am'], ['ARM', 'The armourers', 0.5, 4],
  ],
  bibiKhanym: [
    ['BBK', 'The Bibi-Khanym mosque', 0.5, 4], ['ELE', 'Elephants hauling stone', 0.5, 4], ['DOM', 'The great blue dome', 0.5, 4],
    ['QRN', 'The giant Quran stand', 0.5, 4], ['MDR', 'The madrasa of Bibi-Khanym', 0.5, 3],
  ],
  bazaar: [
    ['SYB', 'The Siyob bazaar', 0.5, 4, 'am'], ['TIM', 'The new covered market street', 0.5, 4], ['PPR', 'Samarkand paper', 0.5, 4],
    ['SLK', 'The silk weavers', 0.5, 4], ['MLN', 'Melons and grapes', 0.5, 4], ['CRV', 'A caravanserai', 0.5, 4],
  ],
  tombs: [
    ['SHZ', 'The Shah-i-Zinda tombs', 0.5, 4], ['QSM', 'The shrine of Qusam ibn Abbas', 0.5, 4], ['GUR', 'The Gur-e Amir', 0.5, 4],
    ['TIL', 'Tilework workshops', 0.5, 4], ['AFR', 'Afrasiab\'s old city', 0.5, 4],
  ],
  gardens: [
    ['DLK', 'The Dilkusha garden', 0.5, 4], ['BAG', 'The Garden of Paradise', 0.5, 4], ['NQS', 'The Bagh-i Naqsh-i Jahan', 0.5, 3],
    ['TNT', 'A feast in Timur\'s tents', 0.5, 4, 'pm'], ['WIN', 'Wine from gold cups', 0.5, 4, 'pm'], ['CLV', 'Clavijo\'s embassy', 0.5, 4],
  ],
  meadow: [
    ['KNG', 'The Kan-i Gil meadow', 0.5, 4], ['WED', 'A royal wedding', 0.5, 2, 'pm'], ['PLO', 'A polo match', 0.5, 4],
    ['JUG', 'Jugglers and acrobats', 0.5, 4], ['HRS', 'Horse races', 0.5, 4], ['ENV', 'Envoys from Ming China', 0.5, 4],
  ],
  dayTrips: [
    ['SHR', 'Shahrisabz', 1, 3], ['AKS', 'The Ak-Saray palace', 1, 4], ['BKH', 'Bukhara', 1, 3], ['ZRF', 'The Zarafshan valley', 1, 4],
    ['URG', 'Urgut\'s plane trees', 1, 3], ['PNJ', 'Panjakent', 1, 4], ['CHP', 'Chupan-Ata hill', 1, 3],
    ['DRG', 'The Dargom canal', 1, 3],
  ],
  transport: [
    ['$HRS', 'A Turkmen horse', 0.5, 4], ['$CML', 'A Bactrian camel', 0.5, 4], ['$ARB', 'An arba cart', 0.5, 4],
  ],
};

export const links = [
  ['citadel', 'bazaar'], ['citadel', 'tombs'], ['bibiKhanym', 'bazaar'], ['bibiKhanym', 'tombs'], ['bazaar', 'gardens'],
  ['gardens', 'meadow'], ['tombs', 'gardens'],
  ['$HRS', 'meadow'], ['$HRS', 'SHR'], ['$HRS', 'AKS'], ['$HRS', 'URG'], ['$HRS', 'CHP'], ['$CML', 'bazaar'], ['$CML', 'BKH'],
  ['$CML', 'PNJ'], ['$CML', 'ZRF'], ['$ARB', 'gardens'], ['$ARB', 'DRG'], ['$ARB', 'citadel'], ['$ARB', 'ZRF'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
