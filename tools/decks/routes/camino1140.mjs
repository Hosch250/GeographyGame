// The Camino (1140) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md). A trail
// under Europe.
// The Camino Francés as the Codex Calixtinus describes it, written around 1140: the first pilgrims' guide, with its
// stages, its bridges, its good and bad rivers and its warnings about the people along the way.
// Source: Codex Calixtinus, Book V (the Pilgrim's Guide).
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'Camino1140Deck',
  title: 'The Camino',
  kind: 'trail',
  countries: ['FRA', 'ESP'],
  tileSet: 'Camino1140',
  era: 'then',
  year: 1140,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.63); a game averages 39 rounds and 38.2 tiles put back (1,000 games, seed 11, 4 players)',
};

export const days = ['S W W C', 'W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Navarre', [
    ['OST', 'Ostabat, where the French roads meet', 'start', 2],
    ['SJP', 'Saint-Jean-Pied-de-Port', 'start', 2],
    ['SOM', 'The Somport road', 'start', 2],
    ['CIS', 'The Cize pass', 'walk', 2],
    ['RLD', 'Roland\'s Cross', 'walk', 2],
    ['RNC', 'Roncesvalles hospital', 'camp', 2],
    ['PAM', 'Pamplona', 'walk', 2],
    ['PRN', 'Puente la Reina', 'camp', 2],
    ['EST', 'Estella', 'walk', 2],
  ]],
  ['La Rioja and Castile', [
    ['SLD', 'The poisoned Salado', 'walk', 2],
    ['LOG', 'Logroño', 'walk', 2],
    ['NAJ', 'Nájera', 'camp', 2],
    ['SDC', 'Santo Domingo de la Calzada', 'camp', 2],
    ['OCA', 'The Montes de Oca', 'walk', 2],
    ['BUR', 'Burgos', 'camp', 2],
    ['HSP', 'Hospital del Rey', 'walk', 2],
  ]],
  ['The Meseta and León', [
    ['FRO', 'Frómista', 'walk', 2],
    ['CAR', 'Carrión', 'camp', 2],
    ['SAH', 'Sahagún', 'walk', 2],
    ['LEO', 'León and San Isidoro', 'camp', 2],
    ['ORB', 'The bridge at Órbigo', 'walk', 2],
    ['AST', 'Astorga', 'walk', 2],
    ['RAB', 'Rabanal', 'camp', 2],
    ['FER', 'The iron cross', 'walk', 2],
  ]],
  ['El Bierzo and Galicia', [
    ['PON', 'Ponferrada', 'walk', 2],
    ['VFR', 'Villafranca del Bierzo', 'camp', 2],
    ['CEB', 'O Cebreiro', 'walk', 2],
    ['TRI', 'Triacastela\'s limestone', 'camp', 2],
    ['PTM', 'Portomarín', 'walk', 2],
    ['PAL', 'Palas de Rei', 'camp', 2],
    ['LAV', 'Washing at Lavacolla', 'walk', 2],
    ['MGD', 'Monte del Gozo', 'walk', 2],
    ['SCO', 'Santiago cathedral', 'finish', 2],
    ['PDG', 'The Pórtico de la Gloria', 'finish', 2],
  ]],
];

export const anyStage = [
  ['HOS', 'Pilgrims\' hospital', 'camp', 2],
  ['SCL', 'The scallop shell', 'walk', 2],
  ['BRG', 'A bridge built for pilgrims', 'walk', 2],
];

export const transport = [
  ['$MUL', 'A mule for the baggage', 2],
  ['$FRY', 'A ferryman', 2],
];

export const weather = [
  ['~SNW', 'Snow on the Cize pass', 1],
  ['~RAN', 'Galician rain', 6],
];

export const links = [];

export const icons = {
  OST: '🔀', SJP: '🏘️', SOM: '⛰️', CIS: '🏔️', RLD: '✝️', RNC: '🏠', PAM: '🏰', PRN: '🌉', EST: '🍞',
  SLD: '☠️', LOG: '🌉', NAJ: '👑', SDC: '🐓', OCA: '🌲', BUR: '🏰', HSP: '🏠',
  FRO: '⛪', CAR: '🏘️', SAH: '⛪', LEO: '👑', ORB: '🌉', AST: '🧱', RAB: '🏘️', FER: '✝️',
  PON: '🌉', VFR: '⛪', CEB: '🏔️', TRI: '🪨', PTM: '🌉', PAL: '🏘️', LAV: '💧', MGD: '⛰️', SCO: '⛪', PDG: '🗿',
  HOS: '🏠', SCL: '🐚', BRG: '🌉', $MUL: '🫏', $FRY: '⛴️', '~SNW': '❄️', '~RAN': '🌧️',
};

