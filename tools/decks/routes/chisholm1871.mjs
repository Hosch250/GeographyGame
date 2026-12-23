// The Chisholm Trail (1871) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// trail under the United States of 1861.
// A herd of Texas longhorns driven from San Antonio to the railhead at Abilene, Kansas, in Abilene's busiest year: about
// 800 miles and two to three months. The outfit camped every night, so a trail; its stages run in order, and the Red
// River crossing into Indian Territory falls between the second and third.
// Sources: Wayne Gard, The Chisholm Trail (1954); Joseph G. McCoy, Historic Sketches of the Cattle Trade (1874);
// J. Marvin Hunter (ed.), The Trail Drivers of Texas (1920); the Handbook of Texas.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'ChisholmTrail1871Deck',
  title: 'The Chisholm Trail',
  kind: 'trail',
  countries: ['USA'],
  tileSet: 'ChisholmTrail1871',
  era: 'then',
  year: 1871,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.69); a game averages 37 rounds and 39.0 tiles put back (1,000 games, seed 11, 4 players)',
};

export const days = ['S W W C', 'W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['South Texas', [
    ['SAT', 'San Antonio', 'start', 2],
    ['RND', 'The spring roundup', 'start', 2],
    ['BRA', 'Road branding', 'start', 2],
    ['LCK', 'Lockhart', 'camp', 2],
    ['SMR', 'The San Marcos River', 'walk', 2],
    ['AUS', 'Fording the Colorado at Austin', 'walk', 2],
    ['RRK', 'Round Rock', 'camp', 2],
    ['GTN', 'Georgetown', 'walk', 2],
  ]],
  ['Up through Texas', [
    ['SAL', 'Salado Creek', 'camp', 2],
    ['BEL', 'Belton', 'walk', 2],
    ['WAC', 'The Waco suspension bridge', 'walk', 2],
    ['XTB', 'The Cross Timbers', 'walk', 2],
    ['FTW', 'Fort Worth', 'camp', 2],
    ['RRS', 'Red River Station', 'camp', 2],
    ['RRX', 'Swimming the Red River', 'walk', 2],
  ]],
  ['Indian Territory', [
    ['WSH', 'The Washita crossing', 'walk', 2],
    ['RSP', 'Rush Springs', 'camp', 2],
    ['CAN', 'The Canadian River', 'walk', 2],
    ['JCR', 'Jesse Chisholm\'s wagon road', 'walk', 2],
    ['KFC', 'Kingfisher Creek', 'camp', 2],
    ['CIM', 'The Cimarron crossing', 'walk', 2],
    ['PND', 'Pond Creek', 'camp', 2],
  ]],
  ['Kansas', [
    ['CDW', 'Caldwell', 'camp', 2],
    ['WCH', 'Wichita', 'camp', 2],
    ['ARK', 'The Arkansas River', 'walk', 2],
    ['NEW', 'Newton', 'walk', 2],
    ['SMK', 'The Smoky Hill River', 'walk', 2],
    ['DRC', 'Drovers Cottage', 'camp', 2],
    ['ABL', 'Abilene', 'finish', 2],
    ['STK', 'McCoy\'s stockyards', 'finish', 2],
  ]],
];

export const anyStage = [
  ['NGD', 'Night guard', 'camp', 2],
  ['DRG', 'Riding drag', 'walk', 2],
  ['BED', 'Bedding down the herd', 'camp', 2],
];

export const transport = [
  ['$RMD', 'The remuda', 2],
  ['$CHK', 'The chuck wagon', 2],
];

export const weather = [
  ['~STM', 'Stampede in a thunderstorm', 2],
  ['~FLD', 'The Red River in flood', 4],
];

export const links = [];

