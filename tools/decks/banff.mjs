// Banff destination deck (Grand Tour plan). City deck under Canada. Not balanced yet.
// Day trips leave from Calgary Airport (YYC) or Banff Avenue; the Bow Valley Parkway runs to Lake Louise and the Icefields Parkway north to Jasper.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BanffDeck',
  title: 'Banff',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  town: [
    ['BAV', 'Banff Avenue', 0.5, 2],
    ['CAS', 'Cascade Gardens', 0.5, 2],
    ['WHY', 'Whyte Museum', 0.5, 2],
    ['CAV', 'Cave and Basin', 0.5, 2],
    ['HOT', 'Banff Upper Hot Springs', 0.5, 2, 'pm'],
    ['FAI', 'Fairmont Banff Springs', 0.5, 2],
    ['BOW', 'Bow Falls', 0.5, 2],
    ['HOO', 'Hoodoos trail', 0.5, 2],
    ['SUR', 'Surprise Corner view', 0.5, 2],
    ['TUN', 'Tunnel Mountain', 0.5, 2, 'am'],
    ['FEN', 'Fenland Trail', 0.5, 2],
    ['ELK', 'Elk in town', 0.5, 2],
    ['PUB', 'Mountain pub night', 0.5, 2, 'pm'],
  ],
  gondolaAndLakesNearTown: [
    ['GON', 'Banff Gondola', 0.5, 2],
    ['SUL', 'Sulphur Mountain boardwalk', 0.5, 2],
    ['VER', 'Vermilion Lakes sunrise', 0.5, 2, 'am'],
    ['MIN', 'Lake Minnewanka cruise', 0.5, 2],
    ['TWO', 'Two Jack Lake', 0.5, 2],
    ['JOH', 'Johnston Canyon', 0.5, 2, 'am'],
    ['INK', 'Ink Pots', 1, 2],
    ['NOR', 'Mount Norquay via ferrata', 0.5, 2],
  ],
  lakeLouise: [
    ['LLO', 'Lake Louise', 0.5, 2, 'am'],
    ['CAN', 'Canoe on Lake Louise', 0.5, 2],
    ['TEA', 'Lake Agnes Tea House', 0.5, 2],
    ['PLA', 'Plain of Six Glaciers', 1, 2],
    ['MOR', 'Moraine Lake', 0.5, 2, 'am'],
    ['LAR', 'Larch Valley', 1, 2],
    ['LLG', 'Lake Louise gondola', 0.5, 2],
    ['CHT', 'Fairmont Château Lake Louise', 0.5, 2],
  ],
  bowValleyParkwayAndYoho: [
    ['BVP', 'Bow Valley Parkway wildlife drive', 0.5, 2],
    ['CAT', 'Castle Mountain', 0.5, 2],
    ['EMR', 'Emerald Lake', 0.5, 2],
    ['TAK', 'Takakkaw Falls', 0.5, 2],
    ['SPT', 'Spiral Tunnels', 0.5, 2],
    ['NBR', 'Natural Bridge', 0.5, 2],
    ['OHA', 'Lake O\'Hara', 1, 2],
  ],
  icefieldsParkway: [
    ['ICE', 'Icefields Parkway drive', 1, 2],
    ['PEY', 'Peyto Lake', 0.5, 2],
    ['BOL', 'Bow Lake', 0.5, 2],
    ['COL', 'Columbia Icefield', 0.5, 2],
    ['SKY', 'Glacier Skywalk', 0.5, 2],
    ['ATH', 'Athabasca Falls', 0.5, 2],
    ['SUN', 'Sunwapta Falls', 0.5, 2],
    ['MIS', 'Mistaya Canyon', 0.5, 2],
  ],
  winterAndAdventure: [
    ['SKI', 'Sunshine Village skiing', 1, 2],
    ['DOG', 'Dog sledding', 0.5, 2],
    ['ICW', 'Johnston Canyon ice walk', 0.5, 2],
    ['HEL', 'Helicopter over the Rockies', 0.5, 2],
    ['RAF', 'Kicking Horse rafting', 1, 2],
    ['HOR', 'Horseback ride', 0.5, 2],
  ],
  dayTrips: [
    ['CAM', 'Canmore', 0.5, 2],
    ['GRA', 'Grassi Lakes', 0.5, 2],
    ['KAN', 'Kananaskis Nordic Spa', 1, 2],
    ['JAS', 'Jasper', 1, 2],
    ['RAD', 'Radium Hot Springs', 1, 2],
    ['CAL', 'Calgary', 1, 2],
    ['YYC', 'Calgary Airport', 0.5, 2],
  ],
  transport: [
    ['$ROA', 'Roam Transit', 0.5, 2],
    ['$PCS', 'Parks Canada shuttle', 0.5, 2],
    ['$RMR', 'Rocky Mountaineer', 0.5, 2],
    ['$BRE', 'Brewster coach', 0.5, 2],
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
  ['$ROA', 'BAV'], ['$ROA', 'CAM'], ['$ROA', 'LLO'], ['$ROA', 'GON'], ['$ROA', 'MIN'], ['$ROA', 'JOH'],
  ['$PCS', 'LLO'], ['$PCS', 'MOR'], ['$PCS', 'LLG'], ['$RMR', 'CAL'], ['$RMR', 'BAV'], ['$RMR', 'LLO'],
  ['$RMR', 'SPT'], ['$BRE', 'YYC'], ['$BRE', 'BAV'], ['$BRE', 'LLO'], ['$BRE', 'COL'], ['$BRE', 'JAS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
