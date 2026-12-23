// The Amber Road (AD 60) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under the Roman Empire.
// Pliny tells of a Roman knight Nero sent from Carnuntum to the Baltic coast to buy amber for the games, about AD 60.
// This journey runs the trade road the other way, the way the amber went: the Sambian coast, Carnuntum on the
// Danube, Aquileia where it was carved, and Rome.
// Source: Pliny, Natural History 37.45.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'AmberRoadDeck',
  title: 'The Amber Road',
  kind: 'journey',
  countries: ['RUS', 'POL', 'AUT', 'ITA'],
  tileSet: 'AmberRoad',
  era: 'then',
  year: 60,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.73); a game averages 33 rounds and 20.0 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'The Amber Coast', days: 2, full: [], places: [
      p('BCH', 'Gathering amber on the beach'), p('NET', 'Fishing amber from the surf'), p('AES', 'The Aestii villages'),
      p('LAG', 'The lagoon'), p('TRD', 'Trading with Roman bronze'), p('FIR', 'Burning amber by the fire', 'pm'),
      p('SAC', 'The sacred grove'), p('SPT', 'The Vistula spit'), g('VIS', 'The Vistula mouth'), g('CMP', 'The traders\' camp'),
      p('SAM', 'The Sambian shore'), p('AGR', 'The Aestii\'s fields'), p('MKC', 'The coast markets'),
    ],
  },
  {
    name: 'Carnuntum', days: 2, full: [], places: [
      p('LGN', 'The legionary fortress'), p('AMP', 'The amphitheatre'), p('BAT', 'The baths'),
      p('MRK', 'The amber market'), p('GOV', 'The governor\'s palace'), p('TMP', 'The temple of Jupiter'),
      p('TAV', 'A wine shop', 'pm'), p('FLT', 'The Danube fleet'), g('DNB', 'The Danube quay'), g('GTE', 'The south gate'),
      p('CNB', 'The canabae'), p('TMS', 'The soldiers\' tombstones'), p('SCB', 'Scarbantia'),
    ],
  },
  {
    name: 'Aquileia', days: 2, full: [], places: [
      p('WRK', 'The amber carvers\' workshops'), p('FOR', 'The forum'), p('RPT', 'The river port'),
      p('GLS', 'The glassmakers'), p('HRB', 'The harbour warehouses'), p('VIL', 'A merchant\'s villa'),
      p('THR', 'The theatre', 'pm'), p('NEC', 'The cemetery road'), g('VPO', 'The Via Postumia'), g('PRT', 'The sea port'),
      p('GRA', 'The Grado lagoon'), p('PHA', 'The Po delta'), p('STR', 'The wine warehouses'),
    ],
  },
  {
    name: 'Rome', days: 2, full: [], places: [
      p('FRM', 'The Forum Romanum'), p('PAL', 'The Palatine'), p('CIR', 'The Circus Maximus'),
      p('GMS', 'Nero\'s games hung with amber'), p('SPS', 'The Saepta shops'), p('BTH', 'The baths of Nero'),
      p('BAN', 'A banquet', 'pm'), p('PAN', 'The Pantheon of Agrippa'), g('OST', 'Ostia'), g('FLM', 'The Via Flaminia gate'),
      p('THP', 'The Theatre of Pompey'), p('DTR', 'Nero\'s Domus Transitoria'), p('WAM', 'Nero\'s wooden amphitheatre'),
    ],
  },
];

export const travel = [
  ['$AMB', 'The amber road south', 'VIS', 'DNB', 2],
  ['$MOR', 'Through the Moravian gate', 'CMP', 'GTE', 2],
  ['$NOR', 'Over Noricum', 'GTE', 'VPO', 2],
  ['$EMO', 'By Emona and Poetovio', 'DNB', 'VPO', 2],
  ['$ADR', 'By sea down the Adriatic', 'PRT', 'OST', 2],
  ['$FLA', 'The Via Flaminia', 'VPO', 'FLM', 2],
];

export const weather = [
  ['~STM', 'Baltic storm', 1],
  ['~SNO', 'Snow on the Alps', 6],
];

