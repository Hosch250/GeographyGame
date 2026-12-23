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
  summary: 'mean + 1 SD of reshuffles before a win is 0.0; a game averages 19 rounds and 3.9 tiles put back (1,000 games, seed 11, 4 players); quicker than the 1.5 target even at its fewest copies',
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

export const icons = {
  DYE: '🏘️', SKG: '⚓', OUT: '📦', FIN: '⛺', CNY: '🏘️', PLS: '⛺', SHP: '⛺',
  SCL: '⚖️', GST: '🧗', SUM: '🏔️', NWM: '🇨🇦', SLD: '🛷', CRT: '🌊',
  HPY: '⛺', DPL: '🌊', LND: '🏘️', WHP: '🪚', BEN: '⛵', FLT: '🧊', TAG: '🇨🇦',
  MLS: '🏞️', WHR: '🌊', LBG: '🌊', FFR: '🌊', SLK: '🏰', STW: '🌊', DWS: '🏘️', BNZ: '🪙',
  TNT: '⛺', CCH: '📦', STM: '👥', $PKR: '🎒', $TRM: '🚡', '~AVA': '🏔️', '~ICE': '🧊',
};

// For the Guidebook. After gold was found on Bonanza Creek in 1896, tens of thousands set out for the Klondike. Most
// went over the Chilkoot Pass in the winter and spring of 1897–98.
export const history = {
  DYE: { now: 'Dyea, Alaska, USA', src: 'Berton, Klondike', text: 'A boom town at the head of the Taiya inlet, where stampeders landed. It was a ghost town by 1903.' },
  SKG: { now: 'Skagway, Alaska, USA', src: 'Berton, Klondike', text: 'The rival port for the White Pass, run by the con man Soapy Smith until he was shot in July 1898.' },
  OUT: { now: 'Dyea, Alaska, USA', src: 'Berton, Klondike', text: 'The Mounted Police let no one into Canada without a year\'s supplies, about a ton.' },
  FIN: { now: 'Alaska, USA', src: 'Berton, Klondike', text: 'A camp on the trail.' },
  CNY: { now: 'Alaska, USA', src: 'Berton, Klondike', text: 'A tent town where the trail entered the canyon.' },
  PLS: { now: 'Alaska, USA', src: 'Berton, Klondike', text: 'A camp on the way up.' },
  SHP: { now: 'Alaska, USA', src: 'Berton, Klondike', text: 'The last camp below the pass, with hotels and saloons in tents.' },
  SCL: { now: 'Alaska, USA', src: 'Berton, Klondike', text: 'Packers reweighed loads here and charged more for the last climb.' },
  GST: { now: 'Alaska, USA–British Columbia', src: 'Berton, Klondike', text: 'About 1,500 steps cut in the ice. Climbers trudged up in a single line, many times over, to carry their ton.' },
  SUM: { now: 'Alaska, USA–British Columbia', src: 'Berton, Klondike', text: 'The top of the pass.' },
  NWM: { now: 'British Columbia, Canada', src: 'Berton, Klondike', text: 'The North-West Mounted Police held the summit, checked supplies and collected duty.', debated: 'The border here was disputed until 1903.' },
  SLD: { now: 'British Columbia, Canada', src: 'Berton, Klondike', text: 'Men slid down the far side on their backsides.' },
  CRT: { now: 'British Columbia, Canada', src: 'Berton, Klondike', text: 'A lake below the summit.' },
  HPY: { now: 'British Columbia, Canada', src: 'Berton, Klondike', text: 'A camp in the valley.' },
  DPL: { now: 'British Columbia, Canada', src: 'Berton, Klondike', text: 'A lake on the way down.' },
  LND: { now: 'British Columbia, Canada', src: 'Berton, Klondike', text: 'A tent city at the head of the lakes, where boats were built.' },
  WHP: { now: 'British Columbia, Canada', src: 'Berton, Klondike', text: 'Two men sawed planks by hand, one above, one below; partnerships broke up over it.' },
  BEN: { now: 'Bennett, British Columbia, Canada', src: 'Berton, Klondike', text: 'About 30,000 people camped here building boats over the winter.' },
  FLT: { now: 'Bennett, British Columbia, Canada', src: 'Berton, Klondike', text: 'On 29 May 1898 the ice went out, and some 7,000 homemade boats set off.' },
  TAG: { now: 'Tagish, Yukon, Canada', src: 'Berton, Klondike', text: 'The Mounted Police numbered and registered every boat.' },
  MLS: { now: 'Whitehorse, Yukon, Canada', src: 'Berton, Klondike', text: 'A narrow canyon of rushing water.' },
  WHR: { now: 'Whitehorse, Yukon, Canada', src: 'Berton, Klondike', text: 'After many drownings, Sam Steele of the Mounted Police required licensed pilots.' },
  LBG: { now: 'Yukon, Canada', src: 'Berton, Klondike', text: 'A long lake, later made famous by Robert Service\'s poem.' },
  FFR: { now: 'Yukon, Canada', src: 'Berton, Klondike', text: 'Rocks split the river into five channels.' },
  SLK: { now: 'Yukon, Canada', src: 'Berton, Klondike', text: 'An old trading post.' },
  STW: { now: 'Yukon, Canada', src: 'Berton, Klondike', text: 'A river joining the Yukon.' },
  DWS: { now: 'Dawson City, Yukon, Canada', src: 'Berton, Klondike', text: 'A boom town of up to 30,000. Most newcomers found the good claims already taken.' },
  BNZ: { now: 'Yukon, Canada', src: 'Berton, Klondike', text: 'Where Skookum Jim, Dawson Charlie and George Carmack found gold in August 1896.' },
  TNT: { src: 'Berton, Klondike', text: 'Tents in the snow.' },
  CCH: { src: 'Berton, Klondike', text: 'Stampeders moved their goods in stages, a few miles at a time, back and forth.' },
  STM: { src: 'Berton, Klondike', text: 'Clerks, doctors and teachers, few of whom had ever mined.' },
  $PKR: { src: 'Berton, Klondike', text: 'Tlingit and other Indigenous packers carried loads over the pass for a fee by the pound.' },
  $TRM: { src: 'Berton, Klondike', text: 'Aerial tramways hauled goods up the pass for those who could pay.' },
  '~AVA': { src: 'Berton, Klondike', text: 'On 3 April 1898 an avalanche near the Scales buried about 65 people. It locks day 2 until the next turn of whoever drew it.' },
  '~ICE': { src: 'Berton, Klondike', text: 'Ice on the lakes until late May. It locks day 4 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$PKR': 3, '$TRM': 3, 'CCH': 4, 'STM': 4, 'TNT': 4, 'BEN': 3, 'DPL': 3, 'FLT': 3, 'HPY': 3, 'LND': 3,
  'TAG': 3, 'WHP': 3, 'CRT': 3, 'GST': 3, 'NWM': 2, 'SCL': 2, 'SLD': 2, 'SUM': 1, 'BNZ': 2, 'DWS': 2,
  'FFR': 1, 'LBG': 1, 'MLS': 1, 'SLK': 1, 'STW': 1, 'WHR': 1, 'CNY': 1, 'DYE': 1, 'FIN': 1, 'OUT': 1,
  'PLS': 1, 'SHP': 1, 'SKG': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
