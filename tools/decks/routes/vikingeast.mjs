// The Viking road east (950) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under the Byzantine Empire.
// Rus traders from Birka in Sweden up the rivers to Ladoga, down the Dnieper past its rapids to Kiev, and over the
// Black Sea to Constantinople, the way the emperor Constantine VII described it around 950.
// Sources: Constantine VII, De Administrando Imperio 9; the Russian Primary Chronicle; Ibn Fadlan.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'VikingRoadEastDeck',
  title: 'The Viking road east',
  kind: 'journey',
  countries: ['SWE', 'RUS', 'UKR', 'TUR'],
  tileSet: 'VikingRoadEast',
  era: 'then',
  year: 950,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.71); a game averages 35 rounds and 26.6 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Birka', days: 2, full: [], places: [
      p('MKT', 'The market'), p('HLL', 'The hill fort'), p('GRV', 'The grave fields'),
      p('SLV', 'Weighing Arab silver'), p('FRS', 'The fur market'), p('ANS', 'Ansgar\'s church'),
      p('FST', 'A feast in the hall', 'pm'), p('ADL', 'Adelsö royal estate'), g('HRB', 'The harbour'), g('MLR', 'Lake Mälaren'),
      p('RMP', 'The town rampart'), p('CMB', 'Antler comb makers'), p('GAR', 'The garrison hall'),
    ],
  },
  {
    name: 'Ladoga', days: 2, full: [], places: [
      p('FRT', 'The fortress'), p('VLK', 'The Volkhov'), p('BSM', 'The bead makers'),
      p('RRK', 'Rurik\'s mound'), p('NVG', 'Novgorod\'s Gorodishche'), p('WIN', 'The winter market'),
      p('SNA', 'A bathhouse', 'pm'), p('PRT', 'Portage rollers'), g('LDG', 'The Ladoga landing'), g('LOV', 'The Lovat'),
      p('OLE', 'Oleg\'s grave'), p('BLG', 'Down the Volga to Bulgar'), p('VRP', 'The Volkhov rapids'),
    ],
  },
  {
    name: 'Kiev', days: 2, full: [], places: [
      p('PDL', 'The Podil traders'), p('HIL', 'Olga\'s hill'), p('OLG', 'Princess Olga\'s court'),
      p('PRN', 'The idol of Perun'), p('POL', 'The polyudie tribute round'), p('MON', 'Building the monoxyla'),
      p('DRZ', 'A feast with the druzhina', 'pm'), p('VYS', 'Vyshgorod'), g('DNP', 'The Dnieper wharf'), g('VTC', 'Vitichev'),
      p('ISK', 'Iskorosten'), p('CHG', 'The Black Grave'), p('SHS', 'Shestovitsa'),
    ],
  },
  {
    name: 'Constantinople', days: 2, full: [], places: [
      p('HSO', 'Hagia Sophia'), p('PAL', 'The Great Palace'), p('HPD', 'The Hippodrome'),
      p('MAM', 'The quarter of St Mamas'), p('SLK', 'The silk market'), p('VAR', 'The Varangian Guard'),
      p('GRF', 'Carving runes in Hagia Sophia'), p('GLG', 'The Golden Gate'), g('BSP', 'The Bosphorus'), g('GHN', 'The Golden Horn'),
      p('CON', 'The Forum of Constantine'), p('SPN', 'The Serpent Column'), p('BAS', 'The Basilica Cistern'),
    ],
  },
];

export const travel = [
  ['$BAL', 'Across the Baltic', 'HRB', 'LDG', 2],
  ['$NEV', 'Up the Neva', 'MLR', 'LDG', 2],
  ['$PTG', 'Portage to the Dnieper', 'LOV', 'VTC', 2],
  ['$DVN', 'Down the Dnieper', 'LDG', 'DNP', 2],
  ['$RAP', 'Past the Dnieper rapids', 'DNP', 'BSP', 2],
  ['$BLK', 'Along the Black Sea coast', 'VTC', 'GHN', 2],
];

export const weather = [
  ['~ICE', 'River ice', 4],
  ['~PCH', 'Pecheneg ambush', 9],
];

