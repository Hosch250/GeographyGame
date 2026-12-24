// Tour du Mont Blanc trail deck (Grand Tour plan, design/deck-tiles/tmb.md). Opens with a win on Chamonix.
// Round Mont Blanc through France, Italy and Switzerland over 9–11 days.
// Branches: The standard tour (std), with the Col des Fours variant (fours) past Les Chapieux, and the Fenêtre
// d'Arpette (arpette) or the Bovine route (bovine) into Trient.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'TourDuMontBlancDeck',
  title: 'Tour du Mont Blanc',
  kind: 'trail',
  countries: ['FRA', 'ITA', 'CHE'],
  tileSet: 'TourDuMontBlanc',
  region: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.73); a game averages 24 rounds and 18.6 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Les Houches', [
    ['HOU', 'Les Houches', 'start', 2, 'all'],
    ['CHX', 'Chamonix', 'start', 2, 'all'],
    ['BEL', 'Bellevue cable car', 'walk', 2, 'all'],
    ['VOZ', 'Col de Voza', 'walk', 2, 'all'],
  ]],
  ['Les Contamines', [
    ['BIO', 'Bionnassay suspension bridge', 'walk', 2, 'all'],
    ['MIA', 'Refuge de Miage', 'camp', 2, 'all'],
    ['CNT', 'Les Contamines', 'camp', 2, 'all'],
  ]],
  ['Col du Bonhomme', [
    ['NDG', 'Notre-Dame de la Gorge', 'walk', 2, 'all'],
    ['ROM', 'Roman road', 'walk', 2, 'all'],
    ['BAL', 'Chalet de la Balme', 'camp', 2, 'all'],
    ['BON', 'Col du Bonhomme', 'walk', 2, 'all'],
    ['CRB', 'Croix du Bonhomme refuge', 'camp', 2, 'all'],
  ]],
  ['Les Chapieux', [
    ['FOU', 'Col des Fours', 'walk', 2, 'fours'],
    ['CHA', 'Les Chapieux', 'camp', 2, 'std'],
    ['GLA', 'Refuge des Mottets', 'camp', 2, 'all'],
  ]],
  ['Col de la Seigne', [
    ['SEI', 'Col de la Seigne', 'walk', 2, 'all'],
    ['ELI', 'Rifugio Elisabetta', 'camp', 2, 'all'],
    ['VEN', 'Val Veny', 'walk', 2, 'all'],
    ['LCO', 'Lac Combal', 'walk', 2, 'all'],
  ]],
  ['Courmayeur', [
    ['MFB', 'Mont Favre balcony', 'walk', 2, 'all'],
    ['RMV', 'Rifugio Maison Vieille', 'camp', 2, 'all'],
    ['COU', 'Courmayeur', 'camp', 2, 'all'],
    ['SKY', 'Skyway Monte Bianco', 'walk', 2, 'all'],
  ]],
  ['Val Ferret', [
    ['BER', 'Rifugio Bertone', 'camp', 2, 'all'],
    ['MBL', 'Mont de la Saxe balcony', 'walk', 2, 'all'],
    ['RIF', 'Rifugio Bonatti', 'camp', 2, 'all'],
    ['ELE', 'Rifugio Elena', 'camp', 2, 'all'],
    ['GFE', 'Grand Col Ferret', 'walk', 2, 'all'],
    ['FER', 'La Fouly', 'camp', 2, 'all'],
    ['PRA', 'Praz-de-Fort', 'walk', 2, 'all'],
  ]],
  ['Champex', [
    ['CHP', 'Champex-Lac', 'camp', 2, 'all'],
  ]],
  ['Trient', [
    ['BOV', 'Bovine route', 'walk', 2, 'bovine'],
    ['FEN', 'Fenêtre d\'Arpette', 'walk', 2, 'arpette'],
    ['ARP', 'Relais d\'Arpette', 'camp', 2, 'arpette'],
    ['TRI', 'Trient', 'camp', 2, 'all'],
    ['FON', 'Col de la Forclaz', 'walk', 2, 'bovine'],
  ]],
  ['Col de Balme', [
    ['CDB', 'Col de Balme', 'walk', 2, 'all'],
    ['TOU', 'Tré-le-Champ', 'camp', 2, 'all'],
    ['ARG', 'Argentière', 'camp', 2, 'all'],
  ]],
  ['Lac Blanc', [
    ['LAD', 'Ladders of the Aiguillette d\'Argentière', 'walk', 2, 'all'],
    ['LAC', 'Lac Blanc', 'camp', 2, 'all'],
    ['CHE', 'Lacs des Chéserys', 'walk', 2, 'all'],
  ]],
  ['Le Brévent', [
    ['FLE', 'La Flégère', 'walk', 2, 'all'],
    ['BRE', 'Le Brévent', 'walk', 2, 'all'],
    ['PLA', 'Refuge de Bellachat', 'camp', 2, 'all'],
  ]],
  ['Finish', [
    ['FIN', 'Les Houches return', 'finish', 2, 'all'],
    ['CHF', 'Chamonix return', 'finish', 2, 'all'],
  ]],
];

