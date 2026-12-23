// New York destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Penn Station for Philadelphia, Grand Central for the Hudson Valley, Jamaica for the Hamptons, or JFK.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NewyorkDeck',
  title: 'New York',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.72, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  lowerManhattan: [
    ['LIB', 'Statue of Liberty', 0.5, 2, 'am'],
    ['ELL', 'Ellis Island', 0.5, 2],
    ['MEM', '9/11 Memorial and Museum', 0.5, 2],
    ['WTC', 'One World Observatory', 0.5, 2],
    ['WAL', 'Wall Street and the Charging Bull', 0.5, 2],
    ['BAT', 'Battery Park', 0.5, 2],
    ['SSP', 'South Street Seaport', 0.5, 2],
  ],
  downtownNeighborhoods: [
    ['CHN', 'Chinatown dumplings', 0.5, 3],
    ['LIT', 'Little Italy', 0.5, 2],
    ['SOH', 'SoHo shopping', 0.5, 2],
    ['GRV', 'Greenwich Village jazz club', 0.5, 2, 'pm'],
    ['WSP', 'Washington Square Park', 0.5, 2],
    ['LES', 'Lower East Side Tenement Museum', 0.5, 2],
    ['KAT', 'Katz\'s Delicatessen', 0.5, 3],
  ],
  chelseaAndTheWestSide: [
    ['HIG', 'The High Line', 0.5, 3],
    ['CHM', 'Chelsea Market', 0.5, 3],
    ['VES', 'Hudson Yards and the Edge', 0.5, 2],
    ['WHI', 'Whitney Museum', 0.5, 2],
    ['LTI', 'Little Island', 0.5, 2],
    ['INT', 'Intrepid Museum', 0.5, 2],
  ],
  midtown: [
    ['ESB', 'Empire State Building', 0.5, 3],
    ['TIM', 'Times Square at night', 0.5, 2, 'pm'],
    ['BWY', 'Broadway show', 0.5, 2, 'pm'],
    ['ROC', 'Top of the Rock', 0.5, 2],
    ['GCT', 'Grand Central Terminal', 0.5, 3],
    ['NYP', 'New York Public Library', 0.5, 2],
    ['MOM', 'MoMA', 0.5, 2],
    ['STP', 'St Patrick\'s Cathedral', 0.5, 2],
    ['FAO', 'Fifth Avenue shopping', 0.5, 3],
    ['SUM', 'Summit One Vanderbilt', 0.5, 2],
    ['UNH', 'United Nations tour', 0.5, 2],
    ['CAR', 'Carnegie Hall concert', 0.5, 2, 'pm'],
  ],
  centralParkAndTheUpperSides: [
    ['CPK', 'Central Park', 0.5, 3],
    ['MET', 'The Met', 0.5, 3],
    ['GUG', 'Guggenheim', 0.5, 3],
    ['AMN', 'American Museum of Natural History', 0.5, 3],
    ['LIN', 'Lincoln Center opera', 0.5, 2, 'pm'],
    ['BIK', 'Central Park by bike', 0.5, 3],
  ],
  uptown: [
    ['HAR', 'Harlem gospel brunch', 0.5, 2, 'am'],
    ['APO', 'Apollo Theater', 0.5, 2, 'pm'],
    ['CLO', 'The Cloisters', 0.5, 3],
    ['COL', 'Columbia University and the cathedral', 0.5, 2],
  ],
  brooklyn: [
    ['BRB', 'Walk the Brooklyn Bridge', 0.5, 3],
    ['DUM', 'DUMBO', 0.5, 3],
    ['WIL', 'Williamsburg', 0.5, 3],
    ['SMO', 'Smorgasburg', 0.5, 3],
    ['CON', 'Coney Island', 0.5, 3],
    ['BBG', 'Brooklyn Botanic Garden', 0.5, 3],
  ],
  queensAndTheBronx: [
    ['FLU', 'Flushing food', 0.5, 3],
    ['MOV', 'Museum of the Moving Image', 0.5, 3],
    ['YAN', 'Yankee Stadium game', 0.5, 2, 'pm'],
    ['ZOO', 'Bronx Zoo', 0.5, 3],
    ['NYB', 'New York Botanical Garden', 0.5, 3],
  ],
  dayTrips: [
    ['HUD', 'Hudson Valley and Storm King', 1, 3],
    ['HAM', 'The Hamptons', 1, 3],
    ['PHI', 'Philadelphia', 1, 3],
    ['JFK', 'JFK Airport', 0.5, 3],
  ],
  transport: [
    ['$SUB', 'Subway', 0.5, 3],
    ['$FER', 'Staten Island Ferry', 0.5, 3],
    ['$TRA', 'Roosevelt Island Tramway', 0.5, 2],
    ['$AMT', 'Amtrak from Penn Station', 0.5, 3],
    ['$CAB', 'Yellow cab', 0.5, 3],
  ],
};

