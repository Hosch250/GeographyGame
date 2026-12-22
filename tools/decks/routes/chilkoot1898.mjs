// The Chilkoot Trail (1898) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// trail under the United States of 1861 (Alaska was bought in 1867).
// The Klondike gold rush route from Dyea over the Chilkoot Pass to Lake Bennett, then down the Yukon by homemade boat
// to Dawson City. The Mounted Police made every stampeder carry a year's supplies, about a ton, so most climbed the
// pass dozens of times.
// Sources: Pierre Berton, Klondike; Parks Canada and the National Park Service trail histories.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'ChilkootTrail1898Deck',
  title: 'The Chilkoot Trail',
  kind: 'trail',
  countries: ['USA', 'CAN'],
  tileSet: 'ChilkootTrail1898',
  era: 'then',
  year: 1898,
  summary: 'not balanced yet',
};

export const days = ['S W W C', 'W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Dyea and the Taiya', [
    ['DYE', 'Dyea', 'start', 2],
    ['SKG', 'Landing at Skagway', 'start', 2],
    ['OUT', 'A ton of goods', 'start', 2],
    ['FIN', 'Finnegan\'s Point', 'walk', 2],
    ['CNY', 'Canyon City', 'camp', 2],
    ['PLS', 'Pleasant Camp', 'walk', 2],
    ['SHP', 'Sheep Camp', 'camp', 2],
  ]],
  ['The pass', [
    ['SCL', 'The Scales', 'walk', 2],
    ['GST', 'The Golden Stairs', 'walk', 2],
    ['SUM', 'Chilkoot summit', 'walk', 2],
    ['NWM', 'The Mounted Police post', 'camp', 2],
    ['SLD', 'Sliding down the far side', 'walk', 2],
    ['CRT', 'Crater Lake', 'camp', 2],
  ]],
  ['The lakes', [
    ['HPY', 'Happy Camp', 'camp', 2],
    ['DPL', 'Deep Lake', 'walk', 2],
    ['LND', 'Lindeman City', 'camp', 2],
    ['WHP', 'Whipsawing lumber', 'walk', 2],
    ['BEN', 'Lake Bennett', 'camp', 2],
    ['FLT', 'The spring breakup', 'walk', 2],
    ['TAG', 'Tagish Post', 'walk', 2],
  ]],
  ['Down the Yukon', [
    ['MLS', 'Miles Canyon', 'walk', 2],
    ['WHR', 'Whitehorse Rapids', 'walk', 2],
    ['LBG', 'Lake Laberge', 'camp', 2],
    ['FFR', 'Five Finger Rapids', 'walk', 2],
    ['SLK', 'Fort Selkirk', 'camp', 2],
    ['STW', 'The Stewart River', 'walk', 2],
    ['DWS', 'Dawson City', 'finish', 2],
    ['BNZ', 'Bonanza Creek', 'finish', 2],
  ]],
];

export const anyStage = [
  ['TNT', 'Tent camp', 'camp', 2],
  ['CCH', 'Moving the cache', 'walk', 2],
  ['STM', 'Fellow stampeders', 'walk', 2],
];

export const transport = [
  ['$PKR', 'Tlingit packers', 2],
  ['$TRM', 'The aerial tramway', 2],
];

export const weather = [
  ['~AVA', 'Avalanche at the Scales', 2],
  ['~ICE', 'Ice on the lakes', 4],
];

export const links = [];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = { TNT: 3, CCH: 3, STM: 3 };

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
