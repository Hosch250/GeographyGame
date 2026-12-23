// Anchorage destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// The Seward Highway runs down Turnagain Arm to the Kenai; the Glenn and Parks highways head north to Denali.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AnchorageDeck',
  title: 'Anchorage',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  downtown: [
    ['ANH', 'Anchorage Museum', 0.5, 3],
    ['NHC', 'Alaska Native Heritage Center', 0.5, 3],
    ['TKC', 'Tony Knowles Coastal Trail', 0.5, 3],
    ['EAR', 'Earthquake Park', 0.5, 3],
    ['SHP', 'Ship Creek salmon', 0.5, 3],
    ['MKT', 'Saturday market', 0.5, 2, 'am'],
    ['REI', 'Reindeer sausage', 0.5, 3],
    ['KCB', 'King crab dinner', 0.5, 2, 'pm'],
    ['BRE', 'Brewery tour', 0.5, 2, 'pm'],
    ['FUR', 'Fur Rendezvous', 0.5, 3],
    ['IDI', 'Iditarod start', 0.5, 2, 'am'],
    ['FLA', 'Flattop Mountain', 0.5, 3],
    ['LAK', 'Lake Hood floatplane base', 0.5, 3],
    ['AVM', 'Alaska Aviation Museum', 0.5, 3],
    ['ANC', 'Ted Stevens Airport', 0.5, 3],
  ],
  chugach: [
    ['CHU', 'Chugach State Park', 1, 2],
    ['EAG', 'Eagle River nature centre', 0.5, 2],
    ['THU', 'Thunderbird Falls', 0.5, 2],
    ['ALY', 'Alyeska Resort tram', 0.5, 2],
    ['HEL', 'Heli-skiing', 1, 2],
  ],
  turnagainArm: [
    ['SEW', 'Seward Highway drive', 0.5, 3],
    ['BEL', 'Beluga Point', 0.5, 2],
    ['BOR', 'Bore tide surfing', 0.5, 2],
    ['WIL', 'Alaska Wildlife Conservation Center', 0.5, 2],
    ['POR', 'Portage Glacier', 0.5, 2],
    ['BYR', 'Byron Glacier', 0.5, 2],
    ['GIR', 'Girdwood', 0.5, 2],
  ],
  kenaiPeninsula: [
    ['KFJ', 'Kenai Fjords cruise', 1, 2],
    ['EXI', 'Exit Glacier', 0.5, 2],
    ['SEA', 'SeaLife Center', 0.5, 2],
    ['HOM', 'Homer Spit', 1, 3],
    ['HAL', 'Halibut fishing', 1, 2],
    ['KEN', 'Kenai River salmon', 1, 2],
    ['COO', 'Cooper Landing rafting', 0.5, 3],
    ['KAT', 'Katmai bears at Brooks Falls', 1, 2],
  ],
  princeWilliamSound: [
    ['WHI', 'Whittier', 0.5, 2],
    ['GLA', '26 Glacier Cruise', 1, 2],
    ['KAY', 'Sea kayaking', 1, 2],
    ['VAL', 'Valdez', 1, 2],
  ],
  matSuAndTheNorth: [
    ['MAT', 'Matanuska Glacier walk', 1, 3],
    ['HAT', 'Hatcher Pass', 1, 2],
    ['MUS', 'Musk Ox Farm', 0.5, 2],
    ['TAL', 'Talkeetna', 1, 3],
    ['DFL', 'Denali flightseeing', 1, 2],
    ['DEN', 'Denali National Park', 1, 3],
    ['DOG', 'Dog sledding', 0.5, 2],
    ['AUR', 'Northern lights', 0.5, 2, 'pm'],
    ['FAI', 'Fairbanks and Chena Hot Springs', 1, 2],
  ],
  transport: [
    ['$ARR', 'Alaska Railroad', 0.5, 2],
    ['$FLP', 'Floatplane', 0.5, 2],
    ['$FER', 'Alaska Marine Highway', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
  ],
};

export const links = [
  // downtown
  ['ANC', 'LAK'], ['LAK', 'AVM'], ['ANC', 'TKC'], ['TKC', 'EAR'], ['TKC', 'downtown'], ['SHP', 'NHC'], ['MKT', 'REI'],
  ['KCB', 'BRE'], ['FUR', 'IDI'],
  // the Chugach
  ['CHU', 'FLA'], ['EAG', 'CHU'], ['THU', 'EAG'], ['ALY', 'GIR'], ['HEL', 'ALY'],
  // Turnagain Arm and Prince William Sound
  ['SEW', 'ANC'], ['SEW', 'BEL'], ['BEL', 'BOR'], ['GIR', 'WIL'], ['WIL', 'POR'], ['POR', 'BYR'], ['POR', 'WHI'],
  ['WHI', 'GLA'], ['WHI', 'KAY'], ['GLA', 'VAL'],
  // the Kenai
  ['SEW', 'COO'], ['COO', 'KEN'], ['KEN', 'HOM'], ['HOM', 'HAL'], ['HOM', 'KAT'], ['EXI', 'KFJ'], ['SEA', 'KFJ'],
  ['COO', 'EXI'],
  // the Mat-Su and the north
  ['MAT', 'EAG'], ['HAT', 'MUS'], ['MUS', 'THU'], ['TAL', 'HAT'], ['TAL', 'DFL'], ['DFL', 'DEN'], ['DEN', 'FAI'],
  ['DOG', 'TAL'], ['AUR', 'FAI'],
  // transport
  ['$ARR', 'ANC'], ['$ARR', 'SEW'], ['$ARR', 'WHI'], ['$ARR', 'TAL'], ['$ARR', 'DEN'], ['$ARR', 'FAI'],
  ['$ARR', 'GIR'], ['$FLP', 'LAK'], ['$FLP', 'KAT'], ['$FLP', 'DFL'], ['$FLP', 'HOM'], ['$FER', 'WHI'],
  ['$FER', 'VAL'], ['$FER', 'HOM'], ['$CAR', 'ANC'], ['$CAR', 'SEW'], ['$CAR', 'MAT'], ['$CAR', 'HAT'],
  ['$CAR', 'TAL'], ['$CAR', 'COO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