export const icons = {
  SAT: '⛪', RND: '🐂', BRA: '🔥', LCK: '🏘️', SMR: '🌊', AUS: '🌊', RRK: '🪨', GTN: '🏘️',
  SAL: '🏨', BEL: '🏘️', WAC: '🌉', XTB: '🌳', FTW: '🏘️', RRS: '🏚️', RRX: '🌊',
  WSH: '🌊', RSP: '💧', CAN: '🌊', JCR: '🛤️', KFC: '🌳', CIM: '🌊', PND: '💧',
  CDW: '🏘️', WCH: '🏘️', ARK: '🌊', NEW: '🚂', SMK: '🌊', DRC: '🏨', ABL: '🚂', STK: '🐄',
  NGD: '🌙', DRG: '💨', BED: '🔥', $RMD: '🐎', $CHK: '🍳', '~STM': '⛈️', '~FLD': '🌊',
};

// For the Guidebook. In 1871 drovers took some 600,000 Texas cattle north to Kansas, more than in any year before it,
// and Abilene's marshal was Wild Bill Hickok. The next year Abilene turned the herds away, and the railheads moved on.
export const history = {
  SAT: { now: 'San Antonio, Texas, USA', src: 'Gard, The Chisholm Trail', text: 'Herds from the brush country to the south gathered on the plains around the old mission town.' },
  RND: { now: 'South Texas, USA', src: 'Hunter, The Trail Drivers of Texas', text: 'Each spring, ranchers combed the brush for longhorns that had run wild through the Civil War.' },
  BRA: { now: 'South Texas, USA', src: 'Gard, The Chisholm Trail', text: 'A herd bought from several owners was given one road brand, so strays could be told apart on the trail.' },
  LCK: { now: 'Lockhart, Texas, USA', src: 'Handbook of Texas', text: 'Herds from farther south passed the town on their way north.' },
  SMR: { now: 'San Marcos, Texas, USA', src: 'Handbook of Texas', text: 'The first of the many rivers the herd had to cross.' },
  AUS: { now: 'Austin, Texas, USA', src: 'Gard, The Chisholm Trail', text: 'Herds forded the Colorado River below the state capital.' },
  RRK: { now: 'Round Rock, Texas, USA', src: 'Handbook of Texas', text: 'A round rock in Brushy Creek marked the low-water crossing that gave the town its name.' },
  GTN: { now: 'Georgetown, Texas, USA', src: 'Handbook of Texas', text: 'A county seat on the San Gabriel River, where outfits bought supplies.' },
  SAL: { now: 'Salado, Texas, USA', src: 'Handbook of Texas', text: 'A creek crossing with a stagecoach inn that dates from the 1850s.' },
  BEL: { now: 'Belton, Texas, USA', src: 'Handbook of Texas', text: 'The trail crossed the Leon River here.' },
  WAC: { now: 'Waco, Texas, USA', src: 'Handbook of Texas', text: 'The bridge over the Brazos opened in 1870. Its owners charged a toll for each head of cattle.' },
  XTB: { now: 'North Texas, USA', src: 'Gard, The Chisholm Trail', text: 'A belt of post oak and blackjack scrub that crossed the prairie.' },
  FTW: { now: 'Fort Worth, Texas, USA', src: 'Gard, The Chisholm Trail', text: 'A small town that was the last place to buy supplies before Indian Territory.' },
  RRS: { now: 'Montague County, Texas, USA', src: 'Handbook of Texas', text: 'A store and a few buildings by the trail\'s main crossing of the Red River.' },
  RRX: { now: 'The Texas–Oklahoma line, USA', src: 'Hunter, The Trail Drivers of Texas', text: 'The cattle swam it. Quicksand and high water made it the most feared crossing of the drive.' },
  WSH: { now: 'Oklahoma, USA', src: 'Gard, The Chisholm Trail', text: 'The first big river in Indian Territory.' },
  RSP: { now: 'Rush Springs, Oklahoma, USA', src: 'Gard, The Chisholm Trail', text: 'Good water and grass, and a favourite camp.' },
  CAN: { now: 'Oklahoma, USA', src: 'Gard, The Chisholm Trail', text: 'A wide, sandy river with treacherous quicksand.' },
  JCR: { now: 'Oklahoma and Kansas, USA', src: 'Gard, The Chisholm Trail', text: 'Jesse Chisholm, a Cherokee trader who died in 1868, cut a wagon road south from his trading post. The drovers gave his name to the whole trail.' },
  KFC: { now: 'Kingfisher, Oklahoma, USA', src: 'Gard, The Chisholm Trail', text: 'A wooded creek, and a camp on the way to the Cimarron.' },
  CIM: { now: 'Oklahoma, USA', src: 'Gard, The Chisholm Trail', text: 'Red, salty water that the cattle would hardly drink.' },
  PND: { now: 'Pond Creek, Oklahoma, USA', src: 'Gard, The Chisholm Trail', text: 'The last camp before Kansas.' },
  CDW: { now: 'Caldwell, Kansas, USA', src: 'Gard, The Chisholm Trail', text: 'A new town on the Kansas line, laid out in 1871.' },
  WCH: { now: 'Wichita, Kansas, USA', src: 'Gard, The Chisholm Trail', text: 'A young town by the Arkansas River, where Jesse Chisholm\'s trading post had stood. The railroad reached it in 1872.' },
  ARK: { now: 'Wichita, Kansas, USA', src: 'Gard, The Chisholm Trail', text: 'The herd forded the Arkansas at Wichita.' },
  NEW: { now: 'Newton, Kansas, USA', src: 'Gard, The Chisholm Trail', text: 'The Santa Fe railroad reached Newton in July 1871, and for one rough season it rivalled Abilene.' },
  SMK: { now: 'Abilene, Kansas, USA', src: 'McCoy, Historic Sketches of the Cattle Trade', text: 'Herds were held on the grass along the river until they were sold.' },
  DRC: { now: 'Abilene, Kansas, USA', src: 'McCoy, Historic Sketches of the Cattle Trade', text: 'McCoy\'s hotel, where Texas drovers met the Northern buyers.' },
  ABL: { now: 'Abilene, Kansas, USA', src: 'McCoy, Historic Sketches of the Cattle Trade', text: 'The first Kansas cow town. In 1871, its busiest year, Wild Bill Hickok was its marshal.' },
  STK: { now: 'Abilene, Kansas, USA', src: 'McCoy, Historic Sketches of the Cattle Trade', text: 'Joseph McCoy built pens and a loading chute beside the Kansas Pacific railroad in 1867. The cattle went east by rail to the packing houses.' },
  NGD: { src: 'Hunter, The Trail Drivers of Texas', text: 'Cowboys rode round the herd in shifts all night, singing to keep the cattle calm.' },
  DRG: { src: 'Hunter, The Trail Drivers of Texas', text: 'The newest hands rode at the back of the herd, in its dust.' },
  BED: { src: 'Gard, The Chisholm Trail', text: 'A herd of 2,500 head made 10 to 15 miles a day, and was bedded down on open ground each evening.' },
  $RMD: { src: 'Gard, The Chisholm Trail', text: 'The outfit\'s spare horses. Each cowboy changed mounts several times a day.' },
  $CHK: { src: 'Gard, The Chisholm Trail', text: 'The cook\'s wagon carried the food, bedrolls and tools. Charles Goodnight is said to have built the first in 1866.' },
  '~STM': { src: 'Hunter, The Trail Drivers of Texas', text: 'Thunder and lightning could set the whole herd running in the dark. It locks day 2 until the next turn of whoever drew it.' },
  '~FLD': { src: 'Gard, The Chisholm Trail', text: 'Herds waited on the bank, sometimes for days, for the river to fall. It locks day 4 until the next turn of whoever drew it.' },
};

