// Bruges (1400) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The richest market in northern Europe: Italian bankers, Hanse merchants and English wool, the Burgundian court, and
// the Zwin channel bringing ships up to Damme before it silted up.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Bruges1400Deck',
  title: 'Bruges',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 1.02, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1400,
};

export const areas = {
  markt: [
    ['MKT', 'The Markt', 0.5, 1, 'am'], ['BEL', 'The belfry', 0.5, 1], ['CLH', 'The cloth hall', 0.5, 1],
    ['WTR', 'The Waterhalle', 0.5, 1], ['CRY', 'The town crier', 0.5, 1], ['JST', 'A tournament in the square', 0.5, 1, 'pm'],
  ],
  burg: [
    ['STH', 'The new town hall', 0.5, 2], ['BLD', 'The Basilica of the Holy Blood', 0.5, 1], ['DON', 'St Donatian\'s', 0.5, 1],
    ['PRV', 'The Proosdij', 0.5, 1], ['PRC', 'The Holy Blood procession', 0.5, 1, 'am'],
    ['STN', 'The Steen prison', 0.5, 1],
  ],
  beurs: [
    ['BRS', 'The Ter Beurse inn', 0.5, 2], ['GEN', 'The Genoese lodge', 0.5, 1], ['FLO', 'The Florentine lodge', 0.5, 1],
    ['VEN', 'The Venetian consuls', 0.5, 1], ['BNK', 'A money changer', 0.5, 1, 'am'], ['HNS', 'The Hanse kontor', 0.5, 1],
  ],
  canals: [
    ['RYE', 'The Rozenhoedkaai', 0.5, 2], ['DYV', 'The Dijver', 0.5, 2], ['CRN', 'The great crane', 0.5, 2],
    ['SPN', 'The Spanish quay', 0.5, 2], ['EST', 'The Easterlings\' house', 0.5, 2], ['BRT', 'A canal boat', 0.5, 2],
    ['AUB', 'The Augustinian bridge', 0.5, 2],
  ],
  south: [
    ['OLV', 'Church of Our Lady', 0.5, 2], ['STJ', 'St John\'s Hospital', 0.5, 2], ['BEG', 'The Beguinage', 0.5, 2],
    ['MIN', 'The Minnewater', 0.5, 2], ['PRK', 'The Prinsenhof', 0.5, 2],
    ['SSV', 'St Saviour\'s Church', 0.5, 2],
    ['GRT', 'The Gruuthuse palace', 0.5, 2],
    ['VRM', 'The Friday market', 0.5, 2],
    ['SMP', 'The Smedenpoort', 0.5, 2],
  ],
  craft: [
    ['WEA', 'The weavers\' quarter', 0.5, 1], ['ILL', 'Manuscript illuminators', 0.5, 1], ['GUI', 'A guild feast', 0.5, 1, 'pm'],
    ['TAV', 'A tavern on the square', 0.5, 1, 'pm'], ['MIL', 'The windmills on the ramparts', 0.5, 1], ['GTS', 'The town gates', 0.5, 2],
  ],
  dayTrips: [
    ['DAM', 'Damme', 1, 2], ['SLU', 'Sluis harbour', 1, 2], ['ZWN', 'The Zwin channel', 1, 2], ['GNT', 'Ghent', 1, 2],
    ['YPR', 'Ypres cloth hall', 1, 2], ['TER', 'Ter Doest abbey', 1, 2], ['OST', 'Ostend fishing village', 1, 2],
    ['ARD', 'Ardenburg', 1, 2],
    ['DUN', 'The Abbey of the Dunes', 1, 2],
    ['KOR', 'Kortrijk and the Golden Spurs', 1, 2],
    ['MID', 'Middelburg', 1, 2],
  ],
  north: [
    ['SJK', 'St James\'s Church', 0.5, 1],
    ['SGI', 'St Giles\'s Church', 0.5, 1],
    ['LGR', 'The Langerei', 0.5, 1],
    ['POT', 'The Potterie hospital', 0.5, 1],
    ['EZP', 'The Ezelpoort', 0.5, 2],
  ],
  east: [
    ['KRP', 'The Kruispoort', 0.5, 1],
    ['MAL', 'The castle of Male', 0.5, 1],
  ],
  transport: [
    ['$BOT', 'A barge on the canal', 0.5, 2], ['$CRT', 'A carter', 0.5, 2], ['$HRS', 'A hired horse', 0.5, 2],
  ],
};

export const links = [
  ['BEL', 'STN'], ['WTR', 'PRV'], ['JST', 'BNK'], ['MKT', 'BRS'], ['CRY', 'TAV'], ['JST', 'GUI'], ['PRC', 'BRT'],
  ['STH', 'RYE'], ['HNS', 'EST'], ['GEN', 'CRN'], ['DYV', 'GRT'], ['RYE', 'OLV'], ['PRK', 'ILL'], ['SSV', 'GUI'],
  ['GTS', 'DAM'], ['GTS', 'GNT'], ['SPN', 'DAM'], ['$BOT', 'EST'], ['$BOT', 'DAM'], ['$BOT', 'SLU'], ['$BOT', 'ZWN'],
  ['$BOT', 'GNT'], ['$CRT', 'ILL'], ['$CRT', 'YPR'], ['$CRT', 'TER'], ['$CRT', 'ARD'], ['$HRS', 'WTR'], ['$HRS', 'OST'],
  ['$HRS', 'YPR'], ['$HRS', 'GNT'], ['SGI', 'EST'], ['SJK', 'CRN'], ['KRP', 'STH'], ['MAL', 'PRC'], ['EZP', 'SLU'],
  ['EZP', '$CRT'], ['KRP', 'GNT'], ['KRP', '$HRS'], ['SMP', 'OST'], ['SMP', '$CRT'], ['LGR', 'DAM'], ['LGR', '$BOT'],
  ['MAL', '$HRS'], ['DUN', 'SMP'], ['DUN', '$HRS'], ['KOR', 'KRP'], ['KOR', '$HRS'], ['MID', '$BOT'], ['MID', 'SLU'],
  // retune: transport lines and new links
  ['TER', 'POT'], ['ARD', 'KRP'],
  // retune: transport lines and new links
  ['JST', 'TAV'], ['MKT', 'TAV'], ['CRY', 'GUI'], ['JST', 'BRS'], ['FLO', 'GUI'], ['JST', 'FLO'], ['MKT', 'BNK'],
  ['BRS', 'CRN'], ['JST', 'VEN'], ['CLH', 'TAV'], ['BNK', 'CRN'], ['CRY', 'BNK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
