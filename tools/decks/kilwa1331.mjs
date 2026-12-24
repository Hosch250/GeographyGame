// Kilwa (1331) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Kilwa Kisiwani the year Ibn Battuta stayed, under Sultan al-Hasan ibn Sulaiman: a coral-stone city that controlled
// the gold trade from Sofala, with the Great Mosque, the vast Husuni Kubwa palace and its own copper coins.
// Sources: Ibn Battuta, the Rihla; the Kilwa Chronicle; Neville Chittick's excavations.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Kilwa1331Deck',
  title: 'Kilwa',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.7 (mean 1.03, 1.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1331,
};

export const areas = {
  greatMosque: [
    ['GMQ', 'The Great Mosque', 0.5, 1], ['DOM', 'The domed extension', 0.5, 1], ['FRY', 'Friday prayers', 0.5, 1, 'am'],
    ['QDI', 'The qadi\'s court', 0.5, 2], ['SCH', 'Quran school', 0.5, 2],
  ],
  husuni: [
    ['HSK', 'Husuni Kubwa', 0.5, 1], ['POL', 'The octagonal pool', 0.5, 2], ['AUD', 'The sultan\'s audience court', 0.5, 1, 'am'],
    ['SLT', 'Sultan al-Hasan, "father of gifts"', 0.5, 1], ['WRH', 'Husuni Ndogo warehouses', 0.5, 2],
  ],
  town: [
    ['HSE', 'Coral stone houses', 0.5, 2], ['MKT', 'The market', 0.5, 1, 'am'], ['MNT', 'Kilwa\'s copper coins', 0.5, 2],
    ['SMM', 'The small domed mosque', 0.5, 2], ['FST', 'A feast of rice and coconut', 0.5, 1, 'pm'], ['POE', 'Swahili poetry', 0.5, 1, 'pm'],
    ['MLM', 'The Malindi mosque', 0.5, 2],
    ['JNG', 'The Jangwani mosque', 0.5, 2],
    ['GHS', 'The Great House', 0.5, 2],
  ],
  harbour: [
    ['DHW', 'Dhows in the harbour', 0.5, 2], ['GLD', 'Gold from Sofala', 0.5, 2], ['IVR', 'Ivory for India', 0.5, 2],
    ['PRC', 'Chinese porcelain', 0.5, 2], ['BDS', 'Glass beads from Gujarat', 0.5, 2], ['CST', 'The customs post', 0.5, 2],
  ],
  shore: [
    ['MNG', 'Mangrove poles', 0.5, 2], ['FSH', 'Fishermen', 0.5, 1, 'am'], ['CRL', 'Coral quarrying', 0.5, 1],
    ['LIM', 'Lime kilns', 0.5, 1], ['TID', 'Walking the low tide', 0.5, 1, 'pm'],
  ],
  mainland: [
    ['MLN', 'Mainland farms', 0.5, 2], ['MLT', 'Millet and sorghum', 0.5, 1], ['WEL', 'The wells', 0.5, 2],
    ['CMT', 'The cemetery', 0.5, 2], ['MKS', 'Makutani', 0.5, 1], ['GRZ', 'The Gereza site', 0.5, 2],
  ],
  dayTrips: [
    ['SGM', 'Songo Mnara', 1, 2], ['SNJ', 'Sanje ya Kati', 1, 2], ['MFA', 'Mafia island', 1, 2], ['KVJ', 'Kilwa Kivinje', 1, 2],
    ['RFJ', 'The Rufiji delta', 1, 2], ['KSK', 'Kisikimto', 1, 2], ['DLP', 'Dolphins in the channel', 1, 2], ['MKD', 'Mikindani', 1, 2],
  ],
  transport: [
    ['$DHW', 'A dhow', 0.5, 1], ['$MTP', 'A mtepe sewn boat', 0.5, 1], ['$CNO', 'A dugout canoe', 0.5, 2],
  ],
};

export const links = [
  ['QDI', 'WRH'], ['SCH', 'POL'], ['QDI', 'MNT'], ['DOM', 'SMM'], ['HSE', 'PRC'], ['FST', 'IVR'], ['CST', 'FSH'],
  ['BDS', 'MNG'], ['WRH', 'BDS'], ['POL', 'GLD'], ['FSH', 'CMT'], ['MNG', 'GRZ'], ['$DHW', 'DHW'], ['$DHW', 'MFA'],
  ['$DHW', 'MKD'], ['$DHW', 'RFJ'], ['$MTP', 'SGM'], ['$MTP', 'SNJ'], ['$MTP', 'KVJ'], ['$MTP', 'MNG'], ['$CNO', 'DLP'],
  ['$CNO', 'CRL'], ['$CNO', 'GRZ'],
  // retune: transport lines and new links
  ['POL', 'JNG'], ['HSK', 'JNG'], ['SCH', 'CMT'], ['GLD', 'GRZ'], ['HSE', 'CST'], ['AUD', 'JNG'], ['FST', 'PRC'],
  ['MNT', 'FSH'], ['SMM', 'WEL'], ['IVR', 'GRZ'], ['QDI', 'MKT'], ['CST', 'GRZ'],
  // retune: transport lines and new links
  ['SGM', 'DHW'], ['SNJ', 'FSH'], ['MFA', 'CST'], ['KVJ', 'MLN'], ['RFJ', 'MLN'], ['KSK', 'MLN'], ['DLP', 'FSH'],
  ['MKD', 'DHW'], ['SGM', 'TID'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
