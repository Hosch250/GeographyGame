// Washington, D.C. destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Union Station for Amtrak and MARC, the Metro to Old Town Alexandria for Mount Vernon, or Reagan National (DCA).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'WashingtondcDeck',
  title: 'Washington, D.C.',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.12, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nationalMall: [
    ['LIN', 'Lincoln Memorial', 0.5, 2],
    ['LNT', 'Monuments by night', 0.5, 2, 'pm'],
    ['WAS', 'Washington Monument', 0.5, 2],
    ['REF', 'Reflecting Pool', 0.5, 2],
    ['WWI', 'World War II Memorial', 0.5, 2],
    ['VIE', 'Vietnam Veterans Memorial', 0.5, 2],
    ['KOR', 'Korean War Memorial', 0.5, 2],
    ['MLK', 'Martin Luther King Jr. Memorial', 0.5, 2],
    ['JEF', 'Jefferson Memorial', 0.5, 2],
    ['FDR', 'FDR Memorial', 0.5, 2],
    ['TID', 'Tidal Basin cherry blossoms', 0.5, 2, 'am'],
    ['DCW', 'DC War Memorial', 0.5, 2],
    ['EIN', 'Albert Einstein Memorial', 0.5, 2],
  ],
  smithsonian: [
    ['AIR', 'National Air and Space Museum', 0.5, 2],
    ['NHN', 'Natural History Museum', 0.5, 2],
    ['AMH', 'American History Museum', 0.5, 2],
    ['AAH', 'African American History and Culture Museum', 0.5, 2],
    ['NGA', 'National Gallery of Art', 0.5, 2],
    ['HIR', 'Hirshhorn', 0.5, 2],
    ['AMI', 'National Museum of the American Indian', 0.5, 2],
    ['CAS', 'Smithsonian Castle', 0.5, 2],
    ['HOL', 'Holocaust Memorial Museum', 0.5, 2],
    ['BOT', 'US Botanic Garden', 0.5, 2],
    ['SCU', 'Sculpture Garden', 0.5, 2],
    ['FRE', 'Freer Gallery', 0.5, 2],
    ['HAU', 'Enid Haupt Garden', 0.5, 2],
  ],
  capitolHill: [
    ['CAP', 'US Capitol tour', 0.5, 2],
    ['LOC', 'Library of Congress', 0.5, 2],
    ['SCO', 'Supreme Court', 0.5, 2],
    ['EAS', 'Eastern Market', 0.5, 1, 'am'],
    ['FOL', 'Folger Shakespeare Library', 0.5, 2],
    ['UNS', 'Union Station', 0.5, 2],
    ['BRW', 'Barracks Row', 0.5, 2],
    ['CON', 'Congressional Cemetery', 0.5, 2],
    ['UNM', 'Union Market', 0.5, 2],
  ],
  whiteHouseAndDowntown: [
    ['WHI', 'The White House', 0.5, 2],
    ['LAF', 'Lafayette Square', 0.5, 2],
    ['REN', 'Renwick Gallery', 0.5, 2],
    ['POR', 'National Portrait Gallery', 0.5, 2],
    ['ARC', 'National Archives', 0.5, 2],
    ['FOR', 'Ford\'s Theatre', 0.5, 2],
    ['SPY', 'International Spy Museum', 0.5, 2],
    ['KEN', 'Kennedy Center performance', 0.5, 2, 'pm'],
    ['WTR', 'Watergate', 0.5, 2],
    ['CHN', 'Chinatown Friendship Arch', 0.5, 2],
    ['NMW', 'National Museum of Women in the Arts', 0.5, 2],
    ['OPO', 'Old Post Office clock tower', 0.5, 2],
  ],
  neighbourhoods: [
    ['GEO', 'Georgetown', 0.5, 2],
    ['CAN', 'C&O Canal towpath', 0.5, 2],
    ['DUM', 'Dumbarton Oaks', 0.5, 2],
    ['DUP', 'Dupont Circle', 0.5, 2],
    ['UST', 'U Street jazz and Ben\'s Chili Bowl', 0.5, 1, 'pm'],
    ['WHA', 'The Wharf', 0.5, 1, 'pm'],
    ['NAT', 'Nationals game', 0.5, 1, 'pm'],
    ['NAV', 'Navy Yard', 0.5, 1],
    ['CAT', 'Washington National Cathedral', 0.5, 2],
    ['ZOO', 'National Zoo pandas', 0.5, 2],
    ['ARB', 'National Arboretum', 0.5, 1],
    ['ADM', 'Adams Morgan', 0.5, 2],
    ['MER', 'Meridian Hill Park drum circle', 0.5, 2],
    ['BCB', 'Ben\'s Chili Bowl', 0.5, 2],
    ['RCP', 'Rock Creek Park', 0.5, 2],
  ],
  virginiaSide: [
    ['ARL', 'Arlington National Cemetery', 0.5, 1, 'am'],
    ['TOM', 'Tomb of the Unknown Soldier guard', 0.5, 1],
    ['IWO', 'Marine Corps War Memorial', 0.5, 2],
    ['PEN', 'Pentagon Memorial', 0.5, 2],
    ['ALX', 'Old Town Alexandria', 0.5, 2],
    ['UDV', 'Udvar-Hazy Center', 0.5, 1],
    ['TRI', 'Theodore Roosevelt Island', 0.5, 1],
  ],
  mountVernon: [
    ['MTV', 'Mount Vernon', 1, 1],
  ],
  annapolis: [
    ['ANN', 'Annapolis', 1, 1],
    ['ACD', 'Annapolis City Dock', 0.5, 1],
  ],
  baltimore: [
    ['BAL', 'Baltimore Inner Harbor', 1, 1],
    ['FPT', 'Fells Point', 0.5, 2],
  ],
  gettysburg: [
    ['GTB', 'Gettysburg', 1, 1],
    ['GTS', 'Gettysburg town square', 0.5, 1],
  ],
  harpersFerry: [
    ['HAR', 'Harpers Ferry', 1, 2],
    ['MDH', 'Maryland Heights trail', 0.5, 1],
  ],
  shenandoah: [
    ['SHE', 'Shenandoah\'s Skyline Drive', 1, 2],
    ['PHL', 'Philadelphia', 1, 2],
    ['CHO', 'Charlottesville and Monticello', 1, 2],
    ['CHE', 'Chesapeake\'s Eastern Shore', 1, 2],
    ['LUR', 'Luray Caverns', 0.5, 2],
  ],
  greatFalls: [
    ['GFP', 'Great Falls Park', 0.5, 1],
  ],
  reaganNational: [
    ['DCA', 'Reagan National Airport', 0.5, 1],
  ],
  phillyAndBeyond: [
    ['RTM', 'Reading Terminal Market', 0.5, 1],
    ['UVA', 'The Lawn at UVA', 0.5, 1],
    ['SMH', 'St. Michaels harbour', 0.5, 1],
  ],
  transport: [
    ['$MTV', 'Mount Vernon Trail', 0.5, 1],
    ['$MRC', 'MARC Penn Line', 0.5, 1],
    ['$MRB', 'MARC Brunswick Line', 0.5, 1],
    ['$PHL', 'Amtrak to Philadelphia', 0.5, 1],
    ['$CHO', 'Bus to Charlottesville', 0.5, 1],
    ['$CHE', 'Drive to the Chesapeake shore', 0.5, 1],
    ['$RED', 'Metro Red Line', 0.5, 2],
    ['$BLU', 'Metro Blue Line', 0.5, 2],
    ['$ORG', 'Metro Orange and Silver Lines', 0.5, 1],
    ['$GRN', 'Metro Green Line', 0.5, 1],
    ['$CBS', 'Circulator round the Mall', 0.5, 2],
    ['$GTN', 'Circulator to Georgetown', 0.5, 1],
    ['$WTX', 'Water taxi', 0.5, 1],
    ['$ANB', 'Bus to Annapolis', 0.5, 1],
    ['$GTB', 'Bus to Gettysburg', 0.5, 1],
    ['$SKY', 'Car to the Skyline Drive', 0.5, 1],
  ],
};

