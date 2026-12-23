// Edinburgh destination deck (Grand Tour plan). City deck under the United Kingdom. Not balanced yet.
// Day trips leave from Waverley station, the bus station or Edinburgh Airport (EDI).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'EdinburghDeck',
  title: 'Edinburgh',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.71, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  castleAndTheRoyalMile: [
    ['CAS', 'Edinburgh Castle', 0.5, 2, 'am'],
    ['GUN', 'One o\'clock gun', 0.5, 2],
    ['CAM', 'Camera Obscura', 0.5, 2],
    ['WHI', 'Scotch Whisky Experience', 0.5, 2],
    ['GIL', 'St Giles\' Cathedral', 0.5, 2],
    ['CLO', 'Real Mary King\'s Close', 0.5, 2],
    ['WRI', 'Writers\' Museum', 0.5, 2],
    ['CHI', 'Museum of Childhood', 0.5, 2],
    ['JKH', 'John Knox House', 0.5, 2],
    ['CAN', 'Canongate Kirk', 0.5, 2],
  ],
  holyrood: [
    ['HOL', 'Palace of Holyroodhouse', 0.5, 2],
    ['ABB', 'Holyrood Abbey ruins', 0.5, 2],
    ['PAR', 'Scottish Parliament', 0.5, 2],
    ['DYN', 'Dynamic Earth', 0.5, 2],
    ['ART', 'Arthur\'s Seat', 0.5, 2, 'am'],
    ['SAL', 'Salisbury Crags', 0.5, 2],
  ],
  oldTown: [
    ['GRA', 'Grassmarket', 0.5, 2],
    ['VIC', 'Victoria Street', 0.5, 2],
    ['GRE', 'Greyfriars Kirkyard and Bobby', 0.5, 2],
    ['NMS', 'National Museum of Scotland', 0.5, 2],
    ['GHO', 'Ghost tour in the vaults', 0.5, 2, 'pm'],
    ['ELE', 'The Elephant House', 0.5, 2],
    ['FIN', 'Fringe show', 0.5, 2, 'pm'],
    ['TAT', 'Military Tattoo', 0.5, 2, 'pm'],
    ['SUR', 'Surgeons\' Hall Museums', 0.5, 2],
  ],
  newTown: [
    ['PRS', 'Princes Street Gardens', 0.5, 3],
    ['SCM', 'Scott Monument', 0.5, 2],
    ['NGS', 'Scottish National Gallery', 0.5, 2],
    ['CAL', 'Calton Hill at sunset', 0.5, 2, 'pm'],
    ['GEO', 'The Georgian House', 0.5, 2],
    ['DEA', 'Dean Village', 0.5, 2],
    ['WOL', 'Water of Leith walk', 0.5, 2],
    ['MOD', 'Scottish National Gallery of Modern Art', 0.5, 2],
    ['RBG', 'Royal Botanic Garden', 0.5, 3],
    ['SPG', 'Scottish National Portrait Gallery', 0.5, 2],
  ],
  stockbridgeAndTheNorth: [
    ['STO', 'Stockbridge Sunday market', 0.5, 2, 'am'],
    ['CIR', 'Circus Lane', 0.5, 2],
  ],
  leith: [
    ['BRI', 'Royal Yacht Britannia', 0.5, 2],
    ['SHO', 'The Shore seafood', 0.5, 2, 'pm'],
    ['LEI', 'Leith distillery', 0.5, 2],
  ],
  foodAndDrink: [
    ['HAG', 'Haggis, neeps and tatties', 0.5, 2, 'pm'],
    ['CEI', 'Ceilidh dance', 0.5, 2, 'pm'],
    ['PUB', 'Folk music pub', 0.5, 2, 'pm'],
  ],
  coastAndHills: [
    ['POR', 'Portobello beach', 0.5, 2],
    ['CRA', 'Cramond Island at low tide', 0.5, 2],
    ['PEN', 'Pentland Hills', 0.5, 2],
    ['CRG', 'Craigmillar Castle', 0.5, 2],
  ],
  dayTrips: [
    ['ROS', 'Rosslyn Chapel', 0.5, 3],
    ['BRD', 'Forth Bridges and South Queensferry', 0.5, 2],
    ['STI', 'Stirling Castle', 1, 2],
    ['KEL', 'The Kelpies', 0.5, 3],
    ['STA', 'St Andrews', 1, 3],
    ['LOM', 'Loch Lomond', 1, 2],
    ['GLC', 'Glencoe', 1, 2],
    ['LNS', 'Loch Ness', 1, 3],
    ['NBW', 'North Berwick and Bass Rock', 1, 3],
    ['EDI', 'Edinburgh Airport', 0.5, 3],
  ],
  transport: [
    ['$TRM', 'Edinburgh Trams', 0.5, 2],
    ['$LOT', 'Lothian bus', 0.5, 2],
    ['$SCR', 'ScotRail from Waverley', 0.5, 2],
    ['$LNE', 'LNER to the south', 0.5, 2],
  ],
};

export const links = [
  // the Royal Mile and Holyrood
  ['CAS', 'GUN'], ['CAS', 'CAM'], ['CAM', 'WHI'], ['WHI', 'GIL'], ['GIL', 'CLO'], ['GIL', 'WRI'], ['CHI', 'JKH'],
  ['JKH', 'CAN'], ['CAN', 'HOL'], ['HOL', 'ABB'], ['HOL', 'PAR'], ['PAR', 'DYN'], ['HOL', 'ART'], ['ART', 'SAL'],
  // the Old Town
  ['GRA', 'VIC'], ['VIC', 'CAS'], ['GRE', 'NMS'], ['GRE', 'GRA'], ['GHO', 'GIL'], ['ELE', 'GRE'], ['FIN', 'GIL'],
  ['TAT', 'CAS'], ['SUR', 'NMS'],
  // the New Town and Stockbridge
  ['PRS', 'SCM'], ['PRS', 'NGS'], ['NGS', 'CAS'], ['SCM', 'CAL'], ['GEO', 'PRS'], ['DEA', 'WOL'], ['WOL', 'MOD'],
  ['WOL', 'STO'], ['STO', 'CIR'], ['STO', 'RBG'], ['SPG', 'SCM'], ['CAL', 'JKH'],
  // Leith and food
  ['BRI', 'SHO'], ['SHO', 'LEI'], ['WOL', 'SHO'], ['HAG', 'GRA'], ['CEI', 'GRA'], ['PUB', 'GRA'],
  // the coast and the hills
  ['POR', 'ART'], ['CRA', 'RBG'], ['PEN', 'ROS'], ['CRG', 'ART'],
  // day trips
  ['EDI', 'PRS'], ['EDI', 'BRD'], ['BRD', 'STI'], ['STI', 'KEL'], ['STA', 'BRD'], ['LOM', 'STI'], ['GLC', 'LOM'],
  ['LNS', 'GLC'], ['NBW', 'POR'], ['ROS', 'CRG'],
  // transport
  ['$TRM', 'EDI'], ['$TRM', 'PRS'], ['$TRM', 'SHO'], ['$TRM', 'SCM'], ['$LOT', 'PRS'], ['$LOT', 'GRA'],
  ['$LOT', 'HOL'], ['$LOT', 'STO'], ['$LOT', 'POR'], ['$LOT', 'ROS'], ['$SCR', 'PRS'], ['$SCR', 'STI'],
  ['$SCR', 'KEL'], ['$SCR', 'STA'], ['$SCR', 'NBW'], ['$SCR', 'LNS'], ['$LNE', 'PRS'], ['$LNE', 'NBW'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
