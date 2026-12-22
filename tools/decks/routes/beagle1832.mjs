// The Beagle (1832) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A journey
// under the Inca Empire's South America.
// HMS Beagle surveyed the South American coast from 1832 to 1835, with the young Charles Darwin aboard as
// naturalist, before crossing the Pacific. Each leg is a place the ship stayed.
// Sources: Darwin, Journal of Researches (The Voyage of the Beagle, 1839); FitzRoy's Narrative.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'BeagleDeck',
  title: 'The Beagle',
  kind: 'journey',
  countries: ['BRA', 'ARG', 'CHL', 'ECU'],
  tileSet: 'Beagle',
  era: 'then',
  year: 1832,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Rio de Janeiro', days: 2, full: [], places: [
      p('FOR', 'The rainforest'), p('BTL', 'Beetle collecting'), p('BOT', 'The botanical garden'),
      p('SLV', 'Darwin sees slavery'), p('BTF', 'Botafogo cottage'), p('COR', 'Corcovado'),
      p('SUG', 'Sugarloaf'), p('FAZ', 'A fazenda ride'), g('BAY', 'Guanabara Bay'), g('ANC', 'The anchorage'),
    ],
  },
  {
    name: 'Tierra del Fuego', days: 2, full: [], places: [
      p('FGN', 'Returning Jemmy Button'), p('WUL', 'Wulaia'), p('BGL', 'The Beagle Channel'),
      p('GLC', 'The glaciers'), p('CAN', 'Fuegian canoes'), p('FST', 'Beech forests'),
      p('HRN', 'Within sight of Cape Horn'), p('GOO', 'Good Success Bay'), g('PBC', 'Ponsonby Sound'), g('MGL', 'The Strait of Magellan'),
    ],
  },
  {
    name: 'Valparaíso', days: 2, full: [], places: [
      p('HLS', 'The hills of the port'), p('AND', 'Crossing the Andes'), p('SHL', 'Fossil shells on the peaks'),
      p('QLT', 'La Campana'), p('MNS', 'The copper mines'), p('QKE', 'The Concepción earthquake'),
      p('CHL', 'Chiloé'), p('SNT', 'Santiago'), g('PRT', 'The port'), g('CAL', 'The road to Callao'),
    ],
  },
  {
    name: 'The Galápagos', days: 2, full: [], places: [
      p('TRT', 'Giant tortoises'), p('IGU', 'Marine iguanas'), p('FIN', 'The finches'),
      p('MOC', 'Mockingbirds island by island'), p('CRA', 'Volcanic craters'), p('PST', 'The post-office barrel'),
      p('LAW', 'Governor Lawson\'s tortoises'), p('BCH', 'Black lava beaches'), g('CHA', 'Chatham Island'), g('JAM', 'James Island'),
    ],
  },
];

export const travel = [
  ['$PTG', 'Down the Patagonian coast', 'BAY', 'PBC', 2],
  ['$FLK', 'By the Falklands', 'ANC', 'MGL', 2],
  ['$WST', 'Through the Strait of Magellan', 'MGL', 'PRT', 2],
  ['$CHI', 'Up the Chilean coast', 'PBC', 'CAL', 2],
  ['$LIM', 'By Callao and Lima', 'CAL', 'CHA', 2],
  ['$PAC', 'Out into the Pacific', 'PRT', 'JAM', 2],
];

export const weather = [
  ['~GAL', 'Gale off Cape Horn', 6],
  ['~SEA', 'Seasickness', 3],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
