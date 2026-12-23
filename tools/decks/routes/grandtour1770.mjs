// The Grand Tour (1770) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Europe of 1648.
// The young English gentleman's tour at its height: Paris for manners, over the Alps to Venice for Carnival, Rome for
// its ruins and Naples for Vesuvius and the newly dug Pompeii.
// Sources: Boswell, Smollett and Goethe's travel journals; Nugent's guide, The Grand Tour (1749).
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'GrandTour1770Deck',
  title: 'The Grand Tour',
  kind: 'journey',
  countries: ['FRA', 'ITA'],
  tileSet: 'GrandTour1770',
  era: 'then',
  year: 1770,
  summary: 'mean + 1 SD of reshuffles before a win is 0.8 (mean 0.30); a game averages 29 rounds and 19.8 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Paris', days: 2, full: [], places: [
      p('VRS', 'Versailles'), p('LVR', 'The Louvre salons'), p('SLN', 'A literary salon', 'pm'),
      p('OPR', 'The Opéra', 'pm'), p('DNC', 'Dancing and fencing lessons'), p('PRY', 'The Palais-Royal'),
      p('TLR', 'A new suit from the tailor'), p('NDM', 'Notre-Dame'), g('CHR', 'The Lyon diligence'), g('CAL', 'The Calais coach'),
    ],
  },
  {
    name: 'Venice', days: 2, full: [], places: [
      p('CRN', 'Carnival masks'), p('SMK', 'St Mark\'s'), p('RDT', 'The Ridotto gaming house', 'pm'),
      p('CNL', 'Canaletto\'s studio'), p('GND', 'A gondola'), p('PSP', 'The Doge marries the sea'),
      p('OSP', 'The Pietà orphan musicians'), p('MRN', 'Murano glass'), g('LDO', 'The Lido'), g('FSN', 'Fusina'),
    ],
  },
  {
    name: 'Rome', days: 2, full: [], places: [
      p('CLS', 'The Colosseum'), p('FRM', 'The Forum, the Campo Vaccino'), p('VAT', 'The Vatican'),
      p('SPS', 'The Spanish Steps'), p('BTN', 'Sitting for Batoni'), p('PRN', 'Piranesi\'s prints'),
      p('CFC', 'The Caffè Greco', 'pm'), p('CAP', 'The Capitoline statues'), g('PDP', 'Porta del Popolo'), g('APP', 'The Via Appia'),
    ],
  },
  {
    name: 'Naples', days: 2, full: [], places: [
      p('VSV', 'Climbing Vesuvius'), p('PMP', 'The Pompeii digs'), p('HRC', 'Herculaneum'),
      p('HAM', 'Sir William Hamilton\'s collection'), p('SCR', 'The San Carlo opera', 'pm'), p('PSL', 'Posillipo'),
      p('VRG', 'Virgil\'s tomb'), p('CPR', 'Capri'), g('MOL', 'The Molo'), g('CHI', 'Chiaia'),
    ],
  },
];

export const travel = [
  ['$MCN', 'Carried over Mont Cenis', 'CHR', 'FSN', 2],
  ['$BRN', 'Over the Brenner', 'CAL', 'LDO', 2],
  ['$BLG', 'By Bologna and Florence', 'FSN', 'PDP', 2],
  ['$LRT', 'By Loreto', 'LDO', 'APP', 2],
  ['$PNT', 'Across the Pontine Marshes', 'APP', 'MOL', 2],
  ['$FLC', 'A felucca down the coast', 'PDP', 'CHI', 2],
];

export const weather = [
  ['~SNO', 'Snow on the pass', 3],
  ['~MAL', 'Malaria season', 9],
];

export const icons = {
  VRS: '👑', LVR: '🖼️', SLN: '🗣️', OPR: '🎭', DNC: '🤺', PRY: '🌳', TLR: '👔', NDM: '⛪', CHR: '🛞', CAL: '🛞',
  CRN: '🎭', SMK: '⛪', RDT: '🎲', CNL: '🖼️', GND: '🛶', PSP: '💍', OSP: '🎻', MRN: '🫙', LDO: '🏖️', FSN: '⛵',
  CLS: '🏟️', FRM: '🐄', VAT: '🎶', SPS: '🪜', BTN: '🖌️', PRN: '🖼️', CFC: '☕', CAP: '🗿', PDP: '🚪', APP: '🛣️',
  VSV: '🌋', PMP: '⛏️', HRC: '🏛️', HAM: '🏺', SCR: '🎭', PSL: '🌊', VRG: '📜', CPR: '🏝️', MOL: '⚓', CHI: '🌳',
  $MCN: '🏔️', $BRN: '⛰️', $BLG: '🛞', $LRT: '⛪', $PNT: '🦟', $FLC: '⛵', '~SNO': '❄️', '~MAL': '🦟',
};

