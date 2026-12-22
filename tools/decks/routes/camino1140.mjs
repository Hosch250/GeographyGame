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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
