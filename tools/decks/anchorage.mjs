// Anchorage destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// The Seward Highway runs down Turnagain Arm to the Kenai; the Glenn and Parks highways head north to Denali.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AnchorageDeck',
  title: 'Anchorage',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.04, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  downtown: [
    ['ANH', 'Anchorage Museum', 0.5, 2],
    ['NHC', 'Alaska Native Heritage Center', 0.5, 2],
    ['TKC', 'Tony Knowles Coastal Trail', 0.5, 2],
    ['EAR', 'Earthquake Park', 0.5, 2],
    ['SHP', 'Ship Creek salmon', 0.5, 2],
    ['MKT', 'Saturday market', 0.5, 2, 'am'],
    ['REI', 'Reindeer sausage', 0.5, 2],
    ['KCB', 'King crab dinner', 0.5, 2, 'pm'],
    ['BRE', 'Brewery tour', 0.5, 2, 'pm'],
    ['FUR', 'Fur Rendezvous', 0.5, 2],
    ['IDI', 'Iditarod start', 0.5, 2, 'am'],
    ['FLA', 'Flattop Mountain', 0.5, 2],
    ['LAK', 'Lake Hood floatplane base', 0.5, 2],
    ['AVM', 'Alaska Aviation Museum', 0.5, 2],
    ['ANC', 'Ted Stevens Airport', 0.5, 2],
    ['DLP', 'Delaney Park Strip', 0.5, 2],
    ['OSC', 'Oscar Anderson House', 0.5, 2],
    ['PAP', 'Point Woronzof', 0.5, 2],
    ['KIN', 'Kincaid Park', 0.5, 2],
    ['ALC', 'Alaska Center for the Performing Arts', 0.5, 2],
    ['BOT', 'Alaska Botanical Garden', 0.5, 2],
    ['CAM', 'Campbell Creek trail', 0.5, 2],
    ['GLE', 'Glen Alps trailhead', 0.5, 2],
  ],
  chugach: [
    ['CHU', 'Chugach State Park', 1, 1],
    ['EAG', 'Eagle River nature centre', 0.5, 1],
    ['THU', 'Thunderbird Falls', 0.5, 1],
    ['ALY', 'Alyeska Resort tram', 0.5, 1],
    ['HEL', 'Heli-skiing', 1, 1],
    ['EKL', 'Eklutna Lake', 0.5, 1],
    ['EKV', 'Eklutna village', 0.5, 1],
    ['ARC', 'Arctic Valley', 0.5, 1],
  ],
  turnagainArm: [
    ['SEW', 'Seward Highway drive', 0.5, 2],
    ['BEL', 'Beluga Point', 0.5, 1],
    ['BOR', 'Bore tide surfing', 0.5, 1],
    ['WIL', 'Alaska Wildlife Conservation Center', 0.5, 1],
    ['POR', 'Portage Glacier', 0.5, 2],
    ['BYR', 'Byron Glacier', 0.5, 1],
    ['GIR', 'Girdwood', 0.5, 2],
    ['IND', 'Indian Valley trail', 0.5, 1],
    ['WIN', 'Winner Creek gorge', 0.5, 1],
  ],
  kenaiPeninsula: [
    ['KFJ', 'Kenai Fjords cruise', 1, 2],
    ['EXI', 'Exit Glacier', 0.5, 2],
    ['SEA', 'SeaLife Center', 0.5, 2],
    ['HOM', 'Homer Spit', 1, 2],
    ['HAL', 'Halibut fishing', 1, 2],
    ['KEN', 'Kenai River salmon', 1, 2],
    ['COO', 'Cooper Landing rafting', 0.5, 2],
    ['KAT', 'Katmai bears at Brooks Falls', 1, 2],
    ['HOP', 'Hope', 0.5, 2],
    ['SEB', 'Seward boat harbor', 0.5, 2],
  ],
  princeWilliamSound: [
    ['WHI', 'Whittier', 0.5, 1],
    ['GLA', '26 Glacier Cruise', 1, 1],
    ['KAY', 'Sea kayaking', 1, 1],
    ['VAL', 'Valdez', 1, 1],
  ],
  matSuAndTheNorth: [
    ['MAT', 'Matanuska Glacier walk', 1, 2],
    ['HAT', 'Hatcher Pass', 1, 1],
    ['MUS', 'Musk Ox Farm', 0.5, 2],
    ['TAL', 'Talkeetna', 1, 1],
    ['DFL', 'Denali flightseeing', 1, 2],
    ['DEN', 'Denali National Park', 1, 2],
    ['DOG', 'Dog sledding', 0.5, 2],
    ['AUR', 'Northern lights', 0.5, 1, 'pm'],
    ['FAI', 'Fairbanks and Chena Hot Springs', 1, 2],
    ['PAL', 'Palmer', 0.5, 2],
  ],
  transport: [
    ['$PPL', 'People Mover bus', 0.5, 2],
    ['$TRL', 'Coastal trail bike rental', 0.5, 2],
    ['$GLN', 'Glenn Highway shuttle', 0.5, 2],
    ['$PMS', 'Valley bus to Palmer', 0.5, 1],
    ['$GLA', 'Glacier Discovery train', 0.5, 1],
    ['$SHW', 'Seward Highway shuttle', 0.5, 1],
    ['$CSL', 'Coastal Classic train', 0.5, 1],
    ['$KHW', 'Bus down the Kenai', 0.5, 1],
    ['$DNL', 'Denali Star train', 0.5, 1],
    ['$FLP', 'Lake Hood floatplane', 0.5, 1],
    ['$FER', 'Marine Highway ferry', 0.5, 1],
    ['$KFJ', 'Seward day-cruise boat', 0.5, 1],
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
  // retune: transport lines and new links
  ['$PPL', 'downtown'], ['$TRL', 'TKC'], ['$TRL', 'EAR'], ['$TRL', 'PAP'], ['$TRL', 'KIN'], ['$TRL', 'downtown'], ['$GLN', 'downtown'],
  ['$GLN', 'EAG'], ['$GLN', 'THU'], ['$GLN', 'ARC'], ['$GLN', 'EKL'], ['$GLN', 'EKV'], ['$PMS', 'EKV'], ['$PMS', 'PAL'],
  ['$PMS', 'MUS'], ['$PMS', 'MAT'], ['$PMS', 'HAT'], ['$GLA', 'ANC'], ['$GLA', 'GIR'], ['$GLA', 'POR'], ['$GLA', 'WHI'],
  ['$SHW', 'ANC'], ['$SHW', 'BEL'], ['$SHW', 'BOR'], ['$SHW', 'IND'], ['$SHW', 'WIL'], ['$SHW', 'GIR'], ['$SHW', 'ALY'],
  ['$SHW', 'WIN'], ['$SHW', 'BYR'], ['$CSL', 'ANC'], ['$CSL', 'GIR'], ['$CSL', 'SEW'], ['$CSL', 'SEB'], ['$CSL', 'EXI'],
  ['$CSL', 'SEA'], ['$KHW', 'SEW'], ['$KHW', 'HOP'], ['$KHW', 'COO'], ['$KHW', 'KEN'], ['$KHW', 'HOM'], ['$KHW', 'HAL'],
  ['$DNL', 'ANC'], ['$DNL', 'PAL'], ['$DNL', 'TAL'], ['$DNL', 'DEN'], ['$DNL', 'FAI'], ['$DNL', 'DOG'], ['$DNL', 'AUR'],
  ['$FLP', 'LAK'], ['$FLP', 'DFL'], ['$FLP', 'KAT'], ['$FLP', 'HEL'], 
  ['$FER', 'WHI'], ['$FER', 'GLA'], ['$FER', 'KAY'], ['$FER', 'VAL'], ['$KFJ', 'SEB'], ['$KFJ', 'KFJ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
