// Cape Town destination deck. MyCiTi buses run from the city to the Atlantic seaboard and the airport; the Southern
// Line train runs down the False Bay coast to Simon's Town.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CapeTownDeck',
  title: 'Cape Town',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  waterfront: [
    ['VAW', 'V&A Waterfront', 0.5, 4],
    ['ZMO', 'Zeitz MOCAA', 0.5, 3],
    ['TWO', 'Two Oceans Aquarium', 0.5, 3],
  ],
  robben: [['ROB', 'Robben Island', 0.5, 3]],
  cityBowl: [
    ['CGA', "Company's Garden & Iziko South African Museum", 0.5, 4],
    ['BOK', 'Bo-Kaap', 0.5, 4],
    ['DSM', 'District Six Museum', 0.5, 3],
    ['CAS', 'Castle of Good Hope', 0.5, 3],
    ['BRE', 'Bree Street dinner', 0.5, 3, 'pm'],
  ],
  tableMountain: [
    ['TMC', 'Table Mountain cableway', 0.5, 3],
    ['LIO', "Lion's Head sunrise hike", 0.5, 3, 'am'],
    ['SIG', 'Signal Hill at sunset', 0.5, 3, 'pm'],
    ['PLA', 'Platteklip Gorge hike', 0.5, 3],
  ],
  atlantic: [
    ['CAM', 'Camps Bay', 0.5, 3],
    ['CLI', 'Clifton beaches', 0.5, 3],
    ['SEA', 'Sea Point promenade', 0.5, 3],
  ],
  woodstock: [['OLD', 'Old Biscuit Mill Saturday market', 0.5, 3, 'am']],
  langa: [['LAN', 'Langa township tour', 0.5, 3]],
  kirstenbosch: [
    ['KIR', 'Kirstenbosch Botanical Garden', 0.5, 3],
    ['KCS', 'Kirstenbosch sunset concert', 0.5, 3, 'pm'],
  ],
  constantia: [['CON', 'Constantia wine estates', 0.5, 3]],
  houtBay: [
    ['HOU', 'Hout Bay & Seal Island', 0.5, 3],
    ['CHP', "Chapman's Peak Drive", 0.5, 3],
  ],
  capePoint: [
    ['CPO', 'Cape Point & Cape of Good Hope', 0.5, 3],
    ['BOU', 'Boulders Beach penguins', 0.5, 3],
    ['SIM', "Simon's Town", 0.5, 3],
  ],
  falseBay: [
    ['KAL', 'Kalk Bay harbour', 0.5, 3],
    ['MUI', 'Muizenberg surf', 0.5, 3],
  ],
  airport: [['CPT', 'Cape Town International Airport', 0.5, 4]],
  winelands: [
    ['STE', 'Stellenbosch wine farms', 1, 3],
    ['FRA', 'Franschhoek Wine Tram', 1, 3],
    ['PAR', 'Paarl & Babylonstoren', 1, 3],
  ],
  aquila: [['AQU', 'Aquila game reserve safari', 1, 3]],
  bettysBay: [['BET', "Betty's Bay & Stony Point penguins", 1, 3]],
  overberg: [
    ['HER', 'Hermanus whale watching', 1, 3],
    ['GAN', 'Gansbaai shark cage diving', 1, 3],
    ['CAG', 'Cape Agulhas (the southernmost tip)', 1, 3],
  ],
  westCoast: [
    ['WCN', 'West Coast National Park (Langebaan)', 1, 3],
    ['CED', 'Cederberg rock art', 1, 3],
  ],
  transport: [
    ['$MY', 'MyCiTi bus', 0.5, 4],
    ['$SL', 'Southern Line train', 0.5, 3],
  ],
};

export const links = [
  // the city
  ['ROB', 'VAW'], ['VAW', 'BOK'], ['SEA', 'VAW'], ['PLA', 'CGA'], ['SIG', 'BOK'], ['LIO', 'CLI'], ['TMC', 'CAM'],
  ['DSM', 'OLD'], ['OLD', 'CAS'], ['LAN', 'OLD'], ['LAN', 'CPT'],
  // the peninsula
  ['HOU', 'CAM'], ['CHP', 'CPO'], ['KAL', 'SIM'], ['CON', 'KIR'], ['CON', 'HOU'], ['MUI', 'CON'],
  ['$MY', 'CGA'], ['$MY', 'VAW'], ['$MY', 'CAM'], ['$MY', 'SEA'], ['$MY', 'HOU'], ['$MY', 'CPT'],
  ['$SL', 'CAS'], ['$SL', 'KIR'], ['$SL', 'MUI'], ['$SL', 'KAL'], ['$SL', 'SIM'],
  // day trips
  ['CPT', 'STE'], ['AQU', 'PAR'], ['HER', 'BET'], ['BET', 'MUI'], ['BET', 'STE'], ['WCN', 'VAW'],
  // day tours pick up in the city and at the Waterfront
  ['CPT', 'winelands'], ['STE', 'VAW'], ['FRA', 'CGA'], ['HER', 'VAW'], ['GAN', 'CGA'], ['WCN', 'SEA'], ['CED', 'VAW'],
  ['AQU', 'CGA'], ['CAG', 'CPT'], ['PAR', 'BOK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