export const icons = {
  MKT: '🧺', HLL: '🏰', GRV: '🪦', SLV: '⚖️', FRS: '🦊', ANS: '⛪', FST: '🍖', ADL: '👑', HRB: '⚓', MLR: '🌊',
  FRT: '🏰', VLK: '🌊', BSM: '📿', RRK: '⛰️', NVG: '🏘️', WIN: '❄️', SNA: '♨️', PRT: '🪵', LDG: '⚓', LOV: '🌊',
  PDL: '🧺', HIL: '⛰️', OLG: '👑', PRN: '⚡', POL: '🛷', MON: '🛶', DRZ: '🍺', VYS: '🏰', DNP: '⚓', VTC: '🏰',
  HSO: '⛪', PAL: '🏛️', HPD: '🏇', MAM: '🏘️', SLK: '🧵', VAR: '🪓', GRF: '✍️', GLG: '🚪', BSP: '🌊', GHN: '⚓',
  $BAL: '⛵', $NEV: '🌊', $PTG: '🪵', $DVN: '🛶', $RAP: '🌊', $BLK: '⛵', '~ICE': '🧊', '~PCH': '🏹',
  RMP: '🧱', CMB: '🦌', GAR: '🛡️', OLE: '🐍', BLG: '🪙', VRP: '🌊', ISK: '🏰', CHG: '⛰️', SHS: '⚔️', CON: '🏛️',
  SPN: '🐍', BAS: '💧',
};

