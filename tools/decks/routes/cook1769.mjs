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
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.66); a game averages 33 rounds and 22.8 tiles put back (1,000 games, seed 11, 4 players)',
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

export const icons = {
  VNS: '🌅', TRN: '🔭', FRT: '🏰', PRS: '👑', TPA: '🧭', BNK: '🌺', MRA: '🗿', ART: '🖌️', MTV: '⚓', HUA: '🏝️',
  TUR: '⚓', TLG: '🌊', MRC: '🔭', PAH: '🏰', HAK: '💪', FLX: '🌿', MAP: '🗺️', SND: '🌊', MCB: '🌊', CAP: '🪨',
  GWE: '👥', SHD: '🛡️', PLT: '🌿', KNG: '🦘', STG: '🐟', WTR: '💧', FLG: '🚩', BKS: '🌼', KRN: '🏖️', CPS: '🪨',
  REF: '🪸', REP: '🔨', GUG: '👥', GNG: '🦘', TRT: '🐢', GRV: '⛰️', CRL: '🪸', FLY: '🦇', CKT: '⚓', RVM: '🌊',
  $TSM: '⛵', $TPC: '🧭', $TAS: '⛵', $HKS: '⛵', $BRF: '🪸', $CST: '⛵', '~GAL': '🌊', '~SCV': '🤒',
};

