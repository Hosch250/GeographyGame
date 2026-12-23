// The Hanseatic League (1400) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Europe of 1453.
// A Hanse merchant's round of the four great kontors' world around 1400: Bruges, Lübeck at the league's heart, Visby
// on Gotland, and the Peterhof in Novgorod, carrying cloth east and furs and wax west.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'HanseaticLeagueDeck',
  title: 'The Hanseatic League',
  kind: 'journey',
  countries: ['BEL', 'DEU', 'SWE', 'RUS'],
  tileSet: 'HanseaticLeague',
  era: 'then',
  year: 1400,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.68); a game averages 32 rounds and 18.7 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Bruges', days: 2, full: [], places: [
      p('KNT', 'The Hanse kontor'), p('BRS', 'The Bourse inn'), p('CLH', 'The cloth hall'),
      p('BLF', 'The belfry'), p('CRN', 'The great crane'), p('ITL', 'The Italian loggias'),
      p('TAV', 'A Flemish tavern', 'pm'), p('BEG', 'The beguinage'), g('DAM', 'Damme'), g('SLS', 'Sluis'),
      p('MKT', 'The Markt'), p('STH', 'The new town hall'), p('BLD', 'The Holy Blood procession'),
    ],
  },
  {
    name: 'Lübeck', days: 2, full: [], places: [
      p('HLT', 'The Holsten gate'), p('RTH', 'The town hall'), p('MAR', 'St Mary\'s'),
      p('DIE', 'The Hansetag'), p('SLT', 'The salt warehouses'), p('HSP', 'The Holy Spirit hospital'),
      p('SCH', 'The Schiffergesellschaft', 'pm'), p('CGH', 'A cog on the slip'), g('TRV', 'The Trave quay'), g('HMB', 'The road to Hamburg'),
      p('BRK', 'The Burgkloster'), p('SCN', 'The Scania herring market'), p('STK', 'Stockfish from Bergen'),
    ],
  },
  {
    name: 'Visby', days: 2, full: [], places: [
      p('WLL', 'The ring wall'), p('KRT', 'The Kruttornet'), p('STM', 'St Mary\'s of the Germans'),
      p('WRH', 'Stone warehouses'), p('GTL', 'Gotland farmers\' market'), p('LRS', 'St Lars and St Drotten'),
      p('ALE', 'A harbour alehouse', 'pm'), p('RUN', 'Church ruins'), g('HAV', 'The harbour'), g('ALM', 'Almedalen'),
      p('CHU', 'Gotland\'s country churches'), p('SPT', 'The sea gate'), p('NIC', 'St Nicholas\'s friary'),
    ],
  },
  {
    name: 'Novgorod', days: 2, full: [], places: [
      p('PTH', 'The Peterhof'), p('STP', 'St Peter\'s church storehouse'), p('KRM', 'The Kremlin'),
      p('SOF', 'St Sophia'), p('VCH', 'The veche square'), p('FUR', 'Fur and wax market'),
      p('YUR', 'The Yuriev monastery'), p('YRS', 'Yaroslav\'s court'), g('VLK', 'The Volkhov wharf'), g('NVA', 'The Neva mouth'),
      p('GOT', 'The Gotland yard'), p('VBR', 'The great bridge'), p('NCK', 'St Nicholas at Yaroslav\'s Court'),
    ],
  },
];

export const travel = [
  ['$ZND', 'Round Skagen', 'SLS', 'TRV', 2],
  ['$OVR', 'Overland by Hamburg', 'DAM', 'HMB', 2],
  ['$COG', 'A cog to Gotland', 'TRV', 'HAV', 2],
  ['$BAL', 'Along the Baltic coast', 'HMB', 'ALM', 2],
  ['$GLF', 'Up the Gulf of Finland', 'HAV', 'NVA', 2],
  ['$LDG', 'Up the Volkhov by Ladoga', 'ALM', 'VLK', 2],
];

export const weather = [
  ['~STM', 'North Sea storm', 3],
  ['~PIR', 'Pirates in the Baltic', 9],
];

