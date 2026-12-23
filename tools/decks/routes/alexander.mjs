// Alexander's march (334 BC) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Achaemenid Persia and Classical Greece.
// From Pella to Persepolis: Alexander crossed into Asia in 334 BC, took Egypt, beat Darius III at Gaugamela, and
// burned Persepolis in 330 BC. Each leg is a place he stayed: Pella, Egypt, Babylon and Persepolis.
// Sources: Arrian, Anabasis of Alexander; Plutarch, Life of Alexander; Diodorus 17.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'AlexandersMarchDeck',
  title: 'Alexander\'s march',
  kind: 'journey',
  countries: ['GRC', 'TUR', 'EGY', 'IRQ', 'IRN'],
  tileSet: 'AlexandersMarch',
  era: 'then',
  year: -334,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.81); a game averages 40 rounds and 29.5 tiles put back (1,000 games, seed 11, 4 players)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Pella', days: 2, full: [], places: [
      p('PAL', 'The palace'), p('ART', 'Aristotle\'s lessons at Mieza'), p('BUC', 'Taming Bucephalus'),
      p('AGR', 'The agora'), p('PHL', 'Philip\'s tomb at Aegae'), p('SAR', 'The sarissa phalanx'),
      p('SYM', 'A symposium', 'pm'), p('ANT', 'Antipater left as regent'), g('AMP', 'Amphipolis'), g('SES', 'Sestos'),
    ],
  },
  {
    name: 'Egypt', days: 2, full: [], places: [
      p('MEM', 'Crowned at Memphis'), p('APS', 'The Apis bull'), p('SIW', 'The oracle at Siwa'),
      p('FND', 'Founding Alexandria'), p('PHR', 'Pharos island'), p('DST', 'The desert crossing to Siwa'),
      p('CRW', 'Ravens show the way'), p('GMS', 'Games at Memphis'), g('PLS', 'Pelusium'), g('THS', 'Thapsacus road'),
    ],
  },
  {
    name: 'Babylon', days: 2, full: [], places: [
      p('GAU', 'Gaugamela'), p('ARB', 'Darius flees from Arbela'), p('ISH', 'The Ishtar Gate'),
      p('ESG', 'Esagila'), p('ETM', 'The ziggurat'), p('HNG', 'The hanging gardens'),
      p('CHL', 'The Chaldean astronomers'), p('MZS', 'Mazaeus surrenders the city'), g('EUP', 'The Euphrates'), g('SUS', 'The road to Susa'),
    ],
  },
  {
    name: 'Persepolis', days: 2, full: [], places: [
      p('PRG', 'The Persian Gates'), p('APD', 'The Apadana'), p('HND', 'The Hall of a Hundred Columns'),
      p('TRS', 'The treasury'), p('GTE', 'The Gate of All Nations'), p('FIR', 'The burning of the palace', 'pm'),
      p('PSG', 'Cyrus\'s tomb at Pasargadae'), p('NRS', 'Naqsh-e Rostam'), g('MRV', 'The Marvdasht plain'), g('PLV', 'The Pulvar'),
    ],
  },
];

export const travel = [
  ['$GRN', 'Across Asia Minor by the Granicus', 'SES', 'PLS', 2],
  ['$ISS', 'Down the coast by Issus and Tyre', 'AMP', 'PLS', 2],
  ['$TYR', 'Back up the coast to the Euphrates', 'THS', 'EUP', 2],
  ['$SIN', 'Across Sinai to Syria', 'PLS', 'EUP', 2],
  ['$SUS', 'Through Susa', 'SUS', 'MRV', 2],
  ['$ZAG', 'Over the Zagros in winter', 'EUP', 'PLV', 2],
];

export const weather = [
  ['~SAN', 'Sandstorm on the way to Siwa', 4],
  ['~SNO', 'Snow in the Zagros', 9],
];

export const icons = {
  PAL: '🏛️', ART: '📜', BUC: '🐎', AGR: '🏛️', PHL: '⚰️', SAR: '🛡️', SYM: '🍷', ANT: '👑', AMP: '🏘️', SES: '⛵',
  MEM: '👑', APS: '🐂', SIW: '🔮', FND: '📐', PHR: '🏝️', DST: '🏜️', CRW: '🐦‍⬛', GMS: '🏃', PLS: '🏰', THS: '🛣️',
  GAU: '⚔️', ARB: '🏇', ISH: '🚪', ESG: '🛕', ETM: '🔺', HNG: '🌳', CHL: '🌟', MZS: '🤝', EUP: '🌊', SUS: '🛣️',
  PRG: '⛰️', APD: '🏛️', HND: '🏛️', TRS: '💰', GTE: '🚪', FIR: '🔥', PSG: '⚰️', NRS: '🪨', MRV: '🌾', PLV: '🌊',
  $GRN: '⚔️', $ISS: '⚔️', $TYR: '🏰', $SIN: '🏜️', $SUS: '🛣️', $ZAG: '🏔️', '~SAN': '🌪️', '~SNO': '❄️',
};

