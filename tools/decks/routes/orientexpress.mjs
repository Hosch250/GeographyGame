// Orient Express journey deck (Grand Tour plan, design/deck-tiles/orientexpress.md). Needs wins on Paris, Venice, Vienna and Istanbul.
// Paris → Venice → Vienna → Istanbul on the night trains. 18 slots over 11 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'OrientExpressDeck',
  title: 'Orient Express',
  kind: 'journey',
  countries: ['FRA', 'ITA', 'AUT', 'TUR'],
  tileSet: 'OrientExpress',
  region: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.70); a game averages 34 rounds and 27.4 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const legs = [
  {
    name: 'Paris', days: 2, full: [], places: [
      ['EIF', 'Eiffel Tower', 0.5, 2],
      ['LOU', 'Louvre', 0.5, 2],
      ['ORS', 'Musée d\'Orsay', 0.5, 2],
      ['NDP', 'Notre-Dame', 0.5, 2],
      ['SEI', 'Seine dinner cruise', 0.5, 2, 'pm'],
      ['MON', 'Montmartre', 0.5, 2],
      ['CAF', 'Café terrace', 0.5, 2],
      ['TRA', 'Le Train Bleu restaurant', 0.5, 2],
      ['CDG', 'Charles de Gaulle Airport', 0.5, 2, null, true],
      ['GDL', 'Gare de Lyon', 0.5, 2, null, true],
      ['GDE', 'Gare de l\'Est', 0.5, 2, null, true],
      ['CON', 'Conciergerie', 0.5, 1],
      ['ARC', 'Arc de Triomphe rooftop', 0.5, 1],
    ],
  },
  {
    name: 'Venice', days: 2, full: [], places: [
      ['SMS', 'St. Mark\'s Square', 0.5, 2],
      ['BAS', 'St. Mark\'s Basilica', 0.5, 2],
      ['DOG', 'Doge\'s Palace', 0.5, 2],
      ['GON', 'Gondola ride', 0.5, 2, 'pm'],
      ['RIA', 'Rialto Bridge and market', 0.5, 2],
      ['GCA', 'Grand Canal by vaporetto', 0.5, 2],
      ['MUR', 'Murano glass', 0.5, 2],
      ['BUR', 'Burano', 0.5, 2],
      ['CIC', 'Cicchetti crawl', 0.5, 2, 'pm'],
      ['HAR', 'Harry\'s Bar Bellini', 0.5, 2, 'pm'],
      ['VCE', 'Marco Polo Airport', 0.5, 2, null, true],
      ['SLU', 'Santa Lucia Station', 0.5, 2, null, true],
      ['CAM', 'Campanile di San Marco', 0.5, 1],
    ],
  },
  {
    name: 'Vienna', days: 2, full: [], places: [
      ['SCH', 'Schönbrunn Palace', 0.5, 2],
      ['HOF', 'Hofburg', 0.5, 2],
      ['STE', 'St. Stephen\'s Cathedral', 0.5, 2],
      ['BEL', 'Belvedere and The Kiss', 0.5, 2],
      ['OPE', 'State Opera', 0.5, 2, 'pm'],
      ['SAC', 'Sachertorte at the Hotel Sacher', 0.5, 2],
      ['KAF', 'Coffeehouse', 0.5, 2],
      ['RIE', 'Riesenrad', 0.5, 2],
      ['HEU', 'Heuriger wine tavern', 0.5, 2, 'pm'],
      ['SRS', 'Spanish Riding School', 0.5, 2],
      ['VIE', 'Vienna Airport', 0.5, 2, null, true],
      ['WHB', 'Wien Hauptbahnhof', 0.5, 2, null, true],
      ['KHM', 'Kunsthistorisches Museum', 0.5, 1],
      ['NAS', 'Naschmarkt', 0.5, 1, 'am'],
    ],
  },
  {
    name: 'Istanbul', days: 2, full: [1], places: [
      ['HAS', 'Hagia Sophia', 0.5, 2],
      ['TOP', 'Topkapı Palace', 0.5, 2],
      ['BLM', 'Blue Mosque', 0.5, 2],
      ['GBZ', 'Grand Bazaar', 0.5, 2],
      ['CIS', 'Basilica Cistern', 0.5, 2],
      ['BOS', 'Bosphorus cruise', 1, 2],
      ['PER', 'Pera Palace Hotel', 0.5, 2],
      ['HAM', 'Hammam', 0.5, 2],
      ['TUR', 'Turkish delight and tea', 0.5, 2],
      ['IST', 'Istanbul Airport', 0.5, 2, null, true],
      ['SIR', 'Sirkeci Station', 0.5, 2, null, true],
      ['GAL', 'Galata Tower', 0.5, 1],
      ['PRI', 'Princes\' Islands (Büyükada)', 1, 1],
      ['EDI', 'Edirne Selimiye Mosque', 1, 1],
      ['BRS', 'Bursa and Uludağ', 1, 1],
    ],
  },
];

