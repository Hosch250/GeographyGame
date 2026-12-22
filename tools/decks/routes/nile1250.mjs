// The Nile of the pharaohs (1250 BC) journey deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A journey under Egypt of the Pharaohs.
// Upriver under Ramesses II, the way the royal barges went: Memphis, Abydos, Thebes and the new temples at Abu Simbel.
// The current carried boats north, the wind carried them south.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'NileOfThePharaohsDeck',
  title: 'The Nile of the pharaohs',
  kind: 'journey',
  countries: ['EGY'],
  tileSet: 'NileOfThePharaohs',
  era: 'then',
  year: -1250,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Memphis', days: 2, full: [], places: [
      p('PTH', 'The temple of Ptah'), p('COL', 'The colossus of Ramesses'), p('SQR', 'The step pyramid at Saqqara'),
      p('GZA', 'The pyramids of Giza'), p('SPX', 'The Sphinx'), p('SRP', 'The Apis burials'),
      p('PRN', 'Prince Khaemwaset restoring the pyramids'), p('WSH', 'The royal workshops'), g('PRU', 'Peru-nefer harbour'), g('QAY', 'The quay of Ptah'),
    ],
  },
  {
    name: 'Abydos', days: 2, full: [], places: [
      p('SET', 'The temple of Seti I'), p('LST', 'The king list'), p('OSR', 'The tomb of Osiris'),
      p('OSI', 'The Osireion'), p('RMT', 'Ramesses II\'s temple'), p('MYS', 'The mysteries of Osiris', 'pm'),
      p('STL', 'Pilgrims\' stelae'), p('UMQ', 'The first kings\' tombs'), g('LND', 'The landing'), g('CNL', 'The canal'),
    ],
  },
  {
    name: 'Thebes', days: 2, full: [], places: [
      p('KRN', 'Karnak'), p('HYP', 'The hypostyle hall'), p('LXR', 'Luxor temple'),
      p('OPT', 'The Opet festival', 'pm'), p('RMS', 'The Ramesseum'), p('VLK', 'The Valley of the Kings'),
      p('NFR', 'The tomb of Nefertari'), p('DLM', 'The workmen\'s village'), g('EST', 'The east bank'), g('WST', 'The west bank ferry'),
    ],
  },
  {
    name: 'Abu Simbel', days: 2, full: [], places: [
      p('GRT', 'The great temple'), p('CLS', 'The four colossi'), p('SMT', 'The small temple of Nefertari'),
      p('SUN', 'The sun reaches the sanctuary', 'am'), p('KDS', 'The Kadesh reliefs'), p('NBN', 'Nubian gold'),
      p('VCR', 'The viceroy of Kush'), p('CLF', 'The sandstone cliff'), g('ANC', 'The mooring'), g('QRY', 'The quarry landing'),
    ],
  },
];

export const travel = [
  ['$BRG', 'The royal barge', 'PRU', 'LND', 2],
  ['$SAL', 'Under sail against the current', 'QAY', 'CNL', 2],
  ['$DND', 'By Dendera', 'LND', 'EST', 2],
  ['$RWS', 'Rowing upriver', 'CNL', 'WST', 2],
  ['$CAT', 'Hauled past the First Cataract', 'EST', 'ANC', 2],
  ['$ASW', 'By Aswan and Elephantine', 'WST', 'QRY', 2],
];

export const weather = [
  ['~KHM', 'The khamsin', 6],
  ['~LOW', 'Low water', 9],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
