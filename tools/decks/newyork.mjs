// New York destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Penn Station for Philadelphia, Grand Central for the Hudson Valley, Jamaica for the Hamptons, or JFK.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NewyorkDeck',
  title: 'New York',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.06, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  lowerManhattan: [
    ['LIB', 'Statue of Liberty', 0.5, 1, 'am'],
    ['ELL', 'Ellis Island', 0.5, 2],
    ['MEM', '9/11 Memorial and Museum', 0.5, 2],
    ['WTC', 'One World Observatory', 0.5, 2],
    ['WAL', 'Wall Street and the Charging Bull', 0.5, 2],
    ['BAT', 'Battery Park', 0.5, 2],
    ['SSP', 'South Street Seaport', 0.5, 2],
  ],
  downtownNeighborhoods: [
    ['CHN', 'Chinatown dumplings', 0.5, 2],
    ['LIT', 'Little Italy', 0.5, 2],
    ['SOH', 'SoHo shopping', 0.5, 2],
    ['GRV', 'Greenwich Village jazz club', 0.5, 1, 'pm'],
    ['WSP', 'Washington Square Park', 0.5, 2],
    ['LES', 'Lower East Side Tenement Museum', 0.5, 2],
    ['KAT', 'Katz\'s Delicatessen', 0.5, 2],
  ],
  chelseaAndTheWestSide: [
    ['HIG', 'The High Line', 0.5, 2],
    ['CHM', 'Chelsea Market', 0.5, 2],
    ['VES', 'Hudson Yards and the Edge', 0.5, 2],
    ['WHI', 'Whitney Museum', 0.5, 2],
    ['LTI', 'Little Island', 0.5, 2],
    ['INT', 'Intrepid Museum', 0.5, 2],
  ],
  midtown: [
    ['ESB', 'Empire State Building', 0.5, 2],
    ['TIM', 'Times Square at night', 0.5, 2, 'pm'],
    ['BWY', 'Broadway show', 0.5, 2, 'pm'],
    ['ROC', 'Top of the Rock', 0.5, 2],
    ['GCT', 'Grand Central Terminal', 0.5, 2],
    ['NYP', 'New York Public Library', 0.5, 2],
    ['MOM', 'MoMA', 0.5, 2],
    ['STP', 'St Patrick\'s Cathedral', 0.5, 2],
    ['FAO', 'Fifth Avenue shopping', 0.5, 2],
    ['SUM', 'Summit One Vanderbilt', 0.5, 2],
    ['UNH', 'United Nations tour', 0.5, 2],
    ['CAR', 'Carnegie Hall concert', 0.5, 2, 'pm'],
    ['PSN', 'Penn Station', 0.5, 2],
    ['PAB', 'Port Authority Bus Terminal', 0.5, 2],
  ],
  centralParkAndTheUpperSides: [
    ['CPK', 'Central Park', 0.5, 2],
    ['MET', 'The Met', 0.5, 1],
    ['GUG', 'Guggenheim', 0.5, 2],
    ['AMN', 'American Museum of Natural History', 0.5, 2],
    ['LIN', 'Lincoln Center opera', 0.5, 1, 'pm'],
    ['BIK', 'Central Park by bike', 0.5, 2],
  ],
  uptown: [
    ['HAR', 'Harlem gospel brunch', 0.5, 1, 'am'],
    ['APO', 'Apollo Theater', 0.5, 1, 'pm'],
    ['CLO', 'The Cloisters', 0.5, 2],
    ['COL', 'Columbia University and the cathedral', 0.5, 1],
  ],
  brooklyn: [
    ['BRB', 'Walk the Brooklyn Bridge', 0.5, 1],
    ['DUM', 'DUMBO', 0.5, 2],
    ['WIL', 'Williamsburg', 0.5, 1],
    ['SMO', 'Smorgasburg', 0.5, 1],
    ['CON', 'Coney Island', 0.5, 1],
    ['BBG', 'Brooklyn Botanic Garden', 0.5, 2],
  ],
  queensAndTheBronx: [
    ['FLU', 'Flushing food', 0.5, 1],
    ['MOV', 'Museum of the Moving Image', 0.5, 1],
    ['YAN', 'Yankee Stadium game', 0.5, 1, 'pm'],
    ['ZOO', 'Bronx Zoo', 0.5, 1],
    ['NYB', 'New York Botanical Garden', 0.5, 1],
  ],
  dayTrips: [
    ['HUD', 'Hudson Valley and Storm King', 1, 2],
    ['HAM', 'The Hamptons', 1, 2],
    ['PHI', 'Philadelphia', 1, 1],
    ['JFK', 'JFK Airport', 0.5, 1],
    ['STI', 'Storm King Art Center', 1, 2],
    ['BEA', 'Bear Mountain', 1, 2],
    ['BCN', 'Beacon and Dia', 1, 2],
    ['JON', 'Jones Beach', 1, 2],
    ['FIR', 'Fire Island', 1, 2],
    ['ROK', 'Rockaway Beach', 1, 2],
    ['PRI', 'Princeton', 1, 1],
    ['NHV', 'New Haven', 1, 1],
  ],
  hudsonValley: [
    ['CSV', 'Cold Spring village', 0.5, 2],
    ['BMI', 'Bear Mountain Inn', 0.5, 1],
    ['HWS', 'Warren Street, Hudson', 0.5, 1],
  ],
  longIsland: [
    ['SAG', 'Sag Harbor', 0.5, 1],
    ['BSF', 'Bay Shore ferry dock', 0.5, 1],
    ['LBB', 'Long Beach boardwalk', 0.5, 2],
  ],
  philadelphia: [
    ['RTM', 'Reading Terminal Market', 0.5, 1],
  ],
  newJersey: [
    ['NSS', 'Nassau Street, Princeton', 0.5, 1],
  ],
  connecticut: [
    ['NHP', 'New Haven apizza', 0.5, 1],
  ],
  transport: [
    ['$S1', '1 train', 0.5, 2],
    ['$S4', '4, 5 and 6 trains', 0.5, 2],
    ['$SA', 'A and C trains', 0.5, 2],
    ['$SL', 'L train', 0.5, 2],
    ['$S7', '7 train', 0.5, 2],
    ['$SQ', 'Q train', 0.5, 2],
    ['$FER', 'NYC Ferry', 0.5, 2],
    ['$CTB', 'Citi Bike', 0.5, 2],
    ['$BXZ', 'Bx bus to the zoo and gardens', 0.5, 2],
    ['$MNR', 'Metro-North Hudson line', 0.5, 1],
    ['$MNH', 'Metro-North to New Haven', 0.5, 1],
    ['$LIR', 'Long Island Rail Road', 0.5, 2],
    ['$NJT', 'NJ Transit', 0.5, 1],
    ['$AMT', 'Amtrak to Philadelphia', 0.5, 1],
    ['$SLB', 'Bus up the Hudson', 0.5, 1],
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
  // retune: transport lines and new links
  ['$S1', 'lowerManhattan'], ['$S1', 'chelseaAndTheWestSide'], ['$S1', 'midtown'], ['$S1', 'centralParkAndTheUpperSides'], ['$S1', 'uptown'], ['$S4', 'lowerManhattan'], ['$S4', 'downtownNeighborhoods'],
  ['$S4', 'midtown'], ['$S4', 'centralParkAndTheUpperSides'], ['$S4', 'YAN'], ['$SA', 'lowerManhattan'], ['$SA', 'downtownNeighborhoods'], ['$SA', 'chelseaAndTheWestSide'], ['$SA', 'midtown'],
  ['$SA', 'CLO'], ['$SA', 'DUM'], ['$SA', 'ROK'], ['$SA', 'JFK'], ['$SL', 'chelseaAndTheWestSide'], ['$SL', 'downtownNeighborhoods'], ['$SL', 'WIL'],
  ['$S7', 'midtown'], ['$S7', 'VES'], ['$S7', 'FLU'], ['$S7', 'MOV'], ['$SQ', 'midtown'], ['$SQ', 'CHN'], ['$SQ', 'BBG'],
  ['$SQ', 'CON'], ['$FER', 'lowerManhattan'], ['$FER', 'DUM'], ['$FER', 'WIL'], ['$FER', 'UNH'], ['$CTB', 'lowerManhattan'], ['$CTB', 'downtownNeighborhoods'],
  ['$CTB', 'chelseaAndTheWestSide'], ['$BXZ', 'uptown'], ['$BXZ', 'ZOO'], ['$BXZ', 'NYB'], 
  // retune: transport lines and new links
  ['CSV', 'BCN'], ['CSV', 'HUD'], ['CSV', 'STI'], ['SAG', 'HAM'], ['BSF', 'FIR'], ['RTM', 'PHI'], ['NSS', 'PRI'],
  ['NHP', 'NHV'], ['$MNR', 'GCT'], ['$MNR', 'CSV'], ['$MNR', 'BCN'], ['$MNR', 'HUD'], ['$MNH', 'GCT'], ['$MNH', 'NHP'],
  ['$MNH', 'NHV'], ['$LIR', 'PSN'], ['$LIR', 'JON'], ['$LIR', 'BSF'], ['$LIR', 'FIR'], ['$LIR', 'SAG'], ['$LIR', 'HAM'],
  ['$NJT', 'PSN'], ['$NJT', 'NSS'], ['$NJT', 'PRI'], ['$AMT', 'PSN'], ['$AMT', 'RTM'], ['$AMT', 'PHI'], ['$SLB', 'PAB'],
  ['$SLB', 'BEA'], ['$SLB', 'STI'],
  // retune: transport lines and new links
  ['BMI', 'BEA'], ['BMI', 'STI'], ['$SLB', 'BMI'], ['$MNR', 'HAR'], ['$MNH', 'HAR'], ['$LIR', 'GCT'],
  // retune: transport lines and new links
  ['LBB', 'JON'], ['LBB', 'ROK'], ['$LIR', 'LBB'], ['HWS', 'HUD'],
  // retune: transport lines and new links
  ['$MNR', 'HWS'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ESB', 'TIM'], ['ESB', 'GCT'], ['ESB', 'UNH'], ['TIM', 'UNH'], ['ESB', 'FAO'], ['GCT', 'TIM'], ['BWY', 'CAR'], ['ESB', 'ROC'],
  ['GCT', 'NYP'], ['MOM', 'TIM'], ['STP', 'SUM'], ['FAO', 'UNH'], ['CAR', 'ESB'], ['BWY', 'TIM'], ['ROC', 'STP'], ['GCT', 'MOM'],
  ['NYP', 'SUM'], ['CAR', 'FAO'], ['BWY', 'UNH'], ['ESB', 'NYP'], ['ROC', 'SUM'], ['GCT', 'STP'], ['MOM', 'UNH'], ['SSP', 'WTC'],
  ['BWY', 'FAO'], ['CAR', 'TIM'], ['ESB', 'MOM'], ['ROC', 'UNH'], ['NYP', 'STP'], ['FAO', 'SUM'], ['LIB', 'SSP'], ['CHN', 'SOH'],
  ['CAR', 'ROC'], ['BAT', 'WTC'], ['GRV', 'SOH'], ['ESB', 'STP'], ['BWY', 'GCT'], ['NYP', 'TIM'], ['MOM', 'SUM'], ['CAR', 'UNH'],
  ['CPK', 'FAO'], ['ELL', 'SSP'], ['FLU', 'YAN'], ['LIB', 'MEM'], ['WAL', 'WTC'], ['BAT', 'SSP'], ['CHN', 'LIT'], ['SOH', 'WSP'],
  ['GRV', 'LES'], ['CHM', 'VES'], ['INT', 'WHI'], ['ESB', 'SUM'], ['BWY', 'ROC'], ['GCT', 'UNH'], ['MOM', 'NYP'], ['STP', 'TIM'],
  ['CAR', 'LIN'], ['CPK', 'MET'], ['BRB', 'DUM'], ['CON', 'WIL'], ['FLU', 'JFK'], ['CHN', 'KAT'], ['FAO', 'TIM'], ['LIB', 'WTC'],
  ['ELL', 'MEM'], ['BAT', 'WAL'], ['LIT', 'SOH'], ['GRV', 'WSP'], ['KAT', 'LES'], ['HIG', 'VES'], ['CHM', 'WHI'], ['INT', 'LTI'],
  ['ESB', 'PHI'], ['BWY', 'NYP'], ['GCT', 'ROC'], ['MOM', 'STP'], ['SUM', 'UNH'], ['CPK', 'GUG'], ['AMN', 'MET'], ['BIK', 'LIN'],
  ['HAR', 'YAN'], ['BRB', 'WIL'], ['DUM', 'SMO'], ['BBG', 'CON'], ['FLU', 'MOV'], ['HUD', 'JFK'], ['FAO', 'ROC'], ['CAR', 'GCT'],
  ['LIB', 'WAL'], ['MEM', 'SSP'], ['BAT', 'ELL'], ['CHN', 'GRV'], ['LIT', 'WSP'], ['LES', 'SOH'], ['HIG', 'WHI'], ['CHM', 'LTI'],
  ['INT', 'VES'], ['BWY', 'ESB'], ['NYP', 'UNH'], ['FAO', 'MOM'], ['CAR', 'STP'], ['HAM', 'HUD'], ['HAM', 'STI'], ['HAM', 'BEA'],
  ['HAM', 'BCN'], ['HAM', 'PHI'], ['HAM', 'PRI'], ['HAM', 'NHV'], ['JON', 'HUD'], ['JON', 'STI'], ['JON', 'BEA'], ['JON', 'BCN'],
  ['JON', 'PHI'], ['JON', 'PRI'], ['JON', 'NHV'], ['FIR', 'HUD'], ['FIR', 'STI'], ['FIR', 'BEA'], ['FIR', 'BCN'], ['FIR', 'PHI'],
  ['FIR', 'PRI'], ['FIR', 'NHV'], ['ROK', 'HUD'], ['ROK', 'STI'], ['ROK', 'BEA'], ['ROK', 'BCN'], ['ROK', 'PHI'], ['ROK', 'PRI'],
  ['ROK', 'NHV'], ['HUD', 'PHI'], ['HUD', 'PRI'], ['HUD', 'NHV'], ['STI', 'PHI'], ['STI', 'PRI'], ['STI', 'NHV'], ['BEA', 'PHI'],
  ['BEA', 'PRI'], ['BEA', 'NHV'], ['BCN', 'PHI'], ['BCN', 'PRI'], ['BCN', 'NHV'], ['PHI', 'NHV'], ['PRI', 'NHV'], ['JFK', 'STI'],
  ['JFK', 'BEA'], ['JFK', 'BCN'], ['JFK', 'PHI'], ['JFK', 'PRI'], ['JFK', 'NHV'], ['JFK', 'HAM'], ['JFK', 'FIR'], ['HWS', 'CSV'],
  ['HWS', 'BMI'], ['$MNR', 'HWS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
