// Bruges (1400) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The richest market in northern Europe: Italian bankers, Hanse merchants and English wool, the Burgundian court, and
// the Zwin channel bringing ships up to Damme before it silted up.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Bruges1400Deck',
  title: 'Bruges',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.28, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1400,
};

export const areas = {
  markt: [
    ['MKT', 'The Markt', 0.5, 3, 'am'], ['BEL', 'The belfry', 0.5, 3], ['CLH', 'The cloth hall', 0.5, 3],
    ['WTR', 'The Waterhalle', 0.5, 3], ['CRY', 'The town crier', 0.5, 3], ['JST', 'A tournament in the square', 0.5, 3, 'pm'],
  ],
  burg: [
    ['STH', 'The new town hall', 0.5, 3], ['BLD', 'The Basilica of the Holy Blood', 0.5, 3], ['DON', 'St Donatian\'s', 0.5, 3],
    ['PRV', 'The Proosdij', 0.5, 3], ['PRC', 'The Holy Blood procession', 0.5, 4, 'am'],
  ],
  beurs: [
    ['BRS', 'The Ter Beurse inn', 0.5, 3], ['GEN', 'The Genoese lodge', 0.5, 3], ['FLO', 'The Florentine lodge', 0.5, 3],
    ['VEN', 'The Venetian consuls', 0.5, 3], ['BNK', 'A money changer', 0.5, 2, 'am'], ['HNS', 'The Hanse kontor', 0.5, 3],
  ],
  canals: [
    ['RYE', 'The Rozenhoedkaai', 0.5, 2], ['DYV', 'The Dijver', 0.5, 3], ['CRN', 'The great crane', 0.5, 2],
    ['SPN', 'The Spanish quay', 0.5, 3], ['EST', 'The Easterlings\' house', 0.5, 3], ['BRT', 'A canal boat', 0.5, 1],
  ],
  south: [
    ['OLV', 'Church of Our Lady', 0.5, 3], ['STJ', 'St John\'s Hospital', 0.5, 3], ['BEG', 'The Beguinage', 0.5, 3],
    ['MIN', 'The Minnewater', 0.5, 3], ['PRK', 'The Prinsenhof', 0.5, 3],
  ],
  craft: [
    ['WEA', 'The weavers\' quarter', 0.5, 3], ['ILL', 'Manuscript illuminators', 0.5, 3], ['GUI', 'A guild feast', 0.5, 2, 'pm'],
    ['TAV', 'A tavern on the square', 0.5, 2, 'pm'], ['MIL', 'The windmills on the ramparts', 0.5, 3], ['GTS', 'The town gates', 0.5, 3],
  ],
  dayTrips: [
    ['DAM', 'Damme', 1, 3], ['SLU', 'Sluis harbour', 1, 2], ['ZWN', 'The Zwin channel', 1, 4], ['GNT', 'Ghent', 1, 3],
    ['YPR', 'Ypres cloth hall', 1, 3], ['TER', 'Ter Doest abbey', 1, 2], ['OST', 'Ostend fishing village', 1, 2],
    ['ARD', 'Ardenburg', 1, 3],
  ],
  transport: [
    ['$BOT', 'A barge on the canal', 0.5, 3], ['$CRT', 'A carter', 0.5, 3], ['$HRS', 'A hired horse', 0.5, 2],
  ],
};

export const links = [
  ['markt', 'burg'], ['markt', 'beurs'], ['markt', 'craft'], ['burg', 'canals'], ['beurs', 'canals'], ['canals', 'south'],
  ['south', 'craft'], ['GTS', 'DAM'], ['GTS', 'GNT'], ['SPN', 'DAM'],
  ['$BOT', 'canals'], ['$BOT', 'DAM'], ['$BOT', 'SLU'], ['$BOT', 'ZWN'], ['$BOT', 'GNT'], ['$CRT', 'craft'], ['$CRT', 'YPR'],
  ['$CRT', 'TER'], ['$CRT', 'ARD'], ['$HRS', 'markt'], ['$HRS', 'OST'], ['$HRS', 'YPR'], ['$HRS', 'GNT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
