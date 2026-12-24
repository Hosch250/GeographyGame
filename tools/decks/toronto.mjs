// Toronto destination deck (Grand Tour plan). City deck under Canada. Not balanced yet.
// Day trips leave from Union Station for GO Trains and VIA, the Union Station bus terminal for Niagara and Algonquin, or Pearson (YYZ) on the UP Express.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TorontoDeck',
  title: 'Toronto',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.94, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  harbourfront: [
    ['CNT', 'CN Tower', 0.5, 2],
    ['EDG', 'CN Tower EdgeWalk', 0.5, 2],
    ['RIP', 'Ripley\'s Aquarium', 0.5, 2],
    ['ROG', 'Rogers Centre Blue Jays game', 0.5, 1, 'pm'],
    ['HFC', 'Harbourfront Centre', 0.5, 2],
    ['SUG', 'Sugar Beach', 0.5, 1],
    ['ISL', 'Toronto Islands', 0.5, 2],
    ['CEN', 'Centre Island bikes and Centreville', 0.5, 2],
    ['SKY', 'Skyline view from Ward\'s Island', 0.5, 1, 'pm'],
    ['FOY', 'Fort York', 0.5, 2],
    ['TTP', 'Tommy Thompson Park', 0.5, 1],
  ],
  downtown: [
    ['STL', 'St Lawrence Market', 0.5, 1, 'am'],
    ['DIS', 'Distillery District', 0.5, 2],
    ['HOC', 'Hockey Hall of Fame', 0.5, 2],
    ['LEA', 'Maple Leafs game', 0.5, 1, 'pm'],
    ['RAP', 'Raptors game', 0.5, 1, 'pm'],
    ['CIT', 'Nathan Phillips Square and City Hall', 0.5, 2],
    ['PAT', 'PATH underground', 0.5, 2],
    ['EAT', 'Eaton Centre', 0.5, 2],
    ['ROY', 'Roy Thomson Hall concert', 0.5, 1, 'pm'],
    ['MIR', 'Mirvish theatre show', 0.5, 1, 'pm'],
    ['GRF', 'Graffiti Alley', 0.5, 2],
    ['ALL', 'Allan Gardens conservatory', 0.5, 2],
    ['LIB', 'Toronto Reference Library', 0.5, 2],
  ],
  museums: [
    ['ROM', 'Royal Ontario Museum', 0.5, 1],
    ['AGO', 'Art Gallery of Ontario', 0.5, 1],
    ['BAT', 'Bata Shoe Museum', 0.5, 1],
    ['GAR', 'Gardiner Museum', 0.5, 1],
    ['ALI', 'Aga Khan Museum', 0.5, 1],
    ['ONT', 'Ontario Science Centre', 0.5, 1],
  ],
  neighbourhoods: [
    ['KEN', 'Kensington Market', 0.5, 1],
    ['CHI', 'Chinatown on Spadina', 0.5, 1],
    ['QWW', 'Queen West', 0.5, 1],
    ['OSS', 'Ossington bars', 0.5, 1, 'pm'],
    ['YRK', 'Yorkville', 0.5, 1],
    ['LIT', 'Little Italy', 0.5, 1],
    ['GRK', 'Greektown on the Danforth', 0.5, 1, 'pm'],
    ['LES', 'Leslieville brunch', 0.5, 1, 'am'],
    ['CHU', 'Church-Wellesley Village', 0.5, 1, 'pm'],
    ['PEA', 'Peameal bacon sandwich', 0.5, 1],
    ['TRB', 'Trinity Bellwoods', 0.5, 1],
  ],
  parksAndCastles: [
    ['CAS', 'Casa Loma', 0.5, 1],
    ['SPA', 'Spadina House', 0.5, 1],
    ['HIP', 'High Park cherry blossoms', 0.5, 1],
    ['BLU', 'Scarborough Bluffs', 0.5, 1],
    ['BRK', 'Evergreen Brick Works', 0.5, 1],
    ['BCH', 'The Beaches boardwalk', 0.5, 1],
    ['ZOO', 'Toronto Zoo', 0.5, 1],
    ['TMR', 'Toronto Music Garden', 0.5, 1],
  ],
  dayTrips: [
    ['NIA', 'Niagara Falls', 1, 1],
    ['HOR', 'Hornblower boat to the falls', 0.5, 1],
    ['NOL', 'Niagara-on-the-Lake wineries', 1, 1],
    ['JOU', 'Journey Behind the Falls', 0.5, 1],
    ['STR', 'Stratford Festival', 1, 1],
    ['ELO', 'Elora Gorge', 1, 1],
    ['ALG', 'Algonquin Park', 1, 1],
    ['PEC', 'Prince Edward County', 1, 1],
    ['WON', 'Canada\'s Wonderland', 1, 2],
    ['YYZ', 'Pearson Airport', 0.5, 2],
    ['SJM', 'St Jacobs farmers\' market', 0.5, 1],
    ['HAM', 'Hamilton waterfalls', 0.5, 1],
    ['MUS', 'Muskoka lakes', 1, 1],
    ['COL', 'Blue Mountain and Collingwood', 1, 1],
    ['TOB', 'Tobermory and the Bruce', 1, 1],
    ['THI', 'Thousand Islands', 1, 1],
  ],
  transport: [
    ['$FER', 'Island ferry', 0.5, 1],
    ['$UPX', 'UP Express', 0.5, 2],
    ['$L1', 'Line 1 subway', 0.5, 2],
    ['$L2', 'Line 2 Bloor-Danforth', 0.5, 1],
    ['$504', 'King streetcar', 0.5, 1],
    ['$501', 'Queen streetcar', 0.5, 2],
    ['$510', 'Spadina streetcar', 0.5, 2],
    ['$BUS', 'Bus to the Science Centre', 0.5, 1],
    ['$GON', 'GO train to Niagara', 0.5, 1],
    ['$GOL', 'GO Lakeshore East', 0.5, 2],
    ['$GOH', 'GO train to Hamilton', 0.5, 1],
    ['$GOK', 'Train west to Stratford', 0.5, 1],
    ['$WON', 'GO bus to Wonderland', 0.5, 1],
    ['$ONT', 'Bus to Muskoka and Algonquin', 0.5, 2],
    ['$COL', 'Bus to Collingwood and Tobermory', 0.5, 2],
    ['$VIA', 'VIA to Kingston', 0.5, 1],
  ],
};

