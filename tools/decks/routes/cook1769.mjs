// Cook's first voyage (1769) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Oceania.
// HMS Endeavour sailed to Tahiti to watch the transit of Venus in June 1769, then charted New Zealand and the east
// coast of Australia. Each leg is a place the ship stayed. The voyage began Britain's colonisation of the region, and
// Māori and Aboriginal accounts of the meetings tell the story differently from the ship's journals.
// Sources: the journals of Cook and Joseph Banks; Sydney Parkinson's drawings; Tupaia's chart.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'CooksFirstVoyageDeck',
  title: 'Cook\'s first voyage',
  kind: 'journey',
  countries: ['PYF', 'NZL', 'AUS'],
  tileSet: 'CooksFirstVoyage',
  era: 'then',
  year: 1769,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Tahiti', days: 2, full: [], places: [
      p('VNS', 'Point Venus'), p('TRN', 'The transit of Venus', 'am'), p('FRT', 'Fort Venus'),
      p('PRS', 'Purea'), p('TPA', 'Tupaia joins the ship'), p('BNK', 'Banks collecting plants'),
      p('MRA', 'Mahaiatea marae'), p('ART', 'Parkinson\'s drawings'), g('MTV', 'Matavai Bay'), g('HUA', 'Huahine'),
    ],
  },
  {
    name: 'New Zealand', days: 2, full: [], places: [
      p('TUR', 'Tūranganui-a-Kiwa'), p('TLG', 'Tolaga Bay'), p('MRC', 'The transit of Mercury'),
      p('PAH', 'A pā on the headland'), p('HAK', 'Haka on the shore'), p('FLX', 'Flax'),
      p('MAP', 'Charting the coast'), p('SND', 'Queen Charlotte Sound'), g('MCB', 'Mercury Bay'), g('CAP', 'Cape Farewell'),
    ],
  },
  {
    name: 'Botany Bay', days: 2, full: [], places: [
      p('GWE', 'The Gweagal on the shore'), p('SHD', 'The shield'), p('PLT', 'Banks\'s plants'),
      p('KNG', 'Kangaroo'), p('STG', 'Stingrays'), p('WTR', 'The freshwater stream'),
      p('FLG', 'Cook\'s landing place'), p('BKS', 'Banksia'), g('KRN', 'Kurnell'), g('CPS', 'Cape Solander'),
    ],
  },
  {
    name: 'Endeavour River', days: 2, full: [], places: [
      p('REF', 'Striking the reef'), p('REP', 'Repairing the hull'), p('GUG', 'The Guugu Yimithirr'),
      p('GNG', '"Gangurru"'), p('TRT', 'The turtle dispute'), p('GRV', 'Grassy Hill lookout'),
      p('CRL', 'Coral'), p('FLY', 'Flying foxes'), g('CKT', 'Cooktown'), g('RVM', 'The river mouth'),
    ],
  },
];

export const travel = [
  ['$TSM', 'South to find the southern continent', 'MTV', 'MCB', 2],
  ['$TPC', 'Guided by Tupaia', 'HUA', 'CAP', 2],
  ['$TAS', 'Across the Tasman', 'CAP', 'KRN', 2],
  ['$HKS', 'To Point Hicks', 'MCB', 'CPS', 2],
  ['$BRF', 'Inside the Great Barrier Reef', 'KRN', 'CKT', 2],
  ['$CST', 'Up the east coast', 'CPS', 'RVM', 2],
];

export const weather = [
  ['~GAL', 'Gale off New Zealand', 6],
  ['~SCV', 'Scurvy', 9],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
