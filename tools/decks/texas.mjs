// Texas destination deck (Grand Tour plan). Trip deck under the USA. Not balanced yet.
// Dallas/Fort Worth (DFW) is the hub. I-35 runs south through Waco to Austin and San Antonio; I-45 runs to Houston and
// Galveston; the Hill Country lies west of Austin, and Big Bend and Marfa are a long day out in the far west.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TexasDeck',
  title: 'Texas',
  tripDays: 8,
  templateFullDays: 1,
  highlights: ['ALM', 'STY', 'DLY', 'NAS', 'BBD', 'RVW'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.92, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  dallas: [
    ['DFW', 'DFW Airport', 0.5, 2],
    ['DLY', 'Dealey Plaza', 0.5, 2],
    ['DAM', 'Dallas Museum of Art', 0.5, 2],
    ['KLY', 'Klyde Warren Park', 0.5, 2],
    ['DGM', 'Deep Ellum', 0.5, 1, 'pm'],
    ['RNI', 'Reunion Tower', 0.5, 1, 'pm'],
    ['ATT', 'A Cowboys game', 0.5, 1, 'pm'],
    ['BBQ', 'Texas barbecue', 0.5, 2],
    ['BAD', 'Bishop Arts District', 0.5, 2],
    ['PER', 'Perot Museum', 0.5, 2],
    ['ARB', 'Dallas Arboretum', 0.5, 2],
  ],
  fortWorth: [
    ['STY', 'Fort Worth Stockyards', 0.5, 1],
    ['BBR', 'Billy Bob\'s Texas', 0.5, 1, 'pm'],
    ['KIM', 'Kimbell Art Museum', 0.5, 1],
    ['AMC', 'Amon Carter Museum', 0.5, 1],
    ['SND', 'Sundance Square', 0.5, 2],
    ['RDO', 'A rodeo', 0.5, 1, 'pm'],
    ['WTG', 'Water Gardens', 0.5, 1],
  ],
  austin: [
    ['CAP', 'Texas State Capitol', 0.5, 2],
    ['SIX', 'Sixth Street', 0.5, 1, 'pm'],
    ['BAT', 'The Congress Avenue bats', 0.5, 1, 'pm'],
    ['BAR', 'Barton Springs Pool', 0.5, 2],
    ['LBJ', 'LBJ Presidential Library', 0.5, 2],
    ['SCO', 'South Congress', 0.5, 2],
    ['TAC', 'Breakfast tacos', 0.5, 1, 'am'],
    ['ZIL', 'Zilker Park', 0.5, 1],
    ['MTB', 'Mount Bonnell', 0.5, 2],
    ['BLA', 'Blanton Museum', 0.5, 2],
    ['RAI', 'Rainey Street', 0.5, 2],
  ],
  sanAntonio: [
    ['ALM', 'The Alamo', 0.5, 2],
    ['RVW', 'River Walk', 0.5, 2],
    ['MSN', 'San Antonio Missions', 0.5, 2],
    ['MKT', 'Historic Market Square', 0.5, 2],
    ['PRL', 'The Pearl', 0.5, 2],
    ['TMX', 'Tex-Mex dinner', 0.5, 1, 'pm'],
    ['TOA', 'Tower of the Americas', 0.5, 1],
    ['JTG', 'Japanese Tea Garden', 0.5, 1],
    ['SAM', 'San Antonio Museum of Art', 0.5, 1],
  ],
  houston: [
    ['NAS', 'Space Center Houston', 0.5, 2],
    ['MFA', 'Museum of Fine Arts, Houston', 0.5, 2],
    ['MNS', 'Houston Museum of Natural Science', 0.5, 1],
    ['RTH', 'Rothko Chapel', 0.5, 1],
    ['BUF', 'Buffalo Bayou Park', 0.5, 2],
    ['IAH', 'Houston Airport', 0.5, 2],
    ['MEN', 'Menil Collection', 0.5, 1],
    ['DSG', 'Discovery Green', 0.5, 2],
    ['KEM', 'Kemah Boardwalk', 0.5, 1],
  ],
  dayTrips: [
    ['BBD', 'Big Bend National Park', 1, 1],
    ['MRF', 'Marfa', 1, 1],
    ['GVT', 'Galveston', 1, 1],
    ['FRD', 'Fredericksburg', 1, 1],
    ['ENR', 'Enchanted Rock', 1, 1],
    ['LCK', 'Lockhart barbecue', 1, 1],
    ['WAC', 'Waco and the Magnolia Silos', 1, 1],
    ['SPR', 'Sea Center Texas at Padre', 1, 1],
    ['GRL', 'Gruene and the Guadalupe River', 1, 1],
    ['PAD', 'Padre Island', 1, 1],
    ['GUA', 'Guadalupe Mountains', 1, 1],
  ],
  transport: [
    ['$TRE', 'Trinity Railway Express', 0.5, 2],
    ['$TXE', 'Amtrak Texas Eagle', 0.5, 1],
    ['$I35', 'Bus down I-35', 0.5, 1],
    ['$SWA', 'Flight between Dallas and Houston', 0.5, 1],
    ['$MGB', 'Bus between Houston, Austin and San Antonio', 0.5, 1],
    ['$GVT', 'Drive to Galveston', 0.5, 1],
    ['$LCK', 'Drive to Lockhart', 0.5, 1],
    ['$FRD', 'Drive into the Hill Country', 0.5, 1],
    ['$BBD', 'Drive west to Big Bend', 0.5, 1],
    ['$PAD', 'Drive to Padre Island', 0.5, 1],
  ],
};