export const icons = {
  BCH: '🟠', NET: '🎣', AES: '🏘️', LAG: '🌊', TRD: '🪙', FIR: '🔥', SAC: '🌳', SPT: '🏖️', VIS: '🌊', CMP: '⛺',
  LGN: '🏰', AMP: '🏟️', BAT: '♨️', MRK: '🧺', GOV: '🏛️', TMP: '🛕', TAV: '🍷', FLT: '🚢', DNB: '⚓', GTE: '🚪',
  WRK: '💍', FOR: '🏛️', RPT: '⚓', GLS: '🫙', HRB: '📦', VIL: '🏡', THR: '🎭', NEC: '🪦', VPO: '🛣️', PRT: '⚓',
  FRM: '🏛️', PAL: '👑', CIR: '🏇', GMS: '⚔️', SPS: '🛍️', BTH: '♨️', BAN: '🍷', PAN: '🛕', OST: '⚓', FLM: '🚪',
  $AMB: '🛣️', $MOR: '⛰️', $NOR: '🏔️', $EMO: '🛣️', $ADR: '⛵', $FLA: '🛣️', '~STM': '🌊', '~SNO': '❄️',
  SAM: '🏖️', AGR: '🌾', MKC: '🧺', CNB: '🏘️', TMS: '🪦', SCB: '🛤️', GRA: '🌊', PHA: '🌊', STR: '🍷', THP: '🎭',
  DTR: '🏛️', WAM: '🏟️',
};

