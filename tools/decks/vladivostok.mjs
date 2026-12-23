// Vladivostok destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from Vladivostok station for the Trans-Siberian and suburban trains, the sea terminal for the island ferries, or Knevichi Airport (VVO).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VladivostokDeck',
  title: 'Vladivostok',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.79, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centre: [
    ['TSB', 'Trans-Siberian terminus marker', 0.5, 3],
    ['STA', 'Vladivostok railway station', 0.5, 3],
    ['FIG', 'Fighters for Soviet Power Square', 0.5, 3],
    ['ARB', 'Admiral Fokin Street', 0.5, 3],
    ['ARS', 'Arsenyev Museum', 0.5, 3],
    ['PRI', 'Primorye art gallery', 0.5, 3],
    ['GUM', 'GUM courtyards', 0.5, 3],
    ['MIL', 'Millionka quarter', 0.5, 3],
    ['TRI', 'Triumphal Arch of Nicholas II', 0.5, 3],
    ['CAT', 'Pokrovsky Cathedral', 0.5, 3],
    ['MAR', 'Mariinsky Primorsky Stage', 0.5, 3, 'pm'],
    ['MKT', 'Fish market', 0.5, 3, 'am'],
    ['CRA', 'King crab dinner', 0.5, 3, 'pm'],
    ['URC', 'Sea urchin', 0.5, 3],
    ['KOR', 'Korean food', 0.5, 3],
    ['PIL', 'Pelmeni', 0.5, 3],
  ],
  harbour: [
    ['GOL', 'Golden Horn Bridge', 0.5, 3, 'pm'],
    ['EAG', 'Eagle\'s Nest lookout', 0.5, 2, 'pm'],
    ['SSM', 'S-56 submarine museum', 0.5, 3],
    ['RED', 'Red Pennant ship museum', 0.5, 3],
    ['MEM', 'Pacific Fleet memorial', 0.5, 3],
    ['HAR', 'Harbour cruise', 0.5, 3],
    ['SPO', 'Sports Harbour embankment', 0.5, 3],
    ['AQU', 'Primorsky Oceanarium', 0.5, 3],
    ['TOK', 'Tokarevsky lighthouse', 0.5, 3],
  ],
  fortress: [
    ['FOR', 'Vladivostok Fortress Museum', 0.5, 2],
    ['VOR', 'Voroshilov Battery', 0.5, 2],
    ['FNT', 'Fort No. 7 tunnels', 0.5, 2],
  ],
  russkyIsland: [
    ['RUS', 'Russky Island', 1, 3],
    ['RBR', 'Russky Bridge', 0.5, 3],
    ['FEU', 'Far Eastern Federal University', 0.5, 2],
    ['TOB', 'Tobizin Cape', 1, 2],
    ['NOV', 'Novosiltsev battery', 0.5, 2],
  ],
  coastAndIslands: [
    ['SHA', 'Shamora beach', 1, 3],
    ['GLA', 'Glass Beach', 0.5, 2],
    ['POP', 'Popov Island', 1, 3],
    ['RIK', 'Rikord Island', 1, 2],
    ['PET', 'Petrov Island', 1, 3],
  ],
  furtherOut: [
    ['LAN', 'Land of the Leopard National Park', 1, 3],
    ['SAF', 'Primorsky Safari Park tigers', 1, 3],
    ['NAK', 'Nakhodka', 1, 3],
    ['LAZ', 'Lazovsky reserve', 1, 3],
    ['KHA', 'Khabarovsk', 1, 3],
    ['SKI', 'Ski at Sinegorye', 1, 3],
    ['VVO', 'Knevichi Airport', 0.5, 3],
  ],
  transport: [
    ['$TRN', 'Trans-Siberian Railway', 0.5, 3],
    ['$FUN', 'Funicular railway', 0.5, 2],
    ['$FER', 'Ferry to Popov Island', 0.5, 2],
    ['$BUS', 'City bus', 0.5, 2],
  ],
};

export const links = [
  // the centre
  ['STA', 'TSB'], ['STA', 'FIG'], ['FIG', 'ARB'], ['ARB', 'ARS'], ['ARS', 'PRI'], ['ARB', 'GUM'], ['GUM', 'MIL'],
  ['MIL', 'TRI'], ['TRI', 'CAT'], ['CAT', 'ARB'], ['FIG', 'MKT'], ['MKT', 'CRA'], ['CRA', 'URC'], ['KOR', 'MIL'],
  ['PIL', 'ARB'], ['MAR', 'GOL'],
  // the harbour
  ['FIG', 'GOL'], ['GOL', 'EAG'], ['EAG', 'ARB'], ['TRI', 'SSM'], ['SSM', 'RED'], ['RED', 'MEM'], ['MEM', 'HAR'],
  ['HAR', 'SPO'], ['SPO', 'AQU'], ['AQU', 'TOK'], ['SPO', 'ARB'],
  // the fortress
  ['FOR', 'SPO'], ['VOR', 'RUS'], ['FNT', 'FIG'],
  // Russky Island
  ['RBR', 'RUS'], ['RUS', 'FEU'], ['RUS', 'TOB'], ['RUS', 'NOV'], ['TOK', 'RBR'],
  // the coast and islands
  ['SHA', 'GLA'], ['POP', 'RIK'], ['RIK', 'PET'],
  // further out
  ['VVO', 'SAF'], ['SAF', 'LAN'], ['LAN', 'NAK'], ['NAK', 'LAZ'], ['LAZ', 'PET'], ['SKI', 'VVO'], ['SHA', 'FIG'],
  ['STA', 'KHA'],
  // transport
  ['$TRN', 'STA'], ['$TRN', 'VVO'], ['$TRN', 'KHA'], ['$TRN', 'SHA'], ['$TRN', 'NAK'], ['$FUN', 'EAG'],
  ['$FUN', 'FIG'], ['$FER', 'HAR'], ['$FER', 'POP'], ['$FER', 'RIK'], ['$FER', 'RUS'], ['$BUS', 'FIG'],
  ['$BUS', 'GOL'], ['$BUS', 'RUS'], ['$BUS', 'SHA'], ['$BUS', 'VVO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