export const links = [
  // Dallas and Fort Worth
  ['DFW', 'STY'], ['DFW', 'SND'], ['ATT', 'STY'], ['ATT', 'SND'], ['BBQ', 'STY'], ['DAM', 'KIM'],
  // Austin and San Antonio
  ['SCO', 'PRL'], ['TAC', 'TMX'], ['CAP', 'ALM'], ['BBQ', 'TMX'],
  // Houston
  ['IAH', 'DFW'], ['MFA', 'DAM'], ['IAH', 'RVW'],
  // the Hill Country
  ['BAR', 'ENR'], ['CAP', 'FRD'], ['SCO', 'FRD'], ['FRD', 'ENR'], ['LCK', 'SCO'], ['LCK', 'BBQ'], ['LCK', 'ALM'],
  ['GRL', 'RVW'], ['GRL', 'BAR'], ['GRL', 'FRD'], ['FRD', 'PRL'],
  // further out
  ['GVT', 'NAS'], ['GVT', 'BUF'], ['SPR', 'MSN'], ['SPR', 'GVT'], ['WAC', 'DFW'], ['WAC', 'CAP'], ['WAC', 'DLY'],
  ['BBD', 'MRF'], ['MRF', 'FRD'], ['BBD', 'MKT'], ['MRF', 'AMC'],
  // transport
  
  // retune: transport lines and new links
  ['$TRE', 'dallas'], ['$TRE', 'fortWorth'], ['$TXE', 'DLY'], ['$TXE', 'SND'], ['$TXE', 'CAP'], ['$TXE', 'ALM'], ['$I35', 'DLY'],
  ['$I35', 'WAC'], ['$I35', 'CAP'], ['$I35', 'GRL'], ['$I35', 'ALM'], ['$SWA', 'DFW'], ['$SWA', 'IAH'], ['$MGB', 'DSG'],
  ['$MGB', 'MFA'], ['$MGB', 'CAP'], ['$MGB', 'RVW'], ['$GVT', 'NAS'], ['$GVT', 'KEM'], ['$GVT', 'GVT'], ['$GVT', 'SPR'],
  ['$LCK', 'CAP'], ['$LCK', 'SCO'], ['$LCK', 'LCK'], ['$FRD', 'CAP'], ['$FRD', 'FRD'], ['$FRD', 'ENR'], ['$BBD', 'ALM'],
  ['$BBD', 'MRF'], ['$BBD', 'BBD'], ['$BBD', 'GUA'], ['$PAD', 'ALM'], ['$PAD', 'PAD'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BBD', 'GVT'], ['BBD', 'SPR'], ['BBD', 'PAD'], ['BBD', 'FRD'], ['BBD', 'ENR'], ['BBD', 'LCK'], ['BBD', 'GRL'], ['BBD', 'WAC'],
  ['MRF', 'GVT'], ['MRF', 'SPR'], ['MRF', 'PAD'], ['MRF', 'FRD'], ['MRF', 'ENR'], ['MRF', 'LCK'], ['MRF', 'GRL'], ['MRF', 'WAC'],
  ['GUA', 'GVT'], ['GUA', 'SPR'], ['GUA', 'PAD'], ['GUA', 'FRD'], ['GUA', 'ENR'], ['GUA', 'LCK'], ['GUA', 'GRL'], ['GUA', 'WAC'],
  ['GVT', 'PAD'], ['GVT', 'FRD'], ['GVT', 'ENR'], ['GVT', 'LCK'], ['GVT', 'GRL'], ['GVT', 'WAC'], ['SPR', 'PAD'], ['SPR', 'FRD'],
  ['SPR', 'ENR'], ['SPR', 'LCK'], ['SPR', 'GRL'], ['SPR', 'WAC'], ['PAD', 'FRD'], ['PAD', 'ENR'], ['PAD', 'LCK'], ['PAD', 'GRL'],
  ['PAD', 'WAC'], ['WAC', 'FRD'], ['WAC', 'ENR'], ['WAC', 'GRL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