export const transport = [
  ['$BUS', 'Val Ferret bus', 2, 'all', 'Val Ferret'],
  ['$CAB', 'Cable car down', 2, 'all', 'Le Brévent'],
  ['$TRN', 'Mont Blanc Express', 2, 'all', 'Col de Balme'],
  ['$BAG', 'Bag transfer', 2, 'all'],
];

export const weather = [
  ['~STO', 'Afternoon thunderstorm on the cols', 3],   // any high day
  ['~SNO', 'Summer snow on the Col de la Seigne', 2],   // Stage 3
  ['~FOG', 'Mont Blanc in cloud', 3],   // Stage 4
];

export const links = [];

export const icons = {
  HOU: '🎒', CHX: '🎒', BEL: '🚗', VOZ: '🏔️', BIO: '🌉', MIA: '⛺', CNT: '⛺', NDG: '🏞️', ROM: '🚗', BAL: '⛺',
  BON: '🏔️', CRB: '⛺', FOU: '🏔️', CHA: '⛺', GLA: '⛺', SEI: '🏔️', ELI: '⛺', VEN: '🥾', LCO: '🥾', MFB: '🥾',
  RMV: '⛺', COU: '⛺', SKY: '🥾', BER: '⛺', MBL: '🥾', RIF: '⛺', ELE: '⛺', GFE: '🏔️', FER: '⛺', PRA: '🏰', CHP: '⛺',
  BOV: '🥾', FEN: '🥾', ARP: '⛺', TRI: '⛺', FON: '🏔️', CDB: '🏔️', TOU: '⛺', ARG: '⛺', LAD: '🥾', LAC: '⛺',
  CHE: '🥾', FLE: '🥾', BRE: '🥾', PLA: '⛺', FIN: '🏁', CHF: '🏁', $BUS: '🚌', $CAB: '🚗', $TRN: '🚂', $BAG: '🥾',
  '~STO': '⛈️', '~SNO': '🌨️', '~FOG': '🌫️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BAG': 2, 'COU': 1, 'MFB': 1, 'RMV': 1, 'SKY': 1, 'CHP': 1, '$BUS': 1, 'BER': 1, 'ELE': 1, 'FER': 1,
  'GFE': 1, 'MBL': 1, 'PRA': 1, 'RIF': 1, '$TRN': 1, 'ARG': 1, 'BIO': 1, 'CDB': 1, 'CNT': 1, 'GLA': 1,
  'MIA': 1, 'TOU': 1, 'BAL': 1, 'BON': 1, 'CHA': 1, 'CHE': 1, 'CRB': 1, 'ELI': 1, 'FOU': 1, 'LAC': 1,
  'LAD': 1, 'LCO': 1, 'NDG': 1, 'ROM': 1, 'SEI': 1, 'VEN': 1, 'TRI': 1, '$CAB': 1, 'BRE': 1, 'FLE': 1,
  'PLA': 1, 'ARP': 1, 'BOV': 1, 'FEN': 1, 'FON': 1, 'BEL': 1, 'CHX': 1, 'HOU': 1, 'VOZ': 1, 'CHF': 2,
  'FIN': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
