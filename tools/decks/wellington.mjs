// Wellington destination deck (Grand Tour plan). City deck under New Zealand. Not balanced yet.
// Day trips leave from Wellington station for Metlink trains, the Interislander terminal for Picton, Queens Wharf for the harbour ferries, or Wellington Airport (WLG).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'WellingtonDeck',
  title: 'Wellington',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.72, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  waterfront: [
    ['TEP', 'Te Papa', 0.5, 2],
    ['WAT', 'Waterfront walk', 0.5, 3],
    ['JUM', 'Jumping platform', 0.5, 2],
    ['ORI', 'Oriental Bay', 0.5, 2],
    ['FRA', 'Frank Kitts Park', 0.5, 2],
    ['HAR', 'Harbour kayak', 0.5, 2],
    ['MUS', 'Wellington Museum', 0.5, 2],
    ['CIT', 'City Gallery', 0.5, 2],
  ],
  centre: [
    ['CUB', 'Cuba Street', 0.5, 2],
    ['BEE', 'Craft beer crawl', 0.5, 2, 'pm'],
    ['COF', 'Flat white', 0.5, 2, 'am'],
    ['COU', 'Courtenay Place nights', 0.5, 2, 'pm'],
    ['BPT', 'Beehive Parliament tour', 0.5, 2],
    ['OSP', 'Old St Paul\'s', 0.5, 2],
    ['NLB', 'National Library', 0.5, 2],
    ['EMB', 'Embassy Theatre', 0.5, 2, 'pm'],
    ['NIG', 'Night market', 0.5, 2, 'pm'],
    ['FOO', 'Food truck lane', 0.5, 2],
  ],
  hills: [
    ['CCM', 'Cable Car Museum', 0.5, 2],
    ['BOT', 'Botanic Garden', 0.5, 2],
    ['SPA', 'Space Place observatory', 0.5, 2, 'pm'],
    ['VIC', 'Mount Victoria Lookout', 0.5, 3],
    ['ZEA', 'Zealandia sanctuary', 0.5, 2],
    ['ZEN', 'Zealandia night tour', 0.5, 2, 'pm'],
    ['ZOO', 'Wellington Zoo', 0.5, 2],
    ['WRI', 'Wrights Hill Fortress', 0.5, 2],
  ],
  film: [
    ['WET', 'Wētā Workshop', 0.5, 2],
    ['LOT', 'Lord of the Rings filming spots', 0.5, 2],
    ['KIL', 'Kelburn tunnel and Hobbit hideout', 0.5, 2],
  ],
  coast: [
    ['RED', 'Red Rocks seal colony', 0.5, 2],
    ['ISL', 'Island Bay', 0.5, 2],
    ['LYA', 'Lyall Bay surf', 0.5, 3],
    ['PLI', 'Plimmer Steps', 0.5, 3],
    ['SOM', 'Matiu/Somes Island', 1, 3],
    ['EAS', 'Eastbourne', 0.5, 3],
    ['PEN', 'Pencarrow Lighthouse', 1, 2],
    ['MAK', 'Makara wind farm walk', 0.5, 3],
  ],
  dayTrips: [
    ['MAR', 'Martinborough wineries', 1, 3],
    ['CAP', 'Cape Palliser seals', 1, 3],
    ['PUT', 'Putangirua Pinnacles', 1, 3],
    ['PUK', 'Pūkaha wildlife centre', 1, 3],
    ['KAP', 'Kapiti Island', 1, 3],
    ['OTA', 'Ōtaki', 1, 3],
    ['PIC', 'Picton', 1, 3],
    ['MSO', 'Marlborough Sounds', 1, 3],
    ['MWN', 'Marlborough wineries', 1, 3],
    ['KAI', 'Kaikōura whales', 1, 3],
    ['WLG', 'Wellington Airport', 0.5, 3],
  ],
  transport: [
    ['$CCR', 'Wellington Cable Car', 0.5, 2],
    ['$INT', 'Interislander ferry', 0.5, 2],
    ['$FER', 'East by West ferry', 0.5, 2],
    ['$TRN', 'Metlink train', 0.5, 2],
  ],
};

export const links = [
  // the waterfront
  ['TEP', 'WAT'], ['WAT', 'JUM'], ['WAT', 'FRA'], ['FRA', 'CIT'], ['CIT', 'MUS'], ['MUS', 'WAT'], ['TEP', 'ORI'],
  ['HAR', 'WAT'],
  // the centre
  ['CIT', 'CUB'], ['CUB', 'BEE'], ['CUB', 'COF'], ['CUB', 'COU'], ['COU', 'EMB'], ['EMB', 'TEP'], ['BPT', 'NLB'],
  ['NLB', 'OSP'], ['CUB', 'NIG'], ['FOO', 'CUB'], ['PLI', 'FRA'], ['PLI', 'BPT'],
  // the hills
  ['PLI', 'CCM'], ['CCM', 'BOT'], ['BOT', 'SPA'], ['ORI', 'VIC'], ['VIC', 'KIL'], ['ZEA', 'ZEN'], ['ZEA', 'WRI'],
  ['ZOO', 'VIC'],
  // film
  ['WET', 'LYA'], ['LOT', 'VIC'],
  // the coast
  ['ISL', 'RED'], ['ISL', 'LYA'], ['LYA', 'WLG'], ['ZOO', 'ISL'], ['WRI', 'MAK'], ['EAS', 'PEN'], ['SOM', 'WAT'],
  // day trips
  ['EAS', 'MAR'], ['MAR', 'CAP'], ['CAP', 'PUT'], ['MAR', 'PUK'], ['MAK', 'OTA'], ['OTA', 'KAP'], ['PIC', 'MSO'],
  ['MSO', 'MWN'], ['MWN', 'KAI'],
  // transport
  ['$CCR', 'PLI'], ['$CCR', 'CCM'], ['$CCR', 'BOT'], ['$INT', 'WAT'], ['$INT', 'PIC'], ['$FER', 'WAT'],
  ['$FER', 'SOM'], ['$FER', 'EAS'], ['$TRN', 'BPT'], ['$TRN', 'MAR'], ['$TRN', 'OTA'], ['$TRN', 'PUK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
