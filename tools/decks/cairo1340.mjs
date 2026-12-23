// Cairo (1340) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Africa. Not balanced yet.
// Mamluk Cairo under al-Nasir Muhammad, the largest city west of China, just before the Black Death: the Citadel, the
// Bayn al-Qasrayn street of madrasas and hospitals, al-Azhar, the Khan al-Khalili and the Nile at Bulaq.
// Sources: al-Maqrizi, Khitat; Ibn Battuta, the Rihla.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Cairo1340Deck',
  title: 'Cairo',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.2 (mean 0.17, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1340,
};

export const areas = {
  citadel: [
    ['CTD', 'The Citadel', 0.5, 3], ['NSR', 'The mosque of al-Nasir Muhammad', 0.5, 3], ['QSR', 'The Striped Palace', 0.5, 3],
    ['AUD', 'The sultan\'s audience', 0.5, 2, 'am'], ['MML', 'Mamluk cavalry drill', 0.5, 2, 'am'], ['HRS', 'The horse market', 0.5, 3],
  ],
  qasaba: [
    ['BYQ', 'Bayn al-Qasrayn', 0.5, 3], ['QLW', 'The Qalawun hospital', 0.5, 2], ['MDR', 'The madrasas', 0.5, 3],
    ['HKM', 'The al-Hakim mosque', 0.5, 3], ['ZWL', 'Bab Zuwayla', 0.5, 3], ['FTH', 'Bab al-Futuh', 0.5, 3],
  ],
  azhar: [
    ['AZH', 'Al-Azhar', 0.5, 2], ['LEC', 'A lecture under the arcades', 0.5, 2, 'am'], ['HUS', 'The shrine of al-Husayn', 0.5, 2],
    ['KHN', 'The Khan al-Khalili', 0.5, 2], ['SPC', 'The spice market', 0.5, 1, 'am'],
  ],
  pleasures: [
    ['SHD', 'Shadow plays', 0.5, 2, 'pm'], ['STY', 'Storytellers', 0.5, 2, 'pm'], ['HMM', 'A hammam', 0.5, 3],
    ['SFI', 'A Sufi khanqah', 0.5, 3], ['SWT', 'Sugar sweets sellers', 0.5, 3], ['LNT', 'Ramadan lanterns', 0.5, 2, 'pm'],
  ],
  river: [
    ['BLQ', 'Bulaq port', 0.5, 3], ['NLM', 'The Nilometer', 0.5, 3], ['RDA', 'Roda island', 0.5, 2],
    ['FST', 'Old Fustat', 0.5, 3], ['ATQ', 'The Amr mosque', 0.5, 3], ['CPT', 'The Hanging Church', 0.5, 3],
  ],
  cemeteries: [
    ['QRF', 'The Qarafa', 0.5, 3], ['IMS', 'The tomb of Imam al-Shafi\'i', 0.5, 3], ['NTH', 'The northern cemetery', 0.5, 3],
    ['IBT', 'The Ibn Tulun mosque', 0.5, 3], ['MKT', 'The Muqattam hills', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['GZA', 'The pyramids of Giza', 1, 2], ['SQR', 'Saqqara', 1, 2], ['MTR', 'Matariya\'s balsam garden', 1, 2], ['HLP', 'Heliopolis obelisk', 1, 2],
    ['ALX', 'Alexandria', 1, 2], ['FYM', 'The Faiyum', 1, 2], ['WDN', 'Wadi Natrun monasteries', 1, 3], ['FLD', 'The Nile flood festival', 1, 2],
  ],
  transport: [
    ['$DNK', 'A hired donkey', 0.5, 3], ['$FLK', 'A felucca', 0.5, 2], ['$CML', 'A camel', 0.5, 2],
  ],
};

export const links = [
  ['citadel', 'cemeteries'], ['citadel', 'qasaba'], ['qasaba', 'azhar'], ['azhar', 'pleasures'], ['qasaba', 'pleasures'],
  ['river', 'cemeteries'], ['river', 'qasaba'], ['citadel', 'pleasures'],
  ['$DNK', 'qasaba'], ['$DNK', 'citadel'], ['$DNK', 'cemeteries'], ['$DNK', 'MTR'], ['$DNK', 'HLP'], ['$FLK', 'river'],
  ['$FLK', 'FLD'], ['$FLK', 'GZA'], ['$FLK', 'ALX'], ['$FLK', 'SQR'], ['$CML', 'FYM'], ['$CML', 'WDN'], ['$CML', 'GZA'],
  ['GZA', 'SQR'], ['MTR', 'HLP'], ['BLQ', 'ALX'], ['NLM', 'FLD'], ['$CML', 'cemeteries'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