// For the Guidebook. James Cook sailed in the Endeavour in 1768 to watch the transit of Venus from Tahiti, then, under
// secret orders, to look for a southern continent. Cook's and Joseph Banks's journals are the sources.
export const history = {
  VNS: { now: 'Mahina, Tahiti, French Polynesia', src: 'Cook, Journals (Beaglehole ed.)', text: 'The point where Cook set up his observatory.' },
  TRN: { now: 'Mahina, Tahiti, French Polynesia', src: 'Cook, Journals', text: 'On 3 June 1769 they timed Venus crossing the sun, to measure the distance to the sun.' },
  FRT: { now: 'Mahina, Tahiti, French Polynesia', src: 'Cook, Journals', text: 'A small stockade to guard the instruments.' },
  PRS: { now: 'Tahiti, French Polynesia', src: 'Banks, Endeavour Journal', text: 'A powerful chiefly woman, whom the British took for Tahiti\'s queen.' },
  TPA: { now: 'Tahiti, French Polynesia', src: 'Banks, Endeavour Journal', text: 'Tupaia, a navigator-priest from Raiatea, sailed with Cook and drew a chart of over 70 islands.' },
  BNK: { now: 'Tahiti, French Polynesia', src: 'Banks, Endeavour Journal', text: 'The rich young naturalist Joseph Banks collected thousands of plants on the voyage.' },
  MRA: { now: 'Papara, Tahiti, French Polynesia', src: 'Banks, Endeavour Journal', text: 'Purea\'s great stepped marae, which Banks measured.' },
  ART: { now: 'Tahiti, French Polynesia', src: 'Banks, Endeavour Journal', text: 'Sydney Parkinson drew plants, animals and people; he died before the voyage ended.' },
  MTV: { now: 'Tahiti, French Polynesia', src: 'Cook, Journals', text: 'The bay where the Endeavour anchored for three months.' },
  HUA: { now: 'Huahine, French Polynesia', src: 'Cook, Journals', text: 'Tupaia guided the ship through the islands nearby.' },
  TUR: { now: 'Gisborne, New Zealand', src: 'Salmond, Two Worlds', text: 'The first landing in New Zealand, in October 1769. Encounters ended with Māori men shot dead.' },
  TLG: { now: 'Tolaga Bay, New Zealand', src: 'Cook, Journals', text: 'A peaceful stay at Uawa, where Tupaia talked with priests.' },
  MRC: { now: 'Whitianga, New Zealand', src: 'Cook, Journals', text: 'Cook observed the transit of Mercury here in November 1769.' },
  PAH: { now: 'New Zealand', src: 'Banks, Endeavour Journal', text: 'Fortified hilltop villages impressed the British.' },
  HAK: { now: 'New Zealand', src: 'Banks, Endeavour Journal', text: 'Warriors challenged the ship with war dances.' },
  FLX: { now: 'New Zealand', src: 'Banks, Endeavour Journal', text: 'Māori wove flax into cloaks and nets; Banks saw it as a crop for Britain.' },
  MAP: { now: 'New Zealand', src: 'Cook, Journals', text: 'Cook sailed round both islands in six months and charted them with remarkable accuracy.' },
  SND: { now: 'Marlborough Sounds, New Zealand', src: 'Cook, Journals', text: 'A sheltered sound Cook returned to on later voyages.' },
  MCB: { now: 'Whitianga, New Zealand', src: 'Cook, Journals', text: 'Named for the transit.' },
  CAP: { now: 'Golden Bay, New Zealand', src: 'Cook, Journals', text: 'The point Cook left from for the west.' },
  GWE: { now: 'Kurnell, Sydney, Australia', src: 'Cook, Journals', text: 'Two Gweagal men opposed the landing in April 1770; Cook fired at them.' },
  SHD: { now: 'Kurnell, Sydney, Australia', src: 'Cook, Journals', text: 'A shield was taken from the shore.', debated: 'Whether the shield in the British Museum is the one is disputed.' },
  PLT: { now: 'Kurnell, Sydney, Australia', src: 'Banks, Endeavour Journal', text: 'Banks and Solander collected so many plants that Cook named the bay for them.' },
  KNG: { now: 'Sydney, Australia', src: 'Banks, Endeavour Journal', text: 'They glimpsed animals they could not name; the kangaroo was first described further north.' },
  STG: { now: 'Kurnell, Sydney, Australia', src: 'Cook, Journals', text: 'Cook first called it Stingray Harbour for the huge rays caught there.' },
  WTR: { now: 'Kurnell, Sydney, Australia', src: 'Cook, Journals', text: 'A stream of fresh water.' },
  FLG: { now: 'Kurnell, Sydney, Australia', src: 'Cook, Journals', text: 'Where Cook first landed in Australia.' },
  BKS: { now: 'Sydney, Australia', src: 'Banks, Endeavour Journal', text: 'Flowering shrubs later named Banksia after Banks.' },
  KRN: { now: 'Kurnell, Sydney, Australia', src: 'Cook, Journals', text: 'The south shore of the bay.' },
  CPS: { now: 'Sydney, Australia', src: 'Cook, Journals', text: 'A headland named for the botanist Daniel Solander.' },
  REF: { now: 'Great Barrier Reef, Australia', src: 'Cook, Journals', text: 'On 11 June 1770 the Endeavour struck a reef and nearly sank; guns and ballast were thrown overboard.' },
  REP: { now: 'Cooktown, Australia', src: 'Cook, Journals', text: 'Seven weeks beached for repairs.' },
  GUG: { now: 'Cooktown, Australia', src: 'Banks, Endeavour Journal', text: 'The local people, the Guugu Yimithirr, met the crew.' },
  GNG: { now: 'Cooktown, Australia', src: 'Banks, Endeavour Journal', text: 'The crew learned the Guugu Yimithirr word for a large grey animal: kangaroo.' },
  TRT: { now: 'Cooktown, Australia', src: 'Cook, Journals', text: 'A quarrel over turtles taken by the crew ended with grass set alight, then a peace made.' },
  GRV: { now: 'Cooktown, Australia', src: 'Cook, Journals', text: 'Cook climbed the hill to look for a way out through the reef.' },
  CRL: { now: 'Great Barrier Reef, Australia', src: 'Cook, Journals', text: 'The reef stretched as far as they could see.' },
  FLY: { now: 'Cooktown, Australia', src: 'Banks, Endeavour Journal', text: 'Fruit bats, which the crew thought looked like the devil.' },
  CKT: { now: 'Cooktown, Australia', src: 'Cook, Journals', text: 'The site of the repairs, later the town.' },
  RVM: { now: 'Cooktown, Australia', src: 'Cook, Journals', text: 'Cook named the river for his ship.' },
  $TSM: { src: 'Cook, Journals', text: 'Secret orders sent Cook south to look for a great southern continent. He found none.' },
  $TPC: { src: 'Banks, Endeavour Journal', text: 'Tupaia named islands and guided the ship.' },
  $TAS: { src: 'Cook, Journals', text: 'West across the Tasman Sea.' },
  $HKS: { src: 'Cook, Journals', text: 'Lieutenant Hicks sighted Australia first, on 19 April 1770.' },
  $BRF: { src: 'Cook, Journals', text: 'Inside the reef, without knowing it was there.' },
  $CST: { src: 'Cook, Journals', text: 'Up the east coast, which Cook claimed for Britain.' },
  '~GAL': { src: 'Cook, Journals', text: 'Gales off New Zealand. It locks day 6 until the next turn of whoever drew it.' },
  '~SCV': { src: 'Cook, Journals', text: 'Cook fought scurvy with sauerkraut and fresh food; none of his crew died of it. It locks day 9 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'KRN': 3, 'MCB': 3, 'CPS': 3, 'FLG': 2, 'FRT': 2, 'GRV': 2, 'GUG': 2, 'GWE': 2, 'KNG': 1, 'MRA': 1,
  'PLT': 1, 'PRS': 1, 'REF': 1, 'REP': 1, 'RVM': 3, 'SHD': 1, 'STG': 1, 'TPA': 1, 'TRN': 1, 'TRT': 1,
  'TUR': 1, 'VNS': 1, 'WTR': 1, 'BKS': 3, 'CRL': 2, 'FLX': 2, 'FLY': 2, 'GNG': 2, 'HAK': 2, 'MAP': 1,
  'MRC': 1, 'PAH': 1, 'SND': 1, 'TLG': 1, 'ART': 3, 'BNK': 2, 'HUA': 3, 'MTV': 3, 'CKT': 3, 'CAP': 3,
  '$BRF': 1, '$CST': 1, '$HKS': 1, '$TAS': 1, '$TPC': 1, '$TSM': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [
  ['CAP', 'MCB'], ['CPS', 'KRN'], ['BKS', 'CPS'], ['CAP', 'FLX'], ['CAP', 'HAK'], ['CAP', 'MAP'], ['CAP', 'MRC'], ['CAP', 'PAH'],
  ['CAP', 'SND'], ['CAP', 'TLG'], ['CKT', 'RVM'], ['HUA', 'MTV'], ['ART', 'HUA'], ['ART', 'MTV'], ['BNK', 'HUA'], ['BNK', 'MTV'],
  ['CKT', 'CRL'], ['CKT', 'FLY'], ['CKT', 'GNG'],
];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
