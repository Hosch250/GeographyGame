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
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.66); a game averages 33 rounds and 27.1 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Pella', days: 2, full: [], places: [
      p('PAL', 'The palace'), p('ART', 'Aristotle\'s lessons at Mieza'), p('STB', 'Buying a Thessalian horse'),
      p('AGR', 'The agora'), p('PHL', 'Philip\'s tomb at Aegae'), p('SAR', 'Drilling with the sarissa phalanx'),
      p('SYM', 'A symposium', 'pm'), p('LDS', 'The harbour on Lake Loudias'), g('AMP', 'Amphipolis'), g('SES', 'Sestos'),
      p('DIO', 'The sanctuary of Zeus at Dion'), p('AET', 'The theatre at Aegae'), p('ELA', 'Elaeus'),
    ],
  },
  {
    name: 'Egypt', days: 2, full: [], places: [
      p('MEM', 'The temple of Ptah at Memphis'), p('APS', 'Sacrificing to the Apis bull'), p('SIW', 'The oracle at Siwa'),
      p('FND', 'Founding Alexandria'), p('PHR', 'Pharos island'), p('PRT', 'Paraetonium'),
      p('SPR', 'The Spring of the Sun'), p('GMS', 'Watching the games at Memphis'), g('PLS', 'Pelusium'), g('THS', 'Thapsacus road'),
      p('MAR', 'Around Lake Mareotis'), p('NAU', 'Naucratis'), p('HEL', 'Heliopolis'),
    ],
  },
  {
    name: 'Babylon', days: 2, full: [], places: [
      p('BRS', 'Borsippa'), p('SPL', 'Nebuchadnezzar\'s palace'), p('ISH', 'The Ishtar Gate'),
      p('ESG', 'Esagila'), p('ETM', 'The ziggurat'), p('HNG', 'The hanging gardens'),
      p('CHL', 'Consulting the Chaldean astronomers'), p('WLS', 'The walls of Babylon'), g('EUP', 'The Euphrates'), g('SUS', 'The road to Susa'),
      p('PRW', 'The Processional Way'), p('BRG', 'The Euphrates bridge'), p('TIG', 'The Tigris ford'),
    ],
  },
  {
    name: 'Persepolis', days: 2, full: [], places: [
      p('IST', 'Istakhr'), p('APD', 'The Apadana'), p('HND', 'The Hall of a Hundred Columns'),
      p('TRS', 'The treasury'), p('GTE', 'The Gate of All Nations'), p('BNQ', 'A banquet in the palace', 'pm'),
      p('PSG', 'Cyrus\'s tomb at Pasargadae'), p('NRS', 'Naqsh-e Rostam'), g('MRV', 'The Marvdasht plain'), g('PLV', 'The Pulvar'),
      p('TMB', 'The royal tombs above the terrace'), p('TCH', 'The Tachara'), p('ARX', 'The Araxes bridge'),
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
  PAL: '🏛️', ART: '📜', STB: '🐎', AGR: '🏛️', PHL: '⚰️', SAR: '🛡️', SYM: '🍷', LDS: '⛵', AMP: '🏘️', SES: '⛵',
  MEM: '👑', APS: '🐂', SIW: '🔮', FND: '📐', PHR: '🏝️', PRT: '🏖️', SPR: '💧', GMS: '🏃', PLS: '🏰', THS: '🛣️',
  BRS: '🏛️', SPL: '👑', ISH: '🚪', ESG: '🛕', ETM: '🔺', HNG: '🌳', CHL: '🌟', WLS: '🧱', EUP: '🌊', SUS: '🛣️',
  IST: '🏘️', APD: '🏛️', HND: '🏛️', TRS: '💰', GTE: '🚪', BNQ: '🍷', PSG: '⚰️', NRS: '🪨', MRV: '🌾', PLV: '🌊',
  $GRN: '⚔️', $ISS: '⚔️', $TYR: '🏰', $SIN: '🏜️', $SUS: '🛣️', $ZAG: '🏔️', '~SAN': '🌪️', '~SNO': '❄️',
  DIO: '🏛️', AET: '🎭', ELA: '⛵', MAR: '🌊', NAU: '🏺', HEL: '☀️', PRW: '🦁', BRG: '🌉', TIG: '🌊', TMB: '⚰️',
  TCH: '🏛️', ARX: '🌉',
};

// For the Guidebook. Arrian, writing 450 years later from the memoirs of Alexander's officers, is the main source;
// Plutarch, Diodorus and Curtius add stories, not all of them reliable.
export const history = {
  PAL: { now: 'Pella, Greece', src: 'Arrian, Anabasis 1.1', text: 'The Macedonian royal palace, where Alexander became king at 20 in 336 BC.' },
  ART: { now: 'Naousa, Greece', src: 'Plutarch, Alexander 7', text: 'Philip hired Aristotle to teach his son at the Nymphs\' sanctuary at Mieza.' },
  STB: { now: 'Pella, Greece', src: 'Plutarch, Alexander 6', text: 'The royal stables at Pella were full of Thessalian horses, the best in Greece; Bucephalus was bought from a Thessalian dealer.' },
  AGR: { now: 'Pella, Greece', src: 'Arrian, Anabasis 1.1', text: 'The great market square of Pella.' },
  PHL: { now: 'Vergina, Greece', src: 'Andronikos, Vergina', text: 'Philip II was murdered at Aegae in 336 BC and buried there.', debated: 'Whether Tomb II at Vergina is Philip\'s is still argued.' },
  SAR: { now: 'Macedonia, Greece', src: 'Arrian, Anabasis 1.6', text: 'Pikemen with 5-metre spears formed the core of the army.' },
  SYM: { now: 'Pella, Greece', src: 'Plutarch, Alexander 9', text: 'Drinking parties of the king and his companions.' },
  LDS: { now: 'Pella, Greece', src: 'Strabo, Geography 7 fr. 20', text: 'Pella stood on a lake joined to the sea by a navigable river.' },
  AMP: { now: 'Amfipoli, Greece', src: 'Arrian, Anabasis 1.11', text: 'A city on the road east to the Hellespont.' },
  SES: { now: 'Near Eceabat, Turkey', src: 'Arrian, Anabasis 1.11', text: 'The army crossed the Hellespont into Asia here in spring 334 BC.' },
  MEM: { now: 'Mit Rahina, Egypt', src: 'Arrian, Anabasis 3.1', text: 'The old temple of Egypt\'s creator god, where the pharaohs were crowned.' },
  APS: { now: 'Mit Rahina, Egypt', src: 'Arrian, Anabasis 3.1', text: 'Alexander sacrificed to the Apis bull, unlike the Persian Cambyses, said to have killed one.' },
  SIW: { now: 'Siwa Oasis, Egypt', src: 'Arrian, Anabasis 3.4; Plutarch, Alexander 27', text: 'Alexander consulted the oracle of Ammon alone. He said only that he had heard what he wished.' },
  FND: { now: 'Alexandria, Egypt', src: 'Arrian, Anabasis 3.1–2; Plutarch, Alexander 26', text: 'He marked out the new city with barley meal when chalk ran out. Birds ate it, a good omen, the seers said.' },
  PHR: { now: 'Alexandria, Egypt', src: 'Plutarch, Alexander 26', text: 'A dream of Homer\'s lines about Pharos chose the site, Plutarch says.' },
  PRT: { now: 'Mersa Matruh, Egypt', src: 'Arrian, Anabasis 3.3', text: 'The coast town where Alexander turned inland for Siwa.' },
  SPR: { now: 'Siwa, Egypt', src: 'Herodotus 4.181', text: 'The oracle\'s spring, said to run warm at night and cold at noon.', debated: 'Usually taken to be the spring of Ain Juba, Cleopatra\'s Spring, but that is not certain.', where: true },
  GMS: { now: 'Mit Rahina, Egypt', src: 'Arrian, Anabasis 3.1, 3.5', text: 'Athletic and musical contests at Memphis.' },
  PLS: { now: 'Tell el-Farama, Egypt', src: 'Arrian, Anabasis 3.1', text: 'The fortress guarding Egypt\'s eastern border.' },
  THS: { now: 'Syria', src: 'Arrian, Anabasis 3.7', text: 'The army crossed the Euphrates at Thapsacus on two bridges in 331 BC.', debated: 'Thapsacus has not been located for certain.', where: true },
  BRS: { now: 'Birs Nimrud, Iraq', src: 'Strabo, Geography 16.1.7', text: 'Babylon\'s sister city, with the temple and ziggurat of Nabu.' },
  SPL: { now: 'Babylon, Iraq', src: 'Koldewey, The Excavations at Babylon', text: 'The great Southern Palace by the Ishtar Gate, where Alexander lodged.' },
  ISH: { now: 'Babylon, Iraq', src: 'Koldewey, The Excavations at Babylon', text: 'Nebuchadnezzar\'s blue glazed gate of lions and dragons.' },
  ESG: { now: 'Babylon, Iraq', src: 'Arrian, Anabasis 3.16', text: 'Alexander ordered the temples the Persians had damaged rebuilt.' },
  ETM: { now: 'Babylon, Iraq', src: 'Strabo 16.1.5', text: 'The ziggurat of Marduk. Alexander set men to clear it for rebuilding.' },
  HNG: { now: 'Babylon, Iraq', src: 'Diodorus 2.10; Strabo 16.1.5', text: 'Gardens on terraces, one of the Seven Wonders.', debated: 'No trace has been found; some think they stood at Nineveh.', where: true },
  CHL: { now: 'Babylon, Iraq', src: 'Arrian, Anabasis 7.16', text: 'Babylon\'s astronomer-priests kept centuries of records of the sky.' },
  WLS: { now: 'Babylon, Iraq', src: 'Herodotus 1.178–179', text: 'Walls so wide, Herodotus says, that a four-horse chariot could turn on top.' },
  EUP: { now: 'The Euphrates, Iraq', src: 'Arrian, Anabasis 3.16', text: 'The river through Babylon.' },
  SUS: { now: 'Iran', src: 'Arrian, Anabasis 3.16', text: 'The road east to Susa and its treasure.' },
  IST: { now: 'Marvdasht, Iran', src: 'Diodorus 17.71', text: 'The Persian town below the terrace of Persepolis.' },
  APD: { now: 'Persepolis, Iran', src: 'Arrian, Anabasis 3.18', text: 'The great columned audience hall of Darius.' },
  HND: { now: 'Persepolis, Iran', src: 'Schmidt, Persepolis', text: 'A throne hall with a forest of a hundred columns.' },
  TRS: { now: 'Persepolis, Iran', src: 'Diodorus 17.71', text: 'Diodorus says the treasury held 120,000 talents, carried off on thousands of animals.' },
  GTE: { now: 'Persepolis, Iran', src: 'Schmidt, Persepolis', text: 'Xerxes\'s gatehouse with winged bulls.' },
  BNQ: { now: 'Persepolis, Iran', src: 'Diodorus 17.72', text: 'The Macedonians feasted in the palaces of the Persian kings.' },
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
  DIO: { now: 'Dion, Greece', src: 'Diodorus 17.16', text: 'Below Olympus, where Alexander held nine days of games and sacrifices before setting out for Asia.' },
  AET: { now: 'Vergina, Greece', src: 'Diodorus 16.92–94', text: 'The old royal city\'s theatre, where Philip was struck down in 336 BC.' },
  ELA: { now: 'Near Seddülbahir, Turkey', src: 'Arrian, Anabasis 1.11', text: 'At the tip of the Chersonese he sacrificed at the tomb of Protesilaus, first Greek ashore at Troy, before sailing.' },
  MAR: { now: 'Lake Mariout, Egypt', src: 'Arrian, Anabasis 3.1', text: 'He sailed down the Nile to Canopus and round Lake Mareotis, where he chose the site of Alexandria.' },
  NAU: { now: 'Naukratis, Egypt', src: 'Herodotus 2.178', text: 'The Greek trading town in the Delta, home of Egypt\'s Greek merchants for 300 years.' },
  HEL: { now: 'Cairo, Egypt', src: 'Arrian, Anabasis 3.1', text: 'From Pelusium he marched to Heliopolis and crossed the Nile to Memphis.' },
  PRW: { now: 'Babylon, Iraq', src: 'Koldewey, The Excavations at Babylon', text: 'The walled road of glazed lions leading from the Ishtar Gate to the temples.' },
  BRG: { now: 'Babylon, Iraq', src: 'Herodotus 1.186', text: 'A bridge of stone piers and timber decking joining the two halves of the city.' },
  TIG: { now: 'Near Mosul, Iraq', src: 'Arrian, Anabasis 3.7', text: 'The army waded the Tigris unopposed, the current so strong that men held hands to cross.' },
  TMB: { now: 'Persepolis, Iran', src: 'Schmidt, Persepolis', text: 'Rock tombs of later kings cut into the hill behind the palaces.' },
  TCH: { now: 'Persepolis, Iran', src: 'Schmidt, Persepolis', text: 'Darius\'s small palace of polished dark stone, its doorways carved with the king fighting monsters.' },
  ARX: { now: 'Kor river, Iran', src: 'Curtius 5.5.3–4', text: 'He bridged the river before Persepolis with timber from the villages around.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$GRN': 2, '$ISS': 2, '$SIN': 2, '$SUS': 2, '$TYR': 1, '$ZAG': 1, 'EUP': 2, 'PLS': 2, 'AMP': 2, 'MRV': 2,
  'PLV': 2, 'SES': 2, 'SUS': 2, 'THS': 2, 'AET': 1, 'AGR': 2, 'APD': 2, 'APS': 1, 'ART': 1, 'ARX': 2,
  'BNQ': 1, 'BRG': 1, 'BRS': 1, 'CHL': 1, 'DIO': 1, 'ELA': 2, 'ESG': 1, 'ETM': 1, 'FND': 1, 'GMS': 1,
  'GTE': 1, 'HEL': 2, 'HND': 1, 'HNG': 1, 'ISH': 1, 'IST': 1, 'LDS': 2, 'MAR': 1, 'MEM': 1, 'NAU': 1,
  'NRS': 1, 'PAL': 1, 'PHL': 1, 'PHR': 1, 'PRT': 1, 'PRW': 1, 'PSG': 1, 'SAR': 1, 'SIW': 1, 'SPL': 1,
  'SPR': 1, 'STB': 1, 'SYM': 1, 'TCH': 1, 'TIG': 2, 'TMB': 1, 'TRS': 1, 'WLS': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