// For the Guidebook. Constantine VII's De Administrando Imperio, written around 950, describes the Rus' yearly
// journey down the Dnieper; the Russian Primary Chronicle tells their side.
export const history = {
  MKT: { now: 'Björkö, Sweden', src: 'Rimbert, Life of Ansgar; Ambrosiani & Clarke, Birka', text: 'Birka, a trading town on an island in Lake Mälaren, at its height.' },
  HLL: { now: 'Björkö, Sweden', src: 'Ambrosiani & Clarke, Birka', text: 'A hill fort over the town.' },
  GRV: { now: 'Björkö, Sweden', src: 'Ambrosiani & Clarke, Birka', text: 'Some 3,000 graves, some holding silk and Arab coins.' },
  SLV: { now: 'Björkö, Sweden', src: 'Ambrosiani & Clarke, Birka', text: 'Silver dirhams from the Caliphate came north along the rivers, and were weighed, not counted.' },
  FRS: { now: 'Björkö, Sweden', src: 'Ibn Fadlan, Risala', text: 'Furs and captives were the Rus\' main goods for the south.' },
  ANS: { now: 'Björkö, Sweden', src: 'Rimbert, Life of Ansgar', text: 'The missionary Ansgar came around 830, and a local convert built a church.' },
  FST: { now: 'Björkö, Sweden', src: 'Ambrosiani & Clarke, Birka', text: 'A feast in the hall.' },
  ADL: { now: 'Adelsö, Sweden', src: 'Ambrosiani & Clarke, Birka', text: 'A royal estate across the water from Birka.' },
  HRB: { now: 'Björkö, Sweden', src: 'Ambrosiani & Clarke, Birka', text: 'The harbour.' },
  MLR: { now: 'Lake Mälaren, Sweden', src: 'Ambrosiani & Clarke, Birka', text: 'The lake opening to the Baltic.' },
  FRT: { now: 'Staraya Ladoga, Russia', src: 'Primary Chronicle, 862', text: 'An early Norse and Slav trading town on the Volkhov.' },
  VLK: { now: 'Volkhov river, Russia', src: 'Primary Chronicle', text: 'The river between Lake Ladoga and Novgorod.' },
  BSM: { now: 'Staraya Ladoga, Russia', src: 'Franklin & Shepard, The Emergence of Rus', text: 'Workshops made glass beads.' },
  RRK: { now: 'Staraya Ladoga, Russia', src: 'Primary Chronicle, 862', text: 'A burial mound that tradition links to Rurik, called in to rule in 862.', debated: 'The link is legend.' },
  NVG: { now: 'Rurikovo Gorodishche, Velikiy Novgorod, Russia', src: 'De Administrando Imperio 9', text: 'Nemogardas, Constantine writes, where the prince\'s son sat.' },
  WIN: { now: 'Northern Russia', src: 'Franklin & Shepard, The Emergence of Rus', text: 'Trade went on through the winter by sledge.' },
  SNA: { now: 'Novgorod, Russia', src: 'Primary Chronicle (the tale of Saint Andrew)', text: 'The Chronicle jokes about Novgorodians beating themselves with twigs in steam baths.' },
  PRT: { now: 'Northern Russia', src: 'De Administrando Imperio 9', text: 'Boats were dragged or carried around rapids and between rivers.' },
  LDG: { now: 'Lake Ladoga, Russia', src: 'Primary Chronicle', text: 'The lake landing.' },
  LOV: { now: 'Lovat river, Russia', src: 'Primary Chronicle (the route from the Varangians to the Greeks)', text: 'The river up from Lake Ilmen toward the Dnieper.' },
  PDL: { now: 'Podil, Kyiv, Ukraine', src: 'Franklin & Shepard, The Emergence of Rus', text: 'The trading quarter by the river.' },
  HIL: { now: 'Kyiv, Ukraine', src: 'Primary Chronicle, 945', text: 'The princes\' hill above the river.' },
  OLG: { now: 'Kyiv, Ukraine', src: 'Primary Chronicle, 945–957', text: 'Princess Olga ruled for her son after her husband Igor was killed in 945. She would visit Constantinople and be baptised.' },
  PRN: { now: 'Kyiv, Ukraine', src: 'Primary Chronicle, 944, 980', text: 'The Rus swore their treaty of 944 by Perun, the thunder god. Vladimir\'s great idol came in 980.' },
  POL: { now: 'Kyiv region, Ukraine', src: 'De Administrando Imperio 9', text: 'In November the princes rode out to spend the winter collecting tribute.' },
  MON: { now: 'Kyiv, Ukraine', src: 'De Administrando Imperio 9', text: 'Slavs cut dugout boats in winter and sold them at Kiev to be fitted out.' },
  DRZ: { now: 'Kyiv, Ukraine', src: 'Primary Chronicle', text: 'The prince\'s retinue feasted with him.' },
  VYS: { now: 'Vyshhorod, Ukraine', src: 'De Administrando Imperio 9', text: 'Vousegrade, a town up the river.' },
  DNP: { now: 'Kyiv, Ukraine', src: 'De Administrando Imperio 9', text: 'In June the boats gathered at Kiev and set off down the Dnieper.' },
  VTC: { now: 'Vytachiv, Ukraine', src: 'De Administrando Imperio 9', text: 'Vitichev, where the fleet waited for all the boats to gather.' },
  HSO: { now: 'Istanbul, Turkey', src: 'Primary Chronicle, 987', text: 'Envoys later said that in Hagia Sophia they did not know whether they were in heaven or on earth.' },
  PAL: { now: 'Istanbul, Turkey', src: 'Liudprand of Cremona, Antapodosis 6.5', text: 'The emperor\'s palace, where a visitor in 949 saw mechanical singing birds and roaring lions.' },
  HPD: { now: 'Istanbul, Turkey', src: 'Constantine VII, Book of Ceremonies', text: 'The racecourse.' },
  MAM: { now: 'Istanbul, Turkey', src: 'Primary Chronicle, 907', text: 'Rus merchants had to lodge outside the walls, at St Mamas, and enter unarmed.' },
  SLK: { now: 'Istanbul, Turkey', src: 'Primary Chronicle, 944', text: 'Treaties limited how much silk the Rus could buy.' },
  VAR: { now: 'Istanbul, Turkey', src: 'Blöndal, The Varangians of Byzantium', text: 'Norsemen served the emperor as mercenaries. The Varangian Guard proper was formed in 988.' },
  GRF: { now: 'Istanbul, Turkey', src: 'Blöndal, The Varangians of Byzantium', text: 'Someone carved a runic name, Halfdan, into a gallery parapet.', debated: 'Its date is unknown.' },
  GLG: { now: 'Istanbul, Turkey', src: 'Procopius, Buildings', text: 'The marble triumphal gate in the land walls.' },
  BSP: { now: 'Istanbul, Turkey', src: 'De Administrando Imperio 9', text: 'The strait at the end of the journey.' },
  GHN: { now: 'Istanbul, Turkey', src: 'Constantine VII, Book of Ceremonies', text: 'The harbour of Constantinople.' },
  $BAL: { src: 'Rimbert, Life of Ansgar', text: 'Across the Baltic by ship.' },
  $NEV: { src: 'Primary Chronicle', text: 'Up the Neva to Lake Ladoga.' },
  $PTG: { src: 'De Administrando Imperio 9', text: 'Boats were hauled overland between the river systems.' },
  $DVN: { src: 'De Administrando Imperio 9', text: 'Down the Dnieper in fleets of dugouts.' },
  $RAP: { src: 'De Administrando Imperio 9', text: 'Constantine names the rapids in both Rus and Slavonic; at some the crews carried their boats past.' },
  $BLK: { src: 'De Administrando Imperio 9', text: 'Along the Black Sea coast past the Danube mouth.' },
  '~ICE': { src: 'De Administrando Imperio 9', text: 'The river froze in winter; boats waited for the ice to melt. It locks day 4 until the next turn of whoever drew it.' },
  '~PCH': { src: 'De Administrando Imperio 9', text: 'At the ford of Krarion the Pechenegs lay in wait for the Rus. It locks day 9 until the next turn of whoever drew it.' },
  RMP: { now: 'Björkö, Sweden', src: 'Ambrosiani, Birka Studies', text: 'An earth rampart with wooden towers ringing the town.' },
  CMB: { now: 'Björkö, Sweden', src: 'Graham-Campbell, The Viking World', text: 'Craftsmen sawed and riveted red deer antler into combs, sold all over the Baltic.' },
  GAR: { now: 'Björkö, Sweden', src: 'Holmquist, Birka\'s Garrison', text: 'A warriors\' hall below the hill fort, where shields, weapons and gaming pieces were found.' },
  OLE: { now: 'Staraya Ladoga, Russia', src: 'Novgorod First Chronicle', text: 'One chronicle says Prince Oleg died of a snakebite from his dead horse\'s skull, and was buried at Ladoga.', debated: 'The Kiev chronicle puts his grave at Kiev instead.' },
  BLG: { now: 'Bolgar, Russia', src: 'Ibn Fadlan, Risala', text: 'Rus traders took furs and slaves down the Volga to Bulgar, where they were paid in Arab silver.' },
  VRP: { now: 'Volkhov, Russia', src: 'Franklin and Shepard, The Emergence of Rus', text: 'Rapids above Ladoga where boats were unloaded and hauled past.' },
  ISK: { now: 'Korosten, Ukraine', src: 'Primary Chronicle, 946', text: 'The Drevlians\' stronghold in the forests west of Kiev.' },
  CHG: { now: 'Chernihiv, Ukraine', src: 'Franklin and Shepard, The Emergence of Rus', text: 'A great princely burial mound at Chernigov, up the Desna.' },
  SHS: { now: 'Shestovytsia, Ukraine', src: 'Franklin and Shepard, The Emergence of Rus', text: 'A Norse trading camp and cemetery on the Desna, full of swords and scales.' },
  CON: { now: 'Istanbul, Turkey', src: 'Procopius, Buildings 1', text: 'Constantine\'s round forum on the Mese, with his statue on a porphyry column.' },
  SPN: { now: 'Istanbul, Turkey', src: 'Procopius; Bassett, The Urban Image of Late Antique Constantinople', text: 'The bronze column of twisted snakes from Delphi, standing in the hippodrome.' },
  BAS: { now: 'Istanbul, Turkey', src: 'Procopius, Buildings 1.11', text: 'Justinian\'s underground cistern, its roof held up by 336 columns.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BAL': 2, '$BLK': 2, '$DVN': 1, '$NEV': 1, '$PTG': 1, '$RAP': 1, 'LDG': 2, 'DNP': 2, 'VTC': 2, 'BSP': 2,
  'GHN': 2, 'HRB': 2, 'LOV': 2, 'MLR': 2, 'ADL': 2, 'ANS': 2, 'BAS': 2, 'BLG': 2, 'BSM': 2, 'CHG': 1,
  'CMB': 2, 'CON': 1, 'DRZ': 2, 'FRS': 2, 'FRT': 1, 'FST': 1, 'GAR': 1, 'GLG': 1, 'GRF': 1, 'GRV': 1,
  'HIL': 1, 'HLL': 1, 'HPD': 1, 'HSO': 1, 'ISK': 1, 'MAM': 1, 'MKT': 1, 'MON': 1, 'NVG': 1, 'OLE': 1,
  'OLG': 1, 'PAL': 1, 'PDL': 1, 'POL': 1, 'PRN': 1, 'PRT': 1, 'RMP': 2, 'RRK': 1, 'SHS': 1, 'SLK': 1,
  'SLV': 1, 'SNA': 1, 'SPN': 1, 'VAR': 1, 'VLK': 1, 'VRP': 1, 'VYS': 1, 'WIN': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