export const icons = {
  KNT: '🏢', BRS: '🏨', CLH: '🧵', BLF: '🔔', CRN: '🏗️', ITL: '🏦', TAV: '🍺', BEG: '⛪', DAM: '⚓', SLS: '⚓',
  HLT: '🚪', RTH: '🏛️', MAR: '⛪', DIE: '⚖️', SLT: '🧂', HSP: '🏥', SCH: '🍺', CGH: '⛵', TRV: '⚓', HMB: '🛣️',
  WLL: '🧱', KRT: '🗼', STM: '⛪', WRH: '📦', GTL: '🧺', LRS: '⛪', ALE: '🍺', RUN: '⛪', HAV: '⚓', ALM: '🌳',
  PTH: '🏢', STP: '⛪', KRM: '🏰', SOF: '⛪', VCH: '🔔', FUR: '🦊', YUR: '⛪', YRS: '🏛️', VLK: '⚓', NVA: '🌊',
  $ZND: '⛵', $OVR: '🛞', $COG: '⛵', $BAL: '⛵', $GLF: '⛵', $LDG: '🛶', '~STM': '🌊', '~PIR': '🏴‍☠️',
  MKT: '🧺', STH: '🏛️', BLD: '✝️', BRK: '⛪', SCN: '🐟', STK: '🐟', CHU: '⛪', SPT: '🚪', NIC: '⛪', GOT: '🏬',
  VBR: '🌉', NCK: '⛪',
};

