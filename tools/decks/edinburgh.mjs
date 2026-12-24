// Edinburgh destination deck (Grand Tour plan). City deck under the United Kingdom. Not balanced yet.
// Day trips leave from Waverley station, the bus station or Edinburgh Airport (EDI).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'EdinburghDeck',
  title: 'Edinburgh',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (mean 1.03, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  castleAndTheRoyalMile: [
    ['CAS', 'Edinburgh Castle', 0.5, 1, 'am'],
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
    ['HOL', 'Palace of Holyroodhouse', 0.5, 1],
    ['ABB', 'Holyrood Abbey ruins', 0.5, 1],
    ['PAR', 'Scottish Parliament', 0.5, 1],
    ['DYN', 'Dynamic Earth', 0.5, 1],
    ['ART', 'Arthur\'s Seat', 0.5, 1, 'am'],
    ['SAL', 'Salisbury Crags', 0.5, 1],
  ],
  oldTown: [
    ['GRA', 'Grassmarket', 0.5, 2],
    ['VIC', 'Victoria Street', 0.5, 2],
    ['GRE', 'Greyfriars Kirkyard and Bobby', 0.5, 2],
    ['NMS', 'National Museum of Scotland', 0.5, 2],
    ['GHO', 'Ghost tour in the vaults', 0.5, 1, 'pm'],
    ['ELE', 'The Elephant House', 0.5, 2],
    ['FIN', 'Fringe show', 0.5, 1, 'pm'],
    ['TAT', 'Military Tattoo', 0.5, 1, 'pm'],
    ['SUR', 'Surgeons\' Hall Museums', 0.5, 2],
  ],
  newTown: [
    ['PRS', 'Princes Street Gardens', 0.5, 2],
    ['SCM', 'Scott Monument', 0.5, 2],
    ['NGS', 'Scottish National Gallery', 0.5, 2],
    ['CAL', 'Calton Hill at sunset', 0.5, 2, 'pm'],
    ['GEO', 'The Georgian House', 0.5, 2],
    ['DEA', 'Dean Village', 0.5, 2],
    ['WOL', 'Water of Leith walk', 0.5, 2],
    ['MOD', 'Scottish National Gallery of Modern Art', 0.5, 2],
    ['RBG', 'Royal Botanic Garden', 0.5, 2],
    ['SPG', 'Scottish National Portrait Gallery', 0.5, 2],
    ['HYM', 'Haymarket station', 0.5, 2],
    ['SAB', 'St Andrew Square bus station', 0.5, 2],
  ],
  stockbridgeAndTheNorth: [
    ['STO', 'Stockbridge Sunday market', 0.5, 1, 'am'],
    ['CIR', 'Circus Lane', 0.5, 1],
  ],
  leith: [
    ['BRI', 'Royal Yacht Britannia', 0.5, 1],
    ['SHO', 'The Shore seafood', 0.5, 1, 'pm'],
    ['LEI', 'Leith distillery', 0.5, 1],
  ],
  foodAndDrink: [
    ['HAG', 'Haggis, neeps and tatties', 0.5, 1, 'pm'],
    ['CEI', 'Ceilidh dance', 0.5, 1, 'pm'],
    ['PUB', 'Folk music pub', 0.5, 2, 'pm'],
  ],
  coastAndHills: [
    ['POR', 'Portobello beach', 0.5, 1],
    ['CRA', 'Cramond Island at low tide', 0.5, 1],
    ['PEN', 'Pentland Hills', 0.5, 1],
    ['CRG', 'Craigmillar Castle', 0.5, 1],
  ],
  dayTrips: [
    ['ROS', 'Rosslyn Chapel', 0.5, 2],
    ['BRD', 'Forth Bridges and South Queensferry', 0.5, 2],
    ['STI', 'Stirling Castle', 1, 2],
    ['KEL', 'The Kelpies', 0.5, 2],
    ['STA', 'St Andrews', 1, 2],
    ['LOM', 'Loch Lomond', 1, 2],
    ['GLC', 'Glencoe', 1, 2],
    ['LNS', 'Loch Ness', 1, 2],
    ['NBW', 'North Berwick and Bass Rock', 1, 2],
    ['EDI', 'Edinburgh Airport', 0.5, 2],
    ['SKY', 'Isle of Skye', 1, 2],
    ['BOR', 'Borders abbeys', 1, 1],
    ['FIF', 'East Neuk of Fife', 1, 2],
    ['PIT', 'Pitlochry and Blair Castle', 1, 2],
    ['GLA', 'Glasgow', 1, 2],
  ],
  highlands: [
    ['CLA', 'Clachaig Inn, Glencoe', 0.5, 1],
    ['DRU', 'Drumnadrochit', 0.5, 1],
    ['PTH', 'Portree harbour', 0.5, 1],
  ],
  transport: [
    ['$TRM', 'Edinburgh tram', 0.5, 1],
    ['$LB', 'Lothian bus to Holyrood', 0.5, 2],
    ['$L23', 'Lothian bus 23', 0.5, 2],
    ['$L26', 'Lothian bus to Portobello', 0.5, 1],
    ['$L41', 'Lothian bus to Cramond', 0.5, 1],
    ['$PEN', 'Bus to the Pentlands and Rosslyn', 0.5, 1],
    ['$FIR', 'Train over the Forth Bridge', 0.5, 1],
    ['$NBW', 'Train to North Berwick', 0.5, 1],
    ['$BRL', 'Borders Railway', 0.5, 1],
    
    ['$GLW', 'Train to Glasgow', 0.5, 1],
    ['$STI', 'Train to Stirling', 0.5, 1],
    ['$HTR', 'Coach to the Highlands', 0.5, 2],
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
  // retune: transport lines and new links
  ['$TRM', 'EDI'], ['$TRM', 'PRS'], ['$TRM', 'SCM'], ['$TRM', 'leith'], ['$LB', 'newTown'], ['$LB', 'castleAndTheRoyalMile'], ['$LB', 'holyrood'],
  ['$L23', 'oldTown'], ['$L23', 'newTown'], ['$L23', 'stockbridgeAndTheNorth'], ['$L26', 'PRS'], ['$L26', 'POR'], ['$L26', 'CRG'], ['$L41', 'PRS'],
  ['$L41', 'CRA'], ['$L41', 'DEA'], ['$PEN', 'GRA'], ['$PEN', 'PEN'], ['$PEN', 'ROS'], ['$FIR', 'SCM'], ['$FIR', 'BRD'],
  ['$FIR', 'FIF'], ['$FIR', 'STA'], ['$NBW', 'SCM'],
  ['$NBW', 'NBW'], ['$BRL', 'SCM'], ['$BRL', 'BOR'], 
  // retune: transport lines and new links
  ['CLA', 'GLC'], ['DRU', 'LNS'], ['PTH', 'SKY'], ['$GLW', 'HYM'], ['$GLW', 'GLA'], ['$GLW', 'LOM'], ['$STI', 'HYM'],
  ['$STI', 'KEL'], ['$STI', 'STI'], ['$STI', 'PIT'], ['$HTR', 'SAB'], ['$HTR', 'CLA'], ['$HTR', 'GLC'], ['$HTR', 'DRU'],
  ['$HTR', 'LNS'], ['$HTR', 'PTH'], ['$HTR', 'SKY'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SKY', 'BOR'], ['SKY', 'NBW'], ['SKY', 'FIF'], ['SKY', 'STA'], ['SKY', 'ROS'], ['SKY', 'BRD'], ['SKY', 'KEL'], ['LNS', 'BOR'],
  ['LNS', 'NBW'], ['LNS', 'FIF'], ['LNS', 'STA'], ['LNS', 'ROS'], ['LNS', 'BRD'], ['LNS', 'KEL'], ['GLC', 'BOR'], ['GLC', 'NBW'],
  ['GLC', 'FIF'], ['GLC', 'STA'], ['GLC', 'ROS'], ['GLC', 'BRD'], ['GLC', 'KEL'], ['BOR', 'LOM'], ['BOR', 'PIT'], ['BOR', 'STI'],
  ['BOR', 'STA'], ['BOR', 'FIF'], ['BOR', 'GLA'], ['NBW', 'LOM'], ['NBW', 'PIT'], ['NBW', 'STI'], ['NBW', 'STA'], ['NBW', 'FIF'],
  ['NBW', 'GLA'], ['PIT', 'LOM'], ['PIT', 'GLA'], ['PIT', 'ROS'], ['LOM', 'STA'], ['LOM', 'FIF'], ['GLA', 'STA'], ['GLA', 'FIF'],
  ['CLA', 'DRU'], ['CLA', 'PTH'], ['DRU', 'PTH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
