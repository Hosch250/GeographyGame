// The Oregon Trail (1846) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// trail under the United States of 1861.
// Independence, Missouri, to Oregon City by wagon, the year the Oregon Treaty settled the border: about 2,000 miles
// and five months. The emigrants camped every night, so a trail; its stages run in order.
// Sources: emigrant diaries; Joel Palmer, Journal of Travels (1847); the National Park Service trail guide.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'OregonTrail1846Deck',
  title: 'The Oregon Trail',
  kind: 'trail',
  countries: ['USA'],
  tileSet: 'OregonTrail1846',
  era: 'then',
  year: 1846,
  summary: 'mean + 1 SD of reshuffles before a win is 0.2 (mean 0.03); a game averages 21 rounds and 3.5 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
};

export const days = ['S W W C', 'W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['The prairie', [
    ['IND', 'Independence', 'start', 2],
    ['WST', 'Westport', 'start', 2],
    ['OUT', 'Outfitting the wagon', 'start', 2],
    ['ELM', 'Elm Grove', 'camp', 2],
    ['KAN', 'The Kansas River ferry', 'walk', 2],
    ['ALC', 'Alcove Spring', 'camp', 2],
    ['BLU', 'The Big Blue', 'walk', 2],
    ['PLT', 'The Platte', 'walk', 2],
  ]],
  ['Along the Platte', [
    ['KRN', 'Fort Kearny', 'camp', 2],
    ['BUF', 'Buffalo country', 'walk', 2],
    ['ASH', 'Ash Hollow', 'camp', 2],
    ['CTH', 'Courthouse Rock', 'walk', 2],
    ['CHM', 'Chimney Rock', 'walk', 2],
    ['SCB', 'Scotts Bluff', 'camp', 2],
    ['LAR', 'Fort Laramie', 'walk', 2],
    ['REG', 'Register Cliff', 'walk', 2],
  ]],
  ['Over the Rockies', [
    ['IRK', 'Independence Rock', 'camp', 2],
    ['DVG', 'Devil\'s Gate', 'walk', 2],
    ['SWT', 'The Sweetwater', 'walk', 2],
    ['SPS', 'South Pass', 'walk', 2],
    ['BRD', 'Fort Bridger', 'camp', 2],
    ['SOD', 'Soda Springs', 'walk', 2],
    ['HAL', 'Fort Hall', 'camp', 2],
  ]],
  ['The Snake and Oregon', [
    ['TIC', 'Three Island Crossing', 'walk', 2],
    ['BOI', 'Fort Boise', 'camp', 2],
    ['BLM', 'The Blue Mountains', 'walk', 2],
    ['WHT', 'The Whitman Mission', 'camp', 2],
    ['DLS', 'The Dalles', 'walk', 2],
    ['BRL', 'The Barlow Road', 'walk', 2],
    ['LAU', 'Laurel Hill chute', 'walk', 2],
    ['ORC', 'Oregon City', 'finish', 2],
    ['WIL', 'The Willamette valley', 'finish', 2],
  ]],
];

export const anyStage = [
  ['CIR', 'The wagon circle', 'camp', 2],
  ['GRV', 'A trailside grave', 'walk', 2],
  ['FDG', 'Fording a river', 'walk', 2],
];

export const transport = [
  ['$OXN', 'Ox team', 2],
  ['$GDE', 'Hired guide', 2],
];

export const weather = [
  ['~THU', 'Prairie thunderstorm', 2],
  ['~SNO', 'Early snow on the Cascades', 6],
];

export const links = [];