// For the Guidebook. Around 1400 the German Hanse ran the trade of northern Europe from four great kontors: Bruges,
// London, Bergen and Novgorod.
export const history = {
  KNT: { now: 'Bruges, Belgium', src: 'Dollinger, The German Hansa', text: 'The German merchants\' kontor at Bruges, the Hanse\'s gateway to the cloth and goods of the west.' },
  BRS: { now: 'Bruges, Belgium', src: 'Murray, Bruges, Cradle of Capitalism', text: 'An inn of the Van der Beurse family where merchants met to trade. It gave its name to the word "bourse".' },
  CLH: { now: 'Bruges, Belgium', src: 'Murray, Bruges, Cradle of Capitalism', text: 'Flemish woollen cloth, made from English wool, was the great export.' },
  BLF: { now: 'Bruges, Belgium', src: 'Murray, Bruges, Cradle of Capitalism', text: 'The belfry over the market halls.' },
  CRN: { now: 'Bruges, Belgium', src: 'Murray, Bruges, Cradle of Capitalism', text: 'A treadwheel crane unloaded wine barrels on the canal.' },
  ITL: { now: 'Bruges, Belgium', src: 'Murray, Bruges, Cradle of Capitalism', text: 'Genoese, Florentine and Venetian merchants and bankers had houses here.' },
  TAV: { now: 'Bruges, Belgium', src: 'Murray, Bruges, Cradle of Capitalism', text: 'A tavern.' },
  BEG: { now: 'Bruges, Belgium', src: 'Murray, Bruges, Cradle of Capitalism', text: 'A walled court of beguines, lay religious women, founded in 1245.' },
  DAM: { now: 'Damme, Belgium', src: 'Dollinger, The German Hansa', text: 'Bruges\'s outport on the silting Zwin.' },
  SLS: { now: 'Sluis, Netherlands', src: 'Dollinger, The German Hansa', text: 'The port at the mouth of the Zwin, where big ships anchored.' },
  HLT: { now: 'Lübeck, Germany', src: 'Hammel-Kiesow, Die Hanse', text: 'The road west entered through the Holsten gate. The famous towered gate was built in the 1460s.' },
  RTH: { now: 'Lübeck, Germany', src: 'Hammel-Kiesow, Die Hanse', text: 'The brick town hall, seat of the council that led the Hanse.' },
  MAR: { now: 'Lübeck, Germany', src: 'Hammel-Kiesow, Die Hanse', text: 'The merchants\' church, the model for brick Gothic churches around the Baltic.' },
  DIE: { now: 'Lübeck, Germany', src: 'Dollinger, The German Hansa', text: 'The diet of Hanse towns met mostly in Lübeck, first in 1356.' },
  SLT: { now: 'Lübeck, Germany', src: 'Dollinger, The German Hansa', text: 'Salt from Lüneburg, for salting herring, came by a new canal opened in 1398. The brick salt warehouses seen today are later.' },
  HSP: { now: 'Lübeck, Germany', src: 'Hammel-Kiesow, Die Hanse', text: 'A hospital for the old and poor, from the 1280s.' },
  SCH: { now: 'Lübeck, Germany', src: 'Hammel-Kiesow, Die Hanse', text: 'A brotherhood of skippers, founded in 1401. Its famous guild house came in 1535.' },
  CGH: { now: 'Lübeck, Germany', src: 'Dollinger, The German Hansa', text: 'The cog, a broad, single-masted ship, carried the Hanse\'s trade.' },
  TRV: { now: 'Lübeck, Germany', src: 'Dollinger, The German Hansa', text: 'Ships unloaded at the quays on the Trave.' },
  HMB: { now: 'Between Lübeck and Hamburg, Germany', src: 'Dollinger, The German Hansa', text: 'A short road linked the Baltic to the North Sea, avoiding the voyage round Denmark.' },
  WLL: { now: 'Visby, Sweden', src: 'Yrwing, Visby', text: 'A stone wall over three kilometres round, built in the late 1200s.' },
  KRT: { now: 'Visby, Sweden', src: 'Yrwing, Visby', text: 'An old tower guarding the harbour, later used for gunpowder.' },
  STM: { now: 'Visby, Sweden', src: 'Yrwing, Visby', text: 'The German merchants\' church, consecrated in 1225, now the cathedral.' },
  WRH: { now: 'Visby, Sweden', src: 'Yrwing, Visby', text: 'Tall stone merchant houses with storerooms in their gables.' },
  GTL: { now: 'Visby, Sweden', src: 'Yrwing, Visby', text: 'Gotland\'s farmers had once traded far and wide themselves.' },
  LRS: { now: 'Visby, Sweden', src: 'Yrwing, Visby: Hansestad på Gotland', text: 'Twin churches of the Gotland farmers in the town, side by side.' },
  ALE: { now: 'Visby, Sweden', src: 'Yrwing, Visby: Hansestad på Gotland', text: 'Sailors and merchants drank by the harbour.' },
  RUN: { now: 'Visby, Sweden', src: 'Yrwing, Visby', text: 'Visby had over a dozen churches, all in use in 1400. Most fell to ruin after the 1500s.' },
  HAV: { now: 'Visby, Sweden', src: 'Yrwing, Visby', text: 'The harbour.' },
  ALM: { now: 'Visby, Sweden', src: 'Yrwing, Visby', text: 'The old harbour basin, later a park.' },
  PTH: { now: 'Velikiy Novgorod, Russia', src: 'Dollinger, The German Hansa', text: 'The court of St Peter, the Hanse\'s walled kontor, where merchants lived under strict rules.' },
  STP: { now: 'Velikiy Novgorod, Russia', src: 'Dollinger, The German Hansa', text: 'The kontor\'s stone church doubled as its warehouse and strongroom.' },
  KRM: { now: 'Velikiy Novgorod, Russia', src: 'Birnbaum, Lord Novgorod the Great', text: 'The walled citadel by the river.' },
  SOF: { now: 'Velikiy Novgorod, Russia', src: 'Birnbaum, Lord Novgorod the Great', text: 'The cathedral of Holy Wisdom, built in the 1040s.' },
  VCH: { now: 'Velikiy Novgorod, Russia', src: 'Birnbaum, Lord Novgorod the Great', text: 'The square where the bell called Novgorod\'s citizens to their assembly.' },
  FUR: { now: 'Velikiy Novgorod, Russia', src: 'Dollinger, The German Hansa', text: 'Furs and wax went west; cloth, salt and silver came east.' },
  YUR: { now: 'Veliky Novgorod, Russia', src: 'Novgorod First Chronicle', text: 'A princely monastery south of town on the Volkhov.' },
  YRS: { now: 'Velikiy Novgorod, Russia', src: 'Birnbaum, Lord Novgorod the Great', text: 'The market side of the city, across the river from the citadel.' },
  VLK: { now: 'Velikiy Novgorod, Russia', src: 'Dollinger, The German Hansa', text: 'Goods came up the Volkhov in river boats.' },
  NVA: { now: 'Saint Petersburg, Russia', src: 'Dollinger, The German Hansa', text: 'Ships transferred cargo at the mouth of the Neva.' },
  $ZND: { src: 'Dollinger, The German Hansa', text: 'The long sea route round the tip of Denmark.' },
  $OVR: { src: 'Dollinger, The German Hansa', text: 'Goods crossed by road between Hamburg and Lübeck.' },
  $COG: { src: 'Dollinger, The German Hansa', text: 'A cog across to Gotland.' },
  $BAL: { src: 'Dollinger, The German Hansa', text: 'Ships kept close to the Baltic coast.' },
  $GLF: { src: 'Dollinger, The German Hansa', text: 'Up the Gulf of Finland in convoys.' },
  $LDG: { src: 'Dollinger, The German Hansa', text: 'Up the Volkhov from Lake Ladoga in hired river boats.' },
  '~STM': { src: 'Dollinger, The German Hansa', text: 'Ships wintered in port; storms sank many that did not. It locks day 3 until the next turn of whoever drew it.' },
  '~PIR': { src: 'Dollinger, The German Hansa', text: 'Pirates like Klaus Störtebeker, executed in Hamburg in 1401, preyed on the cogs. It locks day 9 until the next turn of whoever drew it.' },
  MKT: { now: 'Bruges, Belgium', src: 'Dollinger, The German Hansa', text: 'The great market square, at the heart of the richest trading city in northern Europe.' },
  STH: { now: 'Bruges, Belgium', src: 'Nicholas, Medieval Flanders', text: 'The Gothic town hall on the Burg, begun in 1376 and one of the oldest in the Low Countries.' },
  BLD: { now: 'Bruges, Belgium', src: 'Nicholas, Medieval Flanders', text: 'Every May the relic said to be Christ\'s blood was carried round the town, as it still is.' },
  BRK: { now: 'Lübeck, Germany', src: 'Dollinger, The German Hansa', text: 'The Dominican friary at the north gate, built on the site of the old castle.' },
  SCN: { now: 'Skanör, Sweden', src: 'Dollinger, The German Hansa', text: 'Each autumn the Hanse salted Baltic herring on the Scania beaches with Lüneburg salt shipped from Lübeck.' },
  STK: { now: 'Bergen, Norway', src: 'Dollinger, The German Hansa', text: 'Dried cod from the Bergen kontor came south through Lübeck in exchange for grain.' },
  CHU: { now: 'Gotland, Sweden', src: 'Roosval, Die Kirchen Gotlands', text: 'Over 90 stone churches built by Gotland\'s farmers stand around the island.' },
  SPT: { now: 'Visby, Sweden', src: 'Yrwing, Visby: Hansestad på Gotland', text: 'The harbour gate in the ring wall, through which merchants carried goods from the ships.' },
  NIC: { now: 'Visby, Sweden', src: 'Dollinger, The German Hansa', text: 'The Dominicans\' great church, founded in 1230, one of the town\'s many stone churches.' },
  GOT: { now: 'Veliky Novgorod, Russia', src: 'Dollinger, The German Hansa', text: 'The Gotlanders\' older trading yard, with its church of St Olaf.' },
  VBR: { now: 'Veliky Novgorod, Russia', src: 'Novgorod First Chronicle', text: 'The bridge over the Volkhov joining the Sophia side and the trading side.' },
  NCK: { now: 'Veliky Novgorod, Russia', src: 'Novgorod First Chronicle', text: 'The prince\'s cathedral of 1113 on the trading side of the Volkhov, by the market.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BAL': 1, '$COG': 1, '$GLF': 1, '$LDG': 1, '$OVR': 1, '$ZND': 1, 'ALM': 2, 'HAV': 2, 'HMB': 2, 'TRV': 2,
  'DAM': 2, 'NVA': 2, 'SLS': 2, 'VLK': 2, 'ALE': 1, 'BEG': 2, 'BLD': 2, 'BLF': 2, 'BRK': 1, 'BRS': 2,
  'CGH': 2, 'CHU': 1, 'CLH': 2, 'CRN': 2, 'DIE': 2, 'FUR': 2, 'GOT': 1, 'GTL': 2, 'HLT': 1, 'HSP': 1,
  'ITL': 1, 'KNT': 1, 'KRM': 1, 'KRT': 1, 'LRS': 1, 'MAR': 1, 'MKT': 1, 'NCK': 1, 'NIC': 1, 'PTH': 1,
  'RTH': 1, 'RUN': 1, 'SCH': 1, 'SCN': 1, 'SLT': 1, 'SOF': 1, 'SPT': 1, 'STH': 1, 'STK': 1, 'STM': 1,
  'STP': 1, 'TAV': 1, 'VBR': 1, 'VCH': 1, 'WLL': 1, 'WRH': 1, 'YRS': 1, 'YUR': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
