// Kilwa (1331) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Kilwa Kisiwani the year Ibn Battuta stayed, under Sultan al-Hasan ibn Sulaiman: a coral-stone city that controlled
// the gold trade from Sofala, with the Great Mosque, the vast Husuni Kubwa palace and its own copper coins.
// Sources: Ibn Battuta, the Rihla; the Kilwa Chronicle; Neville Chittick's excavations.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Kilwa1331Deck',
  title: 'Kilwa',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.20, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1331,
};

export const areas = {
  greatMosque: [
    ['GMQ', 'The Great Mosque', 0.5, 2], ['DOM', 'The domed extension', 0.5, 3], ['FRY', 'Friday prayers', 0.5, 4, 'am'],
    ['QDI', 'The qadi\'s court', 0.5, 3], ['SCH', 'Quran school', 0.5, 3],
  ],
  husuni: [
    ['HSK', 'Husuni Kubwa', 0.5, 3], ['POL', 'The octagonal pool', 0.5, 3], ['AUD', 'The sultan\'s audience court', 0.5, 3, 'am'],
    ['SLT', 'Sultan al-Hasan, "father of gifts"', 0.5, 3], ['WRH', 'Husuni Ndogo warehouses', 0.5, 3],
  ],
  town: [
    ['HSE', 'Coral stone houses', 0.5, 3], ['MKT', 'The market', 0.5, 4, 'am'], ['MNT', 'Kilwa\'s copper coins', 0.5, 3],
    ['SMM', 'The small domed mosque', 0.5, 3], ['FST', 'A feast of rice and coconut', 0.5, 3, 'pm'], ['POE', 'Swahili poetry', 0.5, 4, 'pm'],
  ],
  harbour: [
    ['DHW', 'Dhows in the harbour', 0.5, 2], ['GLD', 'Gold from Sofala', 0.5, 2], ['IVR', 'Ivory for India', 0.5, 2],
    ['PRC', 'Chinese porcelain', 0.5, 2], ['BDS', 'Glass beads from Gujarat', 0.5, 2], ['CST', 'The customs post', 0.5, 2],
  ],
  shore: [
    ['MNG', 'Mangrove poles', 0.5, 3], ['FSH', 'Fishermen', 0.5, 3, 'am'], ['CRL', 'Coral quarrying', 0.5, 3],
    ['LIM', 'Lime kilns', 0.5, 3], ['TID', 'Walking the low tide', 0.5, 3, 'pm'],
  ],
  mainland: [
    ['MLN', 'Mainland farms', 0.5, 3], ['MLT', 'Millet and sorghum', 0.5, 3], ['WEL', 'The wells', 0.5, 3],
    ['CMT', 'The cemetery', 0.5, 3], ['MKS', 'Makutani', 0.5, 3], ['GRZ', 'The Gereza site', 0.5, 3],
  ],
  dayTrips: [
    ['SGM', 'Songo Mnara', 1, 3], ['SNJ', 'Sanje ya Kati', 1, 4], ['MFA', 'Mafia island', 1, 3], ['KVJ', 'Kilwa Kivinje', 1, 3],
    ['RFJ', 'The Rufiji delta', 1, 3], ['KSK', 'Kisikimto', 1, 4], ['DLP', 'Dolphins in the channel', 1, 3], ['MKD', 'Mikindani', 1, 3],
  ],
  transport: [
    ['$DHW', 'A dhow', 0.5, 3], ['$MTP', 'A mtepe sewn boat', 0.5, 3], ['$CNO', 'A dugout canoe', 0.5, 3],
  ],
};

export const links = [
  ['greatMosque', 'husuni'], ['greatMosque', 'town'], ['town', 'harbour'], ['harbour', 'shore'],
  ['husuni', 'harbour'], ['shore', 'mainland'],
  ['$DHW', 'harbour'], ['$DHW', 'MFA'], ['$DHW', 'MKD'], ['$DHW', 'RFJ'], ['$MTP', 'SGM'], ['$MTP', 'SNJ'], ['$MTP', 'KVJ'],
  ['$MTP', 'shore'], ['$CNO', 'DLP'], ['$CNO', 'shore'], ['$CNO', 'mainland'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