export const travel = [
  ['$SIM', 'Simplon Tunnel night train', 'GDL', 'SLU', 2],
  ['$ALP', 'Over the Alps', 'GDE', 'SLU', 2],
  ['$SEM', 'Semmering Railway', 'SLU', 'WHB', 2],
  ['$DAN', 'Danube night train via Budapest', 'WHB', 'SIR', 2],
  ['$BUC', 'Bucharest stopover', 'WHB', 'SIR', 2],
  ['$NJT', 'Nightjet sleeper', 'SLU', 'WHB', 2],
  ['$FVE', 'Flight from Paris to Venice', 'CDG', 'VCE', 1],
  ['$FVI', 'Flight from Venice to Vienna', 'VCE', 'VIE', 1],
  ['$FIS', 'Flight from Vienna to Istanbul', 'VIE', 'IST', 1],
];

// days count the travel days: Paris 1-2, travel, Venice 4-5, travel, Vienna 7-8, travel, Istanbul 10-11
export const weather = [
  ['~SNO', 'Snowdrifts in the Balkans', 3],   // a travel day
  ['~ACQ', 'Acqua alta', 4],   // Leg 2
  ['~STR', 'Rail strike', 1],   // Leg 1
];

export const icons = {
  EIF: '🗼', LOU: '📍', ORS: '📍', NDP: '📍', SEI: '⛴️', MON: '📍', CAF: '☕', TRA: '🚂', CDG: '✈️', GDL: '🚉',
  GDE: '🚉', SMS: '🏙️', BAS: '⛪', DOG: '🏰', GON: '📍', RIA: '🛍️', GCA: '📍', MUR: '📍', BUR: '📍', CIC: '📍',
  HAR: '🍷', VCE: '✈️', SLU: '🚉', SCH: '🏰', HOF: '📍', STE: '⛪', BEL: '📍', OPE: '🎭', SAC: '🛖', KAF: '☕',
  RIE: '📍', HEU: '🍷', SRS: '📍', VIE: '✈️', WHB: '🚉', HAS: '📍', TOP: '🏰', BLM: '🕌', GBZ: '🛍️', CIS: '⛪',
  BOS: '⛴️', PER: '🏰', HAM: '♨️', TUR: '☕', IST: '✈️', SIR: '🚉', $SIM: '🚂', $ALP: '🚆', $SEM: '🚂', $DAN: '🚂',
  $BUC: '🚆', $NJT: '🚂', '~SNO': '🌨️', '~ACQ': '🌊', '~STR': '🪧',
  $FVE: '✈️', $FVI: '✈️', $FIS: '✈️', CON: '⛓️', ARC: '🏛️', CAM: '🗼', KHM: '🖼️', NAS: '🧺', GAL: '🗼',
  PRI: '🚲', EDI: '🕌', BRS: '⛷️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$ALP': 2, '$BUC': 2, '$DAN': 2, '$FIS': 1, '$FVE': 1, '$FVI': 1, '$NJT': 2, '$SEM': 2, '$SIM': 2, 'WHB': 2,
  'SIR': 2, 'SLU': 2, 'IST': 2, 'VIE': 2, 'VCE': 2, 'CDG': 1, 'GDE': 1, 'GDL': 1, 'BLM': 1, 'BOS': 1,
  'BRS': 1, 'CIS': 1, 'EDI': 1, 'GAL': 1, 'GBZ': 1, 'HAM': 1, 'HAS': 1, 'PER': 1, 'PRI': 1, 'TOP': 1,
  'TUR': 1, 'BEL': 1, 'HEU': 1, 'HOF': 1, 'KAF': 1, 'KHM': 1, 'NAS': 1, 'OPE': 1, 'RIE': 1, 'SAC': 1,
  'SCH': 1, 'SRS': 1, 'STE': 1, 'ARC': 1, 'BAS': 1, 'BUR': 1, 'CAF': 1, 'CAM': 1, 'CIC': 1, 'CON': 1,
  'DOG': 1, 'EIF': 1, 'GCA': 1, 'GON': 1, 'HAR': 1, 'LOU': 1, 'MON': 1, 'MUR': 1, 'NDP': 1, 'ORS': 1,
  'RIA': 1, 'SEI': 1, 'SMS': 1, 'TRA': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
