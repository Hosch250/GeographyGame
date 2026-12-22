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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
