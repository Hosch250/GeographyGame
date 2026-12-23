// Washington, D.C. destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Union Station for Amtrak and MARC, the Metro to Old Town Alexandria for Mount Vernon, or Reagan National (DCA).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'WashingtondcDeck',
  title: 'Washington, D.C.',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.39, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nationalMall: [
    ['LIN', 'Lincoln Memorial', 0.5, 4],
    ['LNT', 'Monuments by night', 0.5, 3, 'pm'],
    ['WAS', 'Washington Monument', 0.5, 4],
    ['REF', 'Reflecting Pool', 0.5, 3],
    ['WWI', 'World War II Memorial', 0.5, 3],
    ['VIE', 'Vietnam Veterans Memorial', 0.5, 3],
    ['KOR', 'Korean War Memorial', 0.5, 3],
    ['MLK', 'Martin Luther King Jr. Memorial', 0.5, 3],
    ['JEF', 'Jefferson Memorial', 0.5, 3],
    ['FDR', 'FDR Memorial', 0.5, 3],
    ['TID', 'Tidal Basin cherry blossoms', 0.5, 3, 'am'],
  ],
  smithsonian: [
    ['AIR', 'National Air and Space Museum', 0.5, 4],
    ['NHN', 'Natural History Museum', 0.5, 4],
    ['AMH', 'American History Museum', 0.5, 4],
    ['AAH', 'African American History and Culture Museum', 0.5, 4],
    ['NGA', 'National Gallery of Art', 0.5, 4],
    ['HIR', 'Hirshhorn', 0.5, 4],
    ['AMI', 'National Museum of the American Indian', 0.5, 4],
    ['CAS', 'Smithsonian Castle', 0.5, 4],
    ['HOL', 'Holocaust Memorial Museum', 0.5, 4],
    ['BOT', 'US Botanic Garden', 0.5, 4],
    ['SCU', 'Sculpture Garden', 0.5, 4],
  ],
  capitolHill: [
    ['CAP', 'US Capitol tour', 0.5, 3],
    ['LOC', 'Library of Congress', 0.5, 3],
    ['SCO', 'Supreme Court', 0.5, 3],
    ['EAS', 'Eastern Market', 0.5, 3, 'am'],
    ['FOL', 'Folger Shakespeare Library', 0.5, 3],
    ['UNS', 'Union Station', 0.5, 4],
  ],
  whiteHouseAndDowntown: [
    ['WHI', 'The White House', 0.5, 3],
    ['LAF', 'Lafayette Square', 0.5, 3],
    ['REN', 'Renwick Gallery', 0.5, 3],
    ['POR', 'National Portrait Gallery', 0.5, 3],
    ['ARC', 'National Archives', 0.5, 3],
    ['FOR', 'Ford\'s Theatre', 0.5, 3],
    ['SPY', 'International Spy Museum', 0.5, 3],
    ['KEN', 'Kennedy Center performance', 0.5, 3, 'pm'],
    ['WTR', 'Watergate', 0.5, 3],
  ],
  neighbourhoods: [
    ['GEO', 'Georgetown', 0.5, 4],
    ['CAN', 'C&O Canal towpath', 0.5, 3],
    ['DUM', 'Dumbarton Oaks', 0.5, 3],
    ['DUP', 'Dupont Circle', 0.5, 4],
    ['UST', 'U Street jazz and Ben\'s Chili Bowl', 0.5, 3, 'pm'],
    ['WHA', 'The Wharf', 0.5, 3, 'pm'],
    ['NAT', 'Nationals game', 0.5, 3, 'pm'],
    ['NAV', 'Navy Yard', 0.5, 4],
    ['CAT', 'Washington National Cathedral', 0.5, 3],
    ['ZOO', 'National Zoo pandas', 0.5, 3],
    ['ARB', 'National Arboretum', 0.5, 4],
  ],
  virginiaSide: [
    ['ARL', 'Arlington National Cemetery', 0.5, 3, 'am'],
    ['TOM', 'Tomb of the Unknown Soldier guard', 0.5, 2],
    ['IWO', 'Marine Corps War Memorial', 0.5, 3],
    ['PEN', 'Pentagon Memorial', 0.5, 3],
    ['ALX', 'Old Town Alexandria', 0.5, 3],
    ['UDV', 'Udvar-Hazy Center', 0.5, 3],
  ],
  mountVernon: [
    ['MTV', 'Mount Vernon', 1, 3],
  ],
  annapolis: [
    ['ANN', 'Annapolis', 1, 3],
  ],
  baltimore: [
    ['BAL', 'Baltimore Inner Harbor', 1, 3],
  ],
  gettysburg: [
    ['GTB', 'Gettysburg', 1, 3],
  ],
  harpersFerry: [
    ['HAR', 'Harpers Ferry', 1, 3],
  ],
  shenandoah: [
    ['SHE', 'Shenandoah\'s Skyline Drive', 1, 3],
  ],
  greatFalls: [
    ['GFP', 'Great Falls Park', 0.5, 3],
  ],
  reaganNational: [
    ['DCA', 'Reagan National Airport', 0.5, 4],
  ],
  transport: [
    ['$MET', 'Metrorail', 0.5, 3],
    ['$CBS', 'Capital Bikeshare', 0.5, 3],
    ['$CIR', 'DC Circulator', 0.5, 3],
    ['$WTX', 'Potomac water taxi', 0.5, 2],
    ['$AMT', 'Amtrak from Union Station', 0.5, 3],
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
  ['$MET', 'UNS'], ['$MET', 'WAS'], ['$MET', 'DUP'], ['$MET', 'ARL'], ['$MET', 'PEN'], ['$MET', 'DCA'],
  ['$MET', 'ALX'], ['$MET', 'NAV'], ['$MET', 'ZOO'], ['$CBS', 'LIN'], ['$CBS', 'WAS'], ['$CBS', 'GEO'],
  ['$CBS', 'DUP'], ['$CBS', 'WHA'], ['$CBS', 'UNS'], ['$CIR', 'GEO'], ['$CIR', 'DUP'], ['$CIR', 'UNS'],
  ['$CIR', 'NAV'], ['$CIR', 'EAS'], ['$WTX', 'WHA'], ['$WTX', 'GEO'], ['$WTX', 'ALX'], ['$AMT', 'UNS'],
  ['$AMT', 'BAL'], ['$AMT', 'HAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
