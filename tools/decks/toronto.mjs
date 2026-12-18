// Toronto destination deck (Grand Tour plan). City deck under Canada. Not balanced yet.
// Day trips leave from Union Station for GO Trains and VIA, the Union Station bus terminal for Niagara and Algonquin, or Pearson (YYZ) on the UP Express.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TorontoDeck',
  title: 'Toronto',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 5.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  harbourfront: [
    ['CNT', 'CN Tower', 0.5, 2],
    ['EDG', 'CN Tower EdgeWalk', 0.5, 2],
    ['RIP', 'Ripley\'s Aquarium', 0.5, 2],
    ['ROG', 'Rogers Centre Blue Jays game', 0.5, 2, 'pm'],
    ['HFC', 'Harbourfront Centre', 0.5, 2],
    ['SUG', 'Sugar Beach', 0.5, 2],
    ['ISL', 'Toronto Islands', 0.5, 2],
    ['CEN', 'Centre Island bikes and Centreville', 0.5, 2],
    ['SKY', 'Skyline view from Ward\'s Island', 0.5, 2, 'pm'],
  ],
  downtown: [
    ['STL', 'St Lawrence Market', 0.5, 2, 'am'],
    ['DIS', 'Distillery District', 0.5, 2],
    ['HOC', 'Hockey Hall of Fame', 0.5, 2],
    ['LEA', 'Maple Leafs game', 0.5, 2, 'pm'],
    ['RAP', 'Raptors game', 0.5, 2, 'pm'],
    ['CIT', 'Nathan Phillips Square and City Hall', 0.5, 2],
    ['PAT', 'PATH underground', 0.5, 2],
    ['EAT', 'Eaton Centre', 0.5, 2],
    ['ROY', 'Roy Thomson Hall concert', 0.5, 2, 'pm'],
    ['MIR', 'Mirvish theatre show', 0.5, 2, 'pm'],
    ['GRF', 'Graffiti Alley', 0.5, 2],
  ],
  museums: [
    ['ROM', 'Royal Ontario Museum', 0.5, 2],
    ['AGO', 'Art Gallery of Ontario', 0.5, 2],
    ['BAT', 'Bata Shoe Museum', 0.5, 2],
    ['GAR', 'Gardiner Museum', 0.5, 2],
    ['ALI', 'Aga Khan Museum', 0.5, 2],
    ['ONT', 'Ontario Science Centre', 0.5, 2],
  ],
  neighbourhoods: [
    ['KEN', 'Kensington Market', 0.5, 2],
    ['CHI', 'Chinatown on Spadina', 0.5, 2],
    ['QWW', 'Queen West', 0.5, 2],
    ['OSS', 'Ossington bars', 0.5, 2, 'pm'],
    ['YRK', 'Yorkville', 0.5, 2],
    ['LIT', 'Little Italy', 0.5, 2],
    ['GRK', 'Greektown on the Danforth', 0.5, 2, 'pm'],
    ['LES', 'Leslieville brunch', 0.5, 2, 'am'],
    ['CHU', 'Church-Wellesley Village', 0.5, 2, 'pm'],
    ['PEA', 'Peameal bacon sandwich', 0.5, 2],
  ],
  parksAndCastles: [
    ['CAS', 'Casa Loma', 0.5, 2],
    ['SPA', 'Spadina House', 0.5, 2],
    ['HIP', 'High Park cherry blossoms', 0.5, 2],
    ['BLU', 'Scarborough Bluffs', 0.5, 2],
    ['BRK', 'Evergreen Brick Works', 0.5, 2],
    ['BCH', 'The Beaches boardwalk', 0.5, 2],
    ['ZOO', 'Toronto Zoo', 0.5, 2],
    ['TMR', 'Toronto Music Garden', 0.5, 2],
  ],
  dayTrips: [
    ['NIA', 'Niagara Falls', 1, 2],
    ['HOR', 'Hornblower boat to the falls', 0.5, 2],
    ['NOL', 'Niagara-on-the-Lake wineries', 1, 2],
    ['JOU', 'Journey Behind the Falls', 0.5, 2],
    ['STR', 'Stratford Festival', 1, 2],
    ['ELO', 'Elora Gorge', 1, 2],
    ['ALG', 'Algonquin Park', 1, 2],
    ['PEC', 'Prince Edward County', 1, 2],
    ['WON', 'Canada\'s Wonderland', 1, 2],
    ['YYZ', 'Pearson Airport', 0.5, 2],
  ],
  transport: [
    ['$TTC', 'TTC subway', 0.5, 2],
    ['$STC', 'Streetcar', 0.5, 2],
    ['$FER', 'Island ferry', 0.5, 2],
    ['$UPX', 'UP Express', 0.5, 2],
    ['$GOT', 'GO Train', 0.5, 2],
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
  ['$TTC', 'CIT'], ['$TTC', 'EAT'], ['$TTC', 'ROM'], ['$TTC', 'YRK'], ['$TTC', 'GRK'], ['$TTC', 'STL'],
  ['$TTC', 'KEN'], ['$STC', 'STL'], ['$STC', 'DIS'], ['$STC', 'QWW'], ['$STC', 'OSS'], ['$STC', 'LES'],
  ['$STC', 'BCH'], ['$STC', 'KEN'], ['$FER', 'HFC'], ['$FER', 'ISL'], ['$FER', 'CEN'], ['$UPX', 'ROG'],
  ['$UPX', 'YYZ'], ['$GOT', 'ROG'], ['$GOT', 'NIA'], ['$GOT', 'BLU'], ['$GOT', 'WON'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
