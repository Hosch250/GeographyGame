// Hadrian's Wall (AD 122) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// trail under Britannia.
// Along the wall from Segedunum on the Tyne to Maia on the Solway, the year Hadrian ordered it built: the forts,
// milecastles and turrets, east to west. Places lead with the Roman name; the wall took about six years to finish,
// so this is the wall as planned and soon built.
// Sources: the Historia Augusta, Hadrian 11.2; the Rudge Cup and Staffordshire Moorlands pan; the Vindolanda tablets.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'HadriansWallDeck',
  title: 'Hadrian\'s Wall',
  kind: 'trail',
  countries: ['GBR'],
  tileSet: 'HadriansWall',
  era: 'then',
  year: 122,
  summary: 'not balanced yet',
};

export const days = ['S W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['The Tyne', [
    ['SEG', 'Segedunum', 'start', 2],
    ['ARB', 'Arbeia supply base', 'start', 2],
    ['PAE', 'Pons Aelius', 'walk', 2],
    ['CON', 'Condercum', 'camp', 2],
    ['VDB', 'Vindobala', 'walk', 2],
    ['HDN', 'Haddon\'s Hill milecastle', 'walk', 2],
    ['ONN', 'Onnum', 'camp', 2],
    ['COR', 'Coria supply town', 'walk', 2],
  ]],
  ['The North Tyne', [
    ['CIL', 'Cilurnum', 'camp', 2],
    ['BRG', 'The bridge abutment', 'walk', 2],
    ['BRC', 'Brocolitia', 'walk', 2],
    ['MIT', 'The temple of Mithras', 'walk', 2],
    ['COV', 'Coventina\'s Well', 'walk', 2],
    ['LMT', 'Limestone Corner', 'walk', 2],
  ]],
  ['The crags', [
    ['VER', 'Vercovicium', 'camp', 2],
    ['VND', 'Vindolanda', 'camp', 2],
    ['TAB', 'The writing tablets', 'walk', 2],
    ['SYC', 'Sycamore Gap', 'walk', 2],
    ['STL', 'Steel Rigg', 'walk', 2],
    ['AES', 'Aesica', 'camp', 2],
    ['MAG', 'Magnis', 'walk', 2],
    ['THR', 'Thirlwall gap', 'walk', 2],
  ]],
  ['The Irthing and the Solway', [
    ['BAN', 'Banna', 'camp', 2],
    ['WLW', 'Willowford bridge', 'walk', 2],
    ['TRF', 'The turf wall', 'walk', 2],
    ['CAM', 'Camboglanna', 'walk', 2],
    ['UXE', 'Uxelodunum', 'camp', 2],
    ['LUG', 'Luguvalium', 'walk', 2],
    ['ABA', 'Aballava', 'walk', 2],
    ['COG', 'Coggabata', 'walk', 2],
    ['MAI', 'Maia', 'finish', 2],
    ['BOW', 'Bowness on the Solway', 'finish', 2],
  ]],
];

export const anyStage = [
  ['MLC', 'A milecastle', 'camp', 2],
  ['TUR', 'A turret', 'walk', 2],
  ['VAL', 'The Vallum', 'walk', 2],
];

export const transport = [
  ['$MIL', 'The Military Way', 2],
  ['$CRT', 'Supply carts', 2],
];

export const weather = [
  ['~FOG', 'Sea fret over the Tyne', 1],
  ['~GAL', 'A gale on the crags', 3],
];

export const links = [];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