export const links = [
  // the National Mall
  ['LIN', 'REF'], ['REF', 'WWI'], ['WWI', 'WAS'], ['LIN', 'VIE'], ['LIN', 'KOR'], ['KOR', 'MLK'], ['MLK', 'FDR'],
  ['FDR', 'JEF'], ['JEF', 'TID'], ['TID', 'MLK'], ['LNT', 'LIN'],
  // the Smithsonian
  ['WAS', 'AMH'], ['AMH', 'NHN'], ['NHN', 'NGA'], ['NGA', 'SCU'], ['NHN', 'CAS'], ['CAS', 'HIR'], ['HIR', 'AIR'],
  ['AIR', 'AMI'], ['AMI', 'BOT'], ['WAS', 'AAH'], ['AAH', 'AMH'], ['CAS', 'HOL'],
  // Capitol Hill
  ['BOT', 'CAP'], ['CAP', 'LOC'], ['LOC', 'SCO'], ['SCO', 'FOL'], ['FOL', 'EAS'], ['CAP', 'UNS'],
  // the White House and downtown
  ['WAS', 'WHI'], ['WHI', 'LAF'], ['LAF', 'REN'], ['ARC', 'NGA'], ['ARC', 'POR'], ['POR', 'SPY'], ['SPY', 'FOR'],
  ['FOR', 'ARC'], ['WHI', 'POR'], ['KEN', 'WTR'], ['WTR', 'LIN'],
  // the neighbourhoods
  ['WTR', 'GEO'], ['GEO', 'CAN'], ['GEO', 'DUM'], ['DUM', 'DUP'], ['DUP', 'UST'], ['GEO', 'CAT'], ['CAT', 'ZOO'],
  ['ZOO', 'DUP'], ['WHA', 'NAV'], ['NAV', 'NAT'], ['JEF', 'WHA'], ['UNS', 'ARB'],
  // the Virginia side
  ['LIN', 'ARL'], ['ARL', 'TOM'], ['ARL', 'IWO'], ['IWO', 'GEO'], ['ARL', 'PEN'], ['PEN', 'DCA'], ['DCA', 'ALX'],
  // day trips
  ['ALX', 'MTV'], ['CAN', 'GFP'], ['GFP', 'HAR'], ['HAR', 'SHE'], ['HAR', 'GTB'], ['UNS', 'BAL'], ['BAL', 'ANN'],
  ['UDV', 'SHE'],
  // transport
  // retune: transport lines and new links
  ['GFP', 'CAN'],
  // retune: transport lines and new links
  ['$MTV', 'ALX'], ['$MTV', 'MTV'], ['$MRC', 'UNS'], ['$MRC', 'BAL'], ['$MRB', 'UNS'],
  ['$MRB', 'HAR'], 
  // retune: transport lines and new links
  ['$PHL', 'UNS'], ['$PHL', 'PHL'], ['$CHO', 'UNS'], ['$CHO', 'CHO'], ['$CHE', 'UNM'], ['$CHE', 'CHE'],
  // retune: transport lines and new links
  ['$RED', 'UNS'], ['$RED', 'CHN'], ['$RED', 'NMW'], ['$RED', 'DUP'], ['$RED', 'ZOO'], ['$BLU', 'CAP'], ['$BLU', 'NHN'],
  ['$BLU', 'AIR'], ['$BLU', 'ARL'], ['$BLU', 'PEN'], ['$BLU', 'DCA'], ['$BLU', 'ALX'], ['$ORG', 'EAS'], ['$ORG', 'CAP'],
  ['$ORG', 'AIR'], ['$ORG', 'LAF'], ['$ORG', 'UDV'], ['$GRN', 'ARC'], ['$GRN', 'CHN'], ['$GRN', 'UST'], ['$GRN', 'WHA'],
  ['$GRN', 'NAV'], ['$GRN', 'NAT'], ['$CBS', 'UNS'], ['$CBS', 'CAP'], ['$CBS', 'AIR'], ['$CBS', 'WAS'], ['$CBS', 'LIN'],
  ['$CBS', 'JEF'], ['$CBS', 'TID'], ['$GTN', 'UNS'], ['$GTN', 'WHI'], ['$GTN', 'KEN'], ['$GTN', 'GEO'], ['$GTN', 'DUM'],
  ['$WTX', 'WHA'], ['$WTX', 'GEO'], ['$WTX', 'ALX'], ['$ANB', 'UNS'], ['$ANB', 'ANN'], ['$GTB', 'UNS'], ['$GTB', 'GTB'],
  ['$SKY', 'ARL'], ['$SKY', 'IWO'], ['$SKY', 'SHE'],
  // retune: transport lines and new links
  ['ACD', 'ANN'], ['$ANB', 'ACD'], ['FPT', 'BAL'], ['$MRC', 'FPT'], ['GTS', 'GTB'], ['$GTB', 'GTS'], ['MDH', 'HAR'],
  ['$MRB', 'MDH'], ['LUR', 'SHE'], ['$SKY', 'LUR'], ['RTM', 'PHL'], ['UVA', 'CHO'], ['SMH', 'CHE'], ['$PHL', 'RTM'],
  ['$CHO', 'UVA'], ['$CHE', 'SMH'], ['WAS', 'AMH'], ['BOT', 'CAP'], ['WHI', 'WAS'], ['ARC', 'NGA'], ['KEN', 'LIN'],
  ['ARL', 'LIN'], ['WHA', 'JEF'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GEO', 'WHA'], ['GEO', 'NAT'], ['GEO', 'NAV'], ['GEO', 'ARB'], ['CAN', 'WHA'], ['CAN', 'NAT'], ['CAN', 'NAV'], ['CAN', 'ARB'],
  ['DUM', 'WHA'], ['DUM', 'NAT'], ['DUM', 'NAV'], ['DUM', 'ARB'], ['DUP', 'WHA'], ['DUP', 'NAT'], ['DUP', 'NAV'], ['DUP', 'ARB'],
  ['UST', 'WHA'], ['UST', 'NAT'], ['UST', 'NAV'], ['UST', 'ARB'], ['CAT', 'WHA'], ['CAT', 'NAT'], ['CAT', 'NAV'], ['CAT', 'ARB'],
  ['CAT', 'UST'], ['ZOO', 'WHA'], ['ZOO', 'NAT'], ['ZOO', 'NAV'], ['ZOO', 'ARB'], ['ZOO', 'UST'], ['UDV', 'ARL'], ['UDV', 'TOM'],
  ['UDV', 'IWO'], ['UDV', 'PEN'], ['UDV', 'ALX'], ['UDV', 'TRI'], ['ADM', 'WHA'], ['ADM', 'NAT'], ['ADM', 'NAV'], ['ADM', 'ARB'],
  ['MER', 'WHA'], ['MER', 'NAT'], ['MER', 'NAV'], ['MER', 'ARB'], ['BCB', 'WHA'], ['BCB', 'NAT'], ['BCB', 'NAV'], ['BCB', 'ARB'],
  ['CAT', 'BCB'], ['ZOO', 'BCB'], ['RCP', 'WHA'], ['RCP', 'NAT'], ['RCP', 'NAV'], ['RCP', 'ARB'], ['RCP', 'UST'], ['RTM', 'UVA'],
  ['RTM', 'SMH'], ['UVA', 'SMH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
