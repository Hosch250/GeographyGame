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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
