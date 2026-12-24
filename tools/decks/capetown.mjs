// Cape Town destination deck. MyCiTi buses run from the city to the Atlantic seaboard and the airport; the Southern
// Line train runs down the False Bay coast to Simon's Town.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CapeTownDeck',
  title: 'Cape Town',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 1.05, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  waterfront: [
    ['VAW', 'V&A Waterfront', 0.5, 2],
    ['ZMO', 'Zeitz MOCAA', 0.5, 1],
    ['TWO', 'Two Oceans Aquarium', 0.5, 1],
    ['NOB', 'Nobel Square', 0.5, 1],
    ['WSH', 'Watershed craft market', 0.5, 1],
    ['HCR', 'Harbour cruise', 0.5, 1],
  ],
  robben: [['ROB', 'Robben Island', 0.5, 1]],
  cityBowl: [
    ['CGA', "Company's Garden & Iziko South African Museum", 0.5, 2],
    ['BOK', 'Bo-Kaap', 0.5, 2],
    ['DSM', 'District Six Museum', 0.5, 2],
    ['CAS', 'Castle of Good Hope', 0.5, 2],
    ['BRE', 'Bree Street dinner', 0.5, 2, 'pm'],
    ['GMS', 'Greenmarket Square', 0.5, 2],
    ['LON', 'Long Street', 0.5, 2],
    ['SLV', 'Slave Lodge', 0.5, 2],
    ['SAM', 'Iziko South African Museum', 0.5, 2],
    ['SGC', 'St George\'s Cathedral', 0.5, 2],
    ['TRU', 'Truth Coffee', 0.5, 2],
  ],
  tableMountain: [
    ['TMC', 'Table Mountain cableway', 0.5, 1],
    ['LIO', "Lion's Head sunrise hike", 0.5, 1, 'am'],
    ['SIG', 'Signal Hill at sunset', 0.5, 1, 'pm'],
    ['PLA', 'Platteklip Gorge hike', 0.5, 1],
    ['DEV', 'Devil\'s Peak hike', 0.5, 1],
  ],
  atlantic: [
    ['CAM', 'Camps Bay', 0.5, 2],
    ['CLI', 'Clifton beaches', 0.5, 1],
    ['SEA', 'Sea Point promenade', 0.5, 2],
    ['SPP', 'Sea Point pavilion pool', 0.5, 1],
    ['GPP', 'Green Point Park', 0.5, 1],
    ['LLA', 'Llandudno beach', 0.5, 1],
  ],
  woodstock: [
    ['OLD', 'Old Biscuit Mill Saturday market', 0.5, 1, 'am'],
    ['WSA', 'Woodstock street art', 0.5, 1],
    ['OBS', 'Observatory cafés', 0.5, 1],
  ],
  langa: [
    ['LAN', 'Langa township tour', 0.5, 1],
    ['MZO', 'Mzoli\'s in Gugulethu', 0.5, 1],
    ['GUG', 'Guga S\'Thebe arts centre', 0.5, 1],
  ],
  kirstenbosch: [
    ['KIR', 'Kirstenbosch Botanical Garden', 0.5, 1],
    ['KCS', 'Kirstenbosch sunset concert', 0.5, 1, 'pm'],
    ['RHO', 'Rhodes Memorial', 0.5, 1],
    ['NEW', 'Newlands brewery tour', 0.5, 1],
  ],
  constantia: [
    ['CON', 'Constantia wine estates', 0.5, 1],
    ['KLC', 'Klein Constantia', 0.5, 1],
  ],
  houtBay: [
    ['HOU', 'Hout Bay & Seal Island', 0.5, 1],
    ['CHP', "Chapman's Peak Drive", 0.5, 1],
    ['HBM', 'Hout Bay harbour market', 0.5, 1],
  ],
  capePoint: [
    ['CPO', 'Cape Point & Cape of Good Hope', 0.5, 1],
    ['BOU', 'Boulders Beach penguins', 0.5, 1],
    ['SIM', "Simon's Town", 0.5, 1],
  ],
  falseBay: [
    ['KAL', 'Kalk Bay harbour', 0.5, 1],
    ['MUI', 'Muizenberg surf', 0.5, 1],
    ['STJ', 'St James tidal pool', 0.5, 1],
    ['KLK', 'Kalk Bay fish and chips', 0.5, 1],
  ],
  airport: [['CPT', 'Cape Town International Airport', 0.5, 1]],
  winelands: [
    ['STE', 'Stellenbosch wine farms', 1, 1],
    ['FRA', 'Franschhoek Wine Tram', 1, 1],
    ['PAR', 'Paarl & Babylonstoren', 1, 1],
  ],
  aquila: [['AQU', 'Aquila game reserve safari', 1, 1]],
  bettysBay: [['BET', "Betty's Bay & Stony Point penguins", 1, 1]],
  overberg: [
    ['HER', 'Hermanus whale watching', 1, 1],
    ['GAN', 'Gansbaai shark cage diving', 1, 1],
    ['CAG', 'Cape Agulhas (the southernmost tip)', 1, 1],
  ],
  westCoast: [
    ['WCN', 'West Coast National Park (Langebaan)', 1, 1],
    ['CED', 'Cederberg rock art', 1, 1],
  ],
  transport: [
    ['$MYA', 'MyCiTi Atlantic route', 0.5, 2],
    ['$MYC', 'MyCiTi airport bus', 0.5, 2],
    ['$MYT', 'MyCiTi to the cableway', 0.5, 2],
    ['$SLR', 'Southern Line train', 0.5, 2],
    ['$CPL', 'Central Line to Langa', 0.5, 2],
    ['$RBF', 'Robben Island ferry', 0.5, 1],
    ['$CON', 'Ride to Constantia', 0.5, 1],
    ['$CPD', 'Drive to Cape Point', 0.5, 1],
    ['$WNT', 'Train to Stellenbosch and Paarl', 0.5, 2],
    ['$AQS', 'Shuttle to Aquila', 0.5, 2],
    ['$WHC', 'Coach along the Whale Coast', 0.5, 2],
    ['$WCD', 'Drive up the West Coast', 0.5, 2],
  ],
};

