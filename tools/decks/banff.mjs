// Banff destination deck (Grand Tour plan). City deck under Canada. Not balanced yet.
// Day trips leave from Calgary Airport (YYC) or Banff Avenue; the Bow Valley Parkway runs to Lake Louise and the Icefields Parkway north to Jasper.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BanffDeck',
  title: 'Banff',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 1.06, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  town: [
    ['BAV', 'Banff Avenue', 0.5, 2],
    ['CAS', 'Cascade Gardens', 0.5, 2],
    ['WHY', 'Whyte Museum', 0.5, 2],
    ['CAV', 'Cave and Basin', 0.5, 2],
    ['HOT', 'Banff Upper Hot Springs', 0.5, 1, 'pm'],
    ['FAI', 'Fairmont Banff Springs', 0.5, 2],
    ['BOW', 'Bow Falls', 0.5, 2],
    ['HOO', 'Hoodoos trail', 0.5, 2],
    ['SUR', 'Surprise Corner view', 0.5, 2],
    ['TUN', 'Tunnel Mountain', 0.5, 1, 'am'],
    ['FEN', 'Fenland Trail', 0.5, 2],
    ['ELK', 'Elk in town', 0.5, 2],
    ['PUB', 'Mountain pub night', 0.5, 1, 'pm'],
    ['BUF', 'Buffalo Nations Luxton Museum', 0.5, 2],
    ['CAT2', 'Cascade Ponds', 0.5, 2],
    ['BRW', 'Banff Ave Brewing', 0.5, 2],
  ],
  gondolaAndLakesNearTown: [
    ['GON', 'Banff Gondola', 0.5, 1],
    ['SUL', 'Sulphur Mountain boardwalk', 0.5, 1],
    ['VER', 'Vermilion Lakes sunrise', 0.5, 1, 'am'],
    ['MIN', 'Lake Minnewanka cruise', 0.5, 1],
    ['TWO', 'Two Jack Lake', 0.5, 1],
    ['JOH', 'Johnston Canyon', 0.5, 1, 'am'],
    ['INK', 'Ink Pots', 1, 1],
    ['NOR', 'Mount Norquay via ferrata', 0.5, 1],
  ],
  lakeLouise: [
    ['LLO', 'Lake Louise', 0.5, 1, 'am'],
    ['CAN', 'Canoe on Lake Louise', 0.5, 1],
    ['TEA', 'Lake Agnes Tea House', 0.5, 1],
    ['PLA', 'Plain of Six Glaciers', 1, 1],
    ['MOR', 'Moraine Lake', 0.5, 1, 'am'],
    ['LAR', 'Larch Valley', 1, 1],
    ['LLG', 'Lake Louise gondola', 0.5, 1],
    ['CHT', 'Fairmont Château Lake Louise', 0.5, 1],
    ['FAI2', 'Fairview lookout', 0.5, 2],
  ],
  bowValleyParkwayAndYoho: [
    ['BVP', 'Bow Valley Parkway wildlife drive', 0.5, 2],
    ['CAT', 'Castle Mountain', 0.5, 2],
    ['EMR', 'Emerald Lake', 0.5, 2],
    ['TAK', 'Takakkaw Falls', 0.5, 2],
    ['SPT', 'Spiral Tunnels', 0.5, 2],
    ['NBR', 'Natural Bridge', 0.5, 2],
    ['OHA', 'Lake O\'Hara', 1, 2],
    ['WAP', 'Wapta Falls', 0.5, 2],
    ['FIE', 'Field village', 0.5, 2],
  ],
  icefieldsParkway: [
    ['ICE', 'Icefields Parkway drive', 1, 1],
    ['PEY', 'Peyto Lake', 0.5, 1],
    ['BOL', 'Bow Lake', 0.5, 2],
    ['COL', 'Columbia Icefield', 0.5, 1],
    ['SKY', 'Glacier Skywalk', 0.5, 1],
    ['ATH', 'Athabasca Falls', 0.5, 2],
    ['SUN', 'Sunwapta Falls', 0.5, 1],
    ['MIS', 'Mistaya Canyon', 0.5, 1],
  ],
  winterAndAdventure: [
    ['SKI', 'Sunshine Village skiing', 1, 1],
    ['DOG', 'Dog sledding', 0.5, 1],
    ['ICW', 'Johnston Canyon ice walk', 0.5, 1],
    ['HEL', 'Helicopter over the Rockies', 0.5, 1],
    ['RAF', 'Kicking Horse rafting', 1, 1],
    ['HOR', 'Horseback ride', 0.5, 1],
  ],
  dayTrips: [
    ['CAM', 'Canmore', 0.5, 2],
    ['GRA', 'Grassi Lakes', 0.5, 1],
    ['KAN', 'Kananaskis Nordic Spa', 1, 1],
    ['JAS', 'Jasper', 1, 1],
    ['RAD', 'Radium Hot Springs', 1, 1],
    ['CAL', 'Calgary', 1, 2],
    ['YYC', 'Calgary Airport', 0.5, 1],
  ],
  transport: [
    ['$R1', 'Roam route 1', 0.5, 1],
    ['$R2', 'Roam route 2', 0.5, 1],
    ['$R6', 'Roam to Lake Minnewanka', 0.5, 1],
    ['$R8', 'Roam to Lake Louise', 0.5, 1],
    ['$R3', 'Roam to Canmore', 0.5, 1],
    ['$PCS', 'Parks Canada shuttle', 0.5, 1],
    ['$YOH', 'Yoho shuttle', 0.5, 2],
    ['$OHA', 'Lake O\'Hara bus', 0.5, 2],
    ['$BRE', 'Brewster to Jasper', 0.5, 2],
    ['$AIR', 'Airport shuttle', 0.5, 1],
    ['$RMR', 'Rocky Mountaineer', 0.5, 1],
    ['$RAD', 'Road to Radium', 0.5, 1],
    ['$KAN', 'Kananaskis road', 0.5, 1],
  ],
};

