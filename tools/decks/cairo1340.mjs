// Cairo (1340) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Africa. Not balanced yet.
// Mamluk Cairo under al-Nasir Muhammad, the largest city west of China, just before the Black Death: the Citadel, the
// Bayn al-Qasrayn street of madrasas and hospitals, al-Azhar, the Khan al-Khalili and the Nile at Bulaq.
// Sources: al-Maqrizi, Khitat; Ibn Battuta, the Rihla.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Cairo1340Deck',
  title: 'Cairo',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 4.1 (mean 1.42, 3.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1340,
};

export const areas = {
  citadel: [
    ['CTD', 'The Citadel', 0.5, 1], ['NSR', 'The mosque of al-Nasir Muhammad', 0.5, 1], ['QSR', 'The Striped Palace', 0.5, 2],
    ['AUD', 'The sultan\'s audience', 0.5, 1, 'am'], ['MML', 'Mamluk cavalry drill', 0.5, 2, 'am'], ['HRS', 'The horse market', 0.5, 2],
  ],
  qasaba: [
    ['BYQ', 'Bayn al-Qasrayn', 0.5, 2], ['QLW', 'The Qalawun hospital', 0.5, 2], ['MDR', 'The madrasas', 0.5, 2],
    ['HKM', 'The al-Hakim mosque', 0.5, 2], ['ZWL', 'Bab Zuwayla', 0.5, 2], ['FTH', 'Bab al-Futuh', 0.5, 2],
    ['BNS', 'Bab al-Nasr', 0.5, 2],
    ['AQM', 'The Aqmar mosque', 0.5, 2],
    ['BBM', 'The mosque of Baybars', 0.5, 2],
    ['QBT', 'Qasr Bashtak', 0.5, 2],
    ['SAY', 'The tomb of al-Salih Ayyub', 0.5, 2],
  ],
  azhar: [
    ['AZH', 'Al-Azhar', 0.5, 1], ['LEC', 'A lecture under the arcades', 0.5, 1, 'am'], ['HUS', 'The shrine of al-Husayn', 0.5, 1],
    ['KHN', 'The Khan al-Khalili', 0.5, 2], ['SPC', 'The spice market', 0.5, 1, 'am'],
  ],
  pleasures: [
    ['SHD', 'Shadow plays', 0.5, 1, 'pm'], ['STY', 'Storytellers', 0.5, 1, 'pm'], ['HMM', 'A hammam', 0.5, 1],
    ['SFI', 'A Sufi khanqah', 0.5, 2], ['SWT', 'Sugar sweets sellers', 0.5, 2], ['LNT', 'Ramadan lanterns', 0.5, 1, 'pm'],
  ],
  river: [
    ['BLQ', 'Bulaq port', 0.5, 2], ['NLM', 'The Nilometer', 0.5, 2], ['RDA', 'Roda island', 0.5, 2],
    ['FST', 'Old Fustat', 0.5, 2], ['ATQ', 'The Amr mosque', 0.5, 2], ['CPT', 'The Hanging Church', 0.5, 2],
  ],
  cemeteries: [
    ['QRF', 'The Qarafa', 0.5, 2], ['IMS', 'The tomb of Imam al-Shafi\'i', 0.5, 2], ['NTH', 'The northern cemetery', 0.5, 2],
    ['IBT', 'The Ibn Tulun mosque', 0.5, 2], ['MKT', 'The Muqattam hills', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['GZA', 'The pyramids of Giza', 1, 2], ['SQR', 'Saqqara', 1, 2], 
    ['ALX', 'Alexandria', 1, 2], ['FYM', 'The Faiyum', 1, 1], ['WDN', 'Wadi Natrun monasteries', 1, 2], 
  ],
  south: [
    ['MRD', 'The mosque of al-Maridani', 0.5, 1],
    ['BFL', 'The Birkat al-Fil', 0.5, 1],
    ['KHL', 'The Khalij canal', 0.5, 2],
  ],
  mtr: [['MTR', 'Matariya\'s balsam garden', 0.5, 1]],
  hlp: [['HLP', 'Heliopolis obelisk', 0.5, 1]],
  fld: [['FLD', 'The Nile flood festival', 0.5, 1]],
  transport: [
    ['$DNK', 'A hired donkey', 0.5, 2], ['$FLK', 'A felucca', 0.5, 2], ['$CML', 'A camel', 0.5, 1],
  ],
};

export const links = [
  ['MML', 'IBT'], ['QSR', 'QRF'], ['MML', 'ZWL'], ['HRS', 'QLW'], ['QLW', 'KHN'], ['SAY', 'SPC'], ['SPC', 'LNT'],
  ['LEC', 'STY'], ['AQM', 'SFI'], ['ZWL', 'SWT'], ['FST', 'IMS'], ['ATQ', 'QRF'], ['BLQ', 'QBT'], ['RDA', 'ZWL'],
  ['MML', 'HMM'], ['HRS', 'SWT'], ['$DNK', 'BBM'], ['$DNK', 'MML'], ['$DNK', 'NTH'], ['$DNK', 'MTR'], ['$DNK', 'HLP'],
  ['$FLK', 'RDA'], ['$FLK', 'FLD'], ['$FLK', 'GZA'], ['$FLK', 'ALX'], ['$FLK', 'SQR'], ['$CML', 'FYM'], ['$CML', 'WDN'],
  ['$CML', 'GZA'], ['GZA', 'SQR'], ['MTR', 'HLP'], ['BLQ', 'ALX'], ['NLM', 'FLD'], ['$CML', 'IMS'], ['MRD', 'ZWL'],
  ['KHL', 'QLW'], ['BFL', 'IBT'], ['MRD', 'NTH'], ['KHL', '$FLK'], ['KHL', 'RDA'], ['MTR', 'FTH'], ['HLP', 'NTH'],
  ['FLD', 'RDA'], ['FLD', 'KHL'],
  // retune: transport lines and new links
  ['LEC', 'LNT'], ['AZH', 'LNT'], ['SPC', 'STY'], ['KHN', 'LNT'], ['AZH', 'STY'], ['HKM', 'SFI'], ['SPC', 'SHD'],
  ['BYQ', 'SFI'], ['MDR', 'KHN'], ['BNS', 'SFI'], ['HUS', 'LNT'], ['KHN', 'STY'],
  // retune: transport lines and new links
  ['SQR', 'FST'], ['FYM', 'FST'], ['WDN', 'BLQ'],
  // retune: transport lines and new links
  ['GZA', 'RDA'], ['GZA', 'NLM'], ['SQR', 'CPT'], ['FYM', 'ATQ'], ['ALX', 'BLQ'], ['WDN', 'RDA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
