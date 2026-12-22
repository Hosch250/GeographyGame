// Via Francigena (990) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md). A trail
// under Europe.
// Archbishop Sigeric of Canterbury went to Rome for his pallium in 990 and listed the 79 places he stopped at on the
// way home. This trail walks his list the pilgrims' way, Canterbury to Rome. Places lead with the names he wrote
// where the list gives one.
// Source: Sigeric's itinerary, British Library Cotton MS Tiberius B V.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'ViaFrancigena990Deck',
  title: 'Via Francigena',
  kind: 'trail',
  countries: ['GBR', 'FRA', 'CHE', 'ITA'],
  tileSet: 'ViaFrancigena990',
  era: 'then',
  year: 990,
  summary: 'not balanced yet',
};

export const days = ['S W C', 'W W C', 'W W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Kent and Picardy', [
    ['CNT', 'Canterbury', 'start', 2],
    ['BLS', 'The archbishop\'s blessing', 'start', 2],
    ['DOV', 'Dover', 'walk', 2],
    ['SUM', 'Sumeran', 'camp', 2],
    ['GSN', 'Guînes', 'walk', 2],
    ['TRW', 'Thérouanne', 'camp', 2],
    ['ARR', 'Arras', 'walk', 2],
  ]],
  ['Champagne and Burgundy', [
    ['LAO', 'Laon', 'camp', 2],
    ['RHM', 'Reims cathedral', 'walk', 2],
    ['CHA', 'Châlons', 'camp', 2],
    ['BAR', 'Bar-sur-Aube', 'walk', 2],
    ['LNG', 'Langres', 'camp', 2],
    ['BES', 'Besançon', 'walk', 2],
    ['PON', 'Pontarlier', 'walk', 2],
  ]],
  ['The Alps', [
    ['LAU', 'Lausanne', 'camp', 2],
    ['VEV', 'Vevey', 'walk', 2],
    ['SMA', 'Saint-Maurice abbey', 'camp', 2],
    ['BSB', 'The Great St Bernard', 'walk', 2],
    ['HSP', 'The pass hospice', 'camp', 2],
    ['AOS', 'Aosta', 'walk', 2],
    ['IVR', 'Ivrea', 'walk', 2],
  ]],
  ['Lombardy and the Apennines', [
    ['VCL', 'Vercelli', 'camp', 2],
    ['PAV', 'Pavia', 'walk', 2],
    ['PCZ', 'Piacenza', 'walk', 2],
    ['FID', 'Fidenza', 'camp', 2],
    ['MBR', 'Mons Bardonis', 'walk', 2],
    ['PTR', 'Pontremoli', 'camp', 2],
    ['LUN', 'Luni', 'walk', 2],
  ]],
  ['Tuscany and Lazio', [
    ['LUC', 'Lucca and the Volto Santo', 'walk', 2],
    ['SGM', 'San Gimignano', 'camp', 2],
    ['SIE', 'Siena', 'walk', 2],
    ['SQR', 'San Quirico', 'camp', 2],
    ['BOL', 'Bolsena', 'walk', 2],
    ['VIT', 'Viterbo', 'walk', 2],
    ['SUT', 'Sutri', 'camp', 2],
    ['MGD', 'Monte Mario, the Mount of Joy', 'walk', 2],
    ['SPT', 'Saint Peter\'s', 'finish', 2],
    ['PAL', 'The pallium from the pope', 'finish', 2],
  ]],
];

export const anyStage = [
  ['HOS', 'A pilgrims\' hostel', 'camp', 2],
  ['ABB', 'Monastery guesthouse', 'camp', 2],
  ['REL', 'Relics on the way', 'walk', 2],
];

export const transport = [
  ['$CHN', 'Crossing the Channel', 2],
  ['$HRS', 'A borrowed horse', 2],
];

export const weather = [
  ['~SNW', 'Snow on the pass', 4],
  ['~FLD', 'The Po in flood', 5],
];

export const links = [];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