// For the Guidebook. Pliny tells how, under Nero, a Roman knight went to the Baltic for amber; Tacitus describes the
// people who gathered it.
export const history = {
  BCH: { now: 'Sambia, Kaliningrad, Russia', src: 'Tacitus, Germania 45', text: 'The Aestii gathered amber, which they called glaesum, in the shallows and on the shore.' },
  NET: { now: 'Sambia, Kaliningrad, Russia', src: 'Tacitus, Germania 45; Pliny, Natural History 37.42', text: 'Storms threw amber up on the beach; it was also scooped from the surf.' },
  AES: { now: 'Kaliningrad region, Russia', src: 'Tacitus, Germania 45', text: 'A people who farmed more patiently than other Germans, Tacitus says, and wore boar emblems.' },
  LAG: { now: 'Vistula Lagoon, Poland–Russia', src: 'Pliny, Natural History 37', text: 'A coastal lagoon behind the amber shore.' },
  TRD: { now: 'Kaliningrad region, Russia', src: 'Tacitus, Germania 45', text: 'They sold it raw and were amazed at the price they got. Roman coins and bronzes turn up in local graves.' },
  FIR: { now: 'Kaliningrad region, Russia', src: 'Tacitus, Germania 45', text: 'Amber burns like a torch with a smoky, scented flame.' },
  SAC: { now: 'Kaliningrad region, Russia', src: 'Tacitus, Germania 45', text: 'The Aestii worshipped the mother of the gods.' },
  SPT: { now: 'Vistula Spit, Poland–Russia', src: 'Pliny, Natural History 4', text: 'A long spit of dunes along the coast.' },
  VIS: { now: 'Vistula delta, Poland', src: 'Pliny, Natural History 4', text: 'The Vistula, which Pliny names as a boundary of Germania.' },
  CMP: { now: 'Northern Poland', src: 'Pliny, Natural History 37.45', text: 'The knight toured the markets and the coast, buying.' },
  LGN: { now: 'Petronell-Carnuntum, Austria', src: 'Pliny, Natural History 37.45', text: 'A legionary fortress on the Danube, about 600 Roman miles from the amber coast, Pliny says.' },
  AMP: { now: 'Petronell-Carnuntum, Austria', src: 'Jobst, Carnuntum', text: 'An arena for the legion. Its stone form came later.' },
  BAT: { now: 'Petronell-Carnuntum, Austria', src: 'Jobst, Carnuntum', text: 'Baths, rebuilt grandly as the town grew.' },
  MRK: { now: 'Petronell-Carnuntum, Austria', src: 'Pliny, Natural History 37.45', text: 'Amber reached the Danube here on its way south.' },
  GOV: { now: 'Petronell-Carnuntum, Austria', src: 'Jobst, Carnuntum', text: 'Carnuntum would become a provincial capital in the 100s. In 60 it was a camp.' },
  TMP: { now: 'Petronell-Carnuntum, Austria', src: 'Jobst, Carnuntum', text: 'A temple to Jupiter, rebuilt on a hill later.' },
  TAV: { now: 'Petronell-Carnuntum, Austria', src: 'Jobst, Carnuntum', text: 'Soldiers\' wine shops outside the camp.' },
  FLT: { now: 'Danube, Austria', src: 'Tacitus, Histories 2.83', text: 'Roman river fleets patrolled the Danube frontier.' },
  DNB: { now: 'Petronell-Carnuntum, Austria', src: 'Pliny, Natural History 37.45', text: 'The quay on the Danube.' },
  GTE: { now: 'Petronell-Carnuntum, Austria', src: 'Jobst, Carnuntum', text: 'The road south to Italy.' },
  WRK: { now: 'Aquileia, Italy', src: 'Pliny, Natural History 37.44', text: 'Aquileia\'s workshops carved amber into rings, flasks and figures sold across the empire.' },
  FOR: { now: 'Aquileia, Italy', src: 'Strabo 5.1.8', text: 'A great city and market at the head of the Adriatic.' },
  RPT: { now: 'Aquileia, Italy', src: 'Strabo 5.1.8', text: 'A river port reached by ships from the sea.' },
  GLS: { now: 'Aquileia, Italy', src: 'Pliny, Natural History 36', text: 'Glassmakers blew glass, still a fairly new craft.' },
  HRB: { now: 'Aquileia, Italy', src: 'Strabo 5.1.8', text: 'Warehouses for goods going north and south.' },
  VIL: { now: 'Aquileia, Italy', src: 'Strabo 5.1.8', text: 'Rich merchants\' houses with mosaics.' },
  THR: { now: 'Aquileia, Italy', src: 'Strabo 5.1.8', text: 'A theatre.' },
  NEC: { now: 'Aquileia, Italy', src: 'Strabo 5.1.8', text: 'Tombs lined the roads out of town.' },
  VPO: { now: 'Northern Italy', src: 'Strabo 5.1', text: 'A road across northern Italy.' },
  PRT: { now: 'Aquileia, Italy', src: 'Strabo 5.1.8', text: 'The sea harbour.' },
  FRM: { now: 'Rome, Italy', src: 'Suetonius, Nero', text: 'The heart of Rome under Nero.' },
  PAL: { now: 'Rome, Italy', src: 'Suetonius, Nero 31', text: 'The emperors\' hill. Nero\'s Golden House came after the fire of 64.' },
  CIR: { now: 'Rome, Italy', src: 'Pliny, Natural History 36', text: 'The great racetrack.' },
  GMS: { now: 'Rome, Italy', src: 'Pliny, Natural History 37.45', text: 'The knight brought back 13,000 pounds of amber. It studded the nets that guarded the arena, and the weapons and biers for a day of games.' },
  SPS: { now: 'Rome, Italy', src: 'Martial 9.59', text: 'A colonnade of luxury shops on the Campus Martius.' },
  BTH: { now: 'Rome, Italy', src: 'Suetonius, Nero 12', text: 'Nero\'s new public baths, dedicated around 62.' },
  BAN: { now: 'Rome, Italy', src: 'Pliny, Natural History 37', text: 'A small amber figure, Pliny says, cost more than a healthy slave.' },
  PAN: { now: 'Rome, Italy', src: 'Cassius Dio 53.27', text: 'Agrippa\'s first Pantheon. The dome seen today came under Hadrian.' },
  OST: { now: 'Ostia, Italy', src: 'Suetonius, Claudius 20', text: 'Rome\'s port at the Tiber mouth.' },
  FLM: { now: 'Rome, Italy', src: 'Strabo 5.1.11', text: 'The gate where the road from the north entered Rome.' },
  $AMB: { src: 'Pliny, Natural History 37.45', text: 'The overland route south from the Baltic to the Danube.' },
  $MOR: { src: 'Pliny, Natural History 37.45', text: 'A low pass through the hills between the Oder and Danube basins.' },
  $NOR: { src: 'Strabo 5.1.8', text: 'Over the eastern Alps through Noricum.' },
  $EMO: { src: 'Pliny, Natural History 3', text: 'By the Roman towns on the road to Aquileia.' },
  $ADR: { src: 'Strabo 5.1.8', text: 'By ship down the Adriatic.' },
  $FLA: { src: 'Strabo 5.1.11', text: 'The road across the Apennines to Rome.' },
  '~STM': { src: 'Tacitus, Germania 45', text: 'The storms that threw amber ashore also kept boats in. It locks day 1 until the next turn of whoever drew it.' },
  '~SNO': { src: 'Strabo 4.6', text: 'Snow on the Alpine roads. It locks day 6 until the next turn of whoever drew it.' },
  SAM: { now: 'Sambia peninsula, Russia', src: 'Tacitus, Germania 45', text: 'The shore where storms throw up the most amber, gathered by the Aestii.' },
  AGR: { now: 'Baltic coast', src: 'Tacitus, Germania 45', text: 'The Aestii grew grain with more patience than other Germans, Tacitus says.' },
  MKC: { now: 'Baltic coast', src: 'Pliny, Natural History 37.45', text: 'Markets along the shore where amber was sold to traders from the south.' },
  CNB: { now: 'Petronell-Carnuntum, Austria', src: 'Kandler, Carnuntum', text: 'The town of traders and soldiers\' families that grew up outside the fortress.' },
  TMS: { now: 'Petronell-Carnuntum, Austria', src: 'Kandler, Carnuntum', text: 'Tombstones lining the roads out of camp, carved with the soldiers\' units and home towns.' },
  SCB: { now: 'Sopron, Hungary', src: 'Pliny, Natural History 3.146', text: 'A town on the Amber Road south of Carnuntum, through which the amber came.' },
  GRA: { now: 'Grado, Italy', src: 'Strabo, Geography 5.1.8', text: 'The lagoon at the river mouth where sea ships unloaded for Aquileia.' },
  PHA: { now: 'Po delta, Italy', src: 'Pliny, Natural History 37.31–32', text: 'The marshy mouths of the Po, where Greek poets set the tale of amber as Phaethon\'s sisters\' tears.' },
  STR: { now: 'Aquileia, Italy', src: 'Strabo, Geography 5.1.8', text: 'Wine in wooden casks waited here to go up the roads to the Illyrians and the Danube.' },
  THP: { now: 'Rome, Italy', src: 'Pliny, Natural History 36.115', text: 'Rome\'s first stone theatre, still its largest.' },
  DTR: { now: 'Rome, Italy', src: 'Suetonius, Nero 31', text: 'Nero\'s first palace, stretching from the Palatine to the Esquiline.' },
  WAM: { now: 'Campus Martius, Rome', src: 'Suetonius, Nero 12; Tacitus, Annals 13.31', text: 'Nero built a timber amphitheatre on the Campus Martius in 57 for his shows.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$ADR': 2, '$AMB': 1, '$EMO': 1, '$FLA': 1, '$MOR': 1, '$NOR': 1, 'VPO': 2, 'DNB': 2, 'GTE': 2, 'CMP': 2,
  'FLM': 2, 'OST': 2, 'PRT': 2, 'VIS': 2, 'AES': 2, 'AGR': 1, 'AMP': 2, 'BAN': 2, 'BAT': 2, 'BCH': 2,
  'BTH': 2, 'CIR': 2, 'CNB': 2, 'DTR': 1, 'FIR': 2, 'FLT': 1, 'FOR': 1, 'FRM': 1, 'GLS': 1, 'GMS': 1,
  'GOV': 1, 'GRA': 2, 'HRB': 1, 'LAG': 1, 'LGN': 1, 'MKC': 1, 'MRK': 1, 'NEC': 1, 'NET': 1, 'PAL': 1,
  'PAN': 1, 'PHA': 1, 'RPT': 1, 'SAC': 1, 'SAM': 1, 'SCB': 1, 'SPS': 1, 'SPT': 1, 'STR': 1, 'TAV': 1,
  'THP': 1, 'THR': 1, 'TMP': 1, 'TMS': 1, 'TRD': 1, 'VIL': 1, 'WAM': 1, 'WRK': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
