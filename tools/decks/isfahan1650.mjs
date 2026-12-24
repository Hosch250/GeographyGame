// Isfahan (1650) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// "Isfahan is half the world": the Safavid capital under Shah Abbas II, with the great square, its mosques and
// palace, the Chahar Bagh avenue, the bridges on the Zayanderud and the Armenian quarter of New Julfa.
// Sources: Jean Chardin and Jean-Baptiste Tavernier, who both lived there.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Isfahan1650Deck',
  title: 'Isfahan',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.96, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1650,
};

export const areas = {
  maydan: [
    ['NQJ', 'The Naqsh-e Jahan square', 0.5, 2], ['PLO', 'Polo on the square', 0.5, 1, 'pm'], ['SHM', 'The Shah mosque', 0.5, 2],
    ['LTF', 'The Sheikh Lotfollah mosque', 0.5, 2], ['ALQ', 'The Ali Qapu palace', 0.5, 2], ['MSC', 'The music room', 0.5, 2],
  ],
  bazaar: [
    ['QSR', 'The Qeysariyeh gate', 0.5, 2], ['BZR', 'The grand bazaar', 0.5, 1, 'am'], ['CRP', 'Carpet weavers', 0.5, 2],
    ['CPR', 'The coppersmiths', 0.5, 2], ['CRV', 'Caravanserais', 0.5, 2], ['PRT', 'Block printers of textiles', 0.5, 2],
  ],
  palaces: [
    ['CHS', 'The Chehel Sotun', 0.5, 1], ['AUD', 'An audience with Shah Abbas II', 0.5, 1, 'am'], ['HST', 'The Hasht Behesht', 0.5, 1],
    ['GRD', 'The Bagh-e Bolbol', 0.5, 1], ['FST', 'A royal banquet', 0.5, 1, 'pm'],
  ],
  chaharBagh: [
    ['CHB', 'The Chahar Bagh avenue', 0.5, 2], ['COF', 'A coffeehouse', 0.5, 1, 'pm'], ['MDR', 'The madrasa gardens', 0.5, 2],
    ['POE', 'Poets in the gardens', 0.5, 1, 'pm'], ['PGN', 'The pigeon towers', 0.5, 1],
  ],
  river: [
    ['SSP', 'The Si-o-se Pol', 0.5, 2], ['KHJ', 'The Khaju bridge', 0.5, 1], ['ZYR', 'The Zayanderud', 0.5, 1],
    ['ABP', 'The water festival', 0.5, 2], ['TEA', 'Tea under the arches', 0.5, 1, 'pm'],
  ],
  old: [
    ['JMQ', 'The Friday mosque', 0.5, 2], ['OLD', 'The old maydan', 0.5, 2], ['HMM', 'A hammam', 0.5, 2],
    ['MNR', 'The shaking minarets', 0.5, 2], ['ZRT', 'The fire temple hill', 0.5, 2],
    ['HRV', 'The Harun Vilayat shrine', 0.5, 2],
    ['ALM', 'The Ali mosque and minaret', 0.5, 2],
    ['DIM', 'The Darb-e Imam', 0.5, 2],
  ],
  julfa: [
    ['JLF', 'New Julfa', 0.5, 1], ['VNK', 'The Vank cathedral', 0.5, 1], ['ARM', 'Armenian silk merchants', 0.5, 2],
    ['EUR', 'European traders', 0.5, 2], ['WIN', 'Julfa wine', 0.5, 1, 'pm'],
    ['BTL', 'The Bethlehem church', 0.5, 1],
  ],
  dayTrips: [
    ['KSH', 'Kashan\'s Fin garden', 1, 2], ['NTN', 'Natanz', 1, 2], ['PSR', 'The Shah\'s hunting park', 1, 2], ['QHR', 'Qohrud', 1, 2],
    ['ABY', 'Abyaneh', 1, 2], ['GVR', 'Gavkhuni marsh', 1, 2], ['ATS', 'The slopes of Kuh-e Soffeh', 1, 2], 
  ],
  south: [
    ['SHB', 'The Shahrestan bridge', 0.5, 1],
    ['HZJ', 'The Hezar Jarib garden', 0.5, 2],
    ['TKF', 'The Takht-e Fulad cemetery', 0.5, 2],
  ],
  frh: [['FRH', 'The Saadatabad gardens', 0.5, 1]],
  transport: [
    ['$HRS', 'A horse', 0.5, 2], ['$MUL', 'A mule litter', 0.5, 1], ['$CML', 'A camel caravan', 0.5, 2],
  ],
};

export const links = [
  ['NQJ', 'QSR'], ['PLO', 'CRV'], ['MSC', 'AUD'], ['ALQ', 'CHS'], ['GRD', 'MDR'], ['HST', 'COF'], ['CHB', 'ABP'],
  ['POE', 'SSP'], ['ABP', 'ARM'], ['SSP', 'WIN'], ['BZR', 'ALM'], ['PRT', 'HRV'], ['SHM', 'MDR'], ['ALQ', 'COF'],
  ['$HRS', 'PSR'], ['$HRS', 'ATS'], ['$HRS', 'FRH'], ['$HRS', 'SHM'], ['$HRS', 'EUR'], ['$MUL', 'QHR'], ['$MUL', 'ABY'],
  ['$MUL', 'NTN'], ['$MUL', 'JMQ'], ['$CML', 'CRV'], ['$CML', 'KSH'], ['$CML', 'GVR'], ['$CML', 'NTN'], ['TKF', 'ZYR'],
  ['HZJ', 'KHJ'], ['HZJ', 'PGN'], ['TKF', 'CHB'], ['SHB', '$CML'], ['HZJ', 'PSR'],
  // retune: transport lines and new links
  ['ALQ', 'EUR'], ['MSC', 'EUR'], ['SHM', 'EUR'], ['NQJ', 'CPR'], ['NQJ', 'CRV'], ['PLO', 'EUR'], ['HST', 'MDR'],
  ['PLO', 'QSR'], ['CHB', 'SSP'], ['LTF', 'EUR'], ['NQJ', 'CRP'], ['LTF', 'CRV'],
  // retune: transport lines and new links
  ['KSH', 'JMQ'], ['QHR', 'DIM'], ['ABY', 'HRV'], ['GVR', 'SHB'], ['ATS', 'TKF'], ['NTN', 'ALM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
