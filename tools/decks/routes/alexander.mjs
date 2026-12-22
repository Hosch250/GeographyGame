// Alexander's march (334 BC) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Achaemenid Persia and Classical Greece.
// From Pella to Persepolis: Alexander crossed into Asia in 334 BC, took Egypt, beat Darius III at Gaugamela, and
// burned Persepolis in 330 BC. Each leg is a place he stayed: Pella, Egypt, Babylon and Persepolis.
// Sources: Arrian, Anabasis of Alexander; Plutarch, Life of Alexander; Diodorus 17.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'AlexandersMarchDeck',
  title: 'Alexander\'s march',
  kind: 'journey',
  countries: ['GRC', 'TUR', 'EGY', 'IRQ', 'IRN'],
  tileSet: 'AlexandersMarch',
  era: 'then',
  year: -334,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Pella', days: 2, full: [], places: [
      p('PAL', 'The palace'), p('ART', 'Aristotle\'s lessons at Mieza'), p('BUC', 'Taming Bucephalus'),
      p('AGR', 'The agora'), p('PHL', 'Philip\'s tomb at Aegae'), p('SAR', 'The sarissa phalanx'),
      p('SYM', 'A symposium', 'pm'), p('ANT', 'Antipater left as regent'), g('AMP', 'Amphipolis'), g('SES', 'Sestos'),
    ],
  },
  {
    name: 'Egypt', days: 2, full: [], places: [
      p('MEM', 'Crowned at Memphis'), p('APS', 'The Apis bull'), p('SIW', 'The oracle at Siwa'),
      p('FND', 'Founding Alexandria'), p('PHR', 'Pharos island'), p('DST', 'The desert crossing to Siwa'),
      p('CRW', 'Ravens show the way'), p('GMS', 'Games at Memphis'), g('PLS', 'Pelusium'), g('THS', 'Thapsacus road'),
    ],
  },
  {
    name: 'Babylon', days: 2, full: [], places: [
      p('GAU', 'Gaugamela'), p('ARB', 'Darius flees from Arbela'), p('ISH', 'The Ishtar Gate'),
      p('ESG', 'Esagila'), p('ETM', 'The ziggurat'), p('HNG', 'The hanging gardens'),
      p('CHL', 'The Chaldean astronomers'), p('MZS', 'Mazaeus surrenders the city'), g('EUP', 'The Euphrates'), g('SUS', 'The road to Susa'),
    ],
  },
  {
    name: 'Persepolis', days: 2, full: [], places: [
      p('PRG', 'The Persian Gates'), p('APD', 'The Apadana'), p('HND', 'The Hall of a Hundred Columns'),
      p('TRS', 'The treasury'), p('GTE', 'The Gate of All Nations'), p('FIR', 'The burning of the palace', 'pm'),
      p('PSG', 'Cyrus\'s tomb at Pasargadae'), p('NRS', 'Naqsh-e Rostam'), g('MRV', 'The Marvdasht plain'), g('PLV', 'The Pulvar'),
    ],
  },
];

export const travel = [
  ['$GRN', 'Across Asia Minor by the Granicus', 'SES', 'PLS', 2],
  ['$ISS', 'Down the coast by Issus and Tyre', 'AMP', 'PLS', 2],
  ['$TYR', 'Back up the coast to the Euphrates', 'THS', 'EUP', 2],
  ['$SIN', 'Across Sinai to Syria', 'PLS', 'EUP', 2],
  ['$SUS', 'Through Susa', 'SUS', 'MRV', 2],
  ['$ZAG', 'Over the Zagros in winter', 'EUP', 'PLV', 2],
];

export const weather = [
  ['~SAN', 'Sandstorm on the way to Siwa', 4],
  ['~SNO', 'Snow in the Zagros', 9],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
