// Wellington destination deck (Grand Tour plan). City deck under New Zealand. Not balanced yet.
// Day trips leave from Wellington station for Metlink trains, the Interislander terminal for Picton, Queens Wharf for the harbour ferries, or Wellington Airport (WLG).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'WellingtonDeck',
  title: 'Wellington',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 1.05, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  waterfront: [
    ['TEP', 'Te Papa', 0.5, 2],
    ['WAT', 'Waterfront walk', 0.5, 2],
    ['JUM', 'Jumping platform', 0.5, 2],
    ['ORI', 'Oriental Bay', 0.5, 2],
    ['FRA', 'Frank Kitts Park', 0.5, 2],
    ['HAR', 'Harbour kayak', 0.5, 2],
    ['MUS', 'Wellington Museum', 0.5, 2],
    ['CIT', 'City Gallery', 0.5, 2],
    ['WRW', 'Writers Walk', 0.5, 2],
    ['SOL', 'Solace in the Wind', 0.5, 2],
  ],
  centre: [
    ['CUB', 'Cuba Street', 0.5, 2],
    ['BEE', 'Craft beer crawl', 0.5, 1, 'pm'],
    ['COF', 'Flat white', 0.5, 1, 'am'],
    ['COU', 'Courtenay Place nights', 0.5, 1, 'pm'],
    ['BPT', 'Beehive Parliament tour', 0.5, 2],
    ['OSP', 'Old St Paul\'s', 0.5, 2],
    ['NLB', 'National Library', 0.5, 2],
    ['EMB', 'Embassy Theatre', 0.5, 1, 'pm'],
    ['NIG', 'Night market', 0.5, 1, 'pm'],
    ['FOO', 'Food truck lane', 0.5, 2],
    ['OGB', 'Old Government Buildings', 0.5, 2],
    ['WCP', 'Wellington Cathedral', 0.5, 2],
    ['HAN', 'Hannah\'s Laneway', 0.5, 2],
    ['WCF', 'Wellington Chocolate Factory', 0.5, 2],
    ['GAR', 'Garage Project brewery', 0.5, 2],
    ['BOL', 'Bolton Street Cemetery', 0.5, 2],
    ['WST', 'Wellington railway station', 0.5, 2],
  ],
  hills: [
    ['CCM', 'Cable Car Museum', 0.5, 2],
    ['BOT', 'Botanic Garden', 0.5, 2],
    ['SPA', 'Space Place observatory', 0.5, 1, 'pm'],
    ['VIC', 'Mount Victoria Lookout', 0.5, 2],
    ['ZEA', 'Zealandia sanctuary', 0.5, 1],
    ['ZEN', 'Zealandia night tour', 0.5, 1, 'pm'],
    ['ZOO', 'Wellington Zoo', 0.5, 2],
    ['WRI', 'Wrights Hill Fortress', 0.5, 2],
    ['OWB', 'Otari-Wilton\'s Bush', 0.5, 2],
    ['KAU', 'Mount Kaukau walk', 0.5, 2],
    ['SWW', 'Southern Walkway', 0.5, 2],
  ],
  film: [
    ['WET', 'Wētā Workshop', 0.5, 1],
    ['LOT', 'Lord of the Rings filming spots', 0.5, 1],
    ['KIL', 'Kelburn tunnel and Hobbit hideout', 0.5, 1],
    ['MIR', 'Miramar film tour', 0.5, 1],
    ['ROX', 'Roxy cinema', 0.5, 1],
  ],
  coast: [
    ['RED', 'Red Rocks seal colony', 0.5, 2],
    ['ISL', 'Island Bay', 0.5, 2],
    ['LYA', 'Lyall Bay surf', 0.5, 2],
    ['PLI', 'Plimmer Steps', 0.5, 2],
    ['SOM', 'Matiu/Somes Island', 1, 1],
    ['EAS', 'Eastbourne', 0.5, 2],
    ['PEN', 'Pencarrow Lighthouse', 1, 1],
    ['MAK', 'Makara wind farm walk', 0.5, 2],
    ['SCO', 'Scorching Bay', 0.5, 2],
    ['PET', 'Petone beach and Jackson Street', 0.5, 2],
    ['DAY', 'Days Bay', 0.5, 2],
    ['OWH', 'Owhiro Bay', 0.5, 2],
  ],
  dayTrips: [
    ['MAR', 'Martinborough wineries', 1, 1],
    ['CAP', 'Cape Palliser seals', 1, 1],
    ['PUT', 'Putangirua Pinnacles', 1, 1],
    ['PUK', 'Pūkaha wildlife centre', 1, 1],
    ['KAP', 'Kapiti Island', 1, 1],
    ['OTA', 'Ōtaki', 1, 1],
    ['PIC', 'Picton', 1, 1],
    ['MSO', 'Marlborough Sounds', 1, 1],
    ['MWN', 'Marlborough wineries', 1, 1],
    ['KAI', 'Kaikōura whales', 1, 1],
    ['WLG', 'Wellington Airport', 0.5, 1],
  ],
  wairarapa: [
    ['MSQ', 'Martinborough square', 0.5, 1],
    ['MST', 'Masterton', 0.5, 1],
  ],
  kapiti: [
    ['PPB', 'Paraparaumu Beach', 0.5, 1],
  ],
  marlborough: [
    ['PCT', 'Picton ferry terminal', 0.5, 1],
  ],
  transport: [
    ['$CCR', 'Wellington Cable Car', 0.5, 1],
    
    ['$TRN', 'Wairarapa train', 0.5, 1],
    ['$KPL', 'Kāpiti train', 0.5, 1],
    ['$INT', 'Interislander ferry', 0.5, 1],
    ['$MSB', 'Sounds water taxi', 0.5, 1],
    ['$MWB', 'Wine tour bus', 0.5, 1],
    ['$CPT', 'Coastal Pacific train', 0.5, 1],
    ['$KBT', 'Boat to Kapiti Island', 0.5, 1],
    ['$B1', 'Bus to Island Bay', 0.5, 1],
    ['$B2', 'Bus to Miramar', 0.5, 1],
    ['$FER', 'East by West ferry', 0.5, 1],
    ['$AIR', 'Airport bus', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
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
  ['$CCR', 'PLI'], ['$CCR', 'CCM'], ['$CCR', 'BOT'], 
  // retune: transport lines and new links
  ['MSQ', 'MAR'], ['MSQ', 'CAP'], ['MSQ', 'PUT'], ['MST', 'PUK'], ['PPB', 'KAP'], ['PPB', 'OTA'], ['PCT', 'PIC'],
  ['PCT', 'MSO'], ['PCT', 'MWN'], ['$TRN', 'WST'], ['$TRN', 'PET'], ['$TRN', 'MSQ'], ['$TRN', 'MST'], ['$TRN', 'PUK'],
  ['$KPL', 'WST'], ['$KPL', 'PPB'], ['$KPL', 'OTA'], ['$INT', 'WST'], ['$INT', 'PCT'], ['$INT', 'PIC'], ['$MSB', 'PCT'],
  ['$MSB', 'MSO'], ['$MWB', 'PCT'], ['$MWB', 'MWN'], ['$CPT', 'PCT'], ['$CPT', 'KAI'], ['$KBT', 'PPB'], ['$KBT', 'KAP'],
  ['$B1', 'WST'], ['$B1', 'CUB'], ['$B1', 'ZOO'], ['$B1', 'ISL'], ['$B2', 'WST'], ['$B2', 'COU'], ['$B2', 'ORI'],
  ['$B2', 'SCO'], ['$B2', 'MIR'], ['$B2', 'WET'], ['$FER', 'WAT'], ['$FER', 'SOM'], ['$FER', 'DAY'], ['$FER', 'EAS'],
  ['$AIR', 'WLG'], ['$AIR', 'COU'], ['$AIR', 'LYA'], ['$FLT', 'WLG'], ['$FLT', 'PCT'], ['$FLT', 'KAI'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['PIC', 'MAR'], ['PIC', 'CAP'], ['PIC', 'PUT'], ['PIC', 'PUK'], ['PIC', 'KAP'], ['PIC', 'OTA'], ['MSO', 'MAR'], ['MSO', 'CAP'],
  ['MSO', 'PUT'], ['MSO', 'PUK'], ['MSO', 'KAP'], ['MSO', 'OTA'], ['MWN', 'MAR'], ['MWN', 'CAP'], ['MWN', 'PUT'], ['MWN', 'PUK'],
  ['MWN', 'KAP'], ['MWN', 'OTA'], ['KAI', 'MAR'], ['KAI', 'CAP'], ['KAI', 'PUT'], ['KAI', 'PUK'], ['KAI', 'KAP'], ['KAI', 'OTA'],
  ['SOM', 'RED'], ['SOM', 'ISL'], ['SOM', 'LYA'], ['SOM', 'PLI'], ['SOM', 'EAS'], ['SOM', 'MAK'], ['SOM', 'SCO'], ['SOM', 'PET'],
  ['SOM', 'OWH'], ['PEN', 'RED'], ['PEN', 'ISL'], ['PEN', 'LYA'], ['PEN', 'PLI'], ['PEN', 'MAK'], ['PEN', 'SCO'], ['PEN', 'PET'],
  ['PEN', 'OWH'], ['PEN', 'WAT'], ['WLG', 'MAR'], ['WLG', 'CAP'], ['WLG', 'PUT'], ['WLG', 'PUK'], ['WLG', 'KAP'], ['WLG', 'OTA'],
  ['WLG', 'PIC'], ['WLG', 'MSO'], ['WLG', 'MWN'], ['WLG', 'KAI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