export const links = [
  // Lower Manhattan
  ['BAT', 'LIB'], ['LIB', 'ELL'], ['BAT', 'WAL'], ['WAL', 'MEM'], ['MEM', 'WTC'], ['WAL', 'SSP'],
  // downtown neighbourhoods
  ['CHN', 'LIT'], ['LIT', 'SOH'], ['SOH', 'GRV'], ['GRV', 'WSP'], ['CHN', 'LES'], ['LES', 'KAT'], ['WTC', 'SOH'],
  ['SSP', 'CHN'],
  // Chelsea and the West Side
  ['HIG', 'CHM'], ['HIG', 'VES'], ['HIG', 'WHI'], ['WHI', 'LTI'], ['VES', 'INT'], ['GRV', 'WHI'],
  // Midtown
  ['ESB', 'NYP'], ['NYP', 'GCT'], ['GCT', 'SUM'], ['SUM', 'UNH'], ['NYP', 'TIM'], ['TIM', 'BWY'], ['TIM', 'ROC'],
  ['ROC', 'STP'], ['STP', 'FAO'], ['FAO', 'MOM'], ['MOM', 'CAR'], ['ESB', 'CHM'], ['VES', 'ESB'], ['INT', 'TIM'],
  // Central Park and the Upper Sides
  ['CPK', 'MET'], ['MET', 'GUG'], ['CPK', 'AMN'], ['AMN', 'LIN'], ['LIN', 'CAR'], ['CPK', 'BIK'], ['CPK', 'FAO'],
  // uptown
  ['HAR', 'APO'], ['HAR', 'COL'], ['COL', 'CLO'], ['CPK', 'HAR'],
  // Brooklyn
  ['BRB', 'DUM'], ['DUM', 'WIL'], ['WIL', 'SMO'], ['BBG', 'DUM'], ['CON', 'BBG'], ['SSP', 'BRB'],
  // Queens and the Bronx
  ['FLU', 'MOV'], ['MOV', 'UNH'], ['YAN', 'ZOO'], ['ZOO', 'NYB'], ['YAN', 'HAR'], ['FLU', 'JFK'],
  // day trips
  ['HUD', 'CLO'], ['HAM', 'JFK'], ['PHI', 'ESB'],
  // transport
  ['$SUB', 'WTC'], ['$SUB', 'TIM'], ['$SUB', 'GCT'], ['$SUB', 'CPK'], ['$SUB', 'HAR'], ['$SUB', 'WIL'],
  ['$SUB', 'CON'], ['$SUB', 'FLU'], ['$SUB', 'YAN'], ['$SUB', 'JFK'], ['$FER', 'BAT'], ['$FER', 'LIB'],
  ['$FER', 'SSP'], ['$FER', 'DUM'], ['$FER', 'WIL'], ['$TRA', 'UNH'], ['$TRA', 'FLU'], ['$AMT', 'ESB'],
  ['$AMT', 'PHI'], ['$AMT', 'HUD'], ['$CAB', 'TIM'], ['$CAB', 'GCT'], ['$CAB', 'SOH'], ['$CAB', 'MET'],
  ['$CAB', 'JFK'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ESB', 'TIM'], ['ESB', 'GCT'], ['ESB', 'UNH'], ['TIM', 'UNH'], ['ESB', 'FAO'], ['GCT', 'TIM'], ['BWY', 'CAR'], ['ESB', 'ROC'],
  ['GCT', 'NYP'], ['MOM', 'TIM'], ['STP', 'SUM'], ['FAO', 'UNH'], ['CAR', 'ESB'], ['BWY', 'TIM'], ['ROC', 'STP'], ['GCT', 'MOM'],
  ['NYP', 'SUM'], ['CAR', 'FAO'], ['BWY', 'UNH'], ['$SUB', 'TIM'], ['ESB', 'NYP'], ['ROC', 'SUM'], ['GCT', 'STP'], ['MOM', 'UNH'],
  ['SSP', 'WTC'], ['BWY', 'FAO'], ['CAR', 'TIM'], ['$SUB', 'GCT'], ['ESB', 'MOM'], ['ROC', 'UNH'], ['NYP', 'STP'], ['FAO', 'SUM'],
  ['$SUB', 'CPK'], ['LIB', 'SSP'], ['CHN', 'SOH'], ['CAR', 'ROC'], ['BAT', 'WTC'], ['GRV', 'SOH'], ['ESB', 'STP'], ['BWY', 'GCT'],
  ['NYP', 'TIM'], ['MOM', 'SUM'], ['CAR', 'UNH'], ['CPK', 'FAO'], ['$SUB', 'WIL'], ['ELL', 'SSP'], ['FLU', 'YAN'], ['LIB', 'MEM'],
  ['WAL', 'WTC'], ['BAT', 'SSP'], ['CHN', 'LIT'], ['SOH', 'WSP'], ['GRV', 'LES'], ['CHM', 'VES'], ['INT', 'WHI'], ['ESB', 'SUM'],
  ['BWY', 'ROC'], ['GCT', 'UNH'], ['MOM', 'NYP'], ['STP', 'TIM'], ['CAR', 'LIN'], ['CPK', 'MET'], ['BRB', 'DUM'], ['CON', 'WIL'],
  ['FLU', 'JFK'], ['$SUB', 'HAR'], ['CHN', 'KAT'], ['FAO', 'TIM'], ['LIB', 'WTC'], ['ELL', 'MEM'], ['BAT', 'WAL'], ['LIT', 'SOH'],
  ['GRV', 'WSP'], ['KAT', 'LES'], ['HIG', 'VES'], ['CHM', 'WHI'], ['INT', 'LTI'], ['ESB', 'PHI'], ['BWY', 'NYP'], ['GCT', 'ROC'],
  ['MOM', 'STP'], ['SUM', 'UNH'], ['CPK', 'GUG'], ['AMN', 'MET'], ['BIK', 'LIN'], ['HAR', 'YAN'], ['BRB', 'WIL'], ['DUM', 'SMO'],
  ['BBG', 'CON'], ['FLU', 'MOV'], ['HUD', 'JFK'], ['$FER', 'SSP'], ['FAO', 'ROC'], ['CAR', 'GCT'], ['$SUB', 'WTC'], ['$CAB', 'TIM'],
  ['LIB', 'WAL'], ['MEM', 'SSP'], ['BAT', 'ELL'], ['CHN', 'GRV'], ['LIT', 'WSP'], ['LES', 'SOH'], ['HIG', 'WHI'], ['CHM', 'LTI'],
  ['INT', 'VES'], ['BWY', 'ESB'], ['NYP', 'UNH'], ['FAO', 'MOM'], ['CAR', 'STP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
