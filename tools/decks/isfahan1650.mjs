// Isfahan (1650) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// "Isfahan is half the world": the Safavid capital under Shah Abbas II, with the great square, its mosques and
// palace, the Chahar Bagh avenue, the bridges on the Zayanderud and the Armenian quarter of New Julfa.
// Sources: Jean Chardin and Jean-Baptiste Tavernier, who both lived there.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Isfahan1650Deck',
  title: 'Isfahan',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.25, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1650,
};

export const areas = {
  maydan: [
    ['NQJ', 'The Naqsh-e Jahan square', 0.5, 4], ['PLO', 'Polo on the square', 0.5, 4, 'pm'], ['SHM', 'The Shah mosque', 0.5, 4],
    ['LTF', 'The Sheikh Lotfollah mosque', 0.5, 4], ['ALQ', 'The Ali Qapu palace', 0.5, 4], ['MSC', 'The music room', 0.5, 4],
  ],
  bazaar: [
    ['QSR', 'The Qeysariyeh gate', 0.5, 4], ['BZR', 'The grand bazaar', 0.5, 4, 'am'], ['CRP', 'Carpet weavers', 0.5, 4],
    ['CPR', 'The coppersmiths', 0.5, 4], ['CRV', 'Caravanserais', 0.5, 4], ['PRT', 'Block printers of textiles', 0.5, 4],
  ],
  palaces: [
    ['CHS', 'The Chehel Sotun', 0.5, 4], ['AUD', 'An audience with Shah Abbas II', 0.5, 4, 'am'], ['HST', 'The Hasht Behesht', 0.5, 4],
    ['GRD', 'The Bagh-e Bolbol', 0.5, 4], ['FST', 'A royal banquet', 0.5, 4, 'pm'],
  ],
  chaharBagh: [
    ['CHB', 'The Chahar Bagh avenue', 0.5, 4], ['COF', 'A coffeehouse', 0.5, 4, 'pm'], ['MDR', 'The madrasa gardens', 0.5, 4],
    ['POE', 'Poets in the gardens', 0.5, 4, 'pm'], ['PGN', 'The pigeon towers', 0.5, 4],
  ],
  river: [
    ['SSP', 'The Si-o-se Pol', 0.5, 4], ['KHJ', 'The Khaju bridge', 0.5, 4], ['ZYR', 'The Zayanderud', 0.5, 4],
    ['ABP', 'The water festival', 0.5, 4], ['TEA', 'Tea under the arches', 0.5, 4, 'pm'],
  ],
  old: [
    ['JMQ', 'The Friday mosque', 0.5, 4], ['OLD', 'The old maydan', 0.5, 4], ['HMM', 'A hammam', 0.5, 4],
    ['MNR', 'The shaking minarets', 0.5, 4], ['ZRT', 'The fire temple hill', 0.5, 4],
  ],
  julfa: [
    ['JLF', 'New Julfa', 0.5, 4], ['VNK', 'The Vank cathedral', 0.5, 4], ['ARM', 'Armenian silk merchants', 0.5, 4],
    ['EUR', 'European traders', 0.5, 4], ['WIN', 'Julfa wine', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['KSH', 'Kashan\'s Fin garden', 1, 4], ['NTN', 'Natanz', 1, 4], ['PSR', 'The Shah\'s hunting park', 1, 4], ['QHR', 'Qohrud', 1, 4],
    ['ABY', 'Abyaneh', 1, 4], ['GVR', 'Gavkhuni marsh', 1, 4], ['ATS', 'The slopes of Kuh-e Soffeh', 1, 3], ['FRH', 'The Saadatabad gardens', 1, 4],
  ],
  transport: [
    ['$HRS', 'A horse', 0.5, 4], ['$MUL', 'A mule litter', 0.5, 4], ['$CML', 'A camel caravan', 0.5, 4],
  ],
};

export const links = [
  ['maydan', 'bazaar'], ['maydan', 'palaces'], ['palaces', 'chaharBagh'], ['chaharBagh', 'river'], ['river', 'julfa'],
  ['bazaar', 'old'], ['maydan', 'chaharBagh'],
  ['$HRS', 'PSR'], ['$HRS', 'ATS'], ['$HRS', 'FRH'], ['$HRS', 'maydan'], ['$HRS', 'julfa'], ['$MUL', 'QHR'], ['$MUL', 'ABY'],
  ['$MUL', 'NTN'], ['$MUL', 'old'], ['$CML', 'bazaar'], ['$CML', 'KSH'], ['$CML', 'GVR'], ['$CML', 'NTN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
