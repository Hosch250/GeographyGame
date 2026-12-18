// Camino de Santiago trail deck (Grand Tour plan, design/deck-tiles/camino.md). Opens with a win on Spain.
// The Camino Francés from the Pyrenees to Santiago de Compostela.
// Branches: Over the Pyrenees by the Route Napoléon and Orisson (napoleon) or the Valcarlos road (valcarlos); one
// Camino from Roncesvalles on.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'CaminoDeck',
  title: 'Camino de Santiago',
  kind: 'trail',
  country: 'ESP',
  tileSet: 'Camino',
  region: 2,
  summary: 'not balanced yet',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['The Pyrenees', [
    ['SJP', 'Saint-Jean-Pied-de-Port', 'start', 2, 'all'],
    ['CRE', 'Pilgrim credential', 'start', 2, 'all'],
    ['ORI', 'Orisson', 'camp', 2, 'napoleon'],
    ['NAP', 'Route Napoléon', 'walk', 2, 'napoleon'],
    ['VAL', 'Valcarlos route', 'walk', 2, 'valcarlos'],
    ['RON', 'Roncesvalles', 'camp', 2, 'all'],
    ['PIL', 'Pilgrims\' mass at Roncesvalles', 'walk', 2, 'all'],
  ]],
  ['Navarre and La Rioja', [
    ['ZUB', 'Zubiri', 'camp', 2, 'all'],
    ['PAM', 'Pamplona', 'camp', 2, 'all'],
    ['PER', 'Alto del Perdón', 'walk', 2, 'all'],
    ['EUN', 'Eunate', 'walk', 2, 'all'],
    ['PUE', 'Puente la Reina', 'camp', 2, 'all'],
    ['EST', 'Estella', 'camp', 2, 'all'],
    ['IRA', 'Irache wine fountain', 'walk', 2, 'all'],
    ['LOG', 'Logroño tapas on Calle Laurel', 'camp', 2, 'all'],
    ['NAJ', 'Nájera', 'camp', 2, 'all'],
    ['SDC', 'Santo Domingo de la Calzada', 'camp', 2, 'all'],
  ]],
  ['The Meseta', [
    ['BUR', 'Burgos', 'camp', 2, 'all'],
    ['CAT', 'Burgos Cathedral', 'walk', 2, 'all'],
    ['HON', 'Hontanas', 'camp', 2, 'all'],
    ['SAN', 'San Antón ruins', 'walk', 2, 'all'],
    ['CAS', 'Castrojeriz', 'camp', 2, 'all'],
    ['MOS', 'Alto de Mostelares', 'walk', 2, 'all'],
    ['FRO', 'Frómista', 'camp', 2, 'all'],
    ['CAR', 'Carrión de los Condes', 'camp', 2, 'all'],
    ['SAH', 'Sahagún', 'camp', 2, 'all'],
    ['LEO', 'León', 'camp', 2, 'all'],
    ['LCA', 'León Cathedral glass', 'walk', 2, 'all'],
    ['HOS', 'Hospital de Órbigo bridge', 'walk', 2, 'all'],
    ['AST', 'Astorga', 'camp', 2, 'all'],
    ['GAU', 'Gaudí\'s Episcopal Palace', 'walk', 2, 'all'],
  ]],
  ['The mountains', [
    ['RAB', 'Rabanal del Camino', 'camp', 2, 'all'],
    ['CRU', 'Cruz de Ferro', 'walk', 2, 'all'],
    ['MOL', 'Molinaseca', 'camp', 2, 'all'],
    ['PON', 'Ponferrada Templar castle', 'camp', 2, 'all'],
    ['VIL', 'Villafranca del Bierzo', 'camp', 2, 'all'],
    ['CEB', 'O Cebreiro', 'camp', 2, 'all'],
    ['TRI', 'Triacastela', 'camp', 2, 'all'],
    ['SAM', 'Samos Monastery', 'walk', 2, 'all'],
  ]],
  ['Galicia', [
    ['SAR', 'Sarria', 'start', 2, 'all'],
    ['POR', 'Portomarín', 'camp', 2, 'all'],
    ['PAL', 'Palas de Rei', 'camp', 2, 'all'],
    ['MEL', 'Melide octopus', 'camp', 2, 'all'],
    ['ARZ', 'Arzúa', 'camp', 2, 'all'],
    ['MON', 'Monte do Gozo', 'walk', 2, 'all'],
    ['SAT', 'Santiago de Compostela', 'finish', 2, 'all'],
  ]],
  ['After Santiago', [
    ['CMP', 'Compostela certificate', 'walk', 2, 'all'],
    ['BOT', 'Botafumeiro mass', 'walk', 2, 'all'],
    ['FIN', 'Finisterre', 'finish', 2, 'all'],
    ['MUX', 'Muxía', 'finish', 2, 'all'],
  ]],
];

export const anyStage = [
  ['ALB', 'Albergue', 'camp', 2],
  ['MEN', 'Pilgrim menu', 'walk', 2],
  ['BLI', 'Blister care', 'walk', 2],
  ['STA', 'Sello stamp', 'walk', 2],
];

export const transport = [
  ['$BAG', 'Bag transfer', 2, 'all'],
  ['$BUS', 'Meseta bus skip', 2, 'all'],
  ['$TAX', 'Taxi to the albergue', 2, 'all'],
  ['$TRN', 'Train to Sarria', 2, 'all'],
];

export const weather = [
  ['~HEA', 'Meseta heat', 3],   // Stage 3
  ['~SNO', 'Snow on the Napoléon route', 1],   // Stage 1
  ['~RAI', 'Galician rain', 4],   // Stage 5
];

export const links = [];

export const icons = {
  SJP: '⛴️', CRE: '🎒', ORI: '⛺', NAP: '🥾', VAL: '🥾', RON: '⛺', PIL: '🥾', ZUB: '⛺', PAM: '⛺', PER: '🥾', EUN: '🥾',
  PUE: '⛺', EST: '⛺', IRA: '🍷', LOG: '🍽️', NAJ: '⛺', SDC: '⛺', BUR: '⛺', CAT: '⛪', HON: '⛺', SAN: '🏛️', CAS: '⛺',
  MOS: '🥾', FRO: '⛺', CAR: '⛺', SAH: '⛺', LEO: '⛺', LCA: '⛪', HOS: '🌉', AST: '⛺', GAU: '🏰', RAB: '⛺', CRU: '🥾',
  MOL: '⛺', PON: '🏰', VIL: '⛺', CEB: '⛺', TRI: '⛺', SAM: '🛕', SAR: '🎒', POR: '⛴️', PAL: '⛺', MEL: '⛺', ARZ: '⛺',
  MON: '🥾', SAT: '🏁', CMP: '🥾', BOT: '🥾', FIN: '🏁', MUX: '🏁', ALB: '🛖', MEN: '🍽️', BLI: '🥾', STA: '🥾',
  $BAG: '🥾', $BUS: '🚌', $TAX: '🛖', $TRN: '🚂', '~HEA': '🥵', '~SNO': '🌨️', '~RAI': '🌧️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
