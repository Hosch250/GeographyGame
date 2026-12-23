// Texas destination deck (Grand Tour plan). Trip deck under the USA. Not balanced yet.
// Dallas/Fort Worth (DFW) is the hub. I-35 runs south through Waco to Austin and San Antonio; I-45 runs to Houston and
// Galveston; the Hill Country lies west of Austin, and Big Bend and Marfa are a long day out in the far west.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TexasDeck',
  title: 'Texas',
  tripDays: 8,
  templateFullDays: 2,
  highlights: ['ALM', 'STY', 'DLY', 'NAS', 'BBD', 'RVW'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  dallas: [
    ['DFW', 'DFW Airport', 0.5, 3],
    ['DLY', 'Dealey Plaza', 0.5, 3],
    ['DAM', 'Dallas Museum of Art', 0.5, 2],
    ['KLY', 'Klyde Warren Park', 0.5, 2],
    ['DGM', 'Deep Ellum', 0.5, 2, 'pm'],
    ['RNI', 'Reunion Tower', 0.5, 2, 'pm'],
    ['ATT', 'A Cowboys game', 0.5, 2, 'pm'],
    ['BBQ', 'Texas barbecue', 0.5, 2],
  ],
  fortWorth: [
    ['STY', 'Fort Worth Stockyards', 0.5, 2],
    ['BBR', 'Billy Bob\'s Texas', 0.5, 2, 'pm'],
    ['KIM', 'Kimbell Art Museum', 0.5, 2],
    ['AMC', 'Amon Carter Museum', 0.5, 2],
    ['SND', 'Sundance Square', 0.5, 2],
    ['RDO', 'A rodeo', 0.5, 2, 'pm'],
  ],
  austin: [
    ['CAP', 'Texas State Capitol', 0.5, 3],
    ['SIX', 'Sixth Street', 0.5, 2, 'pm'],
    ['BAT', 'The Congress Avenue bats', 0.5, 2, 'pm'],
    ['BAR', 'Barton Springs Pool', 0.5, 2],
    ['LBJ', 'LBJ Presidential Library', 0.5, 2],
    ['SCO', 'South Congress', 0.5, 2],
    ['TAC', 'Breakfast tacos', 0.5, 2, 'am'],
  ],
  sanAntonio: [
    ['ALM', 'The Alamo', 0.5, 2],
    ['RVW', 'River Walk', 0.5, 2],
    ['MSN', 'San Antonio Missions', 0.5, 2],
    ['MKT', 'Historic Market Square', 0.5, 2],
    ['PRL', 'The Pearl', 0.5, 2],
    ['TMX', 'Tex-Mex dinner', 0.5, 2, 'pm'],
  ],
  houston: [
    ['NAS', 'Space Center Houston', 0.5, 2],
    ['MFA', 'Museum of Fine Arts, Houston', 0.5, 2],
    ['MNS', 'Houston Museum of Natural Science', 0.5, 2],
    ['RTH', 'Rothko Chapel', 0.5, 2],
    ['BUF', 'Buffalo Bayou Park', 0.5, 2],
    ['IAH', 'Houston Airport', 0.5, 2],
  ],
  dayTrips: [
    ['BBD', 'Big Bend National Park', 1, 3],
    ['MRF', 'Marfa', 1, 2],
    ['GVT', 'Galveston', 1, 3],
    ['FRD', 'Fredericksburg', 1, 3],
    ['ENR', 'Enchanted Rock', 1, 2],
    ['LCK', 'Lockhart barbecue', 1, 3],
    ['WAC', 'Waco and the Magnolia Silos', 1, 3],
    ['SPR', 'Sea Center Texas at Padre', 1, 2],
    ['GRL', 'Gruene and the Guadalupe River', 1, 3],
  ],
  transport: [
    ['$TXE', 'Texas Eagle train', 0.5, 2],
    ['$SWA', 'Southwest flight', 0.5, 2],
    ['$I35', 'Drive down I-35', 0.5, 2],
    ['$TRE', 'Trinity Railway Express', 0.5, 2],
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
  ['$TXE', 'DLY'], ['$TXE', 'SND'], ['$TXE', 'CAP'], ['$TXE', 'ALM'], ['$TXE', 'MKT'], ['$SWA', 'DFW'], ['$SWA', 'IAH'],
  ['$SWA', 'CAP'], ['$SWA', 'RVW'], ['$I35', 'DLY'], ['$I35', 'WAC'], ['$I35', 'CAP'], ['$I35', 'ALM'], ['$TRE', 'DLY'],
  ['$TRE', 'SND'], ['$TRE', 'DFW'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
