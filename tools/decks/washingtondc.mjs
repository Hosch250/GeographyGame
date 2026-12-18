// Washington, D.C. destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Union Station for Amtrak and MARC, the Metro to Old Town Alexandria for Mount Vernon, or Reagan National (DCA).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'WashingtondcDeck',
  title: 'Washington, D.C.',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
  ],
  capitolHill: [
    ['CAP', 'US Capitol tour', 0.5, 2],
    ['LOC', 'Library of Congress', 0.5, 2],
    ['SCO', 'Supreme Court', 0.5, 2],
    ['EAS', 'Eastern Market', 0.5, 2, 'am'],
    ['FOL', 'Folger Shakespeare Library', 0.5, 2],
    ['UNS', 'Union Station', 0.5, 2],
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
  ],
  neighbourhoods: [
    ['GEO', 'Georgetown', 0.5, 2],
    ['CAN', 'C&O Canal towpath', 0.5, 2],
    ['DUM', 'Dumbarton Oaks', 0.5, 2],
    ['DUP', 'Dupont Circle', 0.5, 2],
    ['UST', 'U Street jazz and Ben\'s Chili Bowl', 0.5, 2, 'pm'],
    ['WHA', 'The Wharf', 0.5, 2, 'pm'],
    ['NAT', 'Nationals game', 0.5, 2, 'pm'],
    ['NAV', 'Navy Yard', 0.5, 2],
    ['CAT', 'Washington National Cathedral', 0.5, 2],
    ['ZOO', 'National Zoo pandas', 0.5, 2],
    ['ARB', 'National Arboretum', 0.5, 2],
  ],
  virginiaSide: [
    ['ARL', 'Arlington National Cemetery', 0.5, 2, 'am'],
    ['TOM', 'Tomb of the Unknown Soldier guard', 0.5, 2],
    ['IWO', 'Marine Corps War Memorial', 0.5, 2],
    ['PEN', 'Pentagon Memorial', 0.5, 2],
    ['ALX', 'Old Town Alexandria', 0.5, 2],
    ['UDV', 'Udvar-Hazy Center', 0.5, 2],
  ],
  dayTrips: [
    ['MTV', 'Mount Vernon', 1, 2],
    ['ANN', 'Annapolis', 1, 2],
    ['BAL', 'Baltimore Inner Harbor', 1, 2],
    ['GTB', 'Gettysburg', 1, 2],
    ['HAR', 'Harpers Ferry', 1, 2],
    ['SHE', 'Shenandoah\'s Skyline Drive', 1, 2],
    ['GFP', 'Great Falls Park', 0.5, 2],
    ['DCA', 'Reagan National Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Metrorail', 0.5, 2],
    ['$CBS', 'Capital Bikeshare', 0.5, 2],
    ['$CIR', 'DC Circulator', 0.5, 2],
    ['$WTX', 'Potomac water taxi', 0.5, 2],
    ['$AMT', 'Amtrak from Union Station', 0.5, 2],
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