// For the Guidebook. Young British gentlemen toured France and Italy to finish their education; 1770 was the
// Grand Tour's high summer.
export const history = {
  VRS: { now: 'Versailles, France', src: 'Black, The British Abroad', text: 'Tourists watched Louis XV dine in public.' },
  LVR: { now: 'Paris, France', src: 'Crow, Painters and Public Life in Eighteenth-Century Paris', text: 'The Salon, a great art show held at the Louvre every other year.' },
  SLN: { now: 'Paris, France', src: 'Black, The British Abroad', text: 'Hostesses like Madame Geoffrin gathered writers and philosophers.' },
  OPR: { now: 'Paris, France', src: 'Black, The British Abroad', text: 'The Opéra reopened in a new hall at the Palais-Royal in 1770.' },
  DNC: { now: 'Paris, France', src: 'Black, The British Abroad', text: 'Young men took lessons in dancing, fencing and riding.' },
  PRY: { now: 'Paris, France', src: 'Black, The British Abroad', text: 'The duke of Orléans\'s palace and gardens. Its shopping arcades came in the 1780s.' },
  TLR: { now: 'Paris, France', src: 'Smollett, Travels through France and Italy', text: 'Smollett grumbled that the first thing an Englishman in Paris had to do was buy French clothes.' },
  NDM: { now: 'Paris, France', src: 'Black, The British Abroad', text: 'The Gothic cathedral.' },
  CHR: { now: 'Paris, France', src: 'Black, The British Abroad', text: 'The coach south to Lyon and the Alps.' },
  CAL: { now: 'Calais, France', src: 'Sterne, A Sentimental Journey', text: 'Travellers from Dover landed at Calais and bought or hired a chaise.' },
  CRN: { now: 'Venice, Italy', src: 'Black, The British Abroad', text: 'Carnival ran for months, everyone masked.' },
  SMK: { now: 'Venice, Italy', src: 'Black, The British Abroad', text: 'The basilica and its square, the drawing room of Europe.' },
  RDT: { now: 'Venice, Italy', src: 'Black, The British Abroad', text: 'The state gaming house, where masked nobles kept the bank. It closed in 1774.' },
  CNL: { now: 'Venice, Italy', src: 'Links, Canaletto', text: 'Canaletto\'s views were the Grand Tourist\'s favourite souvenir. He had died in 1768; Guardi painted on.' },
  GND: { now: 'Venice, Italy', src: 'Black, The British Abroad', text: 'The black gondola.' },
  PSP: { now: 'Venice, Italy', src: 'Black, The British Abroad', text: 'On Ascension Day the doge threw a ring into the sea from his gilded barge.' },
  OSP: { now: 'Venice, Italy', src: 'Burney, The Present State of Music in France and Italy', text: 'Orphan girls at the Pietà gave famous concerts. Charles Burney heard them in 1770.' },
  MRN: { now: 'Murano, Venice, Italy', src: 'Black, The British Abroad', text: 'The glassmaking island.' },
  LDO: { now: 'Lido, Venice, Italy', src: 'Black, The British Abroad', text: 'The sandbar between the lagoon and the sea.' },
  FSN: { now: 'Fusina, Italy', src: 'Black, The British Abroad', text: 'Boats from Padua along the Brenta ended here.' },
  CLS: { now: 'Rome, Italy', src: 'Black, The British Abroad', text: 'The Colosseum, overgrown, with Stations of the Cross inside.' },
  FRM: { now: 'Rome, Italy', src: 'Black, The British Abroad', text: 'The Forum was half buried and used as a cattle market, the "cow field".' },
  VAT: { now: 'Vatican City', src: 'Leopold Mozart\'s letter of 14 April 1770', text: 'Mozart, aged 14, heard Allegri\'s secret Miserere in the Sistine Chapel in April 1770 and wrote it out from memory.' },
  SPS: { now: 'Rome, Italy', src: 'Black, The British Abroad', text: 'The square below was the English quarter.' },
  BTN: { now: 'Rome, Italy', src: 'Bowron, Pompeo Batoni', text: 'Pompeo Batoni painted tourists posed among ruins.' },
  PRN: { now: 'Rome, Italy', src: 'Wilton-Ely, Piranesi', text: 'Piranesi\'s dramatic etchings of Rome sold to every tourist.' },
  CFC: { now: 'Rome, Italy', src: 'Black, The British Abroad', text: 'A café near the Spanish Steps, opened in 1760, haunt of artists.' },
  CAP: { now: 'Rome, Italy', src: 'Haskell & Penny, Taste and the Antique', text: 'The Capitoline Museum, opened to the public in 1734.' },
  PDP: { now: 'Rome, Italy', src: 'Black, The British Abroad', text: 'The north gate, where travellers from Florence entered Rome.' },
  APP: { now: 'Rome, Italy', src: 'Black, The British Abroad', text: 'The road south to Naples, lined with tombs.' },
  VSV: { now: 'Vesuvius, Italy', src: 'Hamilton, Campi Phlegraei', text: 'The volcano was active. Tourists climbed it with guides.' },
  PMP: { now: 'Pompei, Italy', src: 'Black, The British Abroad', text: 'Excavated since 1748, but most of the city was still buried.' },
  HRC: { now: 'Ercolano, Italy', src: 'Black, The British Abroad', text: 'Visitors went down tunnels by torchlight to see a buried theatre.' },
  HAM: { now: 'Naples, Italy', src: 'Jenkins & Sloan, Vases and Volcanoes', text: 'The British envoy Sir William Hamilton collected Greek vases and studied the volcano.' },
  SCR: { now: 'Naples, Italy', src: 'Burney, The Present State of Music in France and Italy', text: 'The great opera house of 1737.' },
  PSL: { now: 'Naples, Italy', src: 'Black, The British Abroad', text: 'The villa-lined hill on the bay.' },
  VRG: { now: 'Naples, Italy', src: 'Black, The British Abroad', text: 'A Roman tomb visited as the poet Virgil\'s.' },
  CPR: { now: 'Capri, Italy', src: 'Black, The British Abroad', text: 'The island of the emperor Tiberius.' },
  MOL: { now: 'Naples, Italy', src: 'Black, The British Abroad', text: 'The harbour mole.' },
  CHI: { now: 'Naples, Italy', src: 'Black, The British Abroad', text: 'The seafront where society promenaded.' },
  $MCN: { src: 'Black, The British Abroad', text: 'Porters carried travellers over the pass in chairs, and their dismantled carriages on mules.' },
  $BRN: { src: 'Black, The British Abroad', text: 'The pass from Germany into Italy.' },
  $BLG: { src: 'Black, The British Abroad', text: 'By Bologna and over the Apennines to Florence.' },
  $LRT: { src: 'Black, The British Abroad', text: 'By the shrine of the Holy House at Loreto.' },
  $PNT: { src: 'Black, The British Abroad', text: 'The road south crossed marshes feared for fever.' },
  $FLC: { src: 'Black, The British Abroad', text: 'A small sailing boat down the coast.' },
  '~SNO': { src: 'Black, The British Abroad', text: 'Snow on the Alpine passes. It locks day 3 until the next turn of whoever drew it.' },
  '~MAL': { src: 'Black, The British Abroad', text: 'Summer fever made Rome and the marshes dangerous. It locks day 9 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'APP': 3, 'FSN': 3, 'LDO': 3, 'PDP': 3, 'CAL': 3, 'CHI': 3, 'CHR': 3, 'MOL': 3, 'BTN': 2, 'CAP': 2,
  'CFC': 2, 'CLS': 2, 'CNL': 2, 'CPR': 2, 'CRN': 2, 'DNC': 2, 'FRM': 2, 'GND': 2, 'HAM': 2, 'HRC': 2,
  'LVR': 2, 'MRN': 2, 'NDM': 2, 'OPR': 1, 'OSP': 1, 'PMP': 1, 'PRN': 1, 'PRY': 1, 'PSL': 1, 'PSP': 1,
  'RDT': 1, 'SCR': 1, 'SLN': 1, 'SMK': 1, 'SPS': 1, 'TLR': 1, 'VAT': 1, 'VRG': 1, 'VRS': 1, 'VSV': 1,
  '$BLG': 1, '$BRN': 1, '$FLC': 1, '$LRT': 1, '$MCN': 1, '$PNT': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
