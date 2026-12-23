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
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.73); a game averages 34 rounds and 22.0 tiles put back (1,000 games, seed 11, 4 players)',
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

export const icons = {
  FOR: '🌳', BTL: '🪲', BOT: '🌴', SLV: '⛓️', BTF: '🏠', COR: '⛰️', SUG: '⛰️', FAZ: '🐎', BAY: '🌊', ANC: '⚓',
  FGN: '🛶', WUL: '🏘️', BGL: '🌊', GLC: '🧊', CAN: '🛶', FST: '🌲', HRN: '🌊', GOO: '⚓', PBC: '🌊', MGL: '🌊',
  HLS: '🏘️', AND: '🏔️', SHL: '🐚', QLT: '⛰️', MNS: '⛏️', QKE: '🌋', CHL: '🏝️', SNT: '🏘️', PRT: '⚓', CAL: '🛣️',
  TRT: '🐢', IGU: '🦎', FIN: '🐦', MOC: '🐦', CRA: '🌋', PST: '📮', LAW: '🐢', BCH: '🏖️', CHA: '🏝️', JAM: '🏝️',
  $PTG: '⛵', $FLK: '⛵', $WST: '⛵', $CHI: '⛵', $LIM: '⛵', $PAC: '⛵', '~GAL': '🌊', '~SEA': '🤢',
};