export const links = [
  // the town
  ['BAV', 'CAS'], ['CAS', 'WHY'], ['CAS', 'CAV'], ['CAV', 'FEN'], ['HOT', 'GON'], ['BOW', 'FAI'], ['BOW', 'SUR'],
  ['HOO', 'TUN'], ['SUR', 'HOO'], ['TUN', 'BAV'], ['ELK', 'FEN'], ['PUB', 'BAV'],
  // near town
  ['GON', 'SUL'], ['VER', 'FEN'], ['MIN', 'TWO'], ['TWO', 'TUN'], ['NOR', 'BAV'], ['VER', 'JOH'], ['JOH', 'INK'],
  // Lake Louise, the parkway and Yoho
  ['JOH', 'BVP'], ['BVP', 'CAT'], ['CAT', 'LLO'], ['LLO', 'CAN'], ['LLO', 'TEA'], ['TEA', 'PLA'], ['LLO', 'CHT'],
  ['MOR', 'LAR'], ['LLO', 'MOR'], ['LLG', 'LLO'], ['LLO', 'SPT'], ['SPT', 'TAK'], ['SPT', 'EMR'], ['EMR', 'NBR'],
  ['OHA', 'SPT'],
  // the Icefields Parkway
  ['LLO', 'ICE'], ['BOL', 'PEY'], ['PEY', 'MIS'], ['MIS', 'COL'], ['COL', 'SKY'], ['SKY', 'SUN'], ['SUN', 'ATH'],
  ['ATH', 'JAS'], ['BOL', 'LLO'],
  // adventures and day trips
  ['SKI', 'BAV'], ['DOG', 'CAM'], ['ICW', 'JOH'], ['HEL', 'CAM'], ['RAF', 'EMR'], ['HOR', 'BOW'], ['YYC', 'CAL'],
  ['CAL', 'CAM'], ['CAM', 'GRA'], ['CAM', 'BAV'], ['KAN', 'CAM'], ['RAD', 'CAT'],
  // transport
  
  // retune: transport lines and new links
  ['$R1', 'BAV'], ['$R1', 'SUL'], ['$R1', 'GON'], ['$R1', 'HOT'], ['$R1', 'BUF'], ['$R2', 'BAV'], ['$R2', 'TUN'],
  ['$R2', 'HOO'], ['$R2', 'FAI'], ['$R2', 'BOW'], ['$R6', 'BAV'], ['$R6', 'CAT2'], ['$R6', 'MIN'], ['$R6', 'TWO'],
  ['$R8', 'BAV'], ['$R8', 'BVP'], ['$R8', 'JOH'], ['$R8', 'CAT'], ['$R8', 'LLO'], ['$R3', 'BAV'], ['$R3', 'CAM'],
  ['$R3', 'GRA'], ['$PCS', 'LLO'], ['$PCS', 'MOR'], ['$PCS', 'LLG'], ['$PCS', 'FAI2'], ['$YOH', 'LLO'], ['$YOH', 'SPT'],
  ['$YOH', 'TAK'], ['$YOH', 'EMR'], ['$YOH', 'NBR'], ['$YOH', 'FIE'], ['$YOH', 'WAP'], ['$OHA', 'FIE'], ['$OHA', 'OHA'],
  ['$BRE', 'LLO'], ['$BRE', 'icefieldsParkway'], ['$BRE', 'JAS'], ['$AIR', 'YYC'], ['$AIR', 'BAV'], ['$AIR', 'CAL'], ['$RMR', 'CAL'],
  ['$RMR', 'BAV'], ['$RMR', 'SPT'], ['$RAD', 'CAS'], ['$RAD', 'RAD'], ['$RAD', 'RAF'], ['$KAN', 'CAM'], ['$KAN', 'KAN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BAV', 'HOT'], ['BAV', 'BOW'], ['BAV', 'TUN'], ['BAV', 'FEN'], ['BAV', 'CAS'], ['BAV', 'WHY'], ['BAV', 'CAV'], ['HOT', 'SUR'],
  ['FAI', 'HOO'], ['BOW', 'TUN'], ['FEN', 'PUB'], ['BAV', 'ELK'], ['LLO', 'MOR'], ['CAS', 'WHY'], ['CAV', 'HOT'], ['FAI', 'SUR'],
  ['BOW', 'HOO'], ['FEN', 'TUN'], ['ELK', 'PUB'], ['LLO', 'SPT'], ['LLG', 'LLO'], ['BAV', 'FAI'], ['CAS', 'CAV'], ['HOT', 'WHY'],
  ['BOW', 'SUR'], ['HOO', 'TUN'], ['ELK', 'FEN'], ['CAT', 'LLO'], ['BAV', 'PUB'], ['GON', 'JOH'], ['ICE', 'LLO'], ['BAV', 'CAM'],
  ['CAS', 'HOT'], ['CAV', 'WHY'], ['FAI', 'TUN'], ['BOW', 'FEN'], ['HOO', 'SUR'], ['BOL', 'LLO'], ['CAS', 'ELK'], ['CAV', 'PUB'],
  ['JOH', 'VER'], ['CAM', 'JAS'], ['HOT', 'TUN'], ['FAI', 'WHY'], ['BOW', 'ELK'], ['HOO', 'PUB'], ['FEN', 'SUR'], ['GON', 'MIN'],
  ['JOH', 'TWO'], ['LLO', 'TEA'], ['ATH', 'COL'], ['BAV', 'NOR'], ['LLO', 'PLA'], ['CAM', 'RAD'], ['CAS', 'FAI'], ['CAV', 'HOO'],
  ['HOT', 'PUB'], ['BOW', 'WHY'], ['SUR', 'TUN'], ['FEN', 'VER'], ['GON', 'SUL'], ['MIN', 'TWO'], ['JOH', 'NOR'], ['CAN', 'LLO'],
  ['LAR', 'MOR'], ['CHT', 'LLG'], ['BVP', 'CAT'], ['EMR', 'SPT'], ['ICE', 'PEY'], ['BOL', 'COL'], ['SKY', 'SUN'], ['ATH', 'MIS'],
  ['CAM', 'YYC'], ['CAL', 'JAS'], ['CAV', 'ELK'], ['GON', 'INK'], ['BAV', 'HOO'], ['CAS', 'SUR'], ['FAI', 'HOT'], ['BOW', 'PUB'],
  ['TUN', 'WHY'], ['SUL', 'VER'], ['MIN', 'NOR'], ['INK', 'TWO'], ['CAN', 'TEA'], ['MOR', 'PLA'], ['LAR', 'LLO'], ['BVP', 'EMR'],
  ['CAT', 'TAK'], ['NBR', 'SPT'], ['ICE', 'SKY'], ['PEY', 'SUN'], ['BOL', 'MIS'], ['ATH', 'JAS'], ['DOG', 'SKI'], ['ICW', 'RAF'],
  ['HEL', 'HOR'], ['CAM', 'GRA'], ['KAN', 'RAD'], ['CAL', 'YYC'], ['CAS', 'FEN'], ['ELK', 'WHY'], ['CAN', 'LLG'], ['CHT', 'LLO'],
  ['BVP', 'OHA'], ['COL', 'ICE'], ['BAV', 'SUR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