export const links = [
  // the Harbourfront
  ['CNT', 'EDG'], ['CNT', 'RIP'], ['RIP', 'ROG'], ['ROG', 'CNT'], ['CNT', 'HFC'], ['HFC', 'SUG'], ['HFC', 'TMR'],
  ['ISL', 'CEN'], ['CEN', 'SKY'],
  // downtown
  ['STL', 'DIS'], ['STL', 'HOC'], ['HOC', 'PAT'], ['PAT', 'EAT'], ['EAT', 'CIT'], ['CIT', 'MIR'], ['MIR', 'ROY'],
  ['ROY', 'CNT'], ['LEA', 'RAP'], ['RAP', 'HOC'], ['GRF', 'QWW'],
  // the museums
  ['ROM', 'GAR'], ['GAR', 'BAT'], ['ROM', 'YRK'], ['AGO', 'CHI'], ['ALI', 'ONT'],
  // the neighbourhoods
  ['KEN', 'CHI'], ['CHI', 'AGO'], ['QWW', 'OSS'], ['OSS', 'LIT'], ['LIT', 'KEN'], ['CHU', 'YRK'], ['EAT', 'CHU'],
  ['GRK', 'LES'], ['LES', 'DIS'], ['PEA', 'STL'], ['CHI', 'QWW'],
  // parks and castles
  ['CAS', 'SPA'], ['YRK', 'CAS'], ['HIP', 'TMR'], ['GRK', 'BRK'], ['BRK', 'CHU'], ['LES', 'BCH'], ['BCH', 'BLU'],
  ['BLU', 'ZOO'], ['ALI', 'BRK'],
  // day trips
  ['NIA', 'HOR'], ['NIA', 'JOU'], ['NIA', 'NOL'], ['HIP', 'YYZ'], ['YYZ', 'STR'], ['STR', 'ELO'], ['WON', 'ALG'],
  ['PEC', 'BLU'], ['CAS', 'WON'],
  // transport
  
  ['$FER', 'HFC'], ['$FER', 'ISL'], ['$FER', 'CEN'], ['$UPX', 'ROG'],
  ['$UPX', 'YYZ'], 
  // retune: transport lines and new links
  ['$L1', 'harbourfront'], ['$L1', 'downtown'], ['$L1', 'museums'], ['$L1', 'YRK'], ['$L1', 'CHU'], ['$L2', 'GRK'], ['$L2', 'YRK'],
  ['$L2', 'BAT'], ['$L2', 'HIP'], ['$L2', 'OSS'], ['$504', 'downtown'], ['$504', 'DIS'], ['$504', 'LES'], ['$504', 'OSS'],
  ['$501', 'downtown'], ['$501', 'QWW'], ['$501', 'TRB'], ['$501', 'LES'], ['$501', 'BCH'], ['$510', 'harbourfront'], ['$510', 'CHI'],
  ['$510', 'KEN'], ['$BUS', 'GRK'], ['$BUS', 'ALI'], ['$BUS', 'ONT'], ['$GON', 'ROG'], ['$GON', 'NIA'], ['$GON', 'HOR'],
  ['$GON', 'JOU'], ['$GOL', 'harbourfront'], ['$GOL', 'BLU'], ['$GOL', 'ZOO'], ['$GOH', 'ROG'], ['$GOH', 'HAM'], ['$GOK', 'ROG'],
  ['$GOK', 'SJM'], ['$GOK', 'STR'], ['$GOK', 'ELO'], ['$WON', 'downtown'], ['$WON', 'WON'], ['$ONT', 'downtown'], ['$ONT', 'MUS'],
  ['$ONT', 'ALG'], ['$COL', 'downtown'], ['$COL', 'COL'], ['$COL', 'TOB'], ['$VIA', 'ROG'], ['$VIA', 'PEC'], ['$VIA', 'THI'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['NIA', 'STR'], ['NIA', 'ELO'], ['NIA', 'SJM'], ['NIA', 'ALG'], ['NIA', 'MUS'], ['NIA', 'COL'], ['NIA', 'TOB'], ['NIA', 'PEC'],
  ['NIA', 'THI'], ['HOR', 'STR'], ['HOR', 'ELO'], ['HOR', 'SJM'], ['HOR', 'ALG'], ['HOR', 'MUS'], ['HOR', 'COL'], ['HOR', 'TOB'],
  ['HOR', 'PEC'], ['HOR', 'THI'], ['NOL', 'STR'], ['NOL', 'ELO'], ['NOL', 'SJM'], ['NOL', 'ALG'], ['NOL', 'MUS'], ['NOL', 'COL'],
  ['NOL', 'TOB'], ['NOL', 'PEC'], ['NOL', 'THI'], ['JOU', 'STR'], ['JOU', 'ELO'], ['JOU', 'SJM'], ['JOU', 'ALG'], ['JOU', 'MUS'],
  ['JOU', 'COL'], ['JOU', 'TOB'], ['JOU', 'PEC'], ['JOU', 'THI'], ['STR', 'ALG'], ['STR', 'MUS'], ['STR', 'PEC'], ['STR', 'THI'],
  ['ELO', 'ALG'], ['ELO', 'MUS'], ['ELO', 'PEC'], ['ELO', 'THI'], ['SJM', 'ALG'], ['SJM', 'MUS'], ['SJM', 'PEC'], ['SJM', 'THI'],
  ['ALG', 'PEC'], ['ALG', 'THI'], ['ALG', 'HAM'], ['MUS', 'PEC'], ['MUS', 'THI'], ['MUS', 'HAM'], ['COL', 'PEC'], ['COL', 'THI'],
  ['COL', 'HAM'], ['TOB', 'PEC'], ['TOB', 'THI'], ['TOB', 'HAM'], ['TOB', 'ALG'], ['TOB', 'MUS'], ['PEC', 'WON'], ['PEC', 'YYZ'],
  ['PEC', 'HAM'], ['THI', 'WON'], ['THI', 'YYZ'], ['THI', 'HAM'], ['GRK', 'OSS'], ['GRK', 'QWW'], ['GRK', 'LIT'], ['GRK', 'KEN'],
  ['GRK', 'CHI'], ['GRK', 'TRB'], ['LES', 'OSS'], ['LES', 'QWW'], ['LES', 'LIT'], ['LES', 'KEN'], ['LES', 'CHI'], ['LES', 'TRB'],
  ['HIP', 'BLU'], ['HIP', 'BCH'], ['HIP', 'ZOO'], ['HIP', 'BRK'], ['ZOO', 'CAS'], ['ZOO', 'SPA'], ['ZOO', 'TMR'], ['BLU', 'CAS'],
  ['BLU', 'SPA'], ['BLU', 'TMR'], ['ALI', 'ROM'], ['ALI', 'BAT'], ['ALI', 'GAR'], ['ALI', 'AGO'], ['ONT', 'ROM'], ['ONT', 'BAT'],
  ['ONT', 'GAR'], ['ONT', 'AGO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