export const icons = {
  IND: '🏘️', WST: '🏘️', OUT: '🛒', ELM: '🌳', KAN: '⛴️', ALC: '💧', BLU: '🌊', PLT: '🌊',
  KRN: '🏰', BUF: '🦬', ASH: '🌳', CTH: '🪨', CHM: '🪨', SCB: '🪨', LAR: '🏰', REG: '✍️',
  IRK: '🪨', DVG: '⛰️', SWT: '🌊', SPS: '⛰️', BRD: '🏰', SOD: '💧', HAL: '🏰',
  TIC: '🌊', BOI: '🏰', BLM: '🌲', WHT: '⛪', DLS: '🌊', BRL: '🛣️', LAU: '⛰️', ORC: '🏘️', WIL: '🌾',
  CIR: '⭕', GRV: '🪦', FDG: '🌊', $OXN: '🐂', $GDE: '🧭', '~THU': '⛈️', '~SNO': '❄️',
};

// For the Guidebook. In 1846 some 1,500 settlers went to Oregon; that summer Britain and the United States agreed the
// border, and Francis Parkman rode the trail and wrote it up.
export const history = {
  IND: { now: 'Independence, Missouri, USA', src: 'Unruh, The Plains Across', text: 'The town where most emigrants bought supplies and set out each spring.' },
  WST: { now: 'Kansas City, Missouri, USA', src: 'Parkman, The Oregon Trail', text: 'A rival jumping-off town on the Missouri border.' },
  OUT: { now: 'Independence, Missouri, USA', src: 'Unruh, The Plains Across', text: 'Guidebooks advised about 200 pounds of flour per adult, plus bacon, coffee and sugar.' },
  ELM: { now: 'Kansas, USA', src: 'Unruh, The Plains Across', text: 'The first camp, where companies formed and elected captains.' },
  KAN: { now: 'Topeka, Kansas, USA', src: 'Unruh, The Plains Across', text: 'Ferries carried wagons across the Kansas River for a fee.' },
  ALC: { now: 'Near Blue Rapids, Kansas, USA', src: 'Bryant, What I Saw in California', text: 'A spring by a waterfall. In May 1846 the Donner party camped here and buried Sarah Keyes.' },
  BLU: { now: 'Kansas, USA', src: 'Unruh, The Plains Across', text: 'A river often too high to ford.' },
  PLT: { now: 'Nebraska, USA', src: 'Parkman, The Oregon Trail', text: 'A mile wide and an inch deep, people said; the trail followed it for weeks.' },
  KRN: { now: 'Kearney, Nebraska, USA', src: 'Unruh, The Plains Across', text: 'An army fort for emigrants, built here in 1848.' },
  BUF: { now: 'Nebraska, USA', src: 'Parkman, The Oregon Trail', text: 'Great buffalo herds still covered the plains.' },
  ASH: { now: 'Lewellen, Nebraska, USA', src: 'Unruh, The Plains Across', text: 'Wagons were let down a steep hill into a shady valley with good water.' },
  CTH: { now: 'Bridgeport, Nebraska, USA', src: 'Unruh, The Plains Across', text: 'A rock shaped like a courthouse.' },
  CHM: { now: 'Bayard, Nebraska, USA', src: 'Unruh, The Plains Across', text: 'The trail\'s most famous landmark.' },
  SCB: { now: 'Gering, Nebraska, USA', src: 'Unruh, The Plains Across', text: 'Great bluffs, named for a fur trader left to die there.' },
  LAR: { now: 'Fort Laramie, Wyoming, USA', src: 'Parkman, The Oregon Trail', text: 'An adobe fur-trading post, where Parkman stayed among Lakota people.' },
  REG: { now: 'Guernsey, Wyoming, USA', src: 'Unruh, The Plains Across', text: 'Emigrants carved their names in the soft cliff.' },
  IRK: { now: 'Wyoming, USA', src: 'Unruh, The Plains Across', text: 'The aim was to reach it by the Fourth of July; thousands painted or carved their names on it.' },
  DVG: { now: 'Wyoming, USA', src: 'Unruh, The Plains Across', text: 'A narrow gorge the Sweetwater cuts through the rock.' },
  SWT: { now: 'Wyoming, USA', src: 'Unruh, The Plains Across', text: 'The river led up to the pass.' },
  SPS: { now: 'Wyoming, USA', src: 'Unruh, The Plains Across', text: 'A wide, gentle saddle over the Continental Divide, so easy many did not notice it.' },
  BRD: { now: 'Fort Bridger, Wyoming, USA', src: 'Unruh, The Plains Across', text: 'Jim Bridger\'s trading post, opened in 1843.' },
  SOD: { now: 'Soda Springs, Idaho, USA', src: 'Unruh, The Plains Across', text: 'Bubbling springs whose water emigrants mixed with sugar.' },
  HAL: { now: 'Near Pocatello, Idaho, USA', src: 'Unruh, The Plains Across', text: 'A Hudson\'s Bay Company post where the California road split off.' },
  TIC: { now: 'Glenns Ferry, Idaho, USA', src: 'Unruh, The Plains Across', text: 'A dangerous crossing of the Snake River by islands.' },
  BOI: { now: 'Near Parma, Idaho, USA', src: 'Unruh, The Plains Across', text: 'A Hudson\'s Bay Company post.' },
  BLM: { now: 'Oregon, USA', src: 'Unruh, The Plains Across', text: 'Forested mountains where wagons cut their way through.' },
  WHT: { now: 'Walla Walla, Washington, USA', src: 'Unruh, The Plains Across', text: 'A Presbyterian mission. In 1847 a measles epidemic led Cayuse men to kill the Whitmans and others.' },
  DLS: { now: 'The Dalles, Oregon, USA', src: 'Unruh, The Plains Across', text: 'Until 1846 the trail ended here; wagons went down the Columbia on rafts.' },
  BRL: { now: 'Oregon, USA', src: 'Unruh, The Plains Across', text: 'Sam Barlow\'s toll road around Mount Hood opened in 1846, its first season.' },
  LAU: { now: 'Oregon, USA', src: 'Unruh, The Plains Across', text: 'Wagons were let down a steep slope with ropes wrapped round trees.' },
  ORC: { now: 'Oregon City, Oregon, USA', src: 'Unruh, The Plains Across', text: 'The end of the trail and the territory\'s main town.' },
  WIL: { now: 'Oregon, USA', src: 'Unruh, The Plains Across', text: 'The fertile valley the emigrants had come for.' },
  CIR: { src: 'Unruh, The Plains Across', text: 'Wagons formed a corral at night for the animals.' },
  GRV: { src: 'Unruh, The Plains Across', text: 'Disease and accidents killed far more emigrants than attacks did.' },
  FDG: { src: 'Unruh, The Plains Across', text: 'Rivers were the trail\'s greatest danger.' },
  $OXN: { src: 'Unruh, The Plains Across', text: 'Oxen were slower than mules, but cheaper and hardier.' },
  $GDE: { src: 'Parkman, The Oregon Trail', text: 'Mountain men hired out as guides.' },
  '~THU': { src: 'Parkman, The Oregon Trail', text: 'Violent thunderstorms on the plains. It locks day 2 until the next turn of whoever drew it.' },
  '~SNO': { src: 'Unruh, The Plains Across', text: 'That winter the Donner party was trapped by snow in the Sierra Nevada. It locks day 6 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$GDE': 2, '$OXN': 2, 'CIR': 2, 'FDG': 2, 'GRV': 2, 'BRD': 2, 'DVG': 2, 'HAL': 2, 'IRK': 2, 'SOD': 2,
  'SPS': 2, 'SWT': 2, 'ASH': 2, 'BUF': 2, 'CHM': 2, 'CTH': 2, 'KRN': 2, 'LAR': 2, 'REG': 2, 'SCB': 2,
  'ALC': 2, 'BLM': 2, 'BLU': 2, 'BOI': 2, 'BRL': 2, 'DLS': 2, 'ELM': 2, 'IND': 2, 'KAN': 2, 'LAU': 2,
  'ORC': 2, 'OUT': 1, 'PLT': 1, 'TIC': 1, 'WHT': 1, 'WIL': 2, 'WST': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