// Copies: 2 of each place, with Wichita down to 1, the fewest that keep the 71 tiles RouteDeckTests needs for 4 players
// (4 × 17 slots + 3). balance.mjs's fewest copies (41 tiles) break that, and reaching the 1.5 target by cuts takes 215 of them.
// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'DRG': 2, 'NGD': 2, 'RRK': 2, 'RRX': 2, 'SAT': 2, 'SMK': 2, 'SMR': 2, 'STK': 1, 'ABL': 3, 'BEL': 2,
  'BRA': 2, 'CAN': 2, 'CIM': 2, 'FTW': 2, 'LCK': 2, 'NEW': 2, 'RND': 2, 'ARK': 2, 'GTN': 2, 'JCR': 2,
  'RRS': 2, 'RSP': 2, 'WSH': 2, 'KFC': 2, 'PND': 2, 'WAC': 2, 'XTB': 2, 'CDW': 2, 'DRC': 2, 'SAL': 2,
  'WCH': 1, 'BED': 2, '$CHK': 2, '$RMD': 2, 'AUS': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [
  ['$CHK', '$RMD'], ['$CHK', 'BED'], ['$CHK', 'DRG'], ['$CHK', 'NGD'], ['$RMD', 'BED'], ['$RMD', 'DRG'], ['$RMD', 'NGD'], ['BED', 'DRG'],
  ['BED', 'NGD'], ['DRG', 'NGD'], ['$CHK', 'BEL'], ['$CHK', 'CAN'], ['$CHK', 'CIM'], ['$CHK', 'FTW'], ['$CHK', 'JCR'], ['$CHK', 'KFC'],
  ['$CHK', 'PND'], ['$CHK', 'RRS'], ['$CHK', 'RRX'], ['$CHK', 'RSP'], ['$CHK', 'SAL'], ['$RMD', 'WAC'], ['$RMD', 'WSH'], ['$RMD', 'XTB'],
  ['BED', 'WAC'], ['BED', 'WSH'], ['BED', 'XTB'], ['DRG', 'WAC'], ['DRG', 'WSH'], ['DRG', 'XTB'], ['NGD', 'WAC'], ['NGD', 'WSH'],
  ['NGD', 'XTB'], ['$RMD', 'BEL'], ['$RMD', 'CAN'], ['$RMD', 'CIM'], ['$RMD', 'FTW'], ['$RMD', 'JCR'], ['$RMD', 'KFC'], ['$RMD', 'PND'],
  ['$RMD', 'RRS'], ['BED', 'RRX'], ['BED', 'RSP'], ['BED', 'SAL'], ['DRG', 'RRX'], ['DRG', 'RSP'], ['DRG', 'SAL'], ['NGD', 'RRX'],
  ['NGD', 'RSP'], ['NGD', 'SAL'], ['BED', 'BEL'], ['BED', 'CAN'], ['BED', 'CIM'], ['BED', 'FTW'], ['BED', 'JCR'], ['BED', 'KFC'],
  ['BED', 'PND'], ['BED', 'RRS'], ['BEL', 'DRG'], ['BEL', 'NGD'], ['CAN', 'CIM'], ['CAN', 'DRG'], ['CAN', 'FTW'], ['CAN', 'JCR'],
  ['CAN', 'KFC'], ['CAN', 'NGD'], ['CAN', 'PND'], ['CAN', 'RRS'], ['CIM', 'DRG'], ['CIM', 'FTW'], ['CIM', 'JCR'], ['CIM', 'KFC'],
  ['CIM', 'NGD'], ['CIM', 'PND'], ['CIM', 'RRS'], ['DRG', 'FTW'], ['DRG', 'JCR'], ['DRG', 'KFC'], ['RRX', 'RSP'], ['RRX', 'SAL'],
  ['RRX', 'WAC'], ['RRX', 'WSH'], ['RRX', 'XTB'], ['RSP', 'SAL'], ['RSP', 'WAC'], ['RSP', 'WSH'], ['RSP', 'XTB'], ['SAL', 'WAC'],
  ['SAL', 'WSH'], ['SAL', 'XTB'], ['WAC', 'WSH'], ['WAC', 'XTB'], ['WSH', 'XTB'], ['BEL', 'RRX'], ['BEL', 'RSP'], ['NGD', 'PND'],
  ['NGD', 'RRS'], ['PND', 'RRS'], ['FTW', 'NGD'], ['FTW', 'PND'], ['FTW', 'RRS'], ['JCR', 'NGD'], ['JCR', 'PND'], ['JCR', 'RRS'],
  ['KFC', 'NGD'], ['KFC', 'PND'], ['KFC', 'RRS'], ['ABL', 'NGD'], ['ABL', 'PND'], ['ARK', 'NGD'], ['ARK', 'PND'], ['$CHK', 'AUS'],
  ['$CHK', 'BRA'], ['$CHK', 'CDW'], ['$CHK', 'DRC'], ['$CHK', 'GTN'], ['$CHK', 'LCK'], ['$CHK', 'NEW'], ['$CHK', 'RND'], ['$CHK', 'RRK'],
  ['$CHK', 'SAT'], ['$CHK', 'SMK'], ['$CHK', 'SMR'], ['$CHK', 'STK'], ['$RMD', 'AUS'], ['$RMD', 'BRA'], ['BEL', 'GTN'], ['BEL', 'LCK'],
  ['BEL', 'RND'], ['BEL', 'RRK'], ['BEL', 'SAT'], ['BEL', 'SMR'], ['CDW', 'WCH'], ['DRC', 'WCH'], ['DRG', 'WCH'], ['NEW', 'WCH'],
  ['SMK', 'WCH'], ['STK', 'WCH'], ['$RMD', 'WCH'], ['ABL', 'WCH'], ['ARK', 'WCH'], ['AUS', 'BRA'], ['AUS', 'DRG'], ['AUS', 'FTW'],
  ['AUS', 'GTN'], ['AUS', 'LCK'], ['AUS', 'RND'], ['AUS', 'RRK'], ['AUS', 'SAL'], ['AUS', 'SAT'], ['AUS', 'SMR'], ['AUS', 'WAC'],
  ['AUS', 'XTB'], ['BRA', 'DRG'], ['BRA', 'FTW'], ['CDW', 'DRC'], ['CDW', 'JCR'], ['CDW', 'KFC'], ['CDW', 'NEW'], ['CDW', 'SMK'],
  ['CDW', 'STK'], ['CDW', 'WSH'], ['DRC', 'JCR'], ['DRC', 'KFC'], ['DRC', 'NEW'], ['DRC', 'SMK'], ['DRC', 'STK'], ['DRC', 'WSH'],
  ['$RMD', 'ABL'], ['$RMD', 'ARK'], ['$RMD', 'GTN'], ['$RMD', 'LCK'], ['$RMD', 'RND'], ['$RMD', 'RRK'], ['$RMD', 'RRX'], ['$RMD', 'RSP'],
  ['$RMD', 'SAL'], ['$RMD', 'SAT'], ['$RMD', 'SMR'], ['ABL', 'ARK'], ['ABL', 'BED'], ['RRS', 'WAC'], ['RRS', 'XTB'], ['CAN', 'WAC'],
  ['CAN', 'XTB'], ['CIM', 'WAC'], ['CIM', 'XTB'], ['DRG', 'RRS'], ['FTW', 'WAC'], ['FTW', 'XTB'], ['GTN', 'RRS'], ['GTN', 'WAC'],
  ['GTN', 'XTB'], ['BED', 'LCK'], ['BED', 'NEW'], ['BED', 'RND'], ['BED', 'RRK'], ['BED', 'SAT'], ['BED', 'SMK'], ['BED', 'SMR'],
  ['BED', 'STK'], ['JCR', 'KFC'], ['JCR', 'NEW'], ['JCR', 'RRX'], ['ARK', 'RSP'], ['ARK', 'WSH'], ['BRA', 'SAL'], ['KFC', 'RSP'],
  ['KFC', 'SAL'], ['KFC', 'WSH'], ['LCK', 'SAL'], ['PND', 'RSP'], ['PND', 'SAL'], ['PND', 'WSH'], ['RND', 'SAL'],
];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
