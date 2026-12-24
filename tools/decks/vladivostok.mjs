// Vladivostok destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from Vladivostok station for the Trans-Siberian and suburban trains, the sea terminal for the island ferries, or Knevichi Airport (VVO).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VladivostokDeck',
  title: 'Vladivostok',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (mean 1.07, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centre: [
    ['TSB', 'Trans-Siberian terminus marker', 0.5, 2],
    ['STA', 'Vladivostok railway station', 0.5, 2],
    ['FIG', 'Fighters for Soviet Power Square', 0.5, 2],
    ['ARB', 'Admiral Fokin Street', 0.5, 2],
    ['ARS', 'Arsenyev Museum', 0.5, 2],
    ['PRI', 'Primorye art gallery', 0.5, 2],
    ['GUM', 'GUM courtyards', 0.5, 2],
    ['MIL', 'Millionka quarter', 0.5, 2],
    ['TRI', 'Triumphal Arch of Nicholas II', 0.5, 2],
    ['CAT', 'Pokrovsky Cathedral', 0.5, 2],
    ['MAR', 'Mariinsky Primorsky Stage', 0.5, 2, 'pm'],
    ['MKT', 'Fish market', 0.5, 2, 'am'],
    ['CRA', 'King crab dinner', 0.5, 2, 'pm'],
    ['URC', 'Sea urchin', 0.5, 2],
    ['KOR', 'Korean food', 0.5, 2],
    ['PIL', 'Pelmeni', 0.5, 2],
    ['SVE', 'Svetlanskaya Street', 0.5, 2],
    ['CSQ', 'Central Square', 0.5, 2],
    ['LUT', 'St Paul\'s Lutheran church', 0.5, 2],
    ['KHE', 'Khe fish salad', 0.5, 2],
    ['CIR', 'Vladivostok Circus', 0.5, 2],
    ['PUS', 'Pushkin Theatre', 0.5, 2],
    ['OKE', 'Okean cinema', 0.5, 2],
    ['NAV', 'Navy Day parade', 0.5, 2],
    ['BOT', 'Botanical garden', 0.5, 2],
    ['ZOO', 'Sadgorod zoo', 0.5, 2],
    ['KHP', 'Khachapuri', 0.5, 2],
    ['SUS', 'Fresh sushi', 0.5, 2],
    ['SOU', 'Souvenir crab shells', 0.5, 2],
  ],
  harbour: [
    ['GOL', 'Golden Horn Bridge', 0.5, 1, 'pm'],
    ['EAG', 'Eagle\'s Nest lookout', 0.5, 1, 'pm'],
    ['SSM', 'S-56 submarine museum', 0.5, 2],
    ['RED', 'Red Pennant ship museum', 0.5, 2],
    ['MEM', 'Pacific Fleet memorial', 0.5, 2],
    ['HAR', 'Harbour cruise', 0.5, 2],
    ['SPO', 'Sports Harbour embankment', 0.5, 2],
    ['AQU', 'Primorsky Oceanarium', 0.5, 2],
    ['TOK', 'Tokarevsky lighthouse', 0.5, 2],
    ['KEM', 'Korabelnaya embankment', 0.5, 2],
    ['WHE', 'Sports Harbour wheel', 0.5, 2],
  ],
  fortress: [
    ['FOR', 'Vladivostok Fortress Museum', 0.5, 1],
    ['VOR', 'Voroshilov Battery', 0.5, 1],
    ['FNT', 'Fort No. 7 tunnels', 0.5, 1],
    ['BEZ', 'Bezymyannaya battery', 0.5, 1],
  ],
  russkyIsland: [
    ['RUS', 'Russky Island', 1, 2],
    ['RBR', 'Russky Bridge', 0.5, 1],
    ['FEU', 'Far Eastern Federal University', 0.5, 1],
    ['TOB', 'Tobizin Cape', 1, 1],
    ['NOV', 'Novosiltsev battery', 0.5, 1],
    ['AJX', 'Ajax Bay', 0.5, 1],
  ],
  coastAndIslands: [
    ['SHA', 'Shamora beach', 1, 2],
    ['GLA', 'Glass Beach', 0.5, 1],
    ['POP', 'Popov Island', 1, 1],
    ['RIK', 'Rikord Island', 1, 1],
    ['PET', 'Petrov Island', 1, 1],
    ['SAN', 'Sanatornaya beach', 0.5, 1],
  ],
  furtherOut: [
    ['LAN', 'Land of the Leopard National Park', 1, 2],
    ['SAF', 'Primorsky Safari Park tigers', 1, 2],
    ['NAK', 'Nakhodka', 1, 2],
    ['LAZ', 'Lazovsky reserve', 1, 2],
    ['KHA', 'Khabarovsk', 1, 1],
    ['SKI', 'Ski at Sinegorye', 1, 2],
    ['VVO', 'Knevichi Airport', 0.5, 2],
  ],
  southwest: [
    ['BRB', 'Barabash village', 0.5, 1],
  ],
  east: [
    ['LZV', 'Lazo village', 0.5, 1],
    ['NKP', 'Nakhodka port', 0.5, 1],
  ],
  north: [
    ['USS', 'Ussuriysk', 0.5, 1],
  ],
  transport: [
    ['$TRN', 'Trans-Siberian Railway', 0.5, 1],
    ['$FUN', 'Funicular railway', 0.5, 1],
    ['$FER', 'Ferry to Popov Island', 0.5, 1],
    ['$BUS', 'City bus', 0.5, 1],
    ['$LPB', 'Bus to the leopard park', 0.5, 1],
    ['$LZB', 'Bus to Lazo', 0.5, 1],
    ['$USB', 'Train to Ussuriysk', 0.5, 1],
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
  // retune: transport lines and new links
  ['BRB', 'LAN'], ['BRB', 'SAF'], ['LZV', 'LAZ'], ['NKP', 'NAK'], ['NKP', 'LZV'], ['USS', 'SKI'], ['USS', 'KHA'],
  ['$LPB', 'STA'], ['$LPB', 'BRB'], ['$LPB', 'LAN'], ['$LPB', 'SAF'], ['$LZB', 'STA'], ['$LZB', 'NKP'], ['$LZB', 'LZV'],
  ['$LZB', 'LAZ'], ['$USB', 'STA'], ['$USB', 'USS'], ['$USB', 'SKI'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KHA', 'LAN'], ['KHA', 'SAF'], ['KHA', 'NAK'], ['KHA', 'LAZ'], ['KHA', 'SKI'], ['BRB', 'LZV'], ['BRB', 'NKP'], ['BRB', 'USS'],
  ['LZV', 'USS'], ['NKP', 'USS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