export const links = [
  // the city
  ['ROB', 'VAW'], ['VAW', 'BOK'], ['SEA', 'VAW'], ['PLA', 'CGA'], ['SIG', 'BOK'], ['LIO', 'CLI'], ['TMC', 'CAM'],
  ['DSM', 'OLD'], ['OLD', 'CAS'], ['LAN', 'OLD'], ['LAN', 'CPT'],
  // the peninsula
  ['HOU', 'CAM'], ['CHP', 'CPO'], ['KAL', 'SIM'], ['CON', 'KIR'], ['CON', 'HOU'], ['MUI', 'CON'],
  // day trips
  ['CPT', 'STE'], ['AQU', 'PAR'], ['HER', 'BET'], ['BET', 'MUI'], ['BET', 'STE'], ['WCN', 'VAW'],
  // day tours pick up in the city and at the Waterfront
  ['CPT', 'winelands'], ['STE', 'VAW'], ['FRA', 'CGA'], ['HER', 'VAW'], ['GAN', 'CGA'], ['WCN', 'SEA'], ['CED', 'VAW'],
  ['AQU', 'CGA'], ['CAG', 'CPT'], ['PAR', 'BOK'],
  // retune: transport lines and new links
  ['BET', 'HER'], ['GAN', 'CAG'], ['$MYA', 'cityBowl'], ['$MYA', 'waterfront'], ['$MYA', 'atlantic'], ['$MYA', 'houtBay'], ['$MYC', 'CPT'],
  ['$MYC', 'cityBowl'], ['$MYT', 'cityBowl'], ['$MYT', 'tableMountain'], ['$SLR', 'cityBowl'], ['$SLR', 'woodstock'], ['$SLR', 'kirstenbosch'], ['$SLR', 'falseBay'],
  ['$SLR', 'capePoint'], ['$CPL', 'cityBowl'], ['$CPL', 'langa'], ['$RBF', 'waterfront'], ['$RBF', 'robben'], ['$CON', 'kirstenbosch'], ['$CON', 'constantia'],
  ['$CPD', 'houtBay'], ['$CPD', 'capePoint'], ['$WNT', 'cityBowl'], ['$WNT', 'STE'], ['$WNT', 'PAR'], ['$AQS', 'cityBowl'], ['$AQS', 'AQU'],
  ['$WHC', 'cityBowl'], ['$WHC', 'BET'], ['$WHC', 'HER'], ['$WHC', 'GAN'], ['$WCD', 'cityBowl'], ['$WCD', 'westCoast'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
