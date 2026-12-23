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
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.67); a game averages 28 rounds and 23.4 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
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
export const copies = {
  'BOT': 1, 'CRE': 1, 'LEO': 1, 'MEL': 1, 'MOS': 1, 'NAP': 1, 'ORI': 1, 'POR': 1, '$BUS': 1, '$TAX': 1,
  '$TRN': 1, 'ALB': 1, 'CEB': 1, 'CMP': 1, 'CRU': 1, 'EST': 1, 'FIN': 2, 'FRO': 1, 'GAU': 1, 'HON': 1,
  'LCA': 1, 'LOG': 1, 'MUX': 1, 'NAJ': 1, 'PAL': 1, 'PON': 1, 'RAB': 1, 'SAH': 1, 'SAM': 1, 'SAN': 1,
  'SAT': 1, 'SDC': 1, 'TRI': 1, 'VIL': 1, '$BAG': 1, 'ARZ': 1, 'BLI': 1, 'EUN': 1, 'HOS': 1, 'MOL': 1,
  'MON': 1, 'PER': 1, 'PUE': 1, 'SAR': 1, 'STA': 1, 'VAL': 1, 'ZUB': 1, 'BUR': 1, 'MEN': 1, 'PAM': 1,
  'PIL': 1, 'RON': 1, 'SJP': 1, 'IRA': 1, 'AST': 1, 'CAS': 1, 'CAR': 1, 'CAT': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [
  ['$BAG', '$BUS'], ['$BAG', '$TAX'], ['$BAG', '$TRN'], ['$BAG', 'ALB'], ['$BAG', 'BLI'], ['$BAG', 'MEN'], ['$BAG', 'STA'], ['$BUS', '$TAX'],
  ['$BUS', '$TRN'], ['$BUS', 'ALB'], ['$BUS', 'BLI'], ['$BUS', 'MEN'], ['$BUS', 'STA'], ['$TAX', '$TRN'], ['$TAX', 'ALB'], ['$TAX', 'BLI'],
  ['$TAX', 'MEN'], ['$TAX', 'STA'], ['$TRN', 'ALB'], ['$TRN', 'BLI'], ['$TRN', 'MEN'], ['$TRN', 'STA'], ['ALB', 'BLI'], ['ALB', 'MEN'],
  ['ALB', 'STA'], ['BLI', 'MEN'], ['BLI', 'STA'], ['MEN', 'STA'], ['$BAG', 'AST'], ['$BAG', 'BUR'], ['$BAG', 'CAR'], ['$BAG', 'CAS'],
  ['$BAG', 'CAT'], ['$BAG', 'FRO'], ['$BAG', 'GAU'], ['$BAG', 'HON'], ['$BAG', 'HOS'], ['$BAG', 'LCA'], ['$BAG', 'LEO'], ['$BAG', 'MOS'],
  ['$BAG', 'SAH'], ['$BAG', 'SAN'], ['$BUS', 'AST'], ['$BUS', 'BUR'], ['$BUS', 'CAR'], ['$BUS', 'CAS'], ['$BUS', 'CAT'], ['$BUS', 'FRO'],
  ['$BUS', 'GAU'], ['$BUS', 'HON'], ['$BUS', 'HOS'], ['$BUS', 'LCA'], ['$TAX', 'EST'], ['$TAX', 'EUN'], ['$TAX', 'IRA'], ['$TAX', 'LEO'],
  ['$TAX', 'LOG'], ['$TAX', 'MOS'], ['$TAX', 'NAJ'], ['$TAX', 'PAM'], ['$TAX', 'PER'], ['$TAX', 'PUE'], ['$TAX', 'SAH'], ['$TAX', 'SAN'],
  ['$TAX', 'SDC'], ['$TAX', 'ZUB'], ['$TRN', 'EST'], ['$TRN', 'EUN'], ['$TRN', 'IRA'], ['$TRN', 'LEO'], ['$TRN', 'LOG'], ['$TRN', 'MOS'],
  ['$TRN', 'NAJ'], ['$TRN', 'PAM'], ['$TRN', 'PER'], ['$TRN', 'PUE'], ['$TRN', 'SAH'], ['$TRN', 'SAN'], ['$TRN', 'SDC'], ['$TRN', 'ZUB'],
  ['ALB', 'EST'], ['ALB', 'EUN'], ['ALB', 'IRA'], ['ALB', 'LEO'], ['ALB', 'LOG'], ['ALB', 'MOS'], ['ALB', 'NAJ'], ['ALB', 'PAM'],
  ['ALB', 'PER'], ['ALB', 'PUE'], ['ALB', 'SAH'], ['ALB', 'SAN'], ['ALB', 'SDC'], ['ALB', 'ZUB'], ['BLI', 'EST'], ['BLI', 'EUN'],
  ['BLI', 'IRA'], ['BLI', 'LEO'], ['BLI', 'LOG'], ['BLI', 'MOS'], ['BLI', 'NAJ'], ['BLI', 'PAM'], ['AST', 'MEN'], ['AST', 'STA'],
  ['BUR', 'MEN'], ['BUR', 'STA'], ['CAR', 'MEN'], ['CAR', 'STA'], ['CAS', 'MEN'], ['CAS', 'STA'], ['CAT', 'MEN'], ['CAT', 'STA'],
  ['FRO', 'MEN'], ['FRO', 'STA'], ['GAU', 'MEN'], ['GAU', 'STA'], ['HON', 'MEN'], ['HON', 'STA'], ['HOS', 'MEN'], ['HOS', 'STA'],
  ['LCA', 'MEN'], ['LCA', 'STA'], ['CEB', 'MEN'], ['CEB', 'STA'], ['CRU', 'MEN'], ['CRU', 'STA'], ['MEN', 'MOL'], ['MEN', 'PON'],
  ['MEN', 'RAB'], ['MEN', 'SAM'], ['MEN', 'TRI'], ['MEN', 'VIL'], ['MOL', 'STA'], ['PON', 'STA'], ['RAB', 'STA'], ['SAM', 'STA'],
  ['STA', 'TRI'], ['STA', 'VIL'], ['MEN', 'PER'], ['MEN', 'PUE'], ['MEN', 'SAH'], ['MEN', 'SAN'], ['MEN', 'SDC'], ['MEN', 'ZUB'],
  ['PER', 'STA'], ['PUE', 'STA'], ['SAH', 'STA'], ['SAN', 'STA'], ['SDC', 'STA'], ['AST', 'BLI'], ['BLI', 'BUR'], ['BLI', 'CAR'],
  ['BLI', 'CAS'], ['BLI', 'CAT'], ['BLI', 'FRO'], ['BLI', 'GAU'], ['BLI', 'HON'], ['BLI', 'HOS'], ['BLI', 'LCA'], ['BLI', 'CEB'],
  ['BLI', 'CRU'], ['BLI', 'MOL'], ['BLI', 'PON'], ['BLI', 'RAB'], ['BLI', 'SAM'], ['BLI', 'TRI'], ['BLI', 'VIL'], ['BLI', 'ZUB'],
  ['BLI', 'PER'], ['BLI', 'PUE'], ['BLI', 'SAH'], ['BLI', 'SAN'], ['BLI', 'SDC'], ['$BUS', 'CEB'], ['$BUS', 'CRU'], ['$BUS', 'EST'],
  ['$BUS', 'EUN'], ['$BUS', 'IRA'], ['$BUS', 'LEO'], ['$BUS', 'LOG'], ['$BUS', 'MOL'], ['$BUS', 'MOS'], ['$BUS', 'NAJ'], ['$BUS', 'PAM'],
  ['$BUS', 'PON'], ['$BUS', 'RAB'], ['$BUS', 'SAM'], ['$BUS', 'TRI'], ['$BUS', 'VIL'], ['$BUS', 'ZUB'], ['$BUS', 'PER'], ['$BUS', 'PUE'],
  ['$BUS', 'SAH'], ['$BUS', 'SAN'], ['$TAX', 'AST'], ['$TAX', 'BUR'], ['$TAX', 'CAR'], ['$TAX', 'CAS'], ['$TAX', 'CAT'], ['$TAX', 'FRO'],
  ['$TAX', 'GAU'], ['$TAX', 'HON'], ['$TAX', 'HOS'], ['$TAX', 'LCA'], ['$TRN', 'AST'], ['$TRN', 'BUR'], ['$TRN', 'CAR'], ['$TRN', 'CAS'],
  ['$TRN', 'CAT'], ['$TRN', 'FRO'], ['$TRN', 'GAU'], ['$TRN', 'HON'], ['$TRN', 'HOS'], ['$TRN', 'LCA'], ['ALB', 'AST'], ['ALB', 'BUR'],
  ['ALB', 'CAR'], ['ALB', 'CAS'], ['ALB', 'CAT'], ['ALB', 'FRO'], ['ALB', 'GAU'], ['ALB', 'HON'], ['ALB', 'HOS'], ['ALB', 'LCA'],
  ['$BAG', 'EST'], ['$BAG', 'EUN'], ['$BAG', 'IRA'], ['$BAG', 'LOG'], ['$BAG', 'NAJ'], ['$BAG', 'PAM'], ['$BAG', 'CEB'], ['$BAG', 'CRU'],
  ['$BAG', 'MOL'], ['$BAG', 'PON'], ['$BAG', 'RAB'], ['$BAG', 'SAM'], ['$BAG', 'SDC'], ['LEO', 'MOS'], ['EST', 'LEO'], ['EST', 'MOS'],
  ['EUN', 'LEO'], ['EUN', 'MOS'], ['IRA', 'LEO'], ['IRA', 'MOS'], ['LEO', 'LOG'], ['LEO', 'NAJ'], ['LEO', 'PAM'], ['LEO', 'TRI'],
  ['LEO', 'VIL'], ['LEO', 'ZUB'], ['LOG', 'MOS'], ['MOS', 'NAJ'], ['MOS', 'PAM'], ['MOS', 'TRI'], ['MOS', 'VIL'], ['MOS', 'ZUB'],
  ['AST', 'LEO'], ['AST', 'MOS'], ['BUR', 'LEO'], ['BUR', 'MOS'], ['CAR', 'LEO'], ['CAR', 'MOS'], ['CAS', 'LEO'], ['CAS', 'MOS'],
  ['CAT', 'LEO'], ['CAT', 'MOS'], ['CEB', 'LEO'], ['CEB', 'MOS'], ['CRU', 'LEO'], ['CRU', 'MOS'], ['EST', 'EUN'], ['EST', 'IRA'],
  ['EST', 'LOG'], ['EST', 'NAJ'], ['EST', 'PAM'], ['EST', 'ZUB'], ['EUN', 'IRA'], ['FRO', 'GAU'], ['FRO', 'HON'], ['FRO', 'HOS'],
  ['FRO', 'LCA'], ['FRO', 'MOL'], ['FRO', 'PER'], ['FRO', 'PON'], ['FRO', 'PUE'], ['FRO', 'RAB'], ['FRO', 'SAH'], ['FRO', 'SAM'],
  ['FRO', 'SAN'], ['FRO', 'SDC'], ['GAU', 'HON'], ['GAU', 'HOS'], ['GAU', 'LCA'], ['GAU', 'MOL'], ['GAU', 'PER'], ['GAU', 'PON'],
  ['GAU', 'PUE'], ['GAU', 'RAB'], ['GAU', 'SAH'], ['GAU', 'SAM'], ['GAU', 'SAN'], ['GAU', 'SDC'], ['HON', 'HOS'], ['HON', 'LCA'],
  ['HON', 'MOL'], ['HON', 'PER'], ['HON', 'PON'], ['HON', 'PUE'], ['HON', 'RAB'], ['HON', 'SAH'], ['HON', 'SAM'], ['HON', 'SAN'],
  ['HON', 'SDC'], ['HOS', 'LCA'], ['HOS', 'MOL'], ['TRI', 'VIL'], ['AST', 'TRI'], ['AST', 'VIL'], ['BUR', 'TRI'], ['BUR', 'VIL'],
  ['CAR', 'TRI'], ['CAR', 'VIL'], ['CAS', 'TRI'], ['CAS', 'VIL'], ['CAT', 'TRI'], ['CAT', 'VIL'], ['CEB', 'TRI'], ['CEB', 'VIL'],
  ['CRU', 'TRI'], ['CRU', 'VIL'], ['AST', 'BUR'], ['AST', 'CAR'], ['AST', 'CAS'], ['AST', 'CAT'], ['AST', 'CEB'], ['AST', 'CRU'],
  ['AST', 'LOG'], ['AST', 'NAJ'], ['AST', 'PAM'], ['AST', 'ZUB'], ['BUR', 'CAR'], ['BUR', 'CAS'], ['BUR', 'CAT'], ['BUR', 'CEB'],
  ['BUR', 'CRU'], ['BUR', 'LOG'], ['BUR', 'NAJ'], ['BUR', 'PAM'], ['BUR', 'ZUB'], ['CAR', 'CAS'], ['CAR', 'CAT'], ['EUN', 'PER'],
  ['EUN', 'PUE'], ['EUN', 'SAH'], ['EUN', 'SAN'], ['EUN', 'SDC'], ['IRA', 'PER'], ['IRA', 'PUE'], ['IRA', 'SAH'], ['IRA', 'SAN'],
  ['IRA', 'SDC'], ['PER', 'PUE'], ['PER', 'SAH'], ['PER', 'SAN'], ['PER', 'SDC'], ['PON', 'RAB'], ['PON', 'SAH'], ['PON', 'SAM'],
  ['PON', 'SAN'], ['PUE', 'SAH'], ['PUE', 'SAN'], ['PUE', 'SDC'], ['RAB', 'SAH'], ['RAB', 'SAM'], ['RAB', 'SAN'], ['SAH', 'SAM'],
  ['SAH', 'SAN'], ['SAH', 'SDC'], ['SAM', 'SAN'], ['SAN', 'SDC'], ['EUN', 'LCA'], ['EUN', 'LOG'], ['EUN', 'NAJ'], ['EUN', 'PAM'],
  ['EUN', 'STA'], ['EUN', 'ZUB'], ['$TAX', 'MOL'], ['$TRN', 'MOL'], ['ALB', 'MOL'], ['ARZ', 'MOL'], ['LCA', 'MOL'], ['MEL', 'MOL'],
  ['MOL', 'MON'], ['MOL', 'PAL'], ['MOL', 'POR'], ['MOL', 'SAR'], ['MOL', 'SAT'], ['$TAX', 'ARZ'], ['$TAX', 'MEL'], ['$TAX', 'MON'],
  ['$TAX', 'PAL'], ['$TAX', 'POR'], ['$TAX', 'SAR'], ['$TAX', 'SAT'], ['$TRN', 'ARZ'], ['$TRN', 'MEL'], ['$TRN', 'MON'], ['$TRN', 'PAL'],
  ['$TRN', 'POR'], ['$TRN', 'SAR'], ['$TRN', 'SAT'], ['ALB', 'ARZ'], ['ALB', 'MEL'], ['ALB', 'MON'], ['ALB', 'PAL'], ['ALB', 'POR'],
  ['ALB', 'SAR'], ['ALB', 'SAT'], ['ARZ', 'MEL'], ['HOS', 'LOG'], ['HOS', 'NAJ'], ['HOS', 'PAM'], ['HOS', 'ZUB'], ['LOG', 'MEN'],
  ['LOG', 'NAJ'], ['LOG', 'PAM'], ['LOG', 'STA'], ['LOG', 'ZUB'], ['MEN', 'NAJ'], ['MEN', 'PAM'], ['NAJ', 'PAM'], ['NAJ', 'STA'],
  ['NAJ', 'ZUB'], ['PAM', 'STA'], ['PAM', 'ZUB'], ['STA', 'ZUB'], ['CEB', 'HOS'], ['CRU', 'HOS'], ['LCA', 'LOG'], ['LCA', 'NAJ'],
  ['LCA', 'PAM'], ['LCA', 'ZUB'], ['CAS', 'HOS'], ['CAS', 'LOG'], ['CAS', 'NAJ'], ['CAS', 'PAM'], ['CAS', 'ZUB'], ['CAT', 'HOS'],
  ['CAT', 'LOG'], ['CAT', 'NAJ'], ['CEB', 'CRU'], ['CEB', 'PON'], ['CEB', 'RAB'], ['CEB', 'SAM'], ['CRE', 'EST'], ['CRE', 'PIL'],
  ['CRE', 'RON'], ['CRE', 'SJP'], ['CRU', 'PON'], ['CRU', 'RAB'], ['CRU', 'SAM'], ['EST', 'PIL'], ['EST', 'RON'], ['EST', 'SJP'],
  ['PIL', 'RON'], ['PIL', 'SJP'], ['RON', 'SJP'], ['$BAG', 'CRE'], ['$BAG', 'PIL'], ['$BAG', 'RON'], ['$BAG', 'SJP'], ['CAR', 'CEB'],
  ['CAR', 'CRU'], ['CAR', 'EST'], ['CAR', 'PON'], ['CAR', 'RAB'], ['CAR', 'SAM'], ['CRE', 'IRA'], ['CRE', 'MEN'], ['CRE', 'NAP'],
  ['IRA', 'ORI'], ['MEN', 'ORI'], ['NAP', 'ORI'], ['ORI', 'PER'], ['ORI', 'PUE'], ['ORI', 'SDC'], ['ORI', 'STA'], ['IRA', 'MEN'],
  ['IRA', 'NAP'], ['IRA', 'STA'], ['IRA', 'VAL'], ['MEN', 'MON'], ['MEN', 'NAP'], ['MEN', 'PAL'], ['MEN', 'POR'], ['MEN', 'SAR'],
  ['MEN', 'SAT'], ['MEN', 'VAL'], ['MON', 'PAL'], ['MON', 'POR'], ['MON', 'SAR'], ['MON', 'SAT'], ['MON', 'STA'], ['MON', 'TRI'],
  ['MON', 'VIL'], ['NAP', 'PER'], ['NAP', 'PUE'], ['NAP', 'SDC'], ['ARZ', 'PON'], ['ARZ', 'RAB'], ['ARZ', 'SAM'], ['ARZ', 'TRI'],
  ['ARZ', 'VIL'], ['CAT', 'LCA'], ['CAT', 'PON'], ['CAT', 'RAB'], ['CAT', 'SAM'], ['LCA', 'PON'], ['LCA', 'RAB'], ['LCA', 'SAM'],
  ['LCA', 'TRI'], ['LCA', 'VIL'], ['MEL', 'PON'], ['MEL', 'RAB'], ['MEL', 'SAM'], ['MEL', 'TRI'], ['MEL', 'VIL'], ['PON', 'TRI'],
  ['PON', 'VIL'], ['RAB', 'TRI'], ['RAB', 'VIL'], ['SAM', 'TRI'], ['SAM', 'VIL'], ['ARZ', 'PAL'], ['ARZ', 'POR'], ['PER', 'VAL'],
  ['PUE', 'VAL'], ['SAR', 'SAT'], ['SDC', 'VAL'], ['$BAG', 'PER'], ['$BAG', 'PUE'], ['$BAG', 'SAR'], ['$BAG', 'SAT'], ['$BAG', 'VAL'],
  ['$BUS', 'SAR'], ['$BUS', 'SAT'], ['$BUS', 'SDC'], ['$BUS', 'VAL'], ['CAS', 'PER'], ['CAS', 'PUE'], ['CAS', 'SDC'], ['CEB', 'SAR'],
  ['CEB', 'SAT'], ['CRU', 'SAR'], ['CRU', 'SAT'], ['EST', 'PER'], ['EST', 'PUE'], ['EST', 'SDC'], ['EST', 'VAL'], ['PAL', 'SAR'],
  ['PIL', 'STA'], ['PIL', 'ZUB'], ['POR', 'STA'], ['RON', 'STA'], ['RON', 'ZUB'], ['SAH', 'ZUB'], ['SAN', 'ZUB'], ['SJP', 'STA'],
  ['SJP', 'ZUB'], ['$TAX', 'PIL'], ['$TAX', 'RON'], ['$TAX', 'SJP'], ['$TRN', 'PIL'], ['$TRN', 'RON'], ['$TRN', 'SJP'], ['ALB', 'PIL'],
  ['ALB', 'RON'], ['ALB', 'SJP'], ['BLI', 'PIL'], ['BLI', 'POR'], ['BLI', 'RON'], ['BLI', 'SJP'], ['BOT', 'POR'], ['BOT', 'STA'],
  ['CMP', 'FIN'], ['CMP', 'MUX'], ['CMP', 'PAL'], ['FIN', 'MUX'], ['FIN', 'PAL'], ['FRO', 'PAM'], ['GAU', 'PAM'], ['HON', 'PAM'],
  ['HOS', 'SAH'], ['HOS', 'SAN'], ['MUX', 'PAL'], ['PAM', 'SAH'], ['PAM', 'SAN'], ['AST', 'FRO'], ['AST', 'GAU'], ['AST', 'HON'],
  ['AST', 'HOS'], ['AST', 'SAH'], ['AST', 'SAN'], ['BUR', 'FRO'], ['BUR', 'GAU'], ['BUR', 'HON'], ['BUR', 'HOS'], ['CAR', 'EUN'],
  ['CAR', 'IRA'], ['CAR', 'LOG'], ['CAR', 'NAJ'], ['CAT', 'CEB'], ['CAT', 'CRU'], ['CAT', 'EUN'], ['CAT', 'IRA'], ['IRA', 'LOG'],
  ['IRA', 'NAJ'], ['CAR', 'MOL'], ['CAR', 'PER'], ['CAR', 'PUE'], ['CAR', 'SDC'], ['CAS', 'CAT'], ['CAS', 'CEB'], ['CAS', 'CRU'],
  ['CAS', 'EUN'], ['CAS', 'IRA'], ['CAT', 'MOL'], ['CAT', 'PER'], ['CAT', 'PUE'],
];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
