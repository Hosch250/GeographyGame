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
  summary: 'mean + 1 SD of reshuffles before a win is 0.1; a game averages 17 rounds and 7.9 tiles put back (1,000 games, seed 11, 4 players); quicker than the 1.5 target even at its fewest copies',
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

export const icons = {
  SEG: '🏰', ARB: '📦', PAE: '🌉', CON: '🏰', VDB: '🏰', HDN: '🧱', ONN: '🏰', COR: '🏘️',
  CIL: '🐎', BRG: '🌉', BRC: '🏰', MIT: '🛕', COV: '💧', LMT: '🪨',
  VER: '🏰', VND: '🏘️', TAB: '📜', SYC: '🌳', STL: '⛰️', AES: '🏰', MAG: '🏰', THR: '🧱',
  BAN: '🏰', WLW: '🌉', TRF: '🟩', CAM: '🏰', UXE: '🐎', LUG: '🏘️', ABA: '🏰', COG: '🏰', MAI: '🏰', BOW: '🌊',
  MLC: '🧱', TUR: '🗼', VAL: '🕳️', $MIL: '🛣️', $CRT: '🛞', '~FOG': '🌫️', '~GAL': '💨',
};

// For the Guidebook. Work began around AD 122, when Hadrian visited Britain; most forts were added to the line a few
// years later, so in 122 many of these places were building sites or plans.
export const history = {
  SEG: { now: 'Wallsend, England', src: 'Breeze, Handbook to the Roman Wall', text: 'The fort at the eastern end of the Wall, by the Tyne. The stretch from Newcastle to Wallsend was added a few years after the Wall was begun.' },
  ARB: { now: 'South Shields, England', src: 'Breeze, Handbook to the Roman Wall', text: 'A fort at the mouth of the Tyne, later rebuilt as a supply base full of granaries.', debated: 'Its Hadrianic fort is uncertain; the granaries came in the 200s.' },
  PAE: { now: 'Newcastle upon Tyne, England', src: 'RIB 1319–1320', text: 'A bridge over the Tyne named for Hadrian\'s family, Aelius. A fort came later.' },
  CON: { now: 'Benwell, Newcastle, England', src: 'RIB 1327–1330', text: 'A fort on a hill west of the bridge, with a small temple to a local god, Antenociticus.' },
  VDB: { now: 'Rudchester, England', src: 'Breeze, Handbook to the Roman Wall', text: 'A fort on the Wall west of Newcastle.' },
  HDN: { now: 'Heddon-on-the-Wall, England', src: 'Breeze, Handbook to the Roman Wall', text: 'Here the Wall\'s broad stone foundation still stands several courses high.' },
  ONN: { now: 'Halton Chesters, England', src: 'Breeze, Handbook to the Roman Wall', text: 'A cavalry fort where the road north, Dere Street, crossed the Wall.' },
  COR: { now: 'Corbridge, England', src: 'Bishop & Dore, Corbridge', text: 'A base on the Stanegate road behind the Wall, growing into a town of workshops and granaries.' },
  CIL: { now: 'Chesters, England', src: 'RIB 1460–1465', text: 'A cavalry fort by the North Tyne, with a fine bath house.' },
  BRG: { now: 'Chesters, England', src: 'Breeze, Handbook to the Roman Wall', text: 'The Wall crossed the North Tyne on a bridge; its stone abutment survives.' },
  BRC: { now: 'Carrawburgh, England', src: 'Breeze, Handbook to the Roman Wall', text: 'A fort added a little later, in the 130s.' },
  MIT: { now: 'Carrawburgh, England', src: 'Richmond & Gillam, Archaeologia Aeliana 1951', text: 'A small temple of the soldiers\' god Mithras, built about a century after the Wall.' },
  COV: { now: 'Carrawburgh, England', src: 'RIB 1522–1535', text: 'A spring sacred to the goddess Coventina. Thousands of coins were thrown in.' },
  LMT: { now: 'Near Carrawburgh, England', src: 'Breeze, Handbook to the Roman Wall', text: 'The builders gave up cutting the ditch through the hard rock here; the boulders still lie where they left them.' },
  VER: { now: 'Housesteads, England', src: 'Breeze, Handbook to the Roman Wall', text: 'A fort on the crags, the best preserved, with a hospital and flushing latrines.' },
  VND: { now: 'Chesterholm, England', src: 'Birley, Vindolanda', text: 'A fort on the Stanegate road, older than the Wall, rebuilt many times.' },
  TAB: { now: 'Chesterholm, England', src: 'Tab. Vindol. II 291, 343', text: 'Wooden letters from the fort: a birthday invitation from Claudia Severa, a request for warm socks and a moan about the roads.', debated: 'Most of the tablets date from just before the Wall, about 90–120.' },
  SYC: { now: 'Northumberland, England', src: 'Breeze, Handbook to the Roman Wall', text: 'A dip in the crags. The famous tree there, felled in 2023, grew 1,700 years later.' },
  STL: { now: 'Northumberland, England', src: 'Breeze, Handbook to the Roman Wall', text: 'The Wall rides the dolerite cliffs of the Whin Sill.' },
  AES: { now: 'Great Chesters, England', src: 'Breeze, Handbook to the Roman Wall', text: 'A fort fed by a winding aqueduct six miles long.' },
  MAG: { now: 'Carvoran, England', src: 'RIB 1778–1830', text: 'A fort on the Stanegate just behind the Wall, garrisoned by Syrian archers.' },
  THR: { now: 'Thirlwall, England', src: 'Breeze, Handbook to the Roman Wall', text: 'The gap the Wall crosses where the Tipalt burn breaks the crags.' },
  BAN: { now: 'Birdoswald, England', src: 'Wilmott, Birdoswald', text: 'A fort on a spur over the Irthing.' },
  WLW: { now: 'Gilsland, England', src: 'Breeze, Handbook to the Roman Wall', text: 'The Wall crossed the Irthing on a bridge, later rebuilt to carry a road.' },
  TRF: { now: 'Cumbria, England', src: 'Breeze & Dobson, Hadrian\'s Wall', text: 'West of the Irthing the Wall was first built of turf and timber, rebuilt in stone later.' },
  CAM: { now: 'Castlesteads, England', src: 'Breeze, Handbook to the Roman Wall', text: 'A fort set just behind the Wall.', debated: 'The name Camboglanna was long given to Birdoswald; most now put it here.', where: true },
  UXE: { now: 'Stanwix, Carlisle, England', src: 'Breeze, Handbook to the Roman Wall', text: 'The largest fort on the Wall, for a cavalry unit of 1,000.' },
  LUG: { now: 'Carlisle, England', src: 'Tab. Luguval.; Breeze, Handbook to the Roman Wall', text: 'A fort and town older than the Wall, at the western end of the Stanegate.' },
  ABA: { now: 'Burgh by Sands, England', src: 'RIB 2041–2042', text: 'A fort on the marshes of the Solway.' },
  COG: { now: 'Drumburgh, England', src: 'Breeze, Handbook to the Roman Wall', text: 'A small fort on the Solway shore.', debated: 'The name is uncertain; Congavata is also proposed.', where: true },
  MAI: { now: 'Bowness-on-Solway, England', src: 'Breeze, Handbook to the Roman Wall', text: 'The fort at the western end of the Wall.' },
  BOW: { now: 'Bowness-on-Solway, England', src: 'Breeze, Handbook to the Roman Wall', text: 'The Wall ended at the Solway, but towers and fortlets went on down the Cumbrian coast.' },
  MLC: { src: 'Breeze & Dobson, Hadrian\'s Wall', text: 'A small fort with a gate through the Wall every Roman mile.' },
  TUR: { src: 'Breeze & Dobson, Hadrian\'s Wall', text: 'Two towers between each pair of milecastles kept watch.' },
  VAL: { src: 'Breeze & Dobson, Hadrian\'s Wall', text: 'A great ditch with mounds behind the Wall marked the military zone.' },
  $MIL: { src: 'Breeze, Handbook to the Roman Wall', text: 'A road behind the Wall linked the forts, built later in the century. In 122 traffic used the Stanegate.' },
  $CRT: { src: 'Tab. Vindol. II 343', text: 'Carts carried grain and stone. One Vindolanda letter complains the roads were too bad to move goods.' },
  '~FOG': { src: 'Breeze, Handbook to the Roman Wall', text: 'A cold sea fog rolling up the Tyne. It locks day 1 until the next turn of whoever drew it.' },
  '~GAL': { src: 'Breeze, Handbook to the Roman Wall', text: 'Wind tearing across the crags of the Whin Sill. It locks day 3 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$CRT': 2, '$MIL': 2, 'MLC': 2, 'TUR': 2, 'VAL': 2, 'AES': 2, 'MAG': 2, 'STL': 2, 'SYC': 2, 'TAB': 2,
  'THR': 2, 'VER': 2, 'VND': 2, 'BRC': 2, 'BRG': 2, 'CIL': 2, 'COV': 2, 'LMT': 2, 'MIT': 1, 'ABA': 1,
  'BAN': 1, 'BOW': 2, 'CAM': 1, 'COG': 1, 'LUG': 1, 'MAI': 2, 'TRF': 1, 'UXE': 1, 'WLW': 1, 'ARB': 1,
  'CON': 1, 'COR': 1, 'HDN': 1, 'ONN': 1, 'PAE': 1, 'SEG': 1, 'VDB': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