// For the Guidebook. Around 1140 the fifth book of the Codex Calixtinus, a guide for pilgrims, described this road.
export const history = {
  OST: { now: 'Ostabat-Asme, France', src: 'Codex Calixtinus, book V, ch. 1', text: 'Three of the four French pilgrim roads met near Ostabat before crossing the Pyrenees.' },
  SJP: { now: 'Saint-Jean-Pied-de-Port, France', src: 'Codex Calixtinus, book V', text: 'The town at the foot of the Cize pass.' },
  SOM: { now: 'Somport pass, France–Spain', src: 'Codex Calixtinus, book V, ch. 1, 4', text: 'The fourth road crossed by the Somport, past the hospice of Santa Cristina, and joined the rest at Puente la Reina.' },
  CIS: { now: 'Puerto de Ibañeta, Spain', src: 'Codex Calixtinus, book V, ch. 7', text: 'A climb so high, the guide says, that one seems able to touch the sky.' },
  RLD: { now: 'Puerto de Ibañeta, Spain', src: 'Codex Calixtinus, book V, ch. 7', text: 'Pilgrims planted crosses where Charlemagne was said to have raised one, and prayed toward Santiago.' },
  RNC: { now: 'Roncesvalles, Spain', src: 'Codex Calixtinus, book V; Song of Roland', text: 'A hospital for pilgrims founded around 1127, near the pass where legend placed Roland\'s death.' },
  PAM: { now: 'Pamplona, Spain', src: 'Codex Calixtinus, book V', text: 'The capital of Navarre.' },
  PRN: { now: 'Puente la Reina, Spain', src: 'Codex Calixtinus, book V, ch. 1', text: 'Where all the roads became one, at a bridge built for pilgrims by a queen.' },
  EST: { now: 'Estella-Lizarra, Spain', src: 'Codex Calixtinus, book V', text: 'The guide praises it for good bread, excellent wine, meat and fish.' },
  SLD: { now: 'Near Lorca, Navarre, Spain', src: 'Codex Calixtinus, book V, ch. 6', text: 'The guide warns not to let a horse drink from the Salado: locals waited with knives to skin the dead animals.' },
  LOG: { now: 'Logroño, Spain', src: 'Codex Calixtinus, book V', text: 'A town at a bridge over the Ebro.' },
  NAJ: { now: 'Nájera, Spain', src: 'Codex Calixtinus, book V', text: 'An old royal seat of Navarre with a great monastery.' },
  SDC: { now: 'Santo Domingo de la Calzada, Spain', src: 'Codex Calixtinus, book V, ch. 5', text: 'The hermit Domingo built a road and bridge here for pilgrims. The legend of a roast cock that crowed came later.' },
  OCA: { now: 'Montes de Oca, Spain', src: 'Codex Calixtinus, book V', text: 'Wooded hills feared for robbers.' },
  BUR: { now: 'Burgos, Spain', src: 'Codex Calixtinus, book V', text: 'A royal city of Castile. Its Gothic cathedral came a century later.' },
  HSP: { now: 'Burgos, Spain', src: 'Codex Calixtinus, book V', text: 'Burgos had pilgrims\' hospitals. The great Hospital del Rey was founded in 1195.' },
  FRO: { now: 'Frómista, Spain', src: 'Codex Calixtinus, book V', text: 'A town with the Romanesque church of San Martín, built in 1066.' },
  CAR: { now: 'Carrión de los Condes, Spain', src: 'Codex Calixtinus, book V', text: 'A busy town, the guide says, rich in bread, wine and meat.' },
  SAH: { now: 'Sahagún, Spain', src: 'Codex Calixtinus, book V', text: 'A rich town with a powerful Cluniac abbey.' },
  LEO: { now: 'León, Spain', src: 'Codex Calixtinus, book V, ch. 8', text: 'The royal city, where pilgrims visited Saint Isidore\'s relics.' },
  ORB: { now: 'Hospital de Órbigo, Spain', src: 'Codex Calixtinus, book V', text: 'A long bridge across the river Órbigo.' },
  AST: { now: 'Astorga, Spain', src: 'Codex Calixtinus, book V', text: 'A Roman walled town on the edge of the mountains.' },
  RAB: { now: 'Rabanal del Camino, Spain', src: 'Codex Calixtinus, book V, ch. 2', text: 'The guide ends a stage at Rabanal, "the captive".' },
  FER: { now: 'Foncebadón, Spain', src: 'Tradition', text: 'Pilgrims leave a stone at the foot of an iron cross on a pole.', debated: 'How old the custom is is unknown.' },
  PON: { now: 'Ponferrada, Spain', src: 'Codex Calixtinus, book V', text: 'Named for an iron-reinforced bridge built for pilgrims at the end of the 1000s.' },
  VFR: { now: 'Villafranca del Bierzo, Spain', src: 'Codex Calixtinus, book V', text: 'A town of French settlers.' },
  CEB: { now: 'O Cebreiro, Spain', src: 'Codex Calixtinus, book V', text: 'A hospice at the top of the pass into Galicia.' },
  TRI: { now: 'Triacastela, Spain', src: 'Codex Calixtinus, book V, ch. 6', text: 'Pilgrims took a stone of limestone here and carried it to the kilns at Castañeda, to make lime for the cathedral.' },
  PTM: { now: 'Portomarín, Spain', src: 'Codex Calixtinus, book V', text: 'A bridge over the Miño.' },
  PAL: { now: 'Palas de Rei, Spain', src: 'Codex Calixtinus, book V, ch. 2', text: 'A stage town in Galicia.' },
  LAV: { now: 'Lavacolla, Spain', src: 'Codex Calixtinus, book V, ch. 6', text: 'Pilgrims washed in the stream here before reaching Santiago, out of love for the apostle.' },
  MGD: { now: 'Monte do Gozo, Santiago, Spain', src: 'Codex Calixtinus, book V', text: 'The hill from which pilgrims first saw the cathedral.' },
  SCO: { now: 'Santiago de Compostela, Spain', src: 'Codex Calixtinus, book V, ch. 9', text: 'The Romanesque cathedral over the apostle James\'s tomb, still being built.' },
  PDG: { now: 'Santiago de Compostela, Spain', src: 'Inscription on the lintel, 1188', text: 'The carved west portal of Master Mateo, begun nearly 30 years later, in 1168.' },
  HOS: { src: 'Codex Calixtinus, book V, ch. 4', text: 'The guide names three great hospices: Jerusalem, Mont-Joux and Santa Cristina at Somport.' },
  SCL: { src: 'Codex Calixtinus, book I, sermon Veneranda dies', text: 'Pilgrims bought scallop shells at Santiago as a sign they had made it.' },
  BRG: { src: 'Codex Calixtinus, book V, ch. 5', text: 'The guide names the men who built and mended the road, and prays for them.' },
  $MUL: { src: 'Codex Calixtinus, book V', text: 'Richer pilgrims rode or took a mule for the baggage.' },
  $FRY: { src: 'Codex Calixtinus, book V, ch. 7', text: 'The guide damns ferrymen who overloaded their boats and robbed pilgrims.' },
  '~SNW': { src: 'Codex Calixtinus, book V, ch. 7', text: 'Snow could close the Cize pass. It locks day 1 until the next turn of whoever drew it.' },
  '~RAN': { src: 'Codex Calixtinus, book V, ch. 7', text: 'Galicia: woods, rivers, meadows, apples, and rain. It locks day 6 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'FER': 4, 'FRO': 4, 'LEO': 4, 'ORB': 3, 'RAB': 3, 'RLD': 2, 'SJP': 2, 'SOM': 2, 'TRI': 2, 'VFR': 1,
  '$FRY': 3, '$MUL': 3, 'AST': 3, 'CAR': 3, 'CEB': 1, 'CIS': 1, 'EST': 1, 'LAV': 1, 'MGD': 1, 'OST': 1,
  'PAL': 1, 'PAM': 1, 'PDG': 2, 'PON': 1, 'PRN': 1, 'PTM': 1, 'RNC': 1, 'SCO': 2, 'SLD': 1, 'OCA': 2,
  'SAH': 2, 'SDC': 1, 'BUR': 2, 'HSP': 2, 'LOG': 2, 'NAJ': 2, 'BRG': 3, 'SCL': 3, 'HOS': 3,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [
  ['$FRY', '$MUL'], ['$FRY', 'BRG'], ['$FRY', 'HOS'], ['$FRY', 'SCL'], ['$MUL', 'BRG'], ['$MUL', 'HOS'], ['$MUL', 'SCL'], ['BRG', 'HOS'],
  ['BRG', 'SCL'], ['HOS', 'SCL'], ['$FRY', 'AST'], ['$FRY', 'CAR'], ['$FRY', 'FER'], ['$FRY', 'FRO'], ['$FRY', 'LEO'], ['$FRY', 'ORB'],
  ['$FRY', 'RAB'], ['$FRY', 'SAH'], ['$MUL', 'AST'], ['$MUL', 'CAR'], ['$MUL', 'FER'], ['$MUL', 'FRO'], ['$MUL', 'LEO'], ['$MUL', 'ORB'],
  ['$MUL', 'RAB'], ['BRG', 'BUR'], ['BRG', 'HSP'], ['BRG', 'LOG'], ['BRG', 'NAJ'], ['BRG', 'OCA'], ['BRG', 'SAH'], ['BRG', 'SDC'],
  ['BRG', 'SLD'], ['BUR', 'HOS'], ['BUR', 'SCL'], ['HOS', 'HSP'], ['HOS', 'LOG'], ['HOS', 'NAJ'], ['HOS', 'OCA'], ['HOS', 'SAH'],
  ['HOS', 'SDC'], ['HOS', 'SLD'], ['HSP', 'SCL'], ['LOG', 'SCL'], ['NAJ', 'SCL'], ['OCA', 'SCL'], ['SAH', 'SCL'], ['SCL', 'SDC'],
  ['SCL', 'SLD'], ['AST', 'CAR'], ['AST', 'FER'], ['AST', 'FRO'], ['AST', 'LEO'], ['AST', 'ORB'], ['AST', 'RAB'], ['CAR', 'FER'],
  ['CAR', 'FRO'], ['CAR', 'LEO'], ['CAR', 'ORB'], ['CAR', 'RAB'], ['FER', 'FRO'], ['FER', 'LEO'], ['FER', 'ORB'], ['FER', 'RAB'],
  ['FRO', 'LEO'], ['FRO', 'ORB'], ['FRO', 'RAB'], ['LEO', 'ORB'], ['LEO', 'RAB'], ['ORB', 'RAB'], ['AST', 'BRG'], ['AST', 'HOS'],
  ['$MUL', 'BUR'], ['$MUL', 'HSP'], ['$MUL', 'LOG'], ['$MUL', 'NAJ'], ['$MUL', 'OCA'], ['$MUL', 'SAH'], ['$MUL', 'SDC'], ['$MUL', 'SLD'],
  ['$FRY', 'BUR'], ['$FRY', 'HSP'], ['$FRY', 'LOG'], ['$FRY', 'NAJ'], ['$FRY', 'OCA'], ['$FRY', 'SDC'], ['$FRY', 'SLD'], ['BUR', 'HSP'],
  ['BUR', 'LOG'], ['BUR', 'NAJ'], ['BUR', 'OCA'], ['BUR', 'SAH'], ['BUR', 'SDC'], ['BUR', 'SLD'], ['CEB', 'SCL'], ['LAV', 'SCL'],
  ['MGD', 'SCL'], ['PAL', 'SCL'], ['PDG', 'SCL'], ['PON', 'SCL'], ['PTM', 'SCL'], ['SCL', 'SCO'], ['SCL', 'TRI'], ['SCL', 'VFR'],
  ['BRG', 'CEB'], ['BRG', 'LAV'], ['BRG', 'MGD'], ['BRG', 'PAL'], ['BRG', 'PDG'], ['BRG', 'PON'], ['BRG', 'PTM'], ['BRG', 'SCO'],
  ['BRG', 'TRI'], ['BRG', 'VFR'], ['CAR', 'SCL'], ['FER', 'HOS'], ['FRO', 'HOS'], ['HOS', 'LEO'], ['HOS', 'ORB'], ['HOS', 'RAB'],
  ['CAR', 'HOS'], ['CEB', 'HOS'], ['CIS', 'HOS'], ['EST', 'HOS'], ['HOS', 'LAV'], ['HOS', 'MGD'], ['HOS', 'OST'], ['HOS', 'PAL'],
  ['HOS', 'PAM'], ['HOS', 'PDG'], ['HOS', 'PON'], ['HOS', 'PRN'], ['HOS', 'PTM'], ['HOS', 'RNC'], ['HOS', 'SCO'], ['HSP', 'SAH'],
  ['LOG', 'SAH'], ['NAJ', 'SAH'], ['OCA', 'SAH'], ['SAH', 'SDC'], ['SAH', 'SLD'], ['HSP', 'LOG'], ['HSP', 'NAJ'], ['HSP', 'OCA'],
  ['HSP', 'SDC'], ['HSP', 'SLD'], ['LOG', 'NAJ'], ['LOG', 'OCA'], ['LOG', 'SDC'], ['LOG', 'SLD'], ['NAJ', 'OCA'], ['NAJ', 'SDC'],
  ['NAJ', 'SLD'], ['OCA', 'SDC'],
];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