// For the Guidebook. Arrian, writing 450 years later from the memoirs of Alexander's officers, is the main source;
// Plutarch, Diodorus and Curtius add stories, not all of them reliable.
export const history = {
  PAL: { now: 'Pella, Greece', src: 'Arrian, Anabasis 1.1', text: 'The Macedonian royal palace, where Alexander became king at 20 in 336 BC.' },
  ART: { now: 'Naousa, Greece', src: 'Plutarch, Alexander 7', text: 'Philip hired Aristotle to teach his son at the Nymphs\' sanctuary at Mieza.' },
  BUC: { now: 'Pella, Greece', src: 'Plutarch, Alexander 6', text: 'As a boy Alexander tamed a horse no one could ride, by turning it to face the sun so it could not see its shadow.' },
  AGR: { now: 'Pella, Greece', src: 'Arrian, Anabasis 1.1', text: 'The great market square of Pella.' },
  PHL: { now: 'Vergina, Greece', src: 'Andronikos, Vergina', text: 'Philip II was murdered at Aegae in 336 BC and buried there.', debated: 'Whether Tomb II at Vergina is Philip\'s is still argued.' },
  SAR: { now: 'Macedonia, Greece', src: 'Arrian, Anabasis 1.6', text: 'Pikemen with 5-metre spears formed the core of the army.' },
  SYM: { now: 'Pella, Greece', src: 'Plutarch, Alexander 9', text: 'Drinking parties of the king and his companions.' },
  ANT: { now: 'Pella, Greece', src: 'Arrian, Anabasis 1.11', text: 'Antipater was left to hold Macedonia and Greece.' },
  AMP: { now: 'Amfipoli, Greece', src: 'Arrian, Anabasis 1.11', text: 'A city on the road east to the Hellespont.' },
  SES: { now: 'Near Eceabat, Turkey', src: 'Arrian, Anabasis 1.11', text: 'The army crossed the Hellespont into Asia here in spring 334 BC.' },
  MEM: { now: 'Mit Rahina, Egypt', src: 'Arrian, Anabasis 3.1', text: 'Egypt surrendered without a fight in 332 BC.', debated: 'Only the late Alexander Romance says he was crowned pharaoh.' },
  APS: { now: 'Mit Rahina, Egypt', src: 'Arrian, Anabasis 3.1', text: 'Alexander sacrificed to the Apis bull, unlike the Persian Cambyses, said to have killed one.' },
  SIW: { now: 'Siwa Oasis, Egypt', src: 'Arrian, Anabasis 3.4; Plutarch, Alexander 27', text: 'Alexander consulted the oracle of Ammon alone. He said only that he had heard what he wished.' },
  FND: { now: 'Alexandria, Egypt', src: 'Arrian, Anabasis 3.1–2; Plutarch, Alexander 26', text: 'He marked out the new city with barley meal when chalk ran out. Birds ate it, a good omen, the seers said.' },
  PHR: { now: 'Alexandria, Egypt', src: 'Plutarch, Alexander 26', text: 'A dream of Homer\'s lines about Pharos chose the site, Plutarch says.' },
  DST: { now: 'Western Desert, Egypt', src: 'Arrian, Anabasis 3.3', text: 'The march to Siwa ran out of water until rain fell.' },
  CRW: { now: 'Western Desert, Egypt', src: 'Arrian, Anabasis 3.3', text: 'Lost in the sand, the army followed two ravens, says Aristobulus. Ptolemy says two talking snakes.' },
  GMS: { now: 'Mit Rahina, Egypt', src: 'Arrian, Anabasis 3.1, 3.5', text: 'Athletic and musical contests at Memphis.' },
  PLS: { now: 'Tell el-Farama, Egypt', src: 'Arrian, Anabasis 3.1', text: 'The fortress guarding Egypt\'s eastern border.' },
  THS: { now: 'Syria', src: 'Arrian, Anabasis 3.7', text: 'The army crossed the Euphrates at Thapsacus on two bridges in 331 BC.', debated: 'Thapsacus has not been located for certain.', where: true },
  GAU: { now: 'Near Mosul, Iraq', src: 'Arrian, Anabasis 3.8–15', text: 'On 1 October 331 BC Alexander broke Darius\'s much larger army.', debated: 'The battlefield\'s exact spot is unknown.', where: true },
  ARB: { now: 'Erbil, Iraq', src: 'Arrian, Anabasis 3.15', text: 'Darius fled east; Alexander took his treasure and chariot at Arbela.' },
  ISH: { now: 'Babylon, Iraq', src: 'Koldewey, The Excavations at Babylon', text: 'Nebuchadnezzar\'s blue glazed gate of lions and dragons.' },
  ESG: { now: 'Babylon, Iraq', src: 'Arrian, Anabasis 3.16', text: 'Alexander ordered the temples the Persians had damaged rebuilt.' },
  ETM: { now: 'Babylon, Iraq', src: 'Strabo 16.1.5', text: 'The ziggurat of Marduk. Alexander set men to clear it for rebuilding.' },
  HNG: { now: 'Babylon, Iraq', src: 'Diodorus 2.10; Strabo 16.1.5', text: 'Gardens on terraces, one of the Seven Wonders.', debated: 'No trace has been found; some think they stood at Nineveh.', where: true },
  CHL: { now: 'Babylon, Iraq', src: 'Arrian, Anabasis 7.16', text: 'Babylon\'s astronomer-priests. In 323 they warned Alexander not to enter the city.' },
  MZS: { now: 'Babylon, Iraq', src: 'Arrian, Anabasis 3.16; Curtius 5.1', text: 'The Persian commander Mazaeus handed over Babylon and was made its governor.' },
  EUP: { now: 'The Euphrates, Iraq', src: 'Arrian, Anabasis 3.16', text: 'The river through Babylon.' },
  SUS: { now: 'Iran', src: 'Arrian, Anabasis 3.16', text: 'The road east to Susa and its treasure.' },
  PRG: { now: 'Zagros mountains, Iran', src: 'Arrian, Anabasis 3.18', text: 'The satrap Ariobarzanes blocked a narrow pass; Alexander turned it by a mountain path.', debated: 'Which pass it was is argued; the Tang-e Meyran gorge is the usual choice.', where: true },
  APD: { now: 'Persepolis, Iran', src: 'Arrian, Anabasis 3.18', text: 'The great columned audience hall of Darius.' },
  HND: { now: 'Persepolis, Iran', src: 'Schmidt, Persepolis', text: 'A throne hall with a forest of a hundred columns.' },
  TRS: { now: 'Persepolis, Iran', src: 'Diodorus 17.71', text: 'Diodorus says the treasury held 120,000 talents, carried off on thousands of animals.' },
  GTE: { now: 'Persepolis, Iran', src: 'Schmidt, Persepolis', text: 'Xerxes\'s gatehouse with winged bulls.' },
  FIR: { now: 'Persepolis, Iran', src: 'Arrian, Anabasis 3.18; Plutarch, Alexander 38', text: 'The palace burned in 330 BC.', debated: 'Arrian calls it revenge for Xerxes burning Athens; Plutarch blames a drunken party urged on by Thaïs.' },
  PSG: { now: 'Pasargadae, Iran', src: 'Arrian, Anabasis 6.29', text: 'The tomb of Cyrus the Great. Alexander found it robbed and had it restored.' },
  NRS: { now: 'Naqsh-e Rostam, Iran', src: 'Schmidt, Persepolis', text: 'The rock tombs of Darius and his successors.' },
  MRV: { now: 'Marvdasht, Iran', src: 'Diodorus 17.69', text: 'The plain below Persepolis.' },
  PLV: { now: 'The Pulvar, Iran', src: 'Diodorus 17.69', text: 'The river past Persepolis.' },
  $GRN: { src: 'Arrian, Anabasis 1.13–16', text: 'Alexander\'s first victory, crossing the Granicus river in 334 BC.' },
  $ISS: { src: 'Arrian, Anabasis 2.6–11', text: 'At Issus in 333 BC Darius fled, leaving his family behind.' },
  $TYR: { src: 'Arrian, Anabasis 2.15–24', text: 'The island city of Tyre fell after seven months, to a causeway built out to it.' },
  $SIN: { src: 'Arrian, Anabasis 2.26–3.1', text: 'After a two-month siege of Gaza, to Egypt.' },
  $SUS: { src: 'Arrian, Anabasis 3.16', text: 'Susa surrendered with its treasury.' },
  $ZAG: { src: 'Arrian, Anabasis 3.17', text: 'The army forced its way over the mountains in midwinter.' },
  '~SAN': { src: 'Arrian, Anabasis 3.3', text: 'A south wind on the way to Siwa piled the sand and wiped out the road. It locks day 4 until the next turn of whoever drew it.' },
  '~SNO': { src: 'Curtius 5', text: 'Snow in the Zagros passes. It locks day 9 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'EUP': 2, 'PLS': 2, 'AMP': 2, 'MRV': 2, 'PLV': 2, 'SES': 2, 'SUS': 2, 'THS': 2, 'AGR': 2, 'ANT': 2,
  'APD': 2, 'APS': 2, 'ARB': 2, 'ART': 2, 'BUC': 2, 'CHL': 2, 'CRW': 2, 'DST': 2, 'ESG': 2, 'ETM': 2,
  'FIR': 2, 'FND': 2, 'GAU': 2, 'GMS': 2, 'GTE': 2, 'HND': 2, 'HNG': 2, 'ISH': 2, 'MEM': 2, 'MZS': 2,
  'NRS': 2, 'PAL': 2, 'PHL': 2, 'PHR': 2, 'PRG': 2, 'PSG': 2, 'SAR': 2, 'SIW': 2, 'SYM': 2, 'TRS': 2,
  '$GRN': 2, '$ISS': 1, '$SIN': 1, '$SUS': 1, '$TYR': 1, '$ZAG': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