// For the Guidebook. HMS Beagle sailed in 1831 to survey South America's coasts, with the young Charles Darwin aboard as
// naturalist. His Journal of Researches (1839) and his diary tell the story.
export const history = {
  FOR: { now: 'Rio de Janeiro, Brazil', src: 'Darwin, Journal of Researches, ch. 2', text: 'Darwin\'s first tropical forest left him in wonder.' },
  BTL: { now: 'Rio de Janeiro, Brazil', src: 'Darwin, Journal of Researches, ch. 2', text: 'Beetles had been his passion at Cambridge; here he collected them by the hundred.' },
  BOT: { now: 'Rio de Janeiro, Brazil', src: 'Darwin, Journal of Researches, ch. 2', text: 'The botanical garden.' },
  SLV: { now: 'Brazil', src: 'Darwin, Journal of Researches, ch. 21', text: 'Darwin was horrified by slavery in Brazil and quarrelled with FitzRoy about it.' },
  BTF: { now: 'Rio de Janeiro, Brazil', src: 'Darwin, Beagle Diary', text: 'He lodged in a cottage at Botafogo for three months.' },
  COR: { now: 'Rio de Janeiro, Brazil', src: 'Darwin, Journal of Researches, ch. 2', text: 'He climbed the mountain over the city.' },
  SUG: { now: 'Rio de Janeiro, Brazil', src: 'Darwin, Journal of Researches, ch. 2', text: 'The granite peak at the bay\'s mouth.' },
  FAZ: { now: 'Rio de Janeiro state, Brazil', src: 'Darwin, Journal of Researches, ch. 2', text: 'He rode inland to a coffee estate.' },
  BAY: { now: 'Rio de Janeiro, Brazil', src: 'Darwin, Journal of Researches, ch. 2', text: 'The great bay.' },
  ANC: { now: 'Rio de Janeiro, Brazil', src: 'FitzRoy, Narrative', text: 'The Beagle\'s anchorage.' },
  FGN: { now: 'Tierra del Fuego, Chile', src: 'Darwin, Journal of Researches, ch. 10', text: 'FitzRoy brought back three Fuegians he had taken to England, among them Jemmy Button.' },
  WUL: { now: 'Navarino Island, Chile', src: 'Darwin, Journal of Researches, ch. 10', text: 'Jemmy Button was landed here in 1833. A year later he had gone back to his old life, by his own choice.' },
  BGL: { now: 'Tierra del Fuego, Chile–Argentina', src: 'Darwin, Journal of Researches, ch. 10', text: 'The channel discovered on the first voyage and named after the ship.' },
  GLC: { now: 'Tierra del Fuego, Chile', src: 'Darwin, Journal of Researches, ch. 10', text: 'A glacier fell into the sea and its wave nearly swept away the boats; Darwin helped save them.' },
  CAN: { now: 'Tierra del Fuego, Chile', src: 'Darwin, Journal of Researches, ch. 10', text: 'Fuegians lived in bark canoes, a fire burning in each.' },
  FST: { now: 'Tierra del Fuego, Chile', src: 'Darwin, Journal of Researches, ch. 11', text: 'Dark forests of southern beech.' },
  HRN: { now: 'Cape Horn, Chile', src: 'Darwin, Journal of Researches, ch. 10', text: 'The Beagle beat off the Horn for weeks against the wind.' },
  GOO: { now: 'Tierra del Fuego, Argentina', src: 'Darwin, Journal of Researches, ch. 10', text: 'Where Darwin first met the Fuegians, in December 1832.' },
  PBC: { now: 'Tierra del Fuego, Chile', src: 'Darwin, Journal of Researches, ch. 10', text: 'A sound south of the channel.' },
  MGL: { now: 'Strait of Magellan, Chile', src: 'Darwin, Journal of Researches, ch. 11', text: 'The strait between the continent and Tierra del Fuego.' },
  HLS: { now: 'Valparaíso, Chile', src: 'Darwin, Journal of Researches, ch. 12', text: 'A port climbing up steep hills.' },
  AND: { now: 'Chile–Argentina', src: 'Darwin, Journal of Researches, ch. 15', text: 'In 1835 Darwin crossed the Andes and back by two passes.' },
  SHL: { now: 'Andes, Chile–Argentina', src: 'Darwin, Journal of Researches, ch. 15', text: 'He found fossil sea shells high in the mountains: the land had risen.' },
  QLT: { now: 'Chile', src: 'Darwin, Journal of Researches, ch. 12', text: 'He climbed this peak and could see both the Andes and the Pacific.' },
  MNS: { now: 'Chile', src: 'Darwin, Journal of Researches, ch. 16', text: 'Miners carried 200-pound loads up from the depths, living on beans and bread.' },
  QKE: { now: 'Concepción, Chile', src: 'Darwin, Journal of Researches, ch. 14', text: 'On 20 February 1835 an earthquake levelled Concepción. Darwin saw the coast had been raised.' },
  CHL: { now: 'Chiloé, Chile', src: 'Darwin, Journal of Researches, ch. 13', text: 'A rainy, forested island.' },
  SNT: { now: 'Santiago, Chile', src: 'Darwin, Journal of Researches, ch. 12', text: 'The capital.' },
  PRT: { now: 'Valparaíso, Chile', src: 'Darwin, Journal of Researches, ch. 12', text: 'The port.' },
  CAL: { now: 'Callao, Peru', src: 'Darwin, Journal of Researches, ch. 16', text: 'The road north to Lima\'s port.' },
  TRT: { now: 'Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'Darwin rode on the giant tortoises.' },
  IGU: { now: 'Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'The only lizards that feed in the sea, "imps of darkness", Darwin called them.' },
  FIN: { now: 'Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'Darwin collected finches but did not note which island each came from; their meaning came clear later.' },
  MOC: { now: 'Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'He noticed the mockingbirds differed from island to island, a seed of his theory.' },
  CRA: { now: 'Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'Islands of volcanic cones.' },
  PST: { now: 'Floreana, Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'Whalers left letters in a barrel for passing ships to carry home.' },
  LAW: { now: 'Floreana, Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'The vice-governor said he could tell which island a tortoise came from by its shell.' },
  BCH: { now: 'Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'Beaches of black lava.' },
  CHA: { now: 'San Cristóbal, Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'The first island Darwin landed on, in September 1835.' },
  JAM: { now: 'Santiago, Galápagos, Ecuador', src: 'Darwin, Journal of Researches, ch. 17', text: 'He camped here for a week.' },
  $PTG: { src: 'Darwin, Journal of Researches', text: 'Down the coast of Patagonia, where Darwin dug up giant fossil mammals.' },
  $FLK: { src: 'Darwin, Journal of Researches, ch. 9', text: 'By the Falkland Islands, newly taken by Britain.' },
  $WST: { src: 'Darwin, Journal of Researches, ch. 11', text: 'Through the Strait of Magellan.' },
  $CHI: { src: 'Darwin, Journal of Researches', text: 'Up the coast of Chile, surveying.' },
  $LIM: { src: 'Darwin, Journal of Researches, ch. 16', text: 'By Callao and Lima.' },
  $PAC: { src: 'Darwin, Journal of Researches, ch. 17', text: 'Out into the Pacific.' },
  '~GAL': { src: 'Darwin, Journal of Researches, ch. 10', text: 'A great sea off the Horn nearly swamped the Beagle in January 1833. It locks day 6 until the next turn of whoever drew it.' },
  '~SEA': { src: 'Darwin, Beagle Diary', text: 'Darwin was seasick throughout the five-year voyage. It locks day 3 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'MGL': 3, 'PRT': 4, 'SNT': 1, 'BAY': 3, 'CAN': 3, 'CHL': 2, 'COR': 1, 'FAZ': 1, 'FOR': 1, 'FST': 1,
  'GLC': 1, 'GOO': 1, 'HLS': 1, 'HRN': 1, 'IGU': 1, 'MNS': 1, 'PBC': 2, 'QKE': 1, 'QLT': 1, 'SHL': 1,
  'SLV': 1, 'WUL': 1, 'BGL': 3, 'BOT': 3, 'BTL': 3, 'CRA': 1, 'FIN': 1, 'JAM': 3, 'SUG': 1, 'TRT': 1,
  'BCH': 3, 'LAW': 1, 'MOC': 1, 'PST': 1, 'CAL': 3, 'BTF': 3, 'CHA': 3, 'FGN': 1, '$CHI': 1, '$FLK': 1,
  '$LIM': 1, '$PAC': 1, '$PTG': 1, '$WST': 1, 'ANC': 3, 'AND': 3,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [
  ['CAL', 'PRT'], ['MGL', 'PBC'], ['ANC', 'BAY'], ['AND', 'CAL'], ['BGL', 'MGL'], ['CAL', 'CHL'], ['CAL', 'HLS'], ['CAL', 'MNS'],
  ['CAL', 'QKE'], ['CAL', 'QLT'], ['CHA', 'JAM'], ['BCH', 'CHA'], ['BCH', 'JAM'], ['CAN', 'PBC'], ['CHA', 'CRA'], ['CHA', 'FIN'],
  ['CHA', 'IGU'], ['CHA', 'LAW'], ['CHA', 'MOC'], ['PRT', 'SHL'], ['PRT', 'SNT'], ['ANC', 'BOT'], ['ANC', 'BTF'], ['ANC', 'BTL'],
  ['ANC', 'COR'], ['ANC', 'FAZ'], ['ANC', 'FOR'], ['ANC', 'SLV'], ['BAY', 'SUG'], ['FGN', 'FST'], ['FGN', 'GLC'], ['FGN', 'GOO'],
  ['FGN', 'HRN'], ['FGN', 'MGL'], ['FGN', 'WUL'], ['FST', 'GLC'], ['PST', 'TRT'], ['CRA', 'PST'], ['CRA', 'TRT'], ['FIN', 'PST'],
  ['FIN', 'TRT'], ['GOO', 'PBC'], ['HRN', 'PBC'], ['IGU', 'PST'], ['AND', 'CHL'], ['AND', 'HLS'], ['AND', 'MNS'], ['AND', 'QKE'],
  ['AND', 'QLT'], ['AND', 'SHL'], ['BAY', 'BOT'], ['BGL', 'CAN'], ['BGL', 'WUL'], ['BTF', 'BTL'], ['BTF', 'COR'], ['BTF', 'FAZ'],
  ['BTF', 'FOR'], ['BTF', 'SLV'], ['JAM', 'LAW'], ['JAM', 'MOC'], ['LAW', 'MOC'], ['BCH', 'LAW'], ['BCH', 'MOC'], ['BOT', 'SUG'],
  ['BTL', 'SUG'],
];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
